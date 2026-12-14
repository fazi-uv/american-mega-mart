import Link from "next/link";
import type { Metadata } from "next";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Us — American Mega Mart",
  description:
    "About American Mega Mart, your online mega mart for groceries, fashion, beauty, electronics and everyday essentials across the USA.",
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return (
    <PolicyPage
      title="About Us"
      intro="American Mega Mart is an online store for shoppers across the United States, bringing groceries, fashion, beauty, electronics and everyday home essentials together in one place."
    >
      <PolicySection heading="Who we are">
        <p>
          We started American Mega Mart to make everyday shopping simple:
          a wide range of products, clear prices shown before you pay,
          and delivery to addresses anywhere in the United States. You
          can browse the store, build your cart, and follow your order
          from your account.
        </p>
      </PolicySection>

      <PolicySection heading="What we sell">
        <p>
          Our catalog covers groceries, pet food, beauty and personal
          care, perfumes, electronics, fashion, and household essentials,
          with weekly deals on selected items. Product details, prices
          and availability are shown on each product page in the{" "}
          <Link href="/shop" className="font-semibold text-navy underline">
            shop
          </Link>
          .
        </p>
      </PolicySection>

      <PolicySection heading="How we work">
        <p>
          Orders are confirmed by email, and delivery is free on orders
          over $35. If something arrives damaged, wrong or missing, our{" "}
          <Link
            href="/refund-policy"
            className="font-semibold text-navy underline"
          >
            refund policy
          </Link>{" "}
          explains how we replace it or refund you. Delivery times and
          cancellation are covered in our{" "}
          <Link
            href="/shipping-policy"
            className="font-semibold text-navy underline"
          >
            shipping policy
          </Link>
          .
        </p>
      </PolicySection>

      <PolicySection heading="Contact us">
        <p>
          Questions about an order, a product, or the store? Email us at{" "}
          <Link href="/contact" className="font-semibold text-navy underline">
            orders@americanmegamart.com
          </Link>{" "}
          or use our{" "}
          <Link href="/contact" className="font-semibold text-navy underline">
            contact page
          </Link>
          , and we will get back to you.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
