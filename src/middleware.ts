import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Session refresh for Supabase Auth (cookie-based).
 *
 * Runs before every page request (API routes and static assets excluded):
 * reads the auth cookies, refreshes an expired access token via the
 * refresh token, and writes the fresh cookies back — so the server-side
 * /account page always sees the current session. Passes the request
 * through untouched otherwise; it never blocks or redirects.
 */
export async function middleware(request: NextRequest) {
  // Supabase not configured (e.g. local dev without env vars) — the
  // store works without auth, so just pass the request through.
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseAnonKey) {
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Refreshes the session when needed; safe to call on every request.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // /admin is the store owner only — everyone else goes to /login.
  // (The admin layout re-checks this as a second layer.)
  const adminEmail = (
    process.env.ADMIN_EMAIL ?? "Rajputfaraz086@gmail.com"
  ).toLowerCase();
  if (
    request.nextUrl.pathname.startsWith("/admin") &&
    (!user || user.email?.toLowerCase() !== adminEmail)
  ) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
