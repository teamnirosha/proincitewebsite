/**
 * Content model for the Proincite knowledge hub and service pages.
 *
 * These types are the contract shared by the in-repo seed catalogue and the
 * future Supabase CMS (see supabase/migrations/0001_cms_schema.sql). Keep the
 * two in sync: a CMS row must be mappable to these shapes without loss.
 */

/**
 * What an entry actually *is*. This is the single most important field in the
 * hub: buyers routinely confuse certifiable standards with guidance documents,
 * laws, attestation reports and individual credentials. Never collapse these
 * into "certification".
 */
export type EntryKind =
  | "certifiable-standard"
  | "guidance"
  | "regulation"
  | "framework"
  | "attestation"
  | "appraisal"
  | "program"
  | "credential"
  | "service";

export type Jurisdiction =
  | "International"
  | "India"
  | "United States"
  | "European Union"
  | "Middle East"
  | "Asia-Pacific";

export type DomainSlug =
  | "information-security"
  | "privacy"
  | "ai-governance"
  | "process-maturity"
  | "quality-service"
  | "risk-continuity"
  | "sustainability-safety"
  | "sector-supply-chain"
  | "india-regulatory"
  | "international-regulatory"
  | "professional-capability";

export type PillarSlug = "advisory" | "training" | "audits-assessments" | "certification-readiness";

/**
 * starter  — classification and naming only; detailed guidance forthcoming.
 * reviewed — the facts shown were checked against the listed official sources.
 */
export type ContentStatus = "starter" | "reviewed";

export interface SourceRef {
  label: string;
  url: string;
  /** ISO date (YYYY-MM-DD) the source was last checked by the editorial team. */
  reviewed: string;
}

export interface CatalogueEntry {
  slug: string;
  /** Display name, e.g. "ISO/IEC 27001". */
  name: string;
  /** Plain-language subject, e.g. "Information security management systems". */
  subject: string;
  kind: EntryKind;
  domain: DomainSlug;
  /** Body that publishes or owns the document/scheme. Omit when not yet verified. */
  publisher?: string;
  jurisdiction: Jurisdiction;
  /** Proincite-authored one-line orientation. Must not quote protected text. */
  summary: string;
  /** Optional nuance shown prominently, e.g. "Withdrawn; superseded by ISO 37301". */
  note?: string;
  /** Service pillars under which Proincite can discuss this subject. */
  pillars: PillarSlug[];
  related?: string[];
  status: ContentStatus;
  sources?: SourceRef[];
  /** Show on homepage / hub highlights. */
  featured?: boolean;
}

export interface Domain {
  slug: DomainSlug;
  name: string;
  short: string;
  description: string;
}

export interface KindInfo {
  kind: EntryKind;
  label: string;
  /** One-sentence definition shown in the legend. */
  definition: string;
  /** What a buyer should expect to receive / be able to claim. */
  outcome: string;
  /** Who decides the result, phrased as a buyer's question. Shown on the homepage. */
  decidedBy: string;
}

export interface Pillar {
  slug: PillarSlug;
  index: string;
  name: string;
  tagline: string;
  description: string;
  engagements: { title: string; detail: string }[];
  deliverables: string[];
  goodFit: string[];
  /** Explicit boundaries, written to avoid overstated claims. */
  boundaries: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}
