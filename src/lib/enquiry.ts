/**
 * Enquiry validation and cleaning — pure and framework-free so the same rules
 * run in the browser (EnquiryForm) and on the server (POST /api/enquiry).
 * Never trust client validation alone on the server.
 */
export const COUNTRIES = ["India", "United States", "Other"] as const;
export const INTERESTS = [
  "Advisory & implementation",
  "Training & capability building",
  "Audits & assessments",
  "Certification & appraisal readiness",
  "Not sure yet",
] as const;
export const TIMELINES = ["Within 3 months", "3–6 months", "6–12 months", "Exploring"] as const;

export interface EnquiryInput {
  name: string;
  email: string;
  organization: string;
  role: string;
  country: string;
  interests: string[];
  timeline: string;
  message: string;
  consent: boolean;
  /** Honeypot — must stay empty. */
  website: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export const LIMITS = { name: 120, email: 254, organization: 160, role: 120, message: 4000, messageMin: 20 } as const;

// Pragmatic email check; final verification happens by replying.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const e: EnquiryErrors = {};
  const name = input.name.trim();
  const org = input.organization.trim();
  const msg = input.message.trim();

  if (!name) e.name = "Enter your name.";
  else if (name.length > LIMITS.name) e.name = `Use ${LIMITS.name} characters or fewer.`;

  if (!input.email.trim()) e.email = "Enter your work email address.";
  else if (input.email.trim().length > LIMITS.email || !EMAIL_RE.test(input.email.trim())) e.email = "Enter an email address in the format name@company.com.";

  if (!org) e.organization = "Enter your organization's name.";
  else if (org.length > LIMITS.organization) e.organization = `Use ${LIMITS.organization} characters or fewer.`;

  if (input.role.trim().length > LIMITS.role) e.role = `Use ${LIMITS.role} characters or fewer.`;

  if (!(COUNTRIES as readonly string[]).includes(input.country)) e.country = "Select where you are based.";

  if (input.interests.length === 0) e.interests = "Select at least one area, or “Not sure yet”.";
  else if (input.interests.some((i) => !(INTERESTS as readonly string[]).includes(i))) e.interests = "Select from the listed areas.";

  if (input.timeline && !(TIMELINES as readonly string[]).includes(input.timeline)) e.timeline = "Select a timeline from the list.";

  if (!msg) e.message = "Tell us briefly what you need help with.";
  else if (msg.length < LIMITS.messageMin) e.message = `Add a little more detail (at least ${LIMITS.messageMin} characters).`;
  else if (msg.length > LIMITS.message) e.message = `Use ${LIMITS.message} characters or fewer.`;

  if (!input.consent) e.consent = "Confirm that we may use these details to respond to your enquiry.";

  if (input.website) e.website = "Invalid submission.";

  return e;
}

/** Max accepted request body, in bytes. A full form is well under 10 KB. */
export const MAX_BODY_BYTES = 16_384;

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/** Client-generated id that makes retries of one submission idempotent. */
export function normalizeSubmissionId(value: unknown): string | null {
  return typeof value === "string" && UUID_RE.test(value.trim()) ? value.trim().toLowerCase() : null;
}

/**
 * The site path the form was sent from, e.g. "/contact". Only same-site paths
 * are kept (no origin, query string or fragment), so nothing identifying or
 * attacker-chosen beyond a short path is stored.
 */
export function normalizeSourcePage(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const v = value.trim();
  if (!v.startsWith("/") || v.startsWith("//")) return null;
  const path = v.split(/[?#]/)[0];
  if (path.length > 200 || !/^\/[A-Za-z0-9\-._~/%]*$/.test(path)) return null;
  return path;
}

/** Removes control characters (keeping newlines and tabs in multi-line text) and trims. */
export function cleanText(value: unknown, multiline = false): string {
  if (typeof value !== "string") return "";
  const stripped = multiline
    ? value.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    : value.replace(/[\u0000-\u001F\u007F]/g, " ");
  return stripped.trim();
}

/** Builds a typed, cleaned EnquiryInput from an untrusted JSON body. */
export function enquiryFromBody(body: Record<string, unknown>): EnquiryInput {
  return {
    name: cleanText(body.name),
    email: cleanText(body.email).toLowerCase(),
    organization: cleanText(body.organization),
    role: cleanText(body.role),
    country: cleanText(body.country),
    interests: Array.isArray(body.interests)
      ? [...new Set(body.interests.filter((x): x is string => typeof x === "string").map((x) => cleanText(x)))]
      : [],
    timeline: cleanText(body.timeline),
    message: cleanText(body.message, true),
    consent: body.consent === true,
    website: typeof body.website === "string" ? body.website : "",
  };
}

/** Row written to `enquiries`; only fields the visitor submitted plus submission metadata. */
export function enquiryRow(input: EnquiryInput, meta: { sourcePage: string | null; submissionId: string | null }) {
  return {
    name: input.name,
    email: input.email,
    organization: input.organization,
    role: input.role || null,
    country: input.country,
    interests: input.interests,
    timeline: input.timeline || null,
    message: input.message,
    consent: input.consent,
    source_page: meta.sourcePage,
    submission_id: meta.submissionId,
  };
}
