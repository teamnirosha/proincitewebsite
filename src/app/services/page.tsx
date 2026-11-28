import Link from "next/link";
import { EditorialFigure } from "@/components/art/EditorialFigure";
import { PillarGlyph } from "@/components/brand/PillarGlyph";
import { CtaBand } from "@/components/home/CtaBand";
import { PageHeader } from "@/components/layout/PageShell";
import { ArrowIcon, Container, Eyebrow, Notice } from "@/components/ui/primitives";
import { PILLARS } from "@/content/pillars";
import { pageMetadata } from "@/lib/seo";
import { twoTone } from "@/lib/two-tone";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Advisory and implementation, training, audits and assessments, and certification and appraisal readiness — across standards, frameworks and regulations relevant to India and the United States.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Services"
        image="headerServices"
        title={<>Four disciplines, <em>designed to work as one program.</em></>}
        lede="Most organizations need more than one of these at once. We scope each engagement around what you must demonstrate, to whom, and by when — then combine disciplines only where they add value."
      />

      <Container className="py-20 md:py-28">
        <ol data-reveal-stagger className="space-y-5">
          {PILLARS.map((p) => (
            <li
              key={p.slug}
              className="card-lift group grid gap-8 overflow-hidden rounded-2xl border border-line bg-white p-7 md:grid-cols-12 md:p-10"
            >
              <div className="flex items-start gap-5 md:col-span-6">
                <PillarGlyph pillar={p.slug} className="size-14 shrink-0 text-ink" />
                <div>
                  <span className="font-mono text-xs text-signal">{p.index}</span>
                  <h2 className="mt-2 font-display text-title">
                    <Link href={`/services/${p.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
                      {twoTone(p.name)}
                    </Link>
                  </h2>
                  <p className="mt-2 font-display text-lg text-ink-3 italic">{p.tagline}</p>
                  <p className="mt-5 leading-relaxed text-ink-2">{p.description}</p>
                </div>
              </div>
              <div className="md:col-span-5 md:col-start-8">
                <p className="eyebrow text-ink-3">Typical engagements</p>
                <ul className="mt-4 divide-y divide-rule border-y border-rule">
                  {p.engagements.map((e) => (
                    <li key={e.title} className="flex items-center gap-3 py-3 text-[0.9375rem]">
                      <span className="size-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                      {e.title}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium transition-colors group-hover:text-signal">
                  Explore {p.name.toLowerCase()} <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-10 border-t-2 border-ink pt-12 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-5">
            <Eyebrow index="01">Delivery model</Eyebrow>
            <h2 className="mt-5 font-display text-headline font-light">Clear roles, <em>stated up front.</em></h2>
            <EditorialFigure slot="editorialFacade" className="mt-10 max-w-sm" />
          </div>
          <div className="space-y-6 lg:col-span-7">
            <p className="text-lede text-ink-2">
              Each proposal sets out who performs which activity, which outcomes are issued by independent third parties —
              certification bodies, appraisers, audit firms or regulators — and what Proincite is and is not accountable for.
            </p>
            <Notice title="Being confirmed">
              Scheme-specific details for individual service pages — including any accreditation, licensed-partner status or
              auditor-eligibility arrangements — are being verified and will be published only once they can be evidenced.
            </Notice>
          </div>
        </div>
      </Container>

      <CtaBand idKey="services" title={<>Not sure which discipline you need? <em>Start with what you have been asked to prove.</em></>} eyebrow="Discuss an engagement" />
    </>
  );
}
