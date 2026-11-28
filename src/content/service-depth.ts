import type { PillarSlug } from "./types";

/**
 * Theoretical and operational depth for each service pillar, plus the data
 * behind the interactive service mindmaps.
 *
 * Writing rules (see docs/CONTENT-STATUS.md):
 * - Original prose only. External sites were used solely as a structural
 *   benchmark (definition → rationale → structure → lifecycle → outputs).
 * - No client metrics, durations, prices or success rates.
 * - Never imply that Proincite certifies, attests, appraises or holds a scheme
 *   authorization. Independent third parties issue those outcomes.
 */

export interface Principle {
  title: string;
  body: string;
}

export interface MapNode {
  label: string;
  detail: string;
}

export interface LifecyclePhase {
  id: string;
  title: string;
  /** Short label used on the mindmap node. */
  short: string;
  /** Theoretical purpose — why this phase exists. */
  purpose: string;
  /** What actually happens. */
  practice: string;
  participants: string;
  inputs: string[];
  outputs: string[];
  /** Two sub-nodes shown on the service mindmap. */
  nodes: MapNode[];
}

export interface ArtifactGroup {
  title: string;
  items: string[];
}

export interface LinkedStandard {
  slug: string;
  why: string;
}

export interface ServiceDepth {
  /** Lead paragraph for "Theoretical foundation". */
  foundation: string;
  principles: Principle[];
  lifecycle: LifecyclePhase[];
  artifacts: ArtifactGroup[];
  /** Criteria that must hold before the engagement hands over to the client. */
  handoff: string[];
  linked: LinkedStandard[];
  /** Branch leaves used on the /services overview mindmap. */
  outcomes: MapNode[];
}

export const SERVICE_DEPTH: Record<PillarSlug, ServiceDepth> = {
  advisory: {
    foundation:
      "A standard describes outcomes, not an organization. Advisory work is the translation between the two: deciding which obligations genuinely apply, then designing the smallest coherent system of policies, processes, controls and records that produces those outcomes reliably — and proves it. The discipline rests on management-system theory: an organization that plans deliberately, operates as planned, checks what happened and acts on the difference will improve, and will be able to show an independent auditor that it does.",
    principles: [
      {
        title: "Plan–Do–Check–Act",
        body: "Modern ISO management-system standards share a harmonized structure (context, leadership, planning, support, operation, performance evaluation, improvement) built on the PDCA cycle. Designing around that cycle — rather than around a document list — is what lets one system satisfy several standards and keep improving after certification.",
      },
      {
        title: "Risk-based thinking",
        body: "Controls are justified by the risks and obligations they address, not by a checklist. A documented risk method makes control selection explainable: every control can be traced to a reason, and every accepted risk to an accountable owner.",
      },
      {
        title: "The process approach",
        body: "Requirements are met inside real processes — sales, delivery, change, procurement, incident handling. Embedding a requirement where work already happens produces evidence as a by-product of operation instead of a separate compliance exercise.",
      },
      {
        title: "One control base, many frameworks",
        body: "Security, privacy, continuity, quality and AI governance overlap heavily. Designing a single control base and mapping each framework to it avoids duplicated procedures, conflicting owners and repeated audits of the same evidence.",
      },
    ],
    lifecycle: [
      {
        id: "demand",
        title: "Demand & scope",
        short: "Demand & scope",
        purpose:
          "Scope decides cost, effort and what an auditor will examine. Fixing it first — from who is asking for proof, what they will accept and by when — stops programs from implementing obligations nobody required.",
        practice:
          "We collect customer questionnaires, contract clauses, tender requirements and regulatory notices, then classify each demand by subject type (certifiable standard, attestation, appraisal, law or guidance) and by the evidence it expects.",
        participants: "Executive sponsor, commercial and legal leads, compliance owner",
        inputs: ["Customer and contract requirements", "Regulatory obligations", "Current certificates and reports"],
        outputs: ["Applicability assessment", "Scope statement and boundaries", "Prioritized program roadmap"],
        nodes: [
          { label: "Applicability", detail: "Which standards, laws and schemes actually apply, and which only appear to." },
          { label: "Scope boundaries", detail: "Sites, products, teams, systems and suppliers inside — and explicitly outside — the system." },
        ],
      },
      {
        id: "gap",
        title: "Gap diagnosis",
        short: "Gap diagnosis",
        purpose:
          "A gap analysis measures distance, not effort. Comparing current practice with each requirement shows where the system already works, where it only exists on paper and where nothing exists — the three need very different responses.",
        practice:
          "Requirement-by-requirement interviews, walkthroughs and record sampling. Each gap is rated for audit consequence and remediation effort, and given an owner and dependencies.",
        participants: "Process owners, IT and security leads, HR, procurement",
        inputs: ["Scope statement", "Existing policies and records", "Interviews and walkthroughs"],
        outputs: ["Gap register", "Remediation plan with owners", "Effort and dependency view"],
        nodes: [
          { label: "Gap register", detail: "Every shortfall, rated by audit consequence and effort, with an accountable owner." },
          { label: "Remediation plan", detail: "Sequenced work that closes high-consequence gaps first." },
        ],
      },
      {
        id: "architecture",
        title: "Architecture & controls",
        short: "Architecture & controls",
        purpose:
          "Design is where a system becomes operable or unusable. Controls designed around how teams already work are adopted; controls bolted on from a template are bypassed and later found by an auditor.",
        practice:
          "We design the governance structure, risk method, control set and documented information, mapping each control once to every framework in scope. Procedures are drafted with the people who will run them.",
        participants: "Control owners, process owners, risk and compliance lead",
        inputs: ["Gap register", "Risk assessment", "Framework mappings"],
        outputs: ["Policy and procedure set", "Control matrix mapped to frameworks", "Risk treatment plan"],
        nodes: [
          { label: "Control matrix", detail: "One control base, each control mapped to every applicable requirement." },
          { label: "Risk treatment", detail: "Controls selected and justified against assessed risks and obligations." },
        ],
      },
      {
        id: "evidence",
        title: "Operational evidence",
        short: "Operational evidence",
        purpose:
          "Auditors test operation, not intention. A system needs a period of real use to generate the records — reviews, logs, tickets, minutes — that demonstrate controls work over time.",
        practice:
          "Controls go live, an evidence model defines what each control should produce and where it is kept, and an internal reporting cadence surfaces missing evidence before an auditor does.",
        participants: "Control owners, internal audit, management review members",
        inputs: ["Approved controls", "Evidence model", "Metrics and reporting cadence"],
        outputs: ["Operating records", "Metrics and dashboards", "Management review inputs"],
        nodes: [
          { label: "Evidence model", detail: "For each control: the record it produces, its owner and where it is kept." },
          { label: "Performance metrics", detail: "Measures that show whether the system achieves its objectives." },
        ],
      },
      {
        id: "sustain",
        title: "Pre-audit & sustainment",
        short: "Pre-audit & sustainment",
        purpose:
          "Certification is a checkpoint, not the finish line. Internal audit and management review close the PDCA loop; designing them well is what keeps a system alive through surveillance and recertification.",
        practice:
          "An internal audit cycle and management review are run, findings are corrected, and the system is handed over with a calendar for audits, reviews and evidence refresh.",
        participants: "Internal auditors, top management, system owner",
        inputs: ["Operating records", "Internal audit programme", "Corrective-action log"],
        outputs: ["Internal audit report", "Management review record", "Sustainment calendar"],
        nodes: [
          { label: "Internal audit", detail: "An objective check that the system conforms and is effectively implemented." },
          { label: "Management review", detail: "Top management's formal evaluation of performance, risks and improvement." },
        ],
      },
    ],
    artifacts: [
      {
        title: "Governance",
        items: ["Scope statement and context analysis", "Policy set approved by top management", "Roles, responsibilities and authorities (RACI)"],
      },
      {
        title: "Risk & control",
        items: ["Risk assessment method and risk register", "Risk treatment plan and, where required, Statement of Applicability", "Control matrix mapped across frameworks"],
      },
      {
        title: "Evidence & improvement",
        items: ["Evidence model and records index", "Internal audit programme and reports", "Corrective-action log and management review minutes"],
      },
    ],
    handoff: [
      "Every control has a named owner who can explain and evidence it.",
      "At least one internal audit and management review cycle has been completed.",
      "Open findings have agreed corrective actions and dates.",
      "The sustainment calendar is owned internally, not by Proincite.",
    ],
    linked: [
      { slug: "iso-iec-27001", why: "The reference information security management system; often the anchor of an integrated control base." },
      { slug: "iso-9001", why: "Quality management principles and the process approach that other systems build on." },
      { slug: "iso-iec-42001", why: "Management-system governance for organizations developing or using AI." },
      { slug: "dpdp-act", why: "India's privacy law — obligations that a privacy program must operationalize." },
      { slug: "iso-22301", why: "Business continuity designed into the same management system." },
      { slug: "nist-ai-rmf", why: "Voluntary AI risk practices that complement a certifiable AI management system." },
    ],
    outcomes: [
      { label: "Scoped roadmap", detail: "A prioritized program tied to the obligations that move commercial outcomes first." },
      { label: "Unified control base", detail: "One set of controls mapped to every framework in scope." },
      { label: "Operating system", detail: "Policies, processes and records that run as part of daily work." },
    ],
  },

  training: {
    foundation:
      "Standards distinguish between awareness and competence. Awareness means people know the policy exists and why it matters to them; competence means they can perform a role to a defined standard, shown by education, training or experience, with evidence retained. Training work is designed backwards from that distinction: start from the decisions and tasks each role must perform, then build the smallest learning experience that changes how those tasks are done.",
    principles: [
      {
        title: "Competence is evidenced, not assumed",
        body: "Management-system standards require organizations to determine the competence each role needs, act to acquire it and keep documented evidence. Training records are therefore audit evidence in their own right, and are designed as such.",
      },
      {
        title: "Learn on your own material",
        body: "Adults transfer learning when it uses the situations they face. Exercises built on an organization's own procedures, risks and records turn instruction into practice and expose weak procedures in the process.",
      },
      {
        title: "Role before topic",
        body: "A board member, an implementer and an internal auditor need different depth on the same standard. Curricula are organized by role and decision, not by clause number.",
      },
      {
        title: "Evaluate beyond attendance",
        body: "Useful evaluation looks at more than satisfaction: what was learned, whether behavior changed at work, and whether the system's results improved. Each level needs different evidence.",
      },
    ],
    lifecycle: [
      {
        id: "needs",
        title: "Capability needs analysis",
        short: "Needs analysis",
        purpose:
          "Training without a needs analysis treats every gap as a knowledge gap. Some are process, tooling or authority problems that no course can fix; separating them first keeps training focused where it works.",
        practice:
          "We map roles to the requirements and decisions they own, review audit findings and incidents for capability signals, and agree the competence each role must demonstrate.",
        participants: "HR or L&D lead, system owner, line managers",
        inputs: ["Role descriptions", "Audit findings and incidents", "Regulatory or scheme changes"],
        outputs: ["Role–competence matrix", "Learning needs register"],
        nodes: [
          { label: "Competence matrix", detail: "The capability each role needs, and how it will be evidenced." },
          { label: "Root-cause filter", detail: "Separates true capability gaps from process or tooling problems." },
        ],
      },
      {
        id: "design",
        title: "Curriculum design",
        short: "Curriculum design",
        purpose:
          "Objectives written as observable behavior make learning measurable. Design converts each needed competence into objectives, activities and an assessment method.",
        practice:
          "We build role-based modules, select case material from the client's own environment and define practice exercises and knowledge checks against each objective.",
        participants: "Subject-matter experts, process owners, L&D",
        inputs: ["Competence matrix", "Client procedures and records", "Standard or framework requirements"],
        outputs: ["Learning plan", "Modules and exercises", "Assessment criteria"],
        nodes: [
          { label: "Learning objectives", detail: "Observable behaviors each participant should be able to perform." },
          { label: "Case material", detail: "Exercises built from the organization's own processes and records." },
        ],
      },
      {
        id: "delivery",
        title: "Delivery & practice",
        short: "Delivery & practice",
        purpose:
          "Practice is where understanding becomes skill. Sessions balance explanation of intent with supervised application, so participants leave able to do the task, not just describe it.",
        practice:
          "Workshops, briefings or blended sessions, with exercises such as drafting a risk entry, sampling evidence or conducting a mock interview.",
        participants: "Participants by role, facilitators, process owners as hosts",
        inputs: ["Learning plan", "Exercises", "Logistics and schedule"],
        outputs: ["Completed exercises", "Attendance records"],
        nodes: [
          { label: "Guided practice", detail: "Participants apply requirements to real tasks with feedback." },
          { label: "Leadership briefings", detail: "Short sessions on direction-setting, risk acceptance and oversight." },
        ],
      },
      {
        id: "assessment",
        title: "Assessment of competence",
        short: "Competence check",
        purpose:
          "An auditor will ask how the organization knows its people are competent. Assessment answers that question with evidence instead of attendance alone.",
        practice:
          "Knowledge checks and practical assessments against the agreed criteria, with results recorded per participant and gaps routed to follow-up.",
        participants: "Participants, assessors, line managers",
        inputs: ["Assessment criteria", "Completed exercises"],
        outputs: ["Competence results", "Follow-up actions"],
        nodes: [
          { label: "Knowledge checks", detail: "Short assessments tied to each learning objective." },
          { label: "Practical assessment", detail: "Observed performance of the task itself." },
        ],
      },
      {
        id: "reinforce",
        title: "Reinforcement & records",
        short: "Reinforcement & records",
        purpose:
          "Skills fade and requirements change. Refresher cycles and well-kept records keep competence current and auditable across staff turnover.",
        practice:
          "We hand over training records, refresher triggers (new hires, role changes, new requirements) and awareness content for the wider workforce.",
        participants: "HR or L&D, system owner",
        inputs: ["Competence results", "Change triggers"],
        outputs: ["Training records for the evidence file", "Refresher and awareness plan"],
        nodes: [
          { label: "Evidence file", detail: "Attendance, completion and competence records retained for audit." },
          { label: "Refresh triggers", detail: "Events that prompt retraining: new roles, new rules, findings." },
        ],
      },
    ],
    artifacts: [
      { title: "Planning", items: ["Role–competence matrix", "Learning needs register", "Role-based learning plan"] },
      { title: "Learning materials", items: ["Modules built on client procedures", "Practice exercises and case material", "Knowledge checks and practical assessments"] },
      { title: "Evidence", items: ["Attendance and completion records", "Competence assessment results", "Refresher and awareness schedule"] },
    ],
    handoff: [
      "Each role in scope has a defined competence requirement and evidence of meeting it.",
      "Records are filed where the auditor will look for them.",
      "Refresher triggers are owned by HR or the system owner.",
      "Individual credentials, where relevant, are pursued through their own issuing bodies.",
    ],
    linked: [
      { slug: "iso-iec-27001", why: "Implementer, internal auditor and awareness programs for an ISMS." },
      { slug: "cmmi", why: "Model training so teams understand practice areas before an appraisal." },
      { slug: "iso-iec-42001", why: "AI governance roles and responsibilities, from board to engineering." },
      { slug: "dpdp-act", why: "What India's privacy law means for teams that handle personal data." },
      { slug: "gdpr", why: "Data-protection obligations for teams serving EU individuals." },
      { slug: "iso-9001", why: "Quality principles and the process approach for implementers and auditors." },
    ],
    outcomes: [
      { label: "Competent roles", detail: "People who can perform their part of the system to a defined standard." },
      { label: "Internal audit capability", detail: "An in-house team able to audit objectively." },
      { label: "Auditable records", detail: "Training evidence that answers the auditor's competence questions." },
    ],
  },

  "audits-assessments": {
    foundation:
      "An audit is a systematic, independent and documented process for obtaining objective evidence and evaluating it against agreed criteria. Every word matters: systematic means planned and repeatable; independent means the auditor does not audit their own work; documented means another person can follow the reasoning; and criteria means the result is a comparison, not an opinion. Assessments and technical tests follow the same logic with different evidence — interviews and records for a readiness assessment, exploitation attempts for a penetration test.",
    principles: [
      {
        title: "Principles of auditing",
        body: "Widely used audit guidance (ISO 19011) sets out integrity, fair presentation, due professional care, confidentiality, independence, an evidence-based approach and a risk-based approach. Our audit method is built to honor each one.",
      },
      {
        title: "Criteria define the answer",
        body: "The same evidence can conform to one standard and fail another. Fixing objectives, scope and criteria before fieldwork is what makes findings defensible.",
      },
      {
        title: "Risk-based sampling",
        body: "No audit examines everything. Samples are weighted toward the processes and controls where failure would matter most, and the sampling logic is recorded.",
      },
      {
        title: "Findings drive decisions",
        body: "A finding is useful when an owner can act on it: what was expected, what was found, why it matters and what caused it. Root cause turns a list of nonconformities into an improvement plan.",
      },
    ],
    lifecycle: [
      {
        id: "objective",
        title: "Objective & criteria",
        short: "Objective & criteria",
        purpose:
          "Every audit supports a decision: certify, contract, approve, remediate. Agreeing that decision first determines the criteria, depth and form of report.",
        practice:
          "We confirm the audit type (internal, supplier, readiness, regulatory or technical), the criteria (standard, contract, regulation or control set), scope and any eligibility rules that apply.",
        participants: "Audit sponsor, system owner, compliance lead",
        inputs: ["Decision the result must support", "Applicable criteria", "Prior audit results"],
        outputs: ["Audit charter or engagement letter", "Agreed criteria and scope"],
        nodes: [
          { label: "Audit criteria", detail: "The requirements evidence will be compared against." },
          { label: "Eligibility check", detail: "Confirms the auditor meets any rules the regime sets." },
        ],
      },
      {
        id: "plan",
        title: "Planning & sampling",
        short: "Planning & sampling",
        purpose:
          "A plan allocates limited audit time to the greatest risks. It also gives auditees notice of what will be examined, which reduces disruption without weakening independence.",
        practice:
          "We review documentation, build a risk-weighted sampling approach and agree an audit plan with dates, interviewees and evidence requests.",
        participants: "Lead auditor, audit team, process owners",
        inputs: ["Documented information", "Risk register", "Previous findings"],
        outputs: ["Audit plan", "Sampling rationale", "Evidence request list"],
        nodes: [
          { label: "Audit plan", detail: "Who, what, when and against which requirements." },
          { label: "Sampling logic", detail: "Why these records and processes were selected." },
        ],
      },
      {
        id: "fieldwork",
        title: "Fieldwork & evidence",
        short: "Fieldwork & evidence",
        purpose:
          "Conclusions must rest on verifiable evidence. Fieldwork triangulates interviews, observation and records so that no finding depends on a single source.",
        practice:
          "Interviews, walkthroughs, record sampling and, for technical testing, controlled vulnerability assessment and penetration testing within agreed rules of engagement.",
        participants: "Audit team, interviewees, technical contacts",
        inputs: ["Audit plan", "Access to people, systems and records"],
        outputs: ["Working papers", "Evidence log", "Technical test results"],
        nodes: [
          { label: "Triangulated evidence", detail: "Interviews, observation and records that corroborate each other." },
          { label: "Technical testing", detail: "Vulnerability assessment and penetration testing within agreed rules." },
        ],
      },
      {
        id: "findings",
        title: "Findings & grading",
        short: "Findings & grading",
        purpose:
          "Grading tells owners where to act first. Findings are classified by severity and audit consequence, with root cause, so effort goes to systemic weaknesses rather than symptoms.",
        practice:
          "Each finding states the requirement, the evidence, the gap and its likely cause. Findings are confirmed with owners at a closing meeting before the report is issued.",
        participants: "Lead auditor, process owners, sponsor",
        inputs: ["Working papers", "Evidence log"],
        outputs: ["Graded findings", "Root-cause analysis", "Closing meeting record"],
        nodes: [
          { label: "Severity grading", detail: "Major, minor and observation — or risk-rated for technical issues." },
          { label: "Root cause", detail: "The underlying reason a control failed, not just the symptom." },
        ],
      },
      {
        id: "follow-up",
        title: "Reporting & verification",
        short: "Reporting & follow-up",
        purpose:
          "An audit is only finished when its findings are addressed. Follow-up verification confirms that corrective actions were implemented and actually work.",
        practice:
          "We issue the report, review corrective-action plans for adequacy and re-test or re-sample to verify closure.",
        participants: "Sponsor, process owners, audit team",
        inputs: ["Graded findings", "Corrective-action plans"],
        outputs: ["Audit or assessment report", "Verification of closure"],
        nodes: [
          { label: "Report", detail: "Conclusions written for the decision the audit supports." },
          { label: "Closure verification", detail: "Re-test or re-sample to confirm actions are effective." },
        ],
      },
    ],
    artifacts: [
      { title: "Planning", items: ["Audit charter or engagement letter", "Audit plan and sampling rationale", "Evidence request list"] },
      { title: "Fieldwork", items: ["Working papers and evidence log", "Interview and walkthrough notes", "Technical test results within rules of engagement"] },
      { title: "Reporting", items: ["Graded findings with root cause", "Audit or assessment report", "Corrective-action review and closure verification"] },
    ],
    handoff: [
      "Every finding is accepted by an owner with a corrective action and date.",
      "Technical findings have been re-tested where re-testing was agreed.",
      "The report states its criteria, scope, sampling and limitations.",
      "Internal audit results are not presented as a certification decision.",
    ],
    linked: [
      { slug: "iso-iec-27001", why: "Internal and readiness audits of an information security management system." },
      { slug: "soc-reports", why: "Readiness testing before a CPA firm's attestation fieldwork." },
      { slug: "pci-dss", why: "Gap and readiness assessment against payment card security requirements." },
      { slug: "hipaa", why: "Risk analysis and safeguard assessment for health information." },
      { slug: "vapt", why: "Vulnerability assessment and penetration testing of applications and infrastructure." },
      { slug: "rbi-audits", why: "Assessments connected to Indian financial-sector expectations, where eligibility rules are met." },
    ],
    outcomes: [
      { label: "Objective evidence", detail: "Conclusions grounded in records, observation and testing." },
      { label: "Graded findings", detail: "Weaknesses ranked by consequence, with root cause." },
      { label: "Verified closure", detail: "Confirmation that corrective actions actually work." },
    ],
  },

  "certification-readiness": {
    foundation:
      "Third-party proof comes in distinct forms, and each follows its own logic. A management-system certificate is issued by a certification body, ideally one accredited by a national accreditation body, after a two-stage audit, and is maintained through surveillance on a three-year cycle. An attestation report — such as a SOC report — is a licensed CPA firm's opinion on controls. A CMMI appraisal result is a rating produced by a certified lead appraiser using a defined method. Readiness work prepares an organization for whichever outcome it needs. It never substitutes for the independent body that issues it.",
    principles: [
      {
        title: "The conformity-assessment chain",
        body: "Accreditation bodies assess certification bodies; certification bodies audit organizations. Choosing an appropriately accredited body matters because buyers and regulators often recognize certificates only from accredited bodies.",
      },
      {
        title: "Impartiality",
        body: "Certification bodies may not consult for the organizations they certify. Readiness support and the certifying audit are therefore deliberately separate. We prepare; the independent body decides.",
      },
      {
        title: "Two-stage audit logic",
        body: "Stage 1 tests whether the system is designed and documented and the organization is ready; Stage 2 tests whether it operates effectively. Readiness work mirrors both stages, so neither produces surprises.",
      },
      {
        title: "Certification as a cycle",
        body: "A certificate starts a cycle of surveillance audits and recertification. Readiness work includes the routines that keep the result valid, not just the first audit.",
      },
    ],
    lifecycle: [
      {
        id: "scheme",
        title: "Scheme & body selection",
        short: "Scheme & body",
        purpose:
          "The wrong scheme or body can produce a valid result that the buyer does not accept. Selection starts from who must rely on the result and what they recognize.",
        practice:
          "We compare schemes and assessment routes, confirm scope wording and help shortlist appropriately accredited or authorized certification bodies, appraisers or audit firms.",
        participants: "Executive sponsor, commercial lead, system owner",
        inputs: ["Buyer and regulator requirements", "Intended scope", "Timeline"],
        outputs: ["Scheme comparison", "Recommended path", "Body shortlist criteria"],
        nodes: [
          { label: "Scheme fit", detail: "Certificate, attestation report or appraisal — whichever the relying party accepts." },
          { label: "Accreditation check", detail: "Confirms the body's accreditation or authorization covers the scope." },
        ],
      },
      {
        id: "baseline",
        title: "Readiness baseline",
        short: "Readiness baseline",
        purpose:
          "Readiness is measured against the auditor's actual tests. A baseline converts a general sense of preparedness into a scored list of remaining gaps.",
        practice:
          "Requirement-by-requirement review of documented information and operating records, producing a readiness score and remaining-gap list.",
        participants: "System owner, control owners",
        inputs: ["Documented system", "Operating records", "Scheme requirements"],
        outputs: ["Readiness score", "Remaining-gap list", "Evidence index"],
        nodes: [
          { label: "Evidence index", detail: "Each requirement mapped to the records that demonstrate it." },
          { label: "Gap list", detail: "What still has to be in place before the audit." },
        ],
      },
      {
        id: "mock",
        title: "Pre-assessment & mock audit",
        short: "Mock audit",
        purpose:
          "Rehearsal under realistic conditions exposes weak evidence and nervous interviews while there is time to fix them.",
        practice:
          "A structured mock audit that follows the scheme's method: opening meeting, interviews, sampling and graded findings.",
        participants: "Interviewees, control owners, mock audit team",
        inputs: ["Evidence index", "Audit plan modeled on the scheme"],
        outputs: ["Mock audit findings", "Interview coaching notes"],
        nodes: [
          { label: "Stage 1 rehearsal", detail: "Design, documentation and readiness tested as the auditor would." },
          { label: "Stage 2 rehearsal", detail: "Operating effectiveness tested through interviews and samples." },
        ],
      },
      {
        id: "audit-day",
        title: "Audit-day coordination",
        short: "Audit-day support",
        purpose:
          "Good logistics let the auditor spend time on evidence, not on finding it. Support is limited to coordination so the auditor's independence is never in question.",
        practice:
          "Evidence logistics, scheduling, guide support and coaching for interviewees. The auditor's judgment is never influenced or answered on the organization's behalf.",
        participants: "System owner, guides, interviewees",
        inputs: ["Audit plan from the body", "Evidence index"],
        outputs: ["Organized evidence delivery", "Daily issue log"],
        nodes: [
          { label: "Evidence logistics", detail: "The right record in front of the auditor at the right time." },
          { label: "Independence", detail: "Coordination only; the auditor's conclusions remain their own." },
        ],
      },
      {
        id: "surveillance",
        title: "Findings closure & surveillance",
        short: "Closure & surveillance",
        purpose:
          "Findings must be corrected, often within deadlines set by the body, and the system must keep operating to stay certified.",
        practice:
          "Root-cause analysis and corrective-action plans for audit findings, then a surveillance and recertification calendar with internal audit and review routines.",
        participants: "System owner, control owners, top management",
        inputs: ["Audit report", "Body deadlines"],
        outputs: ["Corrective-action plan", "Surveillance calendar"],
        nodes: [
          { label: "Corrective actions", detail: "Cause-based fixes submitted within the body's deadlines." },
          { label: "Surveillance cycle", detail: "Routines that keep the certificate valid between audits." },
        ],
      },
    ],
    artifacts: [
      { title: "Selection", items: ["Scheme comparison and recommended path", "Certification body shortlist criteria", "Scope wording for the certificate or report"] },
      { title: "Readiness", items: ["Readiness score and remaining-gap list", "Evidence index mapped to requirements", "Mock audit findings and coaching notes"] },
      { title: "Sustainment", items: ["Corrective-action plan for audit findings", "Surveillance and recertification calendar", "Internal audit and management review schedule"] },
    ],
    handoff: [
      "The organization, not Proincite, holds the relationship with the certifying body.",
      "Audit findings have cause-based corrective actions within the body's deadlines.",
      "The surveillance calendar and its owners are in place.",
      "Any scheme-specific role for Proincite is confirmed in writing at proposal stage.",
    ],
    linked: [
      { slug: "iso-iec-27001", why: "Two-stage certification of an information security management system." },
      { slug: "soc-reports", why: "Readiness for a SOC 1 or SOC 2 attestation by a licensed CPA firm." },
      { slug: "cmmi", why: "Preparation for an appraisal led by a certified lead appraiser." },
      { slug: "iso-9001", why: "Quality management certification, often the first in an integrated system." },
      { slug: "iso-iec-20000-1", why: "IT service management certification for service providers." },
      { slug: "iso-iec-42001", why: "Certification of an AI management system." },
    ],
    outcomes: [
      { label: "Right scheme", detail: "A result the buyer or regulator will actually accept." },
      { label: "Audit-ready evidence", detail: "Every requirement mapped to records that demonstrate it." },
      { label: "Sustained result", detail: "Routines that carry the certificate through surveillance." },
    ],
  },
};

/** Root of the /services overview mindmap. */
export const OVERVIEW_ROOT = {
  label: "One unified control base",
  detail:
    "Every discipline works on the same foundation: one set of controls, owners and evidence, mapped once to each standard, law or scheme in scope. Advisory builds it, training makes people competent to run it, audits test it, and readiness work carries it through independent assessment.",
};

/** Ways third-party proof is produced; used on /services. */
export const PROOF_ROUTES: { title: string; issuer: string; detail: string }[] = [
  {
    title: "Certification",
    issuer: "Certification body",
    detail:
      "Conformity of a management system to a certifiable standard, confirmed through a two-stage audit and surveillance. Recognition depends on the body's accreditation.",
  },
  {
    title: "Attestation",
    issuer: "Licensed CPA firm",
    detail: "An independent opinion on the design, and for Type II the operating effectiveness, of controls — for example SOC reports.",
  },
  {
    title: "Appraisal",
    issuer: "Certified lead appraiser",
    detail: "A rating against a capability or maturity model, produced using the model owner's defined method — for example CMMI.",
  },
  {
    title: "Regulatory compliance",
    issuer: "Regulator or courts",
    detail: "Laws carry no certificate. Compliance is shown through records, assessments and, where required, filings or audits by eligible auditors.",
  },
];

/** Page-specific copy for /services/[slug]: search metadata and section intros. */
export const SERVICE_PAGE_COPY: Record<
  PillarSlug,
  {
    metaTitle: string;
    metaDescription: string;
    lifecycleIntro: string;
    standardsIntro: string;
    /** Closing call-to-action steps specific to this service. */
    nextSteps: readonly (readonly [string, string])[];
  }
> = {
  advisory: {
    metaTitle: "Standards Advisory & Implementation Services",
    metaDescription:
      "Standards advisory from deciding which obligations apply to a working management system: gap analysis, control architecture, evidence design and ownership.",
    lifecycleIntro:
      "Advisory starts with the obligation, not the standard. The phases move from deciding what you must demonstrate to a system your own staff can operate. They overlap, but none is skipped.",
    standardsIntro:
      "The subjects advisory work most often implements. The note beside each explains why it lands here; the linked guide covers its structure and obligations.",
    nextSteps: [
      ["Name the obligation", "The customer, regulator or board request behind the work, and its deadline."],
      ["Applicability review", "We confirm which standards or laws actually apply and where scope should stop."],
      ["Scoped first phase", "Usually a gap analysis, proposed in writing with deliverables and owners."],
    ],
  },
  training: {
    metaTitle: "Compliance Training & Capability Building",
    metaDescription:
      "Role-based training for executives, implementers and internal auditors, built on your own scope and evidence, so capability stays after the course ends.",
    lifecycleIntro:
      "Training is designed backwards from what people must be able to do on the job. Each phase tests that aim, from needs analysis to reinforcement once the course is over.",
    standardsIntro:
      "The subjects training most often covers. Where an external exam or credential is involved, the linked guide identifies who issues it and what it does and does not prove.",
    nextSteps: [
      ["Describe the roles", "Who needs to be able to do what, and which standard or law is involved."],
      ["Needs analysis", "We compare current capability with the on-the-job outcomes you need."],
      ["Program proposal", "Modules, formats and assessments in writing, with any external exam issuer named."],
    ],
  },
  "audits-assessments": {
    metaTitle: "Internal Audits & Security Assessments",
    metaDescription:
      "Independent internal, supplier and regulatory-readiness audits plus VAPT, planned on ISO 19011 principles, with graded findings and verified corrective action.",
    lifecycleIntro:
      "An audit is only as good as its objective and criteria. The phases follow ISO 19011's logic, from agreeing what the audit must decide to verifying that corrective action worked.",
    standardsIntro:
      "The criteria audits and assessments are most often run against. Each guide explains what conformity looks like and who is able to confirm it formally.",
    nextSteps: [
      ["State the decision", "What the audit must inform: certification, a supplier choice or regulator readiness."],
      ["Criteria and scope", "We agree the criteria, sampling boundaries and auditor independence."],
      ["Written audit plan", "Objectives, schedule, evidence requests and reporting format, fixed before fieldwork."],
    ],
  },
  "certification-readiness": {
    metaTitle: "Certification & Appraisal Readiness Support",
    metaDescription:
      "Preparation for ISO certification audits, SOC 2 attestation and CMMI appraisals: scheme choice, baseline, mock audit, audit-day support and surveillance.",
    lifecycleIntro:
      "Readiness work ends where the independent assessor's begins. The phases prepare you for each step of the scheme's own process, through to surveillance and renewal.",
    standardsIntro:
      "The schemes readiness work most often prepares for. Each guide states who grants the result: a certification body, a licensed CPA firm or an authorized lead appraiser.",
    nextSteps: [
      ["Name the scheme", "The certificate, report or rating you need, and who will grant it."],
      ["Readiness baseline", "We compare your current evidence with what the assessor will test."],
      ["Readiness plan", "Remediation, mock audit and timing set against the assessor's schedule."],
    ],
  },
};
