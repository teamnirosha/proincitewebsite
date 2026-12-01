import type { EntryDepth } from "./types";

export const SECURITY_DEPTH: Record<string, EntryDepth> = {
  "iso-iec-27032": {
    foundation:
      "Internet security is a shared-responsibility problem: no single organization controls the networks, platforms and users that a connected service depends on. ISO/IEC 27032 therefore starts from the stakeholders rather than from one organization's perimeter, asking who can influence a given Internet risk and how they should coordinate. Its premise is that controls work better when parties exchange threat information and agree who acts on what, instead of each defending in isolation. Because it is guidance, it shapes how an existing management system treats Internet-facing risk rather than creating a separate audit target.",
    structure: [
      { label: "Stakeholders and assets", detail: "Who takes part in Internet services, from consumers and organizations to service providers, and which of their assets are exposed." },
      { label: "Internet threats", detail: "The categories of attack and misuse that arise from interconnection, such as social engineering, malware and compromised infrastructure." },
      { label: "Controls", detail: "Guidance on application, endpoint, server and organizational controls suited to Internet-facing environments." },
      { label: "Coordination and information sharing", detail: "How stakeholders can set up policies, roles and methods to exchange security information and respond together." },
    ],
    deliverables: [
      "Internet-facing asset and stakeholder map showing shared responsibilities",
      "Threat scenario register for connected services",
      "Information-sharing policy and partner coordination agreements",
      "Control gap notes cross-referenced to ISO/IEC 27001 Annex A and ISO/IEC 27002",
      "Updated risk treatment entries within the existing ISMS",
    ],
    approach: [
      { title: "Map the ecosystem", detail: "Identify each Internet-facing service, the partners it relies on and who owns which part of the risk." },
      { title: "Model threats", detail: "Build realistic Internet threat scenarios for those services using the guidance's threat categories." },
      { title: "Compare controls", detail: "Review application, endpoint and organizational controls against the guidance and note gaps." },
      { title: "Agree coordination", detail: "Set up information-sharing and joint-response arrangements with the stakeholders that share each risk." },
      { title: "Feed the ISMS", detail: "Record decisions as risk treatments in the ISO/IEC 27001 system so they are audited through that route." },
    ],
    outcomes: [
      "A threat-aware set of Internet security controls that can be evidenced inside an ISO/IEC 27001 audit.",
      "Documented coordination with partners who share responsibility for connected services. ISO/IEC 27032 itself offers no certificate.",
    ],
    moreFocus: [
      "Aligning Internet-facing incident response with partners and service providers before an event occurs.",
    ],
  },
  cobit: {
    foundation:
      "COBIT rests on the idea that technology must be governed like any other enterprise resource: the board sets direction and monitors results, while management plans, builds, runs and checks the work. Keeping those two roles distinct prevents IT from marking its own homework. Because no two enterprises have the same strategy, risk profile or sourcing model, COBIT asks the organization to tailor its governance system using design factors instead of adopting a single fixed template. Its goals cascade links stakeholder needs to enterprise goals, alignment goals and finally to the governance and management objectives that deliver them.",
    structure: [
      { label: "Governance domain (EDM)", detail: "Evaluate, Direct and Monitor objectives through which the governing body sets direction and oversees technology." },
      { label: "Management domains (APO, BAI, DSS, MEA)", detail: "Align, Plan and Organize; Build, Acquire and Implement; Deliver, Service and Support; and Monitor, Evaluate and Assess." },
      { label: "Governance system components", detail: "Processes, organizational structures, policies, information, culture, skills and supporting services that together make an objective work." },
      { label: "Design factors", detail: "Inputs such as enterprise strategy, risk profile, threat landscape and sourcing model used to prioritize objectives." },
      { label: "Performance management", detail: "Capability levels for processes and maturity levels for focus areas, based on a CMMI-style scale. Confirm the current edition with ISACA." },
    ],
    deliverables: [
      "Goals cascade linking stakeholder drivers to prioritized COBIT objectives",
      "Design-factor analysis and tailored governance system blueprint",
      "Process capability assessment with target levels",
      "RACI charts for governance and management roles",
      "IT governance roadmap and board-level performance dashboard",
    ],
    approach: [
      { title: "Understand drivers", detail: "Capture enterprise strategy, pain points and stakeholder needs that technology governance must serve." },
      { title: "Tailor the system", detail: "Apply design factors to decide which governance and management objectives matter most." },
      { title: "Assess capability", detail: "Rate priority processes against capability levels and agree realistic targets." },
      { title: "Plan improvement", detail: "Build a phased roadmap covering processes, roles, policies and information flows." },
      { title: "Monitor value", detail: "Report progress and performance to the board and adjust priorities as conditions change." },
    ],
    outcomes: [
      "A tailored, documented IT governance system the board can direct and monitor. COBIT is a framework, so there is no organizational certificate.",
      "A shared objective set that IT audit, risk and management can use for planning and assurance.",
      "Capability ratings that show where technology processes stand and what improvement is planned.",
    ],
  },
  hitrust: {
    foundation:
      "Healthcare organizations face overlapping demands from HIPAA, NIST, ISO and many contracts, and answering each separately wastes effort and produces inconsistent evidence. HITRUST's premise is assess once, report many: map those authoritative sources into one harmonized control framework and test it once to a known level of rigour. Assurance levels rise with scope and depth, so a lower-risk vendor can use a lighter assessment while high-risk relationships call for the most rigorous one. Independence comes from separating roles: the organization prepares, an authorized External Assessor tests, and HITRUST quality-reviews the work before deciding on certification.",
    structure: [
      { label: "HITRUST CSF", detail: "The harmonized control framework that maps requirements from authoritative sources into control references and implementation levels." },
      { label: "e1 assessment", detail: "An essentials-level assessment of foundational cybersecurity practices for lower-risk situations." },
      { label: "i1 assessment", detail: "An implemented-level assessment of a broader, threat-informed control set tested for implementation." },
      { label: "r2 assessment", detail: "A risk-based, tailored assessment that also evaluates maturity, used where customers expect the highest assurance." },
      { label: "Assessment platform and QA", detail: "Scoping, evidence and scoring run through HITRUST's platform, followed by HITRUST quality assurance review before any certification decision." },
    ],
    deliverables: [
      "Assessment scope definition covering systems, locations and in-scope services",
      "Control mapping from existing ISO, SOC or NIST evidence to CSF requirements",
      "Policies, procedures and implementation evidence organized per requirement",
      "Readiness gap report with scoring against the chosen assessment type",
      "Corrective action plans for gaps identified during validation",
    ],
    approach: [
      { title: "Pick the assessment", detail: "Match e1, i1 or r2 to customer and contract expectations, confirming current HITRUST rules." },
      { title: "Scope and map", detail: "Define in-scope systems and map existing controls and evidence to the CSF requirements generated for that scope." },
      { title: "Readiness", detail: "Self-score, close gaps and organize evidence before the External Assessor begins testing." },
      { title: "Validated assessment", detail: "An authorized External Assessor tests controls and submits results through the HITRUST platform." },
      { title: "QA and maintain", detail: "Respond to HITRUST quality review, work through corrective action plans and plan interim or renewal activity." },
    ],
    outcomes: [
      "A HITRUST certification, where HITRUST's quality review supports one, that customers can rely on in place of bespoke questionnaires.",
      "A harmonized control set that demonstrates alignment with HIPAA, NIST and ISO references at the same time.",
      "Tracked corrective action plans that show continued maturation between assessments.",
    ],
  },
  cmmc: {
    foundation:
      "The US Department of Defense found that self-attested compliance with contract security clauses did not reliably protect sensitive information across a supply chain of many thousands of companies. CMMC adds verification proportionate to the sensitivity of what a contractor handles: basic safeguarding for Federal Contract Information, NIST SP 800-171 for Controlled Unclassified Information, and enhanced protections against advanced threats at the top level. It does not invent new controls; it checks implementation of established NIST requirements. Because the requirement flows through contracts, the level a company needs is decided by the work it bids on, not by its own preference.",
    structure: [
      { label: "Level 1", detail: "Basic safeguarding of FCI, verified through an annual self-assessment and affirmation." },
      { label: "Level 2", detail: "Protection of CUI aligned to NIST SP 800-171, verified by self-assessment or a C3PAO assessment depending on the contract." },
      { label: "Level 3", detail: "Selected NIST SP 800-172 requirements for the most sensitive programs, assessed by government assessors after Level 2 certification." },
      { label: "Scoping and asset categories", detail: "Rules for classifying assets that process, store or transmit FCI or CUI, including security protection assets and external service providers." },
      { label: "POA&M and affirmation", detail: "Limited conditions under which open items may be tracked in a plan of action, plus an affirming official's attestation. Confirm current program rules." },
    ],
    deliverables: [
      "CUI and FCI data-flow diagrams with an asset inventory by CMMC category",
      "System Security Plan describing how each requirement is met",
      "Policies and procedures for the applicable security domains",
      "Self-assessment results and score submitted to the government system of record",
      "Plan of action and milestones for any permitted open items",
      "Evidence binder organized by requirement and assessment objective",
    ],
    approach: [
      { title: "Read the contract", detail: "Confirm the level and assessment type required by the solicitation or contract clauses." },
      { title: "Scope the enclave", detail: "Trace where FCI or CUI flows and decide whether to protect the whole network or a segregated enclave." },
      { title: "Implement and document", detail: "Close gaps against NIST SP 800-171 and write the System Security Plan and supporting evidence." },
      { title: "Mock assessment", detail: "Test each assessment objective the way a C3PAO would and fix weaknesses before booking." },
      { title: "Assess and sustain", detail: "Complete the self-assessment or C3PAO assessment, submit affirmations and keep controls operating between cycles." },
    ],
    outcomes: [
      "A CMMC status at the required level, obtained through self-assessment, an authorized C3PAO or government assessment as the contract requires.",
      "A defensible System Security Plan and evidence set that supports contract eligibility and flow-down to subcontractors.",
      "Reduced exposure to contract and False Claims Act risk from inaccurate security representations.",
    ],
  },
  "csa-star": {
    foundation:
      "Cloud customers kept sending providers long, slightly different security questionnaires, and providers answered them inconsistently. CSA STAR addresses this with transparency: publish one standardized answer set based on a cloud-specific control matrix, then let customers read it from a public registry. Assurance is layered, so a provider can start with self-disclosure and add independent audit when customers need more confidence. Rather than creating a new audit regime, Level 2 rides on ISO/IEC 27001 certification or a SOC 2 examination that providers often already have.",
    structure: [
      { label: "Cloud Controls Matrix (CCM)", detail: "A cloud-specific control framework organized into domains, with mappings to other standards. Confirm the current CCM version." },
      { label: "CAIQ", detail: "The Consensus Assessments Initiative Questionnaire, a yes-or-no question set aligned to CCM controls." },
      { label: "Level 1: self-assessment", detail: "The provider publishes its completed CAIQ or CCM self-assessment to the STAR Registry." },
      { label: "Level 2: third-party audit", detail: "STAR Certification alongside an ISO/IEC 27001 audit, or STAR Attestation alongside a SOC 2 examination." },
      { label: "STAR Registry", detail: "The public listing where customers check a provider's submissions and assurance level." },
    ],
    deliverables: [
      "Completed CAIQ aligned to the current CCM version",
      "CCM control mapping to existing ISO/IEC 27001 or SOC 2 controls",
      "Shared-responsibility description for each cloud service in scope",
      "STAR Registry submission and publication record",
      "Evidence set prepared for STAR Certification or STAR Attestation auditors",
    ],
    approach: [
      { title: "Define services", detail: "Decide which cloud services and environments the STAR listing will cover." },
      { title: "Self-assess", detail: "Answer the CAIQ honestly against the current CCM and note where controls are partial." },
      { title: "Publish Level 1", detail: "Submit the self-assessment to the STAR Registry so customers can rely on it." },
      { title: "Choose Level 2 route", detail: "Align with your existing ISO/IEC 27001 certification body or SOC 2 auditor for the CCM-based audit." },
      { title: "Keep current", detail: "Update the registry entry when services, controls or the CCM version change." },
    ],
    outcomes: [
      "A public STAR Registry entry that answers common customer security questions in one place.",
      "At Level 2, independent STAR Certification or STAR Attestation issued through the accredited auditor, not by the provider itself.",
    ],
    moreFocus: [
      "Describing the split of control responsibility between provider and customer for each service.",
    ],
  },
  "tx-ramp": {
    foundation:
      "Public agencies increasingly run on cloud products they did not build, and each agency vetting each vendor separately is slow and uneven. TX-RAMP gives Texas a single, statewide basis for accepting cloud services, scaled to how sensitive the agency's data is. Its logic mirrors FedRAMP: define a baseline of controls, review the provider's evidence once, and let many agencies rely on the outcome. Continuous monitoring follows the decision, because a cloud product's risk changes as it is updated.",
    structure: [
      { label: "Certification levels", detail: "Levels tied to data sensitivity, with higher levels requiring more controls. Confirm current level definitions with Texas DIR." },
      { label: "Control baseline", detail: "Security controls drawn from NIST-based baselines that the provider must document and evidence." },
      { label: "Assessment and review", detail: "Provider documentation and supporting evidence are reviewed by DIR before a status decision." },
      { label: "Reciprocity", detail: "Existing authorizations such as FedRAMP may support or streamline the review where DIR accepts them." },
      { label: "Continuous monitoring", detail: "Ongoing obligations to report changes, vulnerabilities and incidents after certification." },
    ],
    deliverables: [
      "Data classification analysis supporting the target TX-RAMP level",
      "Control implementation statements for the required baseline",
      "Supporting evidence such as SOC 2, ISO/IEC 27001 or FedRAMP packages where accepted",
      "Vulnerability scan and remediation records",
      "Continuous monitoring and change-notification procedure",
    ],
    approach: [
      { title: "Confirm the requirement", detail: "Work with the agency customer to establish the level its data and use case need." },
      { title: "Gap the baseline", detail: "Compare current controls with the TX-RAMP baseline for that level and close gaps." },
      { title: "Assemble the package", detail: "Write control statements and gather evidence, reusing accepted existing assurance." },
      { title: "Submit and respond", detail: "Submit through DIR's process and answer reviewer questions promptly." },
      { title: "Monitor continuously", detail: "Run scanning, change reporting and annual obligations to keep the status current." },
    ],
    outcomes: [
      "A TX-RAMP certification status, decided by Texas DIR, that lets Texas agencies procure the cloud product.",
      "A documented, NIST-based control package reusable for other public-sector security reviews.",
    ],
  },
  vapt: {
    foundation:
      "Controls that look sound on paper can still fail in combination, so security needs adversarial evidence as well as documentation. Vulnerability assessment answers the question of what known weaknesses exist; penetration testing answers whether an attacker could chain them into real harm. Testing is only as useful as its scope and threat model, which is why rules of engagement and a defined perspective come first. Retesting closes the loop, turning a report into verified risk reduction rather than a list of findings.",
    structure: [
      { label: "Scoping and threat model", detail: "Targets, attacker perspective, business-critical assets and what success for an attacker would look like." },
      { label: "Rules of engagement", detail: "Written authorization, test windows, exclusions, data handling and escalation contacts." },
      { label: "Vulnerability assessment", detail: "Automated and manual discovery of known weaknesses and misconfigurations across the agreed scope." },
      { label: "Penetration testing", detail: "Controlled exploitation to demonstrate attack paths, privilege escalation and impact, guided by methods such as OWASP testing guides." },
      { label: "Reporting and retest", detail: "Risk-rated findings with evidence and remediation advice, followed by verification of fixes." },
    ],
    deliverables: [
      "Signed scope and rules-of-engagement document",
      "Executive summary of risk and attack paths for leadership",
      "Technical findings report with reproduction steps and evidence",
      "Prioritized remediation plan mapped to owners",
      "Retest report confirming closed and open findings",
    ],
    approach: [
      { title: "Scope", detail: "Agree targets, perspective (black, grey or white box), exclusions and authorization." },
      { title: "Discover", detail: "Enumerate assets and known vulnerabilities across applications, networks and cloud." },
      { title: "Exploit safely", detail: "Attempt controlled exploitation to confirm real impact without disrupting operations." },
      { title: "Report", detail: "Deliver risk-ranked findings with business context and practical fixes." },
      { title: "Retest", detail: "Verify remediation and record residual risk before audits or releases." },
    ],
    outcomes: [
      "Independent evidence of tested security that auditors and customers can review. VAPT is a service and confers no certification.",
      "A verified reduction in exploitable weaknesses, documented through retesting.",
      "Test records that support ISO/IEC 27001, SOC 2, PCI DSS or regulator testing expectations.",
    ],
  },
  "independent-security-audits": {
    foundation:
      "Management cannot rely only on the people who operate a control to tell them whether it works; an independent view reduces bias and blind spots. An audit is a disciplined way to compare evidence against agreed criteria and report the gap honestly. The principles in ISO 19011 (integrity, fair presentation, due professional care, confidentiality, independence and an evidence-based approach) exist so that findings can be trusted by people who were not in the room. Sampling makes audits efficient, which is why scope and risk must drive what is examined.",
    structure: [
      { label: "Audit programme", detail: "The set of audits planned over a period, prioritized by risk and stakeholder needs." },
      { label: "Objective, criteria and scope", detail: "What the audit must conclude, the yardstick used and the boundaries of what is examined." },
      { label: "Fieldwork", detail: "Document review, interviews, observation and sampling to gather objective evidence." },
      { label: "Findings and conclusions", detail: "Graded nonconformities, observations and opportunities, with an overall conclusion against the objective." },
      { label: "Follow-up", detail: "Verification that corrective actions address root cause and are effective." },
    ],
    deliverables: [
      "Audit plan stating objective, criteria, scope and sampling approach",
      "Audit checklists and evidence log",
      "Audit report with graded findings and conclusions",
      "Corrective action register with owners and due dates",
      "Follow-up verification memo",
    ],
    approach: [
      { title: "Agree the mandate", detail: "Confirm objective, criteria, scope and independence with the audit sponsor." },
      { title: "Plan", detail: "Assess risk, design sampling and schedule interviews and evidence requests." },
      { title: "Fieldwork", detail: "Collect and test evidence, discussing emerging issues with process owners." },
      { title: "Report", detail: "Present graded findings and a clear conclusion to management." },
      { title: "Verify closure", detail: "Check corrective actions and confirm effectiveness before closing findings." },
    ],
    outcomes: [
      "An objective, evidence-based view of control effectiveness for management, audit committees or procurement.",
      "Readiness evidence ahead of certification or regulatory audits. These audits inform decisions; they do not grant certification.",
    ],
  },
  vciso: {
    foundation:
      "Security risk is a business risk, so someone must own it at leadership level, balance it against growth and explain it to the board and customers. Many organizations need that judgment before they can justify a full-time executive. A virtual CISO supplies senior security leadership on a fractional basis while internal staff execute day to day. The model works only when accountability is clear: the vCISO advises and steers, but risk acceptance remains with the organization's own leadership.",
    structure: [
      { label: "Strategy and risk", detail: "Security strategy, risk register and risk appetite agreed with leadership." },
      { label: "Governance and policy", detail: "Policy framework, roles, committees and oversight of compliance programs." },
      { label: "Program delivery", detail: "Control roadmap, budget priorities and oversight of internal teams and vendors." },
      { label: "Reporting", detail: "Metrics and narrative for executives, boards, customers and auditors." },
      { label: "Resilience", detail: "Incident response readiness, tabletop exercises and crisis communication." },
    ],
    deliverables: [
      "Security strategy and multi-quarter roadmap",
      "Enterprise security risk register with owners",
      "Policy set and governance charter",
      "Board and executive security reporting pack",
      "Incident response plan and exercise reports",
    ],
    approach: [
      { title: "Baseline", detail: "Assess current posture, obligations and stakeholder expectations." },
      { title: "Set direction", detail: "Agree risk appetite, priorities and decision rights with leadership." },
      { title: "Build the program", detail: "Establish policies, roles and a funded control roadmap." },
      { title: "Operate and report", detail: "Run governance forums and report progress and risk regularly." },
      { title: "Handover or scale", detail: "Develop internal capability and plan the transition to an in-house leader when justified." },
    ],
    outcomes: [
      "Named, accountable security leadership and a governed program that customers and auditors can examine.",
      "Clear board-level visibility of security risk and investment decisions.",
      "A security program ready to support certification or attestation efforts run with independent bodies.",
    ],
  },
};
