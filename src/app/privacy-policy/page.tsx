import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export { default } from "../privacy/page";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How American Mega Mart collects, uses and protects your personal data — account and order details, cookies, Google AdSense advertising, and your choices.",
  path: "/privacy-policy",
});
