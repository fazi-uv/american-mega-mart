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
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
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
        name: "American Mega Mart",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/favicon.svg`,
        email: "orders@americanmegamart.com",
        description:
          "Online general store in the USA selling groceries, food and drinks, pet food, household essentials, personal care, baby and kids products, electronics, fashion, beauty, home and living products, sports products, books, perfumes, and EBT-eligible grocery items, with free delivery on orders over $35.",
      },
      {
        "@type": "WebSite",
        name: "American Mega Mart",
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
