import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BlogBody } from "@/components/insights/BlogBody";
import { parseBlogMarkdown } from "@/lib/blog-markdown";

/** Renders every seeded article through the real BlogBody component, as /blog/<slug> does. */
const seed = readFileSync(join(process.cwd(), "supabase/migrations/0004_seed_blogs.sql"), "utf8");
const rows = [
  ...seed.matchAll(/values \(\s*\$p\$([\s\S]*?)\$p\$,\s*\$p\$[\s\S]*?\$p\$,\s*\$p\$[\s\S]*?\$p\$,\s*\$p\$[\s\S]*?\$p\$,\s*\$p\$([\s\S]*?)\$p\$/g),
].map((m) => ({ slug: m[1], body: m[2] }));

const count = (html: string, tag: string) => (html.match(new RegExp(`<${tag}[\\s>]`, "g")) ?? []).length;

describe("long-form article rendering", () => {
  it("finds all six seeded articles", () => {
    expect(rows).toHaveLength(6);
  });

  for (const { slug, body } of rows) {
    it(`renders ${slug} with headings, lists and callouts and no raw Markdown`, () => {
      const sections = parseBlogMarkdown(body);
      const html = renderToStaticMarkup(createElement(BlogBody, { sections, reveal: false }));

      expect(count(html, "h2")).toBe(sections.length);
      expect(count(html, "h2")).toBeGreaterThanOrEqual(6);
      expect(count(html, "h3")).toBeGreaterThanOrEqual(1);
      expect(count(html, "ul") + count(html, "ol")).toBeGreaterThanOrEqual(4);
      expect(count(html, "aside")).toBeGreaterThanOrEqual(1);
      expect(count(html, "table")).toBeGreaterThanOrEqual(1);
      expect(count(html, "img")).toBeGreaterThanOrEqual(1);
      expect(count(html, "strong")).toBeGreaterThanOrEqual(5);

      // Every TOC anchor exists exactly once.
      for (const s of sections) expect(html.split(`id="${s.id}"`).length - 1, s.id).toBe(1);

      // No Markdown syntax leaks into the page text.
      const text = html.replace(/<[^>]+>/g, "\n");
      expect(text).not.toMatch(/\*\*|^#{2,3}\s|^>\s|^-\s/m);
    });
  }
});
