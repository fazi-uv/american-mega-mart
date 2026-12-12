"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getSupabaseAuthClient } from "@/lib/supabase-browser";

/**
 * GET /auth/verify — client-side email-verification landing page.
 *
 * Supabase's email links can arrive in three shapes; this page handles
 * all of them (the server route at /auth/confirm only sees query params,
 * never the #hash — which is why hash-only links used to die on /login):
 *  - #access_token=...&refresh_token=... (implicit/hash flow)
 *  - ?code=... (PKCE flow)
 *  - ?token_hash=...&type=... (older email-link flow)
 * Success shows a confirmation popup (big green tick + "Your account
 * has been successfully created") and auto-redirects to the homepage
 * after 3 seconds — no click needed. Failure shows an error here with
 * links to sign in or sign up again (no silent redirect to /login).
 */
export default function VerifyPage() {
  const router = useRouter();
  const [status, setStatus] = useState<"working" | "verified" | "failed">(
    "working",
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = async () => {
      const supabase = getSupabaseAuthClient();
      if (!supabase) {
        setMessage("Sign-in is not available right now — please try again later.");
        setStatus("failed");
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const hash = new URLSearchParams(
        window.location.hash.replace(/^#/, ""),
      );
      const code = params.get("code");
      const tokenHash = params.get("token_hash");
      const type = params.get("type") ?? "email";
      const accessToken = hash.get("access_token");
      const refreshToken = hash.get("refresh_token");

      try {
        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) throw error;
        } else if (tokenHash) {
          const { error } = await supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type: type as "email",
          });
          if (error) throw error;
        } else if (accessToken && refreshToken) {
          const { error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });
          if (error) throw error;
        } else {
          throw new Error("This verification link has nothing to confirm.");
        }
        // Verified — show the confirmation popup, then take the customer
        // straight to the homepage (no click needed).
        setStatus("verified");
        timer = setTimeout(() => {
          router.replace("/");
          router.refresh();
        }, 3000);
      } catch (err) {
        setMessage(
          err instanceof Error
            ? err.message
            : "This verification link didn't work.",
        );
        setStatus("failed");
      }
    };
    run();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [router]);

  if (status === "verified") {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Account created"
        className="fixed inset-0 z-50 flex items-center justify-center bg-navy/70 px-4"
      >
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl">
          <span
            aria-hidden="true"
            className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#177245]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-9 w-9 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <p className="mt-5 font-display text-[24px] font-bold leading-snug text-ink">
            Your account has been successfully created
          </p>
          <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
            Welcome to American Mega Mart. Taking you to the homepage…
          </p>
          <Link
            href="/"
            className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
          >
            Continue to homepage →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <div className="mx-auto max-w-md rounded-2xl border border-line bg-white p-6 text-center shadow-sm sm:p-8">
        {status === "working" ? (
          <>
            <p className="text-lg font-bold">Verifying your email…</p>
            <p className="mt-2 text-sm text-muted">
              Please wait a moment while we activate your account.
            </p>
          </>
        ) : (
          <>
            <p className="text-lg font-bold text-brand">
              Verification didn&apos;t work
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink">{message}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              The link may have expired or already been used. Try signing in
              — your email may already be verified — or create a new account.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                href="/login"
                className="rounded-full bg-navy px-6 py-3 text-sm font-bold text-white"
              >
                Go to Sign In
              </Link>
              <Link
                href="/signup"
                className="rounded-full border border-line px-6 py-3 text-sm font-bold text-ink"
              >
                Create a New Account
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
