import { EditorialFigure } from "@/components/art/EditorialFigure";
import { PageHeader } from "@/components/layout/PageShell";
import { Faq } from "@/components/ui/Faq";
import { ButtonLink, Container, Eyebrow, JsonLd, Notice } from "@/components/ui/primitives";
import { ABOUT_FAQ } from "@/content/faq";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Proincite: Our Principles and Boundaries",
  description:
    "Proincite Consulting is a standards and assurance consultancy for India and the US. Our principles, how engagements run, and the claims we will never make.",
  path: "/about",
});

const PRINCIPLES = [
  {
    t: "Precision over promise",
    b: "We describe standards, schemes and outcomes exactly as they are. A guidance document is not a certification; a credential is not an organizational rating; a badge is not compliance.",
  },
  {
    t: "Independence respected",
    b: "Certification bodies, appraisers, audit firms and regulators make their own decisions. We prepare you for scrutiny; we never blur the line between preparation and judgment.",
  },
  {
    t: "Systems people can run",
    b: "A management system is only as good as its weakest routine. We design for the teams who operate controls every day, then make sure the evidence follows.",
  },
  {
    t: "Capability that stays",
    b: "Training and handover are part of every engagement. Success is measured by how well your people run the system without us.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow="About Proincite"
        image="headerAbout"
        title={<>A standards and assurance practice built on <em>saying exactly what is true.</em></>}
        lede="Proincite Consulting works with organizations in India and the United States across advisory, training, audits and assessments, and certification readiness — from information security and privacy to AI governance, quality and process maturity."
      />

      <Container className="pt-8 pb-16 md:pt-10 md:pb-20">
        <section aria-labelledby="principles" className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-4" data-reveal>
            <Eyebrow index="01">Principles</Eyebrow>
            <h2 id="principles" className="mt-5 font-display text-title">
              What clients <em>can hold us to</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-2">
              Four operating commitments that govern how we scope engagements, classify frameworks, and hand over systems.
            </p>
          </div>
          <ol data-reveal-stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {PRINCIPLES.map((p, i) => (
              <li key={p.t} className="card-lift rounded-2xl border border-line bg-white p-6">
                <span className="font-mono text-xs text-signal">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl text-ink">{p.t}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-2">{p.b}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="company"
          className="mt-16 grid items-center gap-10 border-t border-rule pt-14 lg:grid-cols-12"
          data-reveal
        >
          <div className="space-y-6 lg:col-span-7">
            <div>
              <Eyebrow index="02">Company profile</Eyebrow>
              <h2 id="company" className="mt-5 font-display text-title">
                The details, <em>as they are confirmed</em>
              </h2>
            </div>
            <p className="leading-relaxed text-ink-2">
              We would rather publish less than publish something we cannot evidence. Leadership profiles, office
              locations, team credentials, client stories and any accreditations or partner authorizations will appear here as
              each is confirmed.
            </p>
            <Notice title="Forthcoming">
              Leadership and team biographies · Registered entity and office details · Verified professional credentials ·
              Scheme-specific accreditation or partner status, where applicable · Client case studies, published only with
              written permission.
            </Notice>
          </div>
          <div className="lg:col-span-5">
            <EditorialFigure slot="editorialStair" aspect="aspect-[4/3]" className="self-start" />
          </div>
        </section>

        <section
          aria-labelledby="about-faq"
          className="mt-16 grid items-start gap-10 border-t border-rule pt-14 lg:grid-cols-12"
          data-reveal
        >
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <Eyebrow index="03">Questions</Eyebrow>
            <h2 id="about-faq" className="mt-5 font-display text-title">
              On credentials <em>and delivery</em>
            </h2>
          </div>
          <div className="lg:col-span-8">
            <JsonLd data={faqJsonLd(ABOUT_FAQ)} />
            <Faq items={ABOUT_FAQ} />
            <ButtonLink href="/contact" className="mt-8">
              Start a conversation
            </ButtonLink>
          </div>
        </section>
      </Container>
    </>
  );
}
