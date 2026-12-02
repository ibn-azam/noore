
"use client";

import { authClient } from "@/lib/auth-client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const CartContext = createContext(null);

// ---- safe number helpers ----

function toNumber(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function isValidQuantity(value) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1;
}

async function readJson(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

// ---- provider ----

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pendingCount, setPendingCount] = useState(0);

  const requestSeq = useRef(0);
  const mutationQueue = useRef(Promise.resolve());

  // Fetch cart
  const fetchCart = useCallback(async () => {
    const seq = ++requestSeq.current;

    try {
      const response = await fetch("/api/cart", {
        method: "GET",
        cache: "no-store",
        credentials: "include",
      });

      const result = await readJson(response);

      if (seq !== requestSeq.current) {
        return { success: false, message: "Stale cart request." };
      }

      if (!response.ok) {
        const message =
          result?.message || "Failed to load cart.";

        setError(message);
        return { success: false, message };
      }

      if (!result?.success || !Array.isArray(result.items)) {
        const message =
          result?.message || "Unexpected cart response.";

        setError(message);
        return { success: false, message };
      }

      setCart(result.items);
      setError(null);

      return { success: true };
    } catch (err) {
      const message = err?.message || "Failed to load cart.";

      if (seq === requestSeq.current) {
        setError(message);
      }

      return { success: false, message };
    } finally {
      if (seq === requestSeq.current) {
        setLoading(false);
      }
    }
  }, []);

  // Initial cart loading
  useEffect(() => {
    let cancelled = false;

    const loadCart = async () => {
      if (!cancelled) {
        await fetchCart();
      }
    };

    loadCart();

    return () => {
      cancelled = true;
      requestSeq.current += 1;
    };
  }, [fetchCart]);

  // Queue mutations
  const runMutation = useCallback((task) => {
    setPendingCount((n) => n + 1);

    const result = mutationQueue.current.then(task, task);

    mutationQueue.current = result.then(
      () => {},
      () => {}
    );

    return result.finally(() => {
      setPendingCount((n) => n - 1);
    });
  }, []);

  // Add to cart
  const addToCart = useCallback(
    (productId) =>
      runMutation(async () => {
        if (!productId) {
          return {
            success: false,
            message: "Missing product id.",
          };
        }
        const {data:tokenData} = await authClient.token()

        try {
          const response = await fetch("/api/cart", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              authorization:`Bearer ${tokenData?.token}`
            },
            credentials: "include",
            body: JSON.stringify({ productId }),
          });

          const result = await readJson(response);

          if (!response.ok) {
            throw new Error(
              result?.message || "Failed to add product."
            );
          }

          await fetchCart();

          return {
            success: true,
            message: result?.message,
          };
        } catch (err) {
          setError(err.message);

          return {
            success: false,
            message: err.message,
          };
        }
      }),
    [fetchCart, runMutation]
  );

  // Update quantity
  const updateQuantity = useCallback(
    (productId, quantity) =>
      runMutation(async () => {
        if (!productId || !isValidQuantity(quantity)) {
          return {
            success: false,
            message: "Invalid product or quantity.",
          };
        }

        try {
          const response = await fetch(
            `/api/cart/${encodeURIComponent(productId)}`,
            {
              method: "PATCH",
              headers: {
                "Content-Type": "application/json",
              },
              credentials: "include",
              body: JSON.stringify({
                quantity: Number(quantity),
              }),
            }
          );

          const result = await readJson(response);

          if (!response.ok) {
            throw new Error(
              result?.message || "Failed to update quantity."
            );
          }

          await fetchCart();

          return {
            success: true,
            message: result?.message,
          };
        } catch (err) {
          setError(err.message);

          return {
            success: false,
            message: err.message,
          };
        }
      }),
    [fetchCart, runMutation]
  );

  // Remove from cart
  const removeFromCart = useCallback(
    (productId) =>
      runMutation(async () => {
        if (!productId) {
          return {
            success: false,
            message: "Missing product id.",
          };
        }

        try {
          const response = await fetch(
            `/api/cart/${encodeURIComponent(productId)}`,
            {
              method: "DELETE",
              credentials: "include",
            }
          );

          const result = await readJson(response);

          if (!response.ok) {
            throw new Error(
              result?.message || "Failed to remove product."
            );
          }

          await fetchCart();

          return {
            success: true,
            message: result?.message,
          };
        } catch (err) {
          setError(err.message);

          return {
            success: false,
            message: err.message,
          };
        }
      }),
    [fetchCart, runMutation]
  );

  // Clear cart locally
  const clearCart = useCallback(() => {
    requestSeq.current += 1;
    setCart([]);
    setError(null);
  }, []);

  // Cart calculations
  const cartCount = cart.reduce(
    (total, item) =>
      total + Math.max(0, toNumber(item?.quantity)),
    0
  );

  const cartTotal = cart.reduce(
    (total, item) =>
      total +
      toNumber(item?.price) * toNumber(item?.quantity),
    0
  );

  const value = useMemo(
    () => ({
      items: cart,
      loading,
      error,
      pending: pendingCount > 0,
      cartCount,
      cartTotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      fetchCart,
    }),
    [
      cart,
      loading,
      error,
      pendingCount,
      cartCount,
      cartTotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      fetchCart,
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}
