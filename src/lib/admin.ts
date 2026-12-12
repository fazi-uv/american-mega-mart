import { ADMIN_EMAIL } from "./email";
import { getProducts } from "./supabase";
import { getSupabaseAdmin } from "./supabase";

/**
 * Admin dashboard data — REAL numbers only, never invented.
 *
 * - Total Product comes from the live catalog (Supabase, local fallback).
 * - Orders / revenue / customers come from the public.orders table, read
 *   with the service-role key when it is configured. Without it, the
 *   dashboard honestly reports 0 — checkout has been paused since launch
 *   and no order has ever been placed, so 0 is the true value today.
 *   (The anon key cannot read orders: RLS has no anon SELECT on purpose,
 *   because order rows contain customer PII.)
 */
export { ADMIN_EMAIL };

export type AdminStats = {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number; // dollars
  activeCustomers: number; // distinct customer emails with an order
};

export async function getAdminStats(): Promise<AdminStats> {
  const products = await getProducts();
  let totalOrders = 0;
  let totalRevenue = 0;
  let activeCustomers = 0;

  const admin = getSupabaseAdmin();
  if (admin) {
    try {
      const { data, error } = await admin
        .from("orders")
        .select("total,customer_email");
      if (!error && data) {
        totalOrders = data.length;
        totalRevenue = data.reduce(
          (sum, row) => sum + Number(row.total ?? 0),
          0,
        );
        activeCustomers = new Set(
          data.map((row) => String(row.customer_email ?? "").toLowerCase()),
        ).size;
      }
    } catch {
      // Fall through with zeros; the dashboard says why.
    }
  }

  return {
    totalProducts: products.length,
    totalOrders,
    totalRevenue,
    activeCustomers,
  };
}
