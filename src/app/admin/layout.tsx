import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { Suspense } from "react";
import AdminSearch from "@/components/AdminSearch";
import AdminSidebar from "@/components/AdminSidebar";
import { ADMIN_EMAIL } from "@/lib/admin";
import { getProducts } from "@/lib/supabase";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * /admin layout — admin only.
 *
 * Only the store owner (ADMIN_EMAIL) gets in. Anyone else — not signed
 * in, or signed in with a different email — is sent to /login.
 * The dashboard is never indexed by search engines.
 *
 * The session check reads cookies, which is runtime data: it lives inside
 * <Suspense> (AdminGate) with a static shell, so the route streams
 * instead of failing the build's prerender.
 */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f4f6f8] px-4">
          <p className="text-[15px] font-semibold text-muted">
            Loading admin dashboard…
          </p>
        </div>
      }
    >
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}

async function AdminGate({ children }: { children: ReactNode }) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = (await supabase?.auth.getUser()) ?? { data: { user: null } };

  if (!user || user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
    redirect("/login");
  }

  const products = await getProducts();
  const initials = (user.email ?? "A").slice(0, 1).toUpperCase();

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f6f8] text-ink md:flex-row">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center gap-3 border-b border-line bg-white px-4 py-3 sm:px-6">
          <AdminSearch
            products={products.map((p) => ({
              slug: p.slug,
              name: p.name,
              category: p.category,
              price: p.price,
            }))}
          />
          <div className="ml-auto flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-[15px] font-bold text-white">
              {initials}
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[14px] font-bold">
                Admin User
              </span>
              <span className="block max-w-[180px] truncate text-[12px] text-muted sm:max-w-none">
                {user.email}
              </span>
            </span>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6">
          {children}
        </main>
      </div>
    </div>
  );
}
