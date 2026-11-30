-- Migration: 0011_latest_updates_table.sql
-- Table for fast-moving regulatory & standard advisories, ready for n8n email integration.

create table if not exists public.latest_updates (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  issuer text not null,
  category text not null,
  category_label text not null,
  published_date date not null default current_date,
  effective_deadline text,
  affected_entities jsonb not null default '[]'::jsonb,
  summary text not null,
  key_changes jsonb not null default '[]'::jsonb,
  action_required jsonb not null default '[]'::jsonb,
  official_source_url text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Indexes for speedy public reads and category filtering
create index if not exists idx_latest_updates_published_date on public.latest_updates (published, published_date desc);
create index if not exists idx_latest_updates_category on public.latest_updates (category);

-- Enable RLS
alter table public.latest_updates enable row level security;

-- Public can read published updates
create policy "Public can view published updates"
  on public.latest_updates
  for select
  using (published = true);

-- Authenticated admins can manage updates
create policy "Admins can manage all updates"
  on public.latest_updates
  for all
  to authenticated
  using (true)
  with check (true);

-- Table grants for Supabase roles
grant select on table public.latest_updates to anon, authenticated;
grant insert, update, delete on table public.latest_updates to authenticated;
grant all on table public.latest_updates to service_role;

-- Seed initial 6 advisories if not already present
insert into public.latest_updates (
  slug, title, issuer, category, category_label, published_date,
  effective_deadline, affected_entities, summary, key_changes,
  action_required, official_source_url, published
)
values
(
  'cmmi-v4-ai-maturity-model-integration',
  'CMMI V4.0 & AI Maturity Model: 31 practice areas upgraded for AI operations',
  'ISACA / CMMI Institute',
  'cmmi',
  'Process Maturity & CMMI',
  '2026-11-15',
  'Appraisals under V4.0 active; V3.0 transition window in effect',
  '["Software engineering organizations & global delivery centers", "Defense, aerospace & critical technology contractors", "IT services companies seeking maturity benchmark ratings"]'::jsonb,
  'ISACA has introduced the CMMI V4.0 framework with comprehensive Artificial Intelligence Maturity (AIM) guidance embedded across all 31 practice areas. The model guides organizations on managing process risk, human oversight, and data provenance in AI-assisted delivery.',
  '["Explicit AI context integrated across Data, Development, Safety, and Security practice areas.", "New guidance for autonomous coding tools, model training validation, and algorithmic verification.", "Enhanced high-maturity Level 4 and Level 5 statistical control criteria for AI-augmented workflows.", "Updated Lead Appraiser credentials and audit trail evidence requirements for benchmark appraisals."]'::jsonb,
  '["Benchmark existing organizational process assets (OPAs) against the new 31 practice area criteria.", "Establish governance policies for engineering teams utilizing AI code generation and test automation tools.", "Schedule pre-appraisal scoping to evaluate whether upcoming renewals should benchmark under V3.0 or V4.0."]'::jsonb,
  'https://www.isaca.org',
  true
),
(
  'iso-42001-ai-management-systems-accreditation',
  'ISO/IEC 42001 AI Management Systems: accredited certification audits begin globally',
  'ISO / IEC',
  'ai-governance',
  'AI Governance',
  '2026-11-08',
  'Active baseline for enterprise AI vendor procurement',
  '["AI product developers & SaaS companies utilizing generative or predictive models", "Healthcare, fintech, and enterprise software vendors deploying automated decisioning", "Technology service providers bidding on international enterprise RFPs"]'::jsonb,
  'National accreditation bodies have formally accredited the first major cohort of independent certification bodies to conduct ISO/IEC 42001 audits. Enterprise buyers are now incorporating ISO 42001 compliance as a mandatory vendor questionnaire requirement.',
  '["Formal requirements for documented AI Risk Assessments and stakeholder Impact Assessments.", "Continuous data provenance tracking, model lineage recording, and algorithmic bias evaluations.", "Architectural alignment with ISO 27001 (information security) and ISO 27701 (privacy management).", "Mandatory controls for AI system lifecycle management from training through decommission."]'::jsonb,
  '["Conduct a gap assessment mapping existing ISO 27001 controls against ISO/IEC 42001 Annex A controls.", "Formalize an internal AI Ethics and Safety committee to oversee risk treatment plans.", "Document the training data inventory, model drift monitoring policies, and fallback human-in-the-loop triggers."]'::jsonb,
  'https://www.iso.org/standard/81230.html',
  true
),
(
  'dpdp-act-data-protection-board-rules',
  'DPDP Act Implementation: Data Protection Board guidelines and consent mandates',
  'Ministry of Electronics & Information Technology (MeitY)',
  'privacy',
  'Privacy & Data Protection',
  '2026-10-28',
  'Mandatory compliance for Significant Data Fiduciaries',
  '["Enterprises and startups handling personal data of Indian residents", "E-commerce, ed-tech, fintech, and digital consumer internet platforms", "Global service providers processing Indian citizen data across borders"]'::jsonb,
  'MeitY has released detailed operational guidelines defining the functioning of the Data Protection Board of India, procedures for registered Consent Managers, and standard digital mechanisms for citizen grievance redressal.',
  '["Strict 72-hour notification requirement to the Data Protection Board and affected Data Principals upon detecting personal data breaches.", "Mandatory appointment of India-based Data Protection Officers (DPOs) for Significant Data Fiduciaries (SDFs).", "Mandatory periodic independent Data Audits and Data Protection Impact Assessments (DPIA).", "Absolute prohibition of behavioral tracking and targeted advertising directed at children."]'::jsonb,
  '["Audit all consent capture flows to verify notices are presented in plain language with independent revocation toggles.", "Establish automated breach discovery and notification protocols aligned to the 72-hour regulatory window.", "Execute an enterprise data mapping exercise identifying all data fiduciaries and cross-border transfer paths."]'::jsonb,
  'https://www.meity.gov.in',
  true
),
(
  'rbi-cyber-resilience-directions-bfsi-vendors',
  'RBI Directions on Cyber Resilience: third-party IT vendor audit mandates for BFSI',
  'Reserve Bank of India (RBI)',
  'cybersecurity',
  'Information Security & Banking',
  '2026-10-14',
  'Mandatory annual submission for Scheduled Commercial Banks and NBFC-Top Layer',
  '["Banks, Non-Banking Financial Companies (NBFCs), and Payment Aggregators", "Third-party technology service providers, SaaS platforms, and cloud providers serving Indian BFSI clients"]'::jsonb,
  'The Reserve Bank of India has updated its cyber resilience directions, placing strict accountability on financial institutions for security weaknesses in third-party vendor applications and cloud infrastructure.',
  '["Regulated entities must require independent CERT-In or accredited auditor security reports from all critical IT vendors.", "Mandatory Zero Trust Network Architecture (ZTNA) and hardware-token Multi-Factor Authentication (MFA) for administrative access.", "Mandatory multi-region high availability and documented Disaster Recovery RPO/RTO verification within 2 hours.", "Real-time SOC telemetry sharing obligations for security incidents involving customer transaction systems."]'::jsonb,
  '["Vendor partners must prepare an audit-ready compliance dossier mapped directly against RBI IT directions.", "Implement continuous API monitoring, rate-limiting, and encryption in transit across all banking integration endpoints.", "Conduct an unannounced penetration test and tabletop incident response drill before the regulatory audit cycle."]'::jsonb,
  'https://www.rbi.org.in',
  true
),
(
  'iso-27001-2022-transition-final-cutoff',
  'ISO 27001:2022 Transition Countdown: older 2013 certificates cease validity',
  'International Accreditation Forum (IAF) & ISO',
  'iso',
  'Information Security',
  '2026-09-22',
  'Final international cutoff date for all accredited certificates',
  '["All organizations worldwide holding ISO/IEC 27001:2013 accredited certificates", "B2B service providers whose customer contracts require active ISO 27001 accreditation"]'::jsonb,
  'The International Accreditation Forum (IAF) has issued a final reminder that all ISO/IEC 27001:2013 certificates will expire at the close of the official 3-year transition window. Any organization that has not completed its transition audit will lose certified status.',
  '["Statement of Applicability (SoA) must transition to the 93 controls categorized into Organizational, People, Physical, and Technological domains.", "Audit verification of the 11 new mandatory controls: Threat Intelligence, Information Security in Cloud Services, ICT Readiness for Business Continuity, Physical Security Monitoring, Configuration Management, Information Deletion, Data Masking, Data Leakage Prevention, Monitoring Activities, Web Filtering, and Secure Coding."]'::jsonb,
  '["Conduct an internal audit against the 11 new controls and produce an updated Statement of Applicability.", "Coordinate with your accredited certification body to schedule the transition audit before certificate expiry.", "Ensure threat intelligence and data leakage prevention (DLP) tools are actively gathering logs and producing evidence."]'::jsonb,
  'https://iaf.nu',
  true
),
(
  'sebi-cscrf-cyber-resilience-framework',
  'SEBI CSCRF Framework: capital market intermediaries transition to zero-trust standards',
  'Securities and Exchange Board of India (SEBI)',
  'cybersecurity',
  'Cybersecurity & Capital Markets',
  '2026-09-05',
  'Mandatory compliance for Qualified Intermediaries and Brokers',
  '["Stock brokers, clearing corporations, depositories, mutual funds, and registrar agents (RTAs)", "Fintech investment platforms, algorithmic trading providers, and wealth-tech SaaS applications"]'::jsonb,
  'SEBI''s Cybersecurity and Cyber Resilience Framework (CSCRF) replaces prior fragmented guidelines with a single unified framework based on Anticipate, Withstand, Contain, Recover, and Evolve, mandating CERT-In empaneled auditor audits.',
  '["Mandatory semi-annual Vulnerability Assessment and Penetration Testing (VAPT) performed by independent CERT-In empaneled audit firms.", "Standardized Recovery Time Objective (RTO) of not more than 4 hours for market infrastructure and critical systems.", "Mandatory board-level reporting of all cybersecurity incidents within 6 hours of discovery.", "Mandatory supply-chain cyber risk profiling and strict API access governance for algorithmic trading endpoints."]'::jsonb,
  '["Engage a CERT-In empaneled auditor to execute the mandatory half-yearly VAPT and gap assessment.", "Reconfigure disaster recovery replication to guarantee the 4-hour RTO threshold during simulated market trading hours.", "Establish automated incident reporting playbooks to satisfy SEBI''s 6-hour disclosure mandate."]'::jsonb,
  'https://www.sebi.gov.in',
  true
)
on conflict (slug) do nothing;
