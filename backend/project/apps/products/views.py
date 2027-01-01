import json
import os
import tempfile
import zipfile
import csv
import shutil

from django.db import transaction
from django.core.files import File


from copy import deepcopy
from .validators import bulkcreate_product_validation

from rest_framework import status
from rest_framework.decorators import action
from rest_framework.viewsets import ModelViewSet, ReadOnlyModelViewSet
from rest_framework.response import Response
from rest_framework.permissions import IsAdminUser
from .paginations import ProductsPagination

# products apps serializers models
from .serializers import ProductSerializer, CategorySerializer, ProductsListSerializer

# products apps models
from .models import Product, Category, ProductImage, ImportJob

# Tasks
from .tasks import process_bulk_import

# Views...


class CategoryView(ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


# Crud view for amdin to manage products


class ProductView(ModelViewSet):

    queryset = Product.objects.all().order_by("-id")
    serializer_class = ProductSerializer
    pagination_class = ProductsPagination
    permission_classes = [IsAdminUser]

    # Delete all products.
    @action(detail=False, methods=["post"], url_path="delete-all-products")
    def delete_all_products(self, request):

        deleted_count, deleted_details = Product.objects.all().delete()

        return Response(
            {
                "message": "All products deleted successfully",
                "deleted_count": deleted_count,
            },
            status=status.HTTP_200_OK,
        )

    # Create a single product.
    @action(detail=False, methods=["post"], url_path="createproduct")
    def createproduct(self, request):

        data = request.data.copy()

        data.setlist("images", request.FILES.getlist("images"))

        serializer = self.get_serializer(data=data)

        serializer.is_valid(raise_exception=True)

        serializer.save()

        return Response(
            {"message": "Product created successfully", "product": serializer.data},
            status=status.HTTP_201_CREATED,
        )

    # Queue a bulk product import.
    @action(detail=False, methods=["post"], url_path="bulkcreate")
    def bulkcreate(self, request):

        csv_file = request.FILES.get("csv_file")
        zip_file = request.FILES.get("zip_file")

        # Validate uploaded files.
        bulkcreate_product_validation(csv_file, zip_file)

        # Prevent another import from starting while one is active.
        with transaction.atomic():

            existing_job = ImportJob.objects.filter(
                status__in=["queued", "processing"]
            ).exists()

            if existing_job:
                return Response(
                    {"error": "Another product import is already running."},
                    status=status.HTTP_409_CONFLICT,
                )

            job = ImportJob.objects.create(
                csv_file=csv_file, zip_file=zip_file, status="queued"
            )

            # Dispatch the Celery task after the database transaction commits.
            transaction.on_commit(
                lambda job_id=job.id: process_bulk_import.delay(job_id)
            )

        return Response(
            {
                "message": "Product import queued successfully.",
                "job_id": job.id,
                "status": job.status,
            },
            status=status.HTTP_202_ACCEPTED,
        )


# Read only products for users.
class ListProducts(ReadOnlyModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductsListSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        # query filters
        category = self.request.query_params.get("category")
        price = self.request.query_params.get("min_price")
        order = self.request.query_params.get("order")

        # category filter
        if category:
            qs = qs.filter(category__id=category)

        # min price filter
        if price:
            qs = qs.filter(pro_price__gte=price)

        # return sorted products when sorting is asked by client.
        allowed_order = ["pro_price", "-pro_price"]
        if order:
            if order in allowed_order:
                qs = qs.order_by(order)
                return qs

        # latest product first
        else:
            return qs.order_by("-id")
