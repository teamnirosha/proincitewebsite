import { MediaSlot } from "@/components/art/MediaSlot";
import type { ReactNode } from "react";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { SectionTransition } from "@/components/ui/SectionTransition";

export type CtaStep = readonly [title: string, detail: string];

const STEPS: readonly CtaStep[] = [
  ["Share the context", "What you have been asked to demonstrate, by whom and by when."],
  ["Scoping conversation", "We confirm the obligation, scope and whether a standard is the right answer."],
  ["Scoped first phase", "A written proposal with deliverables, roles and any third-party involvement."],
];

/**
 * Full-width cinematic closing CTA, shared across templates. Next steps are
 * stated plainly; response-time commitments are intentionally omitted until
 * enquiry handling is live and the business confirms them.
 */
export function CtaBand({
  title = (
    <>
      Tell us what you have been asked to prove — <em>and by when.</em>
    </>
  ),
  eyebrow = "Start an engagement",
  idKey = "default",
  steps = STEPS,
}: {
  /** Two-tone heading: wrap the emphasis phrase in <em>. */
  title?: ReactNode;
  eyebrow?: string;
  /** Distinct per title variant: React <Activity> can keep a previously
   *  visited page's CTA band in the DOM, so heading ids must not collide. */
  idKey?: string;
  /** Page-specific next steps; defaults to the general enquiry sequence. */
  steps?: readonly CtaStep[];
}) {
  const headingId = `cta-${idKey}`;
  return (
    <>
      <SectionTransition from="paper" to="night" />
      <section aria-labelledby={headingId} data-clip-reveal className="grain on-ink relative isolate overflow-hidden bg-night text-paper">
      {/* Luminous architectural photograph behind a navy → teal → coral scrim. */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div data-parallax="0.2" className="absolute inset-x-0 -inset-y-[12%]">
          <MediaSlot slot="ctaBackdrop" sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_17_29/0.9)_0%,rgb(7_17_29/0.72)_48%,rgb(12_38_42/0.5)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_95%_100%,rgb(176_54_27/0.28),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(7_17_29/0.45),transparent_35%,transparent_70%,rgb(7_17_29/0.5))]" />
      </div>
      <Container className="relative grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7" data-reveal>
          <p className="eyebrow flex items-center gap-3 text-signal-on-ink">
            <span className="h-px w-8 bg-signal-on-ink/70" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 id={headingId} className="mt-6 font-display text-headline font-light">
            {title}
          </h2>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="light" magnetic>
              Start an enquiry
            </ButtonLink>
            <ButtonLink href="/services" variant="ghost-night">
              Explore services
            </ButtonLink>
          </div>
        </div>
        <ol data-reveal-stagger className="grid gap-3 lg:col-span-5">
          {steps.map(([t, b], i) => (
            <li key={t} className="glass-night flex gap-4 rounded-2xl bg-night/70 p-5">
              <span className="font-mono text-xs text-signal-on-ink">0{i + 1}</span>
              <div>
                <p className="font-display text-lg leading-tight">{t}</p>
                <p className="mt-1 text-sm leading-relaxed text-mist">{b}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
    </>
  );
}
