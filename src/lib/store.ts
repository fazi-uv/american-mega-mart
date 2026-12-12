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
