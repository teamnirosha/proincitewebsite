"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowIcon, cx } from "@/components/ui/primitives";
import { CONTROL_THEMES, MATRIX_FRAMEWORKS, sharedThemes, type Coverage } from "@/content/control-themes";

const COVERAGE_META: Record<Coverage, { label: string; badge: string; dot: string; rank: number }> = {
  core: { label: "Core", badge: "bg-signal-soft/75 text-signal", dot: "bg-signal", rank: 0 },
  partial: { label: "Partial", badge: "bg-verdigris-soft/80 text-verdigris", dot: "bg-verdigris", rank: 1 },
  none: { label: "Out of scope", badge: "bg-paper-2 text-ink-3", dot: "bg-rule-strong", rank: 2 },
};

/**
 * Clean 2-column control-overlap explorer:
 * Left = framework selector + compact dark overlap summary card.
 * Right = sorted list of control themes (covered themes grouped cleanly first).
 */
export function ControlMatrix() {
  const [sel, setSel] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const fw = MATRIX_FRAMEWORKS[sel];
  const addressed = CONTROL_THEMES.filter((t) => t.coverage[fw.slug] !== "none");
  const others = MATRIX_FRAMEWORKS.filter((f) => f.slug !== fw.slug);

  const sortedThemes = [...CONTROL_THEMES].sort(
    (a, b) => COVERAGE_META[a.coverage[fw.slug]].rank - COVERAGE_META[b.coverage[fw.slug]].rank,
  );

  const onKey = (e: KeyboardEvent) => {
    const n = MATRIX_FRAMEWORKS.length;
    let next = sel;
    if (e.key === "ArrowRight") next = (sel + 1) % n;
    else if (e.key === "ArrowLeft") next = (sel - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setSel(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      {/* Left rail: Framework tabs + compact overlap summary */}
      <div className="space-y-4 lg:col-span-4">
        <div
          role="tablist"
          aria-label="Choose a framework"
          className="grid grid-cols-2 gap-2"
          onKeyDown={onKey}
        >
          {MATRIX_FRAMEWORKS.map((f, i) => (
            <button
              key={f.slug}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`${base}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === sel}
              aria-controls={`${base}-panel`}
              tabIndex={i === sel ? 0 : -1}
              onClick={() => setSel(i)}
              className={cx(
                "min-h-11 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-300",
                i === sel
                  ? "border-ink bg-ink text-paper shadow-[0_10px_24px_-12px_rgb(12_26_43/0.55)]"
                  : "border-line bg-white text-ink-2 hover:border-rule-strong hover:text-ink",
              )}
            >
              {f.short}
            </button>
          ))}
        </div>

        <div className="surface-night grain on-ink rounded-2xl p-6 text-paper">
          <p className="eyebrow text-signal-on-ink">Coverage summary</p>
          <p className="mt-2 font-display text-2xl font-light">{fw.short}</p>
          <p className="mt-1 text-sm text-mist">
            Covers <strong className="font-medium text-paper">{addressed.length}</strong> of {CONTROL_THEMES.length} control themes.
          </p>

          <ul className="mt-5 space-y-3 border-t border-white/10 pt-4">
            {others.map((f) => {
              const shared = sharedThemes(fw.slug, f.slug).length;
              return (
                <li key={f.slug}>
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="text-mist">Shared with {f.short}</span>
                    <span className="font-mono text-paper">
                      {shared}/{CONTROL_THEMES.length}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                    <div
                      className="h-full origin-left rounded-full bg-gradient-to-r from-signal to-signal-on-ink transition-transform duration-500 ease-[var(--ease-out-quint)]"
                      style={{ transform: `scaleX(${shared / CONTROL_THEMES.length})` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>

          <Link
            href={`/standards/${fw.slug}`}
            className="group mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-signal-on-ink transition-colors hover:text-paper"
          >
            <span>Open {fw.short} guide</span>
            <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {/* Right panel: Clean sorted theme list */}
      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${sel}`}
        aria-live="polite"
        className="surface-card divide-y divide-rule/80 overflow-hidden rounded-2xl lg:col-span-8"
      >
        {sortedThemes.map((t) => {
          const cov = t.coverage[fw.slug];
          const meta = COVERAGE_META[cov];
          const isCovered = cov !== "none";

          return (
            <div
              key={t.id}
              className={cx(
                "flex items-center justify-between gap-4 px-5 py-3.5 transition-opacity duration-300",
                !isCovered && "bg-paper/50 opacity-60",
              )}
            >
              <div className="min-w-0">
                <h3 className={cx("text-sm font-semibold", isCovered ? "text-ink" : "text-ink-3")}>{t.name}</h3>
                <p className="mt-0.5 truncate text-xs text-ink-3">{t.description}</p>
              </div>
              <span
                className={cx(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.6875rem] font-medium",
                  meta.badge,
                )}
              >
                <span className={cx("size-1.5 rounded-full", meta.dot)} aria-hidden="true" />
                {meta.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
