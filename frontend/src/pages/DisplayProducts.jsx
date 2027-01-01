
import "@assets/css/products/product_list.css";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { ShoppingBag, SlidersHorizontal } from "lucide-react";

import ProductCard from "@components/cards/ProductDisplayCard";
import { loadCategories, loadProducts } from "@services/api/products/products";
import { getCategoryData } from "@utils/categoryfilters";

function DisplayProducts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const activeCat = searchParams.get("category") || "1";
  const activePrice = searchParams.get("price") || "";

  const { data: categoryList = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: loadCategories,
    staleTime: 1000 * 60 * 60 * 24,
  });

  const filters = {
    category: Number(activeCat),
    price: activePrice || null,
  };

  const {
    data: productsList = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products", filters],
    queryFn: () => loadProducts(filters),
  });

  const updateFilter = (key, value) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);

      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }

      return next;
    });
  };

  const priceOptions = [
    { label: "Low to High", value: "low - high" },
    { label: "High to Low", value: "high - low" },
    { label: "Above ₹5,000", value: "above ₹5000" },
    { label: "Above ₹10,000", value: "above ₹10000" },
  ];

  return (
    <main className="displayLayout">

      {/* HERO */}
      <section className="heroSection">
        <img
          className="heroImage"
          src="/minimalcommerce_icon2.jpg"
          alt="MinimalCommerce fashion collection"
        />

        <div className="heroOverlay" />

        <div className="heroContent">
          <span className="heroEyebrow">THE EVERYDAY COLLECTION</span>

          <h1 className="heroTitle">
            Look Better.
            <span>Live Better.</span>
          </h1>

          <p className="heroDescription">
            Thoughtfully selected essentials for your everyday style.
          </p>
        </div>
      </section>

      {/* SHOP CONTENT */}
      <section className="shopSection" id="products">

        {/* CATEGORY NAVIGATION */}
        <div className="categorySection">
          <div className="sectionHeading">
            <div>
              <span className="sectionEyebrow">EXPLORE</span>
              <h2>Shop by Category</h2>
            </div>
          </div>

          <div className="categoryList">
            {categoryList.map((category) => {
              const categoryData = getCategoryData(category.slug);
              const CategoryIcon = categoryData?.icon;
              const isActive = String(category.id) === activeCat;

              return (
                <button
                  key={category.id}
                  type="button"
                  className={`categoryItem ${isActive ? "categoryActive" : ""
                    }`}
                  onClick={() =>
                    updateFilter("category", String(category.id))
                  }
                  aria-pressed={isActive}
                >
                  {CategoryIcon && <CategoryIcon size={19} strokeWidth={1.7} />}

                  <span>{category.slug.replaceAll("-", " ")}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* PRODUCT SECTION */}
        <section className="productSection">

          <div className="productToolbar">

            <div className="productHeading">
              <span className="sectionEyebrow">THE COLLECTION</span>
              <h2>Our Products</h2>
              {!isLoading && (
                <span className="productCount">
                  {productsList.length} Products
                </span>
              )}
            </div>

            <button
              type="button"
              className={`filterToggle ${showFilters ? "filterToggleActive" : ""
                }`}
              onClick={() => setShowFilters((prev) => !prev)}
              aria-expanded={showFilters}
            >
              <SlidersHorizontal size={16} />
              <span>Sort & Filter</span>
            </button>

          </div>

          {/* PRICE FILTER */}
          {showFilters && (
            <div className="priceFilter">
              <span className="filterLabel">SORT BY PRICE</span>

              <div className="priceOptions">
                {priceOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`priceOption ${activePrice === option.value ? "priceActive" : ""
                      }`}
                    onClick={() =>
                      updateFilter(
                        "price",
                        activePrice === option.value ? "" : option.value
                      )
                    }
                    aria-pressed={activePrice === option.value}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* PRODUCTS */}
          <div
            className={`productsList ${!isLoading && !isError && productsList.length === 0
                ? "productsEmpty"
                : ""
              }`}
          >
            {isLoading ? (
              <ProductsLoader />
            ) : isError ? (
              <div className="emptyState">
                <h3>Unable to load products</h3>
                <p>Please try again in a moment.</p>
              </div>
            ) : productsList.length > 0 ? (
              productsList.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="emptyState">
                <ShoppingBag size={35} strokeWidth={1.4} />

                <h3>No Products Found</h3>

                <p>
                  We couldn't find anything matching your selection.
                  Try exploring another category.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearchParams((previous) => {
                      const next = new URLSearchParams(previous);
                      next.delete("price");
                      return next;
                    });
                  }}
                >
                  Clear price filter
                </button>
              </div>
            )}
          </div>

        </section>
      </section>
    </main>
  );
}

export default DisplayProducts;


// PRODUCT LOADER
function ProductsLoader() {
  return (
    <div className="productsLoader">
      <div className="loaderSpinner" />
      <p>Loading collection...</p>
    </div>
  );
}
