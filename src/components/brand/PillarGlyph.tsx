import type { PillarSlug } from "@/content/types";

/**
 * Original line glyphs for the four service pillars (decorative).
 * advisory: a plotted route · training: stacked layers · audits: a lens over
 * a grid · certification readiness: a sealed register frame.
 */
export function PillarGlyph({ pillar, className }: { pillar: PillarSlug; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      {pillar === "advisory" && (
        <g {...common}>
          <path d="M8 52 22 34l12 8 22-26" />
          <path d="M44 16h12v12" />
          <circle cx="22" cy="34" r="3" className="fill-signal stroke-none" />
          <path d="M8 58h48" strokeOpacity=".35" />
        </g>
      )}
      {pillar === "training" && (
        <g {...common}>
          <path d="M32 10 56 22 32 34 8 22Z" />
          <path d="M8 32l24 12 24-12" strokeOpacity=".6" />
          <path d="M8 42l24 12 24-12" strokeOpacity=".35" />
          <circle cx="32" cy="22" r="2.6" className="fill-signal stroke-none" />
        </g>
      )}
      {pillar === "audits-assessments" && (
        <g {...common}>
          <path d="M8 8h36M8 20h36M8 32h24M8 44h20M8 8v36M20 8v36M32 8v24" strokeOpacity=".3" />
          <circle cx="38" cy="38" r="12" />
          <path d="m47 47 9 9" />
          <circle cx="38" cy="38" r="3" className="fill-signal stroke-none" />
        </g>
      )}
      {pillar === "certification-readiness" && (
        <g {...common}>
          <rect x="10" y="8" width="36" height="46" rx="2" />
          <path d="M18 20h20M18 28h20M18 36h12" strokeOpacity=".5" />
          <circle cx="46" cy="46" r="9" className="fill-paper" />
          <path d="m42 46 3 3 6-6" />
          <circle cx="46" cy="46" r="9" />
        </g>
      )}
    </svg>
  );
}
