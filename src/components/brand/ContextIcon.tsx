/** Original line icons for the homepage context cards (decorative). */
export type ContextIconName = "requests" | "borders" | "system" | "ai";

export function ContextIcon({ name, className }: { name: ContextIconName; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      {name === "requests" && (
        <g {...p}>
          <rect x="5" y="4" width="16" height="20" rx="2" />
          <path d="M9 10h8M9 14h8M9 18h5" />
          <rect x="11" y="9" width="16" height="19" rx="2" className="fill-white" />
          <path d="M15 15h8M15 19h8M15 23h5" />
        </g>
      )}
      {name === "borders" && (
        <g {...p}>
          <circle cx="16" cy="16" r="11" />
          <path d="M5 16h22M16 5c3.5 3.2 3.5 18.8 0 22M16 5c-3.5 3.2-3.5 18.8 0 22" />
          <circle cx="24" cy="9" r="2.4" className="fill-signal stroke-none" />
        </g>
      )}
      {name === "system" && (
        <g {...p}>
          <path d="M6 9h20M6 16h20M6 23h20" strokeOpacity=".35" />
          <circle cx="10" cy="9" r="2.5" />
          <circle cx="20" cy="16" r="2.5" className="fill-signal stroke-none" />
          <circle cx="13" cy="23" r="2.5" />
        </g>
      )}
      {name === "ai" && (
        <g {...p}>
          <rect x="9" y="9" width="14" height="14" rx="2" />
          <path d="M13 5v4M19 5v4M13 23v4M19 23v4M5 13h4M5 19h4M23 13h4M23 19h4" />
          <circle cx="16" cy="16" r="2.5" className="fill-signal stroke-none" />
        </g>
      )}
    </svg>
  );
}
