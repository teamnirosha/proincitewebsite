/**
 * Full-depth content for catalogue entries whose context, applicability and
 * scope live in entry-briefs.ts. Each domain file supplies the remaining
 * sections rendered on /standards/[slug].
 *
 * Rules: original wording; stable, publicly documented facts only; anything
 * that changes by edition, version or circular tells the reader to confirm the
 * current position. Respect each entry's `kind`: guidance, frameworks, laws,
 * attestations, appraisals and individual credentials are never described as
 * organizational certifications. Proincite prepares and advises; it never
 * certifies, accredits or issues anything.
 */
export interface EntryDepth {
  /** First-principles explanation: the theory the subject rests on. */
  foundation: string;
  /** How the document, law, scheme or service is organized (3–6 rows). */
  structure: { label: string; detail: string }[];
  /** Typical artifacts produced when implementing or preparing (4–6). */
  deliverables: string[];
  /** How an engagement typically runs, step by step (4–5 steps). */
  approach: { title: string; detail: string }[];
  /** What the organization can demonstrate afterwards (2–4). */
  outcomes: string[];
  /** Extra scope bullets appended to the brief's keyFocus. */
  moreFocus?: string[];
}
