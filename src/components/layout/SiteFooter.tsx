import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SectionTransition } from "@/components/ui/SectionTransition";
import { Container } from "@/components/ui/primitives";
import { CATALOGUE } from "@/content/catalogue";
import { PILLARS } from "@/content/pillars";
import { DOMAINS } from "@/content/taxonomy";
import { CONTACT, SITE } from "@/lib/site";

const linkClass = "link-underline text-mist transition-colors hover:text-paper";

export function SiteFooter() {
  return (
    <>
      <div className="border-t border-line bg-white text-ink">
        <Container className="flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between md:py-14">
          <p className="max-w-2xl font-display text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-[1.08] font-light text-ink">
            Standards, assurance and capability — <span className="text-signal italic">precisely described.</span>
          </p>
          <dl className="grid shrink-0 grid-cols-2 gap-x-10 text-sm">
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
        <div className="bg-register-night pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_top,black,transparent)]" aria-hidden="true" />
        <Container className="relative">
          <div className="grid gap-12 py-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <Link href="/" className="inline-block rounded-sm" aria-label="Proincite Consulting — home">
                <Logo tone="paper" />
              </Link>
              <p className="mt-6 max-w-xs text-sm leading-relaxed">
                Standards, assurance and capability for organizations in India and the United States.
              </p>
              <dl className="mt-6 space-y-3 text-sm">
                <div>
                  <dt className="eyebrow text-mist-2">Phone</dt>
                  <dd className="mt-1">
                    <a href={CONTACT.telHref} className="link-underline font-medium text-paper transition-colors hover:text-signal-on-ink">
                      {CONTACT.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow text-mist-2">WhatsApp</dt>
                  <dd className="mt-1">
                    <a
                      href={CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline font-medium text-paper transition-colors hover:text-signal-on-ink"
                    >
                      Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <nav aria-label="Services" className="md:col-span-3">
              <h2 className="eyebrow text-paper">Services</h2>
              <ul className="mt-5 space-y-3 text-sm">
                {PILLARS.map((p) => (
                  <li key={p.slug}>
                    <Link className={linkClass} href={`/services/${p.slug}`}>
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Knowledge hub" className="md:col-span-3">
              <h2 className="eyebrow text-paper">Knowledge hub</h2>
              <ul className="mt-5 space-y-3 text-sm">
                {DOMAINS.slice(0, 6).map((d) => (
                  <li key={d.slug}>
                    <Link className={linkClass} href={`/standards?domain=${d.slug}`}>
                      {d.short}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link className="link-underline text-signal-on-ink" href="/standards">
                    All subjects →
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Company" className="md:col-span-2">
              <h2 className="eyebrow text-paper">Company</h2>
              <ul className="mt-5 space-y-3 text-sm">
                <li><Link className={linkClass} href="/about">About</Link></li>
                <li><Link className={linkClass} href="/insights">Insights</Link></li>
                <li><Link className={linkClass} href="/blog">Blog</Link></li>
                <li><Link className={linkClass} href="/contact">Contact</Link></li>
                <li><Link className={linkClass} href="/privacy">Privacy</Link></li>
                <li><Link className={linkClass} href="/credits">Image credits</Link></li>
              </ul>
            </nav>
          </div>
        </Container>

        <div className="relative border-t border-white/10">
          <Container className="space-y-4 pt-6 pb-24 text-xs leading-relaxed text-mist-2 sm:pb-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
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
            <p className="border-t border-white/[0.06] pt-4 text-mist-2/80">
              Standard names and marks belong to their respective owners. References to a standard or scheme describe subject
              areas we work in and do not imply accreditation, endorsement or authorization by its owner.
            </p>
          </Container>
        </div>
      </footer>
    </>
  );
}
