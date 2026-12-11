"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CATEGORIES, type Category } from "@/lib/products";
import type { SortKey } from "./page";

const SORT_LABELS: Record<SortKey, string> = {
  featured: "Featured",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  name: "Name A–Z",
  rating: "Top Rated",
};

function buildUrl({
  category,
  q,
  sort,
}: {
  category: Category | "All";
  q: string;
  sort: SortKey;
}): string {
  const params = new URLSearchParams();
  if (category !== "All") params.set("category", category);
  if (q.trim() !== "") params.set("q", q.trim());
  if (sort !== "featured") params.set("sort", sort);
  const query = params.toString();
  return query ? `/shop?${query}` : "/shop";
}

export default function ShopControls({
  category,
  q,
  sort,
}: {
  category: Category | "All";
  q: string;
  sort: SortKey;
}) {
  const router = useRouter();
  const [value, setValue] = useState(q);

  // Keep the input in sync when the URL changes (e.g. back button).
  useEffect(() => setValue(q), [q]);

  // Debounced live search: update the URL as the user types.
  useEffect(() => {
    if (value === q) return;
    const t = window.setTimeout(() => {
      router.replace(buildUrl({ category, q: value, sort }));
    }, 350);
    return () => window.clearTimeout(t);
  }, [value, q, category, sort, router]);

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="sr-only" htmlFor="shop-search">
          Search products
        </label>
        <input
          id="shop-search"
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search rice, headphones, dog food…"
          className="w-full rounded-full border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-red-700 focus:ring-2 focus:ring-red-100 sm:max-w-sm"
        />
        <label className="sr-only" htmlFor="shop-sort">
          Sort products
        </label>
        <select
          id="shop-sort"
          value={sort}
          onChange={(e) =>
            router.replace(
              buildUrl({ category, q, sort: e.target.value as SortKey }),
            )
          }
          className="rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium outline-none focus:border-red-700"
        >
          {(Object.keys(SORT_LABELS) as SortKey[]).map((key) => (
            <option key={key} value={key}>
              {SORT_LABELS[key]}
            </option>
          ))}
        </select>
      </div>

      <div
        className="mt-5 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by category"
      >
        {(["All", ...CATEGORIES] as const).map((cat) => (
          <Link
            key={cat}
            href={buildUrl({ category: cat, q, sort })}
            aria-current={category === cat ? "true" : undefined}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              category === cat
                ? "bg-red-700 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:border-red-700 hover:text-red-700"
            }`}
          >
            {cat}
          </Link>
        ))}
      </div>
    </div>
  );
}
