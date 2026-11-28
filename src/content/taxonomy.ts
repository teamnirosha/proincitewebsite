import type { Domain, DomainSlug, EntryKind, KindInfo } from "./types";

export const KINDS: KindInfo[] = [
  {
    kind: "certifiable-standard",
    label: "Certifiable standard",
    definition:
      "A requirements standard against which an independent, typically accredited, certification body can audit and certify an organization.",
    outcome: "A certificate issued by a certification body — not by the standard's publisher.",
    decidedBy: "Ask which certification body will audit you, and who accredits that body in your market.",
  },
  {
    kind: "guidance",
    label: "Guidance",
    definition:
      "A guideline or code of practice that informs how you design or improve a system. It is not written to be certified against on its own.",
    outcome: "Better-designed controls and practices; no standalone certificate.",
    decidedBy: "Nobody certifies it. Ask how it will be applied and which certifiable standard it supports.",
  },
  {
    kind: "regulation",
    label: "Law or regulation",
    definition:
      "Legal or supervisory obligations set by a legislature or regulator. Compliance is demonstrated, assessed or examined — not certified.",
    outcome: "Evidence of compliance and, where required, audit or assessment reports for the regulator.",
    decidedBy: "The regulator, and ultimately the courts. Ask which authority enforces it and what evidence it expects.",
  },
  {
    kind: "framework",
    label: "Framework",
    definition:
      "A structured set of practices or controls used to organize a program. Adoption is usually voluntary unless a contract or regulator mandates it.",
    outcome: "A coherent operating model, gap analysis or maturity baseline.",
    decidedBy: "Usually you, through self-assessment. Ask whether a customer or contract requires a specific validation route.",
  },
  {
    kind: "attestation",
    label: "Attestation",
    definition:
      "An independent auditor's report on controls, issued under professional attestation standards rather than as a certificate.",
    outcome: "An attestation report for customers and their auditors.",
    decidedBy: "A licensed audit firm. Ask which criteria the auditor reports against and which period the report covers.",
  },
  {
    kind: "appraisal",
    label: "Appraisal or assessment scheme",
    definition:
      "A scheme in which an authorized appraiser or assessor rates an organization's practices against a model or catalogue.",
    outcome: "A rating, label or appraisal result under the scheme's own rules.",
    decidedBy: "An authorized appraiser or the scheme owner. Ask who is authorized and what the rating or label means.",
  },
  {
    kind: "program",
    label: "Program",
    definition:
      "A government or industry program with its own eligibility rules, assessors and status decisions.",
    outcome: "A program-defined status, authorization or level.",
    decidedBy: "The program owner, often after third-party assessment. Ask for the eligibility rules and status categories.",
  },
  {
    kind: "credential",
    label: "Individual credential",
    definition:
      "A qualification held by a person, not an organization, typically earned through training and examination.",
    outcome: "A personal credential for the individual who earns it.",
    decidedBy: "The issuing body, for one person. Ask who issues it and whether it requires renewal.",
  },
  {
    kind: "service",
    label: "Service area",
    definition: "A type of engagement or practice area rather than a published standard.",
    outcome: "A defined consulting, testing or managed-service deliverable.",
    decidedBy: "Not applicable: a service area describes work, not a result someone grants.",
  },
];

export const KIND_BY_ID: Record<EntryKind, KindInfo> = Object.fromEntries(
  KINDS.map((k) => [k.kind, k]),
) as Record<EntryKind, KindInfo>;

export const DOMAINS: Domain[] = [
  {
    slug: "information-security",
    name: "Information security & cyber assurance",
    short: "Information security",
    description:
      "Management systems, control frameworks, attestation reports and technical testing that show customers and regulators how information is protected.",
  },
  {
    slug: "privacy",
    name: "Privacy & data protection",
    short: "Privacy",
    description:
      "Data-protection laws across India, the United States and other markets, and the management-system standards used to operationalize them.",
  },
  {
    slug: "ai-governance",
    name: "AI governance",
    short: "AI governance",
    description:
      "Emerging management-system standards, risk frameworks and maturity models for organizations that build, buy or deploy AI.",
  },
  {
    slug: "process-maturity",
    name: "Process maturity & appraisals",
    short: "Process maturity",
    description:
      "Capability and maturity models — and the appraisal schemes behind them — for engineering, services, testing and delivery organizations.",
  },
  {
    slug: "quality-service",
    name: "Quality & service management",
    short: "Quality & service",
    description:
      "Quality, IT service and asset management systems, and the process-improvement practice that makes them work day to day.",
  },
  {
    slug: "risk-continuity",
    name: "Risk, compliance & continuity",
    short: "Risk & continuity",
    description:
      "Enterprise risk, compliance management and business continuity — the disciplines that connect individual standards into one resilience posture.",
  },
  {
    slug: "sustainability-safety",
    name: "Sustainability, ESG & safety",
    short: "ESG & safety",
    description:
      "Environmental, occupational health and safety, and social-responsibility topics, including guidance that is deliberately not certifiable.",
  },
  {
    slug: "sector-supply-chain",
    name: "Sector & supply-chain schemes",
    short: "Sector schemes",
    description:
      "Requirements specific to medical devices, food, automotive, industrial automation, financial messaging, healthcare and defense supply chains.",
  },
  {
    slug: "india-regulatory",
    name: "Indian regulatory assessments",
    short: "India regulatory",
    description:
      "Audits and assessments connected to Indian financial-sector and identity-ecosystem regulators.",
  },
  {
    slug: "international-regulatory",
    name: "International regulatory regimes",
    short: "International regulatory",
    description:
      "European and other cross-border regimes that increasingly reach Indian and US organizations through their customers and supply chains.",
  },
  {
    slug: "professional-capability",
    name: "Professional capability & credentials",
    short: "Professional capability",
    description:
      "Individual credentials and training paths that build in-house capability for project delivery, improvement and accessibility.",
  },
];

export const DOMAIN_BY_SLUG: Record<DomainSlug, Domain> = Object.fromEntries(
  DOMAINS.map((d) => [d.slug, d]),
) as Record<DomainSlug, Domain>;
