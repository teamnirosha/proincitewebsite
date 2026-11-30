import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { PageHeader } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";
import { CONTACT } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Proincite: Start a Scoping Conversation",
  description:
    "Describe what you have been asked to demonstrate, whether a certification, attestation, appraisal or regulatory audit, to prepare a scoping conversation.",
  path: "/contact",
});

const STEPS = [
  ["We read it properly", "A consultant reviews your enquiry against the standard, regulation or customer request you describe."],
  ["A short scoping call", "We confirm what you need to demonstrate, to whom and by when — and whether a standard is the right answer."],
  ["A scoped first phase", "You receive a proposal for a defined first step, with deliverables, roles and any third-party involvement stated."],
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Start an enquiry"
        image="headerContact"
        title={<>Tell us what you have been <em>asked to prove.</em></>}
        lede="Share a little context and we will come back with a view on scope, sequence and the right next step."
      />
      <Container className="grid gap-10 pt-3 pb-14 md:gap-14 md:pt-5 md:pb-20 lg:grid-cols-12">
        <div className="lg:col-span-7" data-reveal>
          <div className="rounded-3xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-10">
            <EnquiryForm />
          </div>
        </div>
        <aside className="lg:col-span-4 lg:col-start-9" data-reveal>
          <div className="lg:sticky lg:top-28">
            <section aria-labelledby="direct-contact" className="mb-10 rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
              <h2 id="direct-contact" className="eyebrow text-ink">
                Prefer to talk?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">Call us or send a WhatsApp message.</p>
              <a
                href={CONTACT.telHref}
                className="mt-4 block font-display text-2xl text-ink transition-colors hover:text-signal"
                aria-label={`Call Proincite on ${CONTACT.phoneDisplay}`}
              >
                {CONTACT.phoneDisplay}
              </a>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink px-5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </section>
            <h2 className="eyebrow text-ink">What happens next</h2>
            <ol className="mt-4 divide-y divide-rule border-y border-rule">
              {STEPS.map(([t, b], i) => (
                <li key={t} className="grid grid-cols-[2rem_1fr] gap-3 py-5">
                  <span className="font-mono text-xs text-signal">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-lg">{t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-2">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm leading-relaxed text-ink-3">
              We work with organizations in India and the United States. Please avoid sending confidential documents until an
              engagement and appropriate confidentiality terms are in place.
            </p>
          </div>
        </aside>
      </Container>
    </>
  );
}
