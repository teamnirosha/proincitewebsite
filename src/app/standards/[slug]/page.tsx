import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageShell";
import { SectionTransition } from "@/components/ui/SectionTransition";
import { ArrowIcon, ButtonLink, Container, KindBadge, StatusBadge } from "@/components/ui/primitives";
import { CATALOGUE, getEntry, getRelated } from "@/content/catalogue";
import { ENTRY_DETAILS } from "@/content/entry-details";
import { INSIGHTS } from "@/content/insights";
import { PILLAR_BY_SLUG } from "@/content/pillars";
import { DOMAIN_BY_SLUG, KIND_BY_ID } from "@/content/taxonomy";
import type { DomainSlug } from "@/content/types";
import { pageMetadata } from "@/lib/seo";
import { twoTone } from "@/lib/two-tone";

export const instant = false;

const DOMAIN_PRACTICE: Record<DomainSlug, { intro: string; focus: string[] }> = {
  "information-security": {
    intro:
      "In practice, implementing this subject means translating security obligations into repeatable technical controls, clear ownership, and audit-ready evidence across people, processes, and infrastructure.",
    focus: [
      "Scope definition across systems, cloud environments, and third-party boundaries.",
      "Risk assessment, control selection, and documented treatment plans.",
      "Operational safeguards covering access, change management, and incident response.",
      "Internal audits, management review, and continuous evidence collection.",
    ],
  },
  privacy: {
    intro:
      "Organizations adopt this privacy framework or statute to govern personal data across its lifecycle — from collection and lawful basis through retention, cross-border transfer, and individual rights.",
    focus: [
      "Data mapping, processing inventories, and lawful-basis documentation.",
      "Notice, consent mechanisms, and workflows for individual rights requests.",
      "Processor contracts, vendor due diligence, and cross-border safeguards.",
      "Breach detection, notification readiness, and ongoing governance records.",
    ],
  },
  "ai-governance": {
    intro:
      "AI governance programs establish proportionate oversight for model development, third-party AI adoption, and high-impact automated decisions without stalling engineering delivery.",
    focus: [
      "AI system inventory, intended-use classification, and stakeholder impact analysis.",
      "Data quality, bias evaluation, and lifecycle risk controls.",
      "Transparency documentation, human-oversight checkpoints, and incident escalation.",
      "Post-deployment monitoring aligned with existing security and risk management.",
    ],
  },
  "process-maturity": {
    intro:
      "Process maturity models align engineering, delivery, and testing practices so teams produce predictable outcomes and maintain verifiable capability baselines.",
    focus: [
      "Baseline assessment of current delivery, estimation, and quality practices.",
      "Standardized workflows tailored to how product and service teams actually operate.",
      "Quantitative metrics, defect prevention, and structured peer reviews.",
      "Readiness appraisals and capability sustainment across business units.",
    ],
  },
  "quality-service": {
    intro:
      "Quality, IT service, and asset management standards establish consistent service delivery, customer-satisfaction loops, and controlled operational change.",
    focus: [
      "Process ownership, service-level objectives, and customer requirement tracking.",
      "Incident, problem, change, and configuration management workflows.",
      "Documented procedures, competency tracking, and supplier quality controls.",
      "Internal audit cycles and corrective-action follow-through.",
    ],
  },
  "risk-continuity": {
    intro:
      "Enterprise risk and business continuity programs prepare organizations to anticipate disruption, protect critical operations, and recover within defined tolerances.",
    focus: [
      "Business impact analysis (BIA) and recovery time/point objectives.",
      "Enterprise risk registers with clear risk owners and tolerance thresholds.",
      "Tested continuity, disaster recovery, and crisis-communication playbooks.",
      "Periodic exercises, post-incident reviews, and leadership oversight.",
    ],
  },
  "sustainability-safety": {
    intro:
      "Environmental, energy, and occupational health and safety systems embed measurable operational controls, regulatory compliance, and workplace risk reduction.",
    focus: [
      "Aspect, impact, and workplace hazard identification across facilities.",
      "Legal compliance registers and operational control procedures.",
      "Incident reporting, emergency preparedness, and contractor oversight.",
      "Measurable environmental or safety objectives reviewed by leadership.",
    ],
  },
  "sector-supply-chain": {
    intro:
      "Sector-specific frameworks address heightened regulatory, safety, or supply-chain assurance requirements in regulated industries such as healthcare, automotive, food, OT, and finance.",
    focus: [
      "Sector-specific regulatory and customer-mandate scoping.",
      "Traceability, supplier qualification, and supply-chain risk controls.",
      "Specialized technical or safety documentation required for market access.",
      "Targeted readiness reviews aligned with sector assessor expectations.",
    ],
  },
  "india-regulatory": {
    intro:
      "Indian regulatory frameworks set binding governance, cybersecurity, audit, and reporting obligations for regulated entities and ecosystem participants.",
    focus: [
      "Mapping regulatory circulars and statutory mandates to internal controls.",
      "Technical security baselines, log retention, and vulnerability management.",
      "Incident reporting timelines and board-level compliance governance.",
      "Evidence preparation for periodic statutory or empanelled assessments.",
    ],
  },
  "international-regulatory": {
    intro:
      "Cross-border regulatory directives require organizations serving international markets to maintain demonstrable security, resilience, and reporting governance.",
    focus: [
      "Jurisdictional applicability and cross-border operational scoping.",
      "Governance accountability, supply-chain security, and risk controls.",
      "Mandatory incident reporting readiness and executive oversight.",
      "Harmonizing international obligations with existing ISO or SOC control bases.",
    ],
  },
  "professional-capability": {
    intro:
      "Individual credentials and capability programs build verifiable practitioner skill across auditing, security architecture, privacy, and governance.",
    focus: [
      "Structured role-based training aligned to real audit and delivery scenarios.",
      "Practical interpretation of clauses, controls, and evidence standards.",
      "Hands-on case studies for internal auditors and implementation leads.",
      "Sustained in-house capability so teams rely less on external consultants.",
    ],
  },
};

export function generateStaticParams() {
  return CATALOGUE.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/standards/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) return {};
  return pageMetadata({
    title: `${entry.name} — ${entry.subject}`,
    description: `${entry.summary} Classified as: ${KIND_BY_ID[entry.kind].label.toLowerCase()}.`,
    path: `/standards/${entry.slug}`,
  });
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default async function EntryPage({ params }: PageProps<"/standards/[slug]">) {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) notFound();

  const kind = KIND_BY_ID[entry.kind];
  const domain = DOMAIN_BY_SLUG[entry.domain];
  const practice = DOMAIN_PRACTICE[entry.domain];
  const detail = ENTRY_DETAILS[entry.slug];
  const focusItems = detail?.keyFocus ?? practice.focus;
  const related = getRelated(entry);
  const sameDomain = CATALOGUE.filter((e) => e.domain === entry.domain && e.slug !== entry.slug && !entry.related?.includes(e.slug)).slice(0, 6);
  const insights = INSIGHTS.filter((i) => i.relatedEntries.includes(entry.slug));

  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Standards & Certifications", path: "/standards" },
          { name: entry.name, path: `/standards/${entry.slug}` },
        ]}
        title={twoTone(entry.name)}
        lede={entry.subject}
        image="headerStandards"
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <KindBadge kind={entry.kind} />
          <StatusBadge status={entry.status} tone="night" />
          {entry.publisher && <span className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-mist-2">{entry.publisher}</span>}
        </div>
      </PageHeader>

      <Container className="grid gap-14 pt-8 pb-14 md:pt-10 md:pb-16 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-7">
          <section aria-labelledby="overview" data-reveal>
            <h2 id="overview" className="eyebrow text-signal">
              Overview
            </h2>
            <p className="mt-4 font-display text-[1.5rem] leading-snug font-light text-ink md:text-[1.75rem]">{entry.summary}</p>
            <p className="mt-4 leading-relaxed text-ink-2">{detail?.context ?? practice.intro}</p>
            {detail?.whoItsFor && (
              <p className="mt-4 text-sm leading-relaxed text-ink-2">
                <strong className="font-medium text-ink">Who it applies to:</strong> {detail.whoItsFor}
              </p>
            )}
            {entry.note && (
              <div className="mt-6 border-l-2 border-signal pl-5">
                <p className="eyebrow text-signal">Important distinction</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{entry.note}</p>
              </div>
            )}
          </section>

          {detail?.foundation && (
            <section id="foundation" aria-labelledby="foundation-title" className="scroll-mt-28 border-t border-rule pt-8" data-reveal>
              <h2 id="foundation-title" className="font-display text-title">
                Theoretical <em>foundation</em>
              </h2>
              <p className="mt-5 font-display text-[1.1875rem] leading-[1.6] font-light text-ink">{detail.foundation}</p>
            </section>
          )}

          {detail?.structure && (
            <section id="structure" aria-labelledby="structure-title" className="scroll-mt-28 border-t border-rule pt-8" data-reveal>
              <h2 id="structure-title" className="font-display text-title">
                How it is <em>structured</em>
              </h2>
              <dl className="mt-6 divide-y divide-rule border-y border-rule">
                {detail.structure.map((s) => (
                  <div key={s.label} className="grid gap-2 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="font-medium text-ink">{s.label}</dt>
                    <dd className="leading-relaxed text-ink-2">{s.detail}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section aria-labelledby="scope" className="border-t border-rule pt-8" data-reveal>
            <h2 id="scope" className="font-display text-title">
              What {entry.name} covers <em>in practice</em>
            </h2>
            <ul className="mt-5 space-y-3 text-ink-2">
              {focusItems.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {detail?.deliverables && (
            <section aria-labelledby="deliverables" className="border-t border-rule pt-8" data-reveal>
              <h2 id="deliverables" className="font-display text-title">
                Typical artifacts &amp; <em>deliverables</em>
              </h2>
              <ul className="mt-5 space-y-2.5 text-ink-2">
                {detail.deliverables.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-verdigris" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {detail?.approach && (
            <section id="approach" aria-labelledby="approach-title" className="scroll-mt-28 border-t border-rule pt-8" data-reveal>
              <h2 id="approach-title" className="font-display text-title">
                How an engagement <em>runs</em>
              </h2>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                {detail.approach.map((s, i) => (
                  <li key={s.title} className="rounded-xl border border-line bg-white p-5">
                    <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 font-display text-lg">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{s.detail}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {detail?.outcomes && (
            <section id="outcomes" aria-labelledby="outcomes-title" className="scroll-mt-28 border-t border-rule pt-8" data-reveal>
              <h2 id="outcomes-title" className="font-display text-title">
                What it lets you <em>demonstrate</em>
              </h2>
              <ul className="mt-5 space-y-3 text-ink-2">
                {detail.outcomes.map((o) => (
                  <li key={o} className="flex gap-3 leading-relaxed">
                    <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-verdigris" aria-hidden="true">
                      <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="type" className="border-t border-rule pt-8" data-reveal>
            <h2 id="type" className="font-display text-title">
              Classification &amp; <em>expected outcome</em>
            </h2>
            <dl className="mt-6 grid gap-8 sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-ink-3">Classification</dt>
                <dd className="mt-2 leading-relaxed text-ink-2">
                  <strong className="font-medium text-ink">{kind.label}.</strong> {kind.definition}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-ink-3">Expected outcome</dt>
                <dd className="mt-2 leading-relaxed text-ink-2">{kind.outcome}</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="help" className="border-t border-rule pt-8" data-reveal>
            <h2 id="help" className="font-display text-title">
              How Proincite <em>supports you</em>
            </h2>
            <ul className="mt-6 divide-y divide-rule border-y border-rule">
              {entry.pillars.map((p) => {
                const pillar = PILLAR_BY_SLUG[p];
                return (
                  <li key={p}>
                    <Link href={`/services/${pillar.slug}`} className="group flex items-start justify-between gap-6 py-5 transition-colors">
                      <div>
                        <p className="font-medium text-ink group-hover:text-signal">
                          <span className="mr-3 font-mono text-xs text-signal">{pillar.index}</span>
                          {pillar.name}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-3">{pillar.description}</p>
                      </div>
                      <ArrowIcon className="mt-1 size-4 shrink-0 text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-signal" />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-ink-3">
              Listing this subject does not imply that Proincite holds accreditation, a licence or authorization from its
              publisher or scheme operator.
              {entry.status === "starter" && (
                <>
                  {" "}For engagement-specific scope, current editions, and assessment routes,{" "}
                  <Link href="/contact" className="text-signal underline underline-offset-4">
                    contact our team
                  </Link>
                  .
                </>
              )}
            </p>
          </section>

          {entry.sources && entry.sources.length > 0 && (
            <section aria-labelledby="sources" className="border-t border-rule pt-8" data-reveal>
              <h2 id="sources" className="font-display text-title">
                <em>Sources</em>
              </h2>
              <ul className="mt-5 space-y-3 text-sm">
                {entry.sources.map((s) => (
                  <li key={s.url} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <a href={s.url} rel="noopener noreferrer" target="_blank" className="text-ink underline decoration-rule-strong underline-offset-4 hover:text-signal">
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <span className="shrink-0 font-mono text-xs text-ink-3">Reviewed {formatDate(s.reviewed)}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside data-reveal-stagger className="space-y-8 lg:sticky lg:top-28 lg:col-span-4 lg:col-start-9 lg:self-start">
          {detail?.foundation && (
            <nav aria-labelledby="toc" className="hidden lg:block">
              <h2 id="toc" className="eyebrow text-ink">
                In this guide
              </h2>
              <ol className="mt-3 flex flex-wrap gap-2">
                {[
                  ["foundation", "Foundation"],
                  ["structure", "Structure"],
                  ["approach", "Engagement"],
                  ["outcomes", "Outcomes"],
                ].map(([id, l]) => (
                  <li key={id}>
                    <a href={`#${id}`} className="inline-flex min-h-9 items-center rounded-full border border-line bg-white px-3.5 text-sm text-ink-2 hover:border-signal hover:text-signal">
                      {l}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <dl className="divide-y divide-rule border-y border-rule text-sm">
            {[
              ["Publisher / owner", entry.publisher ?? "To be confirmed"],
              ["Jurisdiction", entry.jurisdiction],
              ["Domain", domain.short],
              ["Type", kind.label],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-3 py-3.5">
                <dt className="eyebrow text-ink-3">{k}</dt>
                <dd className="text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          {related.length > 0 && (
            <nav aria-labelledby="related">
              <h2 id="related" className="eyebrow text-ink">
                Often considered with
              </h2>
              <ul className="mt-3 divide-y divide-rule border-y border-rule">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/standards/${r.slug}`} className="group flex items-center justify-between gap-3 py-3 text-[0.9375rem]">
                      <span className="group-hover:text-signal">{r.name}</span>
                      <span className="font-mono text-[0.625rem] uppercase tracking-[0.08em] text-ink-3">{KIND_BY_ID[r.kind].label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {insights.length > 0 && (
            <div>
              <h2 className="eyebrow text-ink">Read more</h2>
              {insights.map((i) => (
                <Link key={i.slug} href={`/insights/${i.slug}`} className="surface-night on-ink mt-3 block rounded-2xl p-6 text-paper transition-transform duration-300 hover:-translate-y-0.5">
                  <span className="eyebrow text-signal-on-ink">{i.category}</span>
                  <span className="mt-2 block font-display text-lg leading-snug">{i.title}</span>
                </Link>
              ))}
            </div>
          )}

          <ButtonLink href="/contact" className="w-full justify-between">
            Ask about {entry.name}
          </ButtonLink>
        </aside>
      </Container>

      {sameDomain.length > 0 && (
        <>
          <SectionTransition from="paper" to="white" />
          <section aria-labelledby="more" className="bg-white">
            <Container className="py-14 md:py-20">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 id="more" className="font-display text-title">
                  More in <em>{domain.short}</em>
                </h2>
                <Link href={`/standards?domain=${domain.slug}`} className="inline-flex min-h-11 items-center text-sm font-medium hover:text-signal">
                  View all →
                </Link>
              </div>
              <ul data-reveal-stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {sameDomain.map((e) => (
                  <li key={e.slug} className="card-lift group relative rounded-xl border border-line bg-paper p-5">
                    <KindBadge kind={e.kind} />
                    <h3 className="mt-3 font-display text-lg">
                      <Link href={`/standards/${e.slug}`} className="after:absolute after:inset-0 after:rounded-xl">
                        {e.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-ink-3">{e.subject}</p>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
          <SectionTransition from="white" to="paper" />
        </>
      )}
    </>
  );
}
