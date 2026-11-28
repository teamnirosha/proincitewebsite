import type { SourceRef } from "./types";

/**
 * Official sources the editorial team has actually checked. Every "reviewed"
 * claim on the site must trace back to one of these. Update `reviewed` dates
 * when re-checking; see docs/SOURCES.md for the review log.
 */
export const SOURCES = {
  isoCertification: {
    label: "ISO — Certification (iso.org)",
    url: "https://www.iso.org/certification.html",
    reviewed: "2026-11-27",
  },
  isoHelpCertification: {
    label: "ISO Help Centre — Does ISO carry out certification?",
    url: "https://help.iso.org/en/articles/375995-does-iso-carry-out-certification",
    reviewed: "2026-11-27",
  },
  iso26000: {
    label: "ISO 26000 — Social responsibility (iso.org)",
    url: "https://www.iso.org/iso-26000-social-responsibility.html",
    reviewed: "2026-11-27",
  },
  iso26000News: {
    label: "ISO news (2010) — No certification to ISO 26000",
    url: "https://www.iso.org/news/2010/11/Ref1378.html",
    reviewed: "2026-11-27",
  },
  cmmiInstitute: {
    label: "CMMI Institute (ISACA)",
    url: "https://cmmiinstitute.com/",
    reviewed: "2026-11-27",
  },
  cmmiLeadAppraiser: {
    label: "CMMI Institute — Certified CMMI Lead Appraiser",
    url: "https://cmmiinstitute.com/learning/certifications/partner/first-time-la",
    reviewed: "2026-11-27",
  },
  cmmiAim: {
    label: "ISACA press release (15 July 2026) — CMMI AIM",
    url: "https://www.isaca.org/about-us/newsroom/press-releases/2026/cmmi-institute-launches-new-ai-maturity-aim-model",
    reviewed: "2026-11-27",
  },
} satisfies Record<string, SourceRef>;
