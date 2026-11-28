/**
 * Subject-specific descriptive details for key standards and frameworks.
 * Strictly factual, non-promotional, and aligned to each entry's actual
 * classification (certifiable standard, guidance, attestation, or law).
 */
export interface EntryDetail {
  context: string;
  whoItsFor: string;
  keyFocus: string[];
  deliverables: string[];
}

export const ENTRY_DETAILS: Record<string, EntryDetail> = {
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
};
