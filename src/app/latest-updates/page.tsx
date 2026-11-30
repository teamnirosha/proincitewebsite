import { Suspense } from "react";
import { connection } from "next/server";
import { PageHeader } from "@/components/layout/PageShell";
import { Container, Notice } from "@/components/ui/primitives";
import { UpdatesExplorer } from "@/components/updates/UpdatesExplorer";
import { LATEST_UPDATES, type LatestUpdate } from "@/content/updates";
import { getSupabaseClient } from "@/lib/supabase";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Latest Regulatory & Standards Updates",
  description:
    "Real-time compliance advisories on CMMI V4.0, ISO/IEC 42001, DPDP Act rules, RBI cyber directions, and SEBI frameworks for organizations in India and the United States.",
  path: "/latest-updates",
});

async function LiveUpdatesList() {
  await connection();
  let updates: LatestUpdate[] = LATEST_UPDATES;
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("latest_updates")
        .select("*")
        .eq("published", true)
        .order("published_date", { ascending: false });

      if (!error && data && data.length > 0) {
        updates = data.map((d) => ({
          slug: d.slug,
          title: d.title,
          issuer: d.issuer,
          category: d.category,
          categoryLabel: d.category_label || d.category,
          publishedDate: d.published_date,
          effectiveDeadline: d.effective_deadline,
          affectedEntities: Array.isArray(d.affected_entities) ? d.affected_entities : [],
          summary: d.summary,
          keyChanges: Array.isArray(d.key_changes) ? d.key_changes : [],
          actionRequired: Array.isArray(d.action_required) ? d.action_required : [],
          officialSourceUrl: d.official_source_url,
        }));
      }
    } catch {
      // Fallback
    }
  }

  return <UpdatesExplorer initialUpdates={updates} />;
}

export default function LatestUpdatesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Latest Updates", path: "/latest-updates" }]}
        eyebrow="Compliance & Standards Radar"
        image="headerInsights"
        title={<>Timely intelligence on standards, laws — <em>and model transitions.</em></>}
        lede="Continuous monitoring of regulatory circulars, standard revisions, and scheme transitions across India and the United States. Concise advisories outlining what changed, who is affected, and what action is required."
      />

      <Container className="py-12 md:py-18">
        <Suspense fallback={<UpdatesExplorer initialUpdates={LATEST_UPDATES} />}>
          <LiveUpdatesList />
        </Suspense>

        <div className="mt-14 max-w-2xl">
          <Notice title="Regulatory Disclaimer" tone="info">
            These updates summarize public notifications from standard bodies and regulatory authorities (ISACA, ISO, MeitY, RBI, SEBI). They provide actionable orientation for compliance planning and do not constitute formal legal counsel.
          </Notice>
        </div>
      </Container>
    </>
  );
}
