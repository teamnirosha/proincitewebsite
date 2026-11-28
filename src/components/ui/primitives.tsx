import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { KIND_BY_ID } from "@/content/taxonomy";
import type { ContentStatus, EntryKind } from "@/content/types";
import { serializeJsonLd } from "@/lib/seo";

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10", className)}>{children}</div>;
}

/** Clause-style label, e.g. "§ 02 — Approach". */
export function Eyebrow({ index, children, tone = "ink" }: { index?: string; children: ReactNode; tone?: "ink" | "night" }) {
  return (
    <p className={cx("eyebrow flex items-center gap-3", tone === "night" ? "text-signal-on-ink" : "text-signal")}>
      {index && (
        <span className="font-medium" aria-hidden="true">
          § {index}
        </span>
      )}
      <span className={cx("h-px w-8", tone === "night" ? "bg-signal-on-ink/50" : "bg-signal/40")} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

type ButtonVariant = "primary" | "secondary" | "ghost-night" | "light";

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-paper shadow-[0_1px_0_rgb(255_255_255/0.12)_inset,0_10px_24px_-12px_rgb(12_26_43/0.6)] hover:bg-signal hover:shadow-[0_1px_0_rgb(255_255_255/0.15)_inset,0_14px_30px_-12px_rgb(176_54_27/0.6)]",
  secondary: "border border-ink/70 bg-white/40 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  "ghost-night": "border border-white/25 bg-white/[0.03] text-paper hover:border-paper hover:bg-paper hover:text-ink",
  light: "bg-paper text-ink shadow-[0_10px_30px_-12px_rgb(0_0_0/0.5)] hover:bg-signal-on-ink hover:shadow-[var(--shadow-glow)]",
};

export function ButtonLink({
  variant = "primary",
  magnetic = false,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant; magnetic?: boolean }) {
  const link = (
    <Link
      {...props}
      className={cx(
        "group inline-flex min-h-12 items-center gap-3 rounded-full px-6 text-[0.9375rem] font-medium tracking-[-0.005em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 active:scale-[0.98]",
        buttonStyles[variant],
        className,
      )}
    >
      {children}
      {/* Sliding arrow: exits right and re-enters from the left on hover/focus. */}
      <span className="relative inline-flex size-4 overflow-hidden" aria-hidden="true">
        <ArrowIcon className="size-4 transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:translate-x-full group-focus-visible:translate-x-full" />
        <ArrowIcon className="absolute inset-0 size-4 -translate-x-full transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:translate-x-0 group-focus-visible:translate-x-0" />
      </span>
    </Link>
  );
  // Magnetic offset is applied to a wrapper (by MotionController) so it never
  // fights the link's own CSS transitions.
  return magnetic ? (
    <span data-magnetic className="inline-flex">
      {link}
    </span>
  ) : (
    link
  );
}

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

const kindTone: Record<EntryKind, string> = {
  "certifiable-standard": "bg-ink text-paper",
  guidance: "bg-paper-3 text-ink-2",
  regulation: "bg-signal-soft text-[#7f2814]",
  framework: "bg-verdigris-soft text-verdigris",
  attestation: "bg-[#e5e0f0] text-[#45386e]",
  appraisal: "bg-[#dfe7f2] text-[#1f4170]",
  program: "bg-[#f1e6c8] text-[#664c0f]",
  credential: "bg-white text-ink-2 ring-1 ring-rule-strong",
  service: "bg-white/70 text-ink-3 ring-1 ring-rule",
};

export function KindBadge({ kind, className }: { kind: EntryKind; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.08em]",
        kindTone[kind],
        className,
      )}
    >
      {KIND_BY_ID[kind].label}
    </span>
  );
}

export function StatusBadge({ status, tone = "ink" }: { status: ContentStatus; tone?: "ink" | "night" }) {
  const night = tone === "night";
  return status === "reviewed" ? (
    <span className={cx("inline-flex items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.08em]", night ? "text-teal-on-ink" : "text-verdigris")}>
      <span className={cx("size-1.5 rounded-full", night ? "bg-teal-on-ink" : "bg-verdigris")} aria-hidden="true" />
      Source-reviewed
    </span>
  ) : (
    <span className={cx("inline-flex items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.08em]", night ? "text-mist" : "text-ink-3")}>
      <span className={cx("size-1.5 rounded-full border", night ? "border-mist" : "border-ink-3")} aria-hidden="true" />
      Starter entry
    </span>
  );
}

/** Clearly marked notice for content that is incomplete or pending verification. */
export function Notice({ title, children, tone = "pending" }: { title: string; children: ReactNode; tone?: "pending" | "info" }) {
  return (
    <aside
      className={cx(
        "rounded-r-md border-l-2 px-5 py-4 text-sm leading-relaxed",
        tone === "pending" ? "border-signal bg-signal-soft/40 text-ink-2" : "border-verdigris bg-verdigris-soft/50 text-ink-2",
      )}
    >
      <p className="eyebrow mb-1.5 text-ink">{title}</p>
      <div>{children}</div>
    </aside>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
