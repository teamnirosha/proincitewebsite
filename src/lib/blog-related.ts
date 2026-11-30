import { CATALOGUE } from "@/content/catalogue";
import type { CatalogueEntry } from "@/content/types";
import type { BlogRecord } from "./blogs";

/**
 * Extra names a post may use for a catalogue entry whose display name is a
 * combined label (e.g. "SOC 1, SOC 2 & SOC 3").
 */
const ALIASES: Record<string, string[]> = {
  "soc-reports": ["SOC 2", "SOC 1", "SOC 3"],
  "dpdp-act": ["DPDP Act", "Digital Personal Data Protection Act"],
};

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Matches a name as a whole term: "ISO/IEC 27001" must not match "ISO/IEC 270011" or "ISO/IEC 27001-2". */
const termPattern = (name: string) => new RegExp(`(^|[^A-Za-z0-9/-])${escape(name)}(?![A-Za-z0-9-])`);

/**
 * Standards, laws and frameworks from the site catalogue that a post actually
 * names in its title, summary or body, in order of first mention. Only entries
 * with a real /standards/<slug> page are returned, so every link resolves.
 */
export function standardsMentionedIn(blog: Pick<BlogRecord, "title" | "dek" | "body_md">, limit = 4): CatalogueEntry[] {
  const text = `${blog.title}\n${blog.dek}\n${blog.body_md}`;
  const hits: { entry: CatalogueEntry; at: number }[] = [];
  for (const entry of CATALOGUE) {
    let at = -1;
    for (const name of [entry.name, ...(ALIASES[entry.slug] ?? [])]) {
      const m = termPattern(name).exec(text);
      if (m && (at < 0 || m.index < at)) at = m.index;
    }
    if (at >= 0) hits.push({ entry, at });
  }
  return hits
    .sort((a, b) => a.at - b.at)
    .slice(0, limit)
    .map((h) => h.entry);
}

/** Other published posts, same category first, then newest. Never includes the current post. */
export function relatedPosts(current: Pick<BlogRecord, "slug" | "category">, all: BlogRecord[], limit = 3): BlogRecord[] {
  const others = all.filter((b) => b.slug !== current.slug);
  return [...others.filter((b) => b.category === current.category), ...others.filter((b) => b.category !== current.category)].slice(0, limit);
}
