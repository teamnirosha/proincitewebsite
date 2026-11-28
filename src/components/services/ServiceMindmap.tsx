"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowIcon, cx } from "@/components/ui/primitives";

export interface MindmapLeaf {
  label: string;
  detail: string;
}

export interface MindmapBranch {
  id: string;
  index: string;
  /** Text on the map node (short). */
  label: string;
  /** Full title in the explanation panel. */
  title: string;
  summary: string;
  meta?: { label: string; text: string };
  facts?: { label: string; items: string[] }[];
  href?: string;
  hrefLabel?: string;
  leaves: MindmapLeaf[];
}

export interface MindmapData {
  root: { label: string; kicker: string; detail: string };
  /** Word used in the panel kicker for a branch, e.g. "Phase". */
  branchNoun?: string;
  branches: MindmapBranch[];
}

type Sel = { b: -1; l: -1 } | { b: number; l: number };
const ROOT: Sel = { b: -1, l: -1 };
const key = (s: Sel) => `${s.b}:${s.l}`;

/* ── Desktop geometry (viewBox units; width 1000) ─────────────────────────── */
const W = 1000;
const LEAF_GAP = 50;
const GROUP_GAP = 34;
const PAD = 46;
const X = { root: 500, branchR: 690, branchL: 310, leafR: 812, leafL: 188 };

interface Placed {
  side: "L" | "R";
  x: number;
  y: number;
  leaves: { x: number; y: number }[];
}

function layout(branches: MindmapBranch[]) {
  const nR = Math.ceil(branches.length / 2);
  // Clockwise from top-right: right side top→bottom, then left side bottom→top.
  const right = branches.slice(0, nR).map((_, i) => i);
  const left = branches
    .slice(nR)
    .map((_, i) => nR + i)
    .reverse();
  const column = (ids: number[]) => {
    let cursor = 0;
    const out = ids.map((id, gi) => {
      if (gi > 0) cursor += LEAF_GAP + GROUP_GAP;
      const n = Math.max(1, branches[id].leaves.length);
      const ys = Array.from({ length: n }, (_, i) => cursor + i * LEAF_GAP);
      cursor = ys[ys.length - 1];
      return { id, ys };
    });
    return { out, height: cursor };
  };
  const R = column(right);
  const L = column(left);
  const H = Math.max(R.height, L.height, 260) + PAD * 2;
  const placed: Placed[] = new Array(branches.length);
  for (const [col, side] of [
    [R, "R"],
    [L, "L"],
  ] as const) {
    const off = (H - col.height) / 2;
    for (const { id, ys } of col.out) {
      const leafYs = ys.map((y) => y + off);
      placed[id] = {
        side,
        x: side === "R" ? X.branchR : X.branchL,
        y: leafYs.reduce((a, b) => a + b, 0) / leafYs.length,
        leaves: leafYs.map((y) => ({ x: side === "R" ? X.leafR : X.leafL, y })),
      };
    }
  }
  return { H, placed, rootY: H / 2 };
}

const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const mx = (x1 + x2) / 2;
  return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
};

/**
 * Interactive, accessible mindmap.
 * - Desktop (lg+): SVG connectors under absolutely positioned HTML buttons.
 * - Below lg: a stacked tree; branches are disclosure buttons (aria-expanded).
 * - Arrow keys move between nodes (roving tabindex); selection follows focus.
 *   Enter/Space toggles a branch in the stacked layout.
 * - The explanation panel is a polite live region.
 * - Motion: CSS-only connector draw and highlight, disabled for reduced motion.
 */
export function ServiceMindmap({ data, label, hint = true }: { data: MindmapData; label: string; hint?: boolean }) {
  const [sel, setSel] = useState<Sel>(ROOT);
  const [collapsed, setCollapsed] = useState(false);
  const uid = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const nodeId = (mode: "d" | "m", s: Sel) => `${uid}-${mode}-${s.b}-${s.l}`;
  const geo = useMemo(() => layout(data.branches), [data.branches]);

  // Draw connectors once the map scrolls into view (CSS handles the animation).
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.dataset.drawn = "true";
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.drawn = "true";
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const expanded = (b: number) => sel.b === b && !collapsed;
  const select = (s: Sel) => {
    if (key(s) !== key(sel)) setCollapsed(false);
    setSel(s);
  };

  const order = (mode: "d" | "m"): Sel[] => {
    const list: Sel[] = [ROOT];
    data.branches.forEach((br, b) => {
      list.push({ b, l: -1 });
      if (mode === "d" || expanded(b)) br.leaves.forEach((_, l) => list.push({ b, l }));
    });
    return list;
  };

  const onKey = (mode: "d" | "m") => (e: KeyboardEvent) => {
    const list = order(mode);
    const at = list.findIndex((s) => key(s) === key(sel));
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = Math.min(list.length - 1, at + 1);
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = Math.max(0, at - 1);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = list.length - 1;
    else return;
    e.preventDefault();
    const s = list[next];
    select(s);
    // Focus after render so newly expanded leaves exist.
    requestAnimationFrame(() => document.getElementById(nodeId(mode, s))?.focus());
  };

  const nodeProps = (mode: "d" | "m", s: Sel) => ({
    id: nodeId(mode, s),
    type: "button" as const,
    tabIndex: key(s) === key(sel) ? 0 : -1,
    "aria-controls": `${uid}-${mode}-panel`,
    // Arrow keys select explicitly (see onKey) and Tab lands on the selected
    // node (roving tabindex), so no focus handler is needed. A focus handler
    // would also make a tap select-then-toggle a branch in one gesture.
    onClick: () => select(s),
  });

  const branchActive = (b: number) => sel.b === b;
  const leafState = (b: number, l: number) => (sel.b === b && sel.l === l ? "on" : sel.b === b ? "near" : "off");

  /* ── Explanation panel ──────────────────────────────────────────────────── */
  const panel = (mode: "d" | "m") => {
    let body: ReactNode;
    if (sel.b === -1) {
      body = (
        <>
          <p className="eyebrow text-signal-on-ink">{data.root.kicker}</p>
          <h3 className="mt-3 font-display text-2xl leading-tight text-paper">{data.root.label}</h3>
          <p className="mt-3 max-w-3xl leading-relaxed text-mist">{data.root.detail}</p>
        </>
      );
    } else {
      const br = data.branches[sel.b];
      const leaf = sel.l >= 0 ? br.leaves[sel.l] : undefined;
      body = (
        <>
          <p className="eyebrow text-signal-on-ink">
            {br.index} · {leaf ? br.title : (data.branchNoun ?? "Branch")}
          </p>
          <h3 className="mt-3 font-display text-2xl leading-tight text-paper">{leaf ? leaf.label : br.title}</h3>
          <p className="mt-3 max-w-3xl leading-relaxed text-mist">{leaf ? leaf.detail : br.summary}</p>
          {!leaf && br.meta && (
            <p className="mt-4 text-sm text-mist">
              <span className="font-medium text-paper">{br.meta.label}:</span> {br.meta.text}
            </p>
          )}
          {!leaf && br.facts && br.facts.length > 0 && (
            <div className={cx("mt-6 grid gap-6 border-t border-white/10 pt-6", br.facts.length > 1 && "sm:grid-cols-2")}>
              {br.facts.map((f) => (
                <div key={f.label}>
                  <p className="eyebrow text-teal-on-ink">{f.label}</p>
                  <ul className="mt-3 space-y-2 text-sm text-mist">
                    {f.items.map((it) => (
                      <li key={it} className="flex gap-2.5">
                        <span className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-teal-on-ink" aria-hidden="true" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          {br.href && (
            <Link
              href={br.href}
              className="group mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-paper hover:text-signal-on-ink"
            >
              {br.hrefLabel ?? "Learn more"}
              <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </>
      );
    }
    return (
      <div id={`${uid}-${mode}-panel`} aria-live="polite" className="mm-panel">
        <div key={key(sel)} className="motion-safe:animate-[mm-in_0.4s_var(--ease-out-quint)_both]">
          {body}
        </div>
      </div>
    );
  };

  const { H, placed, rootY } = geo;

  return (
    <div ref={wrap} data-mindmap className="surface-night on-ink relative overflow-hidden rounded-3xl text-paper">
      {/* ── Desktop canvas ── */}
      <div className="hidden lg:block">
        <div
          role="group"
          aria-label={label}
          onKeyDown={onKey("d")}
          className="relative mx-auto max-w-[68rem] px-6 pt-6"
        >
          <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
              {placed.map((p, b) => (
                <g key={b}>
                  <path
                    d={curve(X.root, rootY, p.x, p.y)}
                    pathLength={1}
                    className={cx("mm-link", branchActive(b) && "mm-link-on")}
                  />
                  {p.leaves.map((lf, l) => {
                    const st = leafState(b, l);
                    return (
                      <path
                        key={l}
                        d={curve(p.x, p.y, lf.x, lf.y)}
                        pathLength={1}
                        className={cx("mm-link mm-link-leaf", st === "on" && "mm-leaf-on", st === "near" && "mm-leaf-near")}
                      />
                    );
                  })}
                </g>
              ))}
            </svg>

            {/* Root */}
            <button
              {...nodeProps("d", ROOT)}
              aria-pressed={sel.b === -1}
              className={cx(
                "absolute z-10 w-max max-w-[9rem] -translate-x-1/2 -translate-y-1/2 rounded-2xl border px-4 py-3 text-center font-display text-[1.0625rem] leading-tight transition-[background-color,border-color,box-shadow,color] duration-300",
                sel.b === -1
                  ? "border-signal-on-ink bg-signal-deep text-paper shadow-[0_0_0_6px_rgba(240,138,99,0.16)]"
                  : "border-signal-on-ink/60 bg-night-2 text-paper hover:border-signal-on-ink",
              )}
              style={{ left: `${(X.root / W) * 100}%`, top: `${(rootY / H) * 100}%` }}
            >
              {data.root.label}
            </button>

            {data.branches.map((br, b) => {
              const p = placed[b];
              return (
                <div key={br.id}>
                  <button
                    {...nodeProps("d", { b, l: -1 })}
                    aria-expanded={true}
                    aria-pressed={sel.b === b && sel.l === -1}
                    className={cx(
                      "absolute z-10 flex w-max max-w-[11rem] -translate-x-1/2 -translate-y-1/2 items-baseline gap-2 rounded-xl border px-3.5 py-2.5 text-left text-[0.9375rem] leading-snug font-medium transition-[background-color,border-color,color] duration-300",
                      sel.b === b && sel.l === -1
                        ? "border-paper bg-paper text-ink"
                        : sel.b === b
                          ? "border-signal-on-ink bg-night-2 text-paper"
                          : "border-white/20 bg-night-2 text-paper hover:border-white/50",
                    )}
                    style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
                  >
                    <span className={cx("font-mono text-[0.6875rem]", sel.b === b && sel.l === -1 ? "text-signal" : "text-signal-on-ink")}>
                      {br.index}
                    </span>
                    {br.label}
                  </button>
                  {br.leaves.map((lf, l) => {
                    const st = leafState(b, l);
                    const pos = p.leaves[l];
                    return (
                      <button
                        key={lf.label}
                        {...nodeProps("d", { b, l })}
                        aria-pressed={st === "on"}
                        className={cx(
                          "absolute z-10 w-max max-w-[10.25rem] -translate-y-1/2 rounded-lg border px-3 py-1.5 text-[0.8125rem] leading-snug transition-[background-color,border-color,color] duration-300",
                          p.side === "L" ? "-translate-x-full text-right" : "text-left",
                          st === "on"
                            ? "border-teal-on-ink bg-teal-on-ink text-night"
                            : st === "near"
                              ? "border-teal-on-ink/60 bg-night-2 text-paper"
                              : "border-white/12 bg-night-2/90 text-mist hover:border-white/40 hover:text-paper",
                        )}
                        style={{ left: `${(pos.x / W) * 100}%`, top: `${(pos.y / H) * 100}%` }}
                      >
                        {lf.label}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
        <div className="border-t border-white/10 bg-night/40 px-8 py-8 xl:px-10">{panel("d")}</div>
      </div>

      {/* ── Stacked layout (below lg) ── */}
      <div className="p-4 sm:p-6 lg:hidden">
        <div role="group" aria-label={label} onKeyDown={onKey("m")}>
          <button
            {...nodeProps("m", ROOT)}
            aria-pressed={sel.b === -1}
            className={cx(
              "w-full rounded-2xl border px-5 py-4 text-left font-display text-xl leading-tight transition-colors duration-300",
              sel.b === -1 ? "border-signal-on-ink bg-signal-deep text-paper" : "border-signal-on-ink/60 bg-night-2 text-paper",
            )}
          >
            <span className="eyebrow block text-signal-on-ink">{data.root.kicker}</span>
            <span className="mt-1.5 block">{data.root.label}</span>
          </button>
          {sel.b === -1 && <div className="mt-3 rounded-2xl border border-white/10 bg-night/50 p-5">{panel("m")}</div>}

          <ol className="relative mt-3 space-y-3 border-l border-white/15 pl-4 sm:ml-2 sm:pl-5">
            {data.branches.map((br, b) => {
              const open = expanded(b);
              return (
                <li key={br.id} className="relative">
                  <span
                    className={cx(
                      "absolute top-6 -left-4 h-px w-4 sm:-left-5 sm:w-5",
                      branchActive(b) ? "bg-signal-on-ink" : "bg-white/15",
                    )}
                    aria-hidden="true"
                  />
                  <button
                    {...nodeProps("m", { b, l: -1 })}
                    aria-expanded={open}
                    onClick={() => {
                      if (sel.b === b && sel.l === -1) setCollapsed((c) => !c);
                      else select({ b, l: -1 });
                    }}
                    className={cx(
                      "flex min-h-12 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left font-medium transition-colors duration-300",
                      sel.b === b && sel.l === -1
                        ? "border-paper bg-paper text-ink"
                        : branchActive(b)
                          ? "border-signal-on-ink bg-night-2 text-paper"
                          : "border-white/20 bg-night-2 text-paper",
                    )}
                  >
                    <span className={cx("font-mono text-xs", sel.b === b && sel.l === -1 ? "text-signal" : "text-signal-on-ink")}>
                      {br.index}
                    </span>
                    <span className="flex-1">{br.label}</span>
                    <svg viewBox="0 0 16 16" className={cx("size-4 shrink-0 transition-transform duration-300", open && "rotate-180")} aria-hidden="true">
                      <path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </button>
                  {open && (
                    <div className="mt-2 pl-3">
                      <ul className="space-y-2 border-l border-teal-on-ink/40 pl-3">
                        {br.leaves.map((lf, l) => {
                          const st = leafState(b, l);
                          return (
                            <li key={lf.label}>
                              <button
                                {...nodeProps("m", { b, l })}
                                aria-pressed={st === "on"}
                                onClick={() => select({ b, l })}
                                className={cx(
                                  "min-h-11 w-full rounded-lg border px-3.5 py-2 text-left text-sm transition-colors duration-300",
                                  st === "on" ? "border-teal-on-ink bg-teal-on-ink text-night" : "border-white/15 bg-night-2 text-mist",
                                )}
                              >
                                {lf.label}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="mt-3 rounded-2xl border border-white/10 bg-night/50 p-5">{panel("m")}</div>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {hint && (
        <p className="border-t border-white/10 px-6 py-3 text-xs text-mist-2 lg:px-8">
          Select a node — or use the arrow keys — to see how it connects.
        </p>
      )}
    </div>
  );
}
