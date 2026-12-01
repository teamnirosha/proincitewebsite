import type { EntryDepth } from "./types";

export const SECTOR_DEPTH: Record<string, EntryDepth> = {
  "iso-13485": {
    foundation:
      "A medical device can harm a patient long after it leaves the factory, and its safety depends on decisions made at design, supplier and production stages. ISO 13485 therefore treats the quality system as a regulatory instrument first: its aim is consistent, safe and effective devices that meet legal requirements, not customer satisfaction or continual improvement for its own sake. Risk management runs through product realization, every record must allow a device to be traced back to its inputs, and processes whose output cannot be fully verified must be validated in advance. The result is a system built to prove, to a regulator or auditor, that each device was made the way it was meant to be made.",
    structure: [
      { label: "Clause 4 — Quality management system", detail: "General requirements, the quality manual, medical device files, and control of documents and records, including retention for the device's lifetime." },
      { label: "Clause 5 — Management responsibility", detail: "Top-management commitment, quality policy and objectives, a management representative, and management review against regulatory requirements." },
      { label: "Clause 6 — Resource management", detail: "Competence and training, infrastructure, work environment and contamination control." },
      { label: "Clause 7 — Product realization", detail: "Planning with risk management, customer requirements, design and development controls, purchasing, production and service provision, process validation, traceability, and control of monitoring and measuring equipment." },
      { label: "Clause 8 — Measurement, analysis and improvement", detail: "Feedback and complaint handling, reporting to regulatory authorities, internal audit, nonconforming product, data analysis, and corrective and preventive action." },
      { label: "Note on structure", detail: "The current edition keeps the older ISO 9001:2008-style clause layout rather than the harmonized management-system structure, so integrated systems need a clause cross-reference. Confirm the edition in force with your certification body." },
    ],
    deliverables: [
      "Quality manual with QMS scope, exclusions and process interactions",
      "Medical device files and design history records for each device family",
      "Risk management file linked to design inputs, verification and production controls",
      "Process and software validation protocols and reports",
      "Supplier evaluation records, traceability procedures and device history records",
      "Complaint, vigilance-reporting and CAPA procedures with records",
    ],
    approach: [
      { title: "Regulatory mapping", detail: "Identify the device classes, target markets and regulatory roles that set requirements on top of the standard." },
      { title: "Gap assessment", detail: "Compare current design, production and post-market processes with clauses 4 to 8 and the applicable regulations." },
      { title: "Build controls", detail: "Establish design controls, risk files, validations, supplier controls and device records." },
      { title: "Operate and verify", detail: "Run internal audits, management review and CAPA on real production and complaint data." },
      { title: "Certification audit", detail: "Undergo Stage 1 and Stage 2 audits by an accredited certification body, then surveillance and recertification cycles." },
    ],
    outcomes: [
      "An accredited ISO 13485 certificate issued by an independent certification body.",
      "A quality system that supports, but does not replace, market-specific regulatory submissions and inspections.",
      "Evidence for device customers and distributors that design, production and post-market controls are documented and operating.",
    ],
  },
  "iso-22000": {
    foundation:
      "Food safety hazards can enter at any point in the chain and are often invisible in the finished product, so final inspection cannot be relied on. ISO 22000 rests on prevention: hygienic basic conditions through prerequisite programs, then a structured hazard analysis that decides which hazards need specific control and where. It combines the Codex HACCP principles with a management system so that controls are planned, resourced, verified and updated as products, suppliers and knowledge change. Because one weak link affects everyone downstream, it also requires communication with suppliers, customers and authorities.",
    structure: [
      { label: "Clauses 4–7 — Context, leadership, planning, support", detail: "Scope, food safety policy and team, risks and opportunities at system level, resources, competence and communication, following the harmonized structure." },
      { label: "Clause 8 — Operation", detail: "Prerequisite programs, traceability, emergency preparedness, hazard analysis, the hazard control plan with CCPs and OPRPs, and control of nonconforming product." },
      { label: "Two PDCA cycles", detail: "One cycle runs the management system; a second, nested inside clause 8, runs operational hazard control and verification." },
      { label: "Clauses 9–10 — Evaluation and improvement", detail: "Monitoring, analysis of verification results, internal audit, management review, corrective action and updating of the system." },
      { label: "Related schemes", detail: "Sector-specific prerequisite program specifications and FSSC 22000 add requirements; confirm which scheme your customers expect." },
    ],
    deliverables: [
      "Food safety policy, scope and food safety team charter",
      "Prerequisite program documentation for hygiene, pest control, cleaning and maintenance",
      "Hazard analysis worksheets and hazard control plan with CCPs and OPRPs",
      "Monitoring, verification and validation records",
      "Traceability, withdrawal and recall procedure with mock-recall results",
    ],
    approach: [
      { title: "Scope and flow", detail: "Define products, sites and process flow diagrams verified on the floor." },
      { title: "Prerequisites", detail: "Assess and strengthen hygiene and operating conditions before hazard analysis." },
      { title: "Hazard analysis", detail: "Identify and assess hazards, then select and validate control measures as CCPs or OPRPs." },
      { title: "Verify the system", detail: "Run verification activities, mock recalls, internal audits and management review." },
      { title: "Certification", detail: "Complete Stage 1 and Stage 2 audits with an accredited certification body, or the FSSC 22000 route if customers require it." },
    ],
    outcomes: [
      "An accredited ISO 22000 certificate from an independent certification body.",
      "A documented, validated hazard control plan that buyers and authorities can examine.",
      "A foundation for moving to an FSSC 22000 certification where retailers require a GFSI-recognized scheme.",
    ],
  },
  "iatf-16949": {
    foundation:
      "In automotive supply chains a single defective part can trigger recalls across many vehicles, so suppliers are judged on preventing defects rather than detecting them. IATF 16949 builds on ISO 9001 with requirements that push variation out of processes early: advanced quality planning before launch, failure-mode analysis, statistically capable processes and reliable measurement. It also treats each vehicle manufacturer's customer-specific requirements as binding. Certification is tightly governed by IATF rules, so the scheme itself, not only the standard, shapes how audits run.",
    structure: [
      { label: "Clauses 4–10 aligned with ISO 9001", detail: "The same clause layout as ISO 9001, with automotive supplements added under each clause; both documents must be met together." },
      { label: "Customer-specific requirements", detail: "Each vehicle manufacturer publishes its own requirements, which form part of the audit criteria for its suppliers." },
      { label: "Core tools", detail: "APQP, PPAP, FMEA, SPC and MSA, defined in automotive reference manuals, supply the methods behind many requirements." },
      { label: "Product safety and warranty", detail: "Requirements for safety-related parts, escalation, warranty analysis and problem solving." },
      { label: "Scheme rules", detail: "IATF's Rules for achieving and maintaining recognition govern audit days, site eligibility and certificate decisions; confirm the current edition." },
    ],
    deliverables: [
      "Customer-specific requirements matrix mapped to processes",
      "Process FMEAs, control plans and process flow diagrams",
      "PPAP submissions and APQP launch records",
      "MSA studies and SPC capability analyses",
      "Supplier development plans and second-party audit reports",
      "Problem-solving and warranty analysis records",
    ],
    approach: [
      { title: "Eligibility and scope", detail: "Confirm site eligibility, remote support functions and customers under IATF scheme rules." },
      { title: "Gap assessment", detail: "Review processes against ISO 9001, IATF 16949 and each customer's specific requirements." },
      { title: "Core tools deployment", detail: "Apply FMEA, control plans, MSA and SPC to live product lines." },
      { title: "Prove operation", detail: "Accumulate records, complete a full internal audit cycle and management review." },
      { title: "Certification audit", detail: "Undergo the readiness review and Stage 2 audit by an IATF-recognized certification body." },
    ],
    outcomes: [
      "An IATF 16949 certificate issued by an IATF-recognized certification body, visible in IATF's database.",
      "Evidence that launch, process control and problem-solving methods meet vehicle manufacturer expectations.",
      "Eligibility to bid for business with customers that require IATF 16949.",
    ],
  },
  tisax: {
    foundation:
      "Vehicle manufacturers share prototypes, designs and personal data with thousands of suppliers, and auditing each supplier separately would waste effort on both sides. TISAX applies a simple principle: assess once against a common catalogue, then let the supplier share the result with any participant it chooses. The VDA ISA catalogue draws on ISO/IEC 27001 thinking but adds automotive concerns such as prototype protection. Trust comes from ENX governance of approved audit providers and consistent assessment levels, not from a certificate.",
    structure: [
      { label: "VDA ISA catalogue", detail: "The question set covering information security, prototype protection and data protection, with maturity-based answers; confirm the current version on the ENX portal." },
      { label: "Assessment objectives", detail: "Objectives such as information with high or very high protection need, prototype protection and data protection determine which catalogue parts apply." },
      { label: "Assessment levels", detail: "AL1 is a self-assessment without labels; AL2 adds a plausibility check by an audit provider; AL3 adds comprehensive verification, usually on site." },
      { label: "Labels and exchange", detail: "Successful assessments produce TISAX labels, which the participant shares through the ENX platform with chosen partners." },
    ],
    deliverables: [
      "Completed VDA ISA self-assessment with maturity ratings",
      "Information security policies and evidence mapped to catalogue controls",
      "Prototype-protection procedures for physical areas, vehicles and events where in scope",
      "Assessment scope definition registered on the ENX portal",
      "Corrective action plan for findings raised by the audit provider",
    ],
    approach: [
      { title: "Register and scope", detail: "Register on the ENX portal, define locations and choose assessment objectives that match customer requests." },
      { title: "Self-assessment", detail: "Complete the VDA ISA catalogue honestly and identify maturity gaps." },
      { title: "Close gaps", detail: "Implement controls and gather evidence for each applicable question." },
      { title: "Assessment", detail: "An ENX-approved audit provider performs the assessment at the required level." },
      { title: "Share results", detail: "Resolve findings, then share the labels with customers through ENX." },
    ],
    outcomes: [
      "TISAX labels shared with chosen partners through ENX. TISAX produces labels, not a certificate.",
      "A single assessment result accepted by many automotive customers in place of separate audits.",
      "A documented security program aligned to the VDA ISA catalogue.",
    ],
  },
  "iec-62443": {
    foundation:
      "Industrial control systems run physical processes where availability and safety come before confidentiality, and many devices cannot be patched quickly. IEC 62443 responds by splitting responsibility among asset owners, integrators and product suppliers, and by defending systems in depth through segmented zones linked by controlled conduits. Security levels express how capable an attacker each zone must resist, so investment matches the threat rather than a blanket rule. Secure products, secure integration and a secure operating program are all needed for the result to hold.",
    structure: [
      { label: "Part 1 — General", detail: "Concepts, terminology and models used across the series." },
      { label: "Part 2 — Policies and procedures", detail: "Security program requirements for asset owners and service providers, including patch management guidance." },
      { label: "Part 3 — System", detail: "Security risk assessment with zones and conduits (3-2) and system security requirements by security level (3-3)." },
      { label: "Part 4 — Component", detail: "Secure product development lifecycle (4-1) and technical security requirements for components (4-2)." },
      { label: "Security levels SL 1–4", detail: "From protection against casual or accidental misuse up to attackers with sophisticated means, specialist skills and extended resources." },
      { label: "Foundational requirements", detail: "Seven groups covering identification and authentication, use control, system integrity, data confidentiality, restricted data flow, timely response to events and resource availability." },
    ],
    deliverables: [
      "OT asset inventory and zone-and-conduit diagram",
      "Cybersecurity risk assessment with target security levels per zone",
      "Cybersecurity requirements specification for systems or projects",
      "Asset owner security program policies and procedures",
      "Secure development lifecycle procedures for product suppliers",
      "Gap report against selected IEC 62443 parts",
    ],
    approach: [
      { title: "Role and parts", detail: "Establish whether you act as asset owner, integrator or supplier and select the relevant parts." },
      { title: "Inventory and partition", detail: "Map assets and data flows, then define zones and conduits." },
      { title: "Risk and target levels", detail: "Assess risk per zone and set target security levels." },
      { title: "Close gaps", detail: "Implement technical and program controls against the selected requirements." },
      { title: "Maintain", detail: "Monitor, manage patches and revisit risk as the plant or product changes." },
    ],
    outcomes: [
      "A documented, framework-aligned OT security program based on IEC 62443.",
      "Clear security requirements to pass to integrators and product suppliers.",
      "A basis for third-party product or process certification schemes based on IEC 62443, where offered by independent schemes; confirm scope and recognition with the scheme operator.",
    ],
  },
  "iso-28000": {
    foundation:
      "Security failures such as theft, tampering, smuggling or sabotage rarely stay inside one organization; they travel along supply chains and across borders. ISO 28000 treats security as a managed risk like quality or safety: understand the threats to people, assets and operations, decide which risks are acceptable, apply controls, and test whether they work. Placing security inside a management system gives it leadership ownership, resources and review cycles instead of leaving it to guards and gates. It complements customs and trusted-trader programs by providing an auditable structure behind them.",
    structure: [
      { label: "Clauses 4–5 — Context and leadership", detail: "Internal and external security issues, interested parties, scope, security policy and roles." },
      { label: "Clause 6 — Planning", detail: "Actions to address risks and opportunities, security objectives and planning of changes." },
      { label: "Clause 7 — Support", detail: "Resources, competence, awareness, communication and documented information." },
      { label: "Clause 8 — Operation", detail: "Security risk assessment and treatment, controls, security strategies and plans, and incident and emergency response." },
      { label: "Clauses 9–10 — Evaluation and improvement", detail: "Monitoring, internal audit, management review, nonconformity, corrective action and continual improvement." },
    ],
    deliverables: [
      "Security management policy and scope statement",
      "Security risk assessment covering facilities, cargo, people and partners",
      "Security plans and incident response procedures",
      "Supplier security requirements and verification records",
      "Internal audit reports and management review minutes",
    ],
    approach: [
      { title: "Context and scope", detail: "Define sites, supply-chain segments and interested parties." },
      { title: "Risk assessment", detail: "Identify threats and vulnerabilities and evaluate security risk." },
      { title: "Controls and plans", detail: "Implement physical, procedural and partner controls with response plans." },
      { title: "Exercise and audit", detail: "Test plans through drills, then run internal audit and management review." },
      { title: "Certification", detail: "Complete Stage 1 and Stage 2 audits with an accredited certification body." },
    ],
    outcomes: [
      "An accredited ISO 28000 certificate from an independent certification body.",
      "Evidence of managed security risk for customers, insurers and customs programs.",
      "A structured security program that can integrate with quality, safety and continuity systems.",
    ],
  },
  "iso-28001": {
    foundation:
      "A supply chain is only as secure as the least prepared party in it, yet no single organization controls the whole chain. ISO 28001 focuses on one defined segment and asks a practical question: which realistic threat scenarios could exploit this segment, and what countermeasures would reduce the risk to an acceptable level? Documenting that reasoning in a security plan, then training and exercising against it, creates evidence that customs authorities and trading partners can rely on. It works alongside a management system such as ISO 28000 rather than replacing it.",
    structure: [
      { label: "Supply-chain segment", detail: "Defining the part of the chain under review, its participants and handover points." },
      { label: "Security assessment", detail: "Identifying threat scenarios, estimating consequences and likelihood, and evaluating existing measures." },
      { label: "Countermeasures", detail: "Selecting additional security measures where assessed risk is not acceptable." },
      { label: "Security plan", detail: "Documenting measures, responsibilities, training and exercise arrangements." },
      { label: "Supporting annexes", detail: "Guidance on education, training, qualifications and threat scenarios." },
    ],
    deliverables: [
      "Supply-chain segment definition with participants and handover points",
      "Threat scenario register and security assessment",
      "Supply-chain security plan with countermeasures and owners",
      "Training and exercise records",
    ],
    approach: [
      { title: "Define the segment", detail: "Agree boundaries, participants and the goods and information flows involved." },
      { title: "Assess", detail: "Develop threat scenarios and assess risk against existing measures." },
      { title: "Plan", detail: "Select countermeasures and write the security plan." },
      { title: "Train and exercise", detail: "Train staff and partners, then exercise the plan and update it." },
    ],
    outcomes: [
      "A documented supply-chain security assessment and plan that partners and customs programs can review. ISO 28001 is used as guidance and is typically certified only through an ISO 28000 system.",
      "Supporting evidence for authorized-economic-operator or secure-trade program applications.",
    ],
    moreFocus: [
      "Training partners and staff on their roles in the security plan.",
      "Linking the plan to an ISO 28000 security management system where one exists.",
    ],
  },
  "swift-cscf": {
    foundation:
      "Attacks on interbank messaging showed that the network's security depends on every connected user protecting its own local environment. The Swift Customer Security Programme sets a common baseline for that local environment and asks each user to attest yearly, so counterparties can see each other's compliance status. Controls follow a defence-in-depth logic: isolate the Swift environment, limit and protect access, then detect and respond. Applicability depends on how the user connects, because a user hosting its own messaging interface carries more risk than one relying on a service provider.",
    structure: [
      { label: "Objective 1 — Secure your environment", detail: "Restrict Internet access, protect critical systems from the general IT environment, reduce the attack surface and secure the physical environment." },
      { label: "Objective 2 — Know and limit access", detail: "Prevent compromise of credentials, manage identities and segregate privileges." },
      { label: "Objective 3 — Detect and respond", detail: "Detect anomalous activity to systems or transaction records, and plan for incident response and information sharing." },
      { label: "Mandatory and advisory controls", detail: "Mandatory controls must be attested; advisory controls are recommended and may become mandatory in later versions." },
      { label: "Architecture types", detail: "Types such as A1 to A4 and B reflect which Swift components the user owns or outsources, and determine which controls apply; confirm definitions in the current CSCF." },
    ],
    deliverables: [
      "Architecture type determination with component inventory",
      "Control-by-control compliance assessment against the current CSCF",
      "Independent assessment report from an internal or external assessor",
      "Attestation submission evidence in Swift's attestation application",
      "Remediation plan for advisory and newly mandatory controls",
    ],
    approach: [
      { title: "Confirm architecture", detail: "Inventory Swift-related components and determine the architecture type." },
      { title: "Assess controls", detail: "Evaluate each applicable control against the current CSCF version." },
      { title: "Remediate", detail: "Close gaps in segmentation, access, monitoring and incident response." },
      { title: "Independent assessment", detail: "Commission an assessment by an independent internal function or external assessor." },
      { title: "Attest", detail: "Submit the annual attestation before Swift's deadline and keep evidence for the next cycle." },
    ],
    outcomes: [
      "A current annual attestation against the Swift CSCF, supported by independent assessment. This is self-attestation, not a certification.",
      "Compliance status that counterparties can request and consider in their own risk management.",
      "A hardened, monitored Swift environment aligned with the framework's control objectives.",
    ],
  },
};
