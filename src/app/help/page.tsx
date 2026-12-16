import Link from "next/link";
import type { Metadata } from "next";
import HelpChat from "@/components/HelpChat";
import { CONTACT_EMAIL, FAQ_ITEMS } from "@/lib/help-bot";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Help Centre — Delivery, EBT, Returns & Orders",
  description:
    "American Mega Mart Help Centre — answers about delivery when ordering opens, EBT-eligible items, checkout, returns, refunds, order tracking and contacting us.",
  path: "/help",
});

/**
 * Help Centre — FAQ + rule-based chatbot (free, no API).
 * The chatbot answers only from the store's own facts; anything else
 * it sends to orders@americanmegamart.com.
 */
export default function HelpPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQ_ITEMS)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Help Centre", path: "/help" },
            ]),
          ),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
        <Link href="/" className="hover:text-brand">Home</Link>
        {" / "}
        <span className="font-semibold text-ink">Help Centre</span>
      </nav>
      <h1 className="font-display text-[32px] font-bold uppercase leading-tight sm:text-[40px]">
        Help Centre
      </h1>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
        Ask the chatbot below — it answers instantly about delivery, EBT,
        products, checkout, and your delivery location. Or browse the
        frequently asked questions.
      </p>

      <div className="mt-6 max-w-2xl">
        <HelpChat />
      </div>

      <h2 className="mt-10 font-display text-[24px] font-bold uppercase">
        Frequently asked questions
      </h2>
      <div className="mt-4 max-w-2xl space-y-3">
        {FAQ_ITEMS.map((f) => (
          <details
            key={f.id}
            id={f.id}
            className="scroll-mt-28 rounded-2xl border border-line bg-white px-5 py-4 shadow-sm"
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

      <div className="mt-10 max-w-2xl rounded-2xl bg-navy p-6 text-white sm:p-7">
        <h2 className="font-display text-[22px] font-bold uppercase">
          Still need help?
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-white/80">
          Email us and we will get back to you — for orders, delivery,
          products, or anything else about the store.
        </p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-4 inline-block rounded-full bg-amber px-6 py-3 text-sm font-bold text-[#231a00] transition hover:brightness-95"
        >
          {CONTACT_EMAIL}
        </a>
        <p className="mt-4 text-[13.5px] text-white/60">
          Or keep browsing —{" "}
          <Link href="/shop" className="font-bold text-white underline">
            Shop all products
          </Link>
        </p>
      </div>

      <nav aria-label="Useful pages" className="mt-10 max-w-2xl">
        <h2 className="font-display text-[24px] font-bold uppercase">
          Useful pages
        </h2>
        <ul className="mt-3 space-y-2 text-[15px]">
          <li>
            <Link href="/shipping-policy" className="font-semibold text-brand hover:underline">
              Shipping &amp; Cancellation
            </Link>{" "}
            — delivery times, fees and cancelling an order.
          </li>
          <li>
            <Link href="/refund-policy" className="font-semibold text-brand hover:underline">
              Refund, Returns &amp; Exchange
            </Link>{" "}
            — damaged, wrong or missing items and refund times.
          </li>
          <li>
            <Link href="/shop?category=EBT-Eligible" className="font-semibold text-brand hover:underline">
              EBT-eligible groceries
            </Link>{" "}
            — look for the EBT tag on eligible items. For official
            information about the SNAP program, see the{" "}
            <a
              href="https://www.fns.usda.gov/snap/supplemental-nutrition-assistance-program"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand hover:underline"
            >
              USDA Food and Nutrition Service
            </a>
            .
          </li>
          <li>
            <Link href="/about" className="font-semibold text-brand hover:underline">
              About American Mega Mart
            </Link>{" "}
            and our{" "}
            <Link href="/contact" className="font-semibold text-brand hover:underline">
              contact page
            </Link>
            .
          </li>
        </ul>
      </nav>
    </div>
  );
}
