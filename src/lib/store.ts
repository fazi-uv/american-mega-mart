/**
 * Store buying state.
 *
 * ORDERS_PAUSED = true locks buying while the store stays open for
 * browsing: Add to Cart is disabled everywhere, checkout is locked,
 * and /api/orders rejects new orders. Search, categories, product
 * pages, Deliver-to and the cart itself keep working.
 *
 * Flip to false to re-open buying. One flag — every buy surface reads it.
 */
export const ORDERS_PAUSED = true;

export const ORDERS_PAUSED_NOTICE =
  "Orders temporarily paused — coming soon";

/** Message shown when a shopper taps a locked buy button. */
export const ORDERS_LOCKED_TOAST =
  "🔒 Buying is paused for now — coming soon";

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
