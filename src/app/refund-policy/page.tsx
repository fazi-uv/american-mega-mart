import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";

export { default } from "../refund/page";

export const metadata: Metadata = {
  title: "Refund Policy — American Mega Mart",
  description:
    "How to return an item, get a refund or an exchange at American Mega Mart.",
  alternates: { canonical: `${SITE_URL}/refund-policy` },
};
