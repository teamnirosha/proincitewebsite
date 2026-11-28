import { cx } from "@/components/ui/primitives";

/**
 * Official Proincite square mark: crimson outer frame, white margin, and inner
 * crimson square with two opposing circular negative-space cutouts.
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <defs>
        <clipPath id="proincite-mark-inner">
          <rect x="8.5" y="8.5" width="47" height="47" />
        </clipPath>
      </defs>
      <rect width="64" height="64" rx="2" fill="#ffffff" />
      <rect x="2.75" y="2.75" width="58.5" height="58.5" fill="none" stroke="#8e1b16" strokeWidth="3.5" />
      <g clipPath="url(#proincite-mark-inner)">
        <rect x="8.5" y="8.5" width="47" height="47" fill="#8e1b16" />
        <circle cx="9.5" cy="21" r="19" fill="#ffffff" />
        <circle cx="43.5" cy="55.5" r="19" fill="#ffffff" />
      </g>
    </svg>
  );
}

export function Logo({ className, tone = "ink" }: { className?: string; tone?: "ink" | "paper" }) {
  return (
    <span className={cx("inline-flex items-center gap-3", tone === "paper" ? "text-paper" : "text-ink", className)}>
      <Mark className="size-8 shrink-0 shadow-[0_2px_10px_rgb(0_0_0/0.25)] transition-transform duration-300 group-hover/logo:scale-105" />
      <span className="flex flex-col leading-none">
        <span className="font-sans text-[1.3125rem] font-bold tracking-[-0.025em]">Proincite</span>
        <span className="mt-1 font-mono text-[0.5625rem] uppercase tracking-[0.28em] opacity-75">Consulting</span>
      </span>
    </span>
  );
}
