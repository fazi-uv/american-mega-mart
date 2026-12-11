"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";

/** Fixed bottom nav on phones only (preview design). */
export default function MobileNav() {
  const { count } = useCart();
  const pathname = usePathname();

  const item =
    "flex min-h-[56px] flex-col items-center gap-[3px] bg-transparent px-1 pb-[7px] pt-[9px] text-xs font-semibold text-muted";
  const active = "text-navy";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white md:hidden">
      <nav className="grid grid-cols-4" aria-label="Mobile navigation">
        <Link
          href="/"
          className={`${item} ${pathname === "/" ? active : ""}`}
        >
          <span className="text-xl leading-none">🏠</span>
          Home
        </Link>
        <Link
          href="/shop"
          className={`${item} ${pathname === "/shop" ? active : ""}`}
        >
          <span className="text-xl leading-none">🛍️</span>
          Shop
        </Link>
        <Link href="/#deals" className={item}>
          <span className="text-xl leading-none">🔥</span>
          Deals
        </Link>
        <Link
          href="/cart"
          className={`${item} ${pathname === "/cart" ? active : ""}`}
        >
          <span className="text-xl leading-none">🛒</span>
          Cart ({count})
        </Link>
      </nav>
    </div>
  );
}
