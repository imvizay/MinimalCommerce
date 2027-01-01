
import React from "react";
import "@assets/css/products/product_display_card.css";

import { useCart } from "@contexts/CartContext";

function ProductCard({ product }) {
    const { loadingId, addToCart } = useCart();

    const isAdding = loadingId === product.id;

    const image = product?.images?.[0]?.image;

    return (
        <article className="productCard">

            {/* PRODUCT IMAGE */}
            <div className="productImageWrapper">

                <img
                    src={image || "/placeholder-product.png"}
                    alt={product.pro_name}
                    className="productImage"
                    loading="lazy"
                />

                {product?.category?.name && (
                    <span className="productCategory">
                        {product.category.name}
                    </span>
                )}

            </div>

            {/* PRODUCT INFORMATION */}
            <div className="productInfo">

                <h3 className="productTitle">
                    {product.pro_name}
                </h3>

                <div className="productPricing">

                    <span className="currentPrice">
                        ₹{Number(product.pro_price).toLocaleString("en-IN")}
                    </span>

                    {product.originalPrice && (
                        <span className="oldPrice">
                            ₹{Number(product.originalPrice).toLocaleString("en-IN")}
                        </span>
                    )}

                </div>

                {/* ADD TO CART */}
                <button
                    type="button"
                    className="addToCartBtn"
                    onClick={() => addToCart(product)}
                    disabled={isAdding}
                >
                    {isAdding ? "Adding..." : "Add to Cart"}
                </button>

            </div>

        </article>
    );
}

export default ProductCard;
