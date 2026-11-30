/**
 * Pure helpers shared by server pages and the client insights explorer.
 * Kept separate from ./blogs so client bundles never pull in the Supabase SDK.
 */
import { firstBlogImage } from "./blog-markdown";
import type { BlogRecord } from "./blogs";

/** A single shape for listing static field guides and Supabase posts together. */
export interface InsightCard {
  slug: string;
  title: string;
  dek: string;
  category: string;
  readingMinutes: number;
  /** ISO date (YYYY-MM-DD): published date for posts, last-reviewed date for field guides. */
  date: string;
  dateLabel: "Published" | "Reviewed";
  source: "blog" | "guide";
  /** Canonical URL: /blog/<slug> for Supabase posts, /insights/<slug> for field guides. */
  href: string;
}

/** Canonical path of a Supabase post. */
export const blogPath = (slug: string) => `/blog/${slug}`;

export function blogToCard(b: BlogRecord): InsightCard {
  return {
    slug: b.slug,
    title: b.title,
    dek: b.dek,
    category: b.category,
    readingMinutes: b.reading_minutes,
    date: (b.published_at ?? b.updated_at).slice(0, 10),
    dateLabel: "Published",
    source: "blog",
    href: blogPath(b.slug),
  };
}

/** Newest first; a Supabase post never shadows a static guide with the same slug. */
export function mergeInsightCards(guides: InsightCard[], blogs: BlogRecord[]): InsightCard[] {
  const taken = new Set(guides.map((g) => g.slug));
  return [...guides, ...blogs.filter((b) => !taken.has(b.slug)).map(blogToCard)].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

export function formatInsightDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Serializable card data for the public blog listing (client component props). */
export interface BlogListItem {
  slug: string;
  href: string;
  title: string;
  dek: string;
  category: string;
  readingMinutes: number;
  /** ISO date (YYYY-MM-DD) the post was published. */
  date: string;
  /** First image in the post body, when it has one. */
  image: { src: string; alt: string } | null;
}

export function blogToListItem(b: BlogRecord): BlogListItem {
  return {
    slug: b.slug,
    href: blogPath(b.slug),
    title: b.title,
    dek: b.dek,
    category: b.category,
    readingMinutes: b.reading_minutes,
    date: (b.published_at ?? b.created_at).slice(0, 10),
    image: firstBlogImage(b.body_md),
  };
}
