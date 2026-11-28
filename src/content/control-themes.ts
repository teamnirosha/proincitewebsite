/**
 * Indicative control-theme overlap used by the homepage showcase.
 *
 * Deliberately theme-level, NOT a clause-by-clause crosswalk: it shows where
 * frameworks ask for broadly similar evidence so that one control base can
 * serve several requests. Formal crosswalks are produced per engagement
 * against the current editions. Status: indicative — pending source review
 * (see docs/CONTENT-STATUS.md).
 *
 * core    — a central expectation of the framework
 * partial — addressed in part, or only for some entities / optional scope
 * none    — not a material focus of the framework
 */
export type Coverage = "core" | "partial" | "none";

export interface MatrixFramework {
  slug: string; // catalogue entry slug
  short: string;
}

export interface ControlTheme {
  id: string;
  name: string;
  description: string;
  coverage: Record<string, Coverage>; // keyed by framework slug
  /** Optional nuance shown in the detail panel, keyed by framework slug. */
  notes?: Record<string, string>;
}

export const MATRIX_FRAMEWORKS: MatrixFramework[] = [
  { slug: "iso-iec-27001", short: "ISO/IEC 27001" },
  { slug: "soc-reports", short: "SOC 2" },
  { slug: "dpdp-act", short: "DPDP Act" },
  { slug: "iso-iec-42001", short: "ISO/IEC 42001" },
];

export const CONTROL_THEMES: ControlTheme[] = [
  {
    id: "governance",
    name: "Governance & accountability",
    description: "Defined leadership roles, policies and responsibility for the program.",
    coverage: { "iso-iec-27001": "core", "soc-reports": "core", "dpdp-act": "core", "iso-iec-42001": "core" },
  },
  {
    id: "risk",
    name: "Risk & impact assessment",
    description: "A repeatable method for identifying, assessing and treating risk.",
    coverage: { "iso-iec-27001": "core", "soc-reports": "core", "dpdp-act": "partial", "iso-iec-42001": "core" },
    notes: { "dpdp-act": "Impact assessment is an added obligation for Significant Data Fiduciaries." },
  },
  {
    id: "safeguards",
    name: "Security safeguards & access",
    description: "Technical and organizational measures that protect information and systems.",
    coverage: { "iso-iec-27001": "core", "soc-reports": "core", "dpdp-act": "core", "iso-iec-42001": "partial" },
    notes: { "iso-iec-42001": "Typically relies on an existing security program alongside AI-specific controls." },
  },
  {
    id: "incident",
    name: "Incident & breach response",
    description: "Detecting, handling and, where required, notifying incidents.",
    coverage: { "iso-iec-27001": "core", "soc-reports": "core", "dpdp-act": "core", "iso-iec-42001": "partial" },
  },
  {
    id: "suppliers",
    name: "Supplier & processor oversight",
    description: "Due diligence, contracts and monitoring of third parties.",
    coverage: { "iso-iec-27001": "core", "soc-reports": "core", "dpdp-act": "core", "iso-iec-42001": "core" },
  },
  {
    id: "rights",
    name: "Notice, consent & individual rights",
    description: "Informing people, lawful processing and responding to rights requests.",
    coverage: { "iso-iec-27001": "none", "soc-reports": "partial", "dpdp-act": "core", "iso-iec-42001": "partial" },
    notes: {
      "soc-reports": "Relevant where the optional Privacy category is in scope.",
      "iso-iec-42001": "Framed as transparency and information for interested parties.",
    },
  },
  {
    id: "ai",
    name: "AI system impact & lifecycle",
    description: "Assessing and governing AI systems from design through operation.",
    coverage: { "iso-iec-27001": "none", "soc-reports": "none", "dpdp-act": "none", "iso-iec-42001": "core" },
  },
  {
    id: "assurance",
    name: "Monitoring, audit & improvement",
    description: "Internal audit, monitoring and continual improvement of controls.",
    coverage: { "iso-iec-27001": "core", "soc-reports": "core", "dpdp-act": "partial", "iso-iec-42001": "core" },
    notes: { "dpdp-act": "Periodic audit is an added obligation for Significant Data Fiduciaries." },
  },
];

/** Themes two frameworks both address (core or partial). */
export function sharedThemes(a: string, b: string): ControlTheme[] {
  return CONTROL_THEMES.filter((t) => t.coverage[a] !== "none" && t.coverage[b] !== "none");
}
