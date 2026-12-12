import AdminEmptyState from "@/components/AdminEmptyState";
import { getAdminStats } from "@/lib/admin";

/**
 * Admin Dashboard Overview — screenshot layout, store theme, REAL data.
 * Total Product is live from the catalog (78). Orders, revenue and
 * customers are 0 because checkout is paused and no order has ever been
 * placed — shown as 0 with the reason, never with invented numbers.
 * Charts and stock lists show honest empty states until real data exists.
 */
export default async function AdminDashboard() {
  const stats = await getAdminStats();

  const cards = [
    {
      label: "Total Revenue",
      value: `$${stats.totalRevenue.toFixed(2)}`,
      note:
        stats.totalOrders === 0
          ? "No orders yet — checkout is paused"
          : `${stats.totalOrders} order${stats.totalOrders === 1 ? "" : "s"} so far`,
      accent: "bg-navy text-white",
      icon: "💰",
    },
    {
      label: "Total Order",
      value: String(stats.totalOrders),
      note:
        stats.totalOrders === 0
          ? "No orders yet — checkout is paused"
          : "Orders placed on the store",
      accent: "bg-white",
      icon: "🛒",
    },
    {
      label: "Total Product",
      value: String(stats.totalProducts),
      note: "Live from the catalog · 16 categories",
      accent: "bg-white",
      icon: "📦",
    },
    {
      label: "Active Customers",
      value: String(stats.activeCustomers),
      note:
        stats.activeCustomers === 0
          ? "No customers with orders yet"
          : "Customers who have ordered",
      accent: "bg-white",
      icon: "👥",
    },
  ];

  return (
    <div>
      <h1 className="font-display text-[28px] font-bold uppercase leading-tight sm:text-[32px]">
        Dashboard Overview
      </h1>
      <p className="mt-1 text-[14.5px] text-muted">
        Welcome back! Your store&apos;s performance view.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className={`rounded-2xl border border-line p-5 shadow-sm ${c.accent}`}
          >
            <div className="flex items-center justify-between gap-2">
              <p
                className={`text-[14px] font-semibold ${c.accent === "bg-white" ? "text-muted" : "text-white/80"}`}
              >
                {c.label}
              </p>
              <span aria-hidden className="text-xl">
                {c.icon}
              </span>
            </div>
            <p className="mt-2 font-display text-[32px] font-bold leading-none">
              {c.value}
            </p>
            <p
              className={`mt-2 text-[12.5px] leading-snug ${c.accent === "bg-white" ? "text-muted" : "text-white/70"}`}
            >
              {c.note}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-5">
        <section className="rounded-2xl border border-line bg-white p-5 shadow-sm xl:col-span-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-[20px] font-bold uppercase">
              Sales &amp; Purchase
            </h2>
            <span className="rounded-full border border-line px-3 py-1 text-[12.5px] font-semibold text-muted">
              Weekly
            </span>
          </div>
          <div className="mt-4 flex h-48 items-center justify-center rounded-xl bg-[#f4f6f8] px-4 text-center">
            <p className="max-w-sm text-[14px] leading-relaxed text-muted">
              No sales data yet — this chart will fill in once orders start.
              Checkout is temporarily paused.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-white p-5 shadow-sm xl:col-span-2">
          <h2 className="font-display text-[20px] font-bold uppercase">
            Order Summary
          </h2>
          <div className="mt-4 flex h-48 items-center justify-center rounded-xl bg-[#f4f6f8] px-4 text-center">
            <p className="max-w-sm text-[14px] leading-relaxed text-muted">
              No orders yet — the ordered vs delivered summary will appear
              once the store starts selling.
            </p>
          </div>
        </section>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-5">
        <section className="rounded-2xl border border-line bg-white p-5 shadow-sm xl:col-span-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-[20px] font-bold uppercase">
              Top Selling Stock
            </h2>
          </div>
          <div className="mt-4">
            <AdminEmptyState
              title="No sales yet"
              text="Top sellers will appear here once orders start. Right now checkout is paused, so nothing has sold."
            />
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-white p-5 shadow-sm xl:col-span-2">
          <h2 className="font-display text-[20px] font-bold uppercase">
            Low Quantity Stock
          </h2>
          <div className="mt-4">
            <AdminEmptyState
              title="Stock quantities are not tracked yet"
              text="Products only show in stock or out of stock — no per-product quantities exist in the catalog, so nothing to list here."
            />
          </div>
        </section>
      </div>
    </div>
  );
}
