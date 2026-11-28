import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Returns a configured Supabase client using the public URL and publishable
 * (or legacy anon) key, or `null` when env vars are not set.
 */
export function getSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false },
  });
}
