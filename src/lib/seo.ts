import type { Metadata } from "next";
import { SITE, absoluteUrl } from "./site";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  /** Set for pages that should never be indexed (e.g. previews). */
  noindex?: boolean;
  type?: "website" | "article";
}

/** Page-level metadata with canonical URL and Open Graph/Twitter mirrors. */
export function pageMetadata({ title, description, path, noindex, type = "website" }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: SITE.name,
      locale: SITE.locale,
    },
    twitter: { card: "summary_large_image", title, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export interface Crumb {
  name: string;
  path: string;
}

/**
 * Organization schema limited to visible, confirmed facts. No address,
 * contact point, ratings or sameAs until confirmed — see docs/CONTENT-STATUS.md.
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/brand/proincite-mark.svg`,
    description: SITE.description,
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United States" },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    publisher: { "@id": `${SITE.url}/#organization` },
    inLanguage: "en",
  };
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** Serialize JSON-LD safely (escapes `<` to prevent script-injection breakouts). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
