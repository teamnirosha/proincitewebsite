import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageShell";
import { ArrowIcon, ButtonLink, Container, KindBadge, Notice, StatusBadge } from "@/components/ui/primitives";
import { CATALOGUE, getEntry, getRelated } from "@/content/catalogue";
import { INSIGHTS } from "@/content/insights";
import { PILLAR_BY_SLUG } from "@/content/pillars";
import { DOMAIN_BY_SLUG, KIND_BY_ID } from "@/content/taxonomy";
import { pageMetadata } from "@/lib/seo";
import { twoTone } from "@/lib/two-tone";

/**
 * Every valid slug is prerendered via generateStaticParams; only unknown slugs
 * render on request (to return a real 404), so blocking is acceptable here.
 * A Suspense-streamed shell would turn unknown slugs into soft 404s (200).
 */
export const instant = false;

export function generateStaticParams() {
  return CATALOGUE.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/standards/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) return {};
  return pageMetadata({
    title: `${entry.name} — ${entry.subject}`,
    description: `${entry.summary} Classified as: ${KIND_BY_ID[entry.kind].label.toLowerCase()}.`,
    path: `/standards/${entry.slug}`,
  });
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default async function EntryPage({ params }: PageProps<"/standards/[slug]">) {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) notFound();

  const kind = KIND_BY_ID[entry.kind];
  const domain = DOMAIN_BY_SLUG[entry.domain];
  const related = getRelated(entry);
  const sameDomain = CATALOGUE.filter((e) => e.domain === entry.domain && e.slug !== entry.slug && !entry.related?.includes(e.slug)).slice(0, 6);
  const insights = INSIGHTS.filter((i) => i.relatedEntries.includes(entry.slug));

  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Standards & Certifications", path: "/standards" },
          { name: entry.name, path: `/standards/${entry.slug}` },
        ]}
        title={twoTone(entry.name)}
        lede={entry.subject}
        image="headerStandards"
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <KindBadge kind={entry.kind} />
          <StatusBadge status={entry.status} tone="night" />
          {entry.publisher && <span className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-mist-2">{entry.publisher}</span>}
        </div>
      </PageHeader>

      <Container className="grid gap-14 py-14 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <section aria-labelledby="overview" data-reveal>
            <h2 id="overview" className="eyebrow text-ink-3">
              Overview
            </h2>
            <p className="mt-4 font-display text-[1.5rem] leading-snug font-light md:text-[1.75rem]">{entry.summary}</p>
            {entry.note && (
              <div className="mt-8">
                <Notice title="Important distinction" tone="info">
                  {entry.note}
                </Notice>
              </div>
            )}
          </section>

          <section aria-labelledby="type" className="mt-14 rounded-2xl border border-line bg-white p-7 shadow-[var(--shadow-card)]" data-reveal>
            <h2 id="type" className="font-display text-title">
              What kind of thing <em>is this?</em>
            </h2>
            <dl className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-ink-3">Type</dt>
                <dd className="mt-2 leading-relaxed text-ink-2">
                  <strong className="font-medium text-ink">{kind.label}.</strong> {kind.definition}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-ink-3">Expected outcome</dt>
                <dd className="mt-2 leading-relaxed text-ink-2">{kind.outcome}</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="help" className="mt-14 border-t-2 border-ink pt-8" data-reveal>
            <h2 id="help" className="font-display text-title">
              How Proincite <em>can help</em>
            </h2>
            <ul className="mt-6 divide-y divide-rule border-y border-rule">
              {entry.pillars.map((p) => {
                const pillar = PILLAR_BY_SLUG[p];
                return (
                  <li key={p}>
                    <Link href={`/services/${pillar.slug}`} className="group flex items-center justify-between gap-6 py-4 transition-transform duration-300 hover:translate-x-1">
                      <span>
                        <span className="mr-3 font-mono text-xs text-signal">{pillar.index}</span>
                        <span className="group-hover:text-signal">{pillar.name}</span>
                      </span>
                      <ArrowIcon className="size-4 shrink-0 text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-signal" />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-ink-3">
              Listing this subject does not imply that Proincite holds accreditation, a licence or authorization from its
              publisher or scheme operator.
            </p>
          </section>

          {entry.status === "starter" && (
            <div className="mt-14">
              <Notice title="Detailed guidance forthcoming">
                This is a starter entry: classification and orientation only. Requirements, scope, editions and
                assessment routes will be added after review against official sources. For current specifics, consult the
                publisher directly or{" "}
                <Link href="/contact" className="text-signal underline underline-offset-4">
                  ask us
                </Link>
                .
              </Notice>
            </div>
          )}

          {entry.sources && entry.sources.length > 0 && (
            <section aria-labelledby="sources" className="mt-14 border-t-2 border-ink pt-8" data-reveal>
              <h2 id="sources" className="font-display text-title">
                <em>Sources</em>
              </h2>
              <ul className="mt-5 space-y-3 text-sm">
                {entry.sources.map((s) => (
                  <li key={s.url} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <a href={s.url} rel="noopener noreferrer" target="_blank" className="text-ink underline decoration-rule-strong underline-offset-4 hover:text-signal">
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <span className="shrink-0 font-mono text-xs text-ink-3">Reviewed {formatDate(s.reviewed)}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside data-reveal-stagger className="space-y-8 lg:col-span-4 lg:col-start-9">
          <dl className="divide-y divide-rule overflow-hidden rounded-2xl border border-line bg-white text-sm shadow-[var(--shadow-card)]">
            {[
              ["Publisher / owner", entry.publisher ?? "To be confirmed"],
              ["Jurisdiction", entry.jurisdiction],
              ["Domain", domain.short],
              ["Type", kind.label],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-3 px-5 py-4">
                <dt className="eyebrow text-ink-3">{k}</dt>
                <dd className="text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          {related.length > 0 && (
            <nav aria-labelledby="related">
              <h2 id="related" className="eyebrow text-ink">
                Often considered with
              </h2>
              <ul className="mt-3 divide-y divide-rule border-y border-rule">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/standards/${r.slug}`} className="group flex items-center justify-between gap-3 py-3 text-[0.9375rem]">
                      <span className="group-hover:text-signal">{r.name}</span>
                      <span className="font-mono text-[0.625rem] uppercase tracking-[0.08em] text-ink-3">{KIND_BY_ID[r.kind].label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {insights.length > 0 && (
            <div>
              <h2 className="eyebrow text-ink">Read more</h2>
              {insights.map((i) => (
                <Link key={i.slug} href={`/insights/${i.slug}`} className="surface-night on-ink mt-3 block rounded-2xl p-6 text-paper transition-transform duration-300 hover:-translate-y-0.5">
                  <span className="eyebrow text-signal-on-ink">{i.category}</span>
                  <span className="mt-2 block font-display text-lg leading-snug">{i.title}</span>
                </Link>
              ))}
            </div>
          )}

          <ButtonLink href="/contact" className="w-full justify-between">
            Ask about {entry.name}
          </ButtonLink>
        </aside>
      </Container>

      {sameDomain.length > 0 && (
        <section aria-labelledby="more" className="border-t border-line bg-white-2">
          <Container className="py-14 md:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="more" className="font-display text-title">
                More in <em>{domain.short}</em>
              </h2>
              <Link href={`/standards?domain=${domain.slug}`} className="text-sm font-medium hover:text-signal">
                View all →
              </Link>
            </div>
            <ul data-reveal-stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sameDomain.map((e) => (
                <li key={e.slug} className="card-lift group relative rounded-xl border border-line bg-white p-5">
                  <KindBadge kind={e.kind} />
                  <h3 className="mt-3 font-display text-lg">
                    <Link href={`/standards/${e.slug}`} className="after:absolute after:inset-0 after:rounded-xl">
                      {e.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-ink-3">{e.subject}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
