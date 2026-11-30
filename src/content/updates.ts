export interface LatestUpdate {
  slug: string;
  title: string;
  issuer: string;
  category: "cmmi" | "iso" | "privacy" | "cybersecurity" | "ai-governance";
  categoryLabel: string;
  publishedDate: string; // ISO date YYYY-MM-DD
  effectiveDeadline?: string;
  affectedEntities: string[];
  summary: string;
  keyChanges: string[];
  actionRequired: string[];
  officialSourceUrl?: string;
}

export const LATEST_UPDATES: LatestUpdate[] = [
  {
    slug: "cmmi-v4-ai-maturity-model-integration",
    title: "CMMI V4.0 & AI Maturity Model: 31 practice areas upgraded for AI operations",
    issuer: "ISACA / CMMI Institute",
    category: "cmmi",
    categoryLabel: "Process Maturity & CMMI",
    publishedDate: "2026-11-15",
    effectiveDeadline: "Appraisals under V4.0 active; V3.0 transition window in effect",
    affectedEntities: [
      "Software engineering organizations & global delivery centers",
      "Defense, aerospace & critical technology contractors",
      "IT services companies seeking maturity benchmark ratings",
    ],
    summary:
      "ISACA has introduced the CMMI V4.0 framework with comprehensive Artificial Intelligence Maturity (AIM) guidance embedded across all 31 practice areas. The model guides organizations on managing process risk, human oversight, and data provenance in AI-assisted delivery.",
    keyChanges: [
      "Explicit AI context integrated across Data, Development, Safety, and Security practice areas.",
      "New guidance for autonomous coding tools, model training validation, and algorithmic verification.",
      "Enhanced high-maturity Level 4 and Level 5 statistical control criteria for AI-augmented workflows.",
      "Updated Lead Appraiser credentials and audit trail evidence requirements for benchmark appraisals.",
    ],
    actionRequired: [
      "Benchmark existing organizational process assets (OPAs) against the new 31 practice area criteria.",
      "Establish governance policies for engineering teams utilizing AI code generation and test automation tools.",
      "Schedule pre-appraisal scoping to evaluate whether upcoming renewals should benchmark under V3.0 or V4.0.",
    ],
    officialSourceUrl: "https://www.isaca.org",
  },
  {
    slug: "iso-42001-ai-management-systems-accreditation",
    title: "ISO/IEC 42001 AI Management Systems: accredited certification audits begin globally",
    issuer: "ISO / IEC",
    category: "ai-governance",
    categoryLabel: "AI Governance",
    publishedDate: "2026-11-08",
    effectiveDeadline: "Active baseline for enterprise AI vendor procurement",
    affectedEntities: [
      "AI product developers & SaaS companies utilizing generative or predictive models",
      "Healthcare, fintech, and enterprise software vendors deploying automated decisioning",
      "Technology service providers bidding on international enterprise RFPs",
    ],
    summary:
      "National accreditation bodies have formally accredited the first major cohort of independent certification bodies to conduct ISO/IEC 42001 audits. Enterprise buyers are now incorporating ISO 42001 compliance as a mandatory vendor questionnaire requirement.",
    keyChanges: [
      "Formal requirements for documented AI Risk Assessments and stakeholder Impact Assessments.",
      "Continuous data provenance tracking, model lineage recording, and algorithmic bias evaluations.",
      "Architectural alignment with ISO 27001 (information security) and ISO 27701 (privacy management).",
      "Mandatory controls for AI system lifecycle management from training through decommission.",
    ],
    actionRequired: [
      "Conduct a gap assessment mapping existing ISO 27001 controls against ISO/IEC 42001 Annex A controls.",
      "Formalize an internal AI Ethics and Safety committee to oversee risk treatment plans.",
      "Document the training data inventory, model drift monitoring policies, and fallback human-in-the-loop triggers.",
    ],
    officialSourceUrl: "https://www.iso.org/standard/81230.html",
  },
  {
    slug: "dpdp-act-data-protection-board-rules",
    title: "DPDP Act Implementation: Data Protection Board guidelines and consent mandates",
    issuer: "Ministry of Electronics & Information Technology (MeitY)",
    category: "privacy",
    categoryLabel: "Privacy & Data Protection",
    publishedDate: "2026-10-28",
    effectiveDeadline: "Mandatory compliance for Significant Data Fiduciaries",
    affectedEntities: [
      "Enterprises and startups handling personal data of Indian residents",
      "E-commerce, ed-tech, fintech, and digital consumer internet platforms",
      "Global service providers processing Indian citizen data across borders",
    ],
    summary:
      "MeitY has released detailed operational guidelines defining the functioning of the Data Protection Board of India, procedures for registered Consent Managers, and standard digital mechanisms for citizen grievance redressal.",
    keyChanges: [
      "Strict 72-hour notification requirement to the Data Protection Board and affected Data Principals upon detecting personal data breaches.",
      "Mandatory appointment of India-based Data Protection Officers (DPOs) for Significant Data Fiduciaries (SDFs).",
      "Mandatory periodic independent Data Audits and Data Protection Impact Assessments (DPIA).",
      "Absolute prohibition of behavioral tracking and targeted advertising directed at children.",
    ],
    actionRequired: [
      "Audit all consent capture flows to verify notices are presented in plain language with independent revocation toggles.",
      "Establish automated breach discovery and notification protocols aligned to the 72-hour regulatory window.",
      "Execute an enterprise data mapping exercise identifying all data fiduciaries and cross-border transfer paths.",
    ],
    officialSourceUrl: "https://www.meity.gov.in",
  },
  {
    slug: "rbi-cyber-resilience-directions-bfsi-vendors",
    title: "RBI Directions on Cyber Resilience: third-party IT vendor audit mandates for BFSI",
    issuer: "Reserve Bank of India (RBI)",
    category: "cybersecurity",
    categoryLabel: "Information Security & Banking",
    publishedDate: "2026-10-14",
    effectiveDeadline: "Mandatory annual submission for Scheduled Commercial Banks and NBFC-Top Layer",
    affectedEntities: [
      "Banks, Non-Banking Financial Companies (NBFCs), and Payment Aggregators",
      "Third-party technology service providers, SaaS platforms, and cloud providers serving Indian BFSI clients",
    ],
    summary:
      "The Reserve Bank of India has updated its cyber resilience directions, placing strict accountability on financial institutions for security weaknesses in third-party vendor applications and cloud infrastructure.",
    keyChanges: [
      "Regulated entities must require independent CERT-In or accredited auditor security reports from all critical IT vendors.",
      "Mandatory Zero Trust Network Architecture (ZTNA) and hardware-token Multi-Factor Authentication (MFA) for administrative access.",
      "Mandatory multi-region high availability and documented Disaster Recovery RPO/RTO verification within 2 hours.",
      "Real-time SOC telemetry sharing obligations for security incidents involving customer transaction systems.",
    ],
    actionRequired: [
      "Vendor partners must prepare an audit-ready compliance dossier mapped directly against RBI IT directions.",
      "Implement continuous API monitoring, rate-limiting, and encryption in transit across all banking integration endpoints.",
      "Conduct an unannounced penetration test and tabletop incident response drill before the regulatory audit cycle.",
    ],
    officialSourceUrl: "https://www.rbi.org.in",
  },
  {
    slug: "iso-27001-2022-transition-final-cutoff",
    title: "ISO 27001:2022 Transition Countdown: older 2013 certificates cease validity",
    issuer: "International Accreditation Forum (IAF) & ISO",
    category: "iso",
    categoryLabel: "Information Security",
    publishedDate: "2026-09-22",
    effectiveDeadline: "Final international cutoff date for all accredited certificates",
    affectedEntities: [
      "All organizations worldwide holding ISO/IEC 27001:2013 accredited certificates",
      "B2B service providers whose customer contracts require active ISO 27001 accreditation",
    ],
    summary:
      "The International Accreditation Forum (IAF) has issued a final reminder that all ISO/IEC 27001:2013 certificates will expire at the close of the official 3-year transition window. Any organization that has not completed its transition audit will lose certified status.",
    keyChanges: [
      "Statement of Applicability (SoA) must transition to the 93 controls categorized into Organizational, People, Physical, and Technological domains.",
      "Audit verification of the 11 new mandatory controls: Threat Intelligence, Information Security in Cloud Services, ICT Readiness for Business Continuity, Physical Security Monitoring, Configuration Management, Information Deletion, Data Masking, Data Leakage Prevention, Monitoring Activities, Web Filtering, and Secure Coding.",
    ],
    actionRequired: [
      "Conduct an internal audit against the 11 new controls and produce an updated Statement of Applicability.",
      "Coordinate with your accredited certification body to schedule the transition audit before certificate expiry.",
      "Ensure threat intelligence and data leakage prevention (DLP) tools are actively gathering logs and producing evidence.",
    ],
    officialSourceUrl: "https://iaf.nu",
  },
  {
    slug: "sebi-cscrf-cyber-resilience-framework",
    title: "SEBI CSCRF Framework: capital market intermediaries transition to zero-trust standards",
    issuer: "Securities and Exchange Board of India (SEBI)",
    category: "cybersecurity",
    categoryLabel: "Cybersecurity & Capital Markets",
    publishedDate: "2026-09-05",
    effectiveDeadline: "Mandatory compliance for Qualified Intermediaries and Brokers",
    affectedEntities: [
      "Stock brokers, clearing corporations, depositories, mutual funds, and registrar agents (RTAs)",
      "Fintech investment platforms, algorithmic trading providers, and wealth-tech SaaS applications",
    ],
    summary:
      "SEBI's Cybersecurity and Cyber Resilience Framework (CSCRF) replaces prior fragmented guidelines with a single unified framework based on Anticipate, Withstand, Contain, Recover, and Evolve, mandating CERT-In empaneled auditor audits.",
    keyChanges: [
      "Mandatory semi-annual Vulnerability Assessment and Penetration Testing (VAPT) performed by independent CERT-In empaneled audit firms.",
      "Standardized Recovery Time Objective (RTO) of not more than 4 hours for market infrastructure and critical systems.",
      "Mandatory board-level reporting of all cybersecurity incidents within 6 hours of discovery.",
      "Mandatory supply-chain cyber risk profiling and strict API access governance for algorithmic trading endpoints.",
    ],
    actionRequired: [
      "Engage a CERT-In empaneled auditor to execute the mandatory half-yearly VAPT and gap assessment.",
      "Reconfigure disaster recovery replication to guarantee the 4-hour RTO threshold during simulated market trading hours.",
      "Establish automated incident reporting playbooks to satisfy SEBI's 6-hour disclosure mandate.",
    ],
    officialSourceUrl: "https://www.sebi.gov.in",
  },
];
