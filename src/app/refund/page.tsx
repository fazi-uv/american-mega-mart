import Link from "next/link";
import type { Metadata } from "next";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Refund, Returns & Exchange",
  description:
    "How to return an item, get a refund or arrange an exchange at American Mega Mart — damaged, wrong or missing items, change of mind, and refund times.",
  // Canonical version is /refund-policy; this alias consolidates there.
  path: "/refund-policy",
});

export default function RefundPage() {
  return (
    <PolicyPage
      title="Refund, Returns & Exchange"
      intro="Orders are paused while we prepare to open, so no orders or payments are being taken yet. This page explains how refunds, returns and exchanges will work once ordering opens."
    >
      <PolicySection heading="How to ask for a refund or return">
        <p>
          Email{" "}
          <Link href="/contact" className="font-semibold text-navy underline">
            orders@americanmegamart.com
          </Link>{" "}
          with your order number, what went wrong, and a photo if the item
          arrived damaged. Contact us as soon as possible after delivery so
          we can help quickly.
        </p>
      </PolicySection>

      <PolicySection heading="Damaged, wrong or missing items">
        <p>
          If an item arrives damaged, wrong or missing, we will replace it
          or refund you in full — including the delivery fee for that order
          when the mistake was ours. You do not need to send the item back
          unless we ask you to, and if we do, we cover the return shipping.
        </p>
      </PolicySection>

      <PolicySection heading="Change of mind">
        <p>
          If you changed your mind, tell us promptly after delivery. Items
          must be unused and in their original packaging. We will refund
          the item price once we receive the return in good condition;
          return shipping for a change of mind is paid by the customer.
        </p>
        <p>
          For hygiene and safety reasons, perishable food and opened
          personal-care items cannot be returned unless they arrived
          damaged or wrong.
        </p>
      </PolicySection>

      <PolicySection heading="How long a refund takes">
        <p>
          Once we approve your refund, the money goes back to the original
          payment method within one week. Your bank or card provider
          may take extra days to show it on your statement.
        </p>
      </PolicySection>

      <PolicySection heading="Exchanges">
        <p>
          If you would like a different item instead of a refund, tell us
          in your email and we will arrange an exchange where the item is
          in stock. If it is out of stock, we will refund you instead.
        </p>
      </PolicySection>

      <PolicySection heading="Questions">
        <p>
          Any question about a refund, return or exchange — email us at{" "}
          <Link href="/contact" className="font-semibold text-navy underline">
            orders@americanmegamart.com
          </Link>{" "}
          with your order number.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
