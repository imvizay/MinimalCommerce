
import "@assets/css/admindashboard/admin_products.css";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Search, Plus, Pencil, Trash2, Package, Boxes } from "lucide-react";

import { loadAdminProducts } from "@services/api/admin/admin";
import { removeProductAPI } from "../../services/api/admin/products";
import { deleteAllProducts } from "../../services/api/admin/admin";

function AdminProducts() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const limit = 200;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["products", page],
    queryFn: () => loadAdminProducts(page),
    keepPreviousData: true,
  });

  const removeProductMutation = useMutation({
    mutationFn: (id) => removeProductAPI(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });

  const deleteMutation = useMutation({
    mutationKey: ['delete-all-products'],

    mutationFn: deleteAllProducts,

    onSuccess: () => {
      console.log("All products deleted successfully.");
    },

    onError: (error) => {
      console.log(error.response?.data || error.message);
    }
  });

  const products = data?.results || [];
  const totalPages = Math.ceil((data?.count || 0) / limit);

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return products;

    return products.filter((product) =>
      product.pro_name?.toLowerCase().includes(term)
    );
  }, [products, search]);

  const handleEdit = (id) => {
    navigate(`create-products?id=${id}`);
  };

  const handleRemove = (id, name) => {
    if (!id) return;

    const confirmed = window.confirm(
      `Are you sure you want to remove "${name}"?`
    );

    if (confirmed) {
      removeProductMutation.mutate(id);
    }
  };

  if (isPending) {
    return (
      <div className="products-feedback">
        <div className="products-spinner" />
        <p>Loading your products...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="products-feedback">
        <Package size={28} />
        <h3>Unable to load products</h3>
        <p>Something went wrong while fetching your inventory.</p>
        <button className="products-retry-btn" onClick={() => refetch()}>
          Try again
        </button>
      </div>
    );
  }


  const handleDeleteAll = () => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete all products?"
    );

    if (!confirmDelete) return;

    deleteMutation.mutate();

  };

  return (
    <section className="admin-products">
      <header className="products-header">
        <div className="products-heading">
          <span className="products-eyebrow">STORE MANAGEMENT</span>
          <h1>Products</h1>
          <p>
            Manage your catalogue, create products and
            keep your store inventory organised.
          </p>
        </div>

        <div className="products-header-actions">
          <button
            className="delete-all-products-btn"
            onClick={handleDeleteAll}
          >
            <Trash2 size={16} />
            Delete all products
          </button>

          <button
            className="create-product-btn"
            onClick={() => navigate("create-products")}
          >
            <Plus size={17} />
            Add product
          </button>
        </div>
      </header>

      {/* Overview */}
      <div className="product-stats">
        <article className="product-stat-card">
          <div className="product-stat-top">
            <span>Total products</span>
            <div className="product-stat-icon">
              <Package size={19} />
            </div>
          </div>
          <h2>{data?.count || 0}</h2>
          <p>Products in your catalogue</p>
        </article>

        <article className="product-stat-card">
          <div className="product-stat-top">
            <span>Showing now</span>
            <div className="product-stat-icon">
              <Boxes size={19} />
            </div>
          </div>
          <h2>{products.length}</h2>
          <p>Products on this page</p>
        </article>
      </div>

      {/* Catalogue */}
      <section className="products-directory">

        <div className="products-directory-header">
          <div>
            <h2>Product catalogue</h2>
            <p>Browse and manage your store listings.</p>
          </div>

          <div className="products-search">
            <Search size={17} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search product name..."
              aria-label="Search products on this page"
            />
          </div>
        </div>

        {removeProductMutation.isError && (
          <div className="products-alert">
            Unable to remove this product. Please try again.
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="products-empty">
            <div className="products-empty-icon">
              <Package size={25} />
            </div>
            <h3>{search ? "No matching products" : "No products yet"}</h3>
            <p>
              {search
                ? "Try searching with a different product name."
                : "Your product catalogue is currently empty."}
            </p>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => {
              const image = product.images?.[0]?.image;

              return (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    {image ? (
                      <img src={image} alt={product.pro_name} />
                    ) : (
                      <div className="product-image-placeholder">
                        <Package size={32} />
                        <span>No image available</span>
                      </div>
                    )}

                    <span className="product-id">
                      ID #{product.id}
                    </span>
                  </div>

                  <div className="product-info">
                    <h3 title={product.pro_name}>
                      {product.pro_name}
                    </h3>

                    <p className="product-price">
                      ₹{Number(product.pro_price || 0).toLocaleString("en-IN")}
                    </p>

                    <p className="product-description">
                      {product.pro_description || "No description available."}
                    </p>
                  </div>

                  <div className="product-actions">
                    <button
                      className="product-edit-btn"
                      onClick={() => handleEdit(product.id)}
                    >
                      <Pencil size={14} />
                      Edit
                    </button>

                    <button
                      className="product-remove-btn"
                      disabled={removeProductMutation.isPending}
                      onClick={() =>
                        handleRemove(product.id, product.pro_name)
                      }
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="products-pagination">
            <span>
              Page {page} of {totalPages}
            </span>

            <div className="products-pagination-controls">
              <button
                disabled={page === 1}
                onClick={() => setPage((current) => current - 1)}
              >
                Previous
              </button>

              <button
                disabled={!data?.next}
                onClick={() => setPage((current) => current + 1)}
              >
                Next
              </button>
            </div>
          </div>
        )}

      </section>
    </section>
  );
}

export default AdminProducts;
