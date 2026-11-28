import { useId } from "react";

type Surface = "night" | "paper" | "paper-2" | "white";

const BG: Record<Surface, string> = {
  night: "bg-night",
  paper: "bg-paper",
  "paper-2": "bg-paper-2",
  white: "bg-white",
};

const FILL: Record<Surface, string> = {
  night: "text-night",
  paper: "text-paper",
  "paper-2": "text-paper-2",
  white: "text-white",
};

/**
 * Architectural curved transition between contrasting surfaces (night, paper,
 * paper-2), accented with a restrained coral-to-teal hairline so section
 * changes feel deliberate rather than flat straight cuts.
 */
export function SectionTransition({ from, to }: { from: Surface; to: Surface }) {
  const id = useId();
  const isLightPair = from !== "night" && to !== "night";

  return (
    <div
      className={`pointer-events-none relative -my-px overflow-hidden leading-none ${BG[from]}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className={`block h-8 w-full sm:h-12 md:h-14 ${FILL[to]}`}
      >
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="30%" stopColor={isLightPair ? "#b0361b" : "#f08a63"} stopOpacity={isLightPair ? "0.35" : "0.6"} />
            <stop offset="70%" stopColor={isLightPair ? "#1e5e57" : "#7cc8ba"} stopOpacity={isLightPair ? "0.3" : "0.5"} />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <path
          d="M0,56 L0,38 Q360,4 720,24 T1440,18 L1440,56 Z"
          fill="currentColor"
        />
        <path
          d="M0,38 Q360,4 720,24 T1440,18"
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
