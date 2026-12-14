import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";

export { default } from "../shipping/page";

export const metadata: Metadata = {
  title: "Shipping Policy — American Mega Mart",
  description:
    "Delivery across the USA and how to cancel an order at American Mega Mart.",
  alternates: { canonical: `${SITE_URL}/shipping-policy` },
};
