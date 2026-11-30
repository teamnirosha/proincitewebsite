import { cx } from "@/components/ui/primitives";
import type { BlogListItem } from "@/lib/insight-cards";

/**
 * Card visual for a post. Shows the post's own featured image (the first image
 * in its body) with the editor's alt text. Posts without an image get a neutral
 * brand surface (night gradient + registration grid + category label), never a
 * stand-in photograph, so no card implies a picture the post doesn't have.
 */
export function BlogCover({
  item,
  priority = false,
  className,
}: {
  item: Pick<BlogListItem, "image" | "category">;
  priority?: boolean;
  className?: string;
}) {
  if (item.image) {
    return (
      <div className={cx("relative isolate overflow-hidden bg-paper-2", className)}>
        {/* Post images can live on any https host, so next/image remotePatterns cannot be known in advance. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image.src}
          alt={item.image.alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cx("surface-night relative isolate overflow-hidden", className)}
    >
      <div className="bg-register-night absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_70%_30%,black_15%,transparent_75%)]" />
      <div className="absolute -right-10 -top-16 size-56 rounded-full bg-signal-on-ink/15 blur-3xl transition-transform duration-[900ms] ease-[var(--ease-out-quint)] group-hover:translate-x-[-0.75rem] group-hover:translate-y-3 motion-reduce:transition-none" />
      <div className="absolute -bottom-20 -left-10 size-56 rounded-full bg-teal-on-ink/10 blur-3xl" />
      <span className="absolute bottom-4 left-5 right-5 truncate font-display text-[1.75rem] font-light leading-none text-white/[0.14] sm:text-[2rem]">
        {item.category}
      </span>
    </div>
  );
}
