import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export { default } from "../shipping/page";

export const metadata: Metadata = pageMetadata({
  title: "Shipping Policy",
  description:
    "American Mega Mart shipping policy — delivery across the USA when ordering opens, delivery times, planned free delivery on orders over $35, delays, wrong addresses and cancellations.",
  path: "/shipping-policy",
});
