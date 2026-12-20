import Link from "next/link";
import type { Metadata } from "next";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact American Mega Mart by email or WhatsApp for help with orders, delivery, refunds, returns and complaints. We aim to resolve complaints within a week.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PolicyPage
      title="Contact Us"
      intro="We are happy to help with products, delivery, refunds, or anything else about the store. Checkout is not open yet and no payment is taken; email is the fastest way to reach us."
    >
      <PolicySection heading="Email us">
        <p>
          <b>Email:</b>{" "}
          <a
            href="mailto:orders@americanmegamart.com"
            className="font-semibold text-navy underline"
          >
            orders@americanmegamart.com
          </a>
        </p>
        <p>
          Please include your order number if your message is about an
          order — it helps us find it quickly.
        </p>
      </PolicySection>

      <PolicySection heading="WhatsApp">
        <p>
          <b>WhatsApp:</b>{" "}
          <a
            href="https://wa.me/447520636065"
            className="font-semibold text-navy underline"
          >
            +44 7520 636065
          </a>{" "}
          — chat with us on WhatsApp.
        </p>
      </PolicySection>

      <PolicySection heading="Our address">
        <p>
          American Mega Mart
          <br />
          New Bond St, Columbus, OH 43219
          <br />
          United States
        </p>
      </PolicySection>

      <PolicySection heading="Complaints">
        <p>
          If something has gone wrong, tell us and we will put it right.
          To make a complaint, email{" "}
          <a
            href="mailto:orders@americanmegamart.com?subject=Complaint"
            className="font-semibold text-navy underline"
          >
            orders@americanmegamart.com
          </a>{" "}
          with “Complaint” in the subject line, your order number if you
          have one, and what happened. We aim to resolve every complaint
          within one week and will reply to you
          by email. If you are not happy with the answer, reply to the
          same email thread and we will look at it again.
        </p>
      </PolicySection>

      <PolicySection heading="Other pages that may help">
        <p>
          <Link href="/help" className="font-semibold text-navy underline">Help centre</Link> — answers to common questions, with a chatbot.
          <br />
          <Link href="/shipping-policy" className="font-semibold text-navy underline">Shipping &amp; Cancellation</Link> — delivery and cancelling an order.
          <br />
          <Link href="/refund-policy" className="font-semibold text-navy underline">Refund, Returns &amp; Exchange</Link> — refunds and returns.
          <br />
          <Link href="/account/orders" className="font-semibold text-navy underline">My Orders</Link> — follow your orders from your account.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
