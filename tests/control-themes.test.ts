import { describe, expect, it } from "vitest";
import { ENTRY_BY_SLUG } from "@/content/catalogue";
import { CONTROL_THEMES, MATRIX_FRAMEWORKS, sharedThemes } from "@/content/control-themes";

describe("control-theme matrix", () => {
  it("references real catalogue entries", () => {
    for (const f of MATRIX_FRAMEWORKS) expect(ENTRY_BY_SLUG[f.slug], f.slug).toBeDefined();
  });

  it("defines coverage for every framework on every theme", () => {
    const ids = new Set<string>();
    for (const t of CONTROL_THEMES) {
      expect(ids.has(t.id), `duplicate ${t.id}`).toBe(false);
      ids.add(t.id);
      for (const f of MATRIX_FRAMEWORKS) expect(["core", "partial", "none"]).toContain(t.coverage[f.slug]);
      for (const k of Object.keys(t.notes ?? {})) expect(MATRIX_FRAMEWORKS.some((f) => f.slug === k), `${t.id} note ${k}`).toBe(true);
    }
  });

  it("keeps AI-lifecycle themes specific to the AI management standard", () => {
    const ai = CONTROL_THEMES.find((t) => t.id === "ai")!;
    expect(ai.coverage["iso-iec-42001"]).toBe("core");
    expect(ai.coverage["iso-iec-27001"]).toBe("none");
  });

  it("computes symmetric overlap", () => {
    expect(sharedThemes("iso-iec-27001", "dpdp-act").length).toBe(sharedThemes("dpdp-act", "iso-iec-27001").length);
  });
});
