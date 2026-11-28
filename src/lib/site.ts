/**
 * Site-wide configuration. Only confirmed facts belong here.
 * Contact channels, address and social profiles are intentionally absent until
 * the business confirms them — do not add placeholders that look real.
 */
export const SITE = {
  name: "Proincite Consulting",
  shortName: "Proincite",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://proincite.com").replace(/\/$/, ""),
  description:
    "Proincite Consulting advises organizations in India and the United States on standards, certification readiness, audits, assessments and training across information security, privacy, AI governance, quality and process maturity.",
  markets: ["India", "United States"] as const,
  locale: "en_US",
  /** Updated manually each year — avoids non-deterministic Date() during prerender. */
  copyrightYear: 2026,
} as const;

/**
 * Indexing guard: only production deployments may be indexed. Set
 * ALLOW_INDEXING=true explicitly on the production Vercel environment once the
 * site is approved for launch.
 */
export const ALLOW_INDEXING = process.env.ALLOW_INDEXING === "true";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/standards", label: "Standards & Certifications" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
] as const;

/** Active-section test for navigation: "/" matches only the homepage. */
export const isActivePath = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export const absoluteUrl = (path = "/") => `${SITE.url}${path === "/" ? "" : path}`;
