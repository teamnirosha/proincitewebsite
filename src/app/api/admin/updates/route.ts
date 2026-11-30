import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { LATEST_UPDATES } from "@/content/updates";
import { getAdminSession } from "@/lib/admin-auth";
import type { UpdateRecord } from "@/components/admin/types";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const { data, error } = await session.client
      .from("latest_updates")
      .select("*")
      .order("published_date", { ascending: false });

    if (!error && data && data.length > 0) {
      return NextResponse.json({ updates: data });
    }
  } catch {
    // Fall back to seed items if table is not yet migrated in Supabase
  }

  // Fallback: seed items mapped to UpdateRecord shape
  const fallbackUpdates: UpdateRecord[] = LATEST_UPDATES.map((u, i) => ({
    id: `seed-${i + 1}`,
    slug: u.slug,
    title: u.title,
    issuer: u.issuer,
    category: u.category,
    category_label: u.categoryLabel,
    published_date: u.publishedDate,
    effective_deadline: u.effectiveDeadline ?? null,
    affected_entities: u.affectedEntities,
    summary: u.summary,
    key_changes: u.keyChanges,
    action_required: u.actionRequired,
    official_source_url: u.officialSourceUrl ?? null,
    published: true,
    created_at: new Date(u.publishedDate).toISOString(),
    updated_at: new Date(u.publishedDate).toISOString(),
  }));

  return NextResponse.json({ updates: fallbackUpdates });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const issuer = typeof body.issuer === "string" ? body.issuer.trim() : "";
  const summary = typeof body.summary === "string" ? body.summary.trim() : "";

  if (!title || !issuer || !summary) {
    return NextResponse.json({ error: "Title, issuer, and summary are required." }, { status: 400 });
  }

  const slug =
    typeof body.slug === "string" && body.slug.trim()
      ? body.slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
      : title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const newRecord = {
    slug,
    title,
    issuer,
    category: typeof body.category === "string" ? body.category : "iso",
    category_label: typeof body.category_label === "string" ? body.category_label : "Standards Update",
    published_date: typeof body.published_date === "string" ? body.published_date : new Date().toISOString().split("T")[0],
    effective_deadline: typeof body.effective_deadline === "string" ? body.effective_deadline : null,
    affected_entities: Array.isArray(body.affected_entities) ? body.affected_entities : [],
    summary,
    key_changes: Array.isArray(body.key_changes) ? body.key_changes : [],
    action_required: Array.isArray(body.action_required) ? body.action_required : [],
    official_source_url: typeof body.official_source_url === "string" ? body.official_source_url : null,
    published: typeof body.published === "boolean" ? body.published : false, // Default: Draft
  };

  try {
    const { data, error } = await session.client
      .from("latest_updates")
      .insert(newRecord)
      .select()
      .single();

    if (error) {
      const missingTable = /relation.*latest_updates.*does not exist/i.test(error.message);
      return NextResponse.json(
        {
          error: missingTable
            ? "Table 'latest_updates' does not exist yet. Run supabase/migrations/0011_latest_updates_table.sql in Supabase SQL Editor."
            : error.message,
        },
        { status: missingTable ? 400 : 500 },
      );
    }

    revalidatePath("/latest-updates");
    return NextResponse.json({ update: data }, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
