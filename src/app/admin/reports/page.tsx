import { getAdminStats } from "@/lib/admin";

/** Reports & Analytics — real numbers only, no invented charts. */
export default async function AdminReports() {
  const stats = await getAdminStats();
  const rows: { label: string; value: string; note: string }[] = [
    {
      label: "Total Revenue",
      value: `$${stats.totalRevenue.toFixed(2)}`,
      note: "No orders yet — checkout is paused.",
    },
    {
      label: "Total Orders",
      value: String(stats.totalOrders),
      note: "No orders have been placed.",
    },
    {
      label: "Total Products",
      value: String(stats.totalProducts),
      note: "Live from the catalog, across 16 categories.",
    },
    {
      label: "Active Customers",
      value: String(stats.activeCustomers),
      note: "Customers who have ordered.",
    },
  ];
  return (
    <div>
      <h1 className="font-display text-[28px] font-bold uppercase leading-tight">
        Reports &amp; Analytics
      </h1>
      <p className="mt-1 text-[14.5px] text-muted">
        Real store numbers. Charts and trends will appear once orders start
        coming in.
      </p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {rows.map((r) => (
          <div
            key={r.label}
            className="rounded-2xl border border-line bg-white p-5 shadow-sm"
          >
            <p className="text-[14px] font-semibold text-muted">{r.label}</p>
            <p className="mt-1 font-display text-[30px] font-bold leading-none">
              {r.value}
            </p>
            <p className="mt-2 text-[13px] leading-snug text-muted">
              {r.note}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
