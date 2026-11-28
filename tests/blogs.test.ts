import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { estimateReadingMinutes, inlineSegments, parseBlogMarkdown } from "@/lib/blog-markdown";
import { mergeInsightCards } from "@/lib/insight-cards";
import type { BlogRecord } from "@/lib/blogs";
import { INSIGHTS, insightCards } from "@/content/insights";

describe("blog markdown", () => {
  const md = [
    "Intro line before any heading.",
    "",
    "## First section",
    "",
    "A paragraph with **bold** text.",
    "",
    "- one",
    "- two",
    "",
    "> **Takeaway:** keep it short.",
    "## Second section",
    "### Detail",
    "1. step",
    "2. step",
    "",
    "## First section",
    "",
    "Repeated heading text.",
  ].join("\n");
  const sections = parseBlogMarkdown(md);

  it("splits sections on ## even without a blank line", () => {
    expect(sections.map((s) => s.heading)).toEqual(["Overview", "First section", "Second section", "First section"]);
  });

  it("gives every section a unique anchor id", () => {
    expect(new Set(sections.map((s) => s.id)).size).toBe(sections.length);
  });

  it("recognizes lists, callouts and sub-headings", () => {
    expect(sections[1].blocks.map((b) => b.type)).toEqual(["p", "ul", "callout"]);
    expect(sections[2].blocks.map((b) => b.type)).toEqual(["h3", "ol"]);
  });

  it("marks bold text without producing HTML", () => {
    expect(inlineSegments("a **b** c")).toEqual([
      { text: "a ", strong: false },
      { text: "b", strong: true },
      { text: " c", strong: false },
    ]);
    expect(inlineSegments("<script>x</script>")[0].text).toBe("<script>x</script>");
  });

  it("estimates reading time", () => {
    expect(estimateReadingMinutes("word ".repeat(440))).toBe(2);
    expect(estimateReadingMinutes("")).toBe(1);
  });
});

describe("insight cards", () => {
  const blog = (slug: string, published_at: string | null, extra: Partial<BlogRecord> = {}): BlogRecord => ({
    id: slug,
    slug,
    title: slug,
    dek: "d",
    category: "Privacy",
    body_md: "x",
    reading_minutes: 3,
    status: "published",
    published_at,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-02T00:00:00Z",
    ...extra,
  });

  it("merges posts with guides newest first, never shadowing a static guide", () => {
    const guides = insightCards();
    const merged = mergeInsightCards(guides, [
      blog("newer", "2099-01-01T00:00:00Z"),
      blog(INSIGHTS[0].slug, "2099-02-01T00:00:00Z"),
    ]);
    expect(merged[0].slug).toBe("newer");
    expect(merged.filter((m) => m.slug === INSIGHTS[0].slug)).toHaveLength(1);
    expect(merged.find((m) => m.slug === INSIGHTS[0].slug)?.source).toBe("guide");
  });
});

describe("seed articles (supabase/migrations/0004_seed_blogs.sql)", () => {
  const sql = readFileSync(join(process.cwd(), "supabase/migrations/0004_seed_blogs.sql"), "utf8");
  const rows = [...sql.matchAll(/values \(\s*\$p\$([\s\S]*?)\$p\$,\s*\$p\$([\s\S]*?)\$p\$,\s*\$p\$([\s\S]*?)\$p\$,\s*\$p\$([\s\S]*?)\$p\$,\s*\$p\$([\s\S]*?)\$p\$,\s*(\d+),\s*'(\w+)'/g)].map(
    (m) => ({ slug: m[1], title: m[2], dek: m[3], category: m[4], body: m[5], minutes: Number(m[6]), status: m[7] }),
  );

  it("seeds six to eight published articles idempotently", () => {
    expect(rows.length).toBeGreaterThanOrEqual(6);
    expect(rows.length).toBeLessThanOrEqual(8);
    expect(sql.match(/on conflict \(slug\) do nothing/g)?.length).toBe(rows.length);
    for (const r of rows) expect(r.status).toBe("published");
  });

  it("uses valid, unique slugs that do not collide with static field guides", () => {
    const slugs = rows.map((r) => r.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) {
      expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(INSIGHTS.some((i) => i.slug === s)).toBe(false);
    }
  });

  it("meets the site's title and description length rules", () => {
    for (const r of rows) {
      expect(`${r.title} | Proincite`.length, r.title).toBeLessThanOrEqual(60);
      expect(r.dek.length, r.slug).toBeGreaterThanOrEqual(140);
      expect(r.dek.length, r.slug).toBeLessThanOrEqual(160);
    }
  });

  it("is structured into sections with a takeaway and sources", () => {
    for (const r of rows) {
      const sections = parseBlogMarkdown(r.body);
      expect(sections.length, r.slug).toBeGreaterThanOrEqual(5);
      expect(sections.some((s) => s.heading === "Sources to check"), r.slug).toBe(true);
      expect(r.minutes).toBe(estimateReadingMinutes(r.body));
    }
  });

  it("makes no invented statistics or accreditation claims", () => {
    for (const r of rows) {
      const text = `${r.title} ${r.dek} ${r.body}`.toLowerCase();
      expect(text, r.slug).not.toMatch(/proincite (is|are) (accredited|certified|licensed|authori[sz]ed)/);
      expect(text, r.slug).not.toMatch(/proincite (issues|certifies|grants|awards)/);
      expect(text, r.slug).not.toMatch(/\b\d{2,3}\s?% of\b/); // "4% of worldwide turnover" is a legal ceiling, not a stat
    }
  });
});
