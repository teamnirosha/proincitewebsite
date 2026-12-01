import type { EntryDepth } from "./types";

export const CAPABILITY_DEPTH: Record<string, EntryDepth> = {
  "iso-27001-training": {
    foundation:
      "An ISMS is only as good as the judgement of the people who design and audit it. Implementer training builds the ability to turn risk into proportionate controls; auditor training builds the discipline to test whether those controls work using objective evidence. The two roles rest on different principles: implementers optimize for fit and effectiveness, while auditors rely on independence, sampling and evidence-based conclusions as described in ISO 19011. Separating them in training mirrors how a credible ISMS separates doing from checking.",
    structure: [
      { label: "Requirements core", detail: "Clauses 4 to 10 of ISO/IEC 27001: context, leadership, planning, support, operation, performance evaluation and improvement." },
      { label: "Annex A & SoA", detail: "Reference controls, how they are selected through risk treatment and justified in the Statement of Applicability." },
      { label: "Implementer track", detail: "Scoping, risk methodology, policy writing, control rollout, metrics and management review." },
      { label: "Auditor track", detail: "Audit principles and programme management per ISO 19011, with ISO/IEC 27006 informing certification-body audits." },
      { label: "Assessment", detail: "Course exams and, separately, personnel certification by bodies that set their own criteria; confirm recognition before enrolling." },
    ],
    deliverables: [
      "Role-based training needs analysis for the ISMS team and internal auditors",
      "Worked risk assessment and draft Statement of Applicability from course exercises",
      "Internal audit plan, checklist and sample nonconformity reports",
      "Individual competence records retained as ISMS evidence of awareness and competence",
    ],
    approach: [
      { title: "Define roles", detail: "Decide who needs implementer, internal auditor or lead auditor capability." },
      { title: "Check recognition", detail: "Confirm the course provider and any personnel certification body meet your needs." },
      { title: "Learn on real scope", detail: "Use the organization's own scope and risks in exercises where possible." },
      { title: "Apply", detail: "Run an internal audit or risk assessment soon after training to embed the skills." },
      { title: "Record competence", detail: "Keep training and assessment records as evidence for the ISMS competence requirement." },
    ],
    outcomes: [
      "Staff who can run or audit an ISMS against ISO/IEC 27001.",
      "Competence records that support the standard's own competence requirement.",
      "Individual course or personnel certificates held by people; training does not certify the organization.",
    ],
  },
  pmp: {
    foundation:
      "Project management credentials try to answer a hiring question: can this person deliver, not just recite terms? PMI's design combines verified experience, formal education and an exam built from a role delineation study of what practising project managers actually do. Because methods evolve, the exam covers predictive, agile and hybrid delivery, and the credential must be renewed through ongoing learning. The result signals both knowledge and a track record.",
    structure: [
      { label: "Eligibility", detail: "Education level, documented project leadership experience and required project management education hours, as PMI defines them." },
      { label: "Exam domains", detail: "People, Process and Business Environment, weighted according to PMI's current Exam Content Outline; confirm the edition in force." },
      { label: "Delivery approaches", detail: "Questions span predictive, agile and hybrid approaches across the domains." },
      { label: "Application audit", detail: "PMI may audit applications and ask for verification of experience and education." },
      { label: "Maintenance", detail: "Professional development units earned over a three-year cycle keep the credential active." },
    ],
    deliverables: [
      "Eligibility checklist and project experience log for the PMI application",
      "Certificate of completed project management education hours",
      "Study plan mapped to the current Exam Content Outline domains",
      "Practice exam results and a gap list by domain",
      "PDU plan for the three-year renewal cycle",
    ],
    approach: [
      { title: "Check eligibility", detail: "Confirm education, experience and training hours against current PMI rules." },
      { title: "Document experience", detail: "Write project descriptions that show leadership across the project lifecycle." },
      { title: "Study by domain", detail: "Prepare against the current Exam Content Outline, using scenario practice for agile and hybrid questions." },
      { title: "Sit the exam", detail: "Schedule once practice results are consistently strong across all domains." },
      { title: "Maintain", detail: "Track PDUs from work, learning and giving back over the renewal cycle." },
    ],
    outcomes: [
      "An individual PMP credential awarded by PMI, not by Proincite or any training provider.",
      "Demonstrable fluency in predictive, agile and hybrid delivery approaches.",
      "A structured plan for continuing professional development.",
    ],
  },
  "six-sigma": {
    foundation:
      "Six Sigma starts from a simple observation: customers feel variation, not averages. A process that is right on average but inconsistent still produces defects, so the method measures variation statistically and attacks its root causes. DMAIC forces a team to define the problem and prove the measurement system before changing anything, which prevents fixes based on opinion. The control phase then locks gains in so the process does not drift back.",
    structure: [
      { label: "Define", detail: "Problem statement, customer requirements, scope and project charter." },
      { label: "Measure", detail: "Baseline performance, data collection plan and measurement-system analysis." },
      { label: "Analyze", detail: "Root-cause analysis using statistical and graphical tools to confirm causes with data." },
      { label: "Improve", detail: "Design, pilot and validate solutions that address verified causes." },
      { label: "Control", detail: "Control plans, statistical process control and handover to the process owner." },
      { label: "Belt levels", detail: "Yellow, Green, Black and Master Black Belt reflect depth of training and project leadership; criteria differ by issuing body." },
    ],
    deliverables: [
      "Project charter with problem statement, scope and business case",
      "Measurement-system analysis and baseline capability study",
      "Root-cause analysis record with supporting data",
      "Pilot results and validated improvement plan",
      "Control plan and handover sign-off from the process owner",
    ],
    approach: [
      { title: "Pick the belt and issuer", detail: "Match the belt level to the role and check the issuing body's exam and project requirements." },
      { title: "Choose a real project", detail: "Select a scoped problem with measurable impact and a willing process owner." },
      { title: "Work through DMAIC", detail: "Apply each phase with tollgate reviews before moving on." },
      { title: "Prove the result", detail: "Show the improvement statistically and document the control plan." },
      { title: "Complete assessment", detail: "Submit the project and sit the exam the issuing body requires." },
    ],
    outcomes: [
      "An individual belt credential from the chosen issuing body; belts are personal, not organizational.",
      "A completed improvement project with verified results.",
      "In-house capability to run data-driven improvement.",
    ],
  },
  "agile-scrum": {
    foundation:
      "Scrum rests on empiricism: in complex work you cannot predict everything up front, so you inspect frequent results and adapt. Short sprints create regular feedback loops, and transparency of the backlog and increment makes real progress visible. Clear accountabilities stop the team from waiting on unclear decisions. Training matters because Scrum is easy to describe and hard to practise well under real constraints.",
    structure: [
      { label: "Accountabilities", detail: "Product Owner, Scrum Master and Developers, as defined in the current Scrum Guide." },
      { label: "Events", detail: "The Sprint containing Sprint Planning, Daily Scrum, Sprint Review and Sprint Retrospective." },
      { label: "Artifacts", detail: "Product Backlog, Sprint Backlog and Increment, each with a commitment: Product Goal, Sprint Goal and Definition of Done." },
      { label: "Values", detail: "Commitment, focus, openness, respect and courage underpin the framework." },
      { label: "Credential paths", detail: "Bodies such as Scrum.org, Scrum Alliance and PMI offer role credentials with different assessment models." },
    ],
    deliverables: [
      "Team working agreement and Definition of Done",
      "Refined Product Backlog with a stated Product Goal",
      "Sprint plan with Sprint Goal and capacity view",
      "Retrospective actions tracked across sprints",
      "Individual credential plan naming the chosen issuer and role",
    ],
    approach: [
      { title: "Assess current practice", detail: "Observe how the team plans, delivers and reviews work today." },
      { title: "Train by role", detail: "Give Product Owners, Scrum Masters and Developers training focused on their accountabilities." },
      { title: "Run real sprints", detail: "Apply the framework on live work with coaching through several sprints." },
      { title: "Fit governance", detail: "Connect sprint artifacts to reporting, risk and compliance needs." },
      { title: "Choose credentials", detail: "Select a credential path and issuer that suits each role." },
    ],
    outcomes: [
      "Teams that plan, deliver and review work using Scrum as practised.",
      "Individual role credentials from recognized issuers, held by people rather than the organization.",
      "Agile delivery that still meets governance and compliance expectations.",
    ],
  },
  "iaap-credentials": {
    foundation:
      "Accessibility failures are usually not deliberate; they come from teams who do not know how disabled people use technology. IAAP's credentials split that knowledge into two layers: understanding disability, design principles and law, and the technical skill to build and test accessible web content. Requiring both for the senior credential reflects that compliance needs empathy and engineering together. Continuing education keeps holders current as standards such as WCAG are revised.",
    structure: [
      { label: "CPACC", detail: "Certified Professional in Accessibility Core Competencies: disabilities, accessibility and universal design, and standards, laws and management strategies." },
      { label: "WAS", detail: "Web Accessibility Specialist: technical knowledge of WCAG, ARIA, accessible coding and assistive-technology testing." },
      { label: "CPWA", detail: "Certified Professional in Web Accessibility, earned by holding both CPACC and WAS." },
      { label: "Examination", detail: "Each credential is earned by passing IAAP's exam; confirm current exam outlines and eligibility." },
      { label: "Maintenance", detail: "Credentials are maintained through continuing education and renewal as IAAP requires." },
    ],
    deliverables: [
      "Credential pathway plan by role: CPACC for broad roles, WAS for technical roles",
      "Study plan mapped to the current IAAP exam body of knowledge",
      "Practice accessibility audit of a real page against WCAG success criteria",
      "Assistive-technology test notes from screen reader and keyboard testing",
      "Continuing-education log for credential renewal",
    ],
    approach: [
      { title: "Map roles", detail: "Decide who needs core competencies, technical depth or both." },
      { title: "Learn the foundations", detail: "Cover disability models, universal design and relevant accessibility law." },
      { title: "Practise testing", detail: "Audit real products with WCAG criteria and assistive technologies." },
      { title: "Sit the exams", detail: "Schedule CPACC, WAS or both once practice performance is consistent." },
      { title: "Embed and renew", detail: "Bring the skills into design and release workflows and log continuing education." },
    ],
    outcomes: [
      "Individual IAAP credentials awarded by IAAP to the people who pass its exams.",
      "Team members who can audit and fix accessibility issues against WCAG.",
      "Accessibility built into delivery rather than checked only at the end.",
    ],
  },
};
