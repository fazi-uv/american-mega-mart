"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import BuyingLockedToast from "@/components/BuyingLockedToast";

/**
 * Storefront shell wrapper. On /admin routes the dashboard has its own
 * sidebar/topbar, so the storefront header, footer, bottom nav and
 * buying-locked toast are hidden there — the customer storefront itself
 * is untouched and renders exactly as before.
 */
export default function StoreChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }
  return (
    <div className="flex min-h-full flex-col pb-[76px] md:pb-0">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileNav />
      <BuyingLockedToast />
    </div>
  );
}
