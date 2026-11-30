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

/**
 * Server-only client for public form intake. Uses SUPABASE_SERVICE_ROLE_KEY
 * when it is configured (never NEXT_PUBLIC_, so it is never sent to browsers),
 * which lets the public insert grant on `enquiries` be revoked entirely.
 * Without it, falls back to the publishable key, limited by the column grants
 * and RLS insert policy in supabase/migrations/0008_enquiry_intake.sql.
 * Import only from route handlers or other server code.
 */
export function getSupabaseIntakeClient(): { client: SupabaseClient; privileged: boolean } | null {
  const cfg = getSupabaseConfig();
  if (!cfg) return null;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (serviceKey) {
    return {
      client: createClient(cfg.url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } }),
      privileged: true,
    };
  }
  return { client: createClient(cfg.url, cfg.key, { auth: { persistSession: false } }), privileged: false };
}
