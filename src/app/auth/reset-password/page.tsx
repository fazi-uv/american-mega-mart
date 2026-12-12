"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { getSupabaseAuthClient } from "@/lib/supabase-browser";

/**
 * GET /auth/reset-password — the landing page for Supabase password
 * reset links. Like /auth/verify, the recovery link arrives as a
 * #access_token hash (the server never sees a hash), so this page
 * handles it client-side in the same three shapes:
 *  - #access_token=...&refresh_token=...&type=recovery (hash flow)
 *  - ?code=... (PKCE flow)
 *  - ?token_hash=...&type=recovery (older email-link flow)
 * Once the recovery session is live, the customer sets a new password
 * (min 8 characters, same as signup). After saving, they are signed
 * out and taken to /login to sign in with the new password.
 */
export default function ResetPasswordPage() {
  const router = useRouter();
  const [status, setStatus] = useState<"working" | "ready" | "done" | "failed">(
    "working",
  );
  const [message, setMessage] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = async () => {
      const supabase = getSupabaseAuthClient();
      if (!supabase) {
        setMessage("Password reset is not available right now — please try again later.");
        setStatus("failed");
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const hash = new URLSearchParams(
        window.location.hash.replace(/^#/, ""),
      );
      const code = params.get("code");
      const tokenHash = params.get("token_hash");
      const type = params.get("type") ?? "recovery";
      const accessToken = hash.get("access_token");
      const refreshToken = hash.get("refresh_token");

      try {
        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) throw error;
        } else if (tokenHash) {
          const { error } = await supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type: type as "recovery",
          });
          if (error) throw error;
        } else if (accessToken && refreshToken) {
          const { error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });
          if (error) throw error;
        } else {
          throw new Error("This reset link has nothing to confirm.");
        }
        setStatus("ready");
      } catch (err) {
        setMessage(
          err instanceof Error
            ? err.message
            : "This reset link didn't work.",
        );
        setStatus("failed");
      }
    };
    run();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage("");
    if (password.length < 8) {
      setMessage("Your new password must be at least 8 characters long.");
      return;
    }
    if (password !== confirm) {
      setMessage("The two passwords don't match.");
      return;
    }
    const supabase = getSupabaseAuthClient();
    if (!supabase) {
      setMessage("Password reset is not available right now — please try again later.");
      return;
    }
    setBusy(true);
    const { error: updateError } = await supabase.auth.updateUser({
      password,
    });
    setBusy(false);
    if (updateError) {
      setMessage(updateError.message);
      return;
    }
    // Sign out the recovery session so /login shows the sign-in form,
    // then take the customer there to sign in with the new password.
    await supabase.auth.signOut();
    setStatus("done");
    setTimeout(() => {
      router.replace("/login");
      router.refresh();
    }, 3000);
  };

  const inputCls =
    "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none focus:border-navy focus:ring-2 focus:ring-navy/15";

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <div className="mx-auto max-w-md rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
        <h1 className="font-display text-[28px] font-bold uppercase leading-tight">
          Reset password
        </h1>
        {status === "working" && (
          <>
            <p className="mt-3 text-[15px] font-bold">
              Checking your reset link…
            </p>
            <p className="mt-2 text-sm text-muted">
              Please wait a moment while we confirm it.
            </p>
          </>
        )}
        {status === "failed" && (
          <>
            <p className="mt-3 text-[15px] font-bold text-brand">
              This reset link didn&apos;t work
            </p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink">
              {message}
            </p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
              The link may have expired or already been used. Request a new
              one — reset links can only be used once.
            </p>
            <Link
              href="/forgot-password"
              className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
            >
              Request a New Reset Link
            </Link>
          </>
        )}
        {status === "ready" && (
          <>
            <p className="mt-1 text-sm text-muted">
              Choose a new password for your account.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="rp-password" className="text-sm font-semibold">
                  New password
                </label>
                <input
                  id="rp-password"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`mt-1.5 ${inputCls}`}
                />
              </div>
              <div>
                <label htmlFor="rp-confirm" className="text-sm font-semibold">
                  Confirm new password
                </label>
                <input
                  id="rp-confirm"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  placeholder="Repeat your new password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className={`mt-1.5 ${inputCls}`}
                />
              </div>
              {message && (
                <p role="alert" className="text-[13.5px] font-semibold text-brand">
                  {message}
                </p>
              )}
              <button
                type="submit"
                disabled={busy}
                className="min-h-[48px] w-full rounded-full bg-amber text-[15px] font-bold text-[#231a00] transition hover:brightness-95 disabled:opacity-60"
              >
                {busy ? "Updating…" : "Update Password"}
              </button>
            </form>
          </>
        )}
        {status === "done" && (
          <>
            <p className="mt-3 text-[15px] font-bold text-[#177245]">
              Password updated — you can now sign in with your new password.
            </p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
              Taking you to the sign-in page…
            </p>
            <Link
              href="/login"
              className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
            >
              Go to Sign In
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
