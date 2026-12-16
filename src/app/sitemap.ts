import type { MetadataRoute } from "next";
import { VISIBLE_CATEGORIES } from "@/lib/products";
import { GUIDES } from "@/lib/guides";
import { SITE_URL } from "@/lib/seo";
import { getProducts } from "@/lib/supabase";

/**
 * sitemap.xml — homepage, Shop, visible category pages (thin
 * categories hidden from nav are left out), all product pages, guides,
 * and policy pages. Products come from the live catalog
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
    ...VISIBLE_CATEGORIES.map((category) => ({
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
      url: `${SITE_URL}/guides`,
      lastModified: new Date("2026-12-16"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...GUIDES.map((guide) => ({
      url: `${SITE_URL}/guides/${guide.slug}`,
      lastModified: new Date(guide.dateModified),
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
