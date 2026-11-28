import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { data, error } = await session.client
    .from("blogs")
    .select("id, slug, title, dek, category, body_md, reading_minutes, status, published_at, created_at, updated_at")
    .order("updated_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: "Failed to load blogs." }, { status: 500 });
  }

  return NextResponse.json({ blogs: data ?? [] }, { status: 200 });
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
  const slug = typeof body.slug === "string" ? body.slug.trim().toLowerCase() : "";
  const dek = typeof body.dek === "string" ? body.dek.trim() : "";
  const category = typeof body.category === "string" && body.category.trim() ? body.category.trim() : "Field guide";
  const bodyMd = typeof body.body_md === "string" ? body.body_md.trim() : "";
  const readingMinutes =
    typeof body.reading_minutes === "number" && Number.isFinite(body.reading_minutes) && body.reading_minutes > 0
      ? Math.round(body.reading_minutes)
      : 4;
  const status = body.status === "published" ? "published" : "draft";

  if (!title || !slug || !dek || !bodyMd) {
    return NextResponse.json({ error: "Title, slug, summary, and content are required." }, { status: 400 });
  }
  if (!SLUG_RE.test(slug)) {
    return NextResponse.json({ error: "Slug must be lowercase letters, numbers, and hyphens only." }, { status: 400 });
  }

  const now = new Date().toISOString();
  const { data, error } = await session.client
    .from("blogs")
    .insert({
      title,
      slug,
      dek,
      category,
      body_md: bodyMd,
      reading_minutes: readingMinutes,
      status,
      published_at: status === "published" ? now : null,
      updated_at: now,
      author_id: session.user.id,
    })
    .select("id, slug, title, dek, category, body_md, reading_minutes, status, published_at, created_at, updated_at")
    .single();

  if (error) {
    const duplicate = error.code === "23505";
    return NextResponse.json(
      { error: duplicate ? "That URL slug is already used by another post." : error.message || "Failed to create blog post." },
      { status: duplicate ? 409 : 500 },
    );
  }

  revalidatePath("/insights");
  revalidatePath("/");
  revalidatePath(`/insights/${slug}`);
  return NextResponse.json({ blog: data }, { status: 201 });
}
