import { SOURCES } from "./sources";
import type { InsightCard } from "@/lib/insight-cards";
import type { SourceRef } from "./types";

export interface InsightSection {
  heading: string;
  paragraphs: string[];
}

export interface Insight {
  slug: string;
  title: string;
  /** Short label for breadcrumbs and the browser title (≤ 48 characters). */
  shortTitle: string;
  /** Search description, 140–160 characters. */
  metaDescription: string;
  dek: string;
  category: string;
  /** ISO date. Shown as "Last reviewed". */
  reviewed: string;
  readingMinutes: number;
  sections: InsightSection[];
  sources: SourceRef[];
  relatedEntries: string[];
}

export const INSIGHTS: Insight[] = [
  {
    slug: "certification-attestation-appraisal",
    title: "Certification, attestation, appraisal: know what you are being asked for",
    shortTitle: "Certification vs Attestation vs Appraisal",
    metaDescription:
      "Certification, attestation and appraisal mean different issuers, processes and claims. How to tell which one a customer questionnaire is really asking for.",
    dek: "Procurement questionnaires use “certified” for almost everything. The words matter, because each one implies a different issuer, a different process and a different claim you are allowed to make.",
    category: "Field guide",
    reviewed: "2026-11-27",
    readingMinutes: 5,
    sections: [
      {
        heading: "Why the vocabulary matters",
        paragraphs: [
          "When a customer asks whether you are “certified”, the honest answer depends on what they actually need. A management-system certificate, an auditor's attestation report, a maturity appraisal result and a person's professional credential are four different things. Treating them as interchangeable leads to programs that answer the wrong question — and to marketing claims that do not survive scrutiny.",
          "This guide sets out the distinctions we use across the Proincite knowledge hub. It is orientation, not legal advice; the rules of each scheme are set by its owner and change over time.",
        ],
      },
      {
        heading: "ISO publishes standards. It does not certify organizations.",
        paragraphs: [
          "ISO states that it does not perform certification or issue certificates. Organizations are certified to ISO management-system standards by independent certification bodies, which are typically accredited by a national accreditation body. If a certificate is questioned, the certification body that issued it — not ISO — is the right point of contact.",
          "In practice, this means the useful questions about an ISO certificate are: which body issued it, under which accreditation, for which scope and sites, and is it current?",
        ],
      },
      {
        heading: "Not every ISO standard can be certified",
        paragraphs: [
          "Many ISO documents are guidelines rather than requirements. ISO 26000 on social responsibility is the clearest example: ISO describes it as providing guidance rather than requirements, and has stated that it cannot be certified to. A claim of “ISO 26000 certification” should be treated as misleading.",
          "Guidance standards remain valuable. They shape how a system is designed, and they often sit beside a certifiable standard — but they do not, on their own, produce a certificate.",
        ],
      },
      {
        heading: "Laws are complied with, not certified",
        paragraphs: [
          "Data-protection laws, sector regulations and supervisory directions create obligations. Compliance is demonstrated through governance, controls and records, and is tested through regulator examinations, mandated audits or independent assessments. A third-party badge does not discharge a legal duty.",
        ],
      },
      {
        heading: "Appraisals rate organizations; credentials belong to people",
        paragraphs: [
          "CMMI is a useful illustration. Organizations engage a Certified CMMI Lead Appraiser, working through a CMMI Institute partner, to determine their capability or maturity level against the model. That appraisal result belongs to the organization and the scope appraised.",
          "Separately, individuals hold CMMI credentials — the lead appraiser certification is itself awarded to a person. An employee's credential says nothing about the organization's maturity level, and an organization's appraisal result says nothing about any individual's qualifications.",
        ],
      },
      {
        heading: "Attestation reports are not certificates",
        paragraphs: [
          "Some of the most requested assurance documents in the US market are attestation reports, in which an independent auditor reports on the design and, often, the operating effectiveness of controls. They are read by customers and their auditors in full, including any exceptions, rather than displayed as a pass/fail badge.",
        ],
      },
      {
        heading: "A short checklist before you commit to a program",
        paragraphs: [
          "Identify the exact document or scheme being requested and its current edition. Confirm who issues the outcome — a certification body, a licensed appraiser, an audit firm, a regulator or a credentialing body. Agree the scope with the requester before you start. And word your public claims to match exactly what was issued.",
        ],
      },
    ],
    sources: [
      SOURCES.isoCertification,
      SOURCES.isoHelpCertification,
      SOURCES.iso26000,
      SOURCES.iso26000News,
      SOURCES.cmmiLeadAppraiser,
    ],
    relatedEntries: ["iso-iec-27001", "iso-26000", "cmmi", "cmmi-credentials", "soc-reports", "dpdp-act"],
  },
];

/** Topics in the editorial pipeline. Listed transparently; not yet published. */
export const FORTHCOMING_TOPICS: {
  title: string;
  area: string;
  /** Slug of a published Supabase post that covers this topic; hides it from the pipeline once live. */
  coveredBy?: string;
}[] = [
  { title: "Operationalizing India's DPDP Act alongside an existing ISMS", area: "Privacy" },
  { title: "ISO/IEC 42001 and the NIST AI RMF: using both without duplicating work", area: "AI governance" },
  {
    title: "Preparing for a first SOC 2 examination as an Indian service provider",
    area: "Information security",
    coveredBy: "soc-2-report-not-a-certificate",
  },
  { title: "Choosing an accredited certification body: questions worth asking", area: "Certification readiness" },
  { title: "Integrated management systems: one set of procedures, several standards", area: "Quality & service" },
  { title: "What CMMI AIM adds for organizations already using CMMI", area: "Process maturity" },
];

export function getInsight(slug: string): Insight | undefined {
  return INSIGHTS.find((i) => i.slug === slug);
}

/** Static field guides in the shared card shape used by /insights and the homepage. */
export function insightCards(): InsightCard[] {
  return INSIGHTS.map((i) => ({
    slug: i.slug,
    title: i.title,
    dek: i.dek,
    category: i.category,
    readingMinutes: i.readingMinutes,
    date: i.reviewed,
    dateLabel: "Reviewed",
    source: "guide",
    href: `/insights/${i.slug}`,
  }));
}
