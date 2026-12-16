import Link from "next/link";
import type { Metadata } from "next";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shipping & Cancellation",
  description:
    "Shipping and delivery across the USA at American Mega Mart — delivery times when ordering opens, planned free delivery on orders over $35, delays, and how to cancel an order.",
  // Canonical version is /shipping-policy; this alias consolidates there.
  path: "/shipping-policy",
});

export default function ShippingPage() {
  return (
    <PolicyPage
      title="Shipping & Cancellation"
      intro="Orders are paused while we prepare to open. This page explains how delivery, delivery fees, and cancellations will work once ordering opens."
    >
      <PolicySection heading="Where we deliver">
        <p>
          When ordering opens, we plan to deliver to addresses anywhere in the United States. At
          checkout, enter your full street address, city, state and ZIP
          code so your order reaches you without delay.
        </p>
        <p>
          Orders are currently paused while the store prepares to open;
          delivery will start as soon as the store opens.
        </p>
      </PolicySection>

      <PolicySection heading="How long delivery takes">
        <p>
          Once ordering opens, orders are planned to be delivered within{" "}
          <b>3 days</b> after the order is placed.
          You will receive a confirmation email when you order, and you
          can follow your order from your account —{" "}
          <Link href="/account/orders" className="font-semibold text-navy underline">My Orders</Link>.
        </p>
      </PolicySection>

      <PolicySection heading="Delivery fees">
        <p>
          When ordering opens, delivery is planned <b>free on orders over $35</b>. For orders under
          $35, the delivery fee is calculated at checkout and shown to you
          before you pay — you always see the full total before placing
          the order.
        </p>
      </PolicySection>

      <PolicySection heading="Delays">
        <p>
          Sometimes delivery is delayed by weather, the carrier, or an
          item going out of stock. If that happens, we will email you and
          let you know the new expected date. If a delay is long, you may
          cancel the order for a full refund.
        </p>
      </PolicySection>

      <PolicySection heading="Cancelling an order">
        <p>
          You can cancel an order while it has not shipped. Email{" "}
          <Link href="/contact" className="font-semibold text-navy underline">
            orders@americanmegamart.com
          </Link>{" "}
          with your order number and ask to cancel it, and we will refund
          any payment taken. Once an order has shipped, it can no longer
          be cancelled — use the returns process on our{" "}
          <Link href="/refund-policy" className="font-semibold text-navy underline">Refund, Returns &amp; Exchange</Link> page
          instead.
        </p>
      </PolicySection>

      <PolicySection heading="Wrong address">
        <p>
          Please check your delivery address carefully. If an order is
          sent to a wrong address that you provided, we cannot take
          responsibility for it — but email us and we will do our best to
          help.
        </p>
      </PolicySection>

      <PolicySection heading="Questions">
        <p>
          Any question about delivery or cancellation — email us at{" "}
          <Link href="/contact" className="font-semibold text-navy underline">
            orders@americanmegamart.com
          </Link>{" "}
          with your order number if you have one.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
