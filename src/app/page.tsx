import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  PRODUCTS,
  VISIBLE_CATEGORIES,
  formatPrice,
} from "@/lib/products";
import { SITE_URL, faqJsonLd, siteJsonLd } from "@/lib/seo";
import { FAQ_ITEMS } from "@/lib/help-bot";
import ProductCard from "@/components/ProductCard";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  // Absolute title: the layout template would otherwise append the
  // brand a second time and push the title far past display length.
  title: { absolute: "American Mega Mart — Online Grocery Store USA" },
  description:
    "Shop groceries, electronics, fashion, beauty, pet food and everyday essentials at American Mega Mart, with clear USD prices, practical shopping guides and everyday essentials for US homes.",
  keywords: [
    "online grocery store USA",
    "buy groceries online USA",
    "American Mega Mart",
    "general store online",
    "groceries delivered",
    "pet food online",
    "electronics online store USA",
    "fashion and beauty online",
    "household essentials delivered",
    "free delivery groceries",
  ],
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title: "American Mega Mart — Online Grocery Store USA",
    description:
      "Groceries, electronics, fashion, beauty, pet food, baby & kids, books, perfumes and more — with clear USD prices, practical shopping guides and everyday essentials for US homes.",
    url: `${SITE_URL}/`,
    siteName: "American Mega Mart",
    locale: "en_US",
    type: "website",
    images: [{ url: `${SITE_URL}/assets/hero.jpg`, alt: "Fresh groceries at American Mega Mart, online store USA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "American Mega Mart — Online Grocery Store USA",
    description:
      "Browse groceries, pet food, beauty, electronics and everyday essentials online in the USA.",
    images: [`${SITE_URL}/assets/hero.jpg`],
  },
  robots: { index: true, follow: true },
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
    title: "Clear delivery policy",
    text: "Planned free delivery on orders over $35; details in our shipping policy.",
  },
  {
    icon: "🛍️",
    title: "Everyday categories, one store",
    text: "Groceries, fashion, beauty and electronics — everything in one place",
  },
  {
    icon: "📖",
    title: "Helpful shopping guides",
    text: "Original guides on groceries, pet care, cleaning and home essentials",
  },
  {
    icon: "💳",
    title: "EBT-eligible items",
    text: "Look for the EBT tag on eligible grocery items",
  },
];

const STEPS = [
  {
    n: "1",
    title: "🛒 Add to cart",
    text: "Pick groceries and everyday essentials, compare sizes and prices, and save items to your cart.",
  },
  {
    n: "2",
    title: "💳 Review before you buy",
    text: "Checkout is not open yet and no payment is taken. Your cart stays saved on this device.",
  },
  {
    n: "3",
    title: "🚚 Plan your order",
    text: "Read our shipping and refund policies so you know how delivery and returns will work.",
  },
];

const HOME_FAQ_IDS = ["delivery", "products", "ebt", "checkout", "returns", "contact"];
const HOME_FAQS = HOME_FAQ_IDS.map(
  (id) => FAQ_ITEMS.find((f) => f.id === id)!,
).filter(Boolean);

export default function HomePage() {
  const featured = FEATURED_SLUGS.map(
    (slug) => PRODUCTS.find((p) => p.slug === slug)!,
  ).filter(Boolean);
  const deals = PRODUCTS.filter((p) => p.badge === "New").slice(0, 8);

  return (
    <div className="mx-auto max-w-[1240px] px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(HOME_FAQS)) }}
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
              Shop{" "}
              <Link href="/shop?category=Groceries" className="font-semibold text-white underline decoration-amber decoration-2 underline-offset-4 hover:text-amber">groceries</Link>
              , food and drinks,{" "}
              <Link href="/shop?category=Pet%20Food" className="font-semibold text-white underline decoration-amber decoration-2 underline-offset-4 hover:text-amber">pet food</Link>
              ,{" "}
              <Link href="/shop?category=Fashion" className="font-semibold text-white underline decoration-amber decoration-2 underline-offset-4 hover:text-amber">fashion</Link>
              ,{" "}
              <Link href="/shop?category=Beauty" className="font-semibold text-white underline decoration-amber decoration-2 underline-offset-4 hover:text-amber">beauty</Link>
              ,{" "}
              <Link href="/shop?category=Electronics" className="font-semibold text-white underline decoration-amber decoration-2 underline-offset-4 hover:text-amber">electronics</Link>{" "}
              and home essentials online — everything your family needs in
              one American store, at clear prices, with original guides to help you choose well.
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
                  {VISIBLE_CATEGORIES.length}
                </b>
                <span className="text-[13px] text-[#a9c2da]">Categories</span>
              </div>
              <div>
                <b className="block font-display text-2xl">{GUIDES.length}</b>
                <span className="text-[13px] text-[#a9c2da]">
                  Shopping guides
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

      {/* Holiday picks */}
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
              🎄 New for the holidays
            </h2>
            <p className="mt-1 text-[15px] text-[#b9cee2]">
              Christmas decor and holiday tumblers, newly listed
            </p>
          </div>
          <Link href="/guides" className="text-[15px] font-bold text-amber hover:underline">Read our guides →</Link>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
          {deals.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* Everyday essentials */}
      <section
        aria-labelledby="featured-heading"
        className="mt-[38px]"
      >
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3.5">
          <h2
            id="featured-heading"
            className="font-display text-[32px] uppercase leading-none"
          >
            Everyday essentials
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
              How ordering works
            </h2>
            <p className="mt-1 text-[15px] text-muted">
              Just 3 easy steps for every customer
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

      {/* Frequently asked questions */}
      <section aria-labelledby="faq-heading" className="mt-[38px]">
        <h2
          id="faq-heading"
          className="font-display text-[32px] uppercase leading-none"
        >
          Frequently asked questions
        </h2>
        <p className="mt-1 text-[15px] text-muted">
          Quick answers about delivery, products, EBT items and ordering.{" "}
          <Link href="/help" className="font-bold text-brand hover:underline">
            Visit the Help Centre →
          </Link>
        </p>
        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          {HOME_FAQS.map((f) => (
            <details
              key={f.id}
              className="rounded-2xl border border-line bg-white px-5 py-4 shadow-sm"
            >
              <summary className="cursor-pointer text-[15.5px] font-bold leading-snug">
                {f.q}
              </summary>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Guides */}
      <section aria-labelledby="guides-heading" className="mt-[38px]">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3.5">
          <div>
            <h2 id="guides-heading" className="font-display text-[32px] uppercase leading-none">
              Shopping guides
            </h2>
            <p className="mt-1 text-[15px] text-muted">
              Practical, original guides from the American Mega Mart team.
            </p>
          </div>
          <Link href="/guides" className="text-[15px] font-bold text-brand hover:underline">
            All guides →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {GUIDES.map((guide) => (
            <article key={guide.slug} className="rounded-[14px] border border-line bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-brand">{guide.category}</p>
              <h3 className="mt-2 text-[17px] font-bold leading-snug">
                <Link href={`/guides/${guide.slug}`} className="hover:text-brand">{guide.title}</Link>
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{guide.description}</p>
              <p className="mt-3 text-[13px] text-muted">
                <time dateTime={guide.datePublished}>December 16, 2026</time> · {guide.readingMinutes} min read
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Price note */}
      <p className="mt-[38px] text-center text-[13.5px] text-muted">
        All prices in USD. Planned free delivery on orders over{" "}
        {formatPrice(35)} once ordering opens. See our{" "}
        <Link href="/shipping-policy" className="font-semibold text-brand hover:underline">
          shipping policy
        </Link>{" "}
        and{" "}
        <Link href="/refund-policy" className="font-semibold text-brand hover:underline">
          refund policy
        </Link>
        , or{" "}
        <Link href="/about" className="font-semibold text-brand hover:underline">
          learn more about American Mega Mart
        </Link>
        .
      </p>
    </div>
  );
}
