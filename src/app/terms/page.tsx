import Link from "next/link";
import type { Metadata } from "next";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms & Conditions for shopping at American Mega Mart — products, pricing, orders, delivery, returns, refunds and your account, explained in plain English.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      intro="These terms govern your use of American Mega Mart (americanmegamart.com) and any order you place with us. By using the store, you agree to them."
    >
      <PolicySection heading="About the store">
        <p>
          American Mega Mart is an online store delivering across the United
          States. Our business address is New Bond St, Columbus, OH 43219,
          and our contact email is{" "}
          <Link href="/contact" className="font-semibold text-navy underline">
            orders@americanmegamart.com
          </Link>
          .
        </p>
        <p>
          The store is currently preparing to open — orders are temporarily
          paused and will open soon.
        </p>
      </PolicySection>

      <PolicySection heading="Products and pricing">
        <p>
          We sell groceries, food &amp; drinks, pet food, household and
          personal-care items, baby &amp; kids, electronics, fashion, beauty,
          home &amp; living, sports, books, perfumes and more — 16 categories
          and 78 products. All prices are in US dollars (USD) and include
          any applicable taxes shown at checkout.
        </p>
        <p>
          Prices and product availability can change without notice. If a
          price shown on the site is wrong, we will contact you before
          fulfilling the order and you may cancel it for a full refund.
        </p>
      </PolicySection>

      <PolicySection heading="Orders">
        <p>
          When you place an order, you will receive a confirmation email.
          Placing an order is an offer to buy; we accept it when we send the
          confirmation email. We may refuse or cancel an order — for
          example if an item is out of stock or a payment cannot be
          processed — and we will refund any payment taken for a cancelled
          order.
        </p>
        <p>
          Please check your delivery address carefully before placing an
          order. You can ask to cancel an order while it has not shipped —
          see our <Link href="/shipping-policy" className="font-semibold text-navy underline">Shipping &amp; Cancellation</Link> page.
        </p>
      </PolicySection>

      <PolicySection heading="Delivery">
        <p>
          We deliver anywhere in the United States. Delivery is free on
          orders over $35; for orders under $35 the delivery fee is shown at
          checkout before you pay. Delivery times are stated on our{" "}
          <Link href="/shipping-policy" className="font-semibold text-navy underline">Shipping &amp; Cancellation</Link> page.
        </p>
      </PolicySection>

      <PolicySection heading="Returns and refunds">
        <p>
          If something arrives damaged, wrong or missing, tell us and we
          will make it right — a replacement or a full refund. The full
          process is on our{" "}
          <Link href="/refund-policy" className="font-semibold text-navy underline">Refund, Returns &amp; Exchange</Link> page.
        </p>
      </PolicySection>

      <PolicySection heading="Your account">
        <p>
          If you create an account, keep your password safe and do not
          share it. You are responsible for activity on your account. Tell
          us at once if you think someone else has used it.
        </p>
      </PolicySection>

      <PolicySection heading="Acceptable use">
        <p>
          Do not use the store for anything unlawful, do not try to break
          or abuse the site, and do not place orders with false information.
          We may suspend accounts that do so.
        </p>
      </PolicySection>

      <PolicySection heading="Our liability">
        <p>
          We are responsible for delivering the items you ordered in good
          condition, as described on this site. We are not responsible for
          losses caused by incorrect delivery details you provided, or by
          events outside our reasonable control.
        </p>
      </PolicySection>

      <PolicySection heading="Changes and governing law">
        <p>
          We may update these terms from time to time; the version on this
          page applies to your order. These terms are governed by the laws
          of the State of Ohio, United States.
        </p>
        <p>
          Questions about these terms? Email us at{" "}
          <Link href="/contact" className="font-semibold text-navy underline">
            orders@americanmegamart.com
          </Link>
          .
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
