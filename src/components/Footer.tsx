import Link from "next/link";
import { CATEGORIES } from "@/lib/products";

/** Static year — new Date() is not allowed during prerendering (Next 16 cacheComponents). */
const COPYRIGHT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="mt-auto bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="text-lg font-extrabold text-white">
            American Mega Mart
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            Your neighborhood general store, online. Groceries, electronics,
            fashion, beauty, pet food, baby &amp; kids, books, perfumes and
            more — delivered across the USA.
          </p>
          <p className="mt-3 text-sm font-semibold text-white">
            americanmegamart.com
          </p>
        </div>
        <nav aria-label="Shop by category">
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            Shop by Category
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {CATEGORIES.map((cat) => (
              <li key={cat}>
                <Link
                  href={`/shop?category=${encodeURIComponent(cat)}`}
                  className="hover:text-white"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            Good to Know
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Free delivery on orders over $35</li>
            <li>Secure checkout — SafePay (coming soon)</li>
            <li>Easy returns within 7 days</li>
            <li>Questions? Email hello@americanmegamart.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-400">
        © {COPYRIGHT_YEAR} American Mega Mart. All rights reserved.
      </div>
    </footer>
  );
}
