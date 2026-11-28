import Link from "next/link";
import { PageHeader } from "@/components/layout/PageShell";
import { ArrowIcon, Container, Eyebrow, Notice } from "@/components/ui/primitives";
import { FORTHCOMING_TOPICS, INSIGHTS } from "@/content/insights";
import { pageMetadata } from "@/lib/seo";
import { twoTone } from "@/lib/two-tone";

export const metadata = pageMetadata({
  title: "Insights",
  description:
    "Practical, source-referenced guidance on standards, certification, privacy, AI governance and process maturity for organizations in India and the United States.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Insights", path: "/insights" }]}
        eyebrow="Insights"
        image="headerInsights"
        title={<>Field notes for people who have to <em>make the program work.</em></>}
        lede="Practical guidance written for compliance leads, CISOs, quality heads and delivery leaders. Every factual claim is referenced to an official source with a review date."
      />

      <Container className="py-14 md:py-20">
        <ul className="space-y-6">
          {INSIGHTS.map((i) => (
            <li key={i.slug}>
              <article data-reveal="scale" className="surface-night grain on-ink group relative grid gap-6 overflow-hidden rounded-3xl p-8 text-paper transition-transform duration-500 hover:-translate-y-1 md:grid-cols-12 md:p-14">
                <div className="md:col-span-8">
                  <p className="eyebrow text-signal-on-ink">
                    {i.category} · {i.readingMinutes} min read
                  </p>
                  <h2 className="mt-5 font-display text-headline font-light">
                    <Link href={`/insights/${i.slug}`} className="after:absolute after:inset-0">
                      {twoTone(i.title)}
                    </Link>
                  </h2>
                  <p className="mt-5 max-w-2xl leading-relaxed text-mist">{i.dek}</p>
                </div>
                <div className="flex items-end md:col-span-4 md:justify-end">
                  <span className="inline-flex items-center gap-2 text-sm">
                    Read <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <section aria-labelledby="pipeline" className="mt-24 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <Eyebrow index="01">Editorial pipeline</Eyebrow>
            <h2 id="pipeline" className="mt-5 font-display text-title">
              In <em>research</em>
            </h2>
            <p className="mt-4 leading-relaxed text-ink-2">
              These topics are being researched against official sources. They are listed for transparency and are not yet
              published.
            </p>
          </div>
          <ul data-reveal-stagger className="space-y-3 lg:col-span-8">
            {FORTHCOMING_TOPICS.map((t) => (
              <li key={t.title} className="flex flex-col gap-1 rounded-xl border border-dashed border-rule-strong bg-white/50 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                <span className="font-display text-lg text-ink-2">{t.title}</span>
                <span className="shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-ink-3">
                  {t.area} · Forthcoming
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 max-w-2xl">
          <Notice title="Editorial standard" tone="info">
            We do not reproduce copyrighted standards text. Where a requirement matters, we describe its intent in our own
            words and point you to the official publisher.
          </Notice>
        </div>
      </Container>
    </>
  );
}
