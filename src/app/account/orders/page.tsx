import Link from "next/link";
import { Suspense } from "react";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { formatMoney, formatOrderStatus } from "@/lib/orders";

/** Pill colour for a status badge. Placed = navy, the rest follow the store palette. */
function statusBadgeClass(status: string): string {
  switch (status.trim().toLowerCase()) {
    case "processing":
      return "bg-amber-bg text-[#7a5200] border-amber/60";
    case "shipped":
    case "delivered":
      return "bg-[#e7f5ec] text-[#14532d] border-[#177245]/40";
    case "cancelled":
      return "bg-[#fdecec] text-brand border-brand/40";
    default: // placed (and any unknown value)
      return "bg-navy text-white border-navy";
  }
}

/**
 * My Orders — the signed-in customer's own orders, ALL of them
 * (newest first). Each row links to its full detail page.
 * Real data only, from public.orders.
 */
export default function OrdersPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <h1 className="font-display text-[28px] font-bold uppercase leading-tight sm:text-[32px]">
        My Orders
      </h1>
      <p className="mt-1 text-[14.5px] text-muted">
        Every order you have placed with American Mega Mart.
      </p>
      <Suspense
        fallback={
          <p className="mt-6 text-[14.5px] text-muted">Loading orders…</p>
        }
      >
        <OrderList />
      </Suspense>
    </div>
  );
}

async function OrderList() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = (await supabase?.auth.getUser()) ?? { data: { user: null } };
  if (!supabase || !user?.email) {
    return (
      <div className="mt-6 max-w-2xl rounded-2xl border border-dashed border-line bg-white px-6 py-10 text-center shadow-sm">
        <p className="text-[17px] font-bold">Sign in to see your orders</p>
        <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-muted">
          Your orders are private to your account.
        </p>
        <Link
          href="/login"
          className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
        >
          Sign in
        </Link>
      </div>
    );
  }

  const { data } = await supabase
    .from("orders")
    .select("order_number,created_at,total,email_sent,items,status")
    .eq("customer_email", user.email)
    .order("created_at", { ascending: false });

  const orders = data ?? [];
  if (orders.length === 0) {
    return (
      <div className="mt-6 max-w-2xl rounded-2xl border border-dashed border-line bg-white px-6 py-10 text-center shadow-sm">
        <p className="text-[17px] font-bold">No orders yet</p>
        <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-muted">
          You haven&apos;t placed an order yet. Checkout is temporarily
          paused, so no order has been placed.
        </p>
        <Link
          href="/shop"
          className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <ul className="mt-6 grid max-w-2xl gap-3">
      {orders.map((o) => (
        <li key={String(o.order_number)}>
          <Link
            href={`/account/orders/${encodeURIComponent(String(o.order_number))}`}
            className="block rounded-2xl border border-line bg-white px-5 py-4 shadow-sm transition hover:border-navy/40 hover:shadow-md"
          >
            <p className="flex items-center justify-between gap-2 text-[15px] font-bold">
              <span>{String(o.order_number)}</span>
              <span>{formatMoney(Number(o.total ?? 0))}</span>
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-[13.5px] text-muted">
              <span>
                {new Date(String(o.created_at)).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
                {" · "}
                {Array.isArray(o.items) ? o.items.length : 0} item
                {Array.isArray(o.items) && o.items.length === 1 ? "" : "s"}
                {o.email_sent ? " · Confirmation email sent" : ""}
              </span>
              <span
                className={`inline-block rounded-full border px-2.5 py-0.5 text-[12px] font-bold ${statusBadgeClass(String((o as { status?: unknown }).status ?? "placed"))}`}
              >
                {formatOrderStatus(
                  String((o as { status?: unknown }).status ?? "placed"),
                )}
              </span>
            </p>
            <p className="mt-2 text-[13.5px] font-semibold text-navy">
              View details →
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
