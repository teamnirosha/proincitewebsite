import { describe, expect, it } from "vitest";
import { CATALOGUE } from "@/content/catalogue";
import { ENTRY_DETAILS } from "@/content/entry-details";
import { entryMetaDescription, entryMetaTitle } from "@/content/entry-meta";
import { INSIGHTS } from "@/content/insights";
import { PILLARS } from "@/content/pillars";
import { SERVICE_PAGE_COPY } from "@/content/service-depth";
import { supportLine } from "@/content/support-roles";

const SUFFIX = " | Proincite";
const titles = [
  ...CATALOGUE.map((e) => entryMetaTitle(e) + SUFFIX),
  ...PILLARS.map((p) => SERVICE_PAGE_COPY[p.slug].metaTitle + SUFFIX),
  ...INSIGHTS.map((i) => i.shortTitle + SUFFIX),
];
const descriptions = [
  ...CATALOGUE.map(entryMetaDescription),
  ...PILLARS.map((p) => SERVICE_PAGE_COPY[p.slug].metaDescription),
  ...INSIGHTS.map((i) => i.metaDescription),
];

describe("search metadata for dynamic routes", () => {
  it("keeps every title between 30 and 60 characters", () => {
    for (const t of titles) expect(t.length, t).toBeGreaterThanOrEqual(30);
    for (const t of titles) expect(t.length, t).toBeLessThanOrEqual(60);
  });

  it("keeps every description between 140 and 160 characters", () => {
    for (const d of descriptions) {
      expect(d.length, d).toBeGreaterThanOrEqual(140);
      expect(d.length, d).toBeLessThanOrEqual(160);
    }
  });

  it("never repeats a title or description", () => {
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });
});

describe("standards page content", () => {
  it("gives every catalogue entry subject-specific context and scope", () => {
    for (const e of CATALOGUE) {
      const d = ENTRY_DETAILS[e.slug];
      expect(d?.context, e.slug).toBeTruthy();
      expect(d.whoItsFor, e.slug).toBeTruthy();
      expect(d.keyFocus.length, e.slug).toBeGreaterThanOrEqual(3);
    }
  });

  it("does not reuse a context paragraph or scope bullet between entries", () => {
    const seen = new Map<string, string>();
    for (const e of CATALOGUE) {
      const d = ENTRY_DETAILS[e.slug];
      for (const text of [d.context, ...d.keyFocus]) {
        expect(seen.get(text), `${e.slug} repeats ${seen.get(text)}: ${text}`).toBeUndefined();
        seen.set(text, e.slug);
      }
    }
  });

  it("names the subject in every service support line", () => {
    for (const e of CATALOGUE) {
      for (const p of e.pillars) {
        const line = supportLine(p, e);
        if (!(e.kind === "attestation" && p === "certification-readiness")) expect(line, `${e.slug}/${p}`).toContain(e.name);
        expect(line.toLowerCase()).not.toMatch(/proincite (issues|certifies|grants|awards)/);
      }
    }
  });
});
