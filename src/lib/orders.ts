/** Order types + helpers shared by the checkout form and /api/orders. */

export interface OrderItem {
  slug: string;
  name: string;
  price: number;
  qty: number;
  unit: string;
}

export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
}

export interface OrderDetails extends CustomerDetails {
  orderNumber: string;
  items: OrderItem[];
  subtotal: number;
  /** null = not decided yet (delivery under $35 is still undecided). */
  deliveryFee: number | null;
  total: number;
  createdAt: string;
}

export const FREE_DELIVERY_THRESHOLD = 35;

/** Free delivery on orders over $35; below that the fee is undecided. */
export function calcDeliveryFee(subtotal: number): number | null {
  return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : null;
}

/** e.g. AMM-20261212-7K3Q. Called only in the API route (never during render). */
export function generateOrderNumber(): string {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(
    d.getDate(),
  ).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `AMM-${ymd}-${rand}`;
}

export function formatMoney(n: number): string {
  return `$${n.toFixed(2)}`;
}

/**
 * Order status values stored in public.orders.status. The store moves an
 * order through Placed → Processing → Shipped → Delivered; Cancelled is
 * the terminal state when an order is called off.
 */
export const ORDER_STATUS_STEPS = [
  "placed",
  "processing",
  "shipped",
  "delivered",
] as const;

/**
 * Display label for a stored status value. Unknown values are shown
 * as-is (capitalized) — never replaced with an invented status.
 * A missing status means the order was placed (the DB default).
 */
export function formatOrderStatus(status: string | null | undefined): string {
  const s = (status ?? "").trim().toLowerCase();
  if (!s) return "Placed";
  return s.charAt(0).toUpperCase() + s.slice(1);
}
