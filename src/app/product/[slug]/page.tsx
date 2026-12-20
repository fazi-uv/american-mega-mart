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
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, faqJsonLd, productJsonLd } from "@/lib/seo";
import { getProductContent } from "@/lib/product-content";
import { productImage } from "@/lib/images";
import { GUIDES } from "@/lib/guides";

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
  const fullDescription = `${product.name} (${product.unit}) — ${formatPrice(product.price)} at American Mega Mart. ${product.description} Compare details, related items and shopping guides at American Mega Mart.`;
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

  const content = getProductContent(product.slug);
  const relatedGuides = GUIDES.filter((g) => g.relatedProductSlugs.includes(product.slug) || g.category === product.category).slice(0, 3);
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
      {content && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd(content.faqs)),
          }}
        />
      )}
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
            {product.badge && product.badge !== "Best Seller" ? ` · ${product.badge}` : ""}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase leading-none text-ink sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {product.unit}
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
                Planned free on orders over $35 across the USA once ordering opens. Orders are paused right now.{" "}
                <Link href="/shipping-policy" className="font-semibold text-brand hover:underline">
                  Shipping policy
                </Link>
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-ink">Returns:</dt>
              <dd className="text-muted">
                Returns process explained in our policy; it applies once ordering opens.{" "}
                <Link href="/refund-policy" className="font-semibold text-brand hover:underline">
                  Refund policy
                </Link>
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-ink">Payment:</dt>
              <dd className="text-muted">
                Checkout is paused and no payment is taken yet. Questions?{" "}
                <Link href="/help" className="font-semibold text-brand hover:underline">
                  Help Centre
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {content && (
        <section aria-labelledby="about-item-heading" className="mt-16 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 id="about-item-heading" className="font-display text-[32px] font-bold uppercase leading-none text-ink">
              About this item
            </h2>
            {content.intro.map((para) => (
              <p key={para.slice(0, 40)} className="mt-4 leading-relaxed text-muted">{para}</p>
            ))}
            <h3 className="mt-8 text-lg font-bold text-ink">Highlights</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
              {content.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <h3 className="mt-8 text-lg font-bold text-ink">Good to know</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
              {content.goodToKnow.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <p className="mt-6 text-sm text-muted">
              Listed in our catalog in December 2026. Read more in our{" "}
              <Link href="/guides" className="font-semibold text-brand hover:underline">shopping guides</Link>.
            </p>
          </div>
          <div>
            <h2 className="font-display text-[32px] font-bold uppercase leading-none text-ink">
              Questions
            </h2>
            <div className="mt-4 space-y-3">
              {content.faqs.map((f) => (
                <details key={f.q} className="rounded-2xl border border-line bg-white px-5 py-4 shadow-sm">
                  <summary className="cursor-pointer text-[15.5px] font-bold leading-snug">{f.q}</summary>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {!content && (
        <section aria-labelledby="buying-notes-heading" className="mt-16 max-w-3xl">
          <h2 id="buying-notes-heading" className="font-display text-[32px] font-bold uppercase leading-none text-ink">Buying notes</h2>
          <p className="mt-4 leading-relaxed text-muted">
            {product.name} is listed in our {product.category} catalog as {product.unit} at {formatPrice(product.price)}.
            {" "}{product.description} Before you buy, compare the size and unit price with similar items in{" "}
            <Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="font-semibold text-brand hover:underline">{product.category}</Link>,
            check the details on the packaging when it arrives, and keep your receipt for any return.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Questions about this item, delivery or returns? Read our{" "}
            <Link href="/help" className="font-semibold text-brand hover:underline">Help Centre</Link>,{" "}
            <Link href="/shipping-policy" className="font-semibold text-brand hover:underline">shipping policy</Link> and{" "}
            <Link href="/refund-policy" className="font-semibold text-brand hover:underline">refund policy</Link>,
            or email <a href="mailto:orders@americanmegamart.com" className="font-semibold text-brand hover:underline">orders@americanmegamart.com</a>.
            Checkout is not open yet and no payment is taken; you can save this item to your cart meanwhile.
          </p>
          {relatedGuides.length > 0 && (
            <>
              <h3 className="mt-8 text-lg font-bold text-ink">Related shopping guides</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
                {relatedGuides.map((g) => (
                  <li key={g.slug}><Link href={`/guides/${g.slug}`} className="font-semibold text-brand hover:underline">{g.title}</Link></li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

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
