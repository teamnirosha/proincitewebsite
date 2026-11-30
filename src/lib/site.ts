/**
 * Site-wide configuration. Only confirmed facts belong here.
 * Address and social profiles are intentionally absent until the business
 * confirms them — do not add placeholders that look real. The phone number in
 * CONTACT is confirmed; its country code is configurable (see below).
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
 * Confirmed business phone number (national format, as supplied by Proincite).
 * The country calling code has NOT been confirmed: "91" (India) is an
 * assumption. Set NEXT_PUBLIC_CONTACT_COUNTRY_CODE (digits only) once it is
 * confirmed; tel: and WhatsApp links are built from it.
 */
const PHONE_NATIONAL = "9849023732";
const PHONE_COUNTRY_CODE = (process.env.NEXT_PUBLIC_CONTACT_COUNTRY_CODE ?? "91").replace(/[^0-9]/g, "") || "91";

export const CONTACT = {
  phoneNational: PHONE_NATIONAL,
  /** Shown on the page: the number as supplied, grouped for readability. */
  phoneDisplay: `${PHONE_NATIONAL.slice(0, 5)} ${PHONE_NATIONAL.slice(5)}`,
  countryCode: PHONE_COUNTRY_CODE,
  /** E.164 form used for tel: links. */
  phoneE164: `+${PHONE_COUNTRY_CODE}${PHONE_NATIONAL}`,
  telHref: `tel:+${PHONE_COUNTRY_CODE}${PHONE_NATIONAL}`,
  /** WhatsApp click-to-chat link (international number, digits only). */
  whatsappHref: `https://wa.me/${PHONE_COUNTRY_CODE}${PHONE_NATIONAL}`,
} as const;

/**
 * Indexing guard: strictly disabled right now across all environments.
 */
export const ALLOW_INDEXING = false;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/standards", label: "Standards" },
  { href: "/blog", label: "Blog" },
  { href: "/latest-updates", label: "Latest Updates" },
] as const;

/** Active-section test for navigation: "/" matches only the homepage. */
export const isActivePath = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export const absoluteUrl = (path = "/") => `${SITE.url}${path === "/" ? "" : path}`;
