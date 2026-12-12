"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useCart } from "@/lib/cart";
import {
  loadSavedLocation,
  searchAddresses,
  searchPlaces,
  type AddressSuggestion,
  type DeliveryLocation,
} from "@/lib/delivery";
import { formatMoney } from "@/lib/orders";
import { ORDERS_PAUSED, ORDERS_PAUSED_NOTICE, notifyBuyingLocked } from "@/lib/store";

/**
 * Checkout — places a real order (no payment yet; SafePay comes later).
 * The order goes to /api/orders, which stores it (when the Supabase
 * `orders` table exists) and emails a confirmation to the customer
 * plus a new-order alert to the store. No card details are collected.
 */
export default function CheckoutClient() {
  const { lines, subtotal, clear } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [placed, setPlaced] = useState<{
    orderNumber: string;
    emailSent: boolean;
    emailError: string | null;
  } | null>(null);

  // Address auto-suggest (whole USA, free OpenStreetMap Nominatim).
  const [addrSuggestions, setAddrSuggestions] = useState<AddressSuggestion[]>(
    [],
  );
  const [addrOpen, setAddrOpen] = useState(false);
  const addrWrapRef = useRef<HTMLDivElement>(null);
  // City auto-suggest (ZIP/city level, bundled list + free lookup).
  const [citySuggestions, setCitySuggestions] = useState<DeliveryLocation[]>(
    [],
  );
  const [cityOpen, setCityOpen] = useState(false);
  const cityWrapRef = useRef<HTMLDivElement>(null);

  // Prefill city/state/ZIP from the saved "Deliver to" location.
  useEffect(() => {
    const saved = loadSavedLocation();
    if (!saved) return;
    setZip((z) => z || saved.zip);
    if (saved.city) setCity((c) => c || saved.city || "");
    if (saved.state) setState((s) => s || saved.state || "");
  }, []);

  // Debounced street-address suggestions as the user types.
  useEffect(() => {
    const q = address.trim();
    if (q.length < 4) {
      setAddrSuggestions([]);
      return;
    }
    let cancelled = false;
    const t = setTimeout(async () => {
      const list = await searchAddresses(q);
      if (cancelled) return;
      setAddrSuggestions(list);
    }, 400);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [address]);

  // Debounced city suggestions as the user types.
  useEffect(() => {
    const q = city.trim();
    if (q.length < 2) {
      setCitySuggestions([]);
      return;
    }
    let cancelled = false;
    const t = setTimeout(async () => {
      const list = await searchPlaces(q);
      if (cancelled) return;
      setCitySuggestions(list);
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [city]);

  // Close suggestion dropdowns when clicking outside them.
  useEffect(() => {
    if (!addrOpen && !cityOpen) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (addrWrapRef.current?.contains(target)) return;
      if (cityWrapRef.current?.contains(target)) return;
      setAddrOpen(false);
      setCityOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [addrOpen, cityOpen]);

  const applyAddressSuggestion = (s: AddressSuggestion) => {
    if (s.street) setAddress(s.street);
    if (s.city) setCity(s.city);
    if (s.state) setState(s.state);
    if (s.zip) setZip(s.zip);
    setAddrOpen(false);
  };

  const applyCitySuggestion = (s: DeliveryLocation) => {
    setCity(s.city ?? "");
    if (s.state) setState(s.state);
    setZip(s.zip);
    setCityOpen(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Buying lock: never post an order while paused (e.g. Enter key submit).
    if (ORDERS_PAUSED) {
      setError("Orders are temporarily paused — coming soon");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: {
            name,
            email,
            phone,
            address,
            city,
            state,
            zip,
          },
          items: lines.map(({ product, qty }) => ({
            slug: product.slug,
            name: product.name,
            price: product.price,
            qty,
            unit: product.unit,
          })),
          subtotal,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data?.error ?? "Could not place your order. Please try again.");
        return;
      }
      clear();
      setPlaced({
        orderNumber: data.orderNumber,
        emailSent: Boolean(data.emailSent),
        emailError: data.emailError ?? null,
      });
    } catch {
      setError("Could not place your order — check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  if (lines.length === 0 && !placed) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-line bg-white p-10 text-center">
        <p className="text-lg font-bold">Nothing to check out</p>
        <p className="mt-1 text-sm text-muted">
          Your cart is empty. Add some products first.
        </p>
        <Link
          href="/shop"
          className="mt-5 inline-block rounded-full bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-dark"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="mt-8 rounded-2xl border border-leaf/30 bg-leaf-bg p-8 text-center">
        <p className="text-xl font-extrabold text-leaf">
          Order placed — thank you! 🎉
        </p>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed">
          Your order number is{" "}
          <b className="font-mono">{placed.orderNumber}</b>.{" "}
          {placed.emailSent ? (
            <>
              A confirmation email is on its way to <b>{email}</b> — please
              check your inbox (and spam folder, just in case).
            </>
          ) : (
            <>
              The confirmation email could not be sent yet — our email service
              is still being set up. We have your order and will contact you
              at <b>{email}</b>.
            </>
          )}
        </p>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted">
          No payment has been taken. We will contact you to arrange payment —
          SafePay card payments are coming soon.
        </p>
        <Link
          href="/shop"
          className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white"
        >
          Back to Shopping
        </Link>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-navy focus:ring-2 focus:ring-navy/15";
  const deliveryNote =
    subtotal >= 35 ? "FREE — your order is over $35" : "To be confirmed";

  return (
    <div className="mt-8">
      {ORDERS_PAUSED && (
        <div
          className="rounded-2xl border border-amber bg-amber-bg p-5"
          role="note"
        >
          <p className="font-extrabold text-[#5c3d00]">
            ⏸ {ORDERS_PAUSED_NOTICE}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#5c3d00]">
            Orders cannot be placed right now. You can still browse the store
            — checkout will reopen soon.
          </p>
        </div>
      )}
      {/* No-payment-yet notice */}
      <div className="rounded-2xl border border-amber bg-amber-bg p-5" role="note">
        <p className="font-extrabold text-[#5c3d00]">
          No payment taken at checkout — SafePay coming soon
        </p>
        <p className="mt-1 text-sm leading-relaxed text-[#5c3d00]">
          Place your order now and we will email you a confirmation. We will
          contact you to arrange payment — USA customers will pay by card via
          SafePay once it is live. Do not enter any card details on this page
          — none are collected.
        </p>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-2" noValidate>
          <h2 className="text-lg font-extrabold">Delivery details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="co-name" className="text-sm font-semibold">
                Full name
              </label>
              <input
                id="co-name"
                required
                placeholder="Jane Smith"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`mt-1.5 ${inputCls}`}
              />
            </div>
            <div>
              <label htmlFor="co-email" className="text-sm font-semibold">
                Email
              </label>
              <input
                id="co-email"
                type="email"
                required
                placeholder="jane@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`mt-1.5 ${inputCls}`}
              />
            </div>
            <div>
              <label htmlFor="co-phone" className="text-sm font-semibold">
                Phone (optional)
              </label>
              <input
                id="co-phone"
                type="tel"
                placeholder="(555) 123-4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`mt-1.5 ${inputCls}`}
              />
            </div>
            <div ref={addrWrapRef} className="relative">
              <label htmlFor="co-address" className="text-sm font-semibold">
                Street address
              </label>
              <input
                id="co-address"
                required
                placeholder="123 Main St"
                autoComplete="off"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  setAddrOpen(true);
                }}
                onFocus={() => setAddrOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setAddrOpen(false);
                }}
                className={`mt-1.5 ${inputCls}`}
              />
              {addrOpen && addrSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-2xl border border-line bg-white shadow-2xl">
                  {addrSuggestions.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        applyAddressSuggestion(s);
                      }}
                      className="block w-full px-4 py-2.5 text-left hover:bg-[#f4f6f8]"
                    >
                      <span className="block truncate text-[14.5px] font-semibold">
                        🏠 {s.street || s.label}
                      </span>
                      <span className="block truncate text-[12.5px] text-muted">
                        {[s.city, s.state, s.zip]
                          .filter(Boolean)
                          .join(", ")}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div ref={cityWrapRef} className="relative">
              <label htmlFor="co-city" className="text-sm font-semibold">
                City
              </label>
              <input
                id="co-city"
                required
                placeholder="Houston"
                autoComplete="off"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setCityOpen(true);
                }}
                onFocus={() => setCityOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setCityOpen(false);
                }}
                className={`mt-1.5 ${inputCls}`}
              />
              {cityOpen && citySuggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-2xl border border-line bg-white shadow-2xl">
                  {citySuggestions.map((s) => (
                    <button
                      key={s.zip}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        applyCitySuggestion(s);
                      }}
                      className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-[#f4f6f8]"
                    >
                      <span className="min-w-0 truncate text-[14.5px] font-semibold">
                        📍 {s.city}, {s.state} {s.zip}
                      </span>
                      <span className="shrink-0 text-[12.5px] text-muted">
                        ZIP {s.zip}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="co-state" className="text-sm font-semibold">
                  State
                </label>
                <input
                  id="co-state"
                  required
                  placeholder="TX"
                  maxLength={2}
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className={`mt-1.5 ${inputCls}`}
                />
              </div>
              <div>
                <label htmlFor="co-zip" className="text-sm font-semibold">
                  ZIP
                </label>
                <input
                  id="co-zip"
                  required
                  inputMode="numeric"
                  placeholder="77001"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className={`mt-1.5 ${inputCls}`}
                />
              </div>
            </div>
          </div>
          {error && (
            <p role="alert" className="text-[13.5px] font-semibold text-brand">
              {error}
            </p>
          )}
          <button
            type={ORDERS_PAUSED ? "button" : "submit"}
            disabled={!ORDERS_PAUSED && busy}
            onClick={ORDERS_PAUSED ? notifyBuyingLocked : undefined}
            aria-disabled={ORDERS_PAUSED || undefined}
            title={ORDERS_PAUSED ? "Orders are temporarily paused" : undefined}
            className={`min-h-[48px] rounded-full px-8 text-base font-bold transition ${
              ORDERS_PAUSED
                ? "cursor-not-allowed bg-[#b9c4cf] text-white"
                : "bg-amber text-[#231a00] hover:brightness-95 disabled:opacity-60"
            }`}
          >
            {ORDERS_PAUSED
              ? "Orders Paused 🔒"
              : busy
                ? "Placing your order…"
                : "Place Order (No Payment Taken)"}
          </button>
          <p className="text-xs text-muted">
            By placing an order, you agree we may contact you by email or
            phone about it. No payment is processed on this page.
          </p>
        </form>

        <aside className="h-fit rounded-2xl border border-line bg-white p-6">
          <h2 className="text-lg font-extrabold">Order summary</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {lines.map(({ product, qty }) => (
              <li key={product.slug} className="flex justify-between gap-3">
                <span className="text-muted">
                  {product.name} × {qty}
                </span>
                <span className="font-semibold">
                  {formatMoney(product.price * qty)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1 border-t border-line pt-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Subtotal</span>
              <span className="font-semibold">{formatMoney(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Delivery</span>
              <span className="font-semibold">{deliveryNote}</span>
            </div>
          </div>
          <div className="mt-3 flex justify-between border-t border-line pt-3 text-base">
            <span className="font-bold">Total</span>
            <span className="font-extrabold">{formatMoney(subtotal)}</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            Delivery is free on orders over $35. Payment will be arranged
            with you directly until SafePay goes live.
          </p>
        </aside>
      </div>
    </div>
  );
}
