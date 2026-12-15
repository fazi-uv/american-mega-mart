import Link from "next/link";
import type { ReactNode } from "react";
import { breadcrumbJsonLd } from "@/lib/seo";

/** Canonical path per policy-page title, for the breadcrumb trail. */
const POLICY_PATHS: Record<string, string> = {
  "About Us": "/about",
  "Contact Us": "/contact",
  "Terms & Conditions": "/terms",
  "Privacy Policy": "/privacy-policy",
  "Refund, Returns & Exchange": "/refund-policy",
  "Shipping & Cancellation": "/shipping-policy",
};

/** Shared shell for the policy pages (/terms, /privacy, /refund, …). */
export default function PolicyPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto max-w-[800px] px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: title, path: POLICY_PATHS[title] ?? "/" },
            ]),
          ),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
        <Link href="/" className="hover:text-brand">Home</Link>
        {" / "}
        <span className="font-semibold text-ink">{title}</span>
      </nav>
      <h1 className="font-display text-[30px] font-bold uppercase leading-tight sm:text-[36px]">
        {title}
      </h1>
      <p className="mt-1 text-[13.5px] text-muted">
        American Mega Mart · Last updated December 12, 2026
      </p>
      <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{intro}</p>
      <div className="policy-body mt-6 space-y-6 text-[15.5px] leading-relaxed">
        {children}
      </div>
      <nav
        aria-label="More from American Mega Mart"
        className="mt-10 border-t border-line pt-6"
      >
        <h2 className="font-display text-[20px] font-bold uppercase">
          More from American Mega Mart
        </h2>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
          {[
            { label: "Shop All Products", href: "/shop" },
            { label: "About Us", href: "/about" },
            { label: "Help Centre", href: "/help" },
            { label: "Contact Us", href: "/contact" },
            { label: "Terms & Conditions", href: "/terms" },
            { label: "Privacy Policy", href: "/privacy-policy" },
            { label: "Refund Policy", href: "/refund-policy" },
            { label: "Shipping Policy", href: "/shipping-policy" },
          ].map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="font-semibold text-brand hover:underline"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}

export function PolicySection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-[20px] font-bold uppercase">
        {heading}
      </h2>
      <div className="mt-2 space-y-2.5">{children}</div>
    </section>
  );
}
