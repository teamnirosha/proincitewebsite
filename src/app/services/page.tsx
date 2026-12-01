import Link from "next/link";
import { PillarGlyph } from "@/components/brand/PillarGlyph";
import { PageHeader } from "@/components/layout/PageShell";
import { ArrowIcon, Container, Eyebrow } from "@/components/ui/primitives";
import { PILLARS } from "@/content/pillars";
import { PROOF_ROUTES } from "@/content/service-depth";
import { pageMetadata } from "@/lib/seo";
import { twoTone } from "@/lib/two-tone";

export const metadata = pageMetadata({
  title: "Consulting Services: Advisory, Training & Audits",
  description:
    "Four connected services: advisory and implementation, training, audits and assessments, and certification readiness, built on one shared control base.",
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

      <Container className="pt-8 pb-16 md:pt-10 md:pb-20">
        <div className="mb-10" data-reveal>
          <Eyebrow index="01">The disciplines</Eyebrow>
          <h2 className="mt-5 font-display text-headline font-light">
            Scoped separately, <em>delivered as one program</em>
          </h2>
        </div>
        <ol data-reveal-stagger className="space-y-4 sm:space-y-5">
          {PILLARS.map((p) => (
            <li
              key={p.slug}
              className="card-lift group grid gap-4 overflow-hidden rounded-2xl border border-line bg-white p-5 sm:p-7 md:grid-cols-12 md:gap-8 md:p-10"
            >
              <div className="flex items-start gap-4 sm:gap-5 md:col-span-6">
                <PillarGlyph pillar={p.slug} className="size-11 shrink-0 text-ink sm:size-14" />
                <div>
                  <span className="font-mono text-xs text-signal">{p.index}</span>
                  <h3 className="mt-2 font-display text-title text-ink [&_em]:text-signal">
                    <Link href={`/services/${p.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
                      {twoTone(p.name)}
                    </Link>
                  </h3>
                  <p className="mt-2 font-display text-base text-ink-3 italic sm:text-lg">{p.tagline}</p>
                  <p className="mt-5 hidden leading-relaxed text-ink-2 md:block">{p.description}</p>
                </div>
              </div>
              <div className="md:col-span-5 md:col-start-8">
                <div className="hidden md:block">
                  <p className="eyebrow text-ink-3">Typical engagements</p>
                  <ul className="mt-4 divide-y divide-rule border-y border-rule">
                    {p.engagements.map((e) => (
                      <li key={e.title} className="flex items-center gap-3 py-3 text-[0.9375rem]">
                        <span className="size-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                        {e.title}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium transition-colors group-hover:text-signal md:mt-6">
                  Explore {p.name.toLowerCase()} <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </p>
              </div>
            </li>
          ))}
        </ol>

        <section aria-labelledby="proof-title" className="mt-24 md:mt-28">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-7">
              <Eyebrow index="02">First principles</Eyebrow>
              <h2 id="proof-title" className="mt-5 font-display text-headline font-light">
                Four routes to proof, <em>four different issuers</em>
              </h2>
            </div>
            <p className="max-w-xl leading-relaxed text-ink-2 lg:col-span-5">
              &ldquo;Certification&rdquo; is often used loosely. Knowing which kind of proof a buyer or regulator expects —
              and who is allowed to issue it — decides the whole program.
            </p>
          </div>
          <dl data-reveal-stagger className="mt-10 grid gap-x-8 border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
            {PROOF_ROUTES.map((r) => (
              <div key={r.title} className="border-b border-rule py-6">
                <dt>
                  <span className="font-display text-xl text-ink">{r.title}</span>
                  <span className="mt-1 block font-mono text-[0.6875rem] tracking-[0.08em] text-verdigris uppercase">
                    Issued by: {r.issuer}
                  </span>
                </dt>
                <dd className="mt-3 text-[0.9375rem] leading-relaxed text-ink-2">{r.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-ink-3">
            Proincite prepares organizations for each route. It does not issue certificates, attestation reports, appraisal
            ratings or regulatory approvals.
          </p>
        </section>
      </Container>
    </>
  );
}
