const RETURN_TO_KEY = "noore-auth-return-to";
const PENDING_CART_ACTION_KEY = "noore-pending-cart-action";

function isSafeInternalPath(path) {
  return (
    typeof path === "string" &&
    path.startsWith("/") &&
    !path.startsWith("//")
  );
}

// Remember where the user was headed (defaults to the current page) so
// they can be sent back there after logging in.
export function rememberReturnTo(path) {
  const target = isSafeInternalPath(path)
    ? path
    : typeof window !== "undefined"
      ? window.location.pathname
      : "/";

  try {
    sessionStorage.setItem(RETURN_TO_KEY, target);
  } catch {}

  return target;
}

export function consumeReturnTo(fallback = "/") {
  try {
    const value = sessionStorage.getItem(RETURN_TO_KEY);
    sessionStorage.removeItem(RETURN_TO_KEY);
    return isSafeInternalPath(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

// Save a cart action taken while logged out so it can be replayed
// immediately after login.
export function savePendingCartAction({ productId, returnTo } = {}) {
  if (!productId) return;

  const safeReturnTo = rememberReturnTo(returnTo);

  try {
    sessionStorage.setItem(
      PENDING_CART_ACTION_KEY,
      JSON.stringify({ productId, returnTo: safeReturnTo })
    );
  } catch {}
}

export function consumePendingCartAction() {
  try {
    const raw = sessionStorage.getItem(PENDING_CART_ACTION_KEY);
    sessionStorage.removeItem(PENDING_CART_ACTION_KEY);

    if (!raw) return null;

    const parsed = JSON.parse(raw);
    return parsed?.productId ? parsed : null;
  } catch {
    return null;
  }
}
