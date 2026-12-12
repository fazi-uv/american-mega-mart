import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export type MyOrder = {
  order_number: string;
  created_at: string;
  total: number;
  email_sent: boolean;
  items_count: number;
  status: string;
};

/**
 * GET /api/my-orders — the signed-in customer's own orders, newest first.
 * Real data only, from public.orders. The RLS policy "orders_select_own"
 * (migration 002) lets an authenticated user read only rows whose
 * customer_email matches their Auth email; anyone else gets 401, and
 * without the policy the query simply returns no rows.
 */
export async function GET() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.json({ orders: [] as MyOrder[] });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user?.email) {
    return NextResponse.json(
      { error: "Sign in required" },
      { status: 401 },
    );
  }

  const { data, error } = await supabase
    .from("orders")
    .select("order_number,created_at,total,email_sent,items,status")
    .eq("customer_email", user.email)
    .order("created_at", { ascending: false });

  if (error || !data) {
    return NextResponse.json({ orders: [] as MyOrder[] });
  }

  const orders: MyOrder[] = data.map((row) => ({
    order_number: String(row.order_number),
    created_at: String(row.created_at),
    total: Number(row.total ?? 0),
    email_sent: Boolean(row.email_sent),
    items_count: Array.isArray(row.items) ? row.items.length : 0,
    status: String(row.status ?? "placed"),
  }));

  return NextResponse.json({ orders });
}
