"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getSupabaseAuthClient } from "@/lib/supabase-browser";

/**
 * Customer signup — email + password via Supabase Auth.
 * Supabase sends the verification email (confirm link); clicking it
 * activates the account via /auth/confirm.
 */
export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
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
    const { error: signUpError } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/confirm`,
      },
    });
    setBusy(false);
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
