import { describe, expect, it } from "vitest";
import { ENTRY_BY_SLUG } from "@/content/catalogue";
import { DEEP_ENTRY_SLUGS, ENTRY_DETAILS } from "@/content/entry-details";
import { overviewMindmap, serviceMindmap } from "@/content/mindmaps";
import { PILLARS } from "@/content/pillars";
import { SERVICE_DEPTH } from "@/content/service-depth";

describe("service depth", () => {
  it("covers every pillar with a five-phase lifecycle", () => {
    for (const p of PILLARS) {
      const d = SERVICE_DEPTH[p.slug];
      expect(d, p.slug).toBeDefined();
      expect(d.lifecycle).toHaveLength(5);
      expect(d.principles.length).toBeGreaterThanOrEqual(3);
      expect(new Set(d.lifecycle.map((ph) => ph.id)).size).toBe(5);
      for (const ph of d.lifecycle) {
        expect(ph.inputs.length, ph.id).toBeGreaterThan(0);
        expect(ph.outputs.length, ph.id).toBeGreaterThan(0);
        expect(ph.nodes.length, ph.id).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("links only to real catalogue entries", () => {
    for (const p of PILLARS) {
      for (const l of SERVICE_DEPTH[p.slug].linked) {
        expect(ENTRY_BY_SLUG[l.slug], `${p.slug} → ${l.slug}`).toBeDefined();
      }
    }
  });

  it("never claims to issue certificates or reports", () => {
    const text = JSON.stringify(SERVICE_DEPTH).toLowerCase();
    expect(text).not.toMatch(/proincite (issues|certifies|grants|awards)/);
    expect(text).not.toMatch(/\b\d{2,3}\s?%/); // no invented success rates
  });
});

describe("entry details", () => {
  it("only describes real catalogue entries", () => {
    for (const slug of Object.keys(ENTRY_DETAILS)) expect(ENTRY_BY_SLUG[slug], slug).toBeDefined();
  });

  it("gives every deep entry all four depth sections", () => {
    expect(DEEP_ENTRY_SLUGS.length).toBeGreaterThanOrEqual(16);
    for (const slug of DEEP_ENTRY_SLUGS) {
      const d = ENTRY_DETAILS[slug];
      expect(d?.context, slug).toBeTruthy();
      expect(d.foundation, slug).toBeTruthy();
      expect(d.structure?.length, slug).toBeGreaterThan(1);
      expect(d.approach?.length, slug).toBeGreaterThan(2);
      expect(d.outcomes?.length, slug).toBeGreaterThan(0);
    }
  });
});

describe("mindmaps", () => {
  it("builds an overview with four pillar branches linking to service pages", () => {
    const m = overviewMindmap();
    expect(m.branches).toHaveLength(4);
    for (const b of m.branches) {
      expect(b.href).toMatch(/^\/services\//);
      expect(b.leaves.length).toBeGreaterThan(0);
    }
  });

  it("builds a per-service map whose branches anchor to lifecycle phases", () => {
    for (const p of PILLARS) {
      const m = serviceMindmap(p);
      expect(m.branches).toHaveLength(5);
      for (const b of m.branches) expect(b.href).toBe(`#phase-${b.id}`);
    }
  });
});
