-- Seed 6 original Proincite Insights articles into `blogs` (idempotent by slug).
insert into blogs (slug, title, dek, category, body_md, reading_minutes, status, published_at)
values
  (
    'iso-27001-beyond-the-certificate',
    'ISO/IEC 27001 beyond the certificate: building an ISMS teams actually run',
    'Passing Stage 2 is only the starting line. Here is how to structure risk reviews, Annex A ownership and evidence trails so surveillance audits stay routine.',
    'Information security',
    E'## Why audit-only ISMS programs break down\n\nMany organizations treat ISO/IEC 27001 as a documentation sprint ahead of a Stage 2 audit. Policies are drafted in isolation, signed once, and stored in a folder nobody opens until the next surveillance visit.\n\n## Designing controls around real operations\n\nAn effective Information Security Management System maps Annex A controls to workflows your engineering, IT and HR teams already run—access reviews, change approvals, vendor onboarding and incident response.\n\n## Keeping evidence continuous\n\nWhen control owners capture evidence as part of weekly operations rather than quarterly fire drills, internal audits and external surveillance assessments become predictable.',
    5,
    'published',
    now()
  ),
  (
    'dpdp-act-and-gdpr-practical-overlap',
    'India DPDP Act vs. GDPR: where cross-border privacy programs overlap',
    'Indian service providers and global teams often sit under both regimes. A shared privacy control base avoids duplicating consent, notice and vendor workflows.',
    'Privacy',
    E'## Two laws, one operational reality\n\nOrganizations operating between India and global markets rarely have the luxury of running separate privacy programs for India''s Digital Personal Data Protection (DPDP) Act and the EU GDPR.\n\n## Where the obligations align\n\nBoth frameworks require clear data mapping, plain-language privacy notices, defined retention boundaries, processor oversight and timely breach escalation.\n\n## Where you must tailor locally\n\nConsent architecture, Data Principal rights workflows and India-specific regulatory triggers require deliberate localization on top of your core privacy controls.',
    6,
    'published',
    now() - interval '1 day'
  ),
  (
    'soc-2-readiness-without-last-minute-surprises',
    'SOC 2 Type II readiness: eliminating control exceptions before fieldwork',
    'A SOC 2 attestation tests operating effectiveness over months, not a single day. Early readiness testing prevents surprises during the CPA firm''s sample window.',
    'Attestation',
    E'## Type I vs. Type II in practice\n\nSOC 2 Type I evaluates control design at a point in time, while Type II tests whether those controls operated consistently across a 3-to-12-month observation window.\n\n## Common sources of exceptions\n\nMost Type II exceptions stem from missed offboarding tickets, undocumented emergency changes or overdue quarterly access reviews rather than missing security tools.\n\n## Pre-audit walkthroughs\n\nRunning a structured readiness review before the observation window closes gives teams time to close evidence gaps cleanly.',
    4,
    'published',
    now() - interval '2 days'
  ),
  (
    'iso-42001-ai-governance-for-enterprise-teams',
    'ISO/IEC 42001 and AI governance: practical oversight without slowing delivery',
    'Enterprise buyers and boards increasingly ask how AI risks are governed. An AI Management System brings structure to impact assessments, data provenance and human oversight.',
    'AI governance',
    E'## Why AI needs its own governance layer\n\nTraditional information security frameworks protect confidentiality and availability, but they do not address model drift, training-data provenance, bias or automated decision accountability.\n\n## Core pillars of ISO/IEC 42001\n\nISO/IEC 42001 establishes an AI Management System (AIMS) covering AI system inventories, stakeholder impact assessments, lifecycle risk controls and human-oversight checkpoints.\n\n## Integrating with existing ISO programs\n\nBecause ISO/IEC 42001 follows the Harmonized Structure, teams already running ISO/IEC 27001 can share risk, internal audit and management-review routines.',
    5,
    'published',
    now() - interval '3 days'
  ),
  (
    'cmmi-process-maturity-that-improves-delivery',
    'CMMI process maturity: improving engineering predictability, not just ratings',
    'When CMMI is implemented around real delivery bottlenecks—estimation, peer reviews and defect prevention—appraisal readiness follows naturally.',
    'Process maturity',
    E'## Beyond chasing a maturity level\n\nTreating CMMI as a paperwork exercise produces templates engineers ignore. Sustainable maturity starts by diagnosing where rework, schedule variance and scope creep actually occur.\n\n## Building repeatable practice areas\n\nConnecting requirements management, technical solution, verification and causal analysis into your existing sprint and release rituals creates measurable improvement.\n\n## Preparing for independent appraisal\n\nWhen teams generate work products as a natural byproduct of delivery, appraisal evidence is authentic and consistent.',
    5,
    'published',
    now() - interval '4 days'
  ),
  (
    'iso-22301-business-continuity-under-real-disruption',
    'ISO 22301 business continuity: moving from static binders to tested recovery',
    'Regulators and enterprise customers expect proven resilience. Practical Business Impact Analysis and realistic tabletop exercises show whether recovery plans actually work.',
    'Risk & continuity',
    E'## Why static continuity plans fail\n\nA disaster recovery binder written three years ago rarely survives a cloud outage, ransomware event or critical vendor failure.\n\n## Grounding plans in Business Impact Analysis\n\nISO 22301 anchors continuity around critical business functions, realistic Recovery Time Objectives (RTOs) and verified dependencies.\n\n## Testing and continual improvement\n\nRegular tabletop and technical failover exercises expose single points of failure before an actual disruption occurs.',
    4,
    'published',
    now() - interval '5 days'
  )
on conflict (slug) do nothing;
