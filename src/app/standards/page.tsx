import { CatalogueExplorer } from "@/components/hub/CatalogueExplorer";
import { PageHeader } from "@/components/layout/PageShell";
import { Container, Eyebrow, KindBadge, Notice } from "@/components/ui/primitives";
import { CATALOGUE } from "@/content/catalogue";
import { KINDS } from "@/content/taxonomy";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Standards & Certifications — Knowledge hub",
  description:
    "A classified guide to standards, guidance, regulations, frameworks, attestations, appraisal schemes and credentials across security, privacy, AI governance, quality and process maturity.",
  path: "/standards",
});

export default function StandardsPage() {
  const reviewed = CATALOGUE.filter((e) => e.status === "reviewed").length;
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Standards & Certifications", path: "/standards" }]}
        eyebrow="Knowledge hub"
        image="headerStandards"
        title={<>Standards, certifications — <em>and everything that is not a certification.</em></>}
        lede="A classified catalogue of the standards, laws, frameworks, schemes and credentials organizations in India and the United States are asked about. Each entry says plainly what it is, who publishes it and how Proincite can help."
      />

      <Container className="pt-6 pb-14 md:pt-8 md:pb-16">
        <div data-reveal>
        <Notice title="Catalogue status">
          This is a starter catalogue of {CATALOGUE.length} standards &amp; frameworks. Entries marked <em>starter</em> provide classification
          and orientation only; detailed, source-referenced guidance is forthcoming. {reviewed} entries have been checked
          against official sources, listed on each page with review dates.
        </Notice>
        </div>
        <div className="mt-6">
          <CatalogueExplorer />
        </div>
      </Container>

      <section aria-labelledby="legend" className="relative overflow-hidden border-t border-line bg-white-2">
        <div className="bg-register pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" aria-hidden="true" />
        <Container className="relative py-20 md:py-28">
          <div data-reveal>
          <Eyebrow index="01">How to read this catalogue</Eyebrow>
          <h2 id="legend" className="mt-5 max-w-2xl font-display text-headline font-light">
            Nine types, because <em>“certification” means different things.</em>
          </h2>
          </div>
          <dl data-reveal-stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {KINDS.map((k) => (
              <div key={k.kind} className="rounded-xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
                <dt>
                  <KindBadge kind={k.kind} />
                </dt>
                <dd className="mt-4 text-sm leading-relaxed text-ink-2">{k.definition}</dd>
                <dd className="mt-3 border-t border-rule pt-3 text-sm text-ink">
                  <span className="eyebrow mr-2 text-ink-3">Outcome</span>
                  {k.outcome}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  );
}
