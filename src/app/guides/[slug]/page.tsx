import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, getGuide } from "@/lib/guides";
import { getProduct } from "@/lib/products";
import { SITE_URL, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide Not Found" };
  const url = `${SITE_URL}/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${guide.title} | American Mega Mart`,
      description: guide.description,
      url,
      siteName: "American Mega Mart",
      locale: "en_US",
      type: "article",
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
      images: [
        {
          url: `${SITE_URL}/assets/hero.jpg`,
          alt: "American Mega Mart — online store USA",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.title} | American Mega Mart`,
      description: guide.description,
      images: [`${SITE_URL}/assets/hero.jpg`],
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = guide.relatedProductSlugs
    .map((s) => getProduct(s))
    .filter((p) => p !== undefined);
  const otherGuides = GUIDES.filter((g) => g.slug !== guide.slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
    inLanguage: "en-US",
    author: { "@type": "Organization", name: "American Mega Mart" },
    publisher: {
      "@type": "Organization",
      name: "American Mega Mart",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.svg` },
    },
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd(guide.faqs)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Guides", path: "/guides" },
              { name: guide.title, path: `/guides/${guide.slug}` },
            ]),
          ),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
        <Link href="/" className="hover:text-brand">Home</Link>
        {" / "}
        <Link href="/guides" className="hover:text-brand">Guides</Link>
        {" / "}
        <span className="font-semibold text-ink">{guide.category}</span>
      </nav>

      <article className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-wide text-brand">
          {guide.category}
        </p>
        <h1 className="mt-2 font-display text-[34px] font-bold uppercase leading-[1.05] sm:text-[44px]">
          {guide.title}
        </h1>
        <p className="mt-3 text-sm text-muted">
          By the American Mega Mart team · Published{" "}
          <time dateTime={guide.datePublished}>December 16, 2026</time> ·{" "}
          {guide.readingMinutes} min read
        </p>
        <p className="mt-5 text-[17px] leading-relaxed text-ink">
          {guide.intro}
        </p>

        {guide.sections.map((section) => (
          <section key={section.heading} className="mt-9">
            <h2 className="font-display text-[26px] font-bold uppercase leading-tight">
              {section.heading}
            </h2>
            {section.paragraphs.map((para) => (
              <p
                key={para.slice(0, 40)}
                className="mt-3 leading-relaxed text-muted"
              >
                {para}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="mt-10">
          <h2 className="font-display text-[26px] font-bold uppercase leading-tight">
            Frequently asked questions
          </h2>
          <div className="mt-4 space-y-3">
            {guide.faqs.map((f) => (
              <details
                key={f.q}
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
      </article>

      {related.length > 0 && (
        <section aria-labelledby="guide-products-heading" className="mt-14">
          <h2
            id="guide-products-heading"
            className="font-display text-[32px] font-bold uppercase leading-none"
          >
            Products in this guide
          </h2>
          <p className="mt-2 text-[15px] text-muted">
            Listed in our catalog with clear USD prices. Orders are paused
            while we prepare to open — you can add items to your cart now.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="more-guides-heading" className="mt-14">
        <h2
          id="more-guides-heading"
          className="font-display text-[32px] font-bold uppercase leading-none"
        >
          More guides
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {otherGuides.map((g) => (
            <article
              key={g.slug}
              className="rounded-[14px] border border-line bg-white p-5"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-brand">
                {g.category}
              </p>
              <h3 className="mt-2 text-[17px] font-bold leading-snug">
                <Link href={`/guides/${g.slug}`} className="hover:text-brand">
                  {g.title}
                </Link>
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                {g.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
