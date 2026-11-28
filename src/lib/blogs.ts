import { cache } from "react";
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
}

export const BLOG_COLUMNS =
  "id, slug, title, dek, category, body_md, reading_minutes, status, published_at, created_at, updated_at";

/**
 * Published posts only. Drafts are excluded twice: by this filter and by the
 * "public read published blogs" RLS policy, so the anon key can never read them.
 * Returns [] when Supabase is not configured or unreachable — callers fall back
 * to the static insights in src/content/insights.ts.
 */
export const getPublishedBlogs = cache(async function getPublishedBlogs(limit?: number): Promise<BlogRecord[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [];

  try {
    let query = supabase
      .from("blogs")
      .select(BLOG_COLUMNS)
      .eq("status", "published")
      .order("published_at", { ascending: false, nullsFirst: false });
    if (limit) query = query.limit(limit);
    const { data, error } = await query;
    if (error || !data) return [];
    return data as BlogRecord[];
  } catch {
    return [];
  }
});

export const getPublishedBlogBySlug = cache(async function getPublishedBlogBySlug(slug: string): Promise<BlogRecord | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from("blogs")
      .select(BLOG_COLUMNS)
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();

    if (error || !data) return null;
    return data as BlogRecord;
  } catch {
    return null;
  }
});
