/**
 * Store buying state.
 *
 * ORDERS_PAUSED = true locks CHECKOUT only: the cart's "Proceed to
 * Checkout" button and the checkout page's "Place Order" are locked,
 * and /api/orders rejects new orders. Adding products to the cart stays
 * OPEN — no lock on Add to Cart anywhere (homepage, Shop, product page).
 * Search, categories, product pages, Deliver-to and the cart itself keep
 * working.
 *
 * Flip to false to re-open checkout. One flag — every checkout surface
 * reads it.
 */
export const ORDERS_PAUSED = true;

export const ORDERS_PAUSED_NOTICE =
  "Orders are paused while we prepare to open — browsing and your cart are open";

export const ORDERS_PAUSED_SHORT = "Orders paused — store opening soon";

/** Message shown when a shopper taps a locked buy button. */
export const ORDERS_LOCKED_TOAST =
  "🔒 Checkout is paused while we prepare to open — your cart is saved";

/**
 * Tells the site-wide toast (mounted once in the root layout) to show the
 * buying-paused message. Locked buy buttons call this instead of acting —
 * no cart or order action happens.
 */
export function notifyBuyingLocked() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("amm:buying-locked"));
  }
}
