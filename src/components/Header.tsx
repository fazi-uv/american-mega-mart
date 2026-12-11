"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/cart", label: "Cart" },
];

export default function Header() {
  const { count } = useCart();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="bg-red-700 px-4 py-1.5 text-center text-xs font-semibold tracking-wide text-white sm:text-sm">
        Free delivery on orders over $35 — across the USA
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="American Mega Mart home">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-700 font-serif text-xl font-bold text-white">
            A
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
              American Mega Mart
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-slate-500">
              Everything for Your Home
            </span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`relative rounded-full px-3 py-2 text-sm font-semibold transition sm:px-4 ${
                pathname === item.href
                  ? "bg-red-50 text-red-700"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {item.label}
              {item.href === "/cart" && count > 0 && (
                <span
                  className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-700 px-1 text-[11px] font-bold text-white"
                  aria-label={`${count} items in cart`}
                >
                  {count}
                </span>
              )}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
