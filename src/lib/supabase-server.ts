import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { isSupabaseConfigured } from "./supabase";

/**
 * Server-side Supabase client with cookie-based auth sessions.
 * Used by /auth/confirm and /account. Returns null when Supabase
 * env vars are not set (the store still works without auth).
 */
export async function createServerSupabaseClient() {
  if (!isSupabaseConfigured()) return null;
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL as string,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a Server Component — cookies can only be set
            // in a Route Handler / Server Action; the middleware-less
            // flow still works because /auth/confirm is a route handler.
          }
        },
      },
    },
  );
}
