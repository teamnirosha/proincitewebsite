import { PageHeader } from "@/components/layout/PageShell";
import { Container, Notice } from "@/components/ui/primitives";
import { MEDIA, PHOTOS, type PhotoKey } from "@/content/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Image credits",
  description: "Sources, creators and licences for the photographs used on the Proincite Consulting website.",
  path: "/credits",
});

const USES: Record<string, string> = {
  heroBackdrop: "Homepage hero",
  approachBackdrop: "Homepage approach band",
  ctaBackdrop: "Closing call-to-action band",
  contextEditorial: "Homepage context",
  pillarAdvisory: "Advisory service card and page",
  pillarTraining: "Training service card and page",
  pillarAudits: "Audits service card and page",
  pillarCertification: "Certification readiness service card and page",
  headerServices: "Services page header",
  headerStandards: "Knowledge hub headers",
  headerInsights: "Insights headers",
  headerAbout: "About page header",
  headerContact: "Contact page header",
  editorialFacade: "Services — delivery model",
  editorialStair: "About — company profile",
};

export default function CreditsPage() {
  const usage = (k: PhotoKey) =>
    Object.entries(MEDIA)
      .filter(([, m]) => m.photo === k)
      .map(([slot]) => USES[slot] ?? slot);

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Image credits", path: "/credits" }]}
        eyebrow="Credits"
        title={
          <>
            Image <em>credits</em>
          </>
        }
        lede="Photographs on this site are used under open licences. They show architecture and interiors for atmosphere only and do not depict Proincite's offices, clients or people."
      />
      <Container className="max-w-4xl py-14 md:py-20">
        <ul className="space-y-4">
          {(Object.keys(PHOTOS) as PhotoKey[]).map((k) => {
            const p = PHOTOS[k];
            return (
              <li key={k} className="surface-card rounded-2xl p-6">
                <p className="font-display text-xl">{p.title}</p>
                <dl className="mt-3 grid gap-x-6 gap-y-1.5 text-sm text-ink-2 sm:grid-cols-[9rem_1fr]">
                  <dt className="eyebrow text-ink-3">Creator</dt>
                  <dd>{p.creator}</dd>
                  <dt className="eyebrow text-ink-3">Licence</dt>
                  <dd>
                    {p.licenseUrl ? (
                      <a href={p.licenseUrl} rel="license noopener noreferrer" target="_blank" className="text-signal underline underline-offset-4">
                        {p.license}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <span>{p.license}</span>
                    )}
                  </dd>
                  <dt className="eyebrow text-ink-3">Source</dt>
                  <dd>
                    {p.sourceUrl ? (
                      <a href={p.sourceUrl} rel="noopener noreferrer" target="_blank" className="break-words text-ink underline decoration-rule-strong underline-offset-4 hover:text-signal">
                        Wikimedia Commons
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <span>Custom brand visual</span>
                    )}
                  </dd>
                  <dt className="eyebrow text-ink-3">Changes</dt>
                  <dd>{p.changes}</dd>
                  <dt className="eyebrow text-ink-3">Used in</dt>
                  <dd>{usage(k).join(" · ")}</dd>
                </dl>
                {"note" in p && typeof p.note === "string" && p.note && <p className="mt-3 text-xs text-ink-3">{p.note}</p>}
              </li>
            );
          })}
        </ul>
        <div className="mt-10">
          <Notice title="Licences" tone="info">
            CC0 works are dedicated to the public domain; credit is given as a courtesy. CC BY 2.0 works are used with the
            attribution shown above and an indication of changes, as the licence requires.
          </Notice>
        </div>
      </Container>
    </>
  );
}
