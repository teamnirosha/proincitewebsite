import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SectionTransition } from "@/components/ui/SectionTransition";
import { Container } from "@/components/ui/primitives";
import { CATALOGUE } from "@/content/catalogue";
import { PILLARS } from "@/content/pillars";
import { DOMAINS } from "@/content/taxonomy";
import { CONTACT, SITE } from "@/lib/site";

const linkClass = "text-xs sm:text-[0.8125rem] md:text-sm text-mist transition-colors hover:text-paper py-0.5 inline-block leading-snug";

export function SiteFooter() {
  return (
    <>
      {/* Pre-footer ticker / stats bar */}
      <div className="border-t border-line bg-white text-ink">
        <Container className="flex flex-col gap-5 py-6 sm:py-8 md:flex-row md:items-end md:justify-between md:gap-8 md:py-14">
          <p className="max-w-2xl font-display text-[clamp(1.5rem,1.2rem+2vw,2.75rem)] leading-[1.08] font-light text-ink">
            Standards, assurance and capability — <span className="text-signal italic">precisely described.</span>
          </p>
          <dl className="grid shrink-0 grid-cols-2 gap-x-6 text-xs sm:text-sm">
            <div>
              <dt className="eyebrow text-ink-3">Focus markets</dt>
              <dd className="mt-1 font-medium text-ink">India · United States</dd>
            </div>
            <div>
              <dt className="eyebrow text-ink-3">Knowledge hub</dt>
              <dd className="mt-1 font-medium text-ink">{CATALOGUE.length} classified subjects</dd>
            </div>
          </dl>
        </Container>
      </div>
      <SectionTransition from="white" to="night" />

      <footer className="surface-night grain on-ink relative overflow-hidden text-mist">
        <div
          className="bg-register-night pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_top,black,transparent)]"
          aria-hidden="true"
        />
        <Container className="relative">
          <div className="grid gap-7 py-9 md:grid-cols-12 md:gap-12 md:py-14">
            {/* Brand + quick contact */}
            <div className="md:col-span-4">
              <Link href="/" className="inline-block rounded-sm" aria-label="Proincite Consulting — home">
                <Logo tone="paper" />
              </Link>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-mist sm:text-sm md:mt-6">
                Standards, assurance and capability for organizations in India and the United States.
              </p>

              {/* Quick Action Contact Pills */}
              <div className="mt-4 flex flex-wrap gap-2.5 sm:mt-6">
                <a
                  href={CONTACT.telHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-paper transition-colors hover:border-white/30 hover:bg-white/10"
                >
                  <span aria-hidden="true">📞</span>
                  <span>{CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/30 bg-[#25D366]/10 px-3.5 py-1.5 text-xs font-medium text-[#25D366] transition-colors hover:bg-[#25D366]/20"
                >
                  <span aria-hidden="true">💬</span>
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Navigation links: clean 2-column grid on mobile (< md), 3 distinct columns on desktop (md+) */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:col-span-8 md:grid-cols-8 md:gap-8">
              {/* Services (2-col span on mobile for readability, 3 cols on desktop) */}
              <nav aria-label="Services" className="col-span-2 md:col-span-3">
                <h2 className="eyebrow text-signal-on-ink">Services</h2>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 md:mt-5 md:block md:space-y-3">
                  {PILLARS.map((p) => (
                    <li key={p.slug}>
                      <Link className={linkClass} href={`/services/${p.slug}`}>
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Knowledge hub (2-col span on mobile with 2 sub-columns, 3 cols on desktop) */}
              <nav aria-label="Knowledge hub" className="col-span-2 border-t border-white/10 pt-5 md:col-span-3 md:border-none md:pt-0">
                <h2 className="eyebrow text-signal-on-ink">Knowledge hub</h2>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 md:mt-5 md:block md:space-y-3">
                  {DOMAINS.slice(0, 6).map((d) => (
                    <li key={d.slug}>
                      <Link className={linkClass} href={`/standards?domain=${d.slug}`}>
                        {d.short}
                      </Link>
                    </li>
                  ))}
                  <li className="col-span-2 pt-1 md:col-span-1">
                    <Link className="link-underline text-xs font-medium text-signal-on-ink sm:text-sm" href="/standards">
                      All subjects →
                    </Link>
                  </li>
                </ul>
              </nav>

              {/* Company (2-col span on mobile, 2 cols on desktop) */}
              <nav aria-label="Company" className="col-span-2 border-t border-white/10 pt-5 md:col-span-2 md:border-none md:pt-0">
                <h2 className="eyebrow text-signal-on-ink">Company</h2>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-3 md:mt-5 md:block md:space-y-3">
                  <li><Link className={linkClass} href="/about">About</Link></li>
                  <li><Link className={linkClass} href="/latest-updates">Latest Updates</Link></li>
                  <li><Link className={linkClass} href="/blog">Blog</Link></li>
                  <li><Link className={linkClass} href="/contact">Contact</Link></li>
                  <li><Link className={linkClass} href="/privacy">Privacy</Link></li>
                </ul>
              </nav>
            </div>
          </div>
        </Container>

        {/* Bottom copyright bar */}
        <div className="relative border-t border-white/10">
          <Container className="space-y-3 pt-5 pb-24 text-xs leading-relaxed text-mist-2 sm:space-y-4 sm:pb-6 sm:pt-6">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
              <p>
                © {SITE.copyrightYear} {SITE.name}. All rights reserved.
              </p>
              <p>
                Designed and developed by :{" "}
                <a
                  href="https://nirosha.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline font-medium text-signal-on-ink transition-colors hover:text-paper"
                >
                  Team Nirosha
                </a>
              </p>
            </div>
            <p className="border-t border-white/[0.06] pt-3 text-[0.6875rem] text-mist-2/70 sm:text-xs">
              Standard names and marks belong to their respective owners. References to a standard or scheme describe subject
              areas we work in and do not imply accreditation, endorsement or authorization by its owner.
            </p>
          </Container>
        </div>
      </footer>
    </>
  );
}
