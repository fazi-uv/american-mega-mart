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
 * Success goes to /account?verified=1; failure shows an error here with
 * links to sign in or sign up again (no silent redirect to /login).
 */
export default function VerifyPage() {
  const router = useRouter();
  const [status, setStatus] = useState<"working" | "failed">("working");
  const [message, setMessage] = useState("");

  useEffect(() => {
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
        router.push("/account?verified=1");
        router.refresh();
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
  }, [router]);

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
