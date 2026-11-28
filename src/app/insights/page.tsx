import { connection } from "next/server";
import { Suspense } from "react";
import { InsightsExplorer } from "@/components/insights/InsightsExplorer";
import { PageHeader } from "@/components/layout/PageShell";
import { Container, Eyebrow, Notice } from "@/components/ui/primitives";
import { FORTHCOMING_TOPICS, insightCards } from "@/content/insights";
import { getPublishedBlogs } from "@/lib/blogs";
import { mergeInsightCards } from "@/lib/insight-cards";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights on Standards, Assurance & Compliance",
  description:
    "Source-referenced field guides on certification, attestation, privacy law, AI governance and process maturity, for compliance and security teams.",
  path: "/insights",
});

/** Published Supabase posts merged with the static field guides. Read per request so publishing from /admin shows immediately. */
async function AllInsights() {
  await connection();
  const blogs = await getPublishedBlogs();
  return <InsightsExplorer items={mergeInsightCards(insightCards(), blogs)} />;
}

/** Pipeline topics, minus any that a published post now covers. */
async function Pipeline() {
  await connection();
  const live = new Set((await getPublishedBlogs()).map((b) => b.slug));
  return <PipelineList covered={live} />;
}

function PipelineList({ covered }: { covered: Set<string> }) {
  const topics = FORTHCOMING_TOPICS.filter((t) => !t.coveredBy || !covered.has(t.coveredBy));
  return (
    <ul data-reveal-stagger className="space-y-3 lg:col-span-8">
      {topics.map((t) => (
        <li key={t.title} className="flex flex-col gap-1 rounded-xl border border-dashed border-rule-strong bg-white/50 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
          <span className="font-display text-lg text-ink-2">{t.title}</span>
          <span className="shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-ink-3">
            {t.area} · Forthcoming
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Insights", path: "/insights" }]}
        eyebrow="Insights"
        image="headerInsights"
        title={<>Field notes for people who have to <em>make the program work.</em></>}
        lede="Practical guidance for compliance leads, CISOs, quality heads and delivery leaders, written in our own words and pointing to the official publisher of every standard, law or scheme it discusses."
      />

      <Container className="py-14 md:py-20">
        <Suspense fallback={<InsightsExplorer items={insightCards()} />}>
          <AllInsights />
        </Suspense>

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
          <Suspense fallback={<PipelineList covered={new Set()} />}>
            <Pipeline />
          </Suspense>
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
