import type { MindmapData } from "@/components/services/ServiceMindmap";
import { PILLARS } from "./pillars";
import { OVERVIEW_ROOT, SERVICE_DEPTH } from "./service-depth";
import type { Pillar } from "./types";

/** /services: unified control base → four pillars → outcomes. */
export function overviewMindmap(): MindmapData {
  return {
    root: { label: OVERVIEW_ROOT.label, kicker: "Foundation", detail: OVERVIEW_ROOT.detail },
    branchNoun: "Discipline",
    branches: PILLARS.map((p) => ({
      id: p.slug,
      index: p.index,
      label: p.name,
      title: p.name,
      summary: `${p.tagline} ${p.description}`,
      facts: [{ label: "Typical engagements", items: p.engagements.map((e) => e.title) }],
      href: `/services/${p.slug}`,
      hrefLabel: `Explore ${p.name.toLowerCase()}`,
      leaves: SERVICE_DEPTH[p.slug].outcomes,
    })),
  };
}

/** /services/[slug]: service → lifecycle phases → key components. */
export function serviceMindmap(pillar: Pillar): MindmapData {
  const depth = SERVICE_DEPTH[pillar.slug];
  return {
    root: { label: pillar.name, kicker: `Service ${pillar.index}`, detail: depth.foundation },
    branchNoun: "Phase",
    branches: depth.lifecycle.map((ph, i) => ({
      id: ph.id,
      index: String(i + 1).padStart(2, "0"),
      label: ph.short,
      title: ph.title,
      summary: ph.purpose,
      meta: { label: "Who takes part", text: ph.participants },
      facts: [
        { label: "Key inputs", items: ph.inputs },
        { label: "Outputs & evidence", items: ph.outputs },
      ],
      href: `#phase-${ph.id}`,
      hrefLabel: "Read the full phase",
      leaves: ph.nodes,
    })),
  };
}
