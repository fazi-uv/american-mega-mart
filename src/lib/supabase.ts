import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  CATEGORIES,
  PRODUCTS,
  type Category,
  type Product,
} from "./products";

/**
 * Supabase (Postgres) access for American Mega Mart.
 *
 * The store works WITHOUT Supabase: when NEXT_PUBLIC_SUPABASE_URL /
 * NEXT_PUBLIC_SUPABASE_ANON_KEY are absent (or a fetch fails), every
 * reader falls back to the local starter catalog in ./products.
 *
 * - getSupabaseClient() — public (anon) client, safe for browser + server.
 *   Only used for reading the public catalog (RLS allows anon SELECT on
 *   products/categories).
 * - getSupabaseAdmin() — SERVER ONLY. Uses SUPABASE_SERVICE_ROLE_KEY,
 *   which bypasses RLS. Never call it from a client component, and never
 *   put the key in a NEXT_PUBLIC_* variable.
 */

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey);
}

let anonClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!anonClient) {
    anonClient = createClient(supabaseUrl as string, supabaseAnonKey as string);
  }
  return anonClient;
}

let adminClient: SupabaseClient | null = null;

/** Server-side only. Returns null when SUPABASE_SERVICE_ROLE_KEY is unset. */
export function getSupabaseAdmin(): SupabaseClient | null {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!isSupabaseConfigured() || !serviceRoleKey) return null;
  if (!adminClient) {
    adminClient = createClient(supabaseUrl as string, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
  return adminClient;
}

interface DbProductRow {
  slug: string;
  name: string;
  description: string;
  price_usd: number;
  category: string;
  unit: string;
  badge: "Best Seller" | "New" | "Sale" | null;
  rating: number;
  reviews: number;
  in_stock: boolean;
  image_url: string | null;
}

function rowToProduct(row: DbProductRow): Product | null {
  if (!(CATEGORIES as string[]).includes(row.category)) return null;
  return {
    slug: row.slug,
    name: row.name,
    category: row.category as Category,
    price: Number(row.price_usd),
    unit: row.unit,
    description: row.description,
    badge: row.badge ?? undefined,
    image: row.image_url ?? undefined,
    rating: Number(row.rating),
    reviews: row.reviews,
    inStock: row.in_stock,
  };
}

/** Reads the product catalog from Supabase. Throws on any failure. */
export async function fetchProductsFromSupabase(): Promise<Product[]> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured");
  const { data, error } = await supabase
    .from("products")
    .select(
      "slug,name,description,price_usd,category,unit,badge,rating,reviews,in_stock,image_url",
    )
    .order("name");
  if (error) throw error;
  const products = (data as DbProductRow[] | null) ?? [];
  return products
    .map(rowToProduct)
    .filter((p): p is Product => p !== null);
}

/**
 * The catalog source for the store. Prefers Supabase when configured;
 * falls back to the local starter catalog (./products) when Supabase is
 * not configured or a fetch fails, so the site always builds and runs.
 */
let catalogCache: { at: number; products: Product[] } | null = null;
const CATALOG_TTL_MS = 60_000;

export async function getProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured()) return PRODUCTS;
  // Category clicks used to re-fetch the whole catalog from Supabase on
  // every navigation. Reuse it for a minute on a warm server instance.
  if (catalogCache && Date.now() - catalogCache.at < CATALOG_TTL_MS) {
    return catalogCache.products;
  }
  try {
    const products = await fetchProductsFromSupabase();
    // Merge in local-only products (e.g. newly listed Christmas items not
    // yet in Supabase) so shop + sitemap always match the product pages.
    const dbSlugs = new Set(products.map((p) => p.slug));
    const merged = [
      ...products,
      ...PRODUCTS.filter((p) => !dbSlugs.has(p.slug)),
    ];
    const result = products.length > 0 ? merged : PRODUCTS;
    catalogCache = { at: Date.now(), products: result };
    return result;
  } catch (err) {
    console.error(
      "[supabase] Failed to fetch products, using local catalog:",
      err,
    );
    return PRODUCTS;
  }
}
