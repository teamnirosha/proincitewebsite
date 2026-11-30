import type { SupabaseClient } from "@supabase/supabase-js";
import type { EnquiryRecord } from "@/components/admin/types";

const BASE_COLUMNS = "id, name, email, organization, role, country, interests, timeline, message, consent, status, created_at";
const FULL_COLUMNS = `${BASE_COLUMNS}, source_page`;

/**
 * All enquiries for the admin workspace, read with the admin's authenticated
 * client so RLS (public.is_admin()) decides access. Falls back to the original
 * columns until migration 0008 adds source_page.
 */
export async function selectAdminEnquiries(client: SupabaseClient): Promise<{ enquiries: EnquiryRecord[]; error: boolean }> {
  const run = (columns: string) => client.from("enquiries").select(columns).order("created_at", { ascending: false });
  let { data, error } = await run(FULL_COLUMNS);
  if (error && (error.code === "42703" || error.code === "PGRST204") && /source_page/.test(error.message ?? "")) {
    ({ data, error } = await run(BASE_COLUMNS));
  }
  const rows = (data ?? []) as unknown as (Omit<EnquiryRecord, "source_page"> & { source_page?: string | null })[];
  return { enquiries: rows.map((r) => ({ ...r, source_page: r.source_page ?? null })), error: Boolean(error) };
}
