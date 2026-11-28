import { KIND_BY_ID } from "./taxonomy";
import type { CatalogueEntry, EntryKind } from "./types";

/**
 * Search titles and descriptions for /standards/[slug].
 * Titles: built as "Name: Subject" when that fits the 48-character budget
 * (the layout appends " | Proincite"), otherwise taken from TITLES.
 * Descriptions: the entry summary plus a kind-specific sentence, aiming for
 * 140–160 characters; summaries that cannot fit are written in DESCRIPTIONS.
 */
const TITLE_BUDGET = 48;

const TAILS: Record<EntryKind, string[]> = {
  "certifiable-standard": [
    " Requirements, structure and the route to certification, explained.",
    " Its structure and the route to independent certification.",
    " How certification works.",
  ],
  guidance: [" Guidance rather than a certification target, and how to apply it.", " What it is and how to apply it.", " How to apply it."],
  regulation: [" Who it applies to, the core obligations and how to prepare.", " Who it applies to and how to prepare.", " How to prepare."],
  framework: [" How it is structured and how organizations adopt it.", " How it is structured and adopted.", " How to adopt it."],
  attestation: [" Who issues the report and how to prepare for it.", " How to prepare."],
  appraisal: [" How the assessment works, who performs it and how to prepare.", " How the assessment works and how to prepare.", " How to prepare."],
  program: [" Eligibility, the assessment route and how to prepare.", " The assessment route and how to prepare.", " How to prepare."],
  credential: [" Who issues it, what it covers and how to prepare.", " Who issues it and how to prepare.", " How to prepare."],
  service: [" Scope, method and outcomes of the engagement.", " Scope and method.", " How it works."],
};

const TITLES: Record<string, string> = {
  "iso-iec-27001": "ISO/IEC 27001: Information Security (ISMS)",
  "iso-iec-27017": "ISO/IEC 27017: Cloud Security Controls",
  "iso-iec-27018": "ISO/IEC 27018: Personal Data in Public Cloud",
  "soc-reports": "SOC 1, SOC 2 & SOC 3 Reports Explained",
  cobit: "COBIT: Enterprise IT Governance Framework",
  cmmc: "CMMC: DoD Cybersecurity Maturity Model",
  "csa-star": "CSA STAR: Cloud Security Assurance Registry",
  vapt: "VAPT: Vulnerability Assessment & Pen Testing",
  "independent-security-audits": "Independent Internal & Supplier Security Audits",
  vciso: "vCISO: Virtual CISO Security Leadership",
  "dpdp-act": "DPDP Act 2023: India's Data Protection Law",
  "iso-iec-27701": "ISO/IEC 27701: Privacy Information Management",
  gdpr: "GDPR: EU General Data Protection Regulation",
  "ccpa-cpra": "CCPA / CPRA: California Consumer Privacy Law",
  "ny-shield": "NY SHIELD Act: Data Security & Breach Notice",
  hipaa: "HIPAA: US Health Information Privacy & Security",
  "philippines-dpa": "Philippines Data Privacy Act (RA 10173)",
  "middle-east-pdpl": "PDPL in the UAE, Saudi Arabia and Qatar",
  "sama-cybersecurity": "SAMA Cyber Security Framework (Saudi Arabia)",
  "uae-information-assurance": "UAE Information Assurance Standards (NESA)",
  "iso-iec-42001": "ISO/IEC 42001: AI Management Systems",
  "cmmi-aim": "CMMI AIM: AI Maturity Model and Appraisal",
  cmmi: "CMMI: Capability Maturity Model Integration",
  "cmmi-credentials": "CMMI Lead Appraiser & Practitioner Credentials",
  "iso-iec-20000-1": "ISO/IEC 20000-1: IT Service Management",
  "process-improvement": "Service & Process Improvement Advisory",
  "helpdesk-advisory": "Helpdesk & Service Desk Process Advisory",
  "application-testing": "Application Testing Strategy Advisory",
  "it-program-advisory": "IT Program Governance Advisory",
  "iso-22301": "ISO 22301: Business Continuity Management",
  "iso-19600": "ISO 19600: Withdrawn Compliance Guidance",
  "iso-14001": "ISO 14001: Environmental Management Systems",
  "iso-45001": "ISO 45001: Occupational Health & Safety",
  "iso-26000": "ISO 26000: Social Responsibility Guidance",
  "esg-assessment": "ESG Readiness Assessment",
  "iso-13485": "ISO 13485: Medical Device Quality Management",
  "iatf-16949": "IATF 16949: Automotive Quality Management",
  tisax: "TISAX: Automotive Information Security Labels",
  "iec-62443": "IEC 62443: Industrial Control System Security",
  "iso-28000": "ISO 28000: Security & Resilience Management",
  "iso-28001": "ISO 28001: Supply-Chain Security Practices",
  "swift-cscf": "Swift CSCF: Customer Security Controls",
  "uidai-audits": "UIDAI Audits for AUA, KUA & ASA (Aadhaar)",
  "rbi-audits": "RBI IT & Cybersecurity Audits for Banks",
  "sebi-audits": "SEBI CSCRF & System Audits",
  "irdai-audits": "IRDAI Information & Cybersecurity Audits",
  "nabard-audits": "NABARD Security Audits for RRBs & Co-op Banks",
  "npci-audits": "NPCI Audits for UPI & Payment Participants",
  nis2: "NIS2 Directive: EU Cybersecurity Obligations",
  dora: "DORA: EU Digital Operational Resilience Act",
  "iso-27001-training": "ISO/IEC 27001 Implementer & Auditor Training",
  "six-sigma": "Six Sigma: DMAIC Method and Belt Credentials",
  "iaap-credentials": "IAAP CPACC, WAS & CPWA Accessibility Credentials",
};

/** Hand-written where the summary is too long or too short to compose cleanly. */
const DESCRIPTIONS: Record<string, string> = {
  vciso:
    "Fractional security leadership: strategy, policy, the control roadmap and board reporting, for organizations not yet ready for a full-time CISO hire.",
  "dpdp-act":
    "India's Digital Personal Data Protection Act, 2023: who counts as a data fiduciary, the core obligations, the DPDP Rules timeline and how to prepare.",
  "iso-iec-27701":
    "ISO/IEC 27701 privacy information management: how the standard structures privacy governance, its link to ISO/IEC 27001, and the route to certification.",
  cmmi:
    "CMMI explained: how appraisals led by certified lead appraisers assign capability and maturity levels, and how an organization prepares for one.",
  "cmmi-credentials":
    "CMMI credentials are held by people, not organizations. What a Certified CMMI Lead Appraiser and other roles may do, and how each credential is earned.",
  "iso-iec-20000-1":
    "ISO/IEC 20000-1 sets requirements for a service management system that plans, delivers and improves IT services. Structure and route to certification.",
  "it-program-advisory":
    "Independent advice on governance, risk and delivery discipline for large technology programs, from business case and vendors to go-live readiness.",
  "iso-22000":
    "ISO 22000 food safety management: prerequisite programs, HACCP-based hazard control and traceability, how it relates to FSSC 22000, and certification.",
  "sebi-audits":
    "SEBI's Cybersecurity and Cyber Resilience Framework (CSCRF) and system audits: which regulated entities they cover, core requirements and how to prepare.",
};

export function entryMetaTitle(e: CatalogueEntry): string {
  if (TITLES[e.slug]) return TITLES[e.slug];
  const composed = `${e.name}: ${e.subject}`;
  return composed.length <= TITLE_BUDGET ? composed : e.name;
}

export function entryMetaDescription(e: CatalogueEntry): string {
  if (DESCRIPTIONS[e.slug]) return DESCRIPTIONS[e.slug];
  const base = e.summary.trim();
  if (base.length >= 140) return base;
  for (const tail of TAILS[e.kind]) {
    const d = base + tail;
    if (d.length <= 160) return d;
  }
  return `${base} ${KIND_BY_ID[e.kind].label}.`;
}
