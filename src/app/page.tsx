import Link from "next/link";
import type { Metadata } from "next";
import {
  CATEGORIES,
  CATEGORY_GRADIENT,
  PRODUCTS,
  formatPrice,
} from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "American Mega Mart — Groceries, Electronics, Fashion & More",
  description:
    "Shop groceries, food & drinks, pet food, baby & kids, electronics, fashion, beauty, home & living, sports, books, perfumes and more at American Mega Mart. Free delivery across the USA on orders over $35.",
};

const FEATURED_SLUGS = [
  "basmati-rice-5lb",
  "whole-milk-1gal",
  "whole-bean-coffee-12oz",
  "plain-greek-yogurt-32oz",
  "laundry-detergent-100oz",
  "salted-butter-4ct",
  "wireless-earbuds-pro",
  "premium-dog-food-15lb",
];

const TRUST_BADGES = [
  {
    title: "Free Delivery over $35",
    text: "Fast, free delivery on every order above $35, anywhere in the USA.",
  },
  {
    title: "Fresh & Quality Checked",
    text: "Every item is checked for freshness and quality before it leaves our store.",
  },
  {
    title: "Secure Checkout",
    text: "Safe, card-based checkout. SafePay payments coming soon.",
  },
  {
    title: "Easy 7-Day Returns",
    text: "Changed your mind? Return unused items within 7 days, no questions asked.",
  },
];

export default function HomePage() {
  const featured = FEATURED_SLUGS.map(
    (slug) => PRODUCTS.find((p) => p.slug === slug)!,
  ).filter(Boolean);

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-400">
            Your neighborhood mart — now online
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Everything your home needs, delivered.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-slate-300">
            Groceries, electronics, fashion, beauty, pet food, baby &amp;
            kids, books, perfumes and more — honest prices, every day, across
            the USA.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="rounded-full bg-red-700 px-6 py-3 text-base font-bold text-white transition hover:bg-red-800"
            >
              Shop All Products
            </Link>
            <Link
              href="/shop?category=Electronics"
              className="rounded-full border border-white/40 px-6 py-3 text-base font-bold text-white transition hover:bg-white/10"
            >
              Browse Electronics
            </Link>
          </div>
          <dl className="mt-12 flex flex-wrap gap-8">
            <div>
              <dt className="text-sm text-slate-300">Products</dt>
              <dd className="text-2xl font-extrabold">
                {PRODUCTS.length}+ products
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate-300">Departments</dt>
              <dd className="text-2xl font-extrabold">
                {CATEGORIES.length} departments
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate-300">Free delivery from</dt>
              <dd className="text-2xl font-extrabold">$35</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Category tiles */}
      <section
        aria-labelledby="categories-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6"
      >
        <h2
          id="categories-heading"
          className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
        >
          Shop by aisle
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat).length;
            const cheapest = Math.min(
              ...PRODUCTS.filter((p) => p.category === cat).map((p) => p.price),
            );
            return (
              <Link
                key={cat}
                href={`/shop?category=${encodeURIComponent(cat)}`}
                className={`group rounded-2xl bg-gradient-to-br ${CATEGORY_GRADIENT[cat]} p-5 text-white shadow-sm transition hover:shadow-lg`}
              >
                <p className="text-lg font-extrabold leading-snug">{cat}</p>
                <p className="mt-1 text-sm text-white/85">
                  {count} products · from {formatPrice(cheapest)}
                </p>
                <p className="mt-4 text-sm font-bold underline-offset-4 group-hover:underline">
                  Shop now →
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured products */}
      <section
        aria-labelledby="featured-heading"
        className="bg-slate-50 py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2
              id="featured-heading"
              className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
            >
              Best sellers this week
            </h2>
            <Link
              href="/shop"
              className="shrink-0 text-sm font-bold text-red-700 hover:underline"
            >
              View all products →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section
        aria-labelledby="why-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6"
      >
        <h2
          id="why-heading"
          className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
        >
          Why shop at American Mega Mart?
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_BADGES.map((badge) => (
            <div
              key={badge.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="font-bold text-slate-900">{badge.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {badge.text}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-2xl bg-red-700 px-6 py-8 text-center text-white">
          <h2 className="text-2xl font-extrabold">
            Everything your home needs, in one place
          </h2>
          <p className="mt-2 text-red-100">
            Free delivery on orders over $35. New products added every week.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-block rounded-full bg-white px-6 py-3 text-base font-bold text-red-700 transition hover:bg-red-50"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  );
}
