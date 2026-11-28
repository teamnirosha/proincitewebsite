/**
 * Enquiry validation — pure and framework-free so the same rules can run in
 * the browser now and in a future server action / route handler (Supabase or
 * n8n draft ingestion). Never trust client validation alone on the server.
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

export const LIMITS = { name: 120, organization: 160, role: 120, message: 4000, messageMin: 20 } as const;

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
  else if (!EMAIL_RE.test(input.email.trim())) e.email = "Enter an email address in the format name@company.com.";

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
