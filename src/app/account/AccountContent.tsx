import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";

/** Session-dependent account body — runs per request inside Suspense. */
export default async function AccountContent({
  searchParams,
}: {
  searchParams: Promise<{ verified?: string }>;
}) {
  const { verified } = await searchParams;
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = (await supabase?.auth.getUser()) ?? { data: { user: null } };

  async function signOut() {
    "use server";
    const sb = await createServerSupabaseClient();
    await sb?.auth.signOut();
    redirect("/");
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
      <h1 className="font-display text-[28px] font-bold uppercase leading-tight">
        My Account
      </h1>

      {verified === "1" && (
        <p
          role="status"
          className="mt-4 rounded-xl border border-leaf/30 bg-leaf-bg px-4 py-3 text-sm font-semibold text-leaf"
        >
          ✅ Your email is verified — welcome to American Mega Mart!
        </p>
      )}

      {user ? (
        <div className="mt-6">
          <p className="text-sm text-muted">Signed in as</p>
          <p className="mt-1 break-all text-lg font-bold">{user.email}</p>
          <p className="mt-2 text-sm">
            Email status:{" "}
            {user.email_confirmed_at ? (
              <b className="text-leaf">Verified ✅</b>
            ) : (
              <b className="text-brand">
                Not verified yet — check your inbox for the link.
              </b>
            )}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Your orders are confirmed by email. Payment is arranged with you
            directly for now — SafePay card payments are coming soon.
          </p>
          <form action={signOut} className="mt-6">
            <button
              type="submit"
              className="min-h-[48px] w-full rounded-full bg-navy text-[15px] font-bold text-white transition hover:brightness-110"
            >
              Sign Out
            </button>
          </form>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          <p className="text-sm leading-relaxed text-muted">
            You are not signed in. Sign in to see your account, or create one
            — it takes a minute and we will email you a verification link.
          </p>
          <Link
            href="/login"
            className="block min-h-[48px] rounded-full bg-amber py-3 text-center text-[15px] font-bold text-[#231a00]"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="block min-h-[48px] rounded-full border border-line py-3 text-center text-[15px] font-bold text-ink"
          >
            Create Account
          </Link>
        </div>
      )}
    </div>
  );
}
