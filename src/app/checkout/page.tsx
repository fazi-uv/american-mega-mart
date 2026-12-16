import type { Metadata } from "next";
import CheckoutClient from "./CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Checkout at American Mega Mart is paused while the store prepares to open. No payment is taken yet; your cart stays saved.",
  alternates: { canonical: "https://www.americanmegamart.com/checkout" },
  robots: { index: false, follow: true },
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Checkout
      </h1>
      <CheckoutClient />
    </div>
  );
}
