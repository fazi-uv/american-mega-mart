import Link from "next/link";
import type { Metadata } from "next";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "About American Mega Mart, your online mega mart for groceries, fashion, beauty, electronics, pet food and everyday essentials, Orders are paused while we prepare to open.",
  path: "/about",
});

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
          and delivery to addresses anywhere in the United States once
          ordering opens. Right now orders are paused while we prepare
          to open — you can browse the store, read our guides, and build
          your cart; no payment is taken yet.
        </p>
      </PolicySection>

      <PolicySection heading="What we sell">
        <p>
          Our catalog covers{" "}
          <Link href="/shop?category=Groceries" className="font-semibold text-navy underline">groceries</Link>,{" "}
          <Link href="/shop?category=Pet%20Food" className="font-semibold text-navy underline">pet food</Link>,{" "}
          <Link href="/shop?category=Beauty" className="font-semibold text-navy underline">beauty</Link> and{" "}
          <Link href="/shop?category=Personal%20Care" className="font-semibold text-navy underline">personal care</Link>,{" "}
          <Link href="/shop?category=Perfumes" className="font-semibold text-navy underline">perfumes</Link>,{" "}
          <Link href="/shop?category=Electronics" className="font-semibold text-navy underline">electronics</Link>,{" "}
          <Link href="/shop?category=Fashion" className="font-semibold text-navy underline">fashion</Link>, and{" "}
          <Link href="/shop?category=Household" className="font-semibold text-navy underline">household essentials</Link>,
          with seasonal holiday items listed in December. Product details, prices
          and availability are shown on each product page in the{" "}
          <Link href="/shop" className="font-semibold text-navy underline">
            shop
          </Link>
          .
        </p>
      </PolicySection>

      <PolicySection heading="How we work">
        <p>
          When ordering opens, orders will be confirmed by email and
          delivery is planned free on orders over $35. If something arrives damaged, wrong or missing, our{" "}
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
