/**
 * Photography library and image slots.
 *
 * All visuals are custom cinematic architectural and executive-environment
 * images created for Proincite Consulting, stored in WebP and AVIF formats
 * in public/images/ with Next.js automatic AVIF/WebP negotiation.
 */
export interface Photo {
  src: string;
  width: number;
  height: number;
  title: string;
  creator: string;
  license: "Proincite Original";
  licenseUrl: string;
  sourceUrl: string;
  changes: string;
  note?: string;
}

export const PHOTOS = {
  heroPanoramic: {
    src: "/images/hero-panoramic.webp",
    width: 1376,
    height: 768,
    title: "Twilight executive sky-lobby overlooking financial district",
    creator: "Proincite Studio",
    license: "Proincite Original",
    licenseUrl: "",
    sourceUrl: "",
    changes: "Generated custom panoramic visual; encoded to WebP and AVIF.",
  },
  approachCorridor: {
    src: "/images/approach-corridor.webp",
    width: 1376,
    height: 768,
    title: "Architectural glass strategy corridor at dusk",
    creator: "Proincite Studio",
    license: "Proincite Original",
    licenseUrl: "",
    sourceUrl: "",
    changes: "Generated custom architectural visual; encoded to WebP and AVIF.",
  },
  ctaAtrium: {
    src: "/images/cta-atrium.webp",
    width: 1376,
    height: 768,
    title: "Luminous multi-story corporate glass atrium at twilight",
    creator: "Proincite Studio",
    license: "Proincite Original",
    licenseUrl: "",
    sourceUrl: "",
    changes: "Generated custom architectural visual; encoded to WebP and AVIF.",
  },
  editorialAtrium: {
    src: "/images/editorial-atrium.webp",
    width: 896,
    height: 1200,
    title: "Contemporary corporate tower atrium ceiling geometry",
    creator: "Proincite Studio",
    license: "Proincite Original",
    licenseUrl: "",
    sourceUrl: "",
    changes: "Generated custom editorial visual; encoded to WebP and AVIF.",
  },
  pillarAdvisory: {
    src: "/images/pillar-advisory.webp",
    width: 1200,
    height: 896,
    title: "Executive boardroom overlooking twilight skyline",
    creator: "Proincite Studio",
    license: "Proincite Original",
    licenseUrl: "",
    sourceUrl: "",
    changes: "Generated custom interior visual; encoded to WebP and AVIF.",
  },
  pillarTraining: {
    src: "/images/pillar-training.webp",
    width: 1200,
    height: 896,
    title: "Executive briefing theater and seminar room",
    creator: "Proincite Studio",
    license: "Proincite Original",
    licenseUrl: "",
    sourceUrl: "",
    changes: "Generated custom interior visual; encoded to WebP and AVIF.",
  },
  pillarAudits: {
    src: "/images/pillar-audits.webp",
    width: 1200,
    height: 896,
    title: "Limestone and glass architectural colonnade at twilight",
    creator: "Proincite Studio",
    license: "Proincite Original",
    licenseUrl: "",
    sourceUrl: "",
    changes: "Generated custom architectural visual; encoded to WebP and AVIF.",
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

export interface MediaSlot {
  photo: PhotoKey | null;
  /** CSS object-position. */
  position: string;
  brief: string;
}

/** Where each photo is used, with its crop. */
export const MEDIA = {
  heroBackdrop: { photo: "heroPanoramic", position: "60% 50%", brief: "Hero — seamless twilight sky-lobby & skyline." },
  approachBackdrop: { photo: "approachCorridor", position: "55% 50%", brief: "Approach band — dark architectural glass corridor." },
  ctaBackdrop: { photo: "ctaAtrium", position: "58% 45%", brief: "Closing CTA — luminous corporate glass atrium." },
  contextEditorial: { photo: "editorialAtrium", position: "50% 50%", brief: "Homepage context — framed architectural detail." },
  pillarAdvisory: { photo: "pillarAdvisory", position: "50% 55%", brief: "Advisory pillar thumbnail." },
  pillarTraining: { photo: "pillarTraining", position: "50% 55%", brief: "Training pillar thumbnail." },
  pillarAudits: { photo: "pillarAudits", position: "55% 50%", brief: "Audits pillar thumbnail." },
  pillarCertification: { photo: "heroPanoramic", position: "68% 40%", brief: "Certification readiness pillar thumbnail." },
  headerServices: { photo: "approachCorridor", position: "60% 50%", brief: "Services page header." },
  headerStandards: { photo: "editorialAtrium", position: "50% 38%", brief: "Standards & knowledge hub header." },
  headerInsights: { photo: "pillarAudits", position: "62% 50%", brief: "Insights header." },
  headerBlog: { photo: "editorialAtrium", position: "55% 45%", brief: "Blog listing header." },
  headerAbout: { photo: "ctaAtrium", position: "68% 42%", brief: "About header." },
  headerContact: { photo: "heroPanoramic", position: "75% 45%", brief: "Contact header." },
  editorialFacade: { photo: "pillarAdvisory", position: "50% 50%", brief: "Services — delivery model figure." },
  editorialStair: { photo: "editorialAtrium", position: "50% 50%", brief: "About — company profile figure." },
} satisfies Record<string, MediaSlot>;

export type MediaKey = keyof typeof MEDIA;

export const PILLAR_MEDIA = {
  advisory: "pillarAdvisory",
  training: "pillarTraining",
  "audits-assessments": "pillarAudits",
  "certification-readiness": "pillarCertification",
} as const satisfies Record<string, MediaKey>;
