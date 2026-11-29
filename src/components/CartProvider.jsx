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
const CartContext = createContext(null);

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// ---- safe number helpers -------------------------------------------------
function toNumber(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

// quantity must be a whole number >= 1
function isValidQuantity(value) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1;
}

// never let a non-JSON / empty body throw
async function readJson(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

// ---- provider ------------------------------------------------------------
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pendingCount, setPendingCount] = useState(0);

  // ignore stale responses (out-of-order / after logout / after unmount)
  const requestSeq = useRef(0);
  // serialize cart mutations so rapid clicks can't race
  const mutationQueue = useRef(Promise.resolve());

  // Fetch cart from backend
  const fetchCart = useCallback(async () => {
    const seq = ++requestSeq.current;

    try {
      const response = await fetch(`${API_URL}/api/cart`, {
        credentials: "include",
        cache: "no-store",
      });

      const result = await readJson(response);

      // a newer request (or logout/unmount) has superseded this one
      if (seq !== requestSeq.current) {
        return { success: false, message: "Stale cart request." };
      }

      if (!response.ok) {
        const message =
          result?.message || `Failed to load cart (${response.status}).`;
        setError(message);
        return { success: false, message };
      }

      // require a real array; don't store undefined/null that would crash reduce
      if (!result?.success || !Array.isArray(result.items)) {
        const message =
          result?.message || "Unexpected cart response from server.";
        setError(message);
        return { success: false, message };
      }

      setCart(result.items);
      setError(null);
      return { success: true };
    } catch (err) {
      if (seq === requestSeq.current) {
        setError(err?.message || "Failed to load cart.");
      }
      return { success: false, message: err?.message };
    } finally {
      // only the newest request controls `loading`
      if (seq === requestSeq.current) {
        setLoading(false);
      }
    }
  }, []);

  // initial load.
  // No synchronous setState in the effect body; async IIFE + cancellation.
  useEffect(() => {
    let cancelled = false;

    (async () => {
      if (!cancelled) {
        await fetchCart();
      }
    })();

    return () => {
      cancelled = true;
      // invalidate any in-flight request so it can't set state afterwards
      requestSeq.current += 1;
    };
  }, [fetchCart]);

  // run mutations one-at-a-time (FIFO), never in parallel
  const runMutation = useCallback((task) => {
    setPendingCount((n) => n + 1);
    const result = mutationQueue.current.then(task, task);
    // keep the queue alive regardless of outcome
    mutationQueue.current = result.then(
      () => {},
      () => {}
    );
    return result.finally(() => setPendingCount((n) => n - 1));
  }, []);

  // Add product (backend adds quantity 1; sends { productId })
  const addToCart = useCallback(
    (productId) =>
      runMutation(async () => {
        if (productId == null || productId === "") {
          const message = "Missing product id.";
          setError(message);
          return { success: false, message };
        }

        try {
          const response = await fetch(`${API_URL}/api/cart`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ productId }),
          });

          const result = await readJson(response);

          if (!response.ok) {
            const message =
              result?.message || `Failed to add to cart (${response.status}).`;
            setError(message);
            return { success: false, message };
          }

          await fetchCart();
          return { success: true, message: result?.message };
        } catch (err) {
          const message = err?.message || "Failed to add to cart.";
          setError(message);
          return { success: false, message };
        }
      }),
    [fetchCart, runMutation]
  );

  // Update quantity (absolute; whole number >= 1; 0/invalid is rejected)
  const updateQuantity = useCallback(
    (productId, quantity) =>
      runMutation(async () => {
        if (productId == null || productId === "") {
          const message = "Missing product id.";
          setError(message);
          return { success: false, message };
        }

        if (!isValidQuantity(quantity)) {
          const message = "Quantity must be a whole number of at least 1.";
          setError(message);
          return { success: false, message };
        }

        const qty = Number(quantity);

        try {
          const response = await fetch(
            `${API_URL}/api/cart/${encodeURIComponent(productId)}`,
            {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              credentials: "include",
              body: JSON.stringify({ quantity: qty }),
            }
          );

          const result = await readJson(response);

          if (!response.ok) {
            const message =
              result?.message || `Failed to update quantity (${response.status}).`;
            setError(message);
            return { success: false, message };
          }

          await fetchCart();
          return { success: true, message: result?.message };
        } catch (err) {
          const message = err?.message || "Failed to update quantity.";
          setError(message);
          return { success: false, message };
        }
      }),
    [fetchCart, runMutation]
  );

  // Remove product
  const removeFromCart = useCallback(
    (productId) =>
      runMutation(async () => {
        if (productId == null || productId === "") {
          const message = "Missing product id.";
          setError(message);
          return { success: false, message };
        }

        try {
          const response = await fetch(
            `${API_URL}/api/cart/${encodeURIComponent(productId)}`,
            {
              method: "DELETE",
              credentials: "include",
            }
          );

          // body is optional; read defensively (empty 204 is fine)
          const result = await readJson(response);

          if (!response.ok) {
            const message =
              result?.message || `Failed to remove item (${response.status}).`;
            setError(message);
            return { success: false, message };
          }

          // always refresh; don't require a JSON body from DELETE
          await fetchCart();
          return { success: true, message: result?.message };
        } catch (err) {
          const message = err?.message || "Failed to remove item.";
          setError(message);
          return { success: false, message };
        }
      }),
    [fetchCart, runMutation]
  );

  // Clear local cart (e.g. after logout) without hitting the backend
  const clearCart = useCallback(() => {
    requestSeq.current += 1; // invalidate in-flight requests
    setCart([]);
    setError(null);
  }, []);

  // ---- cart calculations (numeric-safe) ----------------------------------
  const cartCount = cart.reduce(
    (total, item) => total + Math.max(0, toNumber(item?.quantity, 0)),
    0
  );

  const cartTotal = cart.reduce(
    (total, item) =>
      total + toNumber(item?.price, 0) * toNumber(item?.quantity, 0),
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
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
