"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useCart } from "@/lib/cart";
import { VISIBLE_CATEGORIES } from "@/lib/products";
import { ORDERS_PAUSED, ORDERS_PAUSED_NOTICE } from "@/lib/store";
import SearchSuggestions, { buildSuggestions } from "./SearchSuggestions";
import AccountMenu from "./AccountMenu";
import {
  DEFAULT_LOCATION,
  formatLocation,
  loadSavedLocation,
  resolvePlace,
  saveLocation,
  searchAddresses,
  searchPlaces,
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
      {VISIBLE_CATEGORIES.map((cat) => {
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
        🎄 Holidays
      </Link>
      <Link
        href="/guides"
        className="whitespace-nowrap border-b-[3px] border-transparent px-[13px] py-[11px] text-[14.5px] font-semibold text-[#d7e5f2] hover:border-amber hover:text-white"
      >
        Guides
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

  // Search suggestions (header search box).
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchActive, setSearchActive] = useState(-1);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const searchItems = useMemo(
    () => buildSuggestions(searchQuery),
    [searchQuery],
  );

  // Delivery location: default 10001 until the user saves their own ZIP.
  // localStorage is read only after mount (prerender-safe, no hydration gap).
  const [loc, setLoc] = useState<DeliveryLocation>(DEFAULT_LOCATION);
  const [modalOpen, setModalOpen] = useState(false);
  const [zipInput, setZipInput] = useState("");
  const [zipError, setZipError] = useState("");
  const [saving, setSaving] = useState(false);
  const zipFieldRef = useRef<HTMLInputElement>(null);
  const [placeSuggestions, setPlaceSuggestions] = useState<
    { loc: DeliveryLocation; label: string; kind: "place" | "address" }[]
  >([]);
  const [placeLoading, setPlaceLoading] = useState(false);

  useEffect(() => {
    setLoc(loadSavedLocation() ?? DEFAULT_LOCATION);
  }, []);

  const openModal = () => {
    setZipInput(loc.zip);
    setZipError("");
    setPlaceSuggestions([]);
    setModalOpen(true);
  };

  // Close search suggestions when clicking outside the search box.
  useEffect(() => {
    if (!searchOpen) return;
    const onDown = (e: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [searchOpen]);

  // Debounced Deliver-to suggestions as the user types a ZIP, city,
  // or street address (whole USA: bundled cities + free lookups).
  useEffect(() => {
    if (!modalOpen) return;
    const q = zipInput.trim();
    if (q.length < 2) {
      setPlaceSuggestions([]);
      setPlaceLoading(false);
      return;
    }
    setPlaceLoading(true);
    let cancelled = false;
    const t = setTimeout(async () => {
      const places = await searchPlaces(q);
      // Street-like input ("1600 Main") also gets full-address matches.
      const streetLike = /\d/.test(q) && /[A-Za-z]/.test(q);
      const addresses = streetLike ? await searchAddresses(q) : [];
      if (cancelled) return;
      const combined: {
        loc: DeliveryLocation;
        label: string;
        kind: "place" | "address";
      }[] = [
        ...addresses
          .filter((a) => a.zip)
          .map((a) => ({
            loc: {
              zip: a.zip as string,
              city: a.city,
              state: a.state,
            },
            label: a.label,
            kind: "address" as const,
          })),
        ...places.map((p) => ({
          loc: p,
          label: formatLocation(p),
          kind: "place" as const,
        })),
      ].slice(0, 6);
      setPlaceSuggestions(combined);
      setPlaceLoading(false);
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [zipInput, modalOpen]);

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
    setSaving(true);
    // Accepts a 5-digit ZIP, a city name, or "City, ST".
    const next = await resolvePlace(zipInput);
    setSaving(false);
    if (!next) {
      setZipError(
        "We couldn't find that place. Enter a valid 5-digit ZIP code (e.g. 10001), a city (e.g. Miami), or 'City, ST' (e.g. Austin, TX)."
      );
      return;
    }
    setLoc(next);
    saveLocation(next);
    setModalOpen(false);
  };

  const applyPlaceSuggestion = (next: DeliveryLocation) => {
    setLoc(next);
    saveLocation(next);
    setModalOpen(false);
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const handleSearchKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSearchOpen(true);
      setSearchActive((a) => Math.min(a + 1, searchItems.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSearchActive((a) => Math.max(a - 1, -1));
    } else if (
      e.key === "Enter" &&
      searchActive >= 0 &&
      searchItems[searchActive]
    ) {
      e.preventDefault();
      const href = searchItems[searchActive].href;
      setSearchOpen(false);
      setSearchQuery("");
      router.push(href);
    } else if (e.key === "Escape") {
      setSearchOpen(false);
    }
  };

  const selectSearchSuggestion = (href: string) => {
    setSearchOpen(false);
    setSearchQuery("");
    router.push(href);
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
        <Link href="/" className="flex shrink-0 items-center gap-2 leading-[0.95]" aria-label="American Mega Mart home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/favicon.svg" alt="" width={44} height={44} className="h-11 w-11 rounded-[10px]" />
          <span>
          <span className="block font-display text-[15px] font-bold tracking-[0.28em] text-[#8fc3f0]">
            AMERICAN
          </span>
          <span className="block font-display text-[26px] font-bold text-white sm:text-[32px]">
            MEGA <em className="not-italic text-[#ff5a5f]">MART</em>
          </span>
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

        <div
          ref={searchWrapRef}
          className="relative order-3 min-h-[46px] flex-1 basis-full sm:order-none sm:basis-auto"
        >
          <form
            onSubmit={handleSearch}
            className="flex min-h-[46px] w-full overflow-hidden rounded-full bg-white"
            role="search"
          >
            <label className="sr-only" htmlFor="header-search">
              Search products
            </label>
            <input
              id="header-search"
              type="search"
              placeholder="Search milk, perfumes, pet food, fashion, electronics…"
              aria-label="Search products"
              autoComplete="off"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
                setSearchActive(-1);
              }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={handleSearchKey}
              className="min-w-0 flex-1 border-0 px-[18px] text-[15px] text-ink outline-none"
            />
            <button
              type="submit"
              className="bg-amber px-[15px] text-[15px] font-bold text-[#231a00] sm:px-[22px]"
            >
              Search
            </button>
          </form>
          {searchOpen && (
            <SearchSuggestions
              items={searchItems}
              active={searchActive}
              onActiveChange={setSearchActive}
              onSelect={selectSearchSuggestion}
            />
          )}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:ml-0">
          {/* Account: dropdown menu (icon only on phones, icon + text on desktop) */}
          <AccountMenu />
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
                ZIP code, city, or street address
              </label>
              <div className="relative">
                <input
                  id="deliver-zip"
                  ref={zipFieldRef}
                  type="text"
                  autoComplete="off"
                  maxLength={40}
                  placeholder="e.g. 10001, Miami, or 1600 Main St"
                  value={zipInput}
                  onChange={(e) => {
                    setZipInput(e.target.value);
                    if (zipError) setZipError("");
                  }}
                  aria-invalid={zipError ? true : undefined}
                  aria-describedby={zipError ? "deliver-zip-error" : undefined}
                  className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
                />
                {zipInput.trim().length >= 2 && (
                  <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-2xl border border-line bg-white shadow-2xl">
                    {placeLoading && placeSuggestions.length === 0 && (
                      <p className="px-4 py-2.5 text-sm text-muted">
                        Searching…
                      </p>
                    )}
                    {!placeLoading && placeSuggestions.length === 0 && (
                      <p className="px-4 py-2.5 text-sm text-muted">
                        No matches — try a full 5-digit ZIP code.
                      </p>
                    )}
                    {placeSuggestions.map((s) => (
                      <button
                        key={`${s.kind}-${s.loc.zip}-${s.label}`}
                        type="button"
                        onClick={() => applyPlaceSuggestion(s.loc)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-[#f4f6f8]"
                      >
                        <span className="min-w-0 truncate text-[14.5px] font-semibold">
                          {s.kind === "address" ? "🏠 " : "📍 "}
                          {s.label}
                        </span>
                        <span className="shrink-0 text-[12.5px] text-muted">
                          ZIP {s.loc.zip}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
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
