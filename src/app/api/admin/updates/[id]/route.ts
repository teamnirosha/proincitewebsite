import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
  if (id.startsWith("seed-")) {
    return NextResponse.json(
      {
        error: "This is a static demo advisory. Run supabase/migrations/0011_latest_updates_table.sql in Supabase SQL Editor to manage live database updates.",
      },
      { status: 400 },
    );
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const updates: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  };

  if (typeof body.title === "string" && body.title.trim()) updates.title = body.title.trim();
  if (typeof body.issuer === "string" && body.issuer.trim()) updates.issuer = body.issuer.trim();
  if (typeof body.summary === "string" && body.summary.trim()) updates.summary = body.summary.trim();
  if (typeof body.category === "string" && body.category.trim()) updates.category = body.category.trim();
  if (typeof body.category_label === "string" && body.category_label.trim()) updates.category_label = body.category_label.trim();
  if (typeof body.published_date === "string" && body.published_date.trim()) updates.published_date = body.published_date.trim();
  if ("effective_deadline" in body) updates.effective_deadline = body.effective_deadline;
  if ("official_source_url" in body) updates.official_source_url = body.official_source_url;
  if (Array.isArray(body.affected_entities)) updates.affected_entities = body.affected_entities;
  if (Array.isArray(body.key_changes)) updates.key_changes = body.key_changes;
  if (Array.isArray(body.action_required)) updates.action_required = body.action_required;
  if (typeof body.published === "boolean") updates.published = body.published;

  try {
    const { data, error } = await session.client
      .from("latest_updates")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidatePath("/latest-updates");
    return NextResponse.json({ update: data });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
  if (id.startsWith("seed-")) {
    return NextResponse.json(
      {
        error: "This is a static demo advisory. Run supabase/migrations/0011_latest_updates_table.sql in Supabase SQL Editor to manage live database updates.",
      },
      { status: 400 },
    );
  }

  try {
    const { error } = await session.client.from("latest_updates").delete().eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidatePath("/latest-updates");
    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Database error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
