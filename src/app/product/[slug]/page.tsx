import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PRODUCTS,
  formatPrice,
  getProduct,
  getProductsByCategory,
} from "@/lib/products";
import ProductImage from "@/components/ProductImage";
import ProductCard from "@/components/ProductCard";
import ProductActions from "./ProductActions";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, productJsonLd } from "@/lib/seo";
import { productImage } from "@/lib/images";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product Not Found" };
  const fullDescription = `${product.name} (${product.unit}) — ${formatPrice(product.price)} at American Mega Mart. ${product.description} Free delivery on orders over $35.`;
  const description =
    fullDescription.length > 160
      ? `${fullDescription.slice(0, 157).trimEnd()}…`
      : fullDescription;
  return {
    title: product.name,
    description,
    alternates: { canonical: `${SITE_URL}/product/${product.slug}` },
    openGraph: {
      title: `${product.name} | American Mega Mart`,
      description,
      url: `${SITE_URL}/product/${product.slug}`,
      siteName: "American Mega Mart",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: absoluteUrl(productImage(product)),
          alt: `${product.name} (${product.unit})`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | American Mega Mart`,
      description,
      images: [absoluteUrl(productImage(product))],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getProductsByCategory(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd(product)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Shop", path: "/shop" },
              {
                name: product.category,
                path: `/shop?category=${encodeURIComponent(product.category)}`,
              },
              { name: product.name, path: `/product/${product.slug}` },
            ]),
          ),
        }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/" className="hover:text-brand">
          Home
        </Link>
        {" / "}
        <Link href="/shop" className="hover:text-brand">
          Shop
        </Link>
        {" / "}
        <Link
          href={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-brand"
        >
          {product.category}
        </Link>
        {" / "}
        <span className="font-semibold text-ink">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <ProductImage product={product} size="lg" />
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-brand">
            <Link
              href={`/shop?category=${encodeURIComponent(product.category)}`}
              className="hover:underline"
            >
              {product.category}
            </Link>
            {product.badge ? ` · ${product.badge}` : ""}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase leading-none text-ink sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {product.unit}
            {product.reviews > 0 && (
              <>
                {" "}·{" "}
                <span className="text-amber" aria-label={`Rated ${product.rating} out of 5`}>
                  {"★".repeat(Math.round(product.rating))} {product.rating.toFixed(1)}
                </span>{" "}
                ({product.reviews} reviews)
              </>
            )}
          </p>
          <p className="mt-4 font-display text-4xl font-bold text-ink">
            {formatPrice(product.price)}
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            {product.description}
          </p>
          <ProductActions product={product} />
          <dl className="mt-8 space-y-2 border-t border-line pt-6 text-sm">
            <div className="flex gap-2">
              <dt className="font-semibold text-ink">Delivery:</dt>
              <dd className="text-muted">
                Free on orders over $35, across the USA.{" "}
                <Link href="/shipping-policy" className="font-semibold text-brand hover:underline">
                  Shipping policy
                </Link>
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-ink">Returns:</dt>
              <dd className="text-muted">
                Easy returns within 7 days.{" "}
                <Link href="/refund-policy" className="font-semibold text-brand hover:underline">
                  Refund policy
                </Link>
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-ink">Payment:</dt>
              <dd className="text-muted">
                Secure card checkout via SafePay (coming soon). Questions?{" "}
                <Link href="/help" className="font-semibold text-brand hover:underline">
                  Help Centre
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3.5">
            <h2
              id="related-heading"
              className="font-display text-[32px] font-bold uppercase leading-none text-ink"
            >
              More in {product.category}
            </h2>
            <Link
              href={`/shop?category=${encodeURIComponent(product.category)}`}
              className="text-[15px] font-bold text-brand hover:underline"
            >
              View all {product.category} →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
