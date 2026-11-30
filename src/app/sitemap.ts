import type { MetadataRoute } from "next";
import { CATALOGUE } from "@/content/catalogue";
import { INSIGHTS } from "@/content/insights";
import { PILLARS } from "@/content/pillars";
import { getPublishedBlogs } from "@/lib/blogs";
import { absoluteUrl } from "@/lib/site";

const SITE_LAST_UPDATED = "2026-11-30T00:00:00.000Z";

const STATIC_ROUTES: {
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
}[] = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/standards", changeFrequency: "weekly", priority: 0.9 },
  { path: "/insights", changeFrequency: "weekly", priority: 0.9 },
  { path: "/blog", changeFrequency: "daily", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/credits", changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Published Supabase posts only (drafts are filtered by query and RLS).
  const staticSlugs = new Set(INSIGHTS.map((i) => i.slug));
  const blogs = (await getPublishedBlogs()).filter((b) => !staticSlugs.has(b.slug));

  return [
    ...STATIC_ROUTES.map((r) => ({
      url: absoluteUrl(r.path),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...PILLARS.map((p) => ({
      url: absoluteUrl(`/services/${p.slug}`),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...CATALOGUE.map((e) => {
      const latestSource = e.sources?.reduce((max, s) => (s.reviewed > max ? s.reviewed : max), "");
      return {
        url: absoluteUrl(`/standards/${e.slug}`),
        lastModified: latestSource ? `${latestSource}T00:00:00.000Z` : SITE_LAST_UPDATED,
        changeFrequency: "monthly" as const,
        priority: 0.75,
      };
    }),
    ...INSIGHTS.map((i) => ({
      url: absoluteUrl(`/insights/${i.slug}`),
      lastModified: `${i.reviewed}T00:00:00.000Z`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...blogs.map((b) => ({
      url: absoluteUrl(`/blog/${b.slug}`),
      lastModified: b.updated_at || b.published_at || SITE_LAST_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
