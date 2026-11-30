"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowIcon, cx } from "@/components/ui/primitives";
import type { LatestUpdate } from "@/content/updates";
import { twoTone } from "@/lib/two-tone";

const CATEGORIES = [
  { id: "all", label: "All Updates" },
  { id: "cmmi", label: "CMMI & Process" },
  { id: "ai-governance", label: "AI Governance" },
  { id: "privacy", label: "Privacy & DPDP" },
  { id: "cybersecurity", label: "Cyber & Banking (RBI/SEBI)" },
  { id: "iso", label: "ISO Standards" },
] as const;

function formatUpdateDate(dateStr: string) {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export function UpdatesExplorer({ initialUpdates }: { initialUpdates: LatestUpdate[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const filteredUpdates = useMemo(() => {
    return initialUpdates.filter((u) => {
      const matchesCategory = activeCategory === "all" || u.category === activeCategory;
      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        u.title.toLowerCase().includes(q) ||
        u.issuer.toLowerCase().includes(q) ||
        u.summary.toLowerCase().includes(q) ||
        u.affectedEntities.some((e) => e.toLowerCase().includes(q)) ||
        u.keyChanges.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [initialUpdates, activeCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Filter and search toolbar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-card)] sm:p-5 md:flex-row md:items-center md:justify-between">
        {/* Category tabs */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cx(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                  isSelected
                    ? "bg-ink text-paper shadow-sm"
                    : "bg-paper-2 text-ink-2 hover:bg-rule hover:text-ink",
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search input */}
        <div className="relative min-w-[220px] max-w-sm">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search circulars, CMMI, ISO..."
            className="w-full rounded-full border border-line bg-canvas px-4 py-1.5 text-xs text-ink placeholder:text-ink-3 focus:border-ink focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ink-3 hover:text-ink"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Results count banner */}
      <div className="flex items-center justify-between text-xs text-ink-3">
        <p className="font-mono uppercase tracking-wider">
          Showing {filteredUpdates.length} of {initialUpdates.length} regulatory advisories
        </p>
        {(activeCategory !== "all" || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setSearchQuery("");
            }}
            className="text-signal hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Updates Cards List */}
      {filteredUpdates.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-rule-strong bg-white/50 p-12 text-center">
          <p className="font-display text-lg text-ink">No updates found matching your filter.</p>
          <p className="mt-2 text-xs text-ink-3">Try choosing another category or clearing your search query.</p>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredUpdates.map((update) => {
            const isExpanded = expandedSlug === update.slug;
            return (
              <article
                key={update.slug}
                className="card-lift relative rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-300 sm:p-8"
              >
                {/* Meta header bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center rounded-md bg-night px-2.5 py-1 font-mono text-[0.625rem] font-semibold uppercase tracking-wider text-paper">
                      {update.issuer}
                    </span>
                    <span className="inline-flex items-center rounded-md bg-paper-2 px-2.5 py-1 font-mono text-[0.625rem] font-medium uppercase tracking-wider text-ink-2">
                      {update.categoryLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-ink-3">
                    <span className="font-mono text-[0.6875rem]">{formatUpdateDate(update.publishedDate)}</span>
                  </div>
                </div>

                {/* Title */}
                <h2 className="mt-4 font-display text-xl leading-snug text-ink sm:text-2xl">
                  {twoTone(update.title)}
                </h2>

                {/* Executive summary */}
                <p className="mt-3 text-sm leading-relaxed text-ink-2 sm:text-[0.9375rem]">
                  {update.summary}
                </p>

                {/* Effective deadline banner if present */}
                {update.effectiveDeadline && (
                  <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-signal/20 bg-signal/5 px-3.5 py-2 text-xs text-signal">
                    <span className="font-bold">⏰ Compliance Timeline:</span>
                    <span className="font-medium text-ink-2">{update.effectiveDeadline}</span>
                  </div>
                )}

                {/* Affected entities tags */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[0.625rem] font-semibold uppercase tracking-wider text-ink-3">
                    Affected Scope:
                  </span>
                  {update.affectedEntities.map((entity, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-line bg-paper px-2.5 py-0.5 text-[0.6875rem] text-ink-2"
                    >
                      {entity}
                    </span>
                  ))}
                </div>

                {/* Expandable Key Changes & Action Required */}
                {isExpanded && (
                  <div className="mt-6 space-y-5 rounded-xl border border-rule bg-canvas/60 p-5 text-sm">
                    {/* Key regulatory changes */}
                    <div>
                      <h3 className="font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-ink">
                        Key Regulatory &amp; Model Changes
                      </h3>
                      <ul className="mt-2.5 space-y-2">
                        {update.keyChanges.map((change, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                            <span>{change}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action required */}
                    <div className="border-t border-rule pt-4">
                      <h3 className="font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-ink">
                        Recommended Immediate Action
                      </h3>
                      <ul className="mt-2.5 space-y-2">
                        {update.actionRequired.map((action, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs leading-relaxed text-ink">
                            <span className="font-mono text-signal">✓</span>
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Footer action bar */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-4">
                  <button
                    type="button"
                    onClick={() => setExpandedSlug(isExpanded ? null : update.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition-colors hover:text-signal"
                  >
                    <span>{isExpanded ? "Hide advisory details" : "Read key changes & action plan"}</span>
                    <span className="text-signal">{isExpanded ? "▲" : "▼"}</span>
                  </button>

                  <div className="flex items-center gap-4">
                    {update.officialSourceUrl && (
                      <a
                        href={update.officialSourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-ink-3 transition-colors hover:text-ink"
                      >
                        Official announcement <ArrowIcon className="size-3 -rotate-45" />
                      </a>
                    )}
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-signal"
                    >
                      Discuss readiness <ArrowIcon className="size-3" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
