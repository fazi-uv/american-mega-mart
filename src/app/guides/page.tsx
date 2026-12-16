import Link from "next/link";
import type { Metadata } from "next";
import { GUIDES } from "@/lib/guides";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shopping Guides",
  description:
    "Original American Mega Mart shopping guides: Christmas decorating, holiday tumbler care and gifting, small-space holiday ideas, and everyday essentials stock-up tips for US homes.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Guides", path: "/guides" },
            ]),
          ),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
        <Link href="/" className="hover:text-brand">Home</Link>
        {" / "}
        <span className="font-semibold text-ink">Guides</span>
      </nav>
      <h1 className="font-display text-[32px] font-bold uppercase leading-tight sm:text-[40px]">
        Shopping Guides
      </h1>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
        Practical, original guides written by the American Mega Mart team —
        holiday decorating, tumbler care, and stocking up on everyday
        essentials. Orders are paused while we prepare to open, so use these
        guides to plan your cart.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {GUIDES.map((guide) => (
          <article
            key={guide.slug}
            className="rounded-[14px] border border-line bg-white p-6 shadow-sm"
          >
            <p className="text-xs font-bold uppercase tracking-wide text-brand">
              {guide.category}
            </p>
            <h2 className="mt-2 text-xl font-bold leading-snug">
              <Link href={`/guides/${guide.slug}`} className="hover:text-brand">
                {guide.title}
              </Link>
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              {guide.description}
            </p>
            <p className="mt-4 text-[13px] text-muted">
              <time dateTime={guide.datePublished}>December 16, 2026</time> ·{" "}
              {guide.readingMinutes} min read
            </p>
            <Link
              href={`/guides/${guide.slug}`}
              className="mt-3 inline-block text-[15px] font-bold text-brand hover:underline"
            >
              Read the guide →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
