import type { Metadata } from "next";
import type { Product } from "./products";
import { productImage } from "./images";

/** Canonical host for the live store (apex 308-redirects to www). */
export const SITE_URL = "https://www.americanmegamart.com";

/** Absolute URL for a public asset path. */
export function absoluteUrl(path: string): string {
  return path.startsWith("http") ? path : `${SITE_URL}${path}`;
}

/** Product JSON-LD for a product page (schema.org/Product). */
export function productJsonLd(product: Product): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: absoluteUrl(productImage(product)),
    url: `${SITE_URL}/product/${product.slug}`,
    category: product.category,
    sku: product.slug,
    brand: { "@type": "Brand", name: "American Mega Mart" },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      // Availability omitted while checkout is paused — the store is
      // not taking orders yet, so no stock claim is made in schema.
      url: `${SITE_URL}/product/${product.slug}`,
    },
  };
}

/** Organization + WebSite JSON-LD for the homepage. */
export function siteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "American Mega Mart",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/favicon.svg`,
        email: "orders@americanmegamart.com",
        description:
          "Online general store in the USA selling groceries, food and drinks, pet food, household essentials, personal care, baby and kids products, electronics, fashion, beauty, home and living products, sports products, books, perfumes, and EBT-eligible grocery items, The site publishes original shopping guides and clear product information; checkout is not open yet and no payment is taken.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "American Mega Mart",
        publisher: { "@id": `${SITE_URL}/#organization` },
        url: `${SITE_URL}/`,
        inLanguage: "en-US",
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/shop?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

/** FAQPage JSON-LD from visible FAQ items (schema.org/FAQPage). */
export function faqJsonLd(
  items: { q: string; a: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/**
 * Per-page metadata: unique title/description, self canonical, and
 * Open Graph + Twitter cards pointing at the page itself (not the
 * homepage defaults from the root layout). Pass `title` WITHOUT the
 * brand — the layout title template appends "| American Mega Mart".
 * For alias routes (e.g. /privacy) pass the canonical path
 * (/privacy-policy) so duplicates consolidate on one URL.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const image = `${SITE_URL}/assets/hero.jpg`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | American Mega Mart`,
      description,
      url,
      siteName: "American Mega Mart",
      locale: "en_US",
      type: "website",
      images: [{ url: image, alt: "American Mega Mart — online store USA" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | American Mega Mart`,
      description,
      images: [image],
    },
  };
}

/** BreadcrumbList JSON-LD matching the visible breadcrumb trail. */
export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
