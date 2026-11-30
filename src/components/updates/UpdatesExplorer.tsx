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
  { id: "cybersecurity", label: "Cyber & Banking" },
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
      {/* Clean editorial filter bar */}
      <div className="flex flex-col gap-4 border-b border-rule pb-5 md:flex-row md:items-center md:justify-between">
        {/* Category buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cx(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all",
                  isSelected
                    ? "bg-ink text-paper shadow-sm"
                    : "text-ink-2 hover:bg-white hover:text-ink hover:shadow-sm",
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Minimal Search input */}
        <div className="relative min-w-[220px] max-w-xs">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search circulars or standards…"
            className="w-full rounded-full border border-line bg-white px-4 py-1.5 text-xs text-ink placeholder:text-ink-3 transition-colors focus:border-ink focus:outline-none"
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

      {/* Clean list of advisories */}
      {filteredUpdates.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-rule-strong bg-white/40 p-12 text-center">
          <p className="font-display text-lg text-ink">No updates found matching your filter.</p>
          <p className="mt-2 text-xs text-ink-3">Try choosing another category or clearing your search query.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredUpdates.map((update) => {
            const isExpanded = expandedSlug === update.slug;
            return (
              <article
                key={update.slug}
                className="card-lift relative rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-all sm:p-8"
              >
                {/* Meta row: Clean text without boxed pills */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-3">
                  <span className="font-semibold text-signal">{update.issuer}</span>
                  <span aria-hidden="true">·</span>
                  <span>{update.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={update.publishedDate}>{formatUpdateDate(update.publishedDate)}</time>
                </div>

                {/* Title */}
                <h2 className="mt-3 font-display text-xl font-light leading-snug text-ink sm:text-[1.4375rem]">
                  {twoTone(update.title)}
                </h2>

                {/* Executive summary */}
                <p className="mt-3 text-sm leading-relaxed text-ink-2 sm:text-[0.9375rem]">
                  {update.summary}
                </p>

                {/* Minimalist Scope & Timeline strip (clean border-left accent instead of boxes) */}
                {(update.effectiveDeadline || update.affectedEntities.length > 0) && (
                  <div className="mt-4.5 space-y-1.5 border-l-2 border-signal/40 pl-3.5 text-xs">
                    {update.effectiveDeadline && (
                      <p className="leading-snug text-ink">
                        <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-signal">
                          Timeline:
                        </span>{" "}
                        <span className="font-medium text-ink-2">{update.effectiveDeadline}</span>
                      </p>
                    )}
                    {update.affectedEntities.length > 0 && (
                      <p className="leading-snug text-ink-3">
                        <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-ink-2">
                          Scope:
                        </span>{" "}
                        <span>{update.affectedEntities.join(" · ")}</span>
                      </p>
                    )}
                  </div>
                )}

                {/* Expandable Key Changes & Action Required */}
                {isExpanded && (
                  <div className="mt-6 grid gap-6 border-t border-rule pt-6 sm:grid-cols-2">
                    {/* Key regulatory changes */}
                    <div>
                      <p className="font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-signal">
                        Key Regulatory &amp; Model Changes
                      </p>
                      <ul className="mt-3 space-y-2">
                        {update.keyChanges.map((change, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                            <span>{change}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action required */}
                    <div>
                      <p className="font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-ink">
                        Recommended Immediate Action
                      </p>
                      <ul className="mt-3 space-y-2">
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

                {/* Clean Footer Bar */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-4">
                  <button
                    type="button"
                    onClick={() => setExpandedSlug(isExpanded ? null : update.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition-colors hover:text-signal"
                  >
                    <span>{isExpanded ? "Hide details" : "Read key changes & action plan"}</span>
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
                        Official circular <ArrowIcon className="size-3 -rotate-45" />
                      </a>
                    )}
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-signal"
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
