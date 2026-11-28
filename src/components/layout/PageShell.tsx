import Link from "next/link";
import type { ReactNode } from "react";
import { cx, Container, JsonLd } from "@/components/ui/primitives";
import { MediaSlot } from "@/components/art/MediaSlot";
import { SectionTransition } from "@/components/ui/SectionTransition";
import type { MediaKey } from "@/content/media";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";

/** Visible breadcrumbs plus matching BreadcrumbList JSON-LD. */
export function Breadcrumbs({ crumbs, tone = "ink" }: { crumbs: Crumb[]; tone?: "ink" | "night" }) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  const night = tone === "night";
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(all)} />
      <nav aria-label="Breadcrumb">
        <ol
          className={cx(
            "flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.6875rem] uppercase tracking-[0.12em]",
            night ? "text-mist" : "text-ink-3",
          )}
        >
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.path + i} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className={night ? "text-paper" : "text-ink"}>
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.path} className={cx("link-underline -my-1.5 inline-flex min-h-6 items-center py-1.5", night ? "hover:text-paper" : "hover:text-ink")}>
                      {c.name}
                    </Link>
                    <span aria-hidden="true" className={night ? "text-white/25" : "text-rule-strong"}>
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

/**
 * Cinematic page header used by every inner page: night surface, light from
 * the brand palette, registration grid, oversized watermark and a staggered
 * GSAP entrance (data-hero). Content is fully present in server HTML.
 */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  lede,
  watermark,
  image,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  /** Large decorative glyph/number in the background, e.g. "§" (used when there is no image). */
  watermark?: string;
  /** Background photograph slot, shown clearly on the right behind a directional scrim. */
  image?: MediaKey;
  children?: ReactNode;
}) {
  return (
    <>
      <header data-hero className="surface-night grain on-ink relative isolate overflow-hidden text-paper">
      {image ? (
        <>
          <div data-hero-visual="backdrop" className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div data-parallax="0.15" className="absolute inset-x-0 -inset-y-[10%]">
              <MediaSlot slot={image} priority sizes="100vw" />
            </div>
          </div>
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-night/90 via-night/70 via-55% to-night/25 max-md:bg-gradient-to-b max-md:from-night/85 max-md:via-night/78 max-md:to-night/88"
            aria-hidden="true"
          />
          {/* Text protection behind the heading block; the photo stays clear on the right. */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[72%] bg-[radial-gradient(80%_75%_at_22%_55%,rgb(7_17_29/0.62),transparent_80%)] md:block"
            aria-hidden="true"
          />
        </>
      ) : (
        <div
          data-parallax="0.25"
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[-2rem] select-none font-display text-[clamp(12rem,30vw,26rem)] leading-none font-light text-white/[0.035] md:right-8"
        >
          {watermark ?? "§"}
        </div>
      )}
      <div
        className="bg-register-night pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_30%_30%,black_10%,transparent_70%)]"
        aria-hidden="true"
      />
      <Container className="relative pt-10 pb-12 md:pt-12 md:pb-16">
        <div data-hero-item>
          <Breadcrumbs crumbs={crumbs} tone="night" />
        </div>
        {eyebrow && (
          <p data-hero-item className="eyebrow mt-12 flex items-center gap-3 text-signal-on-ink">
            <span className="h-px w-8 bg-signal-on-ink/60" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h1 data-hero-item data-hero-split className="mt-5 max-w-4xl font-display text-headline font-light">
          {title}
        </h1>
        {lede && (
          <div data-hero-item className="mt-7 max-w-2xl text-lede text-mist">
            {lede}
          </div>
        )}
        {children && <div data-hero-item>{children}</div>}
      </Container>
    </header>
    <SectionTransition from="night" to="paper" />
    </>
  );
}
