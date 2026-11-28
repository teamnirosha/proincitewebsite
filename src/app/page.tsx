import Link from "next/link";
import { ContextIcon, type ContextIconName } from "@/components/brand/ContextIcon";
import { PillarGlyph } from "@/components/brand/PillarGlyph";
import { ControlMatrix } from "@/components/home/ControlMatrix";
import { CtaBand } from "@/components/home/CtaBand";
import { EditorialFigure } from "@/components/art/EditorialFigure";
import { MediaSlot } from "@/components/art/MediaSlot";
import { PILLAR_MEDIA } from "@/content/media";
import { TrustBand } from "@/components/home/TrustBand";
import { Faq } from "@/components/ui/Faq";
import { ArrowIcon, ButtonLink, Container, Eyebrow, KindBadge } from "@/components/ui/primitives";
import { SectionTransition } from "@/components/ui/SectionTransition";
import { CATALOGUE, FEATURED_ENTRIES } from "@/content/catalogue";
import { HOME_FAQ } from "@/content/faq";
import { INSIGHTS } from "@/content/insights";
import { PILLARS } from "@/content/pillars";
import { DOMAINS, KINDS } from "@/content/taxonomy";
import type { DomainSlug } from "@/content/types";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Proincite Consulting — Standards, assurance & certification readiness",
  description:
    "Advisory, training, audits and certification readiness across information security, privacy, AI governance, quality and process maturity — for organizations in India and the United States.",
  path: "/",
});

const EXPERTISE: { domain: DomainSlug; line: string }[] = [
  { domain: "information-security", line: "Management systems, attestation readiness and technical testing." },
  { domain: "privacy", line: "From India's DPDP Act to US state laws and the GDPR." },
  { domain: "ai-governance", line: "AI management systems, risk frameworks and maturity models." },
  { domain: "process-maturity", line: "CMMI and test-maturity programs that improve delivery, not just ratings." },
  { domain: "quality-service", line: "Quality, IT service and asset management that hold together." },
  { domain: "risk-continuity", line: "Risk, compliance and continuity as one resilience posture." },
  { domain: "sector-supply-chain", line: "Medical devices, food, automotive, OT and financial messaging." },
  { domain: "india-regulatory", line: "Assessments connected to Indian financial and identity regulators." },
];

const CONTEXT: { n: string; t: string; b: string; icon: ContextIconName; tag: string }[] = [
  {
    n: "i.",
    icon: "requests",
    tag: "Due diligence",
    t: "Every buyer asks differently",
    b: "One enterprise customer wants an ISO certificate, the next an attestation report, a third a 300-line questionnaire. Without a common control base, each request becomes its own project.",
  },
  {
    n: "ii.",
    icon: "borders",
    tag: "Cross-border",
    t: "Regulation now crosses borders",
    b: "Indian providers serving US clients and US firms with Indian operations sit under overlapping privacy, security and sector rules — often discovered late, through a contract clause.",
  },
  {
    n: "iii.",
    icon: "system",
    tag: "Operations",
    t: "Documents are not a system",
    b: "Programs built to pass an audit produce binders nobody follows. The first surveillance visit, incident or due-diligence call exposes the difference.",
  },
  {
    n: "iv.",
    icon: "ai",
    tag: "Emerging",
    t: "AI has joined the agenda",
    b: "Boards and customers now ask how AI is governed. New management-system standards and frameworks exist; practical, proportionate implementation is still rare.",
  },
];

const APPROACH = [
  {
    step: "Frame",
    title: "Start from the demand, not the standard",
    body: "We begin with who is asking for proof — customer, regulator or board — to lock in the right scope and remove wasted effort.",
  },
  {
    step: "Diagnose",
    title: "Measure the gap honestly",
    body: "Evidence-backed gap assessments using interviews and system records, sized and ranked by audit consequence.",
  },
  {
    step: "Build",
    title: "Design for operation, then for audit",
    body: "Controls and policies built around how your teams actually work, connected through shared risk and audit processes.",
  },
  {
    step: "Prove",
    title: "Rehearse before anyone independent arrives",
    body: "Internal audits and mock interviews test your evidence under real conditions before external assessors arrive.",
  },
  {
    step: "Sustain",
    title: "Keep it working after the certificate",
    body: "Review cycles, metrics and team training keep the system alive between surveillance visits so capability stays in-house.",
  },
];

const MARKETS = [
  {
    code: "IN",
    market: "India",
    intro:
      "For enterprises, financial institutions and technology service providers operating under Indian regulators — and exporting services to global customers.",
    topics: [
      ["dpdp-act", "Digital Personal Data Protection Act"],
      ["rbi-audits", "RBI IT & cybersecurity audits"],
      ["sebi-audits", "SEBI cybersecurity audits"],
      ["uidai-audits", "UIDAI ecosystem audits"],
      ["iso-iec-27001", "ISO/IEC 27001"],
      ["cmmi", "CMMI"],
    ],
  },
  {
    code: "US",
    market: "United States",
    intro:
      "For US organizations meeting customer, contractual and sector expectations — including those relying on delivery capability in India.",
    topics: [
      ["soc-reports", "SOC 1, SOC 2 & SOC 3 readiness"],
      ["hipaa", "HIPAA"],
      ["cmmc", "CMMC"],
      ["ccpa-cpra", "CCPA / CPRA"],
      ["nist-ai-rmf", "NIST AI RMF"],
      ["hitrust", "HITRUST"],
    ],
  },
] as const;

export default function HomePage() {
  const insight = INSIGHTS[0];
  const hubHighlights = FEATURED_ENTRIES.slice(0, 6);

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section
        data-hero
        aria-labelledby="hero-title"
        className="grain on-ink relative isolate flex min-h-[calc(92svh-4.75rem)] items-center overflow-hidden bg-night text-paper"
      >
        {/* Cinematic backdrop photograph (see src/content/media.ts, /credits). */}
        <div data-hero-visual="backdrop" className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div data-parallax="0.12" className="absolute inset-x-0 -inset-y-[8%]">
            <MediaSlot slot="heroBackdrop" priority sizes="100vw" />
          </div>
        </div>
        {/* Directional scrim: dark behind the copy on the left, the photo clear on the right.
            Below lg the copy spans the width, so a vertical scrim keeps text contrast. */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-night/82 via-night/35 via-50% to-night/5 max-lg:bg-gradient-to-b max-lg:from-night/78 max-lg:via-night/60 max-lg:to-night/85"
          aria-hidden="true"
        />
        {/* Text protection behind the copy column only (lg+), so the photo stays clear on the right. */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[64%] bg-[radial-gradient(75%_65%_at_25%_52%,rgb(7_17_29/0.45),transparent_78%)] lg:block"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-night/80 to-transparent"
          aria-hidden="true"
        />
        <div
          className="bg-register-night pointer-events-none absolute inset-0 -z-10 opacity-50 [mask-image:linear-gradient(90deg,black,transparent_45%)]"
          aria-hidden="true"
        />
        <Container className="relative grid w-full items-center gap-8 py-8 md:py-10 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-8">
          <div className="lg:col-span-7 xl:col-span-6">
            <p
              data-hero-item
              className="glass-night inline-flex max-w-full items-center gap-3 rounded-full bg-night/55 py-1.5 pr-4 pl-3 font-mono text-[0.6875rem] tracking-[0.12em] text-mist uppercase"
            >
              <span className="pulse-dot relative inline-flex size-2 shrink-0 rounded-full bg-teal-on-ink text-teal-on-ink" aria-hidden="true" />
              <span>
                <span className="text-paper">Advisory</span> · Training · Audits · <span className="whitespace-nowrap">Certification readiness</span>
              </span>
            </p>
            <h1 id="hero-title" data-hero-item data-hero-split className="mt-5 font-display text-display font-light">
              Assurance that holds up <em className="font-normal text-signal-on-ink">under scrutiny.</em>
            </h1>
            <p data-hero-item className="mt-5 max-w-xl text-lede text-mist">
              Proincite helps organizations in India and the United States decide which standards matter, build management
              systems their people can run, and arrive at every audit, appraisal and customer review with evidence that
              stands on its own.
            </p>
            <div data-hero-item className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="light" magnetic>
                Start an enquiry
              </ButtonLink>
              <ButtonLink href="/standards" variant="ghost-night">
                Explore the knowledge hub
              </ButtonLink>
            </div>
          </div>

          {/* Lower-right floating glass summary card (leaves upper skyline open) */}
          <aside
            data-hero-item
            aria-label="Control base coverage"
            className="glass-night rounded-2xl bg-night/50 p-5 backdrop-blur-md lg:col-span-5 lg:self-end xl:col-span-5 xl:col-start-8"
          >
            <p className="eyebrow text-mist-2">Control base coverage</p>
            <ul className="mt-3.5 space-y-2">
              {[
                { slug: "iso-iec-27001", label: "ISO/IEC 27001 · Security", dot: "bg-teal-on-ink" },
                { slug: "soc-reports", label: "SOC 2 Type II · Attestation", dot: "bg-teal-on-ink" },
                { slug: "dpdp-act", label: "DPDP Act · India Privacy", dot: "bg-signal-on-ink" },
                { slug: "iso-iec-42001", label: "ISO/IEC 42001 · AI Governance", dot: "bg-signal-on-ink" },
              ].map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/standards/${item.slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm text-paper transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                  >
                    <span className={`size-2 shrink-0 rounded-full ${item.dot}`} aria-hidden="true" />
                    <span className="flex-1">{item.label}</span>
                    <ArrowIcon className="size-3.5 text-mist-2 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-paper group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-1.5 flex justify-end">
              <Link
                href="/standards"
                className="group inline-flex min-h-8 items-center gap-1.5 text-xs font-medium text-mist transition-colors hover:text-paper"
              >
                Unified evidence
                <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </aside>

          {/* Full-width telemetry strip */}
          <dl
            data-hero-item
            className="glass-night grid w-full grid-cols-1 divide-y divide-white/[0.08] rounded-2xl bg-night/55 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-12"
          >
            {[
              { label: "Focus markets", value: SITE.markets.length, note: SITE.markets.join(" · ") },
              { label: "Service pillars", value: PILLARS.length, note: "Advisory to readiness" },
              { label: "Hub subjects", value: CATALOGUE.length, note: "Classified by type" },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between gap-4 px-6 py-3.5 sm:block sm:py-4">
                <dt className="eyebrow text-mist-2">{s.label}</dt>
                <dd className="text-right sm:mt-1.5 sm:text-left">
                  <span className="block font-display text-[1.75rem] leading-none text-paper tabular-nums sm:text-[2.125rem]">
                    <span aria-hidden="true" data-count={s.value}>
                      {s.value}
                    </span>
                    <span className="sr-only">{s.value}</span>
                  </span>
                  <span className="mt-1 block text-xs text-mist">{s.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
      <SectionTransition from="night" to="paper" />

      <TrustBand />

      {/* ── Context: split-sticky bento ───────────────────────────────── */}
      <section aria-labelledby="context-title" className="relative">
        <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28" data-reveal>
              <Eyebrow index="01">The context</Eyebrow>
              <h2 id="context-title" className="mt-6 font-display text-headline font-light">
                Requirements multiply. <em>Evidence rarely keeps pace.</em>
              </h2>
              <p className="mt-6 max-w-md text-lede text-ink-2">
                Enterprise buyers, regulators and boards now ask overlapping questions in different formats. The organizations
                that cope best answer all of them from one well-run control base.
              </p>
              <div className="mt-8 flex items-center gap-4 text-sm text-ink-3">
                <span className="h-px w-10 bg-signal" aria-hidden="true" />
                Four pressures we see in most engagements
              </div>
              <EditorialFigure slot="contextEditorial" aspect="aspect-[5/4]" className="mt-10 hidden max-w-md lg:block" />
            </div>
          </div>
          <ul data-reveal-stagger className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {CONTEXT.map((item, i) => (
              <li key={item.n} className={`card-lift surface-card flex flex-col rounded-2xl p-7 ${i % 2 === 1 ? "sm:translate-y-10" : ""}`}>
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-paper-2 text-ink">
                    <ContextIcon name={item.icon} className="size-7" />
                  </span>
                  <span className="font-display text-2xl text-signal italic" aria-hidden="true">
                    {item.n}
                  </span>
                </div>
                <p className="mt-6 font-mono text-[0.6875rem] tracking-[0.12em] text-verdigris uppercase">{item.tag}</p>
                <h3 className="mt-2 font-display text-[1.375rem] leading-tight">{item.t}</h3>
                <p className="mt-3 leading-relaxed text-ink-2">{item.b}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <SectionTransition from="paper" to="white" />

      {/* ── Service pillars ───────────────────────────────────────────── */}
      <section aria-labelledby="services-title" className="relative overflow-hidden bg-white">
        <div className="bg-register pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" aria-hidden="true" />
        <Container className="relative py-16 md:py-24">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end" data-reveal>
            <div className="max-w-2xl">
              <Eyebrow index="02">Services</Eyebrow>
              <h2 id="services-title" className="mt-6 font-display text-headline font-light">
                Four disciplines, <em>one accountable program.</em>
              </h2>
            </div>
            <Link href="/services" className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium">
              <span className="link-underline">All services</span>
              <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <ol data-reveal-stagger className="mt-16 grid gap-5 md:grid-cols-2">
            {PILLARS.map((p) => (
              <li key={p.slug} className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
                {/* Visual header: photograph with smooth hover zoom (transform only). */}
                <div className="relative aspect-[16/7] overflow-hidden" aria-hidden="true">
                  <MediaSlot
                    slot={PILLAR_MEDIA[p.slug]}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="transition-transform duration-[1100ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/55 via-night/10 to-transparent" />
                  <span className="absolute top-4 left-5 rounded-full bg-night/60 px-2.5 py-1 font-mono text-xs text-paper backdrop-blur-sm">
                    {p.index}
                  </span>
                  <PillarGlyph pillar={p.slug} className="absolute right-5 bottom-4 size-11 rounded-xl bg-white/90 p-1.5 text-ink shadow-[var(--shadow-card)]" />
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-9">
                <h3 className="font-display text-title">
                  <Link
                    href={`/services/${p.slug}`}
                    className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-signal"
                  >
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-2 font-display text-lg text-ink-3 italic">{p.tagline}</p>
                <p className="mt-5 max-w-md leading-relaxed text-ink-2">{p.description}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {p.engagements.map((e) => (
                    <li key={e.title} className="rounded-full border border-line bg-white px-3 py-1 text-xs text-ink-2">
                      {e.title}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-ink transition-colors group-hover:text-signal">
                  Explore <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <SectionTransition from="white" to="paper-2" />

      {/* ── Control overlap showcase ──────────────────────────────────── */}
      <section aria-labelledby="overlap-title" className="bg-dots relative">
        <Container className="py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-6">
              <Eyebrow index="03">Control overlap</Eyebrow>
              <h2 id="overlap-title" className="mt-6 font-display text-headline font-light">
                One control base. <em>Several frameworks answered.</em>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 lg:pt-16">
              <p className="text-lede text-ink-2">
                Select a framework to see which control themes it shares with the others — the overlap is where an integrated
                program saves duplicated effort.
              </p>
            </div>
          </div>
          <div className="mt-14" data-reveal>
            <ControlMatrix />
          </div>
          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-ink-3">
            Indicative, theme-level view for orientation only — not a clause-by-clause crosswalk, legal advice or a statement of
            equivalence. Formal mappings are prepared per engagement against the current editions of each framework.
          </p>
        </Container>
      </section>
      <SectionTransition from="paper-2" to="paper" />

      {/* ── Featured expertise ────────────────────────────────────────── */}
      <section aria-labelledby="expertise-title" className="border-b border-rule">
        <Container className="py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-5">
              <Eyebrow index="04">Expertise</Eyebrow>
              <h2 id="expertise-title" className="mt-6 font-display text-headline font-light">
                Breadth across the frameworks <em>enterprise buyers ask about.</em>
              </h2>
            </div>
            <p className="max-w-xl text-lede text-ink-2 lg:col-span-6 lg:col-start-7 lg:pt-16">
              Subject areas, not badges. Each links into the knowledge hub, where every entry states plainly whether it is a
              certifiable standard, guidance, a law, a framework or a credential.
            </p>
          </div>

          <ul data-reveal-stagger className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERTISE.map(({ domain, line }, i) => {
              const d = DOMAINS.find((x) => x.slug === domain)!;
              const items = CATALOGUE.filter((e) => e.domain === domain && e.kind !== "service").slice(0, 4);
              return (
                <li key={domain} className="card-lift flex flex-col rounded-xl border border-line bg-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px flex-1 bg-rule" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl">{d.short}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">{line}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {items.map((e) => (
                      <li key={e.slug}>
                        <Link
                          href={`/standards/${e.slug}`}
                          className="inline-flex rounded-md bg-paper-2 px-2 py-1 font-mono text-[0.6875rem] text-ink transition-colors hover:bg-ink hover:text-paper"
                        >
                          {e.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/standards?domain=${domain}`}
                    className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-xs font-medium text-ink-3 hover:text-signal"
                  >
                    View all <span className="sr-only">{d.short} subjects</span>
                    <ArrowIcon className="size-3 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <SectionTransition from="paper" to="night" />
      {/* ── Approach (night band) ─────────────────────────────────────── */}
      <section aria-labelledby="approach-title" data-clip-reveal className="grain on-ink relative isolate overflow-hidden bg-night text-paper">
        {/* Atmospheric studio photograph behind a balanced directional scrim. */}
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div data-parallax="0.18" className="absolute inset-x-0 -inset-y-[10%]">
            <MediaSlot slot="approachBackdrop" sizes="100vw" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_17_29/0.82)_0%,rgb(7_17_29/0.55)_48%,rgb(7_17_29/0.45)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_65%_45%,transparent_45%,rgb(7_17_29/0.5)_100%)]" />
        </div>
        <Container className="relative py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start" data-reveal>
              <Eyebrow index="05" tone="night">
                Approach
              </Eyebrow>
              <h2 id="approach-title" className="mt-5 font-display text-headline font-light">
                Built to operate.
                <br />
                <em>Then built to be audited.</em>
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-mist">
                Our method is simple to describe and demanding to deliver. It is the same whether the goal is a certificate, an
                appraisal result, an attestation report or a clean regulatory audit.
              </p>
              <div className="glass-night mt-8 rounded-2xl bg-night/70 p-5 backdrop-blur-md">
                <p className="eyebrow text-signal-on-ink">Our boundaries</p>
                <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-mist">
                  {[
                    "We do not sell certificates. Independent bodies make certification decisions.",
                    "We do not claim accreditation or scheme authorization we cannot evidence.",
                    "We will tell you when a standard is not the right answer to the question you were asked.",
                  ].map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-signal-on-ink" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="relative lg:col-span-6 lg:col-start-7">
              <span
                className="absolute top-2 bottom-2 left-[1.375rem] w-px bg-gradient-to-b from-signal-on-ink/60 via-white/15 to-transparent md:left-[1.5rem]"
                aria-hidden="true"
              />
              <ol data-reveal-stagger="sequence" className="relative">
                {APPROACH.map((a, i) => (
                  <li key={a.step} className="group relative grid grid-cols-[2.75rem_1fr] gap-4 pb-4 last:pb-0 md:grid-cols-[3rem_1fr]">
                    <span className="relative z-10 flex size-11 items-center justify-center rounded-full border border-white/15 bg-night-2 font-display text-lg text-paper transition-colors duration-300 group-hover:border-signal-on-ink/60 group-hover:bg-signal/15 group-hover:text-signal-on-ink md:size-12 md:text-xl">
                      {i + 1}
                    </span>
                    <div className="glass-night rounded-2xl bg-night/70 p-4 backdrop-blur-md transition-colors duration-300 group-hover:border-white/25 group-hover:bg-night/80 md:p-5">
                      <p className="eyebrow text-signal-on-ink">{a.step}</p>
                      <h3 className="mt-1.5 font-display text-xl text-paper">{a.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-mist">{a.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>
      <SectionTransition from="night" to="paper" />

      {/* ── Markets ───────────────────────────────────────────────────── */}
      <section aria-labelledby="markets-title">
        <Container className="py-16 md:py-24">
          <div data-reveal>
            <Eyebrow index="06">Markets</Eyebrow>
            <h2 id="markets-title" className="mt-6 max-w-3xl font-display text-headline font-light">
              Two markets, <em>increasingly one compliance conversation.</em>
            </h2>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {MARKETS.map((m) => (
              <article
                key={m.market}
                data-reveal="scale"
                className="relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-[var(--shadow-card)] md:p-10"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 -right-2 font-display text-[9rem] leading-none font-light text-paper-2 select-none md:text-[11rem]"
                >
                  {m.code}
                </span>
                <h3 className="relative font-display text-[2.25rem] leading-none font-light tracking-[-0.02em]">{m.market}</h3>
                <p className="relative mt-4 max-w-md leading-relaxed text-ink-2">{m.intro}</p>
                <ul className="relative mt-8 divide-y divide-rule border-t border-rule">
                  {m.topics.map(([slug, label]) => (
                    <li key={slug}>
                      <Link
                        href={`/standards/${slug}`}
                        className="group flex items-center justify-between py-3.5 text-[0.9375rem] transition-colors hover:text-signal"
                      >
                        <span className="transition-transform duration-300 group-hover:translate-x-1">{label}</span>
                        <ArrowIcon className="size-3.5 text-ink-3 transition-transform group-hover:translate-x-0.5 group-hover:text-signal" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <SectionTransition from="paper" to="white" />

      {/* ── Knowledge hub preview ─────────────────────────────────────── */}
      <section aria-labelledby="hub-title" className="bg-white">
        <Container className="py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4" data-reveal>
              <Eyebrow index="07">Knowledge hub</Eyebrow>
              <h2 id="hub-title" className="mt-6 font-display text-headline font-light">
                Know exactly <em>what you are being asked for.</em>
              </h2>
              <p className="mt-6 leading-relaxed text-ink-2">
                Not everything with a standard number is a certification. Our hub classifies every subject by what it really
                is — so a request for “certification” can be answered precisely.
              </p>
              <ButtonLink href="/standards" variant="secondary" className="mt-8">
                Browse {CATALOGUE.length} subjects
              </ButtonLink>
            </div>

            <div className="lg:col-span-8">
              <dl data-reveal-stagger className="grid gap-3 sm:grid-cols-2">
                {KINDS.filter((k) => k.kind !== "service").map((k) => (
                  <div key={k.kind} className="rounded-xl border border-line bg-white p-5">
                    <dt>
                      <KindBadge kind={k.kind} />
                    </dt>
                    <dd className="mt-3 text-sm leading-relaxed text-ink-2">{k.definition}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-12">
            <ul data-reveal-stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {hubHighlights.map((e) => (
                <li key={e.slug} className="card-lift group relative rounded-xl border border-line bg-white p-6">
                  <KindBadge kind={e.kind} />
                  <h3 className="mt-4 font-display text-xl">
                    <Link href={`/standards/${e.slug}`} className="after:absolute after:inset-0 after:rounded-xl">
                      {e.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-ink-3">{e.subject}</p>
                </li>
              ))}
            </ul>
            {insight && (
              <article
                data-reveal="scale"
                className="surface-night grain on-ink group relative flex flex-col justify-between overflow-hidden rounded-2xl p-8 text-paper lg:col-span-4"
              >
                <div>
                  <p className="eyebrow text-signal-on-ink">Insight · {insight.category}</p>
                  <h3 className="mt-5 font-display text-title font-light">
                    <Link href={`/insights/${insight.slug}`} className="after:absolute after:inset-0">
                      {insight.title}
                    </Link>
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-mist">{insight.dek}</p>
                </div>
                <p className="mt-8 inline-flex items-center gap-2 text-sm text-paper">
                  Read the field guide <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </p>
              </article>
            )}
          </div>
        </Container>
      </section>
      <SectionTransition from="white" to="paper" />

      {/* ── FAQ ───────────────────────────────────────────────────────── */}
      <section aria-labelledby="faq-title">
        <Container className="grid gap-10 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <Eyebrow index="08">Questions</Eyebrow>
            <h2 id="faq-title" className="mt-6 font-display text-headline font-light">
              Straight <em>answers.</em>
            </h2>
          </div>
          <div className="lg:col-span-8" data-reveal>
            <Faq items={HOME_FAQ} />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
