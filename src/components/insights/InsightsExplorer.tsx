"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowIcon, cx } from "@/components/ui/primitives";
import { formatInsightDate, type InsightCard } from "@/lib/insight-cards";
import { twoTone } from "@/lib/two-tone";

function Meta({ item, tone }: { item: InsightCard; tone: "night" | "ink" }) {
  return (
    <p
      className={cx(
        "flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.6875rem] uppercase tracking-[0.08em]",
        tone === "night" ? "text-mist-2" : "text-ink-3",
      )}
    >
      <span className={tone === "night" ? "text-signal-on-ink" : "text-signal"}>{item.category}</span>
      <span aria-hidden="true">·</span>
      <span>{item.readingMinutes} min read</span>
      <span aria-hidden="true">·</span>
      <span>
        {item.dateLabel} <time dateTime={item.date}>{formatInsightDate(item.date)}</time>
      </span>
    </p>
  );
}

/**
 * Lists field guides and published Supabase posts together, newest first, with
 * category filters. Filtering is client-side over already-public data; drafts
 * never reach this component.
 */
export function InsightsExplorer({ items }: { items: InsightCard[] }) {
  const categories = useMemo(() => [...new Set(items.map((i) => i.category))].sort(), [items]);
  const [active, setActive] = useState<string | null>(null);
  const shown = active ? items.filter((i) => i.category === active) : items;
  const [lead, ...rest] = shown;

  return (
    <div>
      {categories.length > 1 && (
        <div role="group" aria-label="Filter insights by category" className="flex flex-wrap gap-2">
          {[null, ...categories].map((c) => {
            const on = active === c;
            const count = c ? items.filter((i) => i.category === c).length : items.length;
            return (
              <button
                key={c ?? "all"}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(c)}
                className={cx(
                  "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors",
                  on ? "border-ink bg-ink text-paper" : "border-line bg-white text-ink-2 hover:border-ink hover:text-ink",
                )}
              >
                {c ?? "All"}
                <span className={cx("font-mono text-[0.6875rem]", on ? "text-mist" : "text-ink-3")}>{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "article" : "articles"}
        {active ? ` in ${active}` : ""}
      </p>

      {lead && (
        <article className="surface-night grain on-ink group relative mt-8 grid gap-6 overflow-hidden rounded-3xl p-8 text-paper transition-transform duration-500 hover:-translate-y-1 md:grid-cols-12 md:p-14">
          <div className="md:col-span-9">
            <Meta item={lead} tone="night" />
            <h2 className="mt-5 font-display text-headline font-light">
              <Link href={`/insights/${lead.slug}`} className="after:absolute after:inset-0">
                {twoTone(lead.title)}
              </Link>
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-mist">{lead.dek}</p>
          </div>
          <div className="flex items-end md:col-span-3 md:justify-end">
            <span className="inline-flex items-center gap-2 text-sm">
              Read <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </article>
      )}

      {rest.length > 0 && (
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {rest.map((item) => (
            <li key={item.slug}>
              <article className="card-lift group relative flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-[var(--shadow-card)]">
                <Meta item={item} tone="ink" />
                <h2 className="mt-4 font-display text-[1.5rem] leading-snug text-ink">
                  <Link href={`/insights/${item.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
                    {twoTone(item.title)}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-ink-2">{item.dek}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-ink group-hover:text-signal">
                  Read article <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
