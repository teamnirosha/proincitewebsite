import type { EntryDepth } from "./types";

/** Privacy laws, privacy leadership and international cyber regulation. */
export const PRIVACY_INTERNATIONAL_DEPTH: Record<string, EntryDepth> = {
  "ccpa-cpra": {
    foundation:
      "The CCPA treats personal information as something consumers keep a stake in after they hand it over. Instead of requiring consent before collection, it relies on transparency at the point of collection plus rights the consumer can exercise afterwards, especially the right to stop a business selling or sharing their data. The CPRA amendments added a dedicated regulator, purpose-limitation and data-minimization duties, and extra protection for sensitive personal information. The design pushes accountability onto the business while keeping friction low for ordinary transactions.",
    structure: [
      { label: "Scope and definitions", detail: "Which for-profit businesses are covered, and what counts as personal information, sensitive personal information, selling and sharing." },
      { label: "Consumer rights", detail: "Rights to know, delete, correct, opt out of sale or sharing, limit use of sensitive data, and not be discriminated against for exercising them." },
      { label: "Business obligations", detail: "Notice at collection, privacy policy content, purpose limitation, retention disclosure and reasonable security." },
      { label: "Service providers, contractors and third parties", detail: "Required contract terms that restrict how recipients may use personal information they receive." },
      { label: "CPPA regulations", detail: "Detailed rules on requests, opt-out preference signals, risk assessments and cybersecurity audits; confirm which provisions are in force and when." },
      { label: "Enforcement", detail: "Administrative enforcement by the CPPA, civil enforcement by the Attorney General, and a limited private right of action for certain data breaches." },
    ],
    deliverables: [
      "Applicability memo testing the business against current statutory thresholds",
      "Data inventory distinguishing personal, sensitive and sold or shared information",
      "Notice at collection, updated privacy policy and opt-out links or signal handling",
      "Consumer request procedure with identity-verification rules and response log",
      "Service provider and contractor contract addendum",
      "Retention schedule tied to each disclosed purpose",
    ],
    approach: [
      { title: "Applicability", detail: "Confirm current thresholds and whether any activity counts as selling or sharing." },
      { title: "Data mapping", detail: "Trace California consumer data through systems, vendors, advertising and analytics tools." },
      { title: "Notices and opt-outs", detail: "Rewrite notices and implement opt-out links and preference-signal handling." },
      { title: "Request operations", detail: "Build intake, verification, fulfilment and record-keeping for consumer requests." },
      { title: "Contracts and review", detail: "Update vendor terms and schedule periodic reviews as CPPA regulations evolve." },
    ],
    outcomes: [
      "Documented readiness to honour California consumer rights within statutory timelines.",
      "Evidence of notices, opt-out handling and vendor terms if a regulator or customer asks.",
      "Compliance readiness only: the CCPA has no certification scheme.",
    ],
  },
  "ny-shield": {
    foundation:
      "The SHIELD Act rests on a simple idea: if a business holds New Yorkers' private information, it owes them both protection and prompt warning when protection fails. Rather than listing mandatory technologies, it requires a reasonable security program built from administrative, technical and physical safeguards, scaled to the business's size and the sensitivity of the data. Reach follows the data subject, not the business's address, so out-of-state and overseas firms are covered. Firms already complying with certain federal or state security rules are treated as compliant with the safeguards duty.",
    structure: [
      { label: "Breach notification (GBL §899-aa)", detail: "Defines private information and breach, and sets who must be notified and how; confirm current timing rules, which have been amended." },
      { label: "Data security duty (GBL §899-bb)", detail: "Requires reasonable safeguards to protect the security, confidentiality and integrity of private information." },
      { label: "Administrative safeguards", detail: "A designated security coordinator, risk identification, employee training and selection of capable service providers bound by contract." },
      { label: "Technical safeguards", detail: "Assessing network and software risks, detecting and responding to attacks, and regularly testing key controls." },
      { label: "Physical safeguards", detail: "Protecting storage media against unauthorized access and disposing of private information securely." },
      { label: "Deemed compliance and enforcement", detail: "Entities compliant with regimes such as GLBA, HIPAA or NYDFS Part 500 are deemed compliant; the Attorney General enforces." },
    ],
    deliverables: [
      "Inventory of systems holding New York residents' private information",
      "Written information security program mapped to the three safeguard categories",
      "Named security coordinator and documented risk assessment",
      "Vendor security clauses and due-diligence records",
      "Breach response plan with notification templates and decision log",
    ],
    approach: [
      { title: "Data discovery", detail: "Locate private information of New York residents, including credentials and biometrics." },
      { title: "Safeguard gap review", detail: "Compare current controls with the administrative, technical and physical expectations." },
      { title: "Program build", detail: "Assign the coordinator, document the program and close high-risk gaps first." },
      { title: "Breach readiness", detail: "Rehearse assessment and notification against the current statutory requirements." },
    ],
    outcomes: [
      "A documented, size-appropriate security program defensible under the reasonableness standard.",
      "Breach notification procedures ready for New York's requirements.",
      "Statutory compliance readiness; the Act has no certification.",
    ],
    moreFocus: [
      "Checking whether GLBA, HIPAA or NYDFS compliance already satisfies the safeguards duty.",
      "Secure disposal of private information on paper and electronic media.",
    ],
  },
  "philippines-dpa": {
    foundation:
      "The Philippine Data Privacy Act treats privacy as a fundamental right while recognizing the free flow of information that the country's outsourcing economy depends on. Processing is lawful only when it rests on recognized criteria and respects three general principles: transparency, legitimate purpose and proportionality. Accountability stays with the personal information controller even when processing is outsourced or sent abroad. The National Privacy Commission turns these principles into practice through implementing rules, circulars and advisories.",
    structure: [
      { label: "General data privacy principles", detail: "Transparency, legitimate purpose and proportionality govern every processing activity." },
      { label: "Lawful criteria for processing", detail: "Separate criteria for ordinary personal information and for sensitive personal and privileged information." },
      { label: "Data subject rights", detail: "Rights to be informed, access, object, rectify, erase or block, data portability and damages." },
      { label: "Security of personal information", detail: "Organizational, physical and technical measures, plus breach-notification duties to the Commission and affected individuals." },
      { label: "Accountability and outsourcing", detail: "Controllers remain responsible for data shared with processors, including across borders." },
      { label: "NPC compliance framework", detail: "Commission issuances on DPO designation, registration, privacy impact assessment and breach management; confirm current circulars." },
    ],
    deliverables: [
      "DPO appointment record and NPC registration filing where required",
      "Privacy impact assessments for key processing systems",
      "Privacy management program and privacy manual",
      "Data sharing and outsourcing agreements",
      "Security incident and breach management procedure with notification templates",
    ],
    approach: [
      { title: "Inventory and registration", detail: "Map processing systems and confirm registration duties under current NPC rules." },
      { title: "Impact assessment", detail: "Run privacy impact assessments and rank risks by processing system." },
      { title: "Program and measures", detail: "Adopt the privacy manual and implement organizational, physical and technical measures." },
      { title: "Breach and rights handling", detail: "Set up breach reporting and data subject request procedures." },
      { title: "Ongoing compliance", detail: "Train staff and maintain records for Commission compliance checks." },
    ],
    outcomes: [
      "Evidence aligned to the Commission's expectations on DPO, assessment, program, measures and breach reporting.",
      "Defensible outsourcing and data-sharing arrangements for Philippine operations.",
      "Legal compliance readiness, not a certification.",
    ],
  },
  "middle-east-pdpl": {
    foundation:
      "Gulf data-protection laws share a common logic borrowed from international practice: personal data may be processed only on a recognized legal basis, individuals keep enforceable rights, and data leaving the country must stay protected. Each state also weighs national interests such as security, sovereignty and economic diversification, which shapes exemptions and transfer rules. That is why the laws look similar at a glance yet differ in detail. A sound program treats them as a family with local variations, not a single regime.",
    structure: [
      { label: "UAE federal PDPL", detail: "Federal Decree-Law No. 45 of 2021 with implementing regulations; confirm the status of executive regulations and the supervising data office." },
      { label: "Saudi Arabia PDPL", detail: "Overseen by SDAIA, supported by implementing regulations and separate rules on transfers outside the Kingdom." },
      { label: "Qatar data protection law", detail: "Law No. 13 of 2016 with guidance issued by the competent national authority." },
      { label: "Financial free zones", detail: "DIFC and ADGM run their own data-protection laws, regulators and registration rules." },
      { label: "Common building blocks", detail: "Lawful basis, transparency, data-subject rights, security, breach notification and cross-border transfer controls." },
    ],
    deliverables: [
      "Jurisdiction matrix mapping each processing activity to the law or free-zone regime that governs it",
      "Records of processing structured for each applicable regime",
      "Cross-border transfer assessments and safeguard documentation",
      "Data-subject request and breach-notification procedures by jurisdiction",
      "Privacy notices adapted for each country",
    ],
    approach: [
      { title: "Applicability mapping", detail: "Identify entities, free-zone presence, customers and staff in each country." },
      { title: "Baseline controls", detail: "Implement shared building blocks once across the group." },
      { title: "Local variations", detail: "Layer country-specific transfer, registration and notification rules on top." },
      { title: "Transfer safeguards", detail: "Assess and document each cross-border flow under the relevant regime." },
      { title: "Monitor issuances", detail: "Track new regulations and guidance from each authority." },
    ],
    outcomes: [
      "A single, defensible privacy program that accounts for each Gulf regime's differences.",
      "Documented transfer decisions for data moving between the Gulf, India, the US or the EU.",
      "Compliance readiness against national laws; none of them offers certification.",
    ],
  },
  vdpo: {
    foundation:
      "Privacy law places accountability on the organization, but accountability needs a person who understands both the law and the business. A virtual DPO supplies that expertise part-time while internal owners keep day-to-day responsibility for their processes. The model only works when the role has real access to leadership and enough independence to give unwelcome advice. Where a statute sets conditions on the DPO, such as independence, location or reporting line, those conditions decide whether a virtual arrangement is acceptable.",
    structure: [
      { label: "Mandate and independence", detail: "A written charter setting decision rights, reporting line and conflict-of-interest safeguards." },
      { label: "Accountability records", detail: "Records of processing, data maps, retention schedules and lawful-basis decisions." },
      { label: "Risk assessment", detail: "Data protection impact assessments for high-risk processing and new initiatives." },
      { label: "Rights and incidents", detail: "Oversight of data subject requests and personal data breach response." },
      { label: "Awareness and liaison", detail: "Training, internal advice, and contact point for regulators and data subjects." },
    ],
    deliverables: [
      "DPO charter and engagement terms defining scope and independence",
      "Records of processing and data inventory",
      "DPIA register and completed assessments",
      "Rights-request and breach logs with response evidence",
      "Periodic privacy report to leadership",
    ],
    approach: [
      { title: "Mandate", detail: "Agree charter, reporting line and statutory conditions that apply to the role." },
      { title: "Baseline", detail: "Assess the current privacy program against applicable laws." },
      { title: "Roadmap", detail: "Prioritize gaps and assign internal owners." },
      { title: "Operate", detail: "Run DPIAs, requests, incidents and training on an agreed cadence." },
      { title: "Report", detail: "Provide regular status and risk reporting to leadership." },
    ],
    outcomes: [
      "A named, accountable privacy lead with documented scope and independence.",
      "Maintained accountability records ready for regulator or customer review.",
      "A service arrangement; it confers no certification or legal approval.",
    ],
  },
  "sama-cybersecurity": {
    foundation:
      "The SAMA framework treats cybersecurity as a matter of institutional maturity rather than a checklist. Financial institutions hold systemic trust, so the regulator wants evidence that controls are defined, approved, implemented and measured, not merely present. Each control is assessed on a maturity scale so that progress can be tracked and compared across the sector. Accountability starts with the board, because cyber risk is treated as a business risk.",
    structure: [
      { label: "Leadership and governance", detail: "Cybersecurity governance, strategy, policy, roles and responsibilities, and board oversight." },
      { label: "Risk management and compliance", detail: "Cyber risk management, regulatory compliance, and internal and external audit." },
      { label: "Operations and technology", detail: "Asset management, architecture, identity and access, application and infrastructure security, monitoring and incident management." },
      { label: "Third-party cybersecurity", detail: "Contract and vendor management, outsourcing and cloud computing controls." },
      { label: "Maturity model", detail: "Levels from non-existent to adaptive; confirm the minimum level SAMA currently expects of your institution." },
    ],
    deliverables: [
      "Maturity self-assessment against each domain and subdomain",
      "Cybersecurity strategy, policy set and board reporting pack",
      "Gap remediation roadmap with owners and target maturity",
      "Third-party and cloud security assessment records",
      "Mapping to overlapping National Cybersecurity Authority controls",
    ],
    approach: [
      { title: "Scope", detail: "Confirm regulated entities, subsidiaries and providers in scope." },
      { title: "Self-assessment", detail: "Rate current maturity for each subdomain with supporting evidence." },
      { title: "Roadmap", detail: "Plan remediation to reach the target maturity level." },
      { title: "Implement and evidence", detail: "Formalize, operate and measure controls to show sustained maturity." },
      { title: "Review", detail: "Repeat assessments and report progress to the board and regulator." },
    ],
    outcomes: [
      "An evidence-backed maturity position for SAMA review.",
      "Board-level visibility of cyber risk and remediation progress.",
      "Regulatory compliance readiness; the framework has no certification.",
    ],
  },
  "uae-information-assurance": {
    foundation:
      "The UAE Information Assurance Standards start from a national-security view: government and critical-infrastructure services must keep running and their information must stay trustworthy. Controls are split into management controls, which set governance and direction, and technical controls, which protect systems directly. Controls carry priorities so that entities address the most important protections first. Applicability is driven by risk assessment rather than applying every control everywhere.",
    structure: [
      { label: "Management control families", detail: "Strategy and planning, risk management, awareness and training, human resources, compliance, and performance evaluation." },
      { label: "Technical control families", detail: "Asset management, physical security, operations, communications, access control, acquisition and development, incident management, continuity and third parties." },
      { label: "Control priorities", detail: "Priority levels guide sequencing; confirm the scheme used in the current version." },
      { label: "Risk-based applicability", detail: "A risk assessment determines which controls apply and how deeply." },
      { label: "Governing authority", detail: "Originally issued by NESA; confirm the current responsible body and edition before scoping." },
    ],
    deliverables: [
      "Applicability confirmation naming the current version and authority",
      "Information security risk assessment and control applicability record",
      "Control mapping between the UAE IA Standards and ISO/IEC 27001 Annex A",
      "Policy and procedure set covering management controls",
      "Compliance evidence pack for authority or customer assessment",
    ],
    approach: [
      { title: "Confirm requirements", detail: "Verify the governing version, authority and sector circulars." },
      { title: "Risk assessment", detail: "Assess information assets and determine applicable controls." },
      { title: "Map and reuse", detail: "Map to existing ISO/IEC 27001 controls to avoid duplicate work." },
      { title: "Implement by priority", detail: "Close gaps starting with the highest-priority controls." },
      { title: "Assess", detail: "Compile evidence and run an internal compliance review." },
    ],
    outcomes: [
      "Documented compliance with the controls that apply to the entity.",
      "An integrated control set that serves both UAE IA and ISO/IEC 27001 needs.",
      "Regulatory compliance readiness, not a certificate.",
    ],
  },
  nis2: {
    foundation:
      "NIS2 starts from the view that society's critical services are only as resilient as the weakest essential provider and its suppliers. It shifts from naming individual operators to covering whole sectors by size, so obligations are predictable. Management bodies carry personal accountability, because cybersecurity decisions are ultimately investment and risk decisions. Its all-hazards approach covers physical as well as cyber threats, and staged incident reporting gives authorities early situational awareness.",
    structure: [
      { label: "Scope and classification", detail: "Sectors listed in the annexes, size-cap rules and the split between essential and important entities." },
      { label: "Governance (Article 20)", detail: "Management bodies approve and oversee risk-management measures, can be held liable, and must undergo training." },
      { label: "Risk-management measures (Article 21)", detail: "All-hazards measures including incident handling, business continuity, supply-chain security, secure development, cryptography, access control and multi-factor authentication." },
      { label: "Reporting obligations (Article 23)", detail: "Early warning, incident notification and final report for significant incidents." },
      { label: "Supervision and enforcement", detail: "Proactive supervision for essential entities and reactive supervision for important ones; confirm national penalty provisions." },
      { label: "National transposition", detail: "Each member state's law sets registration, competent authorities and detailed rules." },
    ],
    deliverables: [
      "Entity classification memo covering each member state of operation",
      "Gap assessment against Article 21 measures and national rules",
      "Cybersecurity risk-management policy approved by the management body",
      "Incident classification and reporting playbook",
      "Supplier security requirements and assessment records",
      "Management-body training records",
    ],
    approach: [
      { title: "Classify", detail: "Determine sector, size and essential or important status in each country." },
      { title: "Assess", detail: "Compare current controls against Article 21 and national requirements." },
      { title: "Govern", detail: "Secure management-body approval, oversight and training." },
      { title: "Implement", detail: "Close gaps, prioritizing incident handling, continuity and supply chain." },
      { title: "Report and register", detail: "Complete registration and rehearse reporting timelines." },
    ],
    outcomes: [
      "Evidence that management bodies oversee cybersecurity measures as NIS2 expects.",
      "Incident reporting readiness for national authorities or CSIRTs.",
      "Legal compliance readiness; NIS2 does not create a certificate.",
    ],
  },
  dora: {
    foundation:
      "DORA rests on the view that a financial entity's resilience depends on technology it often does not fully control. Rather than relying only on capital to absorb losses, it requires firms to withstand, respond to and recover from ICT disruption. A single EU regulation replaces fragmented national rules, so the same expectations apply across member states. Because many firms rely on the same technology suppliers, it also brings critical providers under direct supervisory oversight.",
    structure: [
      { label: "ICT risk management", detail: "A governed framework covering identification, protection, detection, response, recovery and learning, overseen by the management body." },
      { label: "ICT-related incident reporting", detail: "Classification of incidents and staged reporting of major incidents to the competent authority." },
      { label: "Digital operational resilience testing", detail: "A risk-based testing program, with threat-led penetration testing for designated entities." },
      { label: "ICT third-party risk", detail: "Register of information, pre-contract assessment, mandatory contract terms and exit strategies." },
      { label: "Information sharing", detail: "Voluntary arrangements to exchange cyber threat intelligence among financial entities." },
      { label: "Oversight of critical providers", detail: "Designated critical ICT third-party providers are overseen by the European Supervisory Authorities." },
    ],
    deliverables: [
      "ICT risk-management framework documentation approved by the management body",
      "Register of information on ICT third-party arrangements",
      "Major incident classification and reporting procedure",
      "Resilience testing program and test reports",
      "Contract remediation plan for ICT service agreements",
      "Exit strategies for critical or important functions",
    ],
    approach: [
      { title: "Scope", detail: "Confirm entity type, proportionality and applicable technical standards." },
      { title: "Gap assessment", detail: "Assess each pillar against DORA and its regulatory technical standards." },
      { title: "Third-party remediation", detail: "Build the register and update contracts with required terms." },
      { title: "Operate and test", detail: "Run incident reporting and resilience testing cycles." },
      { title: "Supervisory readiness", detail: "Maintain evidence for competent authority review." },
    ],
    outcomes: [
      "Evidence of ICT risk governance aligned to DORA's pillars.",
      "A complete register and contract set ready for supervisory requests.",
      "Regulatory compliance readiness; DORA has no certification.",
      "For ICT providers, clearer answers to financial-sector clients' DORA due diligence.",
    ],
  },
};
