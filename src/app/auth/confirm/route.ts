import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";

/**
 * GET /auth/confirm — Supabase email verification landing page.
 *
 * Supabase sends the confirm link here with either:
 *  - ?code=... (PKCE flow, current default), or
 *  - ?token_hash=...&type=email (older email-link flow).
 * Either way we exchange it for a session and send the customer to
 * /account?verified=1. Failures go to /login with an error note.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") ?? "email";
  const next = "/account?verified=1";

  // No verification payload at all — stray visit, just send them to sign in.
  if (!code && !tokenHash) {
    return NextResponse.redirect(new URL("/login", url.origin));
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.redirect(new URL("/login?error=config", url.origin));
  }

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      return NextResponse.redirect(
        new URL("/login?error=confirm-failed", url.origin),
      );
    }
    return NextResponse.redirect(new URL(next, url.origin));
  }

  if (tokenHash) {
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: type as "email",
    });
    if (error) {
      return NextResponse.redirect(
        new URL("/login?error=confirm-failed", url.origin),
      );
    }
    return NextResponse.redirect(new URL(next, url.origin));
  }

  return NextResponse.redirect(new URL("/login", url.origin));
}
