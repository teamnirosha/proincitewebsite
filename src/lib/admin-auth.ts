import { cookies } from "next/headers";
import { getSupabaseAuthedClient, getSupabaseClient } from "./supabase";

export const ADMIN_COOKIE_NAME = "proincite_admin_token";

/**
 * Accounts allowed into /admin. Supabase Auth proves who someone is; this list
 * decides whether they are an admin, so a self-registered Supabase user cannot
 * reach the dashboard. Override with ADMIN_EMAILS (comma-separated) if needed.
 * Mirrors public.is_admin() in supabase/migrations/0005_admin_policies.sql.
 */
export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "admin@proincite.com")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string | null | undefined): boolean {
  return !!email && adminEmails().includes(email.trim().toLowerCase());
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;

  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user || !isAdminEmail(data.user.email)) return null;

  const client = getSupabaseAuthedClient(token);
  if (!client) return null;

  return { user: data.user, client, token };
}
