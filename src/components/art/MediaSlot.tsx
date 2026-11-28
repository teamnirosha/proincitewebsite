import Image from "next/image";
import type { ReactNode } from "react";
import { MEDIA, PHOTOS, type MediaKey } from "@/content/media";

/**
 * Decorative image slot (alt="" + aria-hidden; meaning is in the surrounding
 * text). Renders next/image from the photo library, or `fallback` art if a
 * slot has no photo. The image is never hidden by motion: reveals use
 * transform/clip-path only.
 */
export function MediaSlot({
  slot,
  fallback = null,
  priority = false,
  sizes = "100vw",
  className = "",
  imgClassName = "",
}: {
  slot: MediaKey;
  fallback?: ReactNode;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imgClassName?: string;
}) {
  const m = MEDIA[slot];
  const p = m.photo ? PHOTOS[m.photo] : null;
  if (!p) {
    return (
      <div className={`absolute inset-0 ${className}`} aria-hidden="true" data-media-slot={slot} data-media-status="art">
        {fallback}
      </div>
    );
  }
  return (
    <div className={`absolute inset-0 ${className}`} aria-hidden="true" data-media-slot={slot} data-media-status="photo">
      <Image
        src={p.src}
        alt=""
        fill
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        sizes={sizes}
        className={`object-cover ${imgClassName}`}
        style={{ objectPosition: m.position }}
      />
    </div>
  );
}
