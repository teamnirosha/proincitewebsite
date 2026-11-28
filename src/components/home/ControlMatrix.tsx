"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowIcon, cx } from "@/components/ui/primitives";
import { CONTROL_THEMES, MATRIX_FRAMEWORKS, type Coverage } from "@/content/control-themes";

const COVERAGE_META: Record<Coverage, { label: string; text: string; dot: string }> = {
  core: { label: "Core", text: "text-signal", dot: "bg-signal" },
  partial: { label: "Partial", text: "text-verdigris", dot: "bg-verdigris" },
  none: { label: "—", text: "text-ink-3", dot: "bg-rule-strong" },
};

/**
 * Simple, minimal control-theme selector (ARIA tabs + clean 2-column grid).
 */
export function ControlMatrix() {
  const [sel, setSel] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const fw = MATRIX_FRAMEWORKS[sel];
  const addressed = CONTROL_THEMES.filter((t) => t.coverage[fw.slug] !== "none");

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
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Choose a framework"
          className="inline-flex flex-wrap gap-1 rounded-full border border-line bg-white p-1 shadow-[var(--shadow-card)]"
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
                "min-h-9 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300",
                i === sel ? "bg-ink text-paper" : "text-ink-2 hover:text-ink",
              )}
            >
              {f.short}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-ink-3">
          <span>
            <strong className="font-mono text-sm font-medium text-ink">{addressed.length}</strong>/{CONTROL_THEMES.length} themes
          </span>
          <span className="h-3.5 w-px bg-rule" aria-hidden="true" />
          <Link
            href={`/standards/${fw.slug}`}
            className="group inline-flex min-h-11 items-center gap-1.5 font-medium text-ink transition-colors hover:text-signal"
          >
            <span>{fw.short} guide</span>
            <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${sel}`}
        aria-live="polite"
        className="grid gap-3 sm:grid-cols-2"
      >
        {CONTROL_THEMES.map((t) => {
          const cov = t.coverage[fw.slug];
          const meta = COVERAGE_META[cov];
          const isCovered = cov !== "none";

          return (
            <div
              key={t.id}
              className={cx(
                "flex items-start justify-between gap-4 rounded-xl border px-5 py-4 transition-all duration-300",
                isCovered ? "border-line bg-white shadow-[var(--shadow-card)]" : "border-line/60 bg-paper/60 opacity-55",
              )}
            >
              <div>
                <h3 className={cx("text-sm font-semibold", isCovered ? "text-ink" : "text-ink-3")}>{t.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-3">{t.description}</p>
              </div>
              <span className={cx("inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.6875rem] font-medium", meta.text)}>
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
