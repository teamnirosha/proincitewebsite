/**
 * Subject-specific descriptive details for key standards and frameworks.
 * Strictly factual, non-promotional, and aligned to each entry's actual
 * classification (certifiable standard, guidance, attestation, or law).
 */
import { ENTRY_BRIEFS } from "./entry-briefs";
import { EXTENDED_DEPTH } from "./entry-depth";

export interface EntryDetail {
  context: string;
  whoItsFor: string;
  keyFocus: string[];
  deliverables?: string[];
  /** First-principles explanation: the theory the subject rests on. */
  foundation?: string;
  /** How the document, law or model is organized. */
  structure?: { label: string; detail: string }[];
  /** How an engagement typically runs, step by step. */
  approach?: { title: string; detail: string }[];
  /** What the organization can demonstrate afterwards, and to whom. */
  outcomes?: string[];
}

type Depth = Required<Pick<EntryDetail, "foundation" | "structure" | "approach" | "outcomes">>;

const BASE: Record<string, EntryDetail> = {
  "iso-iec-27001": {
    context:
      "ISO/IEC 27001 specifies the requirements for establishing, implementing, maintaining, and continually improving an Information Security Management System (ISMS). Rather than prescribing a single technology stack, it pairs mandatory management-system clauses (Clauses 4–10) with Annex A controls selected through a formal risk assessment and documented in a Statement of Applicability (SoA).",
    whoItsFor:
      "Enterprises, SaaS providers, fintechs, and IT/ITES service organizations responding to enterprise buyer due diligence or seeking an independently accredited ISMS certificate.",
    keyFocus: [
      "Defining ISMS scope, organizational context, and interested-party requirements.",
      "Conducting asset- and scenario-based risk assessments with measurable treatment plans.",
      "Implementing Annex A organizational, people, physical, and technological controls.",
      "Operating internal audits, management reviews, and corrective-action cycles prior to Stage 1 & Stage 2 certification audits.",
    ],
    deliverables: [
      "ISMS Scope Statement, Information Security Policy, and Risk Assessment Methodology",
      "Statement of Applicability (SoA) and Risk Treatment Plan",
      "Internal Audit Report and Management Review pack",
      "Pre-certification readiness review ahead of external accredited assessment",
    ],
  },
  "iso-iec-27017": {
    context:
      "ISO/IEC 27017 is an international code of practice providing cloud-specific information security controls based on ISO/IEC 27002. Because general ISMS controls do not fully address multi-tenancy, virtualized infrastructure, or shared operational boundaries, ISO/IEC 27017 clarifies responsibilities for both Cloud Service Providers (CSPs) and Cloud Service Customers (CSCs). It is a guidance standard typically integrated into an ISO/IEC 27001 scope rather than certified standalone.",
    whoItsFor:
      "Cloud service providers (SaaS, PaaS, IaaS) extending an existing ISO/IEC 27001 ISMS to cover cloud operations, as well as enterprise cloud customers governing multi-cloud or outsourced hosting.",
    keyFocus: [
      "Shared roles and responsibilities between Cloud Service Providers and Cloud Service Customers.",
      "Virtual environment segregation, multi-tenancy isolation, and hypervisor hardening.",
      "Cloud asset removal, media sanitization, and data return upon contract termination.",
      "Monitoring cloud administrative access, customer-visible logging, and geographical data-location transparency.",
    ],
    deliverables: [
      "Cloud Shared Responsibility Matrix (CSP vs. CSC control ownership)",
      "Updated ISO/IEC 27001 Statement of Applicability incorporating ISO/IEC 27017 controls",
      "Cloud configuration, segregation, and exit-management procedures",
      "Gap assessment and internal audit evidence pack for cloud-scoped reviews",
    ],
  },
  "iso-iec-27018": {
    context:
      "ISO/IEC 27018 is a code of practice focused on protecting Personally Identifiable Information (PII) in public cloud environments when the cloud provider acts as a data processor. It extends ISO/IEC 27002 with privacy-specific obligations around consent, purpose limitation, sub-processor disclosure, and breach notification.",
    whoItsFor:
      "Public cloud and SaaS providers processing customer personal data who need to demonstrate structured PII safeguards alongside ISO/IEC 27001 or ISO/IEC 27701.",
    keyFocus: [
      "Processing customer PII strictly under documented instructions and consent boundaries.",
      "Restrictions on using customer PII for unauthorized marketing or advertising.",
      "Transparent disclosure of sub-processors and geographical storage locations.",
      "Independent logging, data-deletion verification, and timely breach notification.",
    ],
    deliverables: [
      "Cloud PII Control Mapping against ISO/IEC 27001 Annex A",
      "Sub-processor disclosure and customer-instruction governance procedures",
      "PII retention, return, and secure-deletion workflows",
      "Internal assessment report for customer due diligence",
    ],
  },
  "soc-reports": {
    context:
      "Developed by the AICPA, System and Organization Controls (SOC) reports are independent CPA attestation engagements—not certifications. SOC 2 evaluates controls relevant to Security, Availability, Processing Integrity, Confidentiality, or Privacy under the Trust Services Criteria (Type I covers design at a point in time; Type II covers operating effectiveness over an audit period).",
    whoItsFor:
      "B2B SaaS companies, cloud platforms, and India-based service providers serving US enterprise buyers who require an independent attestation report during procurement.",
    keyFocus: [
      "Selecting the right report (SOC 1 for financial reporting vs. SOC 2 for Trust Services Criteria) and Type I vs. Type II window.",
      "Defining system boundaries, Trust Services Criteria mappings, and Complementary User Entity Controls (CUECs).",
      "Establishing repeatable evidence collection across access reviews, change management, vulnerability scans, and incident logs.",
      "Pre-audit readiness testing to eliminate control exceptions before the CPA firm begins fieldwork.",
    ],
    deliverables: [
      "System Description draft and Trust Services Criteria control matrix",
      "Readiness gap assessment and remediation tracker",
      "Automated/structured evidence-collection calendar for Type II observation",
      "Mock walkthroughs and pre-fieldwork exception review",
    ],
  },
  "dpdp-act": {
    context:
      "India's Digital Personal Data Protection (DPDP) Act, 2023 establishes statutory obligations for Data Fiduciaries processing digital personal data in India—or outside India in connection with offering goods or services to individuals in India. It centers on clear notice, verifiable consent, legitimate uses, Data Principal rights, and breach reporting.",
    whoItsFor:
      "Indian enterprises, digital platforms, financial institutions, and US or global companies with Indian operations or customers.",
    keyFocus: [
      "Mapping digital personal data flows, collection touchpoints, and third-party Data Processors.",
      "Designing plain-language privacy notices and granular, revocable consent mechanisms.",
      "Building operational workflows for Data Principal access, correction, erasure, and grievance redressal.",
      "Implementing reasonable security safeguards and breach-notification playbooks (including Significant Data Fiduciary readiness where applicable).",
    ],
    deliverables: [
      "DPDP Applicability & Data Inventory Map",
      "Consent, Notice, and Data Principal Rights SOPs",
      "Data Processing Agreement (DPA) compliance checklist for vendors",
      "Gap remediation roadmap aligned with existing ISO/IEC 27001 or 27701 controls",
    ],
  },
  "iso-iec-42001": {
    context:
      "ISO/IEC 42001 is the international management-system standard for Artificial Intelligence (AIMS). It provides an auditable governance structure for organizations that develop, provide, or use AI-based products and services, addressing lifecycle risk, data provenance, transparency, and human oversight.",
    whoItsFor:
      "Technology firms building AI-enabled products, enterprise AI adopters, and organizations facing board or customer scrutiny over responsible AI governance.",
    keyFocus: [
      "Establishing AI governance roles, acceptable-use policies, and AI system inventories.",
      "Conducting AI Impact Assessments covering fairness, robustness, privacy, and safety.",
      "Governing training/prompt data provenance, model validation, and third-party AI vendors.",
      "Embedding human-in-the-loop oversight, transparency disclosures, and post-deployment monitoring.",
    ],
    deliverables: [
      "AIMS Scope, AI Policy, and AI System Register",
      "AI Risk & Impact Assessment templates and control mapping (Annex A)",
      "Third-party AI vendor due-diligence criteria",
      "Internal audit and certification readiness review",
    ],
  },
  "iso-iec-27701": {
    context:
      "ISO/IEC 27701 is a privacy extension to ISO/IEC 27001 and ISO/IEC 27002 for establishing a Privacy Information Management System (PIMS). It defines distinct requirements for PII Controllers and PII Processors, bridging information security controls with global privacy regulations.",
    whoItsFor:
      "Organizations already operating (or implementing) ISO/IEC 27001 that want one integrated security-and-privacy management system.",
    keyFocus: [
      "Determining Controller vs. Processor roles across each product and service line.",
      "Integrating PIMS clauses and privacy-specific controls into the existing ISMS.",
      "Maintaining Records of Processing Activities (RoPA) and Data Protection Impact Assessments (DPIAs).",
      "Managing data subject rights, retention schedules, and cross-border transfer mechanisms.",
    ],
    deliverables: [
      "Integrated ISMS/PIMS Statement of Applicability",
      "Controller & Processor RoPA and DPIA templates",
      "Privacy notice, consent, and rights-fulfilment procedures",
      "Internal PIMS audit and readiness assessment",
    ],
  },
  hipaa: {
    context:
      "The US Health Insurance Portability and Accountability Act (HIPAA) Privacy, Security, and Breach Notification Rules establish federal safeguards for Protected Health Information (PHI). Covered Entities and Business Associates must implement administrative, physical, and technical safeguards—note that HIPAA has no official government certification.",
    whoItsFor:
      "US healthcare providers, healthtech platforms, and Indian BPO/IT/engineering providers acting as Business Associates handling ePHI.",
    keyFocus: [
      "Conducting a formal HIPAA Security Risk Analysis (SRA) across all systems storing or transmitting ePHI.",
      "Implementing administrative, physical, and technical safeguards (access control, audit logs, encryption, transmission security).",
      "Executing and governing Business Associate Agreements (BAAs) across subcontractors.",
      "Preparing breach-assessment and notification procedures aligned with HHS OCR expectations.",
    ],
    deliverables: [
      "HIPAA Security Risk Analysis (SRA) and Risk Management Plan",
      "HIPAA Privacy & Security Policy Suite",
      "BAA inventory and vendor compliance checklist",
      "Independent readiness assessment against HIPAA Security Rule safeguards",
    ],
  },
  cmmi: {
    context:
      "Capability Maturity Model Integration (CMMI) is a model of proven practices for improving how organizations develop products, deliver services and manage suppliers. It is owned by the CMMI Institute, part of ISACA. Organizations do not get certified against CMMI: they are appraised by a lead appraiser certified by the CMMI Institute, using the Institute's defined appraisal method.",
    whoItsFor:
      "Software, engineering and IT services organizations — particularly those serving government or enterprise buyers who ask for an appraisal result in tenders.",
    keyFocus: [
      "Selecting the model view and target level that match the buyer's expectation.",
      "Defining and deploying organizational processes that teams actually follow.",
      "Institutionalizing practices through policy, training, measurement and governance.",
      "Building objective evidence across projects before the appraisal team samples it.",
    ],
    deliverables: [
      "Model and view selection with appraisal scope recommendation",
      "Practice-level gap analysis across sampled projects",
      "Organizational process assets: process descriptions, templates, measures",
      "Readiness review ahead of an appraisal led by a CMMI Institute certified lead appraiser",
    ],
  },
  "iso-9001": {
    context:
      "ISO 9001 specifies requirements for a quality management system (QMS). It asks an organization to show that it can consistently provide products and services that meet customer and applicable statutory and regulatory requirements, and that it aims to enhance customer satisfaction through continual improvement.",
    whoItsFor:
      "Organizations of any size or sector, especially those whose customers or tenders require a certified quality management system.",
    keyFocus: [
      "Defining the processes needed for the QMS, their sequence, interaction, owners and measures.",
      "Determining customer requirements and controlling design, purchasing and service delivery.",
      "Addressing risks and opportunities that affect conformity and customer satisfaction.",
      "Monitoring, internal audit, management review and corrective action.",
    ],
    deliverables: [
      "QMS scope, quality policy and measurable quality objectives",
      "Process map with owners, inputs, outputs and performance indicators",
      "Supplier evaluation, nonconformity and corrective-action procedures",
      "Internal audit programme and management review records",
    ],
  },
  "iso-22301": {
    context:
      "ISO 22301 specifies requirements for a business continuity management system (BCMS). It requires an organization to understand which activities matter most, how quickly each must resume after a disruption, and to prepare, test and improve the arrangements that make that possible.",
    whoItsFor:
      "Service providers with availability commitments, financial institutions, critical suppliers and any organization asked to evidence resilience by customers or regulators.",
    keyFocus: [
      "Business impact analysis to set recovery priorities and timeframes.",
      "Risk assessment of disruption to prioritized activities and their dependencies.",
      "Continuity strategies and solutions for people, premises, technology, information and suppliers.",
      "Plans, response structures, exercises and post-exercise improvement.",
    ],
    deliverables: [
      "Business impact analysis and risk assessment",
      "Business continuity strategy and plans, including incident response structure",
      "Exercise programme with reports and improvement actions",
      "Internal audit and certification readiness review",
    ],
  },
  "iso-iec-20000-1": {
    context:
      "ISO/IEC 20000-1 specifies requirements for a service management system (SMS). It is the certifiable international standard for planning, delivering and improving services — most often IT services — and it describes outcomes that common good-practice frameworks help to achieve.",
    whoItsFor:
      "Managed service providers, internal IT functions and outsourcing firms that must demonstrate disciplined, measurable service delivery.",
    keyFocus: [
      "Service portfolio, catalogue, asset and configuration management.",
      "Service level, business relationship and supplier management.",
      "Change, release and deployment, incident, request and problem management.",
      "Capacity, availability, continuity and information security as service assurance.",
    ],
    deliverables: [
      "SMS scope, service management policy and plan",
      "Service catalogue and service level agreements",
      "Integrated process set with measures and reporting",
      "Internal audit and certification readiness review",
    ],
  },
  "pci-dss": {
    context:
      "The Payment Card Industry Data Security Standard (PCI DSS) is a set of technical and operational requirements published by the PCI Security Standards Council to protect payment account data. It applies wherever cardholder data or sensitive authentication data is stored, processed or transmitted. Its obligation comes through contracts with payment brands and acquirers, not law.",
    whoItsFor:
      "Merchants, payment processors, payment gateways, and service providers — including Indian BPO and technology firms — that handle card data or can affect its security.",
    keyFocus: [
      "Defining and reducing the cardholder data environment (CDE) through network segmentation.",
      "Protecting stored account data and encrypting transmission over open networks.",
      "Access control, authentication, logging and monitoring across in-scope systems.",
      "Regular testing: vulnerability scans, penetration testing and change detection.",
    ],
    deliverables: [
      "Scoping and segmentation analysis with data-flow diagrams",
      "Requirement-by-requirement gap assessment",
      "Remediation roadmap and policy set",
      "Readiness review before validation by a Qualified Security Assessor or self-assessment",
    ],
  },
  gdpr: {
    context:
      "The EU General Data Protection Regulation (GDPR) governs the processing of personal data of individuals in the European Union. It applies to organizations established in the EU, and also to organizations outside it — including in India — that offer goods or services to people in the EU or monitor their behavior there.",
    whoItsFor:
      "Indian exporters of digital and IT services processing EU personal data, SaaS providers with EU users, and processors working under EU customers' instructions.",
    keyFocus: [
      "Determining controller and processor roles and the lawful basis for each processing activity.",
      "Records of processing, data protection impact assessments and privacy by design.",
      "Data subject rights, transparency notices and processor contracts.",
      "International transfer mechanisms, breach notification and accountability records.",
    ],
    deliverables: [
      "Applicability and role assessment (controller, processor, EU representative)",
      "Records of processing activities and DPIA methodology",
      "Rights-request, breach-notification and transfer procedures",
      "Gap assessment with remediation roadmap",
    ],
  },
  "nist-ai-rmf": {
    context:
      "The NIST AI Risk Management Framework (AI RMF 1.0) is voluntary guidance from the US National Institute of Standards and Technology for managing risks that AI systems pose to individuals, organizations and society. It is designed to be used alongside, not instead of, management-system standards and legal obligations.",
    whoItsFor:
      "Organizations designing, developing, deploying or buying AI systems — especially those serving US customers who reference the framework in due diligence.",
    keyFocus: [
      "Establishing an AI risk culture, accountability and policies (Govern).",
      "Understanding each AI system's context, purpose and potential impacts (Map).",
      "Measuring trustworthiness characteristics with appropriate methods and metrics (Measure).",
      "Prioritizing, treating and monitoring AI risks throughout the lifecycle (Manage).",
    ],
    deliverables: [
      "Current and target AI RMF profiles",
      "AI system inventory with context and impact mapping",
      "Measurement and monitoring plan for trustworthiness characteristics",
      "Alignment view against ISO/IEC 42001 where both are used",
    ],
  },
  "iso-31000": {
    context:
      "ISO 31000 provides guidelines for managing risk. It is not a certifiable standard and has no requirements to audit against. It offers a common set of principles, a framework for integrating risk management into governance, and a process that can be applied to any type of risk.",
    whoItsFor:
      "Boards, risk functions and management teams building or rationalizing an enterprise risk approach that other standards can plug into.",
    keyFocus: [
      "Setting risk criteria and appetite aligned to organizational objectives.",
      "Integrating risk management into governance, strategy and decision-making.",
      "Applying a consistent assessment and treatment process across risk types.",
      "Recording, reporting and continually improving risk management.",
    ],
    deliverables: [
      "Risk management framework and policy",
      "Risk criteria, appetite statement and assessment method",
      "Enterprise risk register and treatment plans",
      "Reporting cadence for leadership and board",
    ],
  },
};

/**
 * First-principles depth for major subjects. Written originally for
 * Proincite; facts are limited to stable, publicly documented structure.
 * Edition-sensitive points tell the reader to confirm the current edition.
 */
const DEPTH: Record<string, Depth> = {
  "iso-iec-27001": {
    foundation:
      "An information security management system applies management-system logic to the confidentiality, integrity and availability of information. The central idea is that security controls should be selected because a documented risk assessment shows they are needed — not because they appear on a list. Annex A is a reference set of controls used to check that nothing necessary has been overlooked. The Statement of Applicability records which controls apply, why, and whether they are implemented.",
    structure: [
      { label: "Clauses 4–10", detail: "Mandatory requirements: context and scope, leadership, planning (including information security risk assessment and treatment), support, operation, performance evaluation and improvement." },
      { label: "Annex A", detail: "Reference controls. The 2022 edition groups 93 controls into four themes: organizational, people, physical and technological." },
      { label: "Statement of Applicability", detail: "The bridge between risk treatment and Annex A: each control's inclusion or exclusion, justification and implementation status." },
      { label: "ISO/IEC 27002", detail: "A companion guidance document with implementation advice for each control. It is not certifiable on its own." },
    ],
    approach: [
      { title: "Scope & context", detail: "Define boundaries, interested parties and their requirements." },
      { title: "Risk assessment", detail: "Identify, analyze and evaluate information security risks against agreed criteria." },
      { title: "Treatment & SoA", detail: "Select controls, assign owners and produce the Statement of Applicability." },
      { title: "Operate & measure", detail: "Run controls, collect evidence and track security objectives." },
      { title: "Audit & review", detail: "Internal audit and management review close the loop before Stage 1 and Stage 2." },
    ],
    outcomes: [
      "A certificate issued by a certification body for a defined scope, ideally under accreditation.",
      "A risk-based answer to customer security questionnaires.",
      "A base onto which cloud (27017, 27018) and privacy (27701) extensions can be added.",
    ],
  },
  "iso-iec-27017": {
    foundation:
      "Cloud computing splits responsibility. A control that a traditional organization operates alone may be shared between provider and customer, or performed by one and relied on by the other. ISO/IEC 27017 makes that split explicit: for each relevant control it gives guidance to the cloud service provider and to the cloud service customer, so that no control falls into the gap between them.",
    structure: [
      { label: "ISO/IEC 27002 controls", detail: "Each relevant control has additional cloud-specific implementation guidance for providers and customers." },
      { label: "Cloud-specific controls", detail: "Additional controls cover shared roles, removal of customer assets, virtual segregation, virtual machine hardening, administrator operations, monitoring of cloud services and alignment of virtual and physical network security." },
      { label: "Edition alignment", detail: "The current edition was written against an earlier ISO/IEC 27002 structure, so controls must be mapped to the current ISO/IEC 27001 Annex A." },
    ],
    approach: [
      { title: "Role mapping", detail: "Identify each service where you act as provider, customer or both." },
      { title: "Responsibility matrix", detail: "Assign every relevant control to the provider, the customer or both." },
      { title: "Extend the ISMS", detail: "Add cloud controls to risk treatment and the Statement of Applicability." },
      { title: "Evidence & review", detail: "Assess cloud controls within the ISMS audit cycle." },
    ],
    outcomes: [
      "Clear, documented cloud responsibilities that customers can rely on.",
      "Cloud controls brought into ISO/IEC 27001 audit scope, where the certification body offers this.",
    ],
  },
  "iso-iec-27018": {
    foundation:
      "When a public cloud provider processes personal data for a customer, it acts as a processor: it may only use that data on the customer's instructions. ISO/IEC 27018 translates that principle into controls. It draws on the privacy principles of ISO/IEC 29100, such as consent and choice, purpose limitation, data minimization, transparency and accountability.",
    structure: [
      { label: "Extended ISO/IEC 27002 guidance", detail: "Additional PII-protection guidance on existing information security controls." },
      { label: "PII protection annex", detail: "Additional controls organized around privacy principles, for example customer instructions, sub-processor disclosure, return and deletion of data, and breach notification." },
      { label: "Use within an ISMS", detail: "No separate certificate: the controls are usually added to an ISO/IEC 27001 Statement of Applicability and assessed as part of that certification audit." },
    ],
    approach: [
      { title: "Processing inventory", detail: "Identify which customer PII is processed, where and by whom." },
      { title: "Control mapping", detail: "Map processor controls alongside the existing ISMS." },
      { title: "Contractual alignment", detail: "Align customer agreements, sub-processor lists and deletion commitments." },
      { title: "Assurance", detail: "Assess controls and prepare evidence for customer due diligence." },
    ],
    outcomes: [
      "Demonstrable processor safeguards for public cloud PII.",
      "Evidence that supports customers' own privacy-law obligations.",
    ],
  },
  "soc-reports": {
    foundation:
      "A SOC report is an attestation, not a certification. Management describes its system and asserts that its controls are suitably designed — and for Type 2, that they operated effectively over a period. An independent CPA firm then gives an opinion on that assertion. Because the report describes what was actually tested, its value to a customer depends on the scope, the criteria and the period it covers.",
    structure: [
      { label: "SOC 1", detail: "Controls at a service organization relevant to its customers' internal control over financial reporting." },
      { label: "SOC 2", detail: "Controls relevant to the Trust Services Criteria: security (always included), plus availability, processing integrity, confidentiality and privacy where selected." },
      { label: "SOC 3", detail: "A general-use summary of a SOC 2 engagement, without the detailed tests." },
      { label: "Report anatomy", detail: "Auditor's opinion, management's assertion, system description, and — for Type 2 — controls, tests and results. Complementary user entity controls show what customers must do themselves." },
    ],
    approach: [
      { title: "Report & criteria", detail: "Choose SOC 1 or SOC 2, the categories in scope, and Type 1 or Type 2." },
      { title: "System boundary", detail: "Define services, infrastructure and subservice organizations, including carve-out or inclusive treatment." },
      { title: "Readiness", detail: "Test control design and evidence against the criteria and close gaps." },
      { title: "Observation period", detail: "Operate controls and retain evidence across the Type 2 period." },
      { title: "CPA fieldwork", detail: "The CPA firm tests and issues the report. Readiness support stays separate." },
    ],
    outcomes: [
      "An independent report that customers can use in vendor due diligence, typically shared under NDA.",
      "A repeatable annual evidence cycle.",
    ],
  },
  "dpdp-act": {
    foundation:
      "The DPDP Act is built around consent and accountability. A Data Fiduciary may process digital personal data for a lawful purpose, either with the individual's free, specific, informed and unambiguous consent or for a defined legitimate use. It remains accountable for that data, including when a Data Processor handles it. Individuals — Data Principals — get rights to information, correction, erasure, grievance redressal and nomination. The Data Protection Board of India adjudicates breaches, and penalties are set out in a schedule to the Act.",
    structure: [
      { label: "Obligations of Data Fiduciaries", detail: "Notice, consent, legitimate uses, accuracy, reasonable security safeguards, breach intimation, erasure and grievance redressal." },
      { label: "Rights and duties of Data Principals", detail: "Access to information, correction and erasure, grievance redressal and nomination, alongside duties such as not furnishing false particulars." },
      { label: "Special provisions", detail: "Verifiable parental consent for children's data, and additional duties for notified Significant Data Fiduciaries, such as a Data Protection Officer, independent data audits and impact assessments." },
      { label: "Rules and commencement", detail: "Detailed procedures are set by rules with phased commencement. Confirm which obligations are in force on the date you are planning for." },
    ],
    approach: [
      { title: "Applicability & mapping", detail: "Identify digital personal data, purposes, systems and processors." },
      { title: "Notice & consent", detail: "Redesign notices and consent flows, including withdrawal." },
      { title: "Rights operations", detail: "Build request handling, grievance redressal and response timelines." },
      { title: "Safeguards & breach", detail: "Align security controls and breach-intimation procedures." },
      { title: "Governance", detail: "Processor contracts, records and periodic review." },
    ],
    outcomes: [
      "Documented compliance posture for regulators, customers and boards.",
      "A privacy program that can share controls with ISO/IEC 27001 and 27701.",
    ],
  },
  "iso-iec-42001": {
    foundation:
      "ISO/IEC 42001 applies the harmonized management-system structure to artificial intelligence. Its distinctive idea is that AI risks reach beyond the organization: people and society can be affected by an AI system's decisions. Alongside organizational risk assessment, it therefore expects an AI system impact assessment, and controls that cover the whole AI lifecycle — from data and design to deployment, use and monitoring.",
    structure: [
      { label: "Clauses 4–10", detail: "Management-system requirements, including AI risk assessment, AI risk treatment, a Statement of Applicability and AI system impact assessment." },
      { label: "Annex A", detail: "Reference controls across policies, internal organization, resources, impact assessment, the AI system lifecycle, data, information for interested parties, use of AI systems and third-party relationships." },
      { label: "Annexes B–D", detail: "Implementation guidance for the controls, potential AI-related objectives and risk sources, and use of the management system across domains and sectors." },
    ],
    approach: [
      { title: "Role & inventory", detail: "Determine whether you develop, provide or use AI, and list the AI systems in scope." },
      { title: "Risk & impact", detail: "Assess organizational AI risks and the impacts on individuals and society." },
      { title: "Controls", detail: "Select Annex A controls and record them in the Statement of Applicability." },
      { title: "Operate & monitor", detail: "Lifecycle controls, data governance, human oversight and performance monitoring." },
      { title: "Audit & certify", detail: "Internal audit, management review and readiness for a certification body." },
    ],
    outcomes: [
      "A certificate for an AI management system from a certification body. Check the body's accreditation status, since accreditation programs are still maturing in some countries.",
      "Auditable answers to customer and board questions about responsible AI.",
    ],
  },
  "iso-iec-27701": {
    foundation:
      "Privacy risk differs from security risk: the harm falls on the individual whose data is processed, not only on the organization. A privacy information management system adds this perspective to a management system, and separates the duties of PII controllers, who decide why and how data is processed, from those of PII processors, who act on instructions.",
    structure: [
      { label: "PIMS requirements", detail: "Management-system requirements extended to privacy, including privacy risk assessment." },
      { label: "Controller controls", detail: "Lawful basis, consent, notices, rights, privacy by design and transfers." },
      { label: "Processor controls", detail: "Customer instructions, sub-processing, return and deletion, and disclosure." },
      { label: "Edition note", detail: "Editions have changed how the standard relates to ISO/IEC 27001. Confirm which edition your certification body audits against." },
    ],
    approach: [
      { title: "Role analysis", detail: "Controller, processor or both, per service and data set." },
      { title: "Privacy risk", detail: "Assess risks to individuals, not only to the organization." },
      { title: "Integrate controls", detail: "Add privacy controls to the management system and the SoA." },
      { title: "Records & rights", detail: "Records of processing, DPIAs, rights and retention operations." },
      { title: "Audit & certify", detail: "Internal audit and readiness for certification." },
    ],
    outcomes: [
      "Certifiable evidence of privacy management, often used to support GDPR and DPDP programs.",
      "One integrated system for security and privacy.",
    ],
  },
  hipaa: {
    foundation:
      "HIPAA's Security Rule is deliberately flexible. It requires covered entities and business associates to protect electronic protected health information through safeguards that are reasonable and appropriate to their size, complexity and risks. Some implementation specifications are required; others are addressable, meaning the organization must assess them and either implement them or document an equivalent alternative. A documented risk analysis is the foundation for every decision.",
    structure: [
      { label: "Privacy Rule", detail: "Permitted uses and disclosures of protected health information, individual rights and the minimum-necessary standard." },
      { label: "Security Rule", detail: "Administrative, physical and technical safeguards for electronic PHI, plus organizational and documentation requirements." },
      { label: "Breach Notification Rule", detail: "Notification to individuals, HHS and, for larger breaches, the media, within defined timeframes." },
      { label: "Changes", detail: "HHS has proposed updates to the Security Rule. Confirm current requirements before planning." },
    ],
    approach: [
      { title: "Role & scope", detail: "Confirm covered-entity or business-associate status and where ePHI lives." },
      { title: "Risk analysis", detail: "Assess threats and vulnerabilities to ePHI across systems." },
      { title: "Safeguards", detail: "Implement or document alternatives for each specification." },
      { title: "Agreements", detail: "Business associate agreements with downstream subcontractors." },
      { title: "Breach readiness", detail: "Assessment and notification procedures, tested in exercises." },
    ],
    outcomes: [
      "A documented risk analysis and safeguards that customers and auditors can review.",
      "Evidence for healthcare customers' vendor assessments; HIPAA has no official certification.",
    ],
  },
  cmmi: {
    foundation:
      "CMMI rests on a simple observation: the quality of a product or service depends heavily on the quality of the processes used to produce it. Organizations improve by moving from heroic, project-by-project effort to defined, measured and continuously improved practices. Maturity levels describe that path for an organization; capability levels describe it for individual practice areas.",
    structure: [
      { label: "Practice areas", detail: "Groups of related practices, such as planning, estimating, requirements, verification, process management and causal analysis." },
      { label: "Capability areas & views", detail: "Practice areas are grouped into capability areas, and predefined views select those relevant to development, services, supplier management and other domains." },
      { label: "Levels", detail: "Practices are organized by evolutionary levels. Maturity levels rate the organization in scope, up to level 5." },
      { label: "Appraisal method", detail: "The CMMI Institute's method definition sets how evidence is gathered and rated, and defines appraisal types such as benchmark, sustainment and evaluation." },
    ],
    approach: [
      { title: "View & target", detail: "Choose the model view, the target level and the organizational scope." },
      { title: "Gap analysis", detail: "Characterize practice implementation across sample projects." },
      { title: "Define & deploy", detail: "Build process assets and deploy them through training and coaching." },
      { title: "Institutionalize", detail: "Policy, measurement and governance make practices persistent." },
      { title: "Appraisal readiness", detail: "Readiness review before a lead-appraiser-led appraisal." },
    ],
    outcomes: [
      "An appraisal result recorded with the CMMI Institute and, where published, visible in its published appraisal results system.",
      "Measurably more predictable delivery — the real reason to adopt the model.",
    ],
  },
  "iso-9001": {
    foundation:
      "ISO 9001 rests on quality management principles: customer focus, leadership, engagement of people, the process approach, improvement, evidence-based decision making and relationship management. Rather than inspecting quality into outputs, it builds a system of interacting processes that reliably produces conforming outputs and improves through the Plan–Do–Check–Act cycle and risk-based thinking.",
    structure: [
      { label: "Clauses 4–7", detail: "Context, leadership, planning (risks, opportunities and quality objectives) and support (resources, competence, communication, documented information)." },
      { label: "Clause 8 — Operation", detail: "Customer requirements, design and development, control of external providers, production and service provision, release, and control of nonconforming outputs." },
      { label: "Clauses 9–10", detail: "Monitoring and measurement, customer satisfaction, internal audit, management review, nonconformity and continual improvement." },
      { label: "Edition note", detail: "The standard is periodically amended and revised. Confirm transition timelines with your certification body." },
    ],
    approach: [
      { title: "Process mapping", detail: "Identify processes, interactions, owners and measures." },
      { title: "Requirements control", detail: "Customer, design and supplier controls proportionate to risk." },
      { title: "Measurement", detail: "Quality objectives, customer feedback and process indicators." },
      { title: "Audit & review", detail: "Internal audit and management review before certification." },
    ],
    outcomes: [
      "A certificate from a certification body, often a tender prerequisite.",
      "A process foundation that other management systems can share.",
    ],
  },
  "iso-22301": {
    foundation:
      "Business continuity starts from impact, not threats. A business impact analysis determines how long each prioritized activity can be disrupted before the impact becomes unacceptable, and therefore how quickly it must be recovered — the basis for recovery time and recovery point objectives. Strategies and plans are then designed to meet those objectives and proven through exercises, because an untested plan is an assumption.",
    structure: [
      { label: "Clauses 4–7 and 9–10", detail: "The common management-system requirements: context, leadership, planning, support, evaluation and improvement." },
      { label: "Clause 8 — Operation", detail: "Business impact analysis and risk assessment, continuity strategies and solutions, plans and procedures, an exercise programme, and evaluation of continuity documentation and capabilities." },
      { label: "Supporting guidance", detail: "Companion documents such as ISO 22313 (guidance on using ISO 22301) and ISO/TS 22317 (business impact analysis) help with interpretation but are not audited themselves." },
    ],
    approach: [
      { title: "Impact analysis", detail: "Prioritize activities and set recovery timeframes and dependencies." },
      { title: "Risk assessment", detail: "Assess the risk of disruption to prioritized activities." },
      { title: "Strategies & plans", detail: "Choose solutions and write response and recovery plans." },
      { title: "Exercise", detail: "Test plans in scenarios of increasing realism and improve them." },
      { title: "Audit & certify", detail: "Internal audit, management review and readiness." },
    ],
    outcomes: [
      "Evidence of tested recovery capability for customers and regulators.",
      "A certificate from a certification body, where required.",
    ],
  },
  "iso-iec-20000-1": {
    foundation:
      "A service is valuable only if it is delivered reliably as agreed. ISO/IEC 20000-1 treats service management as a system: a service portfolio defines what is offered, agreements define what is promised, and integrated processes deliver, resolve, change and assure services, measured and improved against those promises.",
    structure: [
      { label: "Clauses 4–7 and 9–10", detail: "The common management-system requirements, including a service management plan." },
      { label: "Clause 8 — Operation", detail: "Service portfolio; relationship and agreement; supply and demand; service design, build and transition; resolution and fulfilment; and service assurance." },
      { label: "Other parts of the series", detail: "ISO/IEC 20000-1 is the only certifiable part; other parts of the ISO/IEC 20000 series give guidance on application and scope definition." },
    ],
    approach: [
      { title: "Service catalogue", detail: "Define services, components, owners and dependencies." },
      { title: "Agreements", detail: "Service levels, customer relationships and supplier contracts." },
      { title: "Process integration", detail: "Change, release, incident, request and problem processes working together." },
      { title: "Assurance", detail: "Capacity, availability, continuity and security of services." },
      { title: "Audit & certify", detail: "Internal audit, management review and readiness." },
    ],
    outcomes: [
      "A certificate demonstrating disciplined service delivery.",
      "Measured service levels that can be reported to customers.",
    ],
  },
  "pci-dss": {
    foundation:
      "PCI DSS protects one specific asset: payment account data. Its most important theoretical lever is scope. Every system that stores, processes or transmits that data — or can affect its security — is in scope, so reducing where card data flows and segmenting the environment shrinks the number of controls to implement and test. Controls are then layered so that one failure does not expose card data.",
    structure: [
      { label: "Twelve principal requirements", detail: "Network security controls, secure configurations, protection of stored data, encryption in transmission, malware protection, secure systems and software, access by business need, authentication, physical access, logging and monitoring, regular testing, and policies and programs." },
      { label: "Two approaches", detail: "The defined approach follows stated requirements and testing procedures. The customized approach allows alternative controls that meet the stated objective, with additional analysis." },
      { label: "Validation", detail: "Depending on entity type and transaction volume, validation is through a Report on Compliance by a Qualified Security Assessor or a Self-Assessment Questionnaire, with an Attestation of Compliance." },
      { label: "Edition note", detail: "The Council revises the standard, and some requirements have future effective dates. Confirm the current version." },
    ],
    approach: [
      { title: "Data-flow scoping", detail: "Map card data flows and define the cardholder data environment." },
      { title: "Scope reduction", detail: "Segmentation, tokenization or outsourcing where appropriate." },
      { title: "Gap assessment", detail: "Requirement-by-requirement testing against the current version." },
      { title: "Remediation", detail: "Technical and procedural fixes with evidence." },
      { title: "Validation readiness", detail: "Prepare for QSA assessment or self-assessment." },
    ],
    outcomes: [
      "An Attestation of Compliance for acquirers, payment brands and customers.",
      "A smaller, better-defended cardholder data environment.",
    ],
  },
  gdpr: {
    foundation:
      "The GDPR is principles-based. Personal data must be processed lawfully, fairly and transparently; for specified purposes; limited to what is necessary; kept accurate; stored no longer than needed; and secured. The accountability principle requires the controller to be able to demonstrate all of this. Each processing activity needs one of six lawful bases, and individuals have enforceable rights over their data.",
    structure: [
      { label: "Principles and lawful bases", detail: "The processing principles, the lawful bases for processing and the conditions for special categories of data." },
      { label: "Data subject rights", detail: "Transparency, access, rectification, erasure, restriction, portability, objection and rights related to automated decision-making." },
      { label: "Controller and processor duties", detail: "Data protection by design and default, processor contracts, records of processing, security, breach notification, DPIAs and data protection officers." },
      { label: "International transfers", detail: "Transfers outside the EU require an adequacy decision, appropriate safeguards such as standard contractual clauses, or a specific derogation." },
      { label: "Enforcement", detail: "Supervisory authorities can impose fines of up to €20 million or 4% of worldwide annual turnover, whichever is higher, for the most serious infringements." },
    ],
    approach: [
      { title: "Applicability & roles", detail: "Establish territorial scope, controller or processor status, and representative needs." },
      { title: "Records & bases", detail: "Build records of processing with lawful bases and retention." },
      { title: "Rights & notices", detail: "Notices, rights workflows and response timelines." },
      { title: "Risk & security", detail: "DPIAs, privacy by design and security of processing." },
      { title: "Transfers & breach", detail: "Transfer mechanisms and the 72-hour authority notification process." },
    ],
    outcomes: [
      "A demonstrable accountability record for customers and authorities.",
      "Contracts and transfer mechanisms that let EU customers work with you.",
    ],
  },
  "nist-ai-rmf": {
    foundation:
      "The AI RMF treats AI risk as socio-technical: harms arise from the interaction of technology, people and context, not from models alone. It defines the characteristics of trustworthy AI — valid and reliable; safe; secure and resilient; accountable and transparent; explainable and interpretable; privacy-enhanced; and fair with harmful bias managed — and offers practices to pursue them in proportion to risk.",
    structure: [
      { label: "Govern", detail: "A cross-cutting function: culture, policies, accountability and oversight for AI risk." },
      { label: "Map", detail: "Establish context: purposes, users, impacts and limitations of each AI system." },
      { label: "Measure", detail: "Analyze, assess and track AI risks and trustworthiness characteristics." },
      { label: "Manage", detail: "Prioritize and treat risks, then monitor and respond over time." },
      { label: "Profiles & playbook", detail: "Profiles adapt the framework to use cases, including a generative-AI profile. A companion playbook suggests actions." },
    ],
    approach: [
      { title: "Current profile", detail: "Assess today's practices against the four functions." },
      { title: "Target profile", detail: "Set the desired state for your AI use and risk tolerance." },
      { title: "Map systems", detail: "Inventory AI systems with context and impacts." },
      { title: "Measure & manage", detail: "Metrics, testing and treatment plans proportionate to risk." },
    ],
    outcomes: [
      "A documented, framework-aligned AI risk program. There is no certification against the AI RMF.",
      "A practical complement to an ISO/IEC 42001 management system.",
    ],
  },
  "iso-31000": {
    foundation:
      "ISO 31000 defines risk as the effect of uncertainty on objectives — which can be positive as well as negative. Risk management exists to create and protect value. The standard pairs principles (integrated, structured and comprehensive, customized, inclusive, dynamic, based on the best available information, attentive to human and cultural factors, and continually improved) with a framework anchored in leadership commitment.",
    structure: [
      { label: "Principles", detail: "The characteristics of effective risk management, centred on value creation and protection." },
      { label: "Framework", detail: "Leadership and commitment, integration, design, implementation, evaluation and improvement." },
      { label: "Process", detail: "Communication and consultation; scope, context and criteria; risk identification, analysis and evaluation; treatment; monitoring and review; recording and reporting." },
    ],
    approach: [
      { title: "Criteria", detail: "Agree risk criteria and appetite with leadership." },
      { title: "Integrate", detail: "Embed the process into planning and decision-making." },
      { title: "Assess & treat", detail: "Run consistent assessments across risk types." },
      { title: "Report & improve", detail: "Regular reporting and review of the framework itself." },
    ],
    outcomes: [
      "A common risk language that certifiable standards can share.",
      "Guidance-based maturity. ISO 31000 itself is not certified.",
    ],
  },
};

/** Brief (context, applicability, scope) merged with its domain depth file. */
function fromBrief(slug: string): EntryDetail {
  const brief = ENTRY_BRIEFS[slug];
  const depth = EXTENDED_DEPTH[slug];
  if (!depth) return brief;
  const { moreFocus = [], ...rest } = depth;
  return { ...brief, ...rest, keyFocus: [...brief.keyFocus, ...moreFocus] };
}

/** Full details for every catalogue entry. */
export const ENTRY_DETAILS: Record<string, EntryDetail> = {
  ...Object.fromEntries(Object.keys(ENTRY_BRIEFS).map((slug) => [slug, fromBrief(slug)])),
  ...Object.fromEntries(Object.entries(BASE).map(([slug, base]) => [slug, { ...base, ...DEPTH[slug] }])),
};

/** Slugs that carry full first-principles depth. */
export const DEEP_ENTRY_SLUGS = [
  ...Object.keys(DEPTH),
  ...Object.keys(EXTENDED_DEPTH).filter((slug) => ENTRY_BRIEFS[slug] && !DEPTH[slug]),
];
