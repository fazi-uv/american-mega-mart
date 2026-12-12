import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { isSupabaseConfigured } from "./supabase";

/**
 * Browser-side Supabase Auth client (cookie-based sessions).
 *
 * Use this for sign-up / sign-in / email verification — NOT the plain
 * supabase-js client in ./supabase (localStorage sessions), which the
 * server-side /account page cannot see. Cookies written here are read
 * by createServerSupabaseClient() and refreshed by middleware.
 */
let browserClient: SupabaseClient | null = null;

export function getSupabaseAuthClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!browserClient) {
    browserClient = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL as string,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string,
    );
  }
  return browserClient;
}
