import csv
import io
import os
import shutil
import tempfile
import zipfile

from pathlib import Path
from decimal import Decimal, InvalidOperation

import cloudinary.uploader

from celery import shared_task
from django.db import transaction
from django.utils import timezone

from .models import (
    ImportJob,
    ImportLog,
    ImportedProductTracker,
    Category,
    Product,
    ProductImage,
    ProductVariant,
)


# Generate sequential batches.
def batch_generator(items, batch_size=200):
    for start in range(0, len(items), batch_size):
        yield items[start : start + batch_size]


# Safely extract ZIP files.
def extract_zip_safely(zip_path, extract_path):
    extract_root = os.path.abspath(extract_path)

    with zipfile.ZipFile(zip_path, "r") as zip_ref:
        for member in zip_ref.infolist():
            target_path = os.path.abspath(os.path.join(extract_root, member.filename))

            if os.path.commonpath([extract_root, target_path]) != extract_root:
                raise ValueError(f"Unsafe ZIP file path: {member.filename}")

            if member.external_attr >> 16 & 0o170000 == 0o120000:
                raise ValueError(
                    f"ZIP symbolic links are not allowed: {member.filename}"
                )

        zip_ref.extractall(extract_root)


# Create a dictionary for quick image lookup.
def build_image_lookup(extract_path):
    image_lookup = {}

    for root, dirs, files in os.walk(extract_path):
        for filename in files:
            full_path = os.path.join(root, filename)
            relative_path = os.path.relpath(full_path, extract_path).replace("\\", "/")

            image_lookup[relative_path.lower()] = full_path
            image_lookup.setdefault(filename.lower(), full_path)

    return image_lookup


# Read image columns from CSV.
def get_row_images(row):
    image_names = []

    if row.get("image_names"):
        image_names.extend(
            name.strip() for name in row["image_names"].split("|") if name.strip()
        )

    for key, value in row.items():
        if key and key.lower().startswith("image_") and value:
            image_names.append(value.strip())

    return list(dict.fromkeys(image_names))


# Group multiple CSV rows belonging to the same product.
def group_product_rows(rows):
    grouped = {}

    for row_number, row in enumerate(rows, start=2):
        product_code = (row.get("product_code") or "").strip()

        if not product_code:
            raise ValueError(f"Missing product_code at CSV row {row_number}")

        grouped.setdefault(product_code, []).append(row)

    return grouped


# Validate and prepare CSV data.
def prepare_product_groups(rows, category_lookup, image_lookup):

    grouped_products = group_product_rows(rows)
    product_groups = []

    for product_code, product_rows in grouped_products.items():

        first_row = product_rows[0]

        category_name = (first_row.get("category") or "").strip()
        category = category_lookup.get(category_name.lower())

        if category is None:
            raise ValueError(f"Category not found: {category_name}")

        product_name = (first_row.get("pro_name") or "").strip()
        description = (first_row.get("pro_description") or "").strip()

        if not product_name:
            raise ValueError(f"Product name missing for {product_code}")

        if len(product_name) > 50:
            raise ValueError(f"Product name exceeds 50 characters: {product_name}")

        if not description:
            raise ValueError(f"Product description missing: {product_name}")

        try:
            price = Decimal(first_row["pro_price"])
        except (InvalidOperation, TypeError, KeyError):
            raise ValueError(f"Invalid price for product: {product_name}")

        if not price.is_finite() or price <= 0 or price > Decimal("999999.99"):
            raise ValueError(f"Invalid product price: {product_name}")

        image_names = []

        for row in product_rows:

            if (row.get("category") or "").strip().lower() != category_name.lower():
                raise ValueError(f"Inconsistent category for {product_code}")

            if (row.get("pro_name") or "").strip() != product_name:
                raise ValueError(f"Inconsistent product name for {product_code}")

            if (row.get("pro_description") or "").strip() != description:
                raise ValueError(f"Inconsistent description for {product_code}")

            try:
                row_price = Decimal(row["pro_price"])
            except (InvalidOperation, TypeError, KeyError):
                raise ValueError(f"Invalid price for {product_code}")

            if row_price != price:
                raise ValueError(f"Inconsistent price for {product_code}")

            try:
                stock = int(row.get("stock") or 0)
            except (ValueError, TypeError):
                raise ValueError(f"Invalid stock for {product_code}")

            if stock < 0:
                raise ValueError(f"Negative stock for {product_code}")

            size = (row.get("size") or "").strip()
            color = (row.get("color") or "").strip()

            if len(size) > 10:
                raise ValueError(f"Size exceeds 10 characters for {product_code}")

            if len(color) > 20:
                raise ValueError(f"Color exceeds 20 characters for {product_code}")

            image_names.extend(get_row_images(row))

        image_names = list(dict.fromkeys(image_names))

        if not image_names:
            raise ValueError(f"No images specified for {product_name}")

        product_images = []

        for image_name in image_names:

            normalized_name = image_name.replace("\\", "/").lower()
            image_path = image_lookup.get(normalized_name)

            if image_path is None:
                raise FileNotFoundError(f"Image not found in ZIP: {image_name}")

            product_images.append(image_path)

        product_groups.append(
            {
                "product_code": product_code,
                "rows": product_rows,
                "category": category,
                "name": product_name,
                "price": price,
                "description": description,
                "images": product_images,
            }
        )

    return product_groups


@shared_task
def process_bulk_import(job_id):

    print("--- BULK IMPORT TASK STARTED ---")

    # Claim the queued job.
    with transaction.atomic():

        job = ImportJob.objects.select_for_update().get(id=job_id)

        if job.status != "queued":
            print(f"Job {job_id} is already {job.status}. Skipping.")
            return {"status": "skipped", "job_id": job_id}

        job.status = "processing"
        job.progress = 0
        job.processed_rows = 0
        job.failed_rows = 0
        job.created_products = 0
        job.error_message = None
        job.completed_at = None

        job.save(
            update_fields=[
                "status",
                "progress",
                "processed_rows",
                "failed_rows",
                "created_products",
                "error_message",
                "completed_at",
            ]
        )

    try:

        # Read CSV content.
        job.csv_file.open("rb")

        try:
            csv_content = job.csv_file.read().decode("utf-8-sig")
        finally:
            job.csv_file.close()

        reader = csv.DictReader(io.StringIO(csv_content))

        if not reader.fieldnames:
            raise ValueError("CSV header is missing.")

        reader.fieldnames = [field.strip() for field in reader.fieldnames]

        required_columns = {
            "product_code",
            "category",
            "pro_name",
            "pro_price",
            "pro_description",
            "size",
            "color",
            "stock",
        }

        missing_columns = required_columns - set(reader.fieldnames)

        if missing_columns:
            raise ValueError(
                f"Missing CSV columns: {', '.join(sorted(missing_columns))}"
            )

        rows = list(reader)

        if not rows:
            raise ValueError("CSV file contains no product records.")

        job.total_rows = len(rows)
        job.save(update_fields=["total_rows"])

        print("CSV rows:", len(rows))

        # Prepare temporary image directory.
        with tempfile.TemporaryDirectory() as temp_dir:

            zip_path = os.path.join(temp_dir, "product_images.zip")
            extract_path = os.path.join(temp_dir, "extracted_images")

            os.makedirs(extract_path, exist_ok=True)

            job.zip_file.open("rb")

            try:
                with open(zip_path, "wb") as destination:
                    shutil.copyfileobj(job.zip_file, destination)
            finally:
                job.zip_file.close()

            # Extract images and create lookup.
            extract_zip_safely(zip_path, extract_path)
            image_lookup = build_image_lookup(extract_path)

            print("ZIP extraction completed.")
            print("Images found:", len(image_lookup))

            if not image_lookup:
                raise ValueError("No images found inside the ZIP file.")

            # Resolve category names to database objects.
            category_lookup = {
                category.name.strip().lower(): category
                for category in Category.objects.all()
            }

            # Validate and group products.
            product_groups = prepare_product_groups(rows, category_lookup, image_lookup)

            print("Unique products:", len(product_groups))

            total_created_products = 0
            total_created_variants = 0
            total_created_images = 0
            total_processed_rows = 0

            # Process batches sequentially.
            for batch in batch_generator(product_groups, batch_size=200):

                print("Processing batch:", len(batch))

                batch_uploaded_ids = []
                products_to_create = []

                try:

                    # Upload images and prepare product objects.
                    uploaded_by_group = []

                    for group in batch:

                        group_uploads = []

                        for image_path in group["images"]:

                            with open(image_path, "rb") as image_file:

                                result = cloudinary.uploader.upload(
                                    image_file,
                                    folder="products/imports",
                                    resource_type="image",
                                )

                            public_id = result["public_id"]
                            batch_uploaded_ids.append(public_id)
                            group_uploads.append(public_id)

                        uploaded_by_group.append(group_uploads)

                        products_to_create.append(
                            Product(
                                category=group["category"],
                                pro_name=group["name"],
                                pro_price=group["price"],
                                pro_description=group["description"],
                            )
                        )

                    # Insert products, variants, images and tracking records.
                    with transaction.atomic():

                        created_products = Product.objects.bulk_create(
                            products_to_create, batch_size=200
                        )

                        variant_objects = []
                        image_objects = []
                        tracker_objects = []

                        for product, group, cloudinary_ids in zip(
                            created_products, batch, uploaded_by_group
                        ):

                            tracker_objects.append(
                                ImportedProductTracker(job=job, product=product)
                            )

                            # Create variants.
                            for row in group["rows"]:

                                size = (row.get("size") or "").strip()
                                color = (row.get("color") or "").strip()
                                stock = int(row.get("stock") or 0)

                                if size or color or stock:

                                    variant_objects.append(
                                        ProductVariant(
                                            product=product,
                                            size=size or None,
                                            color=color or None,
                                            stock=stock,
                                        )
                                    )

                            # Create image records.
                            for public_id in cloudinary_ids:

                                image_objects.append(
                                    ProductImage(
                                        product=product,
                                        image=public_id,
                                        public_id=public_id,
                                    )
                                )

                        if variant_objects:
                            ProductVariant.objects.bulk_create(
                                variant_objects, batch_size=500
                            )

                        if image_objects:
                            ProductImage.objects.bulk_create(
                                image_objects, batch_size=500
                            )

                        ImportedProductTracker.objects.bulk_create(
                            tracker_objects, batch_size=500
                        )

                        # Update job progress in the same transaction.
                        batch_rows = sum(len(group["rows"]) for group in batch)

                        total_created_products += len(created_products)
                        total_created_variants += len(variant_objects)
                        total_created_images += len(image_objects)
                        total_processed_rows += batch_rows

                        job.processed_rows = total_processed_rows
                        job.progress = int(total_processed_rows / len(rows) * 100)
                        job.created_products = total_created_products

                        job.save(
                            update_fields=[
                                "processed_rows",
                                "progress",
                                "created_products",
                            ]
                        )

                    print("Batch completed successfully.")

                except Exception:

                    # Remove only Cloudinary uploads from the failed batch.
                    for public_id in batch_uploaded_ids:

                        try:
                            cloudinary.uploader.destroy(public_id)
                        except Exception as cleanup_error:
                            print("Cloudinary cleanup failed:", cleanup_error)

                    raise

            # Mark the import as completed.
            job.status = "completed"
            job.total_rows = len(rows)
            job.processed_rows = len(rows)
            job.failed_rows = 0
            job.progress = 100
            job.created_products = total_created_products
            job.duplicate_products = 0
            job.completed_at = timezone.now()

            job.save()

            print("--- BULK IMPORT COMPLETED ---")

            return {
                "status": "success",
                "created_products": total_created_products,
                "created_variants": total_created_variants,
                "created_images": total_created_images,
                "processed_rows": total_processed_rows,
            }

    except Exception as error:

        print("BULK IMPORT FAILED:", str(error))

        # Update failed job status.
        job.status = "failed"
        job.failed_rows = max(job.total_rows - job.processed_rows, 0)
        job.error_message = str(error)
        job.completed_at = timezone.now()

        job.save(
            update_fields=[
                "status",
                "failed_rows",
                "error_message",
                "completed_at",
            ]
        )

        # Record the import-level error.
        try:
            ImportLog.objects.create(
                job=job,
                row_number=job.processed_rows + 1,
                product_name="Bulk import",
                status="failed",
                message=str(error),
            )
        except Exception as log_error:
            print("Import log creation failed:", log_error)

        raise
