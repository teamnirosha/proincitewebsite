import type { EntryDepth } from "./types";

export const INDIA_REGULATORY_DEPTH: Record<string, EntryDepth> = {
  "uidai-audits": {
    foundation:
      "Aadhaar authentication lets an entity confirm a resident's identity against a central database, so every participant that touches the request becomes part of a shared trust chain. A single weak link (an unencrypted vault, a reused key, a missing consent record) exposes identity data that cannot be reissued like a password. UIDAI therefore controls who may connect, what each role may store, and how often compliance is independently checked. The audit regime exists to give the authority ongoing evidence that each link still meets its specifications.",
    structure: [
      { label: "Statutory base", detail: "The Aadhaar Act and the regulations made under it set the legal duties for requesting entities and agencies." },
      { label: "Ecosystem roles", detail: "AUAs request authentication, KUAs additionally receive e-KYC data, and ASAs provide the secure network path to UIDAI." },
      { label: "Specifications & circulars", detail: "UIDAI technical specifications, security guidelines and circulars define encryption, vault, logging and device requirements; confirm the versions currently in force." },
      { label: "Agreements", detail: "Each entity's agreement with UIDAI binds it to those specifications and to audit and reporting obligations." },
      { label: "Periodic audit", detail: "Information security and process audits are performed by auditors meeting UIDAI's eligibility criteria, with reports submitted as UIDAI directs." },
    ],
    deliverables: [
      "Applicability matrix mapping current UIDAI circulars to AUA, KUA or ASA obligations",
      "Aadhaar Data Vault design, key-management procedure and HSM configuration evidence",
      "Consent capture records and authentication transaction log retention procedure",
      "Sub-AUA and vendor oversight register with contractual flow-down clauses",
      "Audit evidence pack and corrective action tracker for the periodic compliance audit",
    ],
    approach: [
      { title: "Confirm role and rules", detail: "Establish whether you act as AUA, KUA, sub-AUA or ASA and collect the specifications and circulars that apply to that role." },
      { title: "Trace the data", detail: "Map where Aadhaar numbers, demographic data and e-KYC responses enter, are stored, masked and purged." },
      { title: "Test the controls", detail: "Check vault segregation, encryption, key custody, device certification and log retention against the specifications." },
      { title: "Close gaps", detail: "Remediate findings with owners and dates, and update procedures and contracts with sub-AUAs and vendors." },
      { title: "Support the audit", detail: "Assemble evidence for the eligible auditor and track any audit observations to verified closure." },
    ],
    outcomes: [
      "An evidence-backed readiness position for the periodic UIDAI compliance audit.",
      "Audit reports prepared by eligible auditors, which UIDAI uses to judge continued access; this is regulatory compliance, not a certification.",
      "Clear accountability for Aadhaar data across internal teams and connected agencies.",
    ],
  },
  "rbi-audits": {
    foundation:
      "Banks and other regulated entities run on technology, so a failure in IT governance can become a failure in depositor protection or payment stability. RBI's approach is to hold the board accountable for IT and cyber risk, then require layered controls and independent assurance beneath it. The logic follows the three lines model: management owns controls, risk and compliance functions oversee them, and information systems audit gives the board an independent view. Expectations scale with the entity's size and type, which is why scoping starts from the directions that apply to your licence.",
    structure: [
      { label: "Master directions", detail: "Consolidated directions on IT governance, risk, controls and assurance practices set the baseline; confirm the current version for your entity type." },
      { label: "Governance layer", detail: "Board-level oversight, an IT strategy committee or equivalent, and defined senior roles for IT and information security." },
      { label: "Control domains", detail: "Information security, cyber resilience, change and incident management, business continuity and data protection." },
      { label: "Outsourcing & third parties", detail: "Separate directions govern outsourcing of IT services and cloud use, keeping accountability with the regulated entity." },
      { label: "Assurance", detail: "Periodic information systems audit with findings reported to the board or audit committee and to RBI where required." },
    ],
    deliverables: [
      "Regulatory applicability register linking master directions and circulars to control owners",
      "Board-approved IT, information security and cyber crisis management policies",
      "Risk-based IS audit plan, working papers and audit report for the audit committee",
      "Outsourcing and cloud risk assessments with exit plans for material arrangements",
      "Remediation tracker with board reporting on open observations",
    ],
    approach: [
      { title: "Scope by licence", detail: "Identify the directions, circulars and thresholds that apply to your category of regulated entity." },
      { title: "Map controls", detail: "Link each requirement to an existing policy, process and control owner, and mark the gaps." },
      { title: "Audit on risk", detail: "Plan IS audit coverage by risk, test design and operating effectiveness, and grade observations." },
      { title: "Report upward", detail: "Present findings and remediation plans to the audit committee and board in the form RBI expects." },
      { title: "Track to closure", detail: "Verify remediation and keep evidence ready for supervisory inspection." },
    ],
    outcomes: [
      "A documented compliance position against the RBI directions that apply to your entity.",
      "Board and audit committee reporting that shows oversight of IT and cyber risk.",
      "Inspection-ready evidence; RBI supervises compliance and does not certify it.",
    ],
  },
  "sebi-audits": {
    foundation:
      "Securities markets depend on continuous, fair access to trading, settlement and investor records, so a cyber incident at one participant can ripple across the market. SEBI's framework treats cyber resilience as a capability to identify, protect, detect, respond and recover, not only as a set of preventive controls. Requirements are graded by entity category, because a market infrastructure institution carries more systemic risk than a small intermediary. Periodic audits by qualified auditors give SEBI and the market infrastructure institutions independent evidence that controls work.",
    structure: [
      { label: "CSCRF", detail: "The Cybersecurity and Cyber Resilience Framework consolidates earlier circulars into one set of expectations; confirm the current version and any amendments." },
      { label: "Entity categorization", detail: "Regulated entities are categorized, and the category determines which standards and evidence apply." },
      { label: "Resilience functions", detail: "Governance, identification, protection, detection, response and recovery, including security operations and monitoring." },
      { label: "System audit", detail: "Separate system audit requirements cover trading, settlement and related systems, with reports submitted to SEBI or the relevant market infrastructure institution." },
      { label: "Timelines", detail: "Compliance and submission dates are set in SEBI circulars and should be confirmed for each cycle." },
    ],
    deliverables: [
      "CSCRF categorization note and requirement applicability matrix",
      "Board-approved cybersecurity and cyber resilience policy with defined roles",
      "Security operations, monitoring and incident response runbooks",
      "Cyber audit and system audit reports with management responses",
      "Compliance submission pack and remediation tracker aligned to circular timelines",
    ],
    approach: [
      { title: "Categorize", detail: "Confirm the entity's CSCRF category and list the standards and evidence that follow from it." },
      { title: "Gap assess", detail: "Compare governance, monitoring and recovery practice against the applicable requirements." },
      { title: "Strengthen operations", detail: "Close gaps in logging, monitoring, incident response and recovery testing." },
      { title: "Audit and submit", detail: "Support the qualified auditor's fieldwork and prepare submissions in the required format." },
      { title: "Sustain", detail: "Track new circulars and re-test controls before the next audit cycle." },
    ],
    outcomes: [
      "Audit reports from qualified auditors, submitted as SEBI or the market infrastructure institution requires.",
      "A cyber resilience program proportionate to the entity's category.",
      "Regulatory compliance readiness; SEBI does not issue a certification for CSCRF.",
    ],
  },
  "irdai-audits": {
    foundation:
      "Insurers hold sensitive health, financial and identity data for long periods, and policyholders rely on them years after a policy is sold. IRDAI's guidelines put a board-approved information security program and a designated CISO at the centre, so someone senior is accountable for the risk. Mandatory incident reporting gives the regulator early sight of threats across the sector. Periodic audits then test whether the documented program is what actually operates.",
    structure: [
      { label: "Guidelines & circulars", detail: "IRDAI information and cybersecurity guidelines set the requirements and are updated by circular; confirm the version in force." },
      { label: "Governance", detail: "Board approval of the program, an information security committee and a designated CISO with defined responsibilities." },
      { label: "Control requirements", detail: "Data classification, access control, application and cloud security, third-party risk and business continuity." },
      { label: "Incident reporting", detail: "Defined timelines for reporting cyber incidents to IRDAI and, where applicable, to CERT-In." },
      { label: "Audit cycle", detail: "Periodic compliance audits by auditors meeting IRDAI's criteria, with findings reported to the board and regulator as required." },
    ],
    deliverables: [
      "Gap assessment against the IRDAI guidelines currently in force",
      "Board-approved information security policy and CISO charter",
      "Incident classification and reporting procedure with regulator contact workflow",
      "Third-party and outsourcing security assessments for intermediaries and vendors",
      "Audit evidence pack and closure tracker for audit observations",
    ],
    approach: [
      { title: "Baseline", detail: "Collect current guidelines and circulars and confirm which apply to the insurer or intermediary." },
      { title: "Assess", detail: "Review governance, controls and incident processes against each requirement." },
      { title: "Remediate", detail: "Prioritize gaps by risk and assign owners, including vendor-held controls." },
      { title: "Rehearse reporting", detail: "Test incident classification and reporting timelines through a tabletop exercise." },
      { title: "Prepare for audit", detail: "Organize evidence for the auditor and track observations to closure." },
    ],
    outcomes: [
      "A defensible compliance position against current IRDAI guidelines.",
      "Tested incident reporting that meets regulator timelines.",
      "Audit reports that support board and regulator oversight; compliance, not certification.",
    ],
  },
  "nabard-audits": {
    foundation:
      "Rural and cooperative banks serve customers who often have few alternatives, yet many run on shared infrastructure with limited in-house security staff. NABARD's supervisory role is to raise a consistent cybersecurity floor across these banks under powers delegated by RBI. Because a sponsor bank or technology provider may operate the core system, accountability must be split clearly: the bank stays responsible even where a vendor performs the control. Audits give the board and supervisor evidence that each responsibility is actually met.",
    structure: [
      { label: "Supervisory mandate", detail: "NABARD supervises regional rural banks and state and district central cooperative banks under RBI-delegated powers." },
      { label: "Cybersecurity framework", detail: "NABARD circulars set baseline and graded cybersecurity controls; confirm the current framework and any updates." },
      { label: "Shared-service model", detail: "Core banking, ATM switch and data-centre services are often provided by a sponsor bank or vendor, which shapes control ownership." },
      { label: "Assurance activities", detail: "Information systems audit and VAPT with documented remediation." },
      { label: "Board reporting", detail: "Periodic reporting of cyber posture and audit findings to the bank's board." },
    ],
    deliverables: [
      "Responsibility matrix separating bank, sponsor bank and vendor control ownership",
      "Cybersecurity policy and crisis management plan approved by the board",
      "IS audit report and VAPT report with risk-ranked findings",
      "Remediation evidence and retest confirmation",
      "Board cyber posture report summarizing open risks and progress",
    ],
    approach: [
      { title: "Map responsibilities", detail: "Document which controls the bank, sponsor bank and each vendor operate." },
      { title: "Align to circulars", detail: "Map current NABARD cybersecurity requirements to those owners." },
      { title: "Audit and test", detail: "Perform IS audit and VAPT across bank-operated and vendor-operated components." },
      { title: "Remediate and retest", detail: "Agree fixes with internal teams and vendors, then confirm through retesting." },
      { title: "Report to the board", detail: "Present posture, findings and progress in a format the supervisor can review." },
    ],
    outcomes: [
      "Audit and VAPT evidence that supports NABARD supervisory review.",
      "A clear split of control accountability across shared technology services.",
      "Board-level visibility of cybersecurity posture; supervisory compliance, not certification.",
    ],
  },
  "npci-audits": {
    foundation:
      "Retail payment systems such as UPI and IMPS connect many banks and apps in real time, so one compromised participant can disrupt trust for everyone. NPCI governs this network through participation agreements and procedural guidelines rather than statute, with RBI overseeing NPCI as a payment system operator. Members accept security, data storage and process obligations as a condition of access. Periodic audits are the mechanism NPCI uses to confirm each participant still meets those conditions.",
    structure: [
      { label: "Participation agreements", detail: "Contracts between NPCI and members bind them to the product's procedural guidelines." },
      { label: "Product guidelines", detail: "Each system, such as UPI, IMPS or RuPay, has its own operating and security requirements." },
      { label: "Circulars", detail: "NPCI circulars update requirements and define audit scope, auditor criteria and timelines; confirm the current ones." },
      { label: "Data requirements", detail: "Payment-data storage and handling rules, including RBI's payment data localization direction." },
      { label: "Audit & remediation", detail: "Periodic system, security and process audits with remediation tracked against NPCI timelines." },
    ],
    deliverables: [
      "Applicability map of NPCI products, guidelines and circulars for the participant",
      "Payment data flow diagram showing storage locations and controls",
      "Security control evidence for apps, APIs, switches and integrations",
      "Audit report prepared to the scope and format NPCI specifies",
      "Remediation plan with status reporting against NPCI deadlines",
    ],
    approach: [
      { title: "Identify obligations", detail: "List the NPCI products you participate in and the guidelines and circulars that apply." },
      { title: "Trace payment data", detail: "Map where transaction and customer data is processed and stored, including third-party apps." },
      { title: "Test controls", detail: "Assess security, storage and process controls against the defined audit scope." },
      { title: "Report", detail: "Prepare findings and evidence in the required format for submission." },
      { title: "Remediate on time", detail: "Close findings within NPCI timelines and retain proof of closure." },
    ],
    outcomes: [
      "Audit evidence that supports continued participation in NPCI systems.",
      "Documented control over payment data storage and flows.",
      "Contractual and regulatory compliance readiness; NPCI audits are not a certification.",
    ],
  },
};
