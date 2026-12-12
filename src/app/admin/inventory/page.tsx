import { getProducts } from "@/lib/supabase";

/** Inventory — the real product list from the live catalog. */
export default async function AdminInventory() {
  const products = await getProducts();
  return (
    <div>
      <h1 className="font-display text-[28px] font-bold uppercase leading-tight">
        Inventory
      </h1>
      <p className="mt-1 text-[14.5px] text-muted">
        {products.length} products in the live catalog. Stock quantities are
        not tracked — products only show in stock or out of stock.
      </p>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white shadow-sm">
        <table className="w-full min-w-[560px] text-left text-[14.5px]">
          <thead>
            <tr className="border-b border-line text-[12.5px] uppercase text-muted">
              <th className="px-5 py-3 font-bold">Product</th>
              <th className="px-5 py-3 font-bold">Category</th>
              <th className="px-5 py-3 font-bold">Price</th>
              <th className="px-5 py-3 font-bold">Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.slug} className="border-b border-line last:border-0">
                <td className="px-5 py-3 font-semibold">{p.name}</td>
                <td className="px-5 py-3 text-muted">{p.category}</td>
                <td className="px-5 py-3 font-bold">
                  ${p.price.toFixed(2)}
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[12px] font-bold ${
                      p.inStock
                        ? "bg-leaf-bg text-leaf"
                        : "bg-brand/10 text-brand"
                    }`}
                  >
                    {p.inStock ? "In stock" : "Out of stock"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
