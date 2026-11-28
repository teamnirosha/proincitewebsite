import type { MediaKey } from "@/content/media";
import { MediaSlot } from "./MediaSlot";

/**
 * Framed editorial photograph for light sections: white mat, crisp line
 * border, soft elevation. Decorative (no caption claims). Revealed with a
 * clip-path wipe — never hidden with opacity.
 */
export function EditorialFigure({
  slot,
  className = "",
  aspect = "aspect-[4/5]",
}: {
  slot: MediaKey;
  className?: string;
  aspect?: string;
}) {
  return (
    <div className={`surface-card rounded-3xl p-2.5 ${className}`} aria-hidden="true" data-reveal="image">
      <div className={`relative ${aspect} overflow-hidden rounded-[1.1rem]`}>
        <div data-parallax="0.08" className="absolute inset-x-0 -inset-y-[6%]">
          <MediaSlot slot={slot} sizes="(min-width: 1024px) 32vw, 90vw" />
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-[1.1rem] ring-1 ring-inset ring-ink/10" />
      </div>
    </div>
  );
}
