"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { cx } from "@/components/ui/primitives";
import { CONTROL_THEMES, MATRIX_FRAMEWORKS, sharedThemes, type Coverage } from "@/content/control-themes";

const LABEL: Record<Coverage, string> = { core: "Core focus", partial: "Partly addressed", none: "Not a focus" };

function Mark({ c, active }: { c: Coverage; active: boolean }) {
  return (
    <span className="inline-flex items-center justify-center" title={LABEL[c]}>
      {c === "core" && <span className={cx("size-3.5 rounded-full", active ? "bg-signal" : "bg-ink")} aria-hidden="true" />}
      {c === "partial" && (
        <span
          className={cx("size-3.5 rounded-full border-2", active ? "border-signal bg-[linear-gradient(90deg,var(--color-signal)_50%,transparent_50%)]" : "border-ink bg-[linear-gradient(90deg,var(--color-ink)_50%,transparent_50%)]")}
          aria-hidden="true"
        />
      )}
      {c === "none" && <span className="h-px w-3 bg-rule-strong" aria-hidden="true" />}
      <span className="sr-only">{LABEL[c]}</span>
    </span>
  );
}

/**
 * Interactive control-theme matrix (ARIA tabs + data table). Fully server-
 * rendered; selecting a framework emphasizes its column and summarizes its
 * overlap with the others. Indicative, theme-level — not a clause crosswalk.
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
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-8">
        <div role="tablist" aria-label="Choose a framework" className="flex flex-wrap gap-2" onKeyDown={onKey}>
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
                "min-h-11 rounded-full border px-4 text-sm font-medium transition-[background-color,color,border-color,box-shadow] duration-300",
                i === sel
                  ? "border-ink bg-ink text-paper shadow-[0_10px_24px_-12px_rgb(12_26_43/0.6)]"
                  : "border-line bg-white text-ink-2 hover:border-ink hover:text-ink",
              )}
            >
              {f.short}
            </button>
          ))}
        </div>

        <div className="surface-card relative mt-5 overflow-x-auto rounded-2xl">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">
              Indicative control-theme coverage for {MATRIX_FRAMEWORKS.map((f) => f.short).join(", ")}. {fw.short} is highlighted.
            </caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="px-5 py-4 font-mono text-[0.6875rem] font-normal uppercase tracking-[0.1em] text-ink-3">
                  Control theme
                </th>
                {MATRIX_FRAMEWORKS.map((f, i) => (
                  <th
                    key={f.slug}
                    scope="col"
                    className={cx(
                      "px-3 py-4 text-center font-mono text-[0.6875rem] font-normal uppercase tracking-[0.08em] transition-colors",
                      i === sel ? "bg-signal-soft/60 text-signal" : "text-ink-3",
                    )}
                  >
                    {f.short}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CONTROL_THEMES.map((t) => {
                const on = t.coverage[fw.slug] !== "none";
                return (
                  <tr key={t.id} className={cx("border-b border-line/70 transition-colors last:border-0 hover:bg-paper", !on && "text-ink-3")}>
                    <th scope="row" className="px-5 py-3.5 font-normal">
                      <span className={cx("block font-medium", on ? "text-ink" : "text-ink-3")}>{t.name}</span>
                      <span className="mt-0.5 hidden text-xs text-ink-3 sm:block">{t.description}</span>
                    </th>
                    {MATRIX_FRAMEWORKS.map((f, i) => (
                      <td key={f.slug} className={cx("px-3 py-3.5 text-center transition-colors", i === sel && "bg-signal-soft/40")}>
                        <Mark c={t.coverage[f.slug]} active={i === sel} />
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-ink-3">
          <span className="inline-flex items-center gap-2"><Mark c="core" active={false} /> Core focus</span>
          <span className="inline-flex items-center gap-2"><Mark c="partial" active={false} /> Partly addressed / some entities</span>
          <span className="inline-flex items-center gap-2"><Mark c="none" active={false} /> Not a focus</span>
        </p>
      </div>

      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${sel}`}
        aria-live="polite"
        className="surface-night grain on-ink relative min-w-0 overflow-hidden rounded-2xl p-7 text-paper lg:col-span-4"
      >
        <p className="eyebrow text-signal-on-ink">Selected</p>
        <p className="mt-3 font-display text-[1.75rem] leading-tight font-light">{fw.short}</p>
        <p className="mt-2 text-sm text-mist">
          Addresses <strong className="font-medium text-paper">{addressed.length}</strong> of {CONTROL_THEMES.length} themes in this view.
        </p>
        <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
          {MATRIX_FRAMEWORKS.filter((f) => f.slug !== fw.slug).map((f) => {
            const shared = sharedThemes(fw.slug, f.slug).length;
            return (
              <li key={f.slug}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-mist">Shared with {f.short}</span>
                  <span className="font-mono text-paper">{shared}</span>
                </div>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                  <div
                    className="h-full origin-left rounded-full bg-gradient-to-r from-signal to-signal-on-ink transition-transform duration-700 ease-[var(--ease-out-quint)]"
                    style={{ transform: `scaleX(${shared / CONTROL_THEMES.length})` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
        {addressed.some((t) => t.notes?.[fw.slug]) && (
          <ul className="mt-5 space-y-2 text-xs leading-relaxed text-mist-2">
            {addressed
              .filter((t) => t.notes?.[fw.slug])
              .map((t) => (
                <li key={t.id}>
                  <span className="text-mist">{t.name}:</span> {t.notes![fw.slug]}
                </li>
              ))}
          </ul>
        )}
        <Link href={`/standards/${fw.slug}`} className="mt-6 inline-flex text-sm font-medium text-paper underline decoration-white/30 underline-offset-4 hover:decoration-signal-on-ink">
          {fw.short} in the knowledge hub →
        </Link>
      </div>
    </div>
  );
}
