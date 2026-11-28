import type { ReactNode } from "react";

/**
 * Two-tone heading helper for data-driven titles (pillar names, catalogue
 * entries, article titles). Wraps the closing phrase in <em>, which the global
 * heading styles render in vermilion (light) or coral (dark):
 *   "A: b"        → "A: <em>b</em>"
 *   "A & B"       → "A & <em>B</em>"
 *   "A, B"        → "A, <em>B</em>"
 *   "One Two"     → "One <em>Two</em>"
 *   "Single"      → "<em>Single</em>"
 * Text is never changed, only marked up.
 */
export function twoTone(text: string): ReactNode {
  for (const sep of [": ", " — ", " & ", ", "]) {
    const i = text.lastIndexOf(sep);
    if (i > 0) {
      return (
        <>
          {text.slice(0, i + sep.length)}
          <em>{text.slice(i + sep.length)}</em>
        </>
      );
    }
  }
  const j = text.lastIndexOf(" ");
  if (j > 0) {
    return (
      <>
        {text.slice(0, j + 1)}
        <em>{text.slice(j + 1)}</em>
      </>
    );
  }
  return <em>{text}</em>;
}
