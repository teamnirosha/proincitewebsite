import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  BLOG_COLUMNS,
  BLOG_COLUMNS_LEGACY,
  INTRO_MIGRATION_MESSAGE,
  isMissingIntroColumn,
  normalizeBlog,
  parseIntroInput,
  selectAdminBlogs,
  type BlogRecord,
} from "@/lib/blogs";

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { blogs, error, introSupported } = await selectAdminBlogs(session.client);
  if (error) {
    return NextResponse.json({ error: "Failed to load blogs." }, { status: 500 });
  }

  return NextResponse.json({ blogs, introSupported }, { status: 200 });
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
  const introInput = parseIntroInput(body.intro);
  if (introInput.error) {
    return NextResponse.json({ error: introInput.error }, { status: 400 });
  }

  if (!title || !slug || !dek || !bodyMd) {
    return NextResponse.json({ error: "Title, slug, summary, and content are required." }, { status: 400 });
  }
  if (!SLUG_RE.test(slug)) {
    return NextResponse.json({ error: "Slug must be lowercase letters, numbers, and hyphens only." }, { status: 400 });
  }

  const now = new Date().toISOString();
  const row: Record<string, unknown> = {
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
  };
  if (introInput.intro !== undefined) row.intro = introInput.intro;
  const insert = (values: Record<string, unknown>, columns: string) =>
    session.client.from("blogs").insert(values).select(columns).single();

  let { data, error } = await insert(row, BLOG_COLUMNS);
  if (isMissingIntroColumn(error)) {
    // Migration 0007 not applied: save without the intro unless the editor wrote one.
    if (introInput.intro) return NextResponse.json({ error: INTRO_MIGRATION_MESSAGE }, { status: 409 });
    delete row.intro;
    ({ data, error } = await insert(row, BLOG_COLUMNS_LEGACY));
  }

  if (error) {
    const duplicate = error.code === "23505";
    return NextResponse.json(
      { error: duplicate ? "That URL slug is already used by another post." : error.message || "Failed to create blog post." },
      { status: duplicate ? 409 : 500 },
    );
  }

  revalidateTag("blogs", { expire: 0 });
  revalidatePath("/blog");
  revalidatePath("/insights");
  revalidatePath("/");
  revalidatePath(`/blog/${slug}`);
  return NextResponse.json({ blog: normalizeBlog(data as unknown as BlogRecord) }, { status: 201 });
}
