"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { ArrowIcon, cx } from "@/components/ui/primitives";
import { formatInsightDate, type BlogListItem } from "@/lib/insight-cards";
import { twoTone } from "@/lib/two-tone";
import { BlogCover } from "./BlogCover";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Cards shown below the featured post before "Load more". */
export const BLOG_PAGE_SIZE = 9;

function Meta({ item, tone }: { item: BlogListItem; tone: "night" | "ink" }) {
  return (
    <p
      className={cx(
        "flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.6875rem] uppercase tracking-[0.08em]",
        tone === "night" ? "text-mist-2" : "text-ink-3",
      )}
    >
      <time dateTime={item.date}>{formatInsightDate(item.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{item.readingMinutes} min read</span>
    </p>
  );
}

function CategoryChip({ children, tone }: { children: string; tone: "night" | "paper" }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.12em] backdrop-blur-md",
        tone === "night" ? "border border-white/15 bg-night/55 text-paper" : "bg-paper/90 text-signal",
      )}
    >
      {children}
    </span>
  );
}

function FeaturedCard({ item }: { item: BlogListItem }) {
  return (
    <article
      data-blog-card
      className="surface-night on-ink group relative grid overflow-hidden rounded-3xl text-paper shadow-[0_30px_80px_-40px_rgb(7_17_29/0.8)] md:grid-cols-12"
    >
      <BlogCover
        item={item}
        priority
        className="aspect-[16/10] md:col-span-7 md:aspect-auto md:min-h-[26rem]"
      />
      <div className="relative flex flex-col p-7 sm:p-9 md:col-span-5 md:p-11">
        <div className="flex flex-wrap items-center gap-3">
          <CategoryChip tone="night">{item.category}</CategoryChip>
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-signal-on-ink">Latest post</span>
        </div>
        <h2 className="mt-6 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-light leading-[1.12]">
          <Link href={item.href} className="after:absolute after:inset-0 after:rounded-3xl">
            {twoTone(item.title)}
          </Link>
        </h2>
        <p className="mt-5 line-clamp-4 leading-relaxed text-mist">{item.dek}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 max-md:mt-8">
          <Meta item={item} tone="night" />
          <span className="inline-flex items-center gap-2 text-sm text-paper">
            Read post <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}

function PostCard({ item }: { item: BlogListItem }) {
  return (
    <article
      data-blog-card
      className="card-lift group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]"
    >
      <div className="relative">
        <BlogCover item={item} className="aspect-[16/10]" />
        <div className="absolute left-4 top-4">
          <CategoryChip tone="paper">{item.category}</CategoryChip>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-[1.375rem] leading-snug text-ink">
          <Link href={item.href} className="after:absolute after:inset-0 after:rounded-2xl">
            {twoTone(item.title)}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-[0.9375rem] leading-relaxed text-ink-2">{item.dek}</p>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-rule pt-4">
          <Meta item={item} tone="ink" />
          <span className="inline-flex shrink-0 items-center gap-1.5 text-sm text-ink transition-colors group-hover:text-signal">
            Read <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}

/**
 * Public blog listing: newest post featured, the rest in a responsive card
 * grid with category filters and "Load more". Only published posts ever reach
 * this component (server query + RLS). Cards rise in with GSAP as they scroll
 * into view and when more are loaded; reduced-motion users get no animation.
 */
export function BlogGrid({ items }: { items: BlogListItem[] }) {
  const categories = useMemo(() => [...new Set(items.map((i) => i.category))].sort(), [items]);
  const [active, setActive] = useState<string | null>(null);
  const [visible, setVisible] = useState(BLOG_PAGE_SIZE);
  const root = useRef<HTMLDivElement>(null);
  const moreButton = useRef<HTMLButtonElement>(null);

  const filtered = active ? items.filter((i) => i.category === active) : items;
  const [lead, ...rest] = filtered;
  const shown = rest.slice(0, visible);
  const remaining = rest.length - shown.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const fresh = gsap.utils
          .toArray<HTMLElement>("[data-blog-card]:not([data-blog-shown])", root.current)
          .filter((el) => el.getClientRects().length > 0);
        if (!fresh.length) return;

        const revealBelow = (batch: HTMLElement[]) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.06,
            clearProps: "transform,opacity",
            onComplete: () => batch.forEach((el) => el.setAttribute("data-blog-shown", "")),
          });
        };

        const viewportCut = window.innerHeight * 0.98;
        const immediate: HTMLElement[] = [];
        const belowFold: HTMLElement[] = [];

        for (const el of fresh) {
          if (el.getBoundingClientRect().top <= viewportCut) {
            immediate.push(el);
          } else {
            belowFold.push(el);
          }
        }

        // Never hide cards already in or above the viewport behind ScrollTrigger.
        if (immediate.length) {
          gsap.fromTo(
            immediate,
            { y: 14 },
            {
              y: 0,
              duration: 0.45,
              ease: "power3.out",
              stagger: 0.05,
              clearProps: "transform",
              onComplete: () => immediate.forEach((el) => el.setAttribute("data-blog-shown", "")),
            },
          );
        }

        if (belowFold.length) {
          gsap.set(belowFold, { opacity: 0, y: 22 });
          ScrollTrigger.batch(belowFold, {
            start: "top 96%",
            once: true,
            onEnter: (batch) => revealBelow(batch as HTMLElement[]),
            onEnterBack: (batch) => revealBelow(batch as HTMLElement[]),
          });
        }
      });

      // New cards change the page height; re-measure triggers after layout settles.
      const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => {
        cancelAnimationFrame(raf);
        mm.revert();
      };
    },
    { scope: root, dependencies: [active, visible], revertOnUpdate: false },
  );

  const choose = (c: string | null) => {
    setActive(c);
    setVisible(BLOG_PAGE_SIZE);
  };

  const loadMore = () => {
    setVisible((v) => v + BLOG_PAGE_SIZE);
    // Keep keyboard focus on the button (or move to the list end when it disappears).
    requestAnimationFrame(() => moreButton.current?.focus());
  };

  return (
    <div ref={root}>
      {categories.length > 1 && (
        <div role="group" aria-label="Filter posts by category" className="flex flex-wrap items-center gap-2 pb-2">
          {[null, ...categories].map((c) => {
            const on = active === c;
            const count = c ? items.filter((i) => i.category === c).length : items.length;
            return (
              <button
                key={c ?? "all"}
                type="button"
                aria-pressed={on}
                onClick={() => choose(c)}
                className={cx(
                  "inline-flex min-h-9 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all sm:min-h-10 sm:px-4 sm:text-sm",
                  on ? "border-ink bg-ink text-paper shadow-sm" : "border-line bg-white text-ink-2 hover:border-ink hover:text-ink shadow-xs",
                )}
              >
                {c ?? "All posts"}
                <span className={cx("font-mono text-[0.6875rem]", on ? "text-mist" : "text-ink-3")}>{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        Showing {(lead ? 1 : 0) + shown.length} of {filtered.length} {filtered.length === 1 ? "post" : "posts"}
        {active ? ` in ${active}` : ""}
      </p>

      {lead && (
        <div className="mt-8">
          <FeaturedCard key={lead.slug} item={lead} />
        </div>
      )}

      {shown.length > 0 && (
        <ul className="mt-6 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((item) => (
            <li key={item.slug}>
              <PostCard item={item} />
            </li>
          ))}
        </ul>
      )}

      {remaining > 0 && (
        <div className="mt-12 flex flex-col items-center gap-3">
          <button
            ref={moreButton}
            type="button"
            onClick={loadMore}
            className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-ink bg-white px-7 text-sm font-medium text-ink transition-[background-color,color,transform] duration-300 hover:bg-ink hover:text-paper active:scale-[0.98]"
          >
            Load more posts
            <ArrowIcon className="size-4 rotate-90 transition-transform duration-300 group-hover:translate-y-0.5" />
          </button>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-ink-3">
            {(lead ? 1 : 0) + shown.length} of {filtered.length} shown
          </p>
        </div>
      )}
    </div>
  );
}
