import { cacheLife, cacheTag } from "next/cache";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowIcon, ButtonLink, Container, Eyebrow } from "@/components/ui/primitives";
import { insightCards } from "@/content/insights";
import { fetchPublishedBlogs } from "@/lib/blogs";
import { formatInsightDate, mergeInsightCards, type InsightCard } from "@/lib/insight-cards";
import { twoTone } from "@/lib/two-tone";

const LIMIT = 3;

function Cards({ items }: { items: InsightCard[] }) {
  return (
    <ul data-reveal-stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <li key={item.slug} className={i === 0 && items.length > 1 ? "md:col-span-2 lg:col-span-1" : undefined}>
          <article className="card-lift group relative flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-[var(--shadow-card)]">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-3">
              <span className="text-signal">{item.category}</span> · {item.readingMinutes} min read
            </p>
            <h3 className="mt-4 font-display text-[1.4375rem] leading-snug text-ink">
              <Link href={item.href} className="after:absolute after:inset-0 after:rounded-2xl">
                {twoTone(item.title)}
              </Link>
            </h3>
            <p className="mt-3 line-clamp-3 flex-1 text-[0.9375rem] leading-relaxed text-ink-2">{item.dek}</p>
            <p className="mt-6 flex items-center justify-between gap-4 border-t border-rule pt-4 text-sm">
              <time dateTime={item.date} className="font-mono text-xs text-ink-3">
                {item.dateLabel} {formatInsightDate(item.date)}
              </time>
              <span className="inline-flex items-center gap-1.5 text-ink group-hover:text-signal">
                Read <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </p>
          </article>
        </li>
      ))}
    </ul>
  );
}

async function LatestCards() {
  "use cache";
  cacheTag("blogs");
  const { blogs, status } = await fetchPublishedBlogs(LIMIT);
  if (status === "ok") cacheLife("hours");
  else cacheLife({ revalidate: 5, expire: 10 });
  // Falls back to the static field guides when Supabase has no published posts.
  const items = blogs.length ? mergeInsightCards([], blogs) : insightCards();
  return <Cards items={items.slice(0, LIMIT)} />;
}

/** Homepage strip: the newest published posts from /admin, else the static field guides. */
export function LatestInsights() {
  return (
    <section aria-labelledby="latest-title">
      <Container className="py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div className="max-w-2xl">
            <Eyebrow index="08">From our blog</Eyebrow>
            <h2 id="latest-title" className="mt-6 font-display text-headline font-light">
              Recent writing on <em>standards and assurance.</em>
            </h2>
          </div>
          <ButtonLink href="/blog" variant="secondary">
            View all articles
          </ButtonLink>
        </div>
        <Suspense fallback={<Cards items={insightCards().slice(0, LIMIT)} />}>
          <LatestCards />
        </Suspense>
      </Container>
    </section>
  );
}
