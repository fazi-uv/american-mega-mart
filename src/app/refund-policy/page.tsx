import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export { default } from "../refund/page";

export const metadata: Metadata = pageMetadata({
  title: "Refund Policy",
  description:
    "American Mega Mart refund policy — how to return an item, get a refund or arrange an exchange for damaged, wrong or missing items, and how long refunds take.",
  path: "/refund-policy",
});
