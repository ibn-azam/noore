
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useRouter } from "next/navigation";
import { savePendingCartAction } from "@/lib/auth-return";

const CartContext = createContext(null);

// ---- safe number helpers ----

function toNumber(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function isValidQuantity(value) {
  if (typeof value === "boolean") {
    return false;
  }

  if (typeof value !== "number" && typeof value !== "string") {
    return false;
  }

  const n = Number(value);

  return Number.isSafeInteger(n) && n >= 1;
}

function hasProductId(value) {
  if (value === undefined || value === null) {
    return false;
  }

  if (typeof value === "boolean") {
    return false;
  }

  if (typeof value === "number") {
    return Number.isFinite(value);
  }

  if (typeof value === "string") {
    return value.trim() !== "";
  }

  return true;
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
  const router = useRouter();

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
    (productId, options = {}) =>
      runMutation(async () => {
        setError(null);

        if (!hasProductId(productId)) {
          const message = "Missing product id.";

          setError(message);

          return {
            success: false,
            message,
          };
        }

        try {
          const response = await fetch("/api/cart", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({ productId }),
          });

          const result = await readJson(response);

          if (response.status === 401 && !options?.skipAuthRedirect) {
            savePendingCartAction({
              productId,
              returnTo: options?.returnTo,
            });
            router.push("/login");

            return {
              success: false,
              message: "Please log in to continue.",
            };
          }

          if (!response.ok || result?.success === false) {
            throw new Error(
              result?.message || "Failed to add product."
            );
          }

          const refreshed = await fetchCart();

          return {
            success: refreshed?.success ?? true,
            message: result?.message,
          };
        } catch (err) {
          const message =
            (err instanceof Error
              ? err.message
              : err
                ? String(err)
                : "") || "Failed to add product.";

          await fetchCart();
          setError(message);

          return {
            success: false,
            message,
          };
        }
      }),
    [fetchCart, runMutation, router]
  );

  // Update quantity
  const updateQuantity = useCallback(
    (productId, quantity) =>
      runMutation(async () => {
        setError(null);

        if (!hasProductId(productId) || !isValidQuantity(quantity)) {
          const message = "Invalid product or quantity.";

          setError(message);

          return {
            success: false,
            message,
          };
        }

        const qty = Number(quantity);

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
                quantity: qty,
              }),
            }
          );

          const result = await readJson(response);

          if (!response.ok || result?.success === false) {
            throw new Error(
              result?.message || "Failed to update quantity."
            );
          }

          const refreshed = await fetchCart();

          return {
            success: refreshed?.success ?? true,
            message: result?.message,
          };
        } catch (err) {
          const message =
            (err instanceof Error
              ? err.message
              : err
                ? String(err)
                : "") || "Failed to update quantity.";

          await fetchCart();
          setError(message);

          return {
            success: false,
            message,
          };
        }
      }),
    [fetchCart, runMutation]
  );

  // Remove from cart
  const removeFromCart = useCallback(
    (productId) =>
      runMutation(async () => {
        setError(null);

        if (!hasProductId(productId)) {
          const message = "Missing product id.";

          setError(message);

          return {
            success: false,
            message,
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

          if (!response.ok || result?.success === false) {
            throw new Error(
              result?.message || "Failed to remove product."
            );
          }

          const refreshed = await fetchCart();

          return {
            success: refreshed?.success ?? true,
            message: result?.message,
          };
        } catch (err) {
          const message =
            (err instanceof Error
              ? err.message
              : err
                ? String(err)
                : "") || "Failed to remove product.";

          await fetchCart();
          setError(message);

          return {
            success: false,
            message,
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
      toNumber(item?.price) *
        Math.max(0, toNumber(item?.quantity)),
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
