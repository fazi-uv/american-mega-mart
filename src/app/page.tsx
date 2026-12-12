import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  CATEGORIES,
  PRODUCTS,
  formatPrice,
} from "@/lib/products";
import {
  CATEGORY_IMAGE,
  CATEGORY_SUBTITLE,
} from "@/lib/images";
import { SITE_URL, siteJsonLd } from "@/lib/seo";
import ProductCard from "@/components/ProductCard";
import Countdown from "@/components/Countdown";

export const metadata: Metadata = {
  title: "American Mega Mart — Groceries, Electronics, Fashion & More",
  description:
    "Shop groceries, food & drinks, pet food, baby & kids, electronics, fashion, beauty, home & living, sports, books, perfumes and more at American Mega Mart. Free delivery across the USA on orders over $35.",
  alternates: { canonical: `${SITE_URL}/` },
};

const FEATURED_SLUGS = [
  "basmati-rice-5lb",
  "whole-bean-coffee-12oz",
  "plain-greek-yogurt-32oz",
  "laundry-detergent-100oz",
  "wireless-earbuds-pro",
  "premium-dog-food-15lb",
  "skincare-set-glow",
  "eau-de-parfum-floral-50ml",
];

const PERKS = [
  {
    icon: "🚚",
    title: "Free delivery $35+",
    text: "Fast, free delivery on orders above $35, anywhere in the USA.",
  },
  {
    icon: "🛍️",
    title: "16 categories, ek store",
    text: "Grocery, fashion, beauty, electronics — sab kuch",
  },
  {
    icon: "🔒",
    title: "Secure checkout",
    text: "Card payment SafePay se lagegi",
  },
  {
    icon: "💳",
    title: "EBT-eligible items",
    text: "Grocery items par EBT tag — acceptance launch par confirm hoga",
  },
];

const STEPS = [
  {
    n: "1",
    title: "🛒 Cart mein daalo",
    text: "Customer products chun kar cart mein add karta hai. $35+ par free delivery.",
  },
  {
    n: "2",
    title: "💳 Card se payment",
    text: "Checkout par card payment SafePay se lagegi — USA customers ke liye secure aur fast.",
  },
  {
    n: "3",
    title: "🚚 Darwaze par delivery",
    text: "Delivery ka final model (khud delivery ya partner) abhi decide hona hai — ye step usi proposed flow ko dikhata hai.",
  },
];

export default function HomePage() {
  const featured = FEATURED_SLUGS.map(
    (slug) => PRODUCTS.find((p) => p.slug === slug)!,
  ).filter(Boolean);
  const deals = PRODUCTS.filter((p) => p.badge === "Best Seller").slice(0, 8);

  return (
    <div className="mx-auto max-w-[1240px] px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()) }}
      />
      {/* Hero */}
      <section className="mt-[18px]">
        <div className="grid overflow-hidden rounded-[20px] bg-navy text-white shadow-[0_10px_30px_rgba(14,42,71,0.12)] md:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col justify-center gap-[14px] px-5 py-[26px] sm:px-9 sm:py-[38px]">
            <span className="self-start rounded-full bg-brand px-3 py-1.5 text-[13px] font-bold uppercase tracking-[0.08em]">
              Groceries · Fashion · Electronics · Beauty &amp; More
            </span>
            <h1 className="font-display text-[clamp(38px,5.2vw,58px)] font-bold uppercase leading-[0.98]">
              Everything you love.{" "}
              <span className="text-amber">One Mega Mart.</span>
            </h1>
            <p className="max-w-[44ch] text-[17px] text-[#c9dcee]">
              Khana-peena, pet food, perfumes, kapde, beauty, electronics aur
              ghar ka saaman — har type ki cheez ek hi store mein, sahi daam
              par, seedha tumhare darwaze par.
            </p>
            <div className="mt-1 flex flex-wrap gap-2.5">
              <Link
                href="/shop"
                className="min-h-[48px] rounded-full bg-brand px-6 py-[13px] text-base font-bold text-white transition hover:bg-brand-dark"
              >
                Shop Now
              </Link>
              <Link
                href="/#deals"
                className="min-h-[48px] rounded-full border-2 border-white/55 bg-transparent px-6 py-[13px] text-base font-bold text-white transition hover:bg-white/10"
              >
                View Deals
              </Link>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-x-[26px] gap-y-3">
              <div>
                <b className="block font-display text-2xl">
                  {PRODUCTS.length}
                </b>
                <span className="text-[13px] text-[#a9c2da]">Products</span>
              </div>
              <div>
                <b className="block font-display text-2xl">
                  {CATEGORIES.length}
                </b>
                <span className="text-[13px] text-[#a9c2da]">Categories</span>
              </div>
              <div>
                <b className="block font-display text-2xl">$35</b>
                <span className="text-[13px] text-[#a9c2da]">
                  Free delivery from
                </span>
              </div>
            </div>
          </div>
          <div className="relative order-first min-h-[210px] md:order-none md:min-h-[300px]">
            <Image
              src="/assets/hero.jpg"
              alt="Fresh fruits and vegetables aisle inside American Mega Mart"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Perks */}
        <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map((perk) => (
            <div
              key={perk.title}
              className="flex items-center gap-3 rounded-[14px] border border-line bg-white p-[14px_16px]"
            >
              <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-leaf-bg text-xl">
                {perk.icon}
              </div>
              <div>
                <b className="block text-[15px]">{perk.title}</b>
                <span className="text-[13px] text-muted">{perk.text}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section aria-labelledby="categories-heading" className="mt-[38px]">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3.5">
          <div>
            <h2
              id="categories-heading"
              className="font-display text-[32px] uppercase leading-none"
            >
              Shop by Category
            </h2>
            <p className="mt-1 text-[15px] text-muted">
              Sirf grocery nahi — {CATEGORIES.length} categories. Kisi par bhi
              click karo, shop page par products filter ho jayenge
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat).length;
            return (
              <Link
                key={cat}
                href={`/shop?category=${encodeURIComponent(cat)}`}
                className="group relative block min-h-[132px] overflow-hidden rounded-[14px] text-left text-white"
              >
                <Image
                  src={CATEGORY_IMAGE[cat]}
                  alt={`${cat} — ${CATEGORY_SUBTITLE[cat]}`}
                  fill
                  sizes="(max-width: 760px) 50vw, (max-width: 1020px) 33vw, 25vw"
                  className="object-cover transition group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,22,38,0.05),rgba(8,22,38,0.78))]"
                />
                <span className="absolute bottom-[13px] left-4 z-[2]">
                  <b className="block font-display text-[23px] uppercase leading-none">
                    {cat}
                  </b>
                  <span className="text-[13.5px] text-[#d9e7f3]">
                    {CATEGORY_SUBTITLE[cat]} · {count}{" "}
                    {count === 1 ? "product" : "products"}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
        <div className="mt-3.5 flex flex-wrap items-center gap-3 rounded-[14px] border border-line bg-leaf-bg px-[18px] py-[14px] text-[15px]">
          <span>💳</span>
          <span>
            <b className="text-leaf">EBT-eligible grocery items</b> —
            khane-peene ki eligible cheezon par product cards par{" "}
            <b className="text-leaf">EBT</b> tag lagega. EBT acceptance asal
            store ke launch par confirm hoga.{" "}
            <Link
              href="/shop?category=EBT-Eligible"
              className="font-bold text-leaf underline underline-offset-2"
            >
              See EBT items →
            </Link>
          </span>
        </div>
      </section>

      {/* Deals of the Week */}
      <section
        id="deals"
        aria-labelledby="deals-heading"
        className="mt-[38px] scroll-mt-32 rounded-[20px] bg-navy p-[26px] text-white"
      >
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3.5">
          <div>
            <h2
              id="deals-heading"
              className="font-display text-[32px] uppercase leading-none"
            >
              🔥 Deals of the Week
            </h2>
            <p className="mt-1 text-[15px] text-[#b9cee2]">
              Har Monday naye deals — fresh picks har hafte
            </p>
          </div>
          <Countdown />
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
          {deals.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <section
        aria-labelledby="featured-heading"
        className="mt-[38px]"
      >
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3.5">
          <h2
            id="featured-heading"
            className="font-display text-[32px] uppercase leading-none"
          >
            Best sellers this week
          </h2>
          <Link
            href="/shop"
            className="text-[15px] font-bold text-brand hover:underline"
          >
            View all products →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-heading" className="mt-[38px]">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3.5">
          <div>
            <h2
              id="how-heading"
              className="font-display text-[32px] uppercase leading-none"
            >
              Order kaise hoga?
            </h2>
            <p className="mt-1 text-[15px] text-muted">
              Customer ke liye sirf 3 steps
            </p>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.n}
              className="rounded-[14px] border border-line bg-white p-5"
            >
              <div className="mb-2.5 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-navy font-display text-[15px] font-bold text-white">
                {step.n}
              </div>
              <h3 className="text-lg font-bold">{step.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.5] text-muted">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Price note */}
      <p className="mt-[38px] text-center text-[13.5px] text-muted">
        All prices in USD. Free delivery on orders over{" "}
        {formatPrice(35)}. New products added every week.
      </p>
    </div>
  );
}
