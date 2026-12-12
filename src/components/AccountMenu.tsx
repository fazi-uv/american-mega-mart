"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getSupabaseAuthClient } from "@/lib/supabase-browser";
import { formatOrderStatus } from "@/lib/orders";
import type { MyOrder } from "@/app/api/my-orders/route";

/**
 * Account dropdown in the header.
 *
 * Signed out: Sign in / Create account, with a note that orders need a
 * sign-in. Signed in: "My Orders (N)" with the customer's own real
 * orders (number, date, status, total) or a "No orders yet" empty state
 * — never a fake count or demo orders — plus Profile, Addresses, Logout.
 * Orders load only when the menu opens.
 */
export default function AccountMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [sessionKnown, setSessionKnown] = useState(false);
  const [orders, setOrders] = useState<MyOrder[] | null>(null);
  const [ordersError, setOrdersError] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  /**
   * Session from the stored cookie (getSession reads locally, no network)
   * — the menu only needs to know WHO is signed in; the orders API does
   * the authoritative server-side check.
   */
  const refreshSession = async () => {
    const client = getSupabaseAuthClient();
    if (!client) {
      setSessionKnown(true);
      return;
    }
    const {
      data: { session },
    } = await client.auth.getSession();
    setEmail(session?.user?.email ?? null);
    setSessionKnown(true);
    return session?.user?.email ?? null;
  };

  useEffect(() => {
    refreshSession();
    const client = getSupabaseAuthClient();
    if (!client) return;
    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
      setSessionKnown(true);
    });
    return () => subscription.unsubscribe();
  }, []);

  // Close the menu when navigating away.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on outside click / Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open ]);

  const toggle = async () => {
    if (!open) {
      // Fresh read (not the possibly stale state) so orders load even if
      // the menu is opened before the mount check finished.
      const currentEmail = (await refreshSession()) ?? email;
      if (currentEmail) {
        setOrders(null);
        setOrdersError(false);
        try {
          const res = await fetch("/api/my-orders");
          if (!res.ok) throw new Error("orders fetch failed");
          const data = await res.json();
          setOrders(Array.isArray(data.orders) ? data.orders : []);
        } catch {
          setOrdersError(true);
        }
      }
    }
    setOpen((o) => !o);
  };

  const handleLogout = async () => {
    const client = getSupabaseAuthClient();
    // Global sign-out revokes the token server-side. If that call fails
    // (e.g. no network), fall back to a local sign-out so the session is
    // still cleared on this device — signOut returns { error } instead of
    // throwing, so check it explicitly.
    const { error } = (await client?.auth.signOut()) ?? {};
    if (error) await client?.auth.signOut({ scope: "local" });
    setEmail(null);
    setOrders(null);
    setOpen(false);
    router.refresh();
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="menu"
        aria-expanded={open}
        title="My Account"
        className="flex min-h-[40px] min-w-[40px] items-center justify-center gap-[7px] rounded-[10px] border border-white/35 px-[10px] py-2 text-sm font-semibold text-white hover:bg-white/10 md:min-h-[44px] md:px-[14px]"
      >
        👤 <span className="hidden md:inline">Account</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+8px)] z-[60] w-[320px] max-w-[calc(100vw-32px)] overflow-hidden rounded-2xl border border-line bg-white text-ink shadow-2xl"
        >
          {!sessionKnown ? (
            <p className="px-4 py-4 text-[14px] text-muted">Loading…</p>
          ) : !email ? (
            <div className="px-4 py-4">
              <p className="text-[15px] font-bold">My Account</p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
                Sign in to see your orders, addresses, and account settings.
              </p>
              <div className="mt-3 flex gap-2">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full bg-navy px-4 py-2.5 text-center text-[14px] font-bold text-white"
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full border border-line px-4 py-2.5 text-center text-[14px] font-bold"
                >
                  Create account
                </Link>
              </div>
            </div>
          ) : (
            <div className="max-h-[70vh] overflow-y-auto">
              <div className="border-b border-line px-4 py-3">
                <p className="truncate text-[14.5px] font-bold">{email}</p>
                <p className="text-[12.5px] text-muted">Signed in</p>
              </div>

              <div className="px-4 py-3">
                <Link
                  href="/account/orders"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between text-[13px] font-bold uppercase tracking-wide text-muted hover:text-navy"
                >
                  <span>
                    My Orders{orders ? ` (${orders.length})` : ""}
                  </span>
                  <span className="text-navy">View all →</span>
                </Link>
                {orders === null && !ordersError && (
                  <p className="mt-2 text-[14px] text-muted">
                    Loading orders…
                  </p>
                )}
                {ordersError && (
                  <p className="mt-2 text-[14px] text-muted">
                    Couldn&apos;t load your orders right now — please try
                    again.
                  </p>
                )}
                {orders !== null && orders.length === 0 && (
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">
                    No orders yet — checkout is temporarily paused, so no
                    order has been placed.
                  </p>
                )}
                {orders !== null && orders.length > 0 && (
                  <ul className="mt-2 space-y-2">
                    {orders.map((o) => (
                      <li
                        key={o.order_number}
                        className="rounded-xl border border-line bg-[#f4f6f8] px-3 py-2.5"
                      >
                        <p className="flex items-center justify-between gap-2 text-[13.5px] font-bold">
                          <span>{o.order_number}</span>
                          <span>${o.total.toFixed(2)}</span>
                        </p>
                        <p className="mt-0.5 text-[12.5px] text-muted">
                          {new Date(o.created_at).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                          {" · "}
                          {o.items_count} item{o.items_count === 1 ? "" : "s"}
                          {" · "}
                          {formatOrderStatus(o.status)}
                          {o.email_sent
                            ? " · Confirmation email sent"
                            : " · Confirmation email pending"}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <nav
                aria-label="Account links"
                className="border-t border-line py-1.5"
              >
                <Link
                  href="/account"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 text-[14.5px] font-semibold hover:bg-[#f4f6f8]"
                >
                  👤 Account Settings / Profile
                </Link>
                <Link
                  href="/account/addresses"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 text-[14.5px] font-semibold hover:bg-[#f4f6f8]"
                >
                  📍 Addresses
                </Link>
                <Link
                  href="/account/payment-methods"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 text-[14.5px] font-semibold hover:bg-[#f4f6f8]"
                >
                  💳 Payment Methods
                </Link>
                <Link
                  href="/help"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 text-[14.5px] font-semibold hover:bg-[#f4f6f8]"
                >
                  ❓ Help
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="block w-full px-4 py-2.5 text-left text-[14.5px] font-semibold text-brand hover:bg-[#f4f6f8]"
                >
                  🚪 Logout
                </button>
              </nav>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
