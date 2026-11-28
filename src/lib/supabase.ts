import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return { url, key };
}

/**
 * Returns a configured Supabase client using the public URL and publishable
 * (or legacy anon) key, or `null` when env vars are not set.
 */
export function getSupabaseClient(): SupabaseClient | null {
  const cfg = getSupabaseConfig();
  if (!cfg) return null;
  return createClient(cfg.url, cfg.key, {
    auth: { persistSession: false },
  });
}

/**
 * Returns a per-request Supabase client authenticated with an admin user's
 * JWT access token so RLS policies enforce admin identity on the backend.
 */
export function getSupabaseAuthedClient(accessToken: string): SupabaseClient | null {
  const cfg = getSupabaseConfig();
  if (!cfg || !accessToken) return null;
  return createClient(cfg.url, cfg.key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  });
}
