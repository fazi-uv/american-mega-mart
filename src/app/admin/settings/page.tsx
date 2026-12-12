import { CONTACT_EMAIL } from "@/lib/help-bot";

/** Settings — real store facts, read-only. */
export default function AdminSettings() {
  const facts: { label: string; value: string }[] = [
    { label: "Store name", value: "American Mega Mart" },
    { label: "Website", value: "www.americanmegamart.com" },
    { label: "Contact email", value: CONTACT_EMAIL },
    { label: "Free delivery", value: "On orders over $35" },
    { label: "Delivery fee under $35", value: "Calculated at checkout" },
    { label: "Catalog", value: "78 products · 16 categories" },
    { label: "Checkout", value: "Temporarily paused — coming soon" },
    { label: "Payment (planned)", value: "SafePay" },
  ];
  return (
    <div>
      <h1 className="font-display text-[28px] font-bold uppercase leading-tight">
        Setting
      </h1>
      <p className="mt-1 text-[14.5px] text-muted">
        Store details. Editing settings is not available here yet.
      </p>
      <div className="mt-6 max-w-2xl overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
        {facts.map((f) => (
          <div
            key={f.label}
            className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3.5 last:border-0"
          >
            <span className="text-[14px] font-semibold text-muted">
              {f.label}
            </span>
            <span className="text-[14.5px] font-bold">{f.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
