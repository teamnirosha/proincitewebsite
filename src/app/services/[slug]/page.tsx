import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialFigure } from "@/components/art/EditorialFigure";
import { PillarGlyph } from "@/components/brand/PillarGlyph";
import { CtaBand } from "@/components/home/CtaBand";
import { PageHeader } from "@/components/layout/PageShell";
import { ArrowIcon, ButtonLink, Container, Eyebrow, KindBadge } from "@/components/ui/primitives";
import { CATALOGUE } from "@/content/catalogue";
import { getPillar, PILLARS } from "@/content/pillars";
import { DOMAINS } from "@/content/taxonomy";
import { PILLAR_MEDIA } from "@/content/media";
import { pageMetadata } from "@/lib/seo";
import { twoTone } from "@/lib/two-tone";

/**
 * Every valid slug is prerendered via generateStaticParams; only unknown slugs
 * render on request (to return a real 404), so blocking is acceptable here.
 * A Suspense-streamed shell would turn unknown slugs into soft 404s (200).
 */
export const instant = false;

export function generateStaticParams() {
  return PILLARS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pillar = getPillar(slug);
  if (!pillar) return {};
  return pageMetadata({ title: pillar.name, description: pillar.description, path: `/services/${pillar.slug}` });
}

export default async function PillarPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const pillar = getPillar(slug);
  if (!pillar) notFound();

  const subjects = CATALOGUE.filter((e) => e.pillars.includes(pillar.slug) && e.kind !== "service");
  const byDomain = DOMAINS.map((d) => ({ domain: d, items: subjects.filter((e) => e.domain === d.slug) })).filter(
    (g) => g.items.length > 0,
  );
  const others = PILLARS.filter((p) => p.slug !== pillar.slug);

  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Services", path: "/services" },
          { name: pillar.name, path: `/services/${pillar.slug}` },
        ]}
        eyebrow={`Service ${pillar.index}`}
        image={PILLAR_MEDIA[pillar.slug]}
        title={twoTone(pillar.name)}
        lede={
          <>
            <span className="font-display text-paper italic">{pillar.tagline}</span> {pillar.description}
          </>
        }
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/contact" variant="light">
            Discuss your requirement
          </ButtonLink>
        </div>
      </PageHeader>

      <Container className="grid gap-16 py-16 md:py-24 lg:grid-cols-12">
        <section aria-labelledby="engagements" className="lg:col-span-7" data-reveal>
          <Eyebrow index="01">Engagements</Eyebrow>
          <h2 id="engagements" className="mt-5 font-display text-title">
            How this work is <em>typically scoped</em>
          </h2>
          <ol data-reveal-stagger className="mt-8 divide-y divide-rule border-y border-rule">
            {pillar.engagements.map((e, i) => (
              <li key={e.title} className="grid grid-cols-[2.5rem_1fr] gap-4 py-7">
                <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-xl">{e.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-2">{e.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <aside data-reveal-stagger className="space-y-6 lg:col-span-4 lg:col-start-9">
          <EditorialFigure slot={PILLAR_MEDIA[pillar.slug]} aspect="aspect-[4/3]" />
          <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
            <h2 className="eyebrow text-ink">What you receive</h2>
            <ul className="mt-4 space-y-3 text-[0.9375rem] text-ink-2">
              {pillar.deliverables.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 bg-signal" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-rule p-6">
            <h2 className="eyebrow text-ink">A good fit when</h2>
            <ul className="mt-4 space-y-3 text-[0.9375rem] text-ink-2">
              {pillar.goodFit.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full border border-ink" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-r-xl border-l-2 border-ink bg-paper-2 py-4 pr-5 pl-5">
            <h2 className="eyebrow text-ink">Boundaries</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-2">
              {pillar.boundaries.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </aside>
      </Container>

      <section aria-labelledby="subjects" className="border-y border-line bg-white-2">
        <Container className="py-16 md:py-24">
          <Eyebrow index="02">Subject areas</Eyebrow>
          <h2 id="subjects" className="mt-5 max-w-2xl font-display text-headline font-light">
            Standards, frameworks and regulations <em>this work commonly addresses</em>
          </h2>
          <p className="mt-4 max-w-2xl text-ink-2">
            Listing a subject here describes the scope of our practice; it does not imply accreditation or authorization by
            its owner.
          </p>
          <div data-reveal-stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {byDomain.map(({ domain, items }) => (
              <div key={domain.slug} className="rounded-2xl border border-line bg-white p-6">
                <h3 className="eyebrow border-b border-ink pb-3 text-ink">{domain.short}</h3>
                <ul className="mt-2 divide-y divide-rule">
                  {items.map((e) => (
                    <li key={e.slug}>
                      <Link href={`/standards/${e.slug}`} className="group flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 py-3 transition-transform duration-300 hover:translate-x-0.5">
                        <span className="min-w-0 group-hover:text-signal">{e.name}</span>
                        <KindBadge kind={e.kind} className="max-w-full shrink-0 origin-left scale-90" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-16 md:py-20">
        <h2 className="eyebrow text-ink-3">Other services</h2>
        <ul data-reveal-stagger className="mt-6 grid gap-4 md:grid-cols-3">
          {others.map((p) => (
            <li key={p.slug} className="card-lift rounded-2xl border border-line bg-white">
              <Link href={`/services/${p.slug}`} className="group flex h-full flex-col rounded-2xl p-6">
                <PillarGlyph pillar={p.slug} className="mb-4 size-10 text-ink" />
                <span className="font-mono text-xs text-signal">{p.index}</span>
                <span className="mt-4 font-display text-xl">{p.name}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm text-ink-3 group-hover:text-signal">
                  View <ArrowIcon className="size-3.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
      <CtaBand />
    </>
  );
}
