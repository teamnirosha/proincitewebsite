import type { CatalogueEntry, EntryKind, PillarSlug } from "./types";

type Line = (name: string) => string;

/**
 * How each service applies to a subject, by what the subject actually is.
 * Shown on /standards/[slug] instead of repeating each service's generic
 * description. Wording never implies Proincite grants the outcome.
 */
const ROLES: Record<PillarSlug, Partial<Record<EntryKind, Line>> & { default: Line }> = {
  advisory: {
    "certifiable-standard": (n) => `Scoping, gap analysis and implementation of a ${n} management system your own team can run.`,
    guidance: (n) => `Applying ${n} where it improves decisions, usually inside a management system you already operate.`,
    regulation: (n) => `Applicability analysis, then a control and evidence plan for the ${n} obligations that reach you.`,
    framework: (n) => `Adopting ${n} in proportion to your risk, mapped onto the controls you already run.`,
    attestation: (n) => `Defining scope, system description and control evidence before the auditor's ${n} engagement.`,
    appraisal: (n) => `Gap analysis and process improvement against ${n} well ahead of the formal assessment.`,
    program: (n) => `Eligibility, level selection and control implementation for ${n}.`,
    default: (n) => `${n} delivered as a scoped advisory engagement tied to the decision it must support.`,
  },
  training: {
    credential: (n) => `Preparation for ${n} with practical exercises. The credential itself is awarded by its issuer, not by Proincite.`,
    regulation: (n) => `Awareness and role-specific training on ${n} for the teams that carry the obligations.`,
    default: (n) => `Role-based ${n} training for leadership, implementers and internal auditors, built on your own scope.`,
  },
  "audits-assessments": {
    "certifiable-standard": (n) => `Internal audits against ${n} requirements, run on ISO 19011 principles, with graded findings.`,
    guidance: (n) => `Assessment of current practice against ${n}, reported as improvement opportunities rather than conformity.`,
    regulation: (n) => `Independent assessment of how ${n} obligations are met, ahead of regulator, auditor or customer review.`,
    framework: (n) => `Control assessments against ${n}, with graded findings and a remediation plan.`,
    attestation: (n) => `Readiness assessment that tests controls the way the ${n} auditor will.`,
    appraisal: (n) => `Gap assessment against ${n} before the formal assessment is scheduled.`,
    program: (n) => `Assessment against ${n} requirements before the official assessment.`,
    default: (n) => `${n} delivered with a written scope, evidence-backed findings and retesting.`,
  },
  "certification-readiness": {
    "certifiable-standard": (n) => `Readiness review and mock audit before the ${n} Stage 1 and Stage 2 audits by an independent certification body.`,
    attestation: () => `Readiness for the CPA firm's examination. The report itself is issued by that licensed firm.`,
    appraisal: (n) => `Preparation for the formal ${n} appraisal or assessment. The result is decided under the scheme's own rules.`,
    program: (n) => `Preparation for ${n} assessment and the status decision made under the program's own rules.`,
    framework: (n) => `Preparation for ${n} validation through the assessment route that applies to your organization.`,
    default: (n) => `Readiness preparation ahead of independent ${n} assessment.`,
  },
};

export function supportLine(pillar: PillarSlug, entry: Pick<CatalogueEntry, "name" | "kind">): string {
  const set = ROLES[pillar];
  return (set[entry.kind] ?? set.default)(entry.name);
}

/** Shown when a catalogue entry has no single publisher. */
export const PUBLISHER_FALLBACK: Partial<Record<EntryKind, string>> = {
  service: "Not applicable (service area)",
  credential: "Varies by issuing body",
};
