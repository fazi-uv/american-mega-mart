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
      },
      {
        "@type": "WebSite",
        name: "American Mega Mart",
        url: `${SITE_URL}/`,
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/shop?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}
