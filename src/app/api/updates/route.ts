import { NextResponse } from "next/server";
import { LATEST_UPDATES, type LatestUpdate } from "@/content/updates";
import { getSupabaseClient, getSupabaseIntakeClient } from "@/lib/supabase";

/**
 * GET /api/updates
 * Returns latest compliance advisories.
 * Checks Supabase `latest_updates` first; falls back seamlessly to static content.
 */
export async function GET() {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("latest_updates")
        .select("*")
        .eq("published", true)
        .order("published_date", { ascending: false });

      if (!error && data && data.length > 0) {
        const formatted: LatestUpdate[] = data.map((d) => ({
          slug: d.slug,
          title: d.title,
          issuer: d.issuer,
          category: d.category,
          categoryLabel: d.category_label || d.category,
          publishedDate: d.published_date,
          effectiveDeadline: d.effective_deadline,
          affectedEntities: Array.isArray(d.affected_entities) ? d.affected_entities : [],
          summary: d.summary,
          keyChanges: Array.isArray(d.key_changes) ? d.key_changes : [],
          actionRequired: Array.isArray(d.action_required) ? d.action_required : [],
          officialSourceUrl: d.official_source_url,
        }));
        return NextResponse.json({ updates: formatted, source: "supabase" });
      }
    } catch {
      // Fallback below
    }
  }

  return NextResponse.json({ updates: LATEST_UPDATES, source: "static" });
}

/**
 * POST /api/updates
 * Webhook endpoint designed for n8n to push new drafts extracted from forwarded emails.
 *
 * Headers accepted for authorization:
 * - `x-updates-key: <SECRET>` (configured in UPDATES_API_KEY or CRON_SECRET)
 * - `authorization: Bearer <SECRET>`
 */
export async function POST(req: Request) {
  const intake = getSupabaseIntakeClient();
  if (!intake) {
    return NextResponse.json({ error: "Database client unavailable" }, { status: 503 });
  }

  // Authorization check
  const authHeader = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  const keyHeader = req.headers.get("x-updates-key") ?? "";
  const incomingKey = keyHeader || authHeader;

  const validKey =
    process.env.UPDATES_API_KEY ||
    process.env.CRON_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (validKey && incomingKey !== validKey) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();

    if (!body.title || !body.summary || !body.issuer) {
      return NextResponse.json(
        { error: "Missing required fields: title, summary, issuer" },
        { status: 400 },
      );
    }

    const slug =
      body.slug ||
      body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const newRow = {
      slug,
      title: body.title,
      issuer: body.issuer,
      category: body.category || "iso",
      category_label: body.category_label || body.categoryLabel || "Standards Update",
      published_date: body.published_date || body.publishedDate || new Date().toISOString().split("T")[0],
      effective_deadline: body.effective_deadline || body.effectiveDeadline || null,
      affected_entities: body.affected_entities || body.affectedEntities || [],
      summary: body.summary,
      key_changes: body.key_changes || body.keyChanges || [],
      action_required: body.action_required || body.actionRequired || [],
      official_source_url: body.official_source_url || body.officialSourceUrl || null,
      published: typeof body.published === "boolean" ? body.published : false, // Defaults to draft
    };

    const { data, error } = await intake.client
      .from("latest_updates")
      .upsert(newRow, { onConflict: "slug" })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, update: data, status: newRow.published ? "published" : "draft" }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
