import type { Metadata } from "next";
import CartClient from "./CartClient";

export const metadata: Metadata = {
  title: "Your Cart",
  description:
    "Review the items in your American Mega Mart cart before checkout.",
  alternates: { canonical: "https://www.americanmegamart.com/cart" },
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <h1 className="font-display text-[32px] font-bold uppercase leading-none text-ink">
        Your cart
      </h1>
      <CartClient />
    </div>
  );
}
