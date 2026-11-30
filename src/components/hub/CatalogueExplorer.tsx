"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from "react";
import { KindBadge, StatusBadge } from "@/components/ui/primitives";
import { CATALOGUE } from "@/content/catalogue";
import { DOMAIN_BY_SLUG, DOMAINS, KINDS } from "@/content/taxonomy";
import type { DomainSlug, EntryKind, Jurisdiction } from "@/content/types";
import { twoTone } from "@/lib/two-tone";

const JURISDICTIONS: Jurisdiction[] = [
  "International",
  "India",
  "United States",
  "European Union",
  "Middle East",
  "Asia-Pacific",
];

type Filters = { q: string; kind: EntryKind | "all"; domain: DomainSlug | "all"; jurisdiction: Jurisdiction | "all" };
const EMPTY: Filters = { q: "", kind: "all", domain: "all", jurisdiction: "all" };

function normalize(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

/** Precomputed search haystack per entry. */
const INDEX = CATALOGUE.map((e) => ({
  entry: e,
  haystack: normalize(
    [e.name, e.subject, e.summary, e.publisher ?? "", e.jurisdiction, DOMAIN_BY_SLUG[e.domain].name].join(" "),
  ),
}));

/**
 * Server-rendered with the full catalogue (so all entries are in the initial
 * HTML), then progressively enhanced with search and filters. Filter state is
 * mirrored to the URL query string for shareable links.
 */
export function CatalogueExplorer() {
  const [filters, setFilters] = useState<Filters>(EMPTY);
  const deferredQ = useDeferredValue(filters.q);
  const ids = { q: useId(), kind: useId(), domain: useId(), jur: useId() };

  // Read initial filters from the URL after hydration (avoids a dynamic render).
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const domain = sp.get("domain");
    const kind = sp.get("kind");
    const jurisdiction = sp.get("jurisdiction");
    const q = sp.get("q");
    const next: Filters = { ...EMPTY };
    if (domain && domain in DOMAIN_BY_SLUG) next.domain = domain as DomainSlug;
    if (kind && KINDS.some((k) => k.kind === kind)) next.kind = kind as EntryKind;
    if (jurisdiction && (JURISDICTIONS as string[]).includes(jurisdiction)) next.jurisdiction = jurisdiction as Jurisdiction;
    if (q) next.q = q.slice(0, 80);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from URL after hydration
    setFilters(next);
  }, []);

  useEffect(() => {
    const sp = new URLSearchParams();
    if (filters.q) sp.set("q", filters.q);
    if (filters.kind !== "all") sp.set("kind", filters.kind);
    if (filters.domain !== "all") sp.set("domain", filters.domain);
    if (filters.jurisdiction !== "all") sp.set("jurisdiction", filters.jurisdiction);
    const qs = sp.toString();
    const url = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
    if (url !== `${window.location.pathname}${window.location.search}`) window.history.replaceState(null, "", url);
  }, [filters]);

  const results = useMemo(() => {
    const terms = normalize(deferredQ).split(" ").filter(Boolean);
    return INDEX.filter(({ entry, haystack }) => {
      if (filters.kind !== "all" && entry.kind !== filters.kind) return false;
      if (filters.domain !== "all" && entry.domain !== filters.domain) return false;
      if (filters.jurisdiction !== "all" && entry.jurisdiction !== filters.jurisdiction) return false;
      return terms.every((t) => haystack.includes(t));
    }).map((r) => r.entry);
  }, [deferredQ, filters.kind, filters.domain, filters.jurisdiction]);

  const grouped = useMemo(
    () =>
      DOMAINS.map((domain, i) => ({
        domain,
        num: String(i + 1).padStart(2, "0"),
        items: results.filter((e) => e.domain === domain.slug),
      })).filter((g) => g.items.length > 0),
    [results],
  );

  const active = filters.q !== "" || filters.kind !== "all" || filters.domain !== "all" || filters.jurisdiction !== "all";
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) => setFilters((f) => ({ ...f, [key]: value }));

  const selectClass =
    "mt-2 block min-h-12 w-full appearance-none rounded-lg border border-rule-strong bg-paper transition-colors hover:border-ink bg-[length:12px] bg-[right_1rem_center] bg-no-repeat px-4 pr-10 text-[0.9375rem] text-ink focus-visible:border-ink";
  const chevron = {
    backgroundImage:
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' fill='none' stroke='%230f1b2a' stroke-width='1.5'/%3E%3C/svg%3E\")",
  };

  // Filter feedback: a short settle on the visible results whenever the result
  // set changes (skipped on first render and under reduced motion).
  const listRef = useRef<HTMLDivElement>(null);
  const resultKey = results.map((r) => r.slug).join(",");
  const firstRun = useRef(true);
  useGSAP(
    () => {
      if (firstRun.current) {
        firstRun.current = false;
        return;
      }
      if (!listRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const cards = listRef.current.querySelectorAll("li");
      if (!cards.length) return;
      gsap.fromTo(
        cards,
        { opacity: 0.35, y: 10 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", stagger: { each: 0.02, amount: 0.25 }, clearProps: "transform" },
      );
    },
    { dependencies: [resultKey], scope: listRef },
  );

  return (
    <div data-reveal>
      <form role="search" aria-label="Filter the knowledge hub" onSubmit={(e) => e.preventDefault()} className="grid gap-4 rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] md:grid-cols-12 md:p-6">
        <div className="md:col-span-12 lg:col-span-4">
          <label htmlFor={ids.q} className="eyebrow text-ink-3">
            Search
          </label>
          <div className="relative mt-2">
            <svg viewBox="0 0 20 20" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-3" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="m13 13 4.5 4.5" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <input
              id={ids.q}
              type="search"
              value={filters.q}
              onChange={(e) => set("q", e.target.value)}
              placeholder="e.g. 27001, privacy, RBI, AI"
              autoComplete="off"
              maxLength={80}
              className="block min-h-12 w-full rounded-lg border border-rule-strong bg-paper pr-4 pl-11 transition-colors hover:border-ink text-[0.9375rem] placeholder:text-ink-3 focus-visible:border-ink"
            />
          </div>
        </div>
        <div className="md:col-span-4 lg:col-span-3">
          <label htmlFor={ids.kind} className="eyebrow text-ink-3">
            Type
          </label>
          <select id={ids.kind} value={filters.kind} onChange={(e) => set("kind", e.target.value as Filters["kind"])} className={selectClass} style={chevron}>
            <option value="all">All types</option>
            {KINDS.map((k) => (
              <option key={k.kind} value={k.kind}>
                {k.label}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-4 lg:col-span-3">
          <label htmlFor={ids.domain} className="eyebrow text-ink-3">
            Domain
          </label>
          <select id={ids.domain} value={filters.domain} onChange={(e) => set("domain", e.target.value as Filters["domain"])} className={selectClass} style={chevron}>
            <option value="all">All domains</option>
            {DOMAINS.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.short}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-4 lg:col-span-2">
          <label htmlFor={ids.jur} className="eyebrow text-ink-3">
            Jurisdiction
          </label>
          <select id={ids.jur} value={filters.jurisdiction} onChange={(e) => set("jurisdiction", e.target.value as Filters["jurisdiction"])} className={selectClass} style={chevron}>
            <option value="all">All</option>
            {JURISDICTIONS.map((j) => (
              <option key={j} value={j}>
                {j}
              </option>
            ))}
          </select>
        </div>
      </form>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink pb-4">
        <p className="font-mono text-xs tracking-[0.08em] text-ink-2" role="status" aria-live="polite">
          {results.length} of {CATALOGUE.length} standards &amp; frameworks
          {filters.domain !== "all" && <> · {DOMAIN_BY_SLUG[filters.domain].short}</>}
        </p>
        {active && (
          <button type="button" onClick={() => setFilters(EMPTY)} className="text-sm font-medium text-signal underline-offset-4 hover:underline">
            Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-display text-title">No standards or frameworks match those filters.</p>
          <p className="mt-3 text-ink-2">
            Try a broader search, or{" "}
            <Link href="/contact" className="text-signal underline underline-offset-4">
              ask us about it directly
            </Link>
            .
          </p>
        </div>
      ) : (
        <div ref={listRef} className="mt-10 space-y-14">
          {grouped.map(({ domain, num, items }) => (
            <section key={domain.slug} aria-labelledby={`domain-${domain.slug}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-rule pb-3">
                <h2 id={`domain-${domain.slug}`} className="font-display text-title text-ink">
                  <span className="mr-3 font-mono text-xs text-signal">{num}</span>
                  {twoTone(domain.short)}
                </h2>
                <span className="font-mono text-xs text-ink-3">
                  {items.length} {items.length === 1 ? "entry" : "entries"}
                </span>
              </div>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((e) => (
                  <li key={e.slug} className="card-lift group relative flex flex-col rounded-xl border border-line bg-white p-6">
                    <div className="flex items-center justify-between gap-3">
                      <KindBadge kind={e.kind} />
                      <span className="font-mono text-[0.6875rem] tracking-[0.06em] text-ink-3">{e.jurisdiction}</span>
                    </div>
                    <h3 className="mt-5 font-display text-xl leading-tight">
                      <Link href={`/standards/${e.slug}`} className="after:absolute after:inset-0 after:rounded-xl group-hover:text-signal">
                        {e.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-ink-3">{e.subject}</p>
                    <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-ink-2">{e.summary}</p>
                    <div className="mt-auto flex items-center justify-between border-t border-rule pt-4 mt-6">
                      <StatusBadge status={e.status} />
                      <span className="font-mono text-[0.6875rem] text-ink-3">{domain.short}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
