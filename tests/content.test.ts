import { describe, expect, it } from "vitest";
import { CATALOGUE, ENTRY_BY_SLUG } from "@/content/catalogue";
import { INSIGHTS } from "@/content/insights";
import { PILLAR_BY_SLUG, PILLARS } from "@/content/pillars";
import { DOMAIN_BY_SLUG, KIND_BY_ID } from "@/content/taxonomy";

describe("catalogue integrity", () => {
  it("has unique, URL-safe slugs", () => {
    const slugs = CATALOGUE.map((e) => e.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("references only known domains, kinds, pillars and related entries", () => {
    for (const e of CATALOGUE) {
      expect(DOMAIN_BY_SLUG[e.domain], `${e.slug} domain`).toBeDefined();
      expect(KIND_BY_ID[e.kind], `${e.slug} kind`).toBeDefined();
      expect(e.pillars.length, `${e.slug} pillars`).toBeGreaterThan(0);
      for (const p of e.pillars) expect(PILLAR_BY_SLUG[p], `${e.slug} pillar ${p}`).toBeDefined();
      for (const r of e.related ?? []) {
        expect(ENTRY_BY_SLUG[r], `${e.slug} related ${r}`).toBeDefined();
        expect(r).not.toBe(e.slug);
      }
    }
  });

  it("only marks entries as reviewed when they cite dated sources", () => {
    for (const e of CATALOGUE.filter((x) => x.status === "reviewed")) {
      expect(e.sources?.length, e.slug).toBeGreaterThan(0);
      for (const s of e.sources ?? []) {
        expect(s.url).toMatch(/^https:\/\//);
        expect(s.reviewed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });

  it("keeps known non-certifiable documents classified correctly", () => {
    // Guardrails for frequently misrepresented items.
    expect(ENTRY_BY_SLUG["iso-26000"].kind).toBe("guidance");
    expect(ENTRY_BY_SLUG["iso-31000"].kind).toBe("guidance");
    expect(ENTRY_BY_SLUG["soc-reports"].kind).toBe("attestation");
    expect(ENTRY_BY_SLUG["nist-ai-rmf"].kind).toBe("framework");
    expect(ENTRY_BY_SLUG["hipaa"].kind).toBe("regulation");
    expect(ENTRY_BY_SLUG["cmmi"].kind).toBe("appraisal");
    expect(ENTRY_BY_SLUG["cmmi-credentials"].kind).toBe("credential");
  });

  it("does not let catalogue copy claim certificate-issuing authority", () => {
    const banned = /\b(we|proincite) (certif(y|ies)|issue[sd]? (the )?certificates?|accredit)/i;
    for (const e of CATALOGUE) {
      expect(`${e.summary} ${e.note ?? ""}`, e.slug).not.toMatch(banned);
    }
  });
});

describe("insights and pillars", () => {
  it("insights cite sources and link to real entries", () => {
    for (const i of INSIGHTS) {
      expect(i.sources.length).toBeGreaterThan(0);
      for (const s of i.relatedEntries) expect(ENTRY_BY_SLUG[s], `${i.slug} → ${s}`).toBeDefined();
    }
  });

  it("has four pillars with unique slugs", () => {
    expect(PILLARS).toHaveLength(4);
    expect(new Set(PILLARS.map((p) => p.slug)).size).toBe(4);
  });
});
