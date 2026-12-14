import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";

export { default } from "../privacy/page";

export const metadata: Metadata = {
  title: "Privacy Policy — American Mega Mart",
  description:
    "How American Mega Mart collects, uses and protects your personal data, including cookies and advertising.",
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
};
