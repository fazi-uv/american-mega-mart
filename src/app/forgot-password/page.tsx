"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getSupabaseAuthClient } from "@/lib/supabase-browser";

/**
 * Forgot password — the customer enters their email and Supabase sends
 * a reset link (via the store's Resend SMTP, from
 * noreply@americanmegamart.com). The link points at /auth/reset-password,
 * which must be in the Supabase dashboard's Redirect URLs allow-list.
 *
 * Supabase never says whether the email has an account (to stop
 * attackers probing for accounts), so this page always shows the same
 * "check your inbox" message after submitting.
 */
export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const supabase = getSupabaseAuthClient();
    if (!supabase) {
      setError("Password reset is not available right now — please try again later.");
      return;
    }
    setBusy(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email.trim().toLowerCase(),
      { redirectTo: `${window.location.origin}/auth/reset-password` },
    );
    setBusy(false);
    if (resetError) {
      setError(resetError.message);
      return;
    }
    setSent(true);
  };

  const inputCls =
    "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none focus:border-navy focus:ring-2 focus:ring-navy/15";

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <div className="mx-auto max-w-md rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
        <h1 className="font-display text-[28px] font-bold uppercase leading-tight">
          Forgot password
        </h1>
        {sent ? (
          <>
            <p className="mt-3 text-[15px] font-bold text-[#177245]">
              Reset link sent — check your inbox.
            </p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
              We&apos;ve emailed a password reset link to{" "}
              <b className="text-ink">{email.trim().toLowerCase()}</b>. Click
              the link in the email to choose a new password. If you
              don&apos;t see it, check your spam folder.
            </p>
            <Link
              href="/login"
              className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
            >
              Back to Sign In
            </Link>
          </>
        ) : (
          <>
            <p className="mt-1 text-sm text-muted">
              Enter the email you signed up with and we&apos;ll send you a
              link to reset your password.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="fp-email" className="text-sm font-semibold">
                  Email
                </label>
                <input
                  id="fp-email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="jane@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`mt-1.5 ${inputCls}`}
                />
              </div>
              {error && (
                <p role="alert" className="text-[13.5px] font-semibold text-brand">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={busy}
                className="min-h-[48px] w-full rounded-full bg-amber text-[15px] font-bold text-[#231a00] transition hover:brightness-95 disabled:opacity-60"
              >
                {busy ? "Sending…" : "Send Reset Link"}
              </button>
            </form>
            <p className="mt-5 text-center text-sm text-muted">
              Remembered it?{" "}
              <Link href="/login" className="font-bold text-navy underline">
                Sign in
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
