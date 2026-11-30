import { cache } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseClient } from "./supabase";

export { parseBlogMarkdown, type ParsedBlogSection } from "./blog-markdown";

export interface BlogRecord {
  id: string;
  slug: string;
  title: string;
  dek: string;
  category: string;
  body_md: string;
  reading_minutes: number;
  status: "draft" | "published";
  published_at: string | null;
  created_at: string;
  updated_at: string;
  /**
   * Editor-written introduction shown above the article body. Null when the
   * editor has not written one, or when migration 0007 is not applied yet.
   */
  intro: string | null;
}

/** Columns that exist in every deployed schema (0003+). */
export const BLOG_COLUMNS_LEGACY =
  "id, slug, title, dek, category, body_md, reading_minutes, status, published_at, created_at, updated_at";
/** Full column list, including `intro` from migration 0007. */
export const BLOG_COLUMNS = `${BLOG_COLUMNS_LEGACY}, intro`;

/**
 * True when PostgREST rejected a query or write because the `intro` column
 * does not exist yet (migration 0007 not applied).
 */
export function isMissingIntroColumn(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  return (error.code === "42703" || error.code === "PGRST204") && /intro/i.test(error.message ?? "");
}

type Row = Omit<BlogRecord, "intro"> & { intro?: string | null };
export const normalizeBlog = (row: Row): BlogRecord => ({
  ...row,
  intro: typeof row.intro === "string" && row.intro.trim() ? row.intro.trim() : null,
});

export type BlogFetchStatus = "ok" | "unconfigured" | "error";

export interface PublishedBlogsResult {
  blogs: BlogRecord[];
  /** "unconfigured": Supabase env vars missing; "error": the query failed or Supabase was unreachable. */
  status: BlogFetchStatus;
}

export interface PublishedBlogResult {
  blog: BlogRecord | null;
  /** "ok" with blog = null means the slug does not exist or is not published. */
  status: BlogFetchStatus;
}

/**
 * Published posts with the fetch outcome, so pages can tell "no posts yet"
 * apart from "the blog backend is unavailable". Drafts are excluded by the
 * query filter and by the "public read published blogs" RLS policy.
 */
export const fetchPublishedBlogs = cache(async function fetchPublishedBlogs(limit?: number): Promise<PublishedBlogsResult> {
  const supabase = getSupabaseClient();
  if (!supabase) return { blogs: [], status: "unconfigured" };

  const run = async (columns: string) => {
    let query = supabase
      .from("blogs")
      .select(columns)
      .eq("status", "published")
      .order("published_at", { ascending: false, nullsFirst: false });
    if (limit) query = query.limit(limit);
    return query;
  };

  try {
    let { data, error } = await run(BLOG_COLUMNS);
    if (isMissingIntroColumn(error)) ({ data, error } = await run(BLOG_COLUMNS_LEGACY));
    if (error || !data) return { blogs: [], status: "error" };
    return { blogs: (data as unknown as Row[]).map(normalizeBlog), status: "ok" };
  } catch {
    return { blogs: [], status: "error" };
  }
});

/**
 * Published posts only. Drafts are excluded twice: by this filter and by the
 * "public read published blogs" RLS policy, so the anon key can never read them.
 * Returns [] when Supabase is not configured or unreachable.
 */
export const getPublishedBlogs = cache(async function getPublishedBlogs(limit?: number): Promise<BlogRecord[]> {
  return (await fetchPublishedBlogs(limit)).blogs;
});

/** One published post by slug, with the fetch outcome. Drafts and unknown slugs give { blog: null, status: "ok" }. */
export const fetchPublishedBlogBySlug = cache(async function fetchPublishedBlogBySlug(slug: string): Promise<PublishedBlogResult> {
  const supabase = getSupabaseClient();
  if (!supabase) return { blog: null, status: "unconfigured" };

  const run = (columns: string) =>
    supabase.from("blogs").select(columns).eq("slug", slug).eq("status", "published").maybeSingle();

  try {
    let { data, error } = await run(BLOG_COLUMNS);
    if (isMissingIntroColumn(error)) ({ data, error } = await run(BLOG_COLUMNS_LEGACY));
    if (error) return { blog: null, status: "error" };
    return { blog: data ? normalizeBlog(data as unknown as Row) : null, status: "ok" };
  } catch {
    return { blog: null, status: "error" };
  }
});

export const getPublishedBlogBySlug = cache(async function getPublishedBlogBySlug(slug: string): Promise<BlogRecord | null> {
  return (await fetchPublishedBlogBySlug(slug)).blog;
});

/**
 * All posts (drafts included) for the admin workspace, read with the admin's
 * authenticated client so RLS enforces admin access. `introSupported` is false
 * until migration 0007 adds the `intro` column.
 */
export async function selectAdminBlogs(client: SupabaseClient): Promise<{
  blogs: BlogRecord[];
  error: boolean;
  introSupported: boolean;
}> {
  const run = (columns: string) => client.from("blogs").select(columns).order("updated_at", { ascending: false });
  let introSupported = true;
  let { data, error } = await run(BLOG_COLUMNS);
  if (isMissingIntroColumn(error)) {
    introSupported = false;
    ({ data, error } = await run(BLOG_COLUMNS_LEGACY));
  }
  return { blogs: ((data ?? []) as unknown as Row[]).map(normalizeBlog), error: Boolean(error), introSupported };
}

export const BLOG_INTRO_MAX = 700;
export const INTRO_MIGRATION_MESSAGE =
  "Introductions need the blogs.intro column. Apply supabase/migrations/0007_blog_intro.sql in Supabase, or clear the introduction and save again.";

/**
 * Reads `intro` from an admin request body: undefined when absent (leave the
 * column untouched), null when cleared, trimmed text otherwise. Returns an
 * error message when the text is too long.
 */
export function parseIntroInput(value: unknown): { intro?: string | null; error?: string } {
  if (value === undefined) return {};
  if (value === null) return { intro: null };
  if (typeof value !== "string") return { error: "Introduction must be text." };
  const intro = value.trim();
  if (intro.length > BLOG_INTRO_MAX) return { error: `Introduction must be ${BLOG_INTRO_MAX} characters or fewer.` };
  return { intro: intro || null };
}
