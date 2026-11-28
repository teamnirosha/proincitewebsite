/**
 * Subject-specific briefs for catalogue entries that do not yet carry the full
 * detail in entry-details.ts. Each brief replaces generic domain text with
 * context, applicability and scope written for that subject alone.
 *
 * Rules: original wording; stable, publicly documented facts only; anything
 * that changes by edition, version or circular tells the reader to confirm the
 * current position. Briefs do not move an entry from "starter" to "reviewed".
 */
export interface EntryBrief {
  context: string;
  whoItsFor: string;
  keyFocus: string[];
}

export const ENTRY_BRIEFS: Record<string, EntryBrief> = {
  // ── Information security ───────────────────────────────────────────────
  "iso-iec-27032": {
    context:
      "ISO/IEC 27032 gives guidance on Internet security: the risks that arise when organizations, users and service providers interact over connected networks, and how those stakeholders can coordinate controls and share information. It is usually read alongside ISO/IEC 27001 and 27002 to inform threat-aware control design, and it contains no requirements to certify against.",
    whoItsFor:
      "Security leaders and architects maturing an Internet-facing security program, especially where several partners share responsibility for a service.",
    keyFocus: [
      "Identifying Internet-related threats and the stakeholders who share responsibility for them.",
      "Coordinating controls and information-sharing arrangements across organizational boundaries.",
      "Using the guidance to inform risk treatment inside an existing ISMS rather than as a separate audit target.",
    ],
  },
  cobit: {
    context:
      "COBIT separates the governance of enterprise information and technology (evaluating, directing and monitoring) from its management, and organizes both into a set of governance and management objectives. Design factors tailor the governance system to the enterprise, and capability levels can be used to assess processes. Adoption is voluntary; ISACA's COBIT certificates are held by individuals, not organizations.",
    whoItsFor:
      "Boards, CIOs, risk officers and IT audit teams that need a common structure for technology governance, prioritization and performance oversight.",
    keyFocus: [
      "Translating enterprise goals into prioritized governance and management objectives.",
      "Tailoring the governance system with COBIT's design factors.",
      "Assessing process capability and setting measurable performance targets.",
      "Linking IT risk, assurance and audit planning to the same objective set.",
    ],
  },
  hitrust: {
    context:
      "The HITRUST CSF harmonizes requirements from many authoritative sources, including HIPAA, NIST and ISO references, into one control framework. An organization completes an assessment in HITRUST's platform at a chosen depth (e1, i1 or r2), an authorized External Assessor tests it, and HITRUST performs quality review before issuing any certification. Assessment types and CSF versions change, so confirm current requirements with HITRUST.",
    whoItsFor:
      "Healthcare technology vendors, payers, providers and service organizations whose customers ask for HITRUST as evidence of a mature security program.",
    keyFocus: [
      "Choosing the assessment type and scope that match the customer or contract requirement.",
      "Mapping existing controls to HITRUST CSF requirements and maturity expectations.",
      "Preparing policy, procedure and implementation evidence for External Assessor testing.",
      "Planning corrective action plans and interim or renewal cycles.",
    ],
  },
  cmmc: {
    context:
      "CMMC verifies that defense contractors protect Federal Contract Information (FCI) and Controlled Unclassified Information (CUI). Level 1 relies on annual self-assessment of basic safeguarding requirements; Level 2 aligns with NIST SP 800-171 and, depending on the contract, needs either self-assessment or assessment by an authorized C3PAO; Level 3 adds selected NIST SP 800-172 requirements assessed by the government. Requirements reach contractors through DoD contract clauses on a phased schedule.",
    whoItsFor:
      "Prime contractors and subcontractors in the US defense supply chain, including suppliers outside the US that handle FCI or CUI.",
    keyFocus: [
      "Determining the required level from contract clauses and the information you handle.",
      "Scoping assets that process, store or transmit FCI or CUI, including external service providers.",
      "Implementing and documenting NIST SP 800-171 requirements in a System Security Plan.",
      "Preparing plans of action and evidence ahead of self-assessment or C3PAO assessment.",
    ],
  },
  "csa-star": {
    context:
      "CSA STAR builds on the Cloud Controls Matrix (CCM) and its companion questionnaire, the CAIQ. Level 1 is a self-assessment published to the STAR Registry; Level 2 adds third-party assurance, either STAR Certification (delivered alongside an ISO/IEC 27001 audit) or STAR Attestation (delivered alongside a SOC 2 engagement). Customers can consult the public registry instead of sending their own questionnaire.",
    whoItsFor:
      "SaaS, PaaS and IaaS providers that want to answer customer security questionnaires once, publicly and consistently.",
    keyFocus: [
      "Completing the CAIQ against the current Cloud Controls Matrix.",
      "Deciding whether Level 2 assurance should ride on an ISO/IEC 27001 or a SOC 2 engagement.",
      "Keeping registry entries current as services and controls change.",
    ],
  },
  "tx-ramp": {
    context:
      "TX-RAMP gives Texas state agencies a common basis for accepting cloud products. A provider's security controls are reviewed and the product receives a certification level that reflects the sensitivity of the data it will handle; existing FedRAMP authorizations can support the review. Level definitions and documentation requirements are set by the Texas Department of Information Resources and should be confirmed with DIR before planning.",
    whoItsFor:
      "Cloud and SaaS vendors selling to Texas state agencies, public universities or other entities required to use TX-RAMP certified services.",
    keyFocus: [
      "Establishing which TX-RAMP level the agency's use case requires.",
      "Assembling control documentation and evidence for DIR review.",
      "Reusing existing FedRAMP, SOC 2 or ISO/IEC 27001 evidence where it is accepted.",
      "Meeting continuous-monitoring obligations after a status decision.",
    ],
  },
  vapt: {
    context:
      "A vulnerability assessment enumerates known weaknesses across hosts, applications and cloud configurations; a penetration test goes further and attempts to exploit them, showing real attack paths and business impact. Useful testing is scoped to a threat model, agreed in writing through rules of engagement, reported with reproducible evidence and risk-ranked fixes, and then retested. Where a regulator requires an empanelled tester, such as CERT-In empanelment in India, confirm the tester's status first.",
    whoItsFor:
      "Organizations preparing for certification, customer due diligence or regulatory audit, and engineering teams shipping Internet-facing systems.",
    keyFocus: [
      "Scoping targets, test perspective (black, grey or white box) and rules of engagement.",
      "Testing web and mobile applications, APIs, networks and cloud configurations.",
      "Reporting findings with evidence, business impact and prioritized remediation.",
      "Retesting to confirm fixes before an external audit or release.",
    ],
  },
  "independent-security-audits": {
    context:
      "An internal or second-party audit gathers objective evidence to decide whether controls meet defined criteria: a standard, a contract, a policy or a regulator's checklist. Its value depends on three things fixed before fieldwork begins: the audit objective, the criteria, and the auditor's independence from the work being examined. These audits inform management and procurement decisions; they do not confer certification.",
    whoItsFor:
      "Management teams, audit committees and procurement functions that need an objective view of their own controls or of a supplier's.",
    keyFocus: [
      "Agreeing objective, criteria and scope with the audit sponsor.",
      "Risk-based sampling and evidence collection following ISO 19011 principles.",
      "Graded findings that separate nonconformities from observations.",
      "Tracking corrective action through to verified closure.",
    ],
  },
  vciso: {
    context:
      "A virtual CISO provides part-time security leadership: owning the security strategy and risk register, setting policy, steering the control roadmap and reporting to leadership and the board. The model suits organizations whose security exposure is real but not yet large enough for a full-time executive, and it works best when decision rights and internal owners are named at the start.",
    whoItsFor:
      "Growing companies, SaaS providers and regulated entities facing customer, investor or regulator security scrutiny without in-house security leadership.",
    keyFocus: [
      "Security strategy, risk appetite and a prioritized control roadmap.",
      "Policy ownership and governance of certification or attestation programs.",
      "Board and customer-facing security reporting.",
      "Incident readiness and oversight of security vendors.",
    ],
  },

  // ── Privacy ────────────────────────────────────────────────────────────
  "ccpa-cpra": {
    context:
      "The California Consumer Privacy Act, as amended by the California Privacy Rights Act, gives California residents rights to know, delete and correct personal information, to opt out of its sale or sharing, and to limit use of sensitive personal information. It applies to for-profit businesses that meet revenue or data-volume thresholds and is enforced by the California Privacy Protection Agency and the Attorney General. Thresholds and regulations are updated periodically, so confirm current figures.",
    whoItsFor:
      "Businesses, including those based in India or elsewhere, that collect personal information of California residents and meet the statute's thresholds.",
    keyFocus: [
      "Testing applicability against current revenue and data-volume thresholds.",
      "Notice at collection, privacy policy content and opt-out mechanisms, including opt-out preference signals.",
      "Consumer request intake, identity verification and response workflows.",
      "Contract terms for service providers and contractors.",
    ],
  },
  "ny-shield": {
    context:
      "The New York SHIELD Act expanded the state's breach-notification law and added a duty to maintain reasonable administrative, technical and physical safeguards for New York residents' private information. It applies according to whose data is held, not where the business is located, and smaller businesses may scale safeguards to their size and complexity.",
    whoItsFor: "Any person or business that owns or licenses computerized private information of New York residents.",
    keyFocus: [
      "Identifying private information as the statute defines it, including account credentials and biometric data.",
      "Assigning responsibility for, and implementing, reasonable safeguards.",
      "Breach assessment and notification to affected individuals and state authorities.",
    ],
  },
  "philippines-dpa": {
    context:
      "The Data Privacy Act of 2012 (Republic Act No. 10173) and its implementing rules govern the processing of personal information in the Philippines and are enforced by the National Privacy Commission. Controllers and processors must observe transparency, legitimate purpose and proportionality, designate a data protection officer, and meet the Commission's registration and breach-notification requirements.",
    whoItsFor:
      "Organizations running delivery centres, BPO or shared-service operations in the Philippines, or processing personal data of people there.",
    keyFocus: [
      "DPO designation and registration with the National Privacy Commission.",
      "Privacy impact assessments and records of processing.",
      "Security measures and breach-notification procedures.",
      "Outsourcing and cross-border processing agreements.",
    ],
  },
  "middle-east-pdpl": {
    context:
      "The UAE (Federal Decree-Law No. 45 of 2021), Saudi Arabia (the Personal Data Protection Law, overseen by SDAIA) and Qatar (Law No. 13 of 2016) each have their own data-protection law, implementing rules and regulator. They share familiar concepts such as lawful basis, data-subject rights, breach notification and transfer restrictions, but differ in scope, exemptions and timelines. Financial free zones such as DIFC and ADGM run separate regimes.",
    whoItsFor:
      "Organizations with operations, customers or employees in the UAE, Saudi Arabia or Qatar, including Indian and US firms serving Gulf clients.",
    keyFocus: [
      "Determining which national law, free-zone regime or sector rule applies to each processing activity.",
      "Cross-border transfer assessments and safeguards.",
      "Data-subject request and breach-notification procedures for each jurisdiction.",
      "Records of processing and, where required, regulator registration.",
    ],
  },
  vdpo: {
    context:
      "A virtual data protection officer provides part-time privacy leadership: maintaining records of processing, running impact assessments, advising on lawful basis and rights requests, and acting as the internal contact for privacy questions. Where a law requires a DPO with particular independence, location or expertise (the DPDP Act, for example, expects a significant data fiduciary's DPO to be based in India), the appointment must meet those conditions.",
    whoItsFor:
      "Organizations subject to GDPR, the DPDP Act or similar laws that need accountable privacy ownership without a full-time hire.",
    keyFocus: [
      "Records of processing, data maps and retention schedules.",
      "Data protection and privacy impact assessments.",
      "Coordinating rights requests and breach response.",
      "Privacy training and regulator-facing readiness.",
    ],
  },

  // ── International regulatory (cyber) ───────────────────────────────────
  "sama-cybersecurity": {
    context:
      "The Saudi Central Bank's Cyber Security Framework is organized into four domains: leadership and governance, risk management and compliance, operations and technology, and third-party cybersecurity. Each is assessed against maturity levels. Regulated institutions are expected to self-assess and show progress, SAMA may review compliance, and controls issued by the National Cybersecurity Authority can apply in parallel.",
    whoItsFor:
      "Banks, insurers, finance companies and other SAMA-regulated institutions, and the technology providers within their scope.",
    keyFocus: [
      "Maturity self-assessment against the framework's domains and subdomains.",
      "Governance roles, policies and board-level reporting.",
      "Third-party and cloud security requirements.",
      "Alignment with overlapping National Cybersecurity Authority controls.",
    ],
  },
  "uae-information-assurance": {
    context:
      "The UAE Information Assurance Standards were first issued by the National Electronic Security Authority (NESA) to raise the protection of information assets in government and critical-infrastructure entities. They combine management controls with technical controls applied by risk and priority. Responsibility has since moved between national bodies, so confirm the current version and authority before scoping work.",
    whoItsFor:
      "UAE government entities, critical-infrastructure operators and suppliers designated or contractually required to follow the standard.",
    keyFocus: [
      "Confirming applicability, the current version and the responsible authority.",
      "Risk assessment and prioritization of management and technical controls.",
      "Mapping to existing ISO/IEC 27001 controls to avoid duplicate effort.",
      "Compliance evidence for authority or customer assessment.",
    ],
  },
  nis2: {
    context:
      "NIS2 (Directive (EU) 2022/2555) replaced the original NIS Directive and widened its reach to more sectors and to medium and large entities classed as essential or important. It requires cybersecurity risk-management measures, accountability of management bodies and staged incident reporting, starting with an early warning within 24 hours of becoming aware of a significant incident. Each member state transposes it into national law, so obligations are read through the relevant national act.",
    whoItsFor:
      "Organizations operating in, or supplying, the EU in sectors such as energy, transport, banking, health, digital infrastructure, ICT service management and manufacturing.",
    keyFocus: [
      "Determining entity classification and which member-state laws apply.",
      "Risk-management measures, including supply-chain security.",
      "Incident classification and the 24-hour, 72-hour and final reporting stages.",
      "Management-body oversight and training obligations.",
    ],
  },
  dora: {
    context:
      "DORA (Regulation (EU) 2022/2554), applicable since 17 January 2025, sets uniform requirements for EU financial entities across five areas: ICT risk management, ICT-related incident reporting, digital operational resilience testing, ICT third-party risk, and information sharing. Critical ICT third-party providers designated by the European Supervisory Authorities come under direct EU oversight.",
    whoItsFor:
      "EU banks, insurers, investment firms, payment institutions and other financial entities, and the technology providers, including Indian and US firms, that serve them.",
    keyFocus: [
      "ICT risk-management framework and governance.",
      "Major ICT incident classification and reporting.",
      "Resilience testing, including threat-led penetration testing for designated entities.",
      "Register of ICT third-party arrangements and mandatory contract terms.",
    ],
  },

  // ── AI governance & process maturity ───────────────────────────────────
  "cmmi-aim": {
    context:
      "CMMI AIM applies the CMMI approach (practice areas, capability and maturity levels, benchmark appraisals) to how organizations build, deploy and govern AI. Because the model is new, practice content, appraisal requirements and transition guidance should be confirmed directly with ISACA before an appraisal is planned.",
    whoItsFor:
      "Organizations that already use CMMI, or that want a maturity-based view of their AI engineering and governance practices.",
    keyFocus: [
      "Gap analysis of AI development and governance practices against the model.",
      "Integrating AI practices into existing CMMI process assets.",
      "Preparing evidence for an appraisal led by an ISACA-certified lead appraiser.",
      "Keeping organizational appraisal planning separate from individual credential paths.",
    ],
  },
  "cmmi-credentials": {
    context:
      "CMMI credentials certify people, not organizations. A Certified CMMI Lead Appraiser may lead appraisals that produce organizational ratings; other credentials cover practitioners, instructors and appraisal team members. Each has its own eligibility, training, examination and maintenance rules set by ISACA, and lead appraisers conduct appraisals through ISACA partner organizations.",
    whoItsFor:
      "Process-improvement practitioners, quality leads and consultants who want to take part in, teach or lead CMMI appraisals.",
    keyFocus: [
      "Understanding what each credential permits: team member, instructor or lead appraiser.",
      "Meeting training, experience and examination prerequisites.",
      "Planning appraisal-team participation and credential maintenance.",
    ],
  },
  tmmi: {
    context:
      "TMMi describes five maturity levels for test processes, from initial and managed testing through to optimization, and is designed to complement CMMI. Formal assessments follow the TMMi Foundation's assessment method and are led by accredited assessors; the result identifies the level achieved and the gaps to the next.",
    whoItsFor:
      "Software product companies, testing service providers and IT departments that want a structured, evidence-based way to improve testing.",
    keyFocus: [
      "Assessing test policy, strategy, planning and monitoring against TMMi process areas.",
      "Building test design, environment and defect-management practices.",
      "Introducing test measurement and product-quality evaluation at higher levels.",
      "Preparing for a formal assessment by an accredited TMMi assessor.",
    ],
  },

  // ── Quality & service ──────────────────────────────────────────────────
  "iso-55001": {
    context:
      "ISO 55001 sets requirements for an asset management system: how an organization decides what value its assets must deliver, makes lifecycle decisions, and balances cost, risk and performance. It follows the harmonized management-system structure and is supported by ISO 55000 (overview and vocabulary) and ISO 55002 (guidance on application).",
    whoItsFor:
      "Utilities, transport, infrastructure, facilities and manufacturing organizations whose physical assets drive service quality and cost.",
    keyFocus: [
      "Asset management policy, objectives and a strategic asset management plan.",
      "Lifecycle decision-making that balances cost, risk and performance.",
      "Asset information requirements and data quality.",
      "Performance evaluation and improvement of the asset portfolio.",
    ],
  },
  "iso-30401": {
    context:
      "ISO 30401 sets requirements for a knowledge management system: how knowledge is identified, developed, shared, applied and retained, and the culture and enablers that make that happen. Because it follows the harmonized management-system structure, it can be integrated with an existing quality or service management system.",
    whoItsFor:
      "Professional-services, engineering and other knowledge-intensive organizations exposed to expertise loss, rework or inconsistent delivery.",
    keyFocus: [
      "Defining the knowledge domains critical to the organization's objectives.",
      "Processes to develop, convey and retain knowledge.",
      "Roles, culture and enablers that support knowledge sharing.",
      "Measuring whether the system improves outcomes.",
    ],
  },
  "iso-56001": {
    context:
      "ISO 56001 specifies requirements for an innovation management system: an innovation policy and strategy, a governed portfolio of initiatives, and repeatable processes for identifying opportunities, validating concepts and deploying solutions. It belongs to the ISO 56000 family, which supplies vocabulary and guidance for innovation management.",
    whoItsFor:
      "Organizations that want to run innovation as a governed, measurable capability rather than a series of one-off projects.",
    keyFocus: [
      "Innovation intent, strategy and portfolio governance.",
      "Processes for opportunity identification, concept validation and deployment.",
      "Supporting resources, competence and collaboration.",
      "Evaluating innovation performance and outcomes.",
    ],
  },
  "process-improvement": {
    context:
      "Process improvement defines how work should flow, measures how it actually flows, and closes the gap with techniques such as process mapping, root-cause analysis and Lean or Six Sigma methods. It is often the missing step after certification: a management system that passes audit but slows delivery usually needs its processes redesigned, not more documentation.",
    whoItsFor:
      "Operations, delivery and quality leaders whose documented processes and day-to-day practice have drifted apart.",
    keyFocus: [
      "Current-state process mapping and bottleneck analysis.",
      "Defining process owners, measures and control points.",
      "Root-cause analysis and piloted improvements.",
      "Embedding changes into management-system documentation and internal audits.",
    ],
  },
  "helpdesk-advisory": {
    context:
      "Service desk advisory designs how incidents, service requests and escalations are logged, prioritized, routed and resolved, and how the desk measures success. Good designs balance efficiency measures such as first-contact resolution with user-experience measures, and connect the desk to problem, change and knowledge management practices of the kind described in ITIL and ISO/IEC 20000-1.",
    whoItsFor:
      "Internal IT service desks, managed service providers and customer-support operations that are scaling or consolidating.",
    keyFocus: [
      "Incident and request categorization, prioritization and escalation paths.",
      "Service-level targets alongside experience-based measures.",
      "Knowledge-base and self-service design.",
      "Review of tooling workflow and reporting.",
    ],
  },
  "application-testing": {
    context:
      "Application testing advisory sets out what to test, at which level, and how much is enough: a risk-based test strategy, coverage of functional and non-functional quality attributes, test environments and data, and where automation pays back. Where useful, recommendations are mapped to the ISO/IEC/IEEE 29119 series or to a maturity model such as TMMi.",
    whoItsFor:
      "Software teams and product owners dealing with quality escapes, slow release cycles or customer requests for test evidence.",
    keyFocus: [
      "Risk-based test strategy and coverage targets.",
      "Test automation scope and pipeline integration.",
      "Test data, environments and defect workflow.",
      "Measures that show whether testing reduces production risk.",
    ],
  },
  "it-program-advisory": {
    context:
      "IT program advisory gives sponsors an independent view of whether a large technology initiative is set up to succeed: governance and decision rights, the business case and benefits tracking, delivery and vendor risk, and readiness for go-live. It complements the program's own management and assurance functions rather than replacing them.",
    whoItsFor:
      "Sponsors and steering committees overseeing ERP, cloud migration, core-system replacement or other transformation programs.",
    keyFocus: [
      "Program governance, decision rights and escalation.",
      "Review of risks, dependencies and vendor management.",
      "Benefits tracking against the approved business case.",
      "Stage-gate and go-live readiness assessments.",
    ],
  },

  // ── Risk & compliance ──────────────────────────────────────────────────
  "iso-37301": {
    context:
      "ISO 37301 specifies requirements for a compliance management system: identifying compliance obligations, assessing compliance risk, establishing controls and a compliance function with appropriate authority and independence, and building a compliance culture led by the governing body. It replaced the earlier ISO 19600 guidance and, as a requirements standard, can be independently certified.",
    whoItsFor:
      "Regulated organizations and multinational groups that need demonstrable, board-level oversight of legal and regulatory obligations.",
    keyFocus: [
      "A register of compliance obligations and an assessment of compliance risk.",
      "The compliance function's mandate, reporting lines and governing-body oversight.",
      "Controls, training, raising concerns and investigation processes.",
      "Monitoring, reporting and continual improvement of compliance performance.",
    ],
  },
  "iso-19600": {
    context:
      "ISO 19600:2014 provided guidance for establishing and maintaining a compliance management system. It was withdrawn in 2021 when ISO 37301 was published as a certifiable requirements standard covering the same ground with stronger expectations on governance and culture. Policies or contracts that still cite ISO 19600 should be updated.",
    whoItsFor: "Organizations whose compliance programs, policies or contracts still reference ISO 19600.",
    keyFocus: [
      "Finding policies, contracts and procedures that still cite ISO 19600.",
      "Gap analysis from an ISO 19600-based program to ISO 37301 requirements.",
      "Deciding whether independent ISO 37301 certification adds value.",
    ],
  },

  // ── Sustainability & safety ────────────────────────────────────────────
  "iso-14001": {
    context:
      "ISO 14001 specifies requirements for an environmental management system. An organization identifies the environmental aspects of its activities, products and services, decides which are significant, tracks its compliance obligations, and sets objectives to improve environmental performance from a life-cycle perspective. Climate change is an explicit consideration in organizational context, and ISO has been revising the standard, so confirm the current edition and any transition period with your certification body.",
    whoItsFor:
      "Manufacturers, facilities operators and service organizations facing regulatory, customer or investor scrutiny of environmental performance.",
    keyFocus: [
      "Identifying environmental aspects and evaluating their significance.",
      "Maintaining a register of compliance obligations and evaluating compliance.",
      "Operational controls, emergency preparedness and life-cycle considerations.",
      "Environmental objectives and performance measurement.",
    ],
  },
  "iso-45001": {
    context:
      "ISO 45001 specifies requirements for an occupational health and safety management system. At its core are hazard identification and the hierarchy of controls (eliminate, substitute, engineer, administer, then protect), supported by worker consultation and participation, incident investigation and leadership accountability. It replaced OHSAS 18001.",
    whoItsFor:
      "Manufacturing, construction, logistics and energy organizations, and any employer with significant workplace hazards or contractor workforces.",
    keyFocus: [
      "Hazard identification and risk assessment using the hierarchy of controls.",
      "Mechanisms for worker consultation and participation.",
      "Contractor and procurement controls.",
      "Incident investigation, emergency preparedness and performance monitoring.",
    ],
  },
  "iso-26000": {
    context:
      "ISO 26000 provides guidance on social responsibility organized around seven core subjects: organizational governance, human rights, labour practices, the environment, fair operating practices, consumer issues, and community involvement and development. It helps an organization identify relevant issues and engage stakeholders, but it sets no requirements.",
    whoItsFor:
      "Organizations shaping a responsible-business or sustainability strategy that want a recognized structure for material issues and stakeholder engagement.",
    keyFocus: [
      "Mapping the seven core subjects to the organization's activities.",
      "Identifying and engaging stakeholders.",
      "Integrating priorities into governance, policies and reporting.",
    ],
  },
  "esg-assessment": {
    context:
      "An ESG assessment examines how environmental, social and governance information is collected, controlled and governed before it is disclosed to customers, investors or regulators. It tests the data lineage, ownership and controls behind metrics such as emissions or workforce data, and maps them to the frameworks being requested, for example the GHG Protocol, GRI, ISSB standards or SEBI's BRSR in India.",
    whoItsFor:
      "Listed companies, suppliers answering customer ESG questionnaires, and organizations preparing for mandatory sustainability reporting.",
    keyFocus: [
      "Identifying which reporting frameworks and questionnaires apply.",
      "Data lineage, ownership and controls for key metrics.",
      "Governance and board oversight of sustainability topics.",
      "Readiness for independent limited or reasonable assurance.",
    ],
  },

  // ── Sector & supply chain ──────────────────────────────────────────────
  "iso-13485": {
    context:
      "ISO 13485 specifies quality management system requirements for organizations involved in the design, production, installation and servicing of medical devices. Compared with ISO 9001 it places more weight on regulatory requirements, documented risk management, design controls, process validation, traceability and complaint handling. Regulators reference it widely (the US FDA's Quality Management System Regulation incorporates it by reference), but market access still depends on each jurisdiction's rules.",
    whoItsFor:
      "Medical device manufacturers, contract manufacturers, component and software suppliers, and distributors in the device supply chain.",
    keyFocus: [
      "Design and development controls with documented risk management.",
      "Process validation, including software used within the QMS.",
      "Supplier controls, traceability and device records.",
      "Complaint handling, regulatory reporting and corrective and preventive action.",
    ],
  },
  "iso-22000": {
    context:
      "ISO 22000 combines management-system requirements with food safety principles: prerequisite programs, hazard analysis with HACCP-based control measures, and interactive communication along the food chain. It applies to any organization in the chain, from primary production and processing to packaging, storage and catering. FSSC 22000, a scheme recognized by the Global Food Safety Initiative, builds on it with additional requirements.",
    whoItsFor: "Food manufacturers, processors, packaging suppliers, logistics providers and food-service operators.",
    keyFocus: [
      "Prerequisite programs for hygiene and operating conditions.",
      "Hazard analysis and control measures through a HACCP plan and operational PRPs.",
      "Traceability, withdrawal and recall procedures.",
      "Verification, validation and review of food safety performance.",
    ],
  },
  "iatf-16949": {
    context:
      "IATF 16949 adds automotive-specific requirements to ISO 9001 and must be read together with it. It emphasizes defect prevention, reduction of variation and waste in the supply chain, and compliance with customer-specific requirements, supported by core tools such as APQP, PPAP, FMEA, SPC and MSA. Certification follows IATF scheme rules and is available to sites manufacturing automotive production or service parts.",
    whoItsFor:
      "Automotive suppliers producing production or service parts for vehicle manufacturers, and organizations entering the automotive supply chain.",
    keyFocus: [
      "Interpreting customer-specific requirements alongside IATF 16949.",
      "Applying the core tools: APQP, PPAP, FMEA, SPC and MSA.",
      "Product safety, warranty management and problem-solving processes.",
      "Supplier development and second-party audit programs.",
    ],
  },
  tisax: {
    context:
      "TISAX lets an automotive supplier be assessed once and share the result with many manufacturers through the ENX platform. Assessments use the VDA Information Security Assessment (ISA) catalogue, are carried out by ENX-approved audit providers at the assessment level the customer specifies, and produce labels rather than certificates. Results are shared only with the participant's consent.",
    whoItsFor:
      "Automotive suppliers and service providers handling confidential information, prototypes or personal data on behalf of vehicle manufacturers.",
    keyFocus: [
      "Selecting assessment objectives and the level the customer requires.",
      "Self-assessment against the VDA ISA catalogue.",
      "Prototype-protection and data-protection objectives where relevant.",
      "Planning corrective actions after the assessment.",
    ],
  },
  "iec-62443": {
    context:
      "IEC 62443 is a series covering security for industrial automation and control systems, organized around roles: asset owners, system integrators and product suppliers. Its key concepts are zones and conduits, security levels describing resistance to increasingly capable attackers, and secure product development lifecycle requirements. Different parts apply to different roles, so scoping starts with identifying which parts are relevant.",
    whoItsFor:
      "Manufacturers, utilities and critical-infrastructure operators, OT integrators, and suppliers of industrial control products.",
    keyFocus: [
      "Asset inventory and zone-and-conduit segmentation of OT networks.",
      "Risk assessment and target security levels for each zone.",
      "Secure development lifecycle requirements for product suppliers (IEC 62443-4-1).",
      "System and component technical requirements (IEC 62443-3-3 and 4-2).",
    ],
  },
  "iso-28000": {
    context:
      "ISO 28000 specifies requirements for a security management system covering threats to people, assets, information and operations, including those arising in the supply chain. The 2022 edition broadened the standard beyond supply-chain logistics, aligned it with the harmonized management-system structure, and drew on ISO 31000 risk principles.",
    whoItsFor:
      "Ports, logistics and freight providers, manufacturers and other organizations with significant physical or supply-chain security exposure.",
    keyFocus: [
      "Security risk assessment covering people, assets and supply-chain partners.",
      "Security plans, controls and incident response.",
      "Security requirements for suppliers and service providers.",
      "Alignment with customs or authorized-operator programs where relevant.",
    ],
  },
  "iso-28001": {
    context:
      "ISO 28001 sets out practices for supply-chain security assessments and security plans: defining the supply-chain segment, identifying threat scenarios, assessing risk, and documenting countermeasures, training and exercises. It was written to help organizations meet expectations similar to those of authorized economic operator programs and is typically used with ISO 28000.",
    whoItsFor:
      "Exporters, importers, freight forwarders and logistics providers taking part in secure-trade or authorized-economic-operator programs.",
    keyFocus: [
      "Defining the supply-chain segment and its participants.",
      "Identifying threat scenarios and assessing security risk.",
      "Documented security plans, countermeasures and exercises.",
    ],
  },
  "swift-cscf": {
    context:
      "Under the Swift Customer Security Programme, users connected to the Swift network attest each year against the Customer Security Controls Framework. Controls are designated mandatory or advisory, applicability depends on the user's architecture type, and Swift requires the attestation to be supported by an independent internal or external assessment. Control sets change between versions, so each cycle starts from the current CSCF.",
    whoItsFor:
      "Banks, market infrastructures and corporates connected to Swift, and service bureaus operating Swift infrastructure for others.",
    keyFocus: [
      "Determining the architecture type that sets control applicability.",
      "Implementing mandatory controls and planning for advisory ones.",
      "Independent assessment ahead of the annual attestation deadline.",
      "Maintaining evidence between attestation cycles.",
    ],
  },

  // ── India regulatory ───────────────────────────────────────────────────
  "uidai-audits": {
    context:
      "Entities in the Aadhaar authentication ecosystem (Authentication User Agencies, e-KYC User Agencies and Authentication Service Agencies) must comply with the Aadhaar Act, its regulations, and UIDAI's specifications and circulars. That includes periodic audits of information security and operational processes, performed by auditors who meet UIDAI's stated eligibility criteria.",
    whoItsFor:
      "Banks, fintechs, telecom operators, government departments and other entities using Aadhaar authentication or e-KYC, and the agencies that connect them to UIDAI.",
    keyFocus: [
      "Mapping AUA, KUA or ASA obligations from current UIDAI circulars.",
      "Aadhaar Data Vault, encryption and key-management controls.",
      "Consent capture, logging and retention of authentication transactions.",
      "Preparing evidence for the periodic compliance audit.",
    ],
  },
  "rbi-audits": {
    context:
      "RBI directions on IT governance, risk, controls and assurance practices set expectations for banks and other regulated entities: board-level oversight of IT and cyber risk, information security controls, outsourcing and third-party risk, business continuity, and periodic information systems audit. Applicability and detail vary by entity type, so scoping starts from the master directions and circulars that apply to your licence.",
    whoItsFor:
      "Banks, NBFCs, payment system operators and other RBI-regulated entities, and the technology providers within their scope.",
    keyFocus: [
      "Mapping applicable master directions and circulars to the control base.",
      "IT and cyber governance roles, including board and committee oversight.",
      "Planning, performing and reporting information systems audits.",
      "Outsourcing, cloud and third-party risk controls.",
    ],
  },
  "sebi-audits": {
    context:
      "SEBI's Cybersecurity and Cyber Resilience Framework (CSCRF) consolidates cybersecurity expectations for regulated entities such as stock brokers, depository participants, mutual funds and market infrastructure institutions, scaling requirements to each entity's category. System audit requirements add periodic audits by qualified auditors, with reports submitted to SEBI or the relevant market infrastructure institution.",
    whoItsFor:
      "SEBI-regulated entities, including brokers, depository participants, asset managers, registrars and market infrastructure institutions.",
    keyFocus: [
      "Determining the entity's CSCRF category and the requirements that apply.",
      "Governance, security monitoring and cyber-resilience controls.",
      "Periodic cybersecurity and system audits with evidence for submission.",
      "Tracking compliance deadlines set in SEBI circulars.",
    ],
  },
  "irdai-audits": {
    context:
      "IRDAI's information and cybersecurity guidelines require insurers and intermediaries to run a board-approved information security program, designate a CISO, report incidents within set timelines, and undergo periodic audits of compliance. Requirements are issued and updated through guidelines and circulars, so each assessment is scoped against the version currently in force.",
    whoItsFor:
      "Life, general and health insurers, insurance brokers, corporate agents and other IRDAI-regulated intermediaries.",
    keyFocus: [
      "Gap assessment against the IRDAI guidelines in force.",
      "Information security governance, the CISO role and committee oversight.",
      "Incident reporting procedures and timelines.",
      "Preparing evidence for periodic compliance audits.",
    ],
  },
  "nabard-audits": {
    context:
      "NABARD, under powers delegated by the Reserve Bank of India, supervises regional rural banks and state and district central cooperative banks, and issues cybersecurity frameworks and audit expectations for them. Many of these banks share core banking and technology services with sponsor banks or providers, so an audit must first establish where each control responsibility sits.",
    whoItsFor:
      "Regional rural banks, state cooperative banks, district central cooperative banks and their technology service providers.",
    keyFocus: [
      "Mapping NABARD cybersecurity circulars to bank-level controls.",
      "Responsibility boundaries for shared services and vendors.",
      "Periodic IS audit, VAPT and evidence of remediation.",
      "Board reporting on cybersecurity posture.",
    ],
  },
  "npci-audits": {
    context:
      "Banks, payment service providers and third-party apps taking part in NPCI-operated systems such as UPI, IMPS and RuPay are bound by NPCI's procedural guidelines and participation agreements. These include security, payment-data storage and process requirements, with periodic audits whose scope and auditor criteria are set in NPCI circulars.",
    whoItsFor:
      "Member banks, payment service providers, third-party application providers and technology service providers in NPCI ecosystems.",
    keyFocus: [
      "Identifying the NPCI product guidelines and circulars that apply.",
      "Payment-data storage and security controls.",
      "Audit evidence for system, security and process requirements.",
      "Tracking remediation against NPCI timelines.",
    ],
  },

  // ── Professional capability ────────────────────────────────────────────
  "iso-27001-training": {
    context:
      "Implementer and auditor courses teach how to build an ISMS and how to audit one against ISO/IEC 27001, drawing on ISO 19011 and, for certification auditors, ISO/IEC 27006. A course certificate confirms attendance or an exam pass; recognized auditor status is granted separately by personnel certification bodies on their own criteria. The useful test is what a person can do afterwards, not which certificate they hold.",
    whoItsFor:
      "Information security staff, internal auditors, compliance officers and consultants responsible for running or auditing an ISMS.",
    keyFocus: [
      "Interpreting clauses 4 to 10 and the Annex A controls in context.",
      "Risk assessment, the Statement of Applicability and evidence practice.",
      "Audit planning, sampling, interviewing and writing findings.",
      "Checking the issuer and recognition of any certificate before enrolling.",
    ],
  },
  pmp: {
    context:
      "PMI awards the PMP to candidates who meet education and project-experience requirements, complete the required project-management education and pass an examination based on PMI's current exam content outline, which spans predictive, agile and hybrid approaches. The credential is maintained by earning professional development units on a three-year cycle.",
    whoItsFor:
      "Project and program managers who want an internationally recognized credential that reflects experience as well as knowledge.",
    keyFocus: [
      "Checking eligibility: education, experience and required training hours.",
      "Exam preparation against PMI's current exam content outline.",
      "Applying predictive, agile and hybrid methods to real projects.",
      "Planning for continuing-education requirements after certification.",
    ],
  },
  "six-sigma": {
    context:
      "Six Sigma reduces process variation using the DMAIC cycle (Define, Measure, Analyze, Improve, Control) and statistical tools. Belts from Yellow to Master Black indicate depth of training and project experience, but they are issued by many unrelated bodies with different standards. A credible belt usually requires both an exam and a completed improvement project.",
    whoItsFor: "Operations, quality and process-improvement staff who lead or support data-driven improvement projects.",
    keyFocus: [
      "DMAIC project structure and tollgate reviews.",
      "Measurement-system analysis, process capability and statistical tools.",
      "Selecting and scoping projects with measurable business value.",
      "Checking the issuing body before choosing a belt program.",
    ],
  },
  "agile-scrum": {
    context:
      "Scrum is a lightweight framework in which a team delivers in short sprints, with the roles of Product Owner, Scrum Master and Developers and the events and artifacts defined in the Scrum Guide. Role credentials are offered by several bodies, for example Scrum.org, Scrum Alliance and PMI, each with its own assessments. Training is worth most when it changes how a team actually plans and delivers.",
    whoItsFor: "Delivery teams, product owners, Scrum Masters and managers adopting or improving agile ways of working.",
    keyFocus: [
      "Scrum roles, events and artifacts as practised, not just as defined.",
      "Backlog management, estimation and sprint planning.",
      "Scaling agile practices alongside governance and compliance needs.",
      "Choosing a credential path and issuer that fit the role.",
    ],
  },
  "iaap-credentials": {
    context:
      "IAAP credentials cover digital accessibility. CPACC addresses disabilities, accessibility principles and law; WAS addresses technical web accessibility, including WCAG conformance and assistive-technology testing; holding both earns the CPWA. Each is gained by examination and maintained through continuing education.",
    whoItsFor:
      "Designers, developers, testers, content authors and compliance staff responsible for accessible digital products.",
    keyFocus: [
      "Disability models, universal design and accessibility law (CPACC).",
      "WCAG success criteria, ARIA and assistive-technology testing (WAS).",
      "Embedding accessibility into design and development workflows.",
      "Exam preparation and continuing-education requirements.",
    ],
  },
};
