import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import {
  CATEGORIES,
  type Category,
  type Product,
} from "@/lib/products";
import { getProducts } from "@/lib/supabase";
import { SITE_URL } from "@/lib/seo";
import ProductCard from "@/components/ProductCard";
import ShopControls from "./ShopControls";

/**
 * Canonical: the plain Shop URL, or the category URL when a valid
 * category is selected. Search/sort params never appear in it.
 */
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<ShopSearchParams>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const categoryParam = Array.isArray(sp.category)
    ? sp.category[0]
    : sp.category;
  const validCategory =
    categoryParam && (CATEGORIES as string[]).includes(categoryParam)
      ? categoryParam
      : null;
  const canonical = validCategory
    ? `${SITE_URL}/shop?category=${encodeURIComponent(validCategory)}`
    : `${SITE_URL}/shop`;
  return {
    title: validCategory
      ? `Shop ${validCategory} | American Mega Mart`
      : "Shop All Products — Groceries, Electronics, Fashion & More",
    description: validCategory
      ? `Browse ${validCategory} at American Mega Mart — ${validCategory.toLowerCase()} delivered across the USA. Free delivery on orders over $35.`
      : "Browse all products at American Mega Mart — groceries, food & drinks, pet food, baby & kids, electronics, fashion, beauty, home & living, sports, books, perfumes and more. Filter by category or search by name.",
    alternates: { canonical },
  };
}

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

      <p className="mt-6 text-sm text-muted">
        {results.length} {results.length === 1 ? "product" : "products"}
        {category !== "All" ? ` in ${category}` : ""}
        {q ? ` matching "${q}"` : ""}
      </p>

      {results.length === 0 ? (
        <div className="mt-8 rounded-[14px] border border-dashed border-line bg-white p-7 text-center">
          <Image
            src="/assets/bananas.jpg"
            alt="Fresh bananas"
            width={800}
            height={600}
            sizes="(max-width: 640px) calc(100vw - 32px), 384px"
            loading="lazy"
            className="mx-auto aspect-[4/3] w-full max-w-sm rounded-2xl object-cover"
          />
          <p className="mt-5 text-lg font-bold text-ink">
            No products found
          </p>
          <p className="mt-1 text-sm text-muted">
            Try a different search or category.
          </p>
          <Link
            href="/shop"
            className="mt-4 inline-block rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Clear filters
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </>
  );
}

/** Instant skeleton shown on category click while products load. */
function ShopSkeleton() {
  return (
    <div aria-hidden="true" className="mt-8">
      <div className="h-11 w-full max-w-sm animate-pulse rounded-full bg-[#eef1f4]" />
      <div className="mt-5 flex flex-wrap gap-2">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-10 w-24 animate-pulse rounded-full bg-[#eef1f4]" />
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-[14px] border border-line bg-white">
            <div className="aspect-[4/3] animate-pulse bg-[#eef1f4]" />
            <div className="space-y-2 p-4">
              <div className="h-3 w-1/3 animate-pulse rounded bg-[#eef1f4]" />
              <div className="h-4 w-4/5 animate-pulse rounded bg-[#eef1f4]" />
              <div className="h-6 w-1/2 animate-pulse rounded bg-[#eef1f4]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<ShopSearchParams>;
}) {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <h1 className="font-display text-[32px] uppercase leading-none text-ink">
        Shop Products
      </h1>
      <p className="mt-2 text-muted">
        Groceries, electronics, fashion, beauty, pet food and more — everything
        your home needs at honest prices. Free delivery on orders over $35.
      </p>

      <Suspense
        fallback={<ShopSkeleton />}
      >
        <ShopResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
