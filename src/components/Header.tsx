"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useRef, type FormEvent } from "react";
import { useCart } from "@/lib/cart";
import { CATEGORIES } from "@/lib/products";

function NavLinks({ active }: { active: string | null }) {
  return (
    <>
      <Link
        href="/shop"
        aria-current={active === null ? "true" : undefined}
        className={`whitespace-nowrap border-b-[3px] px-[13px] py-[11px] text-[14.5px] font-semibold ${
          active === null
            ? "border-amber text-white"
            : "border-transparent text-[#d7e5f2] hover:border-amber hover:text-white"
        }`}
      >
        All
      </Link>
      {CATEGORIES.map((cat) => {
        const isActive = active === cat;
        return (
          <Link
            key={cat}
            href={`/shop?category=${encodeURIComponent(cat)}`}
            aria-current={isActive ? "true" : undefined}
            className={`whitespace-nowrap border-b-[3px] px-[13px] py-[11px] text-[14.5px] font-semibold ${
              isActive
                ? "border-amber text-white"
                : "border-transparent text-[#d7e5f2] hover:border-amber hover:text-white"
            }`}
          >
            {cat}
          </Link>
        );
      })}
      <Link
        href="/#deals"
        className="whitespace-nowrap border-b-[3px] border-transparent px-[13px] py-[11px] text-[14.5px] font-semibold text-[#ffb3b6] hover:border-amber hover:text-white"
      >
        🔥 Deals
      </Link>
    </>
  );
}

/**
 * Active-category highlight only — reads search params, so it lives
 * behind its own Suspense boundary (Next 16 cacheComponents rule).
 * The fallback renders the same links without a highlight.
 */
function CategoryNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active =
    pathname === "/shop" ? searchParams.get("category") : null;
  return <NavLinks active={active} />;
}

export default function Header() {
  const { count } = useCart();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = inputRef.current?.value.trim() ?? "";
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <header className="sticky top-0 z-40 bg-navy text-white shadow-[0_2px_14px_rgba(0,0,0,0.25)]">
      {/* Red topbar — desktop only; Amazon mobile starts with the dark header */}
      <div className="hidden bg-brand text-[13.5px] font-semibold md:block">
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-x-3 px-4 py-1.5">
          <span className="whitespace-nowrap">
            🚚 FREE delivery on orders over $35
          </span>
          <span className="hidden sm:inline">Weekly Deals — new every Monday</span>
        </div>
      </div>

      {/* Main bar: logo, account + cart icons, search (full-width row on phones) */}
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-[12px] gap-y-2 px-4 py-2.5 md:gap-x-[18px] md:py-3.5">
        <Link href="/" className="shrink-0 leading-[0.95]" aria-label="American Mega Mart home">
          <span className="block font-display text-[15px] font-bold tracking-[0.28em] text-[#8fc3f0]">
            AMERICAN
          </span>
          <span className="block font-display text-[26px] font-bold text-white sm:text-[32px]">
            MEGA <em className="not-italic text-[#ff5a5f]">MART</em>
          </span>
        </Link>

        <div className="hidden shrink-0 flex-col text-xs leading-[1.25] text-[#b9cee2] md:flex">
          <span>Deliver to</span>
          <b className="text-sm text-white">📍 New York 10001 ▾</b>
        </div>

        <form
          onSubmit={handleSearch}
          className="order-3 flex min-h-[46px] flex-1 basis-full overflow-hidden rounded-full bg-white sm:order-none sm:basis-auto"
          role="search"
        >
          <label className="sr-only" htmlFor="header-search">
            Search products
          </label>
          <input
            id="header-search"
            ref={inputRef}
            type="search"
            placeholder="Search milk, perfumes, pet food, kapde, electronics…"
            aria-label="Search products"
            className="min-w-0 flex-1 border-0 px-[18px] text-[15px] text-ink outline-none"
          />
          <button
            type="submit"
            className="bg-amber px-[15px] text-[15px] font-bold text-[#231a00] sm:px-[22px]"
          >
            Search
          </button>
        </form>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:ml-0">
          {/* Account: icon only on phones (Amazon-style), icon + text on desktop */}
          <Link
            href="#"
            title="My Account — coming soon"
            className="flex min-h-[40px] min-w-[40px] items-center justify-center gap-[7px] rounded-[10px] border border-white/35 px-[10px] py-2 text-sm font-semibold text-white md:min-h-[44px] md:px-[14px]"
          >
            👤 <span className="hidden md:inline">Account</span>
          </Link>
          {/* Cart: icon + count on phones, full "Cart" button on desktop */}
          <Link
            href="/cart"
            className="flex min-h-[40px] items-center gap-[7px] rounded-[10px] border border-white bg-white px-[10px] py-2 text-sm font-semibold text-navy md:min-h-[44px] md:px-[14px]"
            aria-label={`Cart, ${count} items`}
          >
            🛒 <span className="hidden md:inline">Cart</span>
            <span className="inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-brand px-1.5 text-[12.5px] font-bold text-white">
              {count}
            </span>
          </Link>
        </div>
      </div>

      {/* Deliver-to strip (phones only, Amazon-style, right under search) */}
      <div className="flex items-center gap-1.5 bg-navy-2 px-4 py-[7px] text-[13.5px] md:hidden">
        <span className="text-[#b9cee2]">📍 Deliver to</span>
        <b className="font-semibold text-white">New York 10001</b>
      </div>

      {/* Category nav */}
      <nav className="bg-navy-2" aria-label="Shop by category">
        <div className="catnav-scroll mx-auto flex max-w-[1240px] gap-1 overflow-x-auto px-4">
          <Suspense fallback={<NavLinks active={null} />}>
            <CategoryNav />
          </Suspense>
        </div>
      </nav>
    </header>
  );
}
