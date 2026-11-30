import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/primitives";
import { NAV } from "@/lib/site";
import { HeaderScrollState } from "./HeaderScrollState";
import { MobileNav } from "./MobileNav";
import { NavLink } from "./NavLink";

/**
 * Movable, translucent glass header on the night frame.
 *
 * Phones: the scrolled capsule (top 0.625rem + 3.5rem tall) is centred on the
 * content row and ends inside the 4.75rem header, so it never hangs over the
 * page below; it spans almost edge to edge so the logo and menu button keep
 * ~14px of inner padding. From sm up the original floating offset applies.
 *
 * Zero layout shift by construction: <header> keeps a fixed 4.75rem flow
 * height, and the scrolled "floating capsule" state is reached with
 * opacity/transform only — a full-width bar fades out while a pre-shaped
 * capsule (rounded, bordered, shadowed) fades and rises in, and the content
 * row shifts down with a transform. No width/height/padding/inset transitions,
 * so ScrollTrigger positions and CLS are unaffected.
 *
 * Backdrop blur lives on inner background layers — never on <header> itself —
 * so the fixed mobile menu panel is not trapped by backdrop-filter.
 */
export function SiteHeader() {
  return (
    <header id="site-header" className="group/header on-ink sticky top-0 z-40 isolate h-[4.75rem] text-paper">
      <HeaderScrollState />

      {/* Top-of-page state: full-width glass bar. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-night/[0.95] backdrop-blur-md backdrop-saturate-150 transition-opacity duration-500 ease-[var(--ease-out-quint)] group-data-[scrolled=true]/header:opacity-0"
      />

      {/* Scrolled state: floating glass capsule (pre-shaped; animated with opacity + transform only). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1.5 top-2.5 -z-10 mx-auto h-14 max-w-[74rem] sm:top-[1.075rem] sm:h-[3.85rem] -translate-y-1.5 scale-[0.985] overflow-hidden rounded-full border border-white/[0.14] bg-night/[0.82] opacity-0 shadow-[0_20px_50px_-15px_rgb(0_0_0/0.75)] backdrop-blur-xl backdrop-saturate-150 transition-[opacity,transform] duration-500 ease-[var(--ease-out-quint)] group-data-[scrolled=true]/header:translate-y-0 group-data-[scrolled=true]/header:scale-100 group-data-[scrolled=true]/header:opacity-100 sm:inset-x-6"
      >
        <div
          id="header-progress"
          className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-signal via-signal-on-ink to-teal-on-ink"
        />
      </div>

      <div className="flex h-full items-center transition-transform duration-500 ease-[var(--ease-out-quint)] sm:group-data-[scrolled=true]/header:translate-y-2.5">
        <Container className="flex w-full items-center justify-between gap-6">
          <Link href="/" className="group/logo rounded-sm" aria-label="Proincite Consulting — home">
            <Logo tone="paper" />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    className="group relative inline-flex rounded-full px-3 py-2 text-[0.9375rem] xl:px-3.5 tracking-[0.01em] text-mist transition-[color,background-color] duration-300 hover:bg-white/[0.06] hover:text-paper aria-[current=page]:bg-white/[0.08] aria-[current=page]:text-paper"
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-1 h-px xl:inset-x-3.5 origin-left scale-x-0 bg-signal-on-ink transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:scale-x-100 group-aria-[current=page]:scale-x-100"
                    />
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/contact"
              className="group inline-flex min-h-9 items-center gap-1.5 rounded-full bg-paper px-3.5 py-1.5 text-xs font-medium text-ink transition-[transform,background-color,box-shadow] duration-300 hover:scale-[1.02] hover:bg-signal-on-ink hover:shadow-[var(--shadow-glow)] active:scale-[0.98] sm:min-h-10 sm:gap-2 sm:px-5 sm:py-2 sm:text-sm"
            >
              <span className="sm:hidden">Enquiry</span>
              <span className="hidden sm:inline">Start an enquiry</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
            <MobileNav items={[...NAV, { href: "/contact", label: "Contact" }]} />
          </div>
        </Container>
      </div>
    </header>
  );
}
