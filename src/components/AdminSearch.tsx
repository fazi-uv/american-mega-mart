"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type AdminSearchProduct = {
  slug: string;
  name: string;
  category: string;
  price: number;
};

/**
 * Admin topbar search — searches the real product catalog (name +
 * category) and links to the product page. No fake results.
 */
export default function AdminSearch({
  products,
}: {
  products: AdminSearchProduct[];
}) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const query = q.trim().toLowerCase();
  const results =
    query.length < 2
      ? []
      : products
          .filter(
            (p) =>
              p.name.toLowerCase().includes(query) ||
              p.category.toLowerCase().includes(query),
          )
          .slice(0, 5);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open ]);

  return (
    <div ref={wrapRef} className="relative min-w-0 flex-1 sm:max-w-md">
      <label htmlFor="admin-search" className="sr-only">
        Search products
      </label>
      <input
        id="admin-search"
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
        placeholder="Search products…"
        autoComplete="off"
        className="w-full rounded-full border border-line bg-white py-2.5 pl-10 pr-4 text-[14.5px] text-ink outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
      />
      <span aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
        🔍
      </span>
      {open && query.length >= 2 && (
        <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-2xl border border-line bg-white shadow-2xl">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-[14px] text-muted">
              No product matches “{q.trim()}”.
            </p>
          ) : (
            results.map((p) => (
              <Link
                key={p.slug}
                href={`/product/${p.slug}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#f4f6f8]"
              >
                <span className="min-w-0">
                  <span className="block truncate text-[14.5px] font-semibold">
                    {p.name}
                  </span>
                  <span className="block truncate text-[12.5px] text-muted">
                    {p.category}
                  </span>
                </span>
                <span className="shrink-0 text-[14px] font-bold">
                  ${p.price.toFixed(2)}
                </span>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
