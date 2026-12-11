import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PRODUCTS,
  formatPrice,
  getProduct,
  getProductsByCategory,
} from "@/lib/products";
import ProductArt from "@/components/ProductArt";
import ProductCard from "@/components/ProductCard";
import ProductActions from "./ProductActions";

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
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: `${product.name} (${product.unit}) — ${formatPrice(product.price)} at American Mega Mart. ${product.description}`,
    openGraph: {
      title: `${product.name} | American Mega Mart`,
      description: product.description,
      url: `https://americanmegamart.com/product/${product.slug}`,
      type: "website",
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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-red-700">
          Home
        </Link>
        {" / "}
        <Link href="/shop" className="hover:text-red-700">
          Shop
        </Link>
        {" / "}
        <Link
          href={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-red-700"
        >
          {product.category}
        </Link>
        {" / "}
        <span className="font-semibold text-slate-900">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <ProductArt product={product} size="lg" />
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-red-700">
            {product.category}
            {product.badge ? ` · ${product.badge}` : ""}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {product.unit} ·{" "}
            <span className="text-amber-600" aria-label={`Rated ${product.rating} out of 5`}>
              {"★".repeat(Math.round(product.rating))} {product.rating.toFixed(1)}
            </span>{" "}
            ({product.reviews} reviews)
          </p>
          <p className="mt-4 text-4xl font-extrabold text-slate-900">
            {formatPrice(product.price)}
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            {product.description}
          </p>
          <ProductActions product={product} />
          <dl className="mt-8 space-y-2 border-t border-slate-200 pt-6 text-sm">
            <div className="flex gap-2">
              <dt className="font-semibold text-slate-900">Delivery:</dt>
              <dd className="text-slate-600">
                Free on orders over $35, across the USA.
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-slate-900">Returns:</dt>
              <dd className="text-slate-600">
                Easy returns within 7 days.
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-slate-900">Payment:</dt>
              <dd className="text-slate-600">
                Secure card checkout via SafePay (coming soon).
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-16">
          <h2
            id="related-heading"
            className="text-2xl font-extrabold tracking-tight text-slate-900"
          >
            More in {product.category}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
