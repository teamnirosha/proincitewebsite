import type { EntryDepth } from "./types";

export const MATURITY_QUALITY_DEPTH: Record<string, EntryDepth> = {
  // ── AI governance & process maturity ───────────────────────────────────
  "cmmi-aim": {
    foundation:
      "Maturity models rest on a simple observation: results become predictable only when the practices behind them are defined, repeated and improved on purpose. CMMI expresses this as practices grouped into areas, with capability and maturity levels showing how institutionalized they are. Applying the same logic to AI means judging an organization not only by the models it ships, but by whether the way it builds, deploys and governs them is repeatable and controlled. Because the model is newly announced, its exact practice content and appraisal rules should be confirmed with ISACA.",
    structure: [
      { label: "Practice content", detail: "Practices describing how AI work is engineered, deployed and governed. Confirm the published practice areas with ISACA rather than relying on secondary summaries." },
      { label: "Levels", detail: "Capability and maturity levels in the CMMI tradition indicate how consistently and how well those practices are performed." },
      { label: "Appraisal method", detail: "Benchmark appraisals led by an ISACA-certified lead appraiser produce a rating for a defined organizational scope." },
      { label: "Relationship to CMMI", detail: "Designed to sit alongside existing CMMI adoption, so organizations can extend current process assets rather than start again." },
    ],
    deliverables: [
      "Inventory of AI systems and the teams and processes in appraisal scope",
      "Gap analysis of current AI practices against the published model content",
      "Updated process assets covering AI development, deployment and oversight",
      "Objective evidence index mapped to practices for the appraisal team",
      "Appraisal plan agreed with the lead appraiser and ISACA partner organization",
    ],
    approach: [
      { title: "Confirm the model", detail: "Obtain current model content, appraisal requirements and any transition guidance directly from ISACA." },
      { title: "Scope", detail: "Define the organizational unit, AI projects and support functions that the appraisal will cover." },
      { title: "Gap analysis", detail: "Compare how AI work is actually done with the model's practices and prioritize the gaps." },
      { title: "Institutionalize", detail: "Embed improved practices in process assets, training and governance so they run without heroics." },
      { title: "Prepare for appraisal", detail: "Organize evidence and support the lead appraiser's planning and readiness review." },
    ],
    outcomes: [
      "An appraisal result for the defined scope, issued under ISACA's appraisal system. It is a maturity rating, not an ISO-style certificate.",
      "A practice-level picture of AI engineering and governance strengths and gaps that leadership can act on.",
      "AI practices integrated with existing CMMI and management-system assets instead of a parallel program.",
    ],
  },
  "cmmi-credentials": {
    foundation:
      "Appraisal results are only as trustworthy as the people who produce them, so CMMI places credentialing on individuals rather than on the organizations they appraise. Each role carries its own authority: some people may sit on an appraisal team, some may teach, and only a certified lead appraiser may lead an appraisal that yields an organizational rating. Separating personal credentials from organizational results keeps accountability clear and stops a training certificate from being mistaken for an appraisal. Eligibility, examination and renewal rules are set by ISACA and change over time, so confirm them before planning.",
    structure: [
      { label: "Practitioner-level credentials", detail: "Show that a person understands the model and can apply it to improvement work." },
      { label: "Appraisal team roles", detail: "Allow a trained individual to participate in appraisals under the direction of a lead appraiser." },
      { label: "Instructor credentials", detail: "Authorize delivery of official CMMI training courses." },
      { label: "Certified Lead Appraiser", detail: "Authorizes leading appraisals that produce organizational ratings, working through an ISACA partner organization." },
    ],
    deliverables: [
      "Personal credential roadmap from current role to target role",
      "Eligibility checklist covering training, experience and examination prerequisites",
      "Log of appraisal participation and supporting experience records",
      "Continuing-education and maintenance plan for each credential held",
    ],
    approach: [
      { title: "Choose the target role", detail: "Decide whether the aim is practitioner knowledge, appraisal-team work, teaching or leading appraisals." },
      { title: "Check prerequisites", detail: "Confirm current training, experience and examination requirements with ISACA." },
      { title: "Build experience", detail: "Gain supervised appraisal or improvement experience that the target credential expects." },
      { title: "Examine and maintain", detail: "Sit the required assessments, then track the activities needed to keep the credential current." },
    ],
    outcomes: [
      "An individual credential recognized by ISACA. It belongs to the person and does not rate or certify their employer.",
      "Clarity on which appraisal activities the holder is, and is not, authorized to perform.",
      "A maintained record of training and experience that supports progression to more senior roles.",
    ],
    moreFocus: [
      "Distinguishing a personal credential from an organizational appraisal rating in proposals and profiles.",
      "Confirming current ISACA eligibility and renewal rules before committing to a credential path.",
    ],
  },
  tmmi: {
    foundation:
      "Testing is often treated as a phase at the end of a project, which is why defects surface late and cost most to fix. TMMi treats testing as a process that can mature: first managed on each project, then defined across the organization, then measured, then continuously optimized. Each level builds on the one below, so an organization cannot sustainably measure test effectiveness before it has a stable, defined test process. Its structure deliberately mirrors CMMI, letting testing improvement run alongside wider process improvement.",
    structure: [
      { label: "Level 1 – Initial", detail: "Testing is ad hoc and largely indistinguishable from debugging; outcomes depend on individuals." },
      { label: "Level 2 – Managed", detail: "Test policy and strategy, test planning, monitoring and control, test design and execution, and test environments are established per project." },
      { label: "Level 3 – Defined", detail: "Testing is organized and integrated into the lifecycle, with a test organization, training, non-functional testing and peer reviews." },
      { label: "Level 4 – Measured", detail: "Test measurement, product quality evaluation and advanced reviews give quantitative insight." },
      { label: "Level 5 – Optimization", detail: "Defect prevention, quality control and test process optimization drive continuous improvement." },
    ],
    deliverables: [
      "Test policy and organizational test strategy",
      "Project test plans with monitoring and control measures",
      "Test design techniques catalogue and test environment specifications",
      "Process-area gap report against the target TMMi level",
      "Improvement roadmap and evidence pack for the formal assessment",
    ],
    approach: [
      { title: "Baseline", detail: "Run an informal assessment to locate current practice against TMMi process areas." },
      { title: "Target level", detail: "Choose a realistic target level and the process areas that must be satisfied to reach it." },
      { title: "Improve", detail: "Define and pilot test processes, then roll them out across projects with training and tooling." },
      { title: "Formal assessment", detail: "Engage an accredited TMMi assessor following the TMMi Foundation's assessment method." },
    ],
    outcomes: [
      "A formal assessment result showing the TMMi maturity level achieved for the assessed scope, not a product or ISO certificate.",
      "A clear list of gaps to the next level that guides further investment in testing.",
      "Test evidence that customers and auditors can rely on when they question software quality practices.",
    ],
  },

  // ── Quality & service ──────────────────────────────────────────────────
  "iso-55001": {
    foundation:
      "Physical assets consume capital for decades, and most of their cost and risk is locked in by decisions made long before they fail. ISO 55001 starts from the idea that assets exist to deliver value to the organization and its stakeholders, so every lifecycle decision should trade off cost, risk and performance against that value. It asks for a clear line of sight from organizational objectives to the asset management plan and down to maintenance and renewal choices. Built on the harmonized management-system structure, it can be audited and certified like other ISO management systems; confirm the current edition with your certification body.",
    structure: [
      { label: "Context and leadership (Clauses 4–5)", detail: "Organizational context, stakeholder needs, scope of the asset management system and leadership commitment." },
      { label: "Planning (Clause 6)", detail: "Asset management objectives, the strategic asset management plan and actions to address risks and opportunities." },
      { label: "Support (Clause 7)", detail: "Resources, competence, communication, and asset information requirements and documented information." },
      { label: "Operation (Clause 8)", detail: "Operational planning and control, management of change and outsourced activities across the asset lifecycle." },
      { label: "Evaluation and improvement (Clauses 9–10)", detail: "Monitoring of asset and system performance, internal audit, management review, nonconformity and continual improvement." },
    ],
    deliverables: [
      "Asset management policy and strategic asset management plan (SAMP)",
      "Asset register and asset information requirements",
      "Asset criticality and risk assessment",
      "Lifecycle and maintenance plans with decision criteria",
      "Asset performance reports, internal audit and management review records",
    ],
    approach: [
      { title: "Line of sight", detail: "Link organizational objectives to asset management objectives and the SAMP." },
      { title: "Asset information", detail: "Assess the completeness and quality of asset data needed for decisions." },
      { title: "Risk and lifecycle", detail: "Introduce criticality-based decision-making for maintenance, renewal and disposal." },
      { title: "Operate and review", detail: "Run the system, then test it through internal audit and management review." },
      { title: "Certification audit", detail: "Prepare for Stage 1 and Stage 2 audits with an accredited certification body." },
    ],
    outcomes: [
      "An accredited ISO 55001 certificate issued by an independent certification body after a successful audit.",
      "Defensible lifecycle decisions that regulators, owners and lenders can trace to objectives and risk.",
      "Better visibility of asset condition, risk and whole-life cost across the portfolio.",
    ],
  },
  "iso-30401": {
    foundation:
      "Knowledge is created by people, lives largely in their heads and leaves when they do, so it cannot be managed like a document library. ISO 30401 treats knowledge management as a system that deliberately develops, conveys, consolidates and applies knowledge in service of organizational objectives. It recognizes that culture, leadership and enablers matter as much as repositories and tools. Using the harmonized management-system structure means the system can be certified and integrated with quality or service management systems.",
    structure: [
      { label: "Context and leadership (Clauses 4–5)", detail: "Knowledge needs, scope of the system, a knowledge management policy and leadership commitment." },
      { label: "Planning and support (Clauses 6–7)", detail: "Objectives, risks and opportunities, resources, competence, awareness and communication." },
      { label: "Operation (Clause 8)", detail: "Activities for knowledge development, conveyance, consolidation and application across the knowledge lifecycle." },
      { label: "Culture and enablers", detail: "Human, process, technology and governance enablers, with culture treated as a deliberate design element." },
      { label: "Evaluation and improvement (Clauses 9–10)", detail: "Monitoring, internal audit, management review and continual improvement of the system." },
    ],
    deliverables: [
      "Knowledge management policy and scope statement",
      "Map of critical knowledge domains and knowledge-at-risk register",
      "Knowledge capture, transfer and retention procedures",
      "Enablers plan covering roles, communities and supporting technology",
      "Performance measures, internal audit and management review records",
    ],
    approach: [
      { title: "Critical knowledge", detail: "Identify which knowledge domains drive objectives and where loss would hurt most." },
      { title: "Design the system", detail: "Define processes for developing, sharing and retaining that knowledge, and the roles behind them." },
      { title: "Build enablers", detail: "Put in place culture, governance and technology support proportionate to the need." },
      { title: "Measure", detail: "Track whether knowledge practices actually reduce rework, delays or expertise loss." },
      { title: "Audit readiness", detail: "Run internal audits and management review before an accredited certification audit." },
    ],
    outcomes: [
      "An accredited ISO 30401 certificate from an independent certification body, where the organization chooses certification.",
      "Reduced dependence on individual experts through planned knowledge transfer and retention.",
      "A knowledge management approach that integrates with existing ISO 9001 or ISO/IEC 20000-1 systems.",
    ],
  },
  "iso-56001": {
    foundation:
      "Innovation is uncertain by nature, which tempts organizations to leave it to chance or to a few champions. ISO 56001 rests on the opposite idea: uncertainty can be managed systematically through intent, a governed portfolio and repeatable learning cycles. The aim is not to make every idea succeed but to make the overall flow of value creation more reliable over time. Built on the harmonized management-system structure, it is a requirements standard that can be independently certified; confirm current certification availability with your certification body.",
    structure: [
      { label: "Context and leadership (Clauses 4–5)", detail: "Innovation context, stakeholder needs, innovation vision, policy and strategy, and leadership roles." },
      { label: "Planning (Clause 6)", detail: "Innovation objectives, risks and opportunities, organizational structures and the innovation portfolio." },
      { label: "Support (Clause 7)", detail: "Resources, competence, culture, collaboration, intellectual property and documented information." },
      { label: "Operation (Clause 8)", detail: "Innovation initiatives and processes from identifying opportunities through creating, validating, developing and deploying solutions." },
      { label: "Evaluation and improvement (Clauses 9–10)", detail: "Innovation performance evaluation, internal audit, management review and improvement." },
    ],
    deliverables: [
      "Innovation vision, policy and strategy",
      "Innovation portfolio with stage gates and decision criteria",
      "Innovation process descriptions and initiative templates",
      "Intellectual property and collaboration management approach",
      "Innovation performance indicators and management review records",
    ],
    approach: [
      { title: "Intent", detail: "Agree why the organization innovates and which areas of opportunity matter most." },
      { title: "Portfolio", detail: "Set up portfolio governance that balances incremental and more radical initiatives." },
      { title: "Process", detail: "Define repeatable steps for opportunities, concepts, validation and deployment." },
      { title: "Learn and measure", detail: "Track innovation performance and feed lessons back into strategy." },
      { title: "Certification audit", detail: "Prepare for an accredited audit once the system has operated and been reviewed." },
    ],
    outcomes: [
      "An accredited ISO 56001 certificate issued by an independent certification body after audit.",
      "A governed innovation portfolio that leadership can steer and fund with evidence.",
      "Repeatable innovation processes that outlast individual champions.",
    ],
  },
  "process-improvement": {
    foundation:
      "Every process produces exactly the results it is designed to produce, so better outcomes require changing the design rather than urging people to try harder. Process improvement makes the real flow of work visible, measures it, and then removes waste and variation at their source. It relies on root-cause thinking: a fix that treats a symptom will be undone by the same underlying cause. Improvements only hold when they are written into standard work, owned and checked.",
    structure: [
      { label: "Define", detail: "Problem statement, customer requirements and the boundaries of the process being improved." },
      { label: "Map and measure", detail: "Current-state maps, cycle times, handoffs, rework loops and baseline measures." },
      { label: "Analyze", detail: "Root-cause analysis to separate underlying causes from symptoms." },
      { label: "Improve and pilot", detail: "Redesigned process tested on a limited scale before wider rollout." },
      { label: "Control", detail: "Process owners, measures, standard work and audit checks that keep the gain." },
    ],
    deliverables: [
      "Current-state and future-state process maps",
      "Baseline measures and process performance dashboard",
      "Root-cause analysis records",
      "Pilot plan and results summary",
      "Updated procedures, RACI and control plan",
    ],
    approach: [
      { title: "Select", detail: "Choose processes where delay, cost or quality problems matter most to the business." },
      { title: "Diagnose", detail: "Map the real process with the people who run it and gather baseline data." },
      { title: "Redesign", detail: "Address root causes and pilot changes with clear success measures." },
      { title: "Embed", detail: "Update documentation, training and internal audit criteria to sustain improvements." },
    ],
    outcomes: [
      "Measured before-and-after performance for the improved processes, based on the organization's own data.",
      "Documented processes that match how work is actually done, making audits smoother.",
      "Named process owners and control points that keep improvements in place.",
    ],
  },
  "helpdesk-advisory": {
    foundation:
      "A service desk is the point where users experience IT, so its design shapes perceived service quality more than almost anything behind it. The core principle is to restore service quickly while learning from every contact: incidents get resolved, patterns become problems, and fixes become knowledge others can reuse. Measures must balance speed with experience, because a desk optimized only for closing tickets can leave users worse off. Good practice draws on ITIL and on ISO/IEC 20000-1, which can later be certified if the organization wants.",
    structure: [
      { label: "Intake and logging", detail: "Channels, categorization and the distinction between incidents and service requests." },
      { label: "Prioritization and routing", detail: "Impact and urgency rules, assignment groups and escalation paths." },
      { label: "Resolution and knowledge", detail: "First-line resolution, knowledge articles and self-service." },
      { label: "Connected practices", detail: "Handoffs to problem, change and service level management." },
      { label: "Measurement", detail: "Service-level targets, experience measures and reporting cadence." },
    ],
    deliverables: [
      "Incident and request categorization and priority matrix",
      "Escalation and major-incident procedure",
      "Service-level targets and reporting pack",
      "Knowledge-base structure and article standards",
      "Tooling workflow review and configuration recommendations",
    ],
    approach: [
      { title: "Assess", detail: "Review ticket data, workflows, tooling and user feedback to find friction points." },
      { title: "Design", detail: "Define categorization, priorities, escalation and knowledge practices." },
      { title: "Configure", detail: "Align the service management tool with the new workflow and reporting." },
      { title: "Stabilize", detail: "Coach the team, monitor measures and adjust during the first operating cycles." },
    ],
    outcomes: [
      "A documented service desk operating model with clear priorities, escalations and measures.",
      "Reporting that shows both efficiency and user experience to service owners.",
      "A foundation for ISO/IEC 20000-1 certification if the organization chooses to pursue it.",
    ],
  },
  "application-testing": {
    foundation:
      "Exhaustive testing is impossible, so every test strategy is really a decision about where risk justifies effort. Risk-based testing concentrates coverage on the features and quality attributes whose failure would hurt users or the business most. Testing early and at the right level is cheaper than finding the same defect in production, which is why unit, integration, system and acceptance testing each have a distinct job. Automation pays back where tests are repeated often and the system under test is stable enough to support them.",
    structure: [
      { label: "Test strategy", detail: "Risk analysis, test levels, entry and exit criteria, and coverage targets." },
      { label: "Quality attributes", detail: "Functional suitability alongside performance, security, usability and other non-functional characteristics." },
      { label: "Automation", detail: "Selection of what to automate, framework design and integration with build pipelines." },
      { label: "Environments and data", detail: "Representative test environments and test data that respects privacy obligations." },
      { label: "Measurement", detail: "Defect trends, escape rates and coverage that show whether testing is working." },
    ],
    deliverables: [
      "Risk-based test strategy and test plan",
      "Test automation roadmap and framework recommendations",
      "Test environment and test data management approach",
      "Defect management workflow and severity definitions",
      "Test metrics dashboard specification",
    ],
    approach: [
      { title: "Assess", detail: "Review current testing, defect history and release pipeline to find gaps." },
      { title: "Strategize", detail: "Agree product risks and the test levels and techniques that address them." },
      { title: "Automate selectively", detail: "Automate high-value, repeatable checks and integrate them into delivery pipelines." },
      { title: "Measure and refine", detail: "Use defect and escape data to rebalance effort over successive releases." },
    ],
    outcomes: [
      "A documented, risk-based test approach that customers and auditors can review.",
      "Faster, more predictable releases supported by targeted automation.",
      "A clear path to ISO/IEC/IEEE 29119 alignment or a TMMi assessment if wanted.",
    ],
  },
  "it-program-advisory": {
    foundation:
      "Large technology programs rarely fail for purely technical reasons; they fail when decisions stall, benefits drift from the business case or risks go unreported. Independent advisory exists because people inside a program are naturally optimistic about their own plan. An outside view tests whether governance, scope, vendors and readiness are strong enough for the commitments being made. Its value comes from candour and timing: issues raised at a stage gate are far cheaper than issues found after go-live.",
    structure: [
      { label: "Governance", detail: "Sponsorship, steering committee mandate, decision rights and escalation routes." },
      { label: "Business case and benefits", detail: "Benefit definitions, owners, baselines and tracking against the approved case." },
      { label: "Delivery and risk", detail: "Plan realism, dependencies, risk and issue management, and change control." },
      { label: "Vendor management", detail: "Contract obligations, vendor performance and integration responsibilities." },
      { label: "Readiness", detail: "Stage-gate criteria, cutover planning, data migration and operational readiness." },
    ],
    deliverables: [
      "Program health assessment report",
      "Governance and decision-rights review",
      "Benefits realization tracker",
      "Risk, dependency and vendor review",
      "Stage-gate or go-live readiness assessment",
    ],
    approach: [
      { title: "Mobilize", detail: "Agree the sponsor's questions, access to people and documents, and reporting line." },
      { title: "Review", detail: "Interview stakeholders and examine plans, risk logs, contracts and status reporting." },
      { title: "Report", detail: "Present findings and prioritized recommendations to the sponsor and steering committee." },
      { title: "Follow through", detail: "Revisit at key stage gates to confirm actions were taken and readiness is real." },
    ],
    outcomes: [
      "An independent, evidence-based view of program health for sponsors and steering committees.",
      "Earlier visibility of delivery, vendor and benefits risks while they can still be addressed.",
      "Go-live decisions based on agreed readiness criteria rather than schedule pressure.",
    ],
  },
};
