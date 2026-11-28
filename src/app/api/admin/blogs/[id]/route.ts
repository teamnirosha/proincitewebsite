import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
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
  if (typeof body.dek === "string" && body.dek.trim()) updates.dek = body.dek.trim();
  if (typeof body.category === "string" && body.category.trim()) updates.category = body.category.trim();
  if (typeof body.body_md === "string" && body.body_md.trim()) updates.body_md = body.body_md.trim();
  if (typeof body.reading_minutes === "number" && Number.isFinite(body.reading_minutes) && body.reading_minutes > 0) {
    updates.reading_minutes = Math.round(body.reading_minutes);
  }
  if (typeof body.slug === "string" && body.slug.trim()) {
    const slug = body.slug.trim().toLowerCase();
    if (!SLUG_RE.test(slug)) {
      return NextResponse.json({ error: "Invalid slug format." }, { status: 400 });
    }
    updates.slug = slug;
  }
  if (body.status === "published" || body.status === "draft") {
    updates.status = body.status;
    if (body.status === "draft") {
      updates.published_at = null;
    } else {
      // Keep the original publish date when editing a post that is already live.
      const { data: current } = await session.client.from("blogs").select("status, published_at").eq("id", id).maybeSingle();
      if (!(current?.status === "published" && current.published_at)) updates.published_at = new Date().toISOString();
    }
  }

  const { data, error } = await session.client
    .from("blogs")
    .update(updates)
    .eq("id", id)
    .select("id, slug, title, dek, category, body_md, reading_minutes, status, published_at, created_at, updated_at")
    .single();

  if (error) {
    const duplicate = error.code === "23505";
    return NextResponse.json(
      { error: duplicate ? "That URL slug is already used by another post." : error.message || "Failed to update blog post." },
      { status: duplicate ? 409 : 500 },
    );
  }

  revalidatePath("/insights");
  revalidatePath("/");
  if (data?.slug) revalidatePath(`/insights/${data.slug}`);
  return NextResponse.json({ blog: data }, { status: 200 });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
  const { data, error } = await session.client.from("blogs").delete().eq("id", id).select("slug").maybeSingle();

  if (error) {
    return NextResponse.json({ error: "Failed to delete blog post." }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ error: "Blog post not found or not deletable." }, { status: 404 });
  }

  revalidatePath("/insights");
  revalidatePath("/");
  if (data?.slug) revalidatePath(`/insights/${data.slug}`);
  return NextResponse.json({ ok: true }, { status: 200 });
}
