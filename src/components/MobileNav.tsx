"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";

/** Fixed bottom nav on phones only — Amazon-style 5 tabs. */
export default function MobileNav() {
  const { count } = useCart();
  const pathname = usePathname();

  const item =
    "flex min-h-[56px] flex-col items-center gap-[3px] bg-transparent px-1 pb-[7px] pt-[9px] text-xs font-semibold text-muted";
  const active = "text-navy";

  const focusSearch = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document
      .querySelector<HTMLInputElement>("#header-search")
      ?.focus({ preventScroll: true });
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white md:hidden">
      <nav className="grid grid-cols-5" aria-label="Mobile navigation">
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
        <button type="button" onClick={focusSearch} className={item}>
          <span className="text-xl leading-none">🔍</span>
          Search
        </button>
        <Link
          href="/cart"
          className={`${item} ${pathname === "/cart" ? active : ""}`}
        >
          <span className="text-xl leading-none">🛒</span>
          Cart ({count})
        </Link>
        <Link href="#" title="My Account — coming soon" className={item}>
          <span className="text-xl leading-none">👤</span>
          Account
        </Link>
      </nav>
    </div>
  );
}
