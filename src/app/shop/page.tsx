import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  CATEGORIES,
  type Category,
  type Product,
} from "@/lib/products";
import { getProducts } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";
import ShopControls from "./ShopControls";

export const metadata: Metadata = {
  title: "Shop All Products — Groceries, Electronics, Fashion & More",
  description:
    "Browse all products at American Mega Mart — groceries, food & drinks, pet food, baby & kids, electronics, fashion, beauty, home & living, sports, books, perfumes and more. Filter by category or search by name.",
};

export type SortKey = "featured" | "price-asc" | "price-desc" | "name" | "rating";

const SORT_KEYS: SortKey[] = [
  "featured",
  "price-asc",
  "price-desc",
  "name",
  "rating",
];

function filterAndSort({
  products,
  category,
  q,
  sort,
}: {
  products: Product[];
  category: Category | "All";
  q: string;
  sort: SortKey;
}) {
  const query = q.trim().toLowerCase();
  const filtered = products.filter((p) => {
    const inCategory = category === "All" || p.category === category;
    const inQuery =
      query === "" ||
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query);
    return inCategory && inQuery;
  });
  const sorted = [...filtered];
  switch (sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "name":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "rating":
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }
  return sorted;
}

interface ShopSearchParams {
  category?: string | string[];
  q?: string | string[];
  sort?: string | string[];
}

/** Reads searchParams (dynamic) — must live inside <Suspense> so the page shell stays static. */
async function ShopResults({
  searchParams,
}: {
  searchParams: Promise<ShopSearchParams>;
}) {
  const sp = await searchParams;
  const categoryParam = Array.isArray(sp.category)
    ? sp.category[0]
    : sp.category;
  const category: Category | "All" =
    categoryParam && (CATEGORIES as string[]).includes(categoryParam)
      ? (categoryParam as Category)
      : "All";
  const q = (Array.isArray(sp.q) ? sp.q[0] : sp.q) ?? "";
  const sortRaw = (Array.isArray(sp.sort) ? sp.sort[0] : sp.sort) ?? "featured";
  const sort: SortKey = (SORT_KEYS as string[]).includes(sortRaw)
    ? (sortRaw as SortKey)
    : "featured";

  // Reads from Supabase when configured, otherwise the local starter catalog.
  const products = await getProducts();
  const results = filterAndSort({ products, category, q, sort });

  return (
    <>
      <ShopControls category={category} q={q} sort={sort} />

      <p className="mt-6 text-sm text-slate-500">
        {results.length} {results.length === 1 ? "product" : "products"}
        {category !== "All" ? ` in ${category}` : ""}
        {q ? ` matching "${q}"` : ""}
      </p>

      {results.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center">
          <p className="text-lg font-bold text-slate-900">
            No products found
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try a different search or category.
          </p>
          <Link
            href="/shop"
            className="mt-4 inline-block rounded-full bg-red-700 px-5 py-2 text-sm font-semibold text-white hover:bg-red-800"
          >
            Clear filters
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </>
  );
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<ShopSearchParams>;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Shop all products
      </h1>
      <p className="mt-2 text-slate-600">
        Groceries, electronics, fashion, beauty, pet food and more — everything
        your home needs at honest prices. Free delivery on orders over $35.
      </p>

      <Suspense
        fallback={<p className="mt-8 text-slate-500">Loading products…</p>}
      >
        <ShopResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
