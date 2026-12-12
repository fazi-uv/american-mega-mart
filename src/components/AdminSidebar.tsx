"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOutAdmin } from "@/app/admin/actions";

/**
 * Admin sidebar — navy, store theme. Exact menu Faraz approved:
 * Main: Dashboard, Orders, Inventory, Customers, Reports & Analytics.
 * Operations: Zones, Coupons & Offers, Payment, Refunds, Reports.
 * Other: Setting, Logout. (No Help/Support, per his instruction.)
 * Desktop: fixed left column. Mobile: top bar + slide-in drawer.
 */
const SECTIONS: { title: string; items: { label: string; href: string; icon: string }[] }[] = [
  {
    title: "Main",
    items: [
      { label: "Dashboard", href: "/admin", icon: "▦" },
      { label: "Orders", href: "/admin/orders", icon: "🛒" },
      { label: "Inventory", href: "/admin/inventory", icon: "📦" },
      { label: "Customers", href: "/admin/customers", icon: "👥" },
      { label: "Reports & Analytics", href: "/admin/reports", icon: "📊" },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Zones", href: "/admin/zones", icon: "📍" },
      { label: "Coupons & Offers", href: "/admin/coupons", icon: "🎟️" },
      { label: "Payment", href: "/admin/payment", icon: "💳" },
      { label: "Refunds", href: "/admin/refunds", icon: "↩️" },
      { label: "Reports", href: "/admin/reports", icon: "📈" },
    ],
  },
];

function Nav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex-1 overflow-y-auto px-3 py-4">
      {SECTIONS.map((section) => (
        <div key={section.title} className="mb-5">
          <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-white/50">
            {section.title}
          </p>
          {section.items.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={`mb-0.5 flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14.5px] font-semibold transition ${
                  active
                    ? "bg-white/15 text-white"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span aria-hidden className="w-5 text-center">
                  {item.icon}
                </span>
                {item.label}
              </Link>
            );
          })}
        </div>
      ))}
      <div className="mb-2">
        <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-white/50">
          Other
        </p>
        <Link
          href="/admin/settings"
          onClick={onNavigate}
          aria-current={pathname === "/admin/settings" ? "page" : undefined}
          className={`mb-0.5 flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14.5px] font-semibold transition ${
            pathname === "/admin/settings"
              ? "bg-white/15 text-white"
              : "text-white/75 hover:bg-white/10 hover:text-white"
          }`}
        >
          <span aria-hidden className="w-5 text-center">
            ⚙️
          </span>
          Setting
        </Link>
        <form action={signOutAdmin}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[14.5px] font-semibold text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <span aria-hidden className="w-5 text-center">
              🚪
            </span>
            Logout
          </button>
        </form>
      </div>
    </nav>
  );
}

export default function AdminSidebar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-navy md:flex">
        <Link href="/admin" className="flex items-center gap-2 px-5 pb-2 pt-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-lg font-bold text-white">
            A
          </span>
          <span className="font-display text-[21px] font-bold uppercase leading-none text-white">
            American <span className="text-brand">Mega Mart</span>
          </span>
        </Link>
        <p className="px-5 pb-1 text-[12px] font-semibold text-white/50">
          Admin Dashboard
        </p>
        <Nav />
      </aside>

      {/* Mobile top bar + drawer */}
      <div className="sticky top-0 z-40 flex items-center justify-between gap-3 bg-navy px-4 py-3 md:hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open admin menu"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-xl font-bold text-white transition hover:bg-white/10"
        >
          ☰
        </button>
        <Link href="/admin" className="font-display text-[19px] font-bold uppercase text-white">
          American <span className="text-brand">Mega Mart</span>
        </Link>
        <span className="w-10" aria-hidden />
      </div>
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-black/50"
          />
          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col bg-navy">
            <div className="flex items-center justify-between px-5 pb-2 pt-5">
              <span className="font-display text-[19px] font-bold uppercase text-white">
                American <span className="text-brand">Mega Mart</span>
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-full text-lg font-bold text-white transition hover:bg-white/15"
              >
                ✕
              </button>
            </div>
            <Nav onNavigate={() => setDrawerOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
