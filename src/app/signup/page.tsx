"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getSupabaseAuthClient } from "@/lib/supabase-browser";

/**
 * Customer signup — email + password via Supabase Auth.
 * Supabase sends the verification email (confirm link); clicking it
 * activates the account via /auth/confirm.
 *
 * If the email already has an account, Supabase either errors with
 * "User already registered" or returns the existing user with no
 * identities (and sends no email). Either way this page says so
 * plainly — "You already have an account on this email" — with links
 * to sign in or reset the password, instead of showing the raw error
 * or a "check your inbox" that will never arrive.
 */
export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setAlreadyRegistered(false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    const supabase = getSupabaseAuthClient();
    if (!supabase) {
      setError("Signups are not available right now — please try again later.");
      return;
    }
    setBusy(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/confirm`,
      },
    });
    setBusy(false);
    const identities = (data?.user as { identities?: unknown[] } | null)
      ?.identities;
    const isDuplicate =
      signUpError?.message.toLowerCase().includes("already registered") ||
      (data?.user != null &&
        Array.isArray(identities) &&
        identities.length === 0);
    if (isDuplicate) {
      setAlreadyRegistered(true);
      return;
    }
    if (signUpError) {
      setError(signUpError.message);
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
          Create your account
        </h1>
        <p className="mt-1 text-sm text-muted">
          Shop faster and track your orders. We will email you a verification
          link to activate your account.
        </p>

        {sent ? (
          <div
            className="mt-6 rounded-2xl border border-leaf/30 bg-leaf-bg p-5 text-center"
            role="status"
          >
            <p className="text-lg font-bold text-leaf">Check your inbox ✉️</p>
            <p className="mt-2 text-sm leading-relaxed text-ink">
              We sent a verification link to <b>{email}</b>. Click it to
              activate your account, then sign in. Didn&apos;t get it? Check
              your spam folder — the email comes from Supabase on our behalf.
            </p>
            <Link
              href="/login"
              className="mt-4 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white"
            >
              Go to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="su-email" className="text-sm font-semibold">
                Email
              </label>
              <input
                id="su-email"
                type="email"
                autoComplete="email"
                required
                placeholder="jane@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`mt-1.5 ${inputCls}`}
              />
            </div>
            <div>
              <label htmlFor="su-password" className="text-sm font-semibold">
                Password
              </label>
              <input
                id="su-password"
                type="password"
                autoComplete="new-password"
                required
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`mt-1.5 ${inputCls}`}
              />
            </div>
            <div>
              <label htmlFor="su-confirm" className="text-sm font-semibold">
                Confirm password
              </label>
              <input
                id="su-confirm"
                type="password"
                autoComplete="new-password"
                required
                placeholder="Repeat your password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className={`mt-1.5 ${inputCls}`}
              />
            </div>
            {alreadyRegistered ? (
              <div
                role="alert"
                className="rounded-2xl border border-amber/60 bg-amber-bg p-4 text-center"
              >
                <p className="text-[15px] font-bold">
                  You already have an account on this email
                </p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
                  No new verification email was sent. Sign in with your
                  password, or reset it if you&apos;ve forgotten it.
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-2.5">
                  <Link
                    href="/login"
                    className="rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-110"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/forgot-password"
                    className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-bold text-ink transition hover:border-navy/40"
                  >
                    Forgot password?
                  </Link>
                </div>
              </div>
            ) : (
              error && (
                <p
                  role="alert"
                  className="text-[13.5px] font-semibold text-brand"
                >
                  {error}
                </p>
              )
            )}
            <button
              type="submit"
              disabled={busy}
              className="min-h-[48px] w-full rounded-full bg-amber text-[15px] font-bold text-[#231a00] transition hover:brightness-95 disabled:opacity-60"
            >
              {busy ? "Creating your account…" : "Create Account"}
            </button>
          </form>
        )}

        <p className="mt-5 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-navy underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
