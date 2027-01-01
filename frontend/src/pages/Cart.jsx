
import React, { useState } from "react";
import "@/assets/css/cart/cart.css";

import { useCart } from "@contexts/CartContext";
import { useUserContext } from "@contexts/UserContext";
import { useNavigate } from "react-router-dom";

import LoginPromptModal from "@components/LoginPrompt";
import { loadRazorPayScript } from "@utils/loadRazorpayScript";
import { createOrder, verifyPayment } from "@services/api/payments/create_order";
import { getCheckoutId } from "@utils/checkoutId";

import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

function Cart() {
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const { user } = useUserContext();
  const navigate = useNavigate();

  const {
    cartLoading,
    cart,
    updateQty,
    removeFromCart,
    setCart,
  } = useCart();

  const checkoutId = getCheckoutId();

  const formatPrice = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.pro_price) * item.quantity,
    0
  );

  // CHECKOUT
  const handleCheckout = async () => {
    if (!user) {
      setShowLoginPrompt(true);
      return;
    }

    if (checkoutLoading) return;

    setCheckoutLoading(true);

    try {
      const isLoaded = await loadRazorPayScript();

      if (!isLoaded) {
        throw new Error("Payment service is currently unavailable.");
      }

      const order = await createOrder({
        checkout_id: checkoutId,
      });

      if (!order?.razorpay_order_id) {
        throw new Error("Unable to create payment order.");
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        order_id: order.razorpay_order_id,
        amount: order.amount,
        currency: order.currency,

        name: "MinimalCommerce",
        description: "Order Payment",

        prefill: {
          name: user?.email?.split("@")[0] || "User",
          contact: user?.contact || "",
        },

        retry: {
          enabled: true,
        },

        handler: async (response) => {
          try {
            const verification = await verifyPayment(response);

            // Only clear cart after backend confirms payment.
            if (
              !verification?.success ||
              verification?.payment_status !== "paid"
            ) {
              throw new Error("Payment verification was unsuccessful.");
            }

            localStorage.removeItem("mc-checkoutId");
            localStorage.removeItem("cart");

            setCart([]);

            navigate("/my-orders");
          } catch (error) {
            console.error("Payment verification failed:", error);
            alert(
              "Payment verification is pending. Please check your order status or contact support."
            );
          }
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (response) => {
        console.error("Payment failed:", response);
        alert("Payment failed. Please try again.");
      });

      razorpay.open();

    } catch (error) {
      console.error("Checkout error:", error);
      alert(
        error?.response?.data?.detail ||
        error.message ||
        "Unable to proceed with checkout."
      );
    } finally {
      setCheckoutLoading(false);
    }
  };

  // LOADING
  if (cartLoading) {
    return (
      <div className="cartLoading">
        <div className="cartSpinner" />
        <p>Loading your shopping bag...</p>
      </div>
    );
  }

  // EMPTY CART
  if (!cart || cart.length === 0) {
    return (
      <main className="cartEmpty">
        <div className="cartEmptyContent">
          <ShoppingBag size={42} strokeWidth={1.3} />

          <h2>Your shopping bag is empty</h2>

          <p>
            Discover something you love and add it to your collection.
          </p>

          <button
            type="button"
            onClick={() => navigate("/")}
          >
            Explore Products
            <ArrowRight size={16} />
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="cartPage">

      {showLoginPrompt && (
        <LoginPromptModal
          onClose={() => setShowLoginPrompt(false)}
        />
      )}

      {/* PAGE HEADER */}
      <header className="cartPageHeader">
        <div>
          <span className="cartEyebrow">YOUR SELECTION</span>
          <h1>Shopping Bag</h1>
          <p>
            {cart.length} {cart.length === 1 ? "item" : "items"} in your bag
          </p>
        </div>
      </header>

      <div className="cartLayout">

        {/* CART ITEMS */}
        <section className="cartItems">

          <div className="cartSectionHeader">
            <h2>Cart Items</h2>
            <span>{cart.length} Items</span>
          </div>

          {cart.map((item) => {
            const image =
              item.preview_image || item.images?.[0]?.image;

            return (
              <article className="cartCard" key={item.id}>

                <img
                  className="cartProductImage"
                  src={image || "/placeholder-product.png"}
                  alt={item.product_name || item.pro_name}
                />

                <div className="cartDetails">

                  <div className="cartProductInfo">
                    <span className="cartCategory">
                      {item.category?.name || "Collection"}
                    </span>

                    <h3>
                      {item.product_name || item.pro_name}
                    </h3>

                    <p className="cartItemPrice">
                      {formatPrice(item.pro_price)}
                    </p>
                  </div>

                  <div className="cartItemActions">

                    {/* QUANTITY */}
                    <div className="qtyControl">
                      <button
                        type="button"
                        disabled={item.quantity <= 1}
                        onClick={() => updateQty(item.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        disabled={item.quantity >= 10}
                        onClick={() => updateQty(item.id, 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    {/* REMOVE */}
                    <button
                      type="button"
                      className="removeBtn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>

                  </div>
                </div>

                <div className="cartItemTotal">
                  {formatPrice(item.pro_price * item.quantity)}
                </div>

              </article>
            );
          })}
        </section>

        {/* ORDER SUMMARY */}
        <aside className="cartSummary">

          <h2>Order Summary</h2>

          <div className="summaryDetails">

            <div className="summaryRow">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div className="summaryRow">
              <span>Delivery</span>
              <span className="freeDelivery">Free</span>
            </div>

          </div>

          <div className="summaryTotal">
            <span>Total Amount</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>

          <button
            type="button"
            className="checkoutBtn"
            onClick={handleCheckout}
            disabled={checkoutLoading}
          >
            {checkoutLoading ? (
              "Preparing Checkout..."
            ) : (
              <>
                Proceed to Checkout
                <ArrowRight size={17} />
              </>
            )}
          </button>

          <div className="checkoutSecurity">
            <ShieldCheck size={17} />
            <span>Secure payment processing</span>
          </div>

        </aside>
      </div>
    </main>
  );
}

export default Cart;
