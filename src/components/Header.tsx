"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { useCart } from "@/lib/cart";
import { CATEGORIES } from "@/lib/products";
import { ORDERS_PAUSED, ORDERS_PAUSED_NOTICE } from "@/lib/store";
import {
  DEFAULT_LOCATION,
  formatLocation,
  loadSavedLocation,
  parseZip,
  resolveLocation,
  saveLocation,
  type DeliveryLocation,
} from "@/lib/delivery";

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

  // Delivery location: default 10001 until the user saves their own ZIP.
  // localStorage is read only after mount (prerender-safe, no hydration gap).
  const [loc, setLoc] = useState<DeliveryLocation>(DEFAULT_LOCATION);
  const [modalOpen, setModalOpen] = useState(false);
  const [zipInput, setZipInput] = useState("");
  const [zipError, setZipError] = useState("");
  const [saving, setSaving] = useState(false);
  const zipFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setLoc(loadSavedLocation() ?? DEFAULT_LOCATION);
  }, []);

  const openModal = () => {
    setZipInput(loc.zip);
    setZipError("");
    setModalOpen(true);
  };

  // Close on Escape, lock background scroll, focus the ZIP field.
  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    zipFieldRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [modalOpen]);

  const handleZipSave = async (e: FormEvent) => {
    e.preventDefault();
    const zip5 = parseZip(zipInput);
    if (!zip5) {
      setZipError(
        "Please enter a valid 5-digit ZIP code (e.g. 10001) or ZIP+4 (e.g. 10001-1234)."
      );
      return;
    }
    setSaving(true);
    const next = await resolveLocation(zip5);
    setSaving(false);
    setLoc(next);
    saveLocation(next);
    setModalOpen(false);
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = inputRef.current?.value.trim() ?? "";
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <>
    <header className="sticky top-0 z-50 bg-navy text-white shadow-[0_2px_14px_rgba(0,0,0,0.25)]">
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

        <button
          type="button"
          onClick={openModal}
          title="Change delivery location"
          className="hidden shrink-0 flex-col rounded-[10px] px-2 py-1 text-left text-xs leading-[1.25] text-[#b9cee2] hover:bg-white/10 md:flex"
        >
          <span>Deliver to</span>
          <b className="whitespace-nowrap text-sm text-white">📍 {formatLocation(loc)} ▾</b>
        </button>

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
            href="/account"
            title="My Account"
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
      <button
        type="button"
        onClick={openModal}
        title="Change delivery location"
        className="flex w-full items-center gap-1.5 bg-navy-2 px-4 py-[7px] text-left text-[13.5px] md:hidden"
      >
        <span className="text-[#b9cee2]">📍 Deliver to</span>
        <b className="whitespace-nowrap font-semibold text-white">{formatLocation(loc)} ▾</b>
      </button>

      {/* Category nav */}
      <nav className="bg-navy-2" aria-label="Shop by category">
        <div className="catnav-scroll mx-auto flex max-w-[1240px] gap-1 overflow-x-auto px-4">
          <Suspense fallback={<NavLinks active={null} />}>
            <CategoryNav />
          </Suspense>
        </div>
      </nav>

      {/* Deliver-to ZIP modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-4 sm:items-center"
          onClick={() => setModalOpen(false)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="deliver-to-title"
            className="w-full max-w-sm rounded-2xl bg-white p-5 text-ink shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h2
                id="deliver-to-title"
                className="font-display text-[22px] font-bold uppercase leading-tight"
              >
                Choose your delivery location
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eef1f4] text-lg font-bold text-muted hover:bg-line"
              >
                ✕
              </button>
            </div>
            <p className="mt-1 text-sm text-muted">
              Current location:{" "}
              <b className="text-ink">{formatLocation(loc)}</b>
            </p>
            <form onSubmit={handleZipSave} className="mt-4" noValidate>
              <label
                htmlFor="deliver-zip"
                className="text-sm font-semibold text-ink"
              >
                US ZIP code
              </label>
              <input
                id="deliver-zip"
                ref={zipFieldRef}
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={10}
                placeholder="e.g. 10001"
                value={zipInput}
                onChange={(e) => {
                  setZipInput(e.target.value);
                  if (zipError) setZipError("");
                }}
                aria-invalid={zipError ? true : undefined}
                aria-describedby={zipError ? "deliver-zip-error" : undefined}
                className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
              />
              {zipError && (
                <p
                  id="deliver-zip-error"
                  role="alert"
                  className="mt-2 text-[13.5px] font-semibold leading-snug text-brand"
                >
                  {zipError}
                </p>
              )}
              <div className="mt-4 flex gap-2.5">
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[46px] flex-1 rounded-full bg-amber text-[15px] font-bold text-[#231a00] transition hover:brightness-95 disabled:opacity-60"
                >
                  {saving ? "Saving…" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="min-h-[46px] rounded-full border border-line px-5 text-[15px] font-bold text-ink transition hover:bg-[#f4f6f8]"
                >
                  Cancel
                </button>
              </div>
            </form>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              We use your ZIP code only to show the delivery location on this
              device. It is stored in your browser, not sent to us.
            </p>
          </div>
        </div>
      )}
    </header>

    {/* Orders-paused notice — static strip under the sticky header, every page */}
    {ORDERS_PAUSED && (
      <div className="bg-amber-bg px-4 py-1.5 text-center text-[13px] font-semibold text-[#5c3d00]">
        ⏸ {ORDERS_PAUSED_NOTICE}
      </div>
    )}
    </>
  );
}
