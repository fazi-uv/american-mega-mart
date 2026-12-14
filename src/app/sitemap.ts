import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/lib/products";
import { SITE_URL } from "@/lib/seo";
import { getProducts } from "@/lib/supabase";

/**
 * sitemap.xml — homepage, Shop, all 16 category pages, all 78 product
 * pages, and the Help page. Products come from the live catalog
 * (Supabase, local fallback), so the sitemap always matches the store.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const products = await getProducts();

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/shop`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...CATEGORIES.map((category) => ({
      url: `${SITE_URL}/shop?category=${encodeURIComponent(category)}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...products.map((product) => ({
      url: `${SITE_URL}/product/${product.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/help`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...[
      "/about",
      "/terms",
      "/privacy-policy",
      "/refund-policy",
      "/shipping-policy",
      "/contact",
    ].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
  ];

  return entries;
}
