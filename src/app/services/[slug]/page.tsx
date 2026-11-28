import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaSlot } from "@/components/art/MediaSlot";
import { EditorialFigure } from "@/components/art/EditorialFigure";
import { PillarGlyph } from "@/components/brand/PillarGlyph";
import { CtaBand } from "@/components/home/CtaBand";
import { PageHeader } from "@/components/layout/PageShell";
import { ArrowIcon, ButtonLink, Container, Eyebrow, JsonLd, KindBadge } from "@/components/ui/primitives";
import { getEntry } from "@/content/catalogue";
import { PILLAR_MEDIA } from "@/content/media";
import { getPillar, PILLARS } from "@/content/pillars";
import { SERVICE_DEPTH, SERVICE_PAGE_COPY } from "@/content/service-depth";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { twoTone } from "@/lib/two-tone";

export const instant = false;

export function generateStaticParams() {
  return PILLARS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pillar = getPillar(slug);
  if (!pillar) return {};
  const copy = SERVICE_PAGE_COPY[pillar.slug];
  return pageMetadata({ title: copy.metaTitle, description: copy.metaDescription, path: `/services/${pillar.slug}` });
}

const SECTIONS = [
  { id: "foundation", label: "Theoretical foundation" },
  { id: "lifecycle", label: "Methodology & lifecycle" },
  { id: "artifacts", label: "Deliverables & artifacts" },
  { id: "standards", label: "Linked standards" },
];

export default async function PillarPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const pillar = getPillar(slug);
  if (!pillar) notFound();

  const depth = SERVICE_DEPTH[pillar.slug];
  const copy = SERVICE_PAGE_COPY[pillar.slug];
  const linked = depth.linked.flatMap((l) => {
    const entry = getEntry(l.slug);
    return entry ? [{ entry, why: l.why }] : [];
  });
  const others = PILLARS.filter((p) => p.slug !== pillar.slug);
  const lower = pillar.name.toLowerCase();

  return (
    <>
      <JsonLd data={serviceJsonLd(pillar, copy.metaDescription)} />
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

      <Container className="grid gap-12 pt-8 pb-12 md:pt-10 md:pb-16 lg:grid-cols-12 lg:gap-14">
        {/* Sticky right-side navigation rail */}
        <aside className="lg:col-span-3 lg:col-start-10 lg:row-start-1">
          <div className="space-y-6 lg:sticky lg:top-28">
            <nav aria-labelledby="toc" className="rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)]">
              <h2 id="toc" className="eyebrow text-ink">
                On this page
              </h2>
              <ol className="mt-3 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-1">
                {SECTIONS.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="group flex min-h-10 items-baseline gap-3 border-b border-rule py-2 text-[0.9375rem] text-ink-2 hover:text-signal"
                    >
                      <span className="font-mono text-[0.6875rem] text-signal">{String(i + 1).padStart(2, "0")}</span>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="hidden rounded-2xl border-l-2 border-ink bg-paper-2 p-5 lg:block">
              <p className="eyebrow text-ink">Our role</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{pillar.boundaries[0]}</p>
            </div>
            <ButtonLink href="/contact" className="w-full justify-between">
              Discuss {lower}
            </ButtonLink>
          </div>
        </aside>

        <div className="min-w-0 space-y-20 lg:col-span-8 lg:col-start-1 lg:row-start-1 md:space-y-24">
          {/* §01 Foundation */}
          <section id="foundation" aria-labelledby="foundation-title" className="scroll-mt-28">
            <div data-reveal>
              <Eyebrow index="01">Theoretical foundation</Eyebrow>
              <h2 id="foundation-title" className="mt-5 font-display text-headline font-light">
                Why this discipline <em>works</em>
              </h2>
            </div>
            <div className="mt-8 grid items-center gap-8 md:grid-cols-5">
              <p className="text-[1.0625rem] leading-[1.68] text-ink-2 md:col-span-3" data-reveal>
                {depth.foundation}
              </p>
              <EditorialFigure
                slot={PILLAR_MEDIA[pillar.slug]}
                aspect="aspect-[4/3]"
                className="self-start md:col-span-2"
              />
            </div>
            <dl data-reveal-stagger className="mt-10 grid gap-x-10 border-t border-ink sm:grid-cols-2">
              {depth.principles.map((p, i) => (
                <div key={p.title} className="border-b border-rule py-5">
                  <dt className="flex items-baseline gap-3 font-display text-xl text-ink">
                    <span className="font-mono text-xs text-signal">{String.fromCharCode(97 + i)}.</span>
                    {p.title}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ink-2">{p.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* §02 Lifecycle (numbered timeline matching Approach style, no white boxes) */}
          <section id="lifecycle" aria-labelledby="lifecycle-title" className="scroll-mt-28">
            <div data-reveal>
              <Eyebrow index="02">Methodology &amp; lifecycle</Eyebrow>
              <h2 id="lifecycle-title" className="mt-5 font-display text-headline font-light">
                Five phases, <em>each with a reason to exist</em>
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-ink-2">
                {copy.lifecycleIntro}
              </p>
            </div>
            <div className="relative mt-10 overflow-x-clip">
              <span
                className="absolute top-2 bottom-2 left-[1.375rem] w-px bg-gradient-to-b from-signal/60 via-rule-strong to-transparent md:left-[1.5rem]"
                aria-hidden="true"
              />
              <ol data-reveal-stagger="sequence" className="relative">
                {depth.lifecycle.map((ph, i) => (
                  <li
                    key={ph.id}
                    id={`phase-${ph.id}`}
                    className="group relative grid scroll-mt-28 grid-cols-[2.75rem_minmax(0,1fr)] gap-4 pb-4 last:pb-0 md:grid-cols-[3rem_minmax(0,1fr)]"
                  >
                    <span className="relative z-10 flex size-11 items-center justify-center rounded-full border border-rule-strong bg-night font-display text-lg text-paper transition-colors duration-300 group-hover:border-signal-on-ink group-hover:bg-signal md:size-12 md:text-xl">
                      {i + 1}
                    </span>
                    <div className="surface-night grain on-ink rounded-2xl border border-white/10 p-5 text-paper transition-colors duration-300 group-hover:border-white/25 md:p-6">
                      <p className="eyebrow text-signal-on-ink">Phase {String(i + 1).padStart(2, "0")}</p>
                      <h3 id={`phase-${ph.id}-title`} className="mt-1.5 font-display text-xl text-paper">
                        {ph.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-mist">{ph.purpose}</p>
                      <p className="mt-3 text-sm leading-relaxed text-mist-2">
                        <strong className="font-medium text-paper">In practice: </strong>
                        {ph.practice}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-3 text-xs text-mist">
                        <span>
                          <strong className="text-teal-on-ink">Evidence:</strong> {ph.outputs.join(" · ")}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* §03 Artifacts */}
          <section id="artifacts" aria-labelledby="artifacts-title" className="scroll-mt-28">
            <div data-reveal>
              <Eyebrow index="03">Deliverables &amp; governance artifacts</Eyebrow>
              <h2 id="artifacts-title" className="mt-5 font-display text-headline font-light">
                What remains <em>when we leave</em>
              </h2>
            </div>
            <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] md:p-8" data-reveal>
              <h3 className="eyebrow text-ink">What you receive</h3>
              <ul className="mt-4 grid gap-3 text-ink-2 sm:grid-cols-2">
                {pillar.deliverables.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span className="mt-[0.55rem] size-1.5 shrink-0 bg-signal" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal-stagger className="mt-10 grid gap-8 md:grid-cols-3">
              {depth.artifacts.map((g) => (
                <div key={g.title} className="border-t-2 border-ink pt-4">
                  <h3 className="font-display text-xl">{g.title}</h3>
                  <ul className="mt-3 divide-y divide-rule text-[0.9375rem] text-ink-2">
                    {g.items.map((it) => (
                      <li key={it} className="py-2.5 leading-relaxed">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-2xl border-l-2 border-verdigris bg-paper-2 p-6 md:p-8" data-reveal>
              <h3 className="font-display text-xl">
                Handoff <em>criteria</em>
              </h3>
              <p className="mt-1 text-sm text-ink-3">The engagement is complete only when all of these hold.</p>
              <ul className="mt-4 space-y-2.5 text-ink-2">
                {depth.handoff.map((h) => (
                  <li key={h} className="flex gap-3 leading-relaxed">
                    <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-verdigris" aria-hidden="true">
                      <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* §04 Linked standards */}
          <section id="standards" aria-labelledby="standards-title" className="scroll-mt-28">
            <div data-reveal>
              <Eyebrow index="04">Linked standards &amp; applicability</Eyebrow>
              <h2 id="standards-title" className="mt-5 font-display text-headline font-light">
                Where this discipline <em>is most often applied</em>
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-ink-2">
                {copy.standardsIntro}
              </p>
            </div>
            <ul data-reveal-stagger className="mt-8 divide-y divide-rule border-y border-rule">
              {linked.map(({ entry, why }) => (
                <li key={entry.slug}>
                  <Link
                    href={`/standards/${entry.slug}`}
                    className="group grid gap-x-6 gap-y-2 py-5 sm:grid-cols-[minmax(0,14rem)_1fr_auto] sm:items-start"
                  >
                    <span className="flex flex-col items-start gap-2">
                      <span className="font-display text-lg leading-snug text-ink group-hover:text-signal">{entry.name}</span>
                      <KindBadge kind={entry.kind} />
                    </span>
                    <span className="text-[0.9375rem] leading-relaxed text-ink-2">{why}</span>
                    <ArrowIcon className="hidden size-4 text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-signal sm:mt-1.5 sm:block" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>

      <Container className="border-t border-rule pt-10 pb-14 md:pt-12 md:pb-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="eyebrow text-ink-3">Other services</h2>
          <Link href="/services" className="text-xs font-medium text-ink-2 transition-colors hover:text-signal">
            All services →
          </Link>
        </div>
        <ul data-reveal-stagger className="mt-5 grid gap-5 md:grid-cols-3">
          {others.map((p) => (
            <li key={p.slug} className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
              <div className="relative h-28 overflow-hidden" aria-hidden="true">
                <MediaSlot
                  slot={PILLAR_MEDIA[p.slug]}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="transition-transform duration-[1100ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/55 via-night/10 to-transparent" />
                <span className="absolute top-3 left-3.5 rounded-full bg-night/60 px-2.5 py-0.5 font-mono text-[0.6875rem] text-paper backdrop-blur-sm">
                  {p.index}
                </span>
                <PillarGlyph pillar={p.slug} className="absolute right-3.5 bottom-3 size-8 rounded-lg bg-white/90 p-1.5 text-ink shadow-[var(--shadow-card)]" />
              </div>
              <Link href={`/services/${p.slug}`} className="flex flex-1 flex-col p-5">
                <span className="font-display text-lg leading-snug text-ink [&_em]:text-signal">{twoTone(p.name)}</span>
                <span className="mt-1.5 text-xs leading-relaxed text-ink-2">{p.tagline}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-medium text-ink transition-colors group-hover:text-signal">
                  Explore <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
      <CtaBand idKey={pillar.slug} steps={copy.nextSteps} />
    </>
  );
}
