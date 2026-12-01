import type { EntryDepth } from "./types";

export const RISK_SUSTAINABILITY_DEPTH: Record<string, EntryDepth> = {
  // ── Risk & compliance ──────────────────────────────────────────────────
  "iso-37301": {
    foundation:
      "Compliance failures rarely come from not knowing the law; they come from obligations nobody owns, controls nobody checks and cultures where raising concerns feels unsafe. ISO 37301 treats compliance as a managed outcome: obligations are identified and kept current, the risk of breaching them is assessed, and controls are proportionate to that risk. It insists the compliance function has direct access to the governing body and enough independence to escalate bad news. Culture is treated as a controllable factor, shaped by leadership behaviour, incentives and how concerns are handled.",
    structure: [
      { label: "Context (Clause 4)", detail: "Internal and external issues, interested parties, the scope of the system, and the identification of compliance obligations and compliance risks." },
      { label: "Leadership (Clause 5)", detail: "Governing-body and top-management commitment, compliance culture, the compliance policy, and the roles, authority and independence of the compliance function." },
      { label: "Planning and support (Clauses 6–7)", detail: "Actions to address risks, compliance objectives, resources, competence, awareness, communication and documented information." },
      { label: "Operation (Clause 8)", detail: "Operational controls, raising concerns, investigation processes and the handling of outsourced processes." },
      { label: "Performance and improvement (Clauses 9–10)", detail: "Monitoring and compliance reporting, internal audit, management review, nonconformity, noncompliance and continual improvement." },
    ],
    deliverables: [
      "Compliance policy approved by the governing body",
      "Register of compliance obligations with owners and sources",
      "Compliance risk assessment and control mapping",
      "Compliance function charter setting reporting lines and independence",
      "Speak-up and investigation procedure with case log",
      "Compliance reporting pack for the board and management review",
    ],
    approach: [
      { title: "Obligation inventory", detail: "Collect legal, regulatory, contractual and voluntary commitments by business unit and jurisdiction." },
      { title: "Risk and gaps", detail: "Assess compliance risk per obligation and compare current controls with ISO 37301 clauses." },
      { title: "Governance design", detail: "Set the compliance function's mandate, escalation routes and governing-body oversight." },
      { title: "Operate and evidence", detail: "Run controls, training, speak-up channels and monitoring long enough to produce records." },
      { title: "Audit and review", detail: "Complete internal audit and management review before engaging an accredited certification body." },
    ],
    outcomes: [
      "An ISO 37301 certificate issued by an accredited certification body after a successful audit.",
      "Evidence for regulators, prosecutors or partners that compliance is governed, resourced and monitored.",
      "A single obligation register that other management systems can reuse.",
    ],
  },
  "iso-19600": {
    foundation:
      "ISO 19600 rested on a simple idea: compliance should be run as a system, with obligations, risks, controls and review linked together, rather than as a set of separate legal checklists. Because it was guidance, organizations could adopt it selectively, but no one could be audited against it. Experience showed that boards and regulators wanted something verifiable, which is why ISO replaced it with the requirements standard ISO 37301. Its continuing relevance is as a starting point for programs that now need to meet the stricter successor.",
    structure: [
      { label: "Status", detail: "Withdrawn guidance standard, superseded by ISO 37301; it no longer reflects current ISO expectations." },
      { label: "Original scope", detail: "Recommendations for establishing, developing, implementing, evaluating, maintaining and improving a compliance management system." },
      { label: "Core content", detail: "Compliance obligations, compliance risk, the compliance function, operational controls, monitoring and review, expressed as recommendations rather than requirements." },
      { label: "Successor", detail: "ISO 37301 keeps the same core logic but turns it into auditable requirements and adds weight on governance, culture and independence." },
    ],
    deliverables: [
      "Inventory of documents and contracts that cite ISO 19600",
      "Clause-level gap analysis from ISO 19600 practice to ISO 37301 requirements",
      "Updated compliance policy and references to the current standard",
      "Transition roadmap with owners and target dates",
    ],
    approach: [
      { title: "Locate references", detail: "Search policies, supplier terms and board papers for ISO 19600 citations." },
      { title: "Assess the program", detail: "Compare existing practice with ISO 37301 requirements, focusing on governance and culture." },
      { title: "Close gaps", detail: "Add missing documented information, independence safeguards and reporting routes." },
      { title: "Decide on certification", detail: "Weigh whether an accredited ISO 37301 audit adds value for regulators or customers." },
    ],
    outcomes: [
      "A compliance program re-based on ISO 37301 instead of a withdrawn guidance document.",
      "Corrected policy and contract references, with an optional path to ISO 37301 certification. ISO 19600 itself was never certifiable.",
    ],
    moreFocus: ["Explaining to stakeholders why ISO 19600 compliance claims no longer carry weight."],
  },

  // ── Sustainability & safety ────────────────────────────────────────────
  "iso-14001": {
    foundation:
      "Every activity, product and service interacts with the environment through aspects such as emissions, waste, water use or energy. ISO 14001 asks an organization to understand those aspects, decide which have significant impacts, and control them in a planned cycle of improvement. It pairs this with a firm duty to know and meet compliance obligations, because legal breaches are often the first sign of a weak environmental system. A life-cycle perspective extends attention beyond the factory fence to design, suppliers, use and disposal.",
    structure: [
      { label: "Context (Clause 4)", detail: "External and internal issues, including environmental conditions and climate change, interested-party needs and the scope of the EMS." },
      { label: "Leadership (Clause 5)", detail: "Top-management accountability, an environmental policy that commits to protection of the environment, and assigned roles." },
      { label: "Planning (Clause 6)", detail: "Environmental aspects and significance, compliance obligations, risks and opportunities, and environmental objectives." },
      { label: "Support and operation (Clauses 7–8)", detail: "Competence, awareness, communication, documented information, operational control with a life-cycle view, and emergency preparedness." },
      { label: "Performance and improvement (Clauses 9–10)", detail: "Monitoring, evaluation of compliance, internal audit, management review, corrective action and continual improvement." },
    ],
    deliverables: [
      "Environmental policy and EMS scope statement",
      "Aspects and impacts register with significance criteria",
      "Compliance obligations register and compliance evaluation records",
      "Operational control procedures and emergency response plans",
      "Environmental objectives, targets and monitoring data",
      "Internal audit report and management review minutes",
    ],
    approach: [
      { title: "Baseline review", detail: "Map sites, activities and legal obligations, and record current environmental performance." },
      { title: "Aspects and significance", detail: "Evaluate aspects with agreed criteria and link significant ones to controls and objectives." },
      { title: "Implement controls", detail: "Deploy procedures, training, supplier requirements and emergency arrangements." },
      { title: "Monitor and audit", detail: "Collect performance data, evaluate compliance and run internal audit and management review." },
      { title: "Certification audit", detail: "Engage an accredited certification body for Stage 1 and Stage 2, confirming the current edition first." },
    ],
    outcomes: [
      "An ISO 14001 certificate issued by an accredited certification body, subject to surveillance audits.",
      "Documented evidence of legal compliance evaluation for regulators, customers and lenders.",
      "Environmental data that can feed ESG and sustainability reporting.",
    ],
  },
  "iso-45001": {
    foundation:
      "Most workplace injuries trace back to hazards that were known but tolerated, or to controls that relied on people never making mistakes. ISO 45001 places the duty to prevent harm on leadership and builds the system around hazard identification and the hierarchy of controls, which favours removing a hazard over protecting people from it. It treats workers as essential sources of hazard knowledge, so consultation and participation are requirements rather than courtesies. Incidents are investigated to fix systems, not to assign blame.",
    structure: [
      { label: "Context (Clause 4)", detail: "Issues affecting health and safety, the needs of workers and other interested parties, and the scope of the OH&S management system." },
      { label: "Leadership and worker participation (Clause 5)", detail: "Top-management accountability, the OH&S policy, roles, and consultation and participation of non-managerial workers." },
      { label: "Planning (Clause 6)", detail: "Hazard identification, assessment of OH&S risks and opportunities, legal and other requirements, and OH&S objectives." },
      { label: "Support and operation (Clauses 7–8)", detail: "Competence, communication, documented information, the hierarchy of controls, management of change, procurement, contractors and emergency response." },
      { label: "Performance and improvement (Clauses 9–10)", detail: "Monitoring, compliance evaluation, internal audit, management review, incident investigation and corrective action." },
    ],
    deliverables: [
      "OH&S policy and system scope",
      "Hazard identification and risk assessment register",
      "Legal and other requirements register with compliance evaluation",
      "Contractor management and permit-to-work procedures",
      "Incident investigation reports and corrective action log",
      "Worker consultation records and safety committee minutes",
    ],
    approach: [
      { title: "Hazard baseline", detail: "Walk sites and tasks with workers to identify hazards, exposures and existing controls." },
      { title: "Risk and controls", detail: "Assess risks and apply the hierarchy of controls, recording residual risk." },
      { title: "Participation and contractors", detail: "Set up consultation channels and extend controls to contractors and procurement." },
      { title: "Operate and investigate", detail: "Run inspections, drills and incident investigations, and track corrective actions." },
      { title: "Audit and certify", detail: "Complete internal audit and management review before Stage 1 and Stage 2 with an accredited certification body." },
    ],
    outcomes: [
      "An ISO 45001 certificate issued by an accredited certification body after Stage 2 audit.",
      "Evidence of systematic hazard control for regulators, insurers and clients that prequalify contractors.",
      "Records showing worker participation and incident learning over time.",
    ],
  },
  "iso-26000": {
    foundation:
      "ISO 26000 starts from the view that an organization's long-term licence to operate depends on its effects on society and the environment, not only on its financial results. It offers shared vocabulary and principles so organizations of any type can decide which social responsibility issues matter to them and act on them. Because it was written as guidance through a broad multi-stakeholder process, it deliberately contains no requirements and is not meant for certification. Its value lies in helping an organization prioritize, engage stakeholders and integrate responsibility into everyday decisions.",
    structure: [
      { label: "Principles of social responsibility", detail: "Accountability, transparency, ethical behaviour, respect for stakeholder interests, the rule of law, international norms of behaviour and human rights." },
      { label: "Fundamental practices", detail: "Recognizing social responsibility within the organization's sphere of influence and identifying and engaging stakeholders." },
      { label: "Seven core subjects", detail: "Organizational governance, human rights, labour practices, the environment, fair operating practices, consumer issues, and community involvement and development." },
      { label: "Integration guidance", detail: "Determining relevance and significance of issues, building responsibility into governance and practice, communication and reviewing performance." },
    ],
    deliverables: [
      "Mapping of core subjects and issues to the organization's activities",
      "Stakeholder map and engagement record",
      "Prioritized list of significant social responsibility issues",
      "Responsible-business policy or strategy referencing ISO 26000 as guidance",
    ],
    approach: [
      { title: "Understand the guidance", detail: "Brief leaders on the principles and core subjects, and on what ISO 26000 is not." },
      { title: "Relevance review", detail: "Test each core subject and issue against the organization's activities and sphere of influence." },
      { title: "Engage stakeholders", detail: "Consult affected groups to validate priorities and expectations." },
      { title: "Integrate and report", detail: "Build priorities into governance, policies and existing reporting cycles." },
    ],
    outcomes: [
      "A documented, stakeholder-informed view of social responsibility priorities.",
      "Alignment with recognized guidance. There is no certification to ISO 26000, and any claim of one is misleading.",
    ],
    moreFocus: ["Applying the seven principles of social responsibility to everyday decisions."],
  },
  "esg-assessment": {
    foundation:
      "Sustainability disclosures are increasingly relied on by investors, customers and regulators, so they need the same discipline as financial reporting. An ESG metric is only as reliable as the data trail behind it: who collects it, how it is calculated, and who checks it. An assessment examines that trail before the number is published, because errors are cheaper to fix before disclosure than after. It also tests whether the board actually oversees the topics the organization reports on.",
    structure: [
      { label: "Framework applicability", detail: "Which reporting frameworks, regulatory requirements and customer questionnaires the organization must answer." },
      { label: "Materiality and scope", detail: "The topics, entities and boundaries included in disclosures and how they were chosen." },
      { label: "Data and controls", detail: "Lineage, calculation methods, ownership, review and system controls for each key metric." },
      { label: "Governance", detail: "Board and management oversight, responsibilities and how sustainability links to strategy and risk." },
      { label: "Assurance readiness", detail: "Whether evidence would withstand limited or reasonable assurance by an independent provider." },
    ],
    deliverables: [
      "Framework and questionnaire applicability matrix",
      "Metric inventory with data owners and calculation methods",
      "Data lineage and control gap assessment",
      "Governance and oversight review",
      "Remediation plan ahead of external assurance",
    ],
    approach: [
      { title: "Scope the ask", detail: "Confirm which frameworks, regulators and customers are driving disclosure." },
      { title: "Trace the data", detail: "Follow each key metric from source system to disclosure and document controls." },
      { title: "Test and grade", detail: "Sample data points, recalculate figures and grade control weaknesses." },
      { title: "Remediate", detail: "Fix ownership, methods and evidence gaps in priority order." },
      { title: "Assurance hand-off", detail: "Prepare an evidence pack for the independent assurance provider." },
    ],
    outcomes: [
      "Disclosures backed by traceable data and documented controls.",
      "Readiness for independent limited or reasonable assurance. The assessment itself is not assurance.",
      "Clear board-level ownership of reported sustainability topics.",
    ],
  },
};
