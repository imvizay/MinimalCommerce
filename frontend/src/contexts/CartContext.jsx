
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";

import { useUserContext } from "./UserContext";

import {
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  loadCartFromDb,
  saveCartIntoDb,
  removeCartItemFromDb,
  updateCartItemQuantity,
} from "../services/api/users/cart";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loadingId, setLoadingId] = useState(null);

  const debounceRef = useRef({});
  const queryClient = useQueryClient();

  const { user } = useUserContext();

  const cartQueryKey = ["cart", user?.id];

  // =========================================
  // FETCH CART
  // =========================================

  const {
    data,
    isPending,
  } = useQuery({
    queryKey: cartQueryKey,
    queryFn: loadCartFromDb,
    enabled: !!user,
  });

  // =========================================
  // SYNC DATABASE CART WITH LOCAL STATE
  // =========================================

  useEffect(() => {
    if (user && data) {
      setCart(data?.cart_items || []);
    }
  }, [data, user]);

  // =========================================
  // MERGE GUEST CART INTO DATABASE
  // =========================================

  useEffect(() => {
    const mergeCart = async () => {
      try {
        if (user) {
          const storedCart = localStorage.getItem("cart");

          if (
            storedCart &&
            storedCart !== "undefined"
          ) {
            const guestCart = JSON.parse(storedCart);

            for (const item of guestCart) {
              await saveCartIntoDb({
                product_id: item.id,
                variant_id: null,
                quantity: item.quantity || 1,
              });
            }

            localStorage.removeItem("cart");

            await queryClient.invalidateQueries({
              queryKey: cartQueryKey,
            });
          }
        } else {
          const storedCart = localStorage.getItem("cart");

          if (storedCart && storedCart !== "undefined") {
            setCart(JSON.parse(storedCart));
          }
        }
      } catch (error) {
        console.error("Error merging cart:", error);
      }
    };

    mergeCart();
  }, [user]);

  // =========================================
  // SYNC GUEST CART WITH LOCAL STORAGE
  // =========================================

  useEffect(() => {
    if (!user) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart, user]);

  // =========================================
  // ADD TO CART - OPTIMISTIC UPDATE
  // =========================================

  const addToCart = async (product) => {
    if (loadingId === product.id) return;

    setLoadingId(product.id);

    // Keep a snapshot for rollback.
    const previousCart = [...cart];

    // Update frontend immediately.
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id
      );

      if (existing) {
        if (Number(existing.quantity) >= 10) {
          return prev;
        }

        return prev.map((item) =>
          item.id === product.id
            ? {
              ...item,
              quantity: Number(item.quantity || 1) + 1,
            }
            : item
        );
      }

      return [
        ...prev,
        {
          ...product,
          quantity: 1,
        },
      ];
    });

    // Guest cart is already persisted by the localStorage effect.
    if (!user) {
      setLoadingId(null);
      return;
    }

    try {
      await saveCartIntoDb({
        product_id: product.id,
        variant_id: null,
        quantity: 1,
      });

      // Refresh the server cache after successful save.
      await queryClient.invalidateQueries({
        queryKey: cartQueryKey,
      });

    } catch (error) {
      console.error("Failed to add product to cart:", error);

      // Roll back optimistic update.
      setCart(previousCart);

    } finally {
      setLoadingId(null);
    }
  };

  // =========================================
  // REMOVE CART ITEM
  // =========================================

  const removeFromCart = async (id) => {
    const previousCart = [...cart];

    // Update frontend immediately.
    setCart((prev) =>
      prev.filter((item) => item.id !== id)
    );

    // Guest cart needs no API call.
    if (!user) return;

    try {
      await removeCartItemFromDb(id);

      await queryClient.invalidateQueries({
        queryKey: cartQueryKey,
      });

    } catch (error) {
      console.error("Failed to remove cart item:", error);

      // Restore previous cart.
      setCart(previousCart);
    }
  };

  // =========================================
  // UPDATE QUANTITY - OPTIMISTIC + DEBOUNCE
  // =========================================

  const updateQty = (productId, delta) => {
    // Save original cart only once during a debounce cycle.
    if (!debounceRef.current[productId]) {
      debounceRef.current[productId] = {
        timer: null,
        previousCart: [...cart],
      };
    }

    const pendingUpdate = debounceRef.current[productId];

    // Immediately update frontend.
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== productId) return item;

        const updatedQuantity = Math.min(
          10,
          Math.max(1, Number(item.quantity || 1) + delta)
        );

        return {
          ...item,
          quantity: updatedQuantity,
        };
      })
    );

    // Guest cart is automatically persisted.
    if (!user) return;

    // Clear previous debounce timer.
    if (pendingUpdate.timer) {
      clearTimeout(pendingUpdate.timer);
    }

    pendingUpdate.timer = setTimeout(async () => {
      // Read the latest quantity instead of using a stale closure.
      const latestItem = cartRef.current.find(
        (item) => item.id === productId
      );

      if (!latestItem) {
        delete debounceRef.current[productId];
        return;
      }

      try {
        await updateCartItemQuantity({
          id: productId,
          quantity: latestItem.quantity,
        });

        await queryClient.invalidateQueries({
          queryKey: cartQueryKey,
        });

      } catch (error) {
        console.error("Failed to update cart quantity:", error);

        setCart(pendingUpdate.previousCart);
      } finally {
        delete debounceRef.current[productId];
      }
    }, 500);
  };

  // =========================================
  // KEEP LATEST CART AVAILABLE TO DEBOUNCE
  // =========================================

  const cartRef = useRef(cart);

  useEffect(() => {
    cartRef.current = cart;
  }, [cart]);

  // =========================================
  // TOTAL CART ITEMS
  // =========================================

  const totalCartItems = cart.reduce(
    (total, item) => total + Number(item.quantity || 1),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,

        loading: isPending,
        cartLoading: isPending,

        loadingId,
        totalCartItems,

        addToCart,
        removeFromCart,
        updateQty,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// =========================================
// CART HOOK
// =========================================

export const useCart = () => {
  return useContext(CartContext);
};
