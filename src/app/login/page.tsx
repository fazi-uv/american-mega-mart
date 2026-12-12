"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { getSupabaseAuthClient } from "@/lib/supabase-browser";

/** Customer sign-in — email + password via Supabase Auth. */
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const supabase = getSupabaseAuthClient();
    if (!supabase) {
      setError("Sign-in is not available right now — please try again later.");
      return;
    }
    setBusy(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    setBusy(false);
    if (signInError) {
      setError(
        signInError.message.includes("Email not confirmed")
          ? "Your email is not verified yet — click the link we sent you first."
          : signInError.message,
      );
      return;
    }
    router.push("/account");
    router.refresh();
  };

  const inputCls =
    "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none focus:border-navy focus:ring-2 focus:ring-navy/15";

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <div className="mx-auto max-w-md rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
        <h1 className="font-display text-[28px] font-bold uppercase leading-tight">
          Sign in
        </h1>
        <p className="mt-1 text-sm text-muted">
          Welcome back to American Mega Mart.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="li-email" className="text-sm font-semibold">
              Email
            </label>
            <input
              id="li-email"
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
            <label htmlFor="li-password" className="text-sm font-semibold">
              Password
            </label>
            <input
              id="li-password"
              type="password"
              autoComplete="current-password"
              required
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`mt-1.5 ${inputCls}`}
            />
            <p className="mt-2 text-right text-sm">
              <Link
                href="/forgot-password"
                className="font-semibold text-navy underline"
              >
                Forgot password?
              </Link>
            </p>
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
            {busy ? "Signing you in…" : "Sign In"}
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-muted">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-bold text-navy underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
