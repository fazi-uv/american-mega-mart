"use client";

import { CATEGORIES, PRODUCTS, formatPrice } from "@/lib/products";

export type Suggestion =
  | { kind: "product"; label: string; sub: string; price: string; href: string }
  | { kind: "category"; label: string; sub: string; href: string };

/** Matching products (name + price) then matching categories, for a query. */
export function buildSuggestions(query: string): Suggestion[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];

  const cats: Suggestion[] = CATEGORIES.filter((c) =>
    c.toLowerCase().includes(q),
  )
    .slice(0, 4)
    .map((c) => ({
      kind: "category" as const,
      label: c,
      sub: "Category",
      href: `/shop?category=${encodeURIComponent(c)}`,
    }));

  const nameStarts = PRODUCTS.filter((p) =>
    p.name.toLowerCase().startsWith(q),
  );
  const nameHas = PRODUCTS.filter(
    (p) =>
      !p.name.toLowerCase().startsWith(q) &&
      p.name.toLowerCase().includes(q),
  );
  const catHas = PRODUCTS.filter(
    (p) =>
      !p.name.toLowerCase().includes(q) &&
      p.category.toLowerCase().includes(q),
  );
  const products: Suggestion[] = [...nameStarts, ...nameHas, ...catHas]
    .slice(0, 6)
    .map((p) => ({
      kind: "product" as const,
      label: p.name,
      sub: p.category,
      price: formatPrice(p.price),
      href: `/product/${p.slug}`,
    }));

  return [...products, ...cats];
}

/**
 * Live search suggestions under the header search box: matching products
 * (name + price) and matching categories, from the full 78-product /
 * 16-category catalog. The header owns the query, the active row (arrow
 * keys) and closing; clicking a row navigates straight there.
 */
export default function SearchSuggestions({
  items,
  active,
  onActiveChange,
  onSelect,
}: {
  items: Suggestion[];
  active: number;
  onActiveChange: (i: number) => void;
  onSelect: (href: string) => void;
}) {
  if (items.length === 0) return null;

  return (
    <div
      role="listbox"
      aria-label="Search suggestions"
      className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-line bg-white text-ink shadow-2xl"
    >
      {items.map((item, i) => (
        <button
          key={`${item.kind}-${item.href}`}
          type="button"
          role="option"
          aria-selected={i === active}
          onMouseDown={(e) => {
            // MouseDown fires before the input's blur closes the dropdown.
            e.preventDefault();
            onSelect(item.href);
          }}
          onMouseEnter={() => onActiveChange(i)}
          className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left ${
            i === active ? "bg-[#f4f6f8]" : ""
          }`}
        >
          <span className="min-w-0">
            <span className="block truncate text-[14.5px] font-semibold">
              {item.kind === "category" ? "📁 " : ""}
              {item.label}
            </span>
            <span className="block truncate text-[12.5px] text-muted">
              {item.sub}
            </span>
          </span>
          {item.kind === "product" && (
            <span className="shrink-0 font-display text-[16px] font-bold">
              {item.price}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
