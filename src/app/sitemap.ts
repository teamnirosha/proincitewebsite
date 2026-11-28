import type { MetadataRoute } from "next";
import { CATALOGUE } from "@/content/catalogue";
import { INSIGHTS } from "@/content/insights";
import { getPublishedBlogs } from "@/lib/blogs";
import { PILLARS } from "@/content/pillars";
import { absoluteUrl } from "@/lib/site";

/**
 * lastModified is intentionally omitted for pages without a tracked edit date —
 * a build timestamp would misrepresent when content changed.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Published Supabase posts only (drafts are filtered by query and RLS).
  const staticSlugs = new Set(INSIGHTS.map((i) => i.slug));
  const blogs = (await getPublishedBlogs()).filter((b) => !staticSlugs.has(b.slug));
  const staticPages = ["/", "/services", "/standards", "/insights", "/about", "/contact", "/privacy", "/credits"];
  return [
    ...staticPages.map((p) => ({ url: absoluteUrl(p) })),
    ...PILLARS.map((p) => ({ url: absoluteUrl(`/services/${p.slug}`) })),
    ...CATALOGUE.map((e) => ({ url: absoluteUrl(`/standards/${e.slug}`) })),
    ...INSIGHTS.map((i) => ({ url: absoluteUrl(`/insights/${i.slug}`), lastModified: i.reviewed })),
    ...blogs.map((b) => ({ url: absoluteUrl(`/insights/${b.slug}`), lastModified: b.updated_at })),
  ];
}
