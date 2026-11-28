import type { Pillar, PillarSlug } from "./types";

/**
 * Service pillars. Scope wording is deliberately neutral: the exact delivery
 * model (direct vs. partner) and any scheme-specific authorizations are still
 * being confirmed and must not be implied here. See docs/CONTENT-STATUS.md.
 */
export const PILLARS: Pillar[] = [
  {
    slug: "advisory",
    index: "01",
    name: "Advisory & implementation",
    tagline: "Design a system your people can actually run.",
    description:
      "We help leadership teams decide which standards and frameworks matter for their market, then design and embed the policies, processes, controls and evidence trails that make them work in daily operations.",
    engagements: [
      {
        title: "Applicability & roadmap",
        detail:
          "Map customer, contractual and regulatory demands to a prioritized program, so you invest in the obligations that move commercial outcomes first.",
      },
      {
        title: "Gap analysis",
        detail:
          "A clause-by-clause and control-by-control view of where current practice falls short, with effort, owners and dependencies attached.",
      },
      {
        title: "System design & implementation",
        detail:
          "Policies, procedures, risk methods, metrics and records designed around how your organization already works — not a generic document pack.",
      },
      {
        title: "Integrated management systems",
        detail:
          "One coherent system across quality, security, privacy, continuity and AI governance, avoiding duplicated audits and conflicting procedures.",
      },
    ],
    deliverables: [
      "Applicability assessment and scoped roadmap",
      "Gap register with prioritized remediation plan",
      "Documented management system and control set",
      "Evidence model and internal reporting cadence",
    ],
    goodFit: [
      "A customer or regulator has set a deadline",
      "Several frameworks overlap and teams are duplicating effort",
      "A previous program produced documents nobody follows",
    ],
    boundaries: [
      "Advisory work does not include issuing certificates or attestation reports.",
      "Where an engagement relates to a specific scheme, our role is confirmed in writing at proposal stage.",
    ],
  },
  {
    slug: "training",
    index: "02",
    name: "Training & capability building",
    tagline: "Leave expertise behind, not dependency.",
    description:
      "Structured learning for executives, implementers, internal auditors and practitioners, so the people who run the system understand the intent behind each requirement — and can keep it working after consultants leave.",
    engagements: [
      {
        title: "Leadership briefings",
        detail:
          "Concise sessions that give boards and executives what they need to set direction, accept risk and ask the right questions.",
      },
      {
        title: "Implementer & internal auditor programs",
        detail:
          "Role-based training that connects requirements to real procedures, records and audit evidence from your own environment.",
      },
      {
        title: "Model and framework training",
        detail:
          "Instruction on maturity models, privacy regimes, AI governance and delivery methods, tailored to the teams that apply them.",
      },
      {
        title: "Awareness at scale",
        detail:
          "Practical awareness content for the wider workforce, aligned to the behaviors your system depends on.",
      },
    ],
    deliverables: [
      "Role-based learning plan",
      "Workshops using your own processes as case material",
      "Practice exercises and knowledge checks",
      "Attendance and completion records for your evidence file",
    ],
    goodFit: [
      "You are building an internal audit or compliance function",
      "New regulation has changed what teams are accountable for",
      "Individuals are preparing for a professional credential",
    ],
    boundaries: [
      "Individual credentials are awarded by their own issuing bodies, not by Proincite.",
      "Accredited or licensed course status is stated per course only once confirmed.",
    ],
  },
  {
    slug: "audits-assessments",
    index: "03",
    name: "Audits & assessments",
    tagline: "Find the weaknesses before someone else does.",
    description:
      "Independent internal audits, readiness assessments, regulatory audits and technical testing — scoped to the decision the result must support, and reported so that owners can act on it.",
    engagements: [
      {
        title: "Internal & supplier audits",
        detail:
          "Objective audits against a management-system standard or control set, including second-party audits of critical suppliers.",
      },
      {
        title: "Readiness assessments",
        detail:
          "A realistic rehearsal of a certification audit, appraisal or attestation, so findings surface while there is still time to fix them.",
      },
      {
        title: "Regulatory assessments",
        detail:
          "Assessments connected to financial-sector, identity-ecosystem and data-protection requirements in India and other markets.",
      },
      {
        title: "Technical security testing",
        detail:
          "Vulnerability assessment and penetration testing of applications, infrastructure and cloud configurations.",
      },
    ],
    deliverables: [
      "Audit or assessment plan agreed with owners",
      "Findings graded by risk and audit consequence",
      "Root-cause view, not just a list of nonconformities",
      "Re-test or follow-up verification",
    ],
    goodFit: [
      "A certification audit or appraisal is on the calendar",
      "A regulator or customer requires an independent review",
      "You need assurance over a supplier or new acquisition",
    ],
    boundaries: [
      "Regulatory audits are offered only where the auditor eligibility rules for that regime are met; this is confirmed per engagement.",
      "Internal audit findings do not replace a certification body's decision.",
    ],
  },
  {
    slug: "certification-readiness",
    index: "04",
    name: "Certification & appraisal readiness",
    tagline: "Arrive at the audit with nothing to hide.",
    description:
      "End-to-end support for organizations seeking ISO management-system certification, CMMI appraisal, attestation reports or sector schemes — from choosing the right scheme and body to closing findings and sustaining the result.",
    engagements: [
      {
        title: "Scheme & body selection",
        detail:
          "Help choosing the right scheme, scope and an appropriately accredited or authorized certification body, appraiser or audit firm.",
      },
      {
        title: "Pre-assessment & mock audits",
        detail:
          "Structured rehearsals that test evidence, interviews and records under realistic audit conditions.",
      },
      {
        title: "Audit-day support",
        detail:
          "Coordination, evidence logistics and coaching for the people being interviewed — while the auditor remains fully independent.",
      },
      {
        title: "Findings closure & surveillance",
        detail:
          "Corrective-action planning after the audit and readiness for surveillance and recertification cycles.",
      },
    ],
    deliverables: [
      "Scheme comparison and recommended path",
      "Readiness score with remaining-gap list",
      "Evidence index mapped to requirements",
      "Corrective-action plan and surveillance calendar",
    ],
    goodFit: [
      "You need a certificate, appraisal result or report for a tender",
      "A prior audit produced major findings",
      "You are adding a second or third standard to an existing system",
    ],
    boundaries: [
      "ISO does not itself certify organizations; certificates are issued by independent certification bodies.",
      "Proincite does not issue certificates or appraisal ratings, and does not claim authorization for any specific scheme until it is confirmed.",
    ],
  },
];

export const PILLAR_BY_SLUG: Record<PillarSlug, Pillar> = Object.fromEntries(
  PILLARS.map((p) => [p.slug, p]),
) as Record<PillarSlug, Pillar>;

export function getPillar(slug: string): Pillar | undefined {
  return PILLARS.find((p) => p.slug === slug);
}
