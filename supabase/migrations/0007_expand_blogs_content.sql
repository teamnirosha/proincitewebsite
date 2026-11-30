-- Expand the six seeded blog articles in place (title, summary, body, reading time).
-- Run in the Supabase SQL Editor. Idempotent: each update applies only while the
-- stored row differs from this text (md5 fingerprint), so re-running changes
-- nothing and keeps updated_at stable.
-- published_at, status, category and slug are left untouched. Rows that do not
-- exist are skipped (fresh setups get this text from 0004_seed_blogs.sql).
-- Titles are shortened to fit the 60-character title-tag rule; edit any of this
-- afterwards in /admin.

begin;

-- iso-27001-beyond-the-certificate: 977 words, 5 min
update blogs set
  title = $p$ISO/IEC 27001: running an ISMS after Stage 2$p$,
  dek = $p$Passing Stage 2 is only the starting line. Here is how to structure risk reviews, Annex A ownership and evidence trails so surveillance audits stay routine.$p$,
  body_md = $p$## Why audit-driven programs stall

![Architectural glass corridor representing structured information security governance](/images/pillar-advisory.webp)

Many organizations treat **ISO/IEC 27001** as a documentation sprint before a certification audit. Policies are drafted in isolation, approved once and filed away.

A certificate shows that, on the audit days, the ISMS met the standard's requirements. It does not show the system will keep working.

- Policies that have not been reviewed since the business changed its products, sites or cloud providers
- A risk register last updated in the weeks before Stage 2
- Annex A controls "owned" by the security team alone, with no operational owner
- An internal audit squeezed in shortly before each surveillance visit
- Management review minutes that repeat the previous year's agenda

> **Takeaway:** treat certification as a by-product of running the ISMS well, not as the goal. If the system only moves before audits, auditors will see it.

## What the standard actually requires

### Clauses 4 to 10

The requirements sit in clauses 4 to 10, which follow the harmonized structure shared with other ISO management system standards. In practice they ask you to:

- Define the **context and scope** of the ISMS, including interested parties and their requirements (clause 4)
- Show **leadership** commitment, an information security policy and clear roles (clause 5)
- Run a repeatable **risk assessment** and **risk treatment** process, and set measurable security objectives (clause 6)
- Provide resources, competence, awareness and controlled documented information (clause 7)
- Operate the planned controls and re-assess risk when things change (clause 8)
- Monitor performance, run **internal audits** and hold **management reviews** (clause 9)
- Handle nonconformities with corrective action and keep improving (clause 10)

### Annex A and the Statement of Applicability

Annex A of the 2022 edition lists **93 reference controls** in four themes: organizational (37), people (8), physical (14) and technological (34). It is a reference set, not a checklist.

## Making risk management a working routine

A risk assessment that is never revisited is the most common reason an ISMS drifts.

Agree in advance which events trigger a fresh look at risk:

- Launching a product or entering a new market
- Onboarding a supplier that will handle sensitive information
- Moving workloads to a new cloud platform or region
- A significant security incident or near miss
- Organizational changes such as an acquisition or restructuring

Risk owners, not the security team, should accept residual risk. That keeps decisions with the people accountable for the business outcome, and it gives auditors a clear trail from risk to treatment to acceptance.

> **Takeaway:** put risk review on the change calendar. When a trigger occurs, the review should happen as part of that change, not at the next audit.

## Giving Annex A controls real owners

Controls hold up best when they are built into workflows teams already run, and when the evidence is produced by those workflows. Some examples:

- **Access rights (A.5.18) and privileged access (A.8.2):** owned by IT with HR, evidenced by joiner, mover and leaver tickets and periodic access reviews
- **Change management (A.8.32):** owned by engineering, evidenced by approved change records and deployment logs
- **Management of technical vulnerabilities (A.8.8):** owned by infrastructure teams, evidenced by scan results and remediation tickets against agreed timelines
- **Cloud services (A.5.23) and supplier relationships (A.5.19 to A.5.22):** owned by procurement and service owners, evidenced by due diligence records and contract clauses
- **Incident management (A.5.24 to A.5.28):** owned by operations and security, evidenced by incident records and post-incident reviews
- **Awareness and training (A.6.3):** owned by HR or learning teams, evidenced by completion records

When each owner knows what "done" looks like and where the evidence lives, preparing for an audit becomes a matter of retrieval rather than reconstruction.

## Surviving surveillance and recertification

Certification follows a predictable cycle. An accredited certification body runs a **Stage 1** audit, which reviews documentation and readiness, then a **Stage 2** audit of whether the ISMS is implemented and effective.

Auditors classify findings as major or minor **nonconformities** or as opportunities for improvement. Clause 10 expects corrective action that addresses root causes, not only the immediate symptom. Before each surveillance visit, check that:

- The internal audit programme covered the scope over the cycle, with findings tracked to closure
- Management review considered the required inputs, including audit results, objectives and changes in risk
- The SoA and risk treatment plan reflect current controls
- Corrective actions from the previous audit are closed, with evidence that they worked

Proincite helps organizations scope the ISMS, design a workable risk method, assign control ownership, run internal audits and prepare for certification audits. The certification decision itself rests with an independent, accredited certification body.

| Cycle | Focus | Primary evidence | Typical cadence |
| --- | --- | --- | --- |
| **Stage 1 & Stage 2** | Design and initial operation | Scope, SoA, risk treatment plan, initial logs | Year 1 |
| **Surveillance 1 & 2** | Continued effectiveness | Risk review minutes, internal audits, CAPA | Years 2 and 3 |
| **Recertification** | Full ISMS re-examination | Three-year trend data, updated scope and Annex A | Every 3 years |

## Sources to check

- ISO/IEC 27001:2022, Information security management systems: Requirements, and Amendment 1:2024 (climate action changes), published by ISO and IEC at iso.org
- ISO/IEC 27002:2022, Information security controls, for implementation guidance on each Annex A control
- IAF MD 26, transition requirements for ISO/IEC 27001:2022, published by the International Accreditation Forum at iaf.nu
- ISO/IEC 27006-1, requirements for bodies providing audit and certification of information security management systems$p$,
  reading_minutes = 5,
  updated_at = now()
where slug = $p$iso-27001-beyond-the-certificate$p$
  and md5(concat_ws('|', title, dek, body_md, reading_minutes::text)) <> '28b51dbf421bfa6f95ab7b1c157ca84d';

-- dpdp-act-and-gdpr-practical-overlap: 1070 words, 5 min
update blogs set
  title = $p$DPDP Act and GDPR: one privacy control base$p$,
  dek = $p$Indian service providers and global teams often sit under both regimes. A shared privacy control base avoids duplicating consent, notice and vendor workflows.$p$,
  body_md = $p$## Two laws, one set of operations

![Modern atrium symbolizing unified privacy governance across jurisdictions](/images/editorial-atrium.webp)

Many organizations in India process personal data that falls under both India's **Digital Personal Data Protection Act, 2023** (DPDP Act) and the EU **General Data Protection Regulation** (GDPR).

Scope works differently under each law. The DPDP Act applies to processing of **digital personal data** within India, and to processing outside India connected with offering goods or services to people in India.

The DPDP Act also exempts much outsourced processing, where an Indian company processes data of people outside India under a contract with a foreign party, from many of its provisions.

## Terms that map, and terms that do not

### Roles

- A **Data Fiduciary** under the DPDP Act broadly corresponds to a GDPR **controller**
- A **Data Processor** processes on a fiduciary's behalf, much like a GDPR **processor**
- A **Data Principal** corresponds to a GDPR **data subject**; for children and some persons with disabilities, it includes the parent or lawful guardian

The DPDP Act adds the **Significant Data Fiduciary**, a category the government notifies based on factors such as the volume and sensitivity of data processed.

### Scope of data

GDPR covers all personal data, whether processed automatically or held in a structured filing system, and gives extra protection to **special categories** such as health data.

| Concept | GDPR term | India DPDP Act term | Practical note |
| --- | --- | --- | --- |
| **Individual** | Data subject | Data Principal | Holds access, correction and erasure rights |
| **Decision-maker** | Controller | Data Fiduciary | Bears primary accountability for processing |
| **Vendor** | Processor | Data Processor | Acts only under fiduciary instructions |
| **Regulator** | Supervisory authority | Data Protection Board of India | Enforces breach and compliance duties |

## Lawful grounds: consent and legitimate uses

GDPR offers six lawful bases in Article 6, including contract, legal obligation and **legitimate interests**. The DPDP Act allows processing on **consent** or for certain **legitimate uses** listed in section 7.

Consent under the DPDP Act must be free, specific, informed, unconditional and unambiguous, given by a clear affirmative action.

For children, the DPDP Act requires verifiable consent of a parent or lawful guardian for anyone under 18. It prohibits tracking, behavioural monitoring and targeted advertising directed at children, subject to notified exemptions.

> **Takeaway:** start every processing activity by recording its basis under both laws. Where GDPR relies on legitimate interests, decide early what the Indian basis will be.

## Rights, breaches and cross-border transfers

Both laws give individuals rights, but the lists differ. The DPDP Act provides rights to information about processing, to correction and erasure, to grievance redressal and to nominate another person to exercise rights in the event of death or incapacity.

Breach notification also works on different terms:

- **DPDP Act:** a Data Fiduciary must inform the **Data Protection Board of India** and each affected Data Principal of a personal data breach, in the form and manner the Rules prescribe. There is no risk threshold for informing individuals.
- **GDPR:** controllers notify the supervisory authority within 72 hours where feasible, unless the breach is unlikely to result in a risk. They inform individuals when the risk to them is high.

On transfers, the DPDP Act permits transfers outside India except to countries the government restricts by notification. Sector rules with stricter requirements, such as those from financial regulators, continue to apply.

Penalties differ too. The DPDP Act sets penalties of up to ₹250 crore for failing to take reasonable security safeguards.

## Building one control base

A practical shared program usually includes:

- A **single data inventory** that tags each processing activity with its lawful basis under each law, its data categories and its transfer routes
- **Layered notices** that meet the DPDP Act's itemized notice and GDPR's transparency requirements, available in the languages your users need
- **Consent records** that capture what was agreed, when and how, and that make withdrawal simple
- One **rights request workflow**, with timelines set per law and identity checks proportionate to the request
- A **breach playbook** that runs both notification clocks in parallel and drafts messages for authorities and individuals
- **Vendor contracts** that bind processors to security, confidentiality, deletion and assistance obligations under both regimes
- **Retention rules** that erase data once its purpose is served, in line with the DPDP Act's erasure duty and GDPR's storage limitation principle

Proincite helps teams map their processing, design shared controls and run day-to-day privacy operations, including as a virtual Data Protection Officer. This article is general orientation, not legal advice.

## Sources to check

- The Digital Personal Data Protection Act, 2023, published by the Ministry of Electronics and Information Technology at meity.gov.in
- The Digital Personal Data Protection Rules, 2025, published by the same ministry
- Regulation (EU) 2016/679 (General Data Protection Regulation), on EUR-Lex
- European Data Protection Board guidelines on consent, personal data breach notification and the interplay between Article 3 and Chapter V, at edpb.europa.eu$p$,
  reading_minutes = 4,
  updated_at = now()
where slug = $p$dpdp-act-and-gdpr-practical-overlap$p$
  and md5(concat_ws('|', title, dek, body_md, reading_minutes::text)) <> '8fd4f010dda52f5e226513e6beeaac72';

-- soc-2-readiness-without-last-minute-surprises: 962 words, 5 min
update blogs set
  title = $p$SOC 2 Type II readiness without surprises$p$,
  dek = $p$A SOC 2 attestation tests operating effectiveness over months, not a single day. Early readiness testing prevents surprises during the CPA firm's sample window.$p$,
  body_md = $p$## What a SOC 2 report is, and who issues it

![Clean architectural lines representing continuous audit readiness](/images/pillar-audits.webp)

A **SOC 2** report is an attestation report on controls at a service organization relevant to security, availability, processing integrity, confidentiality or privacy.

SOC 2 reports are intended for users with enough knowledge of the system to understand them, such as customers and their auditors.

- The independent service auditor's report and opinion
- **Management's assertion** about the system and its controls
- The **system description**, prepared against the AICPA description criteria (DC 200)
- The auditor's description of tests of controls and their results, including any exceptions

Proincite does not issue SOC reports. We help organizations get ready for the CPA firm's examination.

## Trust Services Criteria and scoping

The examination is performed against the **Trust Services Criteria** (TSC), last revised with updated points of focus in 2022. **Security** is always in scope.

### Defining the system boundary

Scoping decides what the report covers: the infrastructure, software, people, procedures and data that deliver the service. Two concepts deserve early attention:

- **Subservice organizations**, such as a cloud provider, are presented using either the carve-out method, where their controls are excluded and monitored by you, or the inclusive method. With carve-out, the report lists **complementary subservice organization controls** (CSOCs) you rely on them to perform.
- **Complementary user entity controls** (CUECs) are controls your customers must operate for the criteria to be met, such as managing their own users' access or enabling multi-factor authentication. Each one should be accurate and realistic, because customers will read them.

## Type I versus Type II

### Type I

A Type I report covers the design and implementation of controls **as of a specific date**.

### Type II

A Type II report covers design and **operating effectiveness over a period**, commonly between three and twelve months.

Customers often ask for coverage up to the present. Management can issue a **bridge letter** describing any material changes between the end of the report period and a later date.

> **Takeaway:** a Type II control must operate for the whole period. Fixing a gap in month five does not cover months one to four, so readiness work belongs before the period starts.

| Dimension | SOC 2 Type I | SOC 2 Type II |
| --- | --- | --- |
| **What it tests** | Control design at a single point in time | Operating effectiveness over a 3-to-12-month window |
| **Sampling** | Walkthroughs and point-in-time configuration | Population samples across the full observation window |
| **Best fit** | First enterprise deal or early baseline | Standard procurement expectation for mature SaaS |

## Where exceptions usually come from

Most exceptions come from a gap between what the control description promises and what operations actually do. Common areas include:

- **Offboarding:** access not removed within the stated timeframe, or accounts left in tools that sit outside single sign-on
- **Access reviews:** reviews not performed at the stated frequency, or performed without evidence that inappropriate access was removed
- **Change management:** changes deployed without recorded approval, engineers approving their own changes, or emergency changes never reviewed afterwards
- **Onboarding:** background checks, policy acknowledgements or security training not completed within the defined window
- **Vendor management:** subservice organizations' SOC reports not obtained or reviewed, and their CSOCs not mapped to your controls
- **Risk assessment and incident response:** the annual risk assessment or incident response test not performed, or not documented
- **Backups and monitoring:** restore tests skipped, or security alerts generated but not reviewed

The fix is usually twofold. Write control descriptions that match how teams really work, then make the control produce its own evidence.

## Building evidence collection into operations

Plan evidence by **control frequency**, because that is how auditors sample:

- **Continuous or per event:** tickets for access requests, changes and incidents, and system-generated logs
- **Monthly:** vulnerability scan reviews and monitoring checks
- **Quarterly:** user access reviews and review of vendor status
- **Annually:** risk assessment, policy review, penetration testing, security awareness training and business continuity testing

Auditors also test **population completeness**. They will ask for a full list of, for example, everyone who left the company in the period, usually from the HR system, and then sample from it.

A **readiness assessment** before the period begins should map controls to the criteria, test a sample of each control the way an auditor would, and fix gaps while there is still time.

Proincite helps define scope and CUECs, design controls that fit your operations, run mock sampling and prepare evidence for the CPA firm.

## Sources to check

- AICPA 2017 Trust Services Criteria for Security, Availability, Processing Integrity, Confidentiality, and Privacy (with revised points of focus, 2022), at aicpa-cima.com
- AICPA 2018 Description Criteria for a Description of a Service Organization's System in a SOC 2 Report (DC 200)
- AICPA Guide, SOC 2 Reporting on an Examination of Controls at a Service Organization Relevant to Security, Availability, Processing Integrity, Confidentiality, or Privacy
- AICPA attestation standards AT-C section 105 and AT-C section 205$p$,
  reading_minutes = 4,
  updated_at = now()
where slug = $p$soc-2-readiness-without-last-minute-surprises$p$
  and md5(concat_ws('|', title, dek, body_md, reading_minutes::text)) <> '10daa30b6ec8aa9fb8fa1faba10fd237';

-- iso-42001-ai-governance-for-enterprise-teams: 901 words, 5 min
update blogs set
  title = $p$ISO/IEC 42001: governing AI without slowing it$p$,
  dek = $p$Boards and enterprise buyers now ask how AI risk is governed. An AI management system gives impact assessments, data provenance and oversight a clear owner.$p$,
  body_md = $p$## Why AI needs its own management system

![Panoramic glass interior representing transparent AI governance](/images/hero-panoramic.webp)

AI systems raise questions that traditional security programs were not designed to answer. Models drift as data changes, training data may have unclear **provenance**, outputs can be biased or hard to explain, and automated decisions can affect people in ways no single team owns.

**ISO/IEC 42001:2023** specifies requirements for an **AI management system** (AIMS). It was the first certifiable management system standard for AI.

> **Takeaway:** the aim is not more paperwork for every model. It is a consistent way to decide which AI uses need closer scrutiny, and to show that those decisions were made.

## How ISO/IEC 42001 is structured

### Clauses 4 to 10

The standard follows the harmonized structure used by ISO/IEC 27001 and ISO 9001. Clause 4 asks you to understand your context, including your **role** in relation to AI systems, such as AI provider, producer, customer or user, using terms defined in ISO/IEC 22989.

### Annex A controls

Annex A lists **38 controls** grouped under nine objectives:

- Policies related to AI
- Internal organization, including roles and the reporting of concerns
- Resources for AI systems, including data, tooling, computing and people
- Assessing impacts of AI systems
- The AI system life cycle
- Data for AI systems
- Information for interested parties
- Use of AI systems
- Third-party and customer relationships

As with ISO/IEC 27001, you document which controls apply and why in a **Statement of Applicability**.

## AI risk and impact assessment in practice

Clause 6 requires three related processes: an **AI risk assessment**, **AI risk treatment**, and an **AI system impact assessment**.

A workable sequence is:

1. Build an **inventory** of AI systems in use, including third-party and generative AI tools adopted by individual teams
2. Classify each use by its potential for harm, considering who is affected, how much the output influences decisions and how reversible those decisions are
3. Assess risks and impacts in proportion to that classification
4. Choose controls, including the level of **human oversight**, and record the reasoning
5. Monitor performance, incidents and complaints, and reassess when the system, its data or its use changes

Proportionality is what keeps delivery moving. An internal drafting assistant does not need the same scrutiny as a model that screens job applicants or influences credit decisions.

## Governing the AI life cycle

Annex A expects controls across the life of a system, not just at launch:

- **Data:** documented sources and provenance, data quality requirements, and how data is prepared and labelled
- **Development:** recorded requirements and design choices, with **verification and validation** against defined criteria before deployment
- **Deployment and operation:** monitoring for performance degradation and drift, event logging, and technical documentation kept current
- **Information for interested parties:** documentation for users, a way to report adverse impacts and a process for communicating incidents
- **Third parties:** due diligence on suppliers of models, data and AI services, with responsibilities allocated in contracts

Teams move fastest when these controls are built into existing engineering gates, such as design reviews, release checklists and change management, rather than handled through a separate approval process.

> **Takeaway:** risk-tier the gates. Low-impact uses pass through lightweight checks, and high-impact uses get deeper review and named accountable owners.

## Integrating with ISO/IEC 27001 and regulation

Organizations already certified to ISO/IEC 27001 can share much of the management system: document control, internal audit, management review, competence and corrective action.

ISO/IEC 42001 is a voluntary standard. Certification does not, by itself, demonstrate compliance with laws such as the EU **Artificial Intelligence Act** (Regulation (EU) 2024/1689).

Certification audits are carried out by certification bodies. ISO/IEC 42006 sets requirements for bodies that audit and certify AI management systems.

Proincite helps organizations build an AI inventory, design proportionate risk and impact assessments, integrate an AIMS with existing ISO programs and prepare for certification audits.

| Instrument | Role | Primary focus |
| --- | --- | --- |
| **ISO/IEC 42001** | Certifiable management system | Governance, AI risk, impact assessments and life cycle |
| **ISO/IEC 27001** | Information security baseline | Confidentiality, integrity and availability of data and models |
| **EU AI Act** | Binding market regulation | Risk-tiered statutory duties for providers and deployers |

## Sources to check

- ISO/IEC 42001:2023, Information technology, Artificial intelligence, Management system, published by ISO and IEC at iso.org
- ISO/IEC 23894:2023, guidance on AI risk management
- ISO/IEC 42005:2025, guidance on AI system impact assessment
- ISO/IEC 42006:2025, requirements for bodies providing audit and certification of AI management systems
- ISO/IEC 22989:2022, AI concepts and terminology
- NIST AI Risk Management Framework 1.0 (NIST AI 100-1), at nist.gov
- Regulation (EU) 2024/1689 (Artificial Intelligence Act), on EUR-Lex$p$,
  reading_minutes = 4,
  updated_at = now()
where slug = $p$iso-42001-ai-governance-for-enterprise-teams$p$
  and md5(concat_ws('|', title, dek, body_md, reading_minutes::text)) <> 'acef1af9934850d1c6ccda33fb4c1e63';

-- cmmi-process-maturity-that-improves-delivery: 856 words, 4 min
update blogs set
  title = $p$CMMI maturity that improves delivery$p$,
  dek = $p$When CMMI is implemented around real delivery bottlenecks—estimation, peer reviews and defect prevention—appraisal readiness follows naturally.$p$,
  body_md = $p$## What CMMI measures, and what it does not

![Collaborative space representing disciplined process maturity and training](/images/pillar-training.webp)

**CMMI** (Capability Maturity Model Integration) is a model of practices for improving performance in areas such as software and systems development, services and supplier management.

Organizations are appraised against the model and can receive a **maturity level** rating from 1 to 5:

- **Level 1, Initial:** work gets done, but results are unpredictable and depend on individuals
- **Level 2, Managed:** projects are planned, monitored and controlled
- **Level 3, Defined:** the organization uses tailored standard processes across projects
- **Level 4, Quantitatively Managed:** performance is understood and managed using quantitative and statistical techniques
- **Level 5, Optimizing:** quantitative understanding drives continual, targeted improvement

A rating describes how practices were implemented across the appraised part of the organization. It is not a guarantee of product quality, and it applies only to the scope that was appraised.

## How the model is organized

CMMI is built from **practice areas**, each describing what good practice looks like in one area of work. Practices are arranged in groups by level, so a practice area can deepen as maturity grows.

Practice areas you will meet in most development appraisals include:

- **Estimating** and **Planning**
- **Monitor and Control**
- **Requirements Development and Management**
- **Peer Reviews** and **Verification and Validation**
- **Configuration Management**
- **Process Quality Assurance**
- **Causal Analysis and Resolution**
- **Governance** and **Implementation Infrastructure**
- **Managing Performance and Measurement**

The model describes what to achieve, not how to do it. Agile, iterative and traditional teams can all meet the practices in their own way.

## Start from delivery bottlenecks

The most durable CMMI programs start from the problems the business already feels, then use the model to address them. Typical mappings:

- **Missed dates and budgets:** strengthen estimating with historical data, and plan with explicit assumptions and dependencies
- **Scope churn and rework:** improve requirements development and management, including traceability and agreed change control
- **Defects found late or by customers:** introduce structured peer reviews and earlier verification and validation
- **The same incidents recurring:** apply causal analysis and resolution to systemic problems, not only to individual tickets
- **Unclear baselines and release confusion:** tighten configuration management
- **Processes on paper but not in practice:** use process quality assurance and governance to keep processes and reality aligned

Measurement ties this together. Define a small set of measures linked to business objectives, such as estimation accuracy, defect escape rate or lead time.

> **Takeaway:** pick two or three bottlenecks the business cares about and fix them using the model. A rating built on real improvement is far easier to sustain than one built for the appraisal week.

## How appraisals work

Appraisals follow the CMMI Institute's appraisal method, set out in its **Method Definition Document**.

### Preparing well

- Define the **organizational unit** and scope deliberately, because the rating applies only to it
- Run an internal **gap analysis** against the target level well before the appraisal
- Pilot changes on live projects and give them time to become routine
- Make sure evidence comes from normal work, such as tickets, reviews, plans and metrics, rather than documents written for the appraisal
- Prepare staff to describe how they actually work, not to recite process documents

Benchmark appraisal results are valid for a fixed period under the method rules, and the method includes sustainment appraisals for maintaining a rating.

| Level | Characterization | What changes for delivery |
| --- | --- | --- |
| **Level 2 (Managed)** | Project-level discipline | Estimates, tracking and commitments hold per project |
| **Level 3 (Defined)** | Organization-wide standard | Tailorable playbooks and shared peer-review practices |
| **Level 4–5 (Quantitatively Managed / Optimizing)** | Data-driven improvement | Defect and cycle-time baselines guide targeted fixes |

## Keeping improvements after the rating

The risk after a successful appraisal is that attention moves on and practices erode. Signs to watch include:

- Process documents that no longer match the tools teams use
- Peer reviews performed as a formality, with no recorded findings
- Measures collected but never discussed in planning or retrospectives
- New projects onboarded without tailoring guidance

Keep a governance cadence where leaders review process performance alongside delivery results. Keep improvement work in the same backlog as other work, and refresh the standard processes when tools or delivery models change.

Proincite helps organizations run gap analyses, design processes that fit how teams work, train practitioners and prepare for appraisals. Appraisals themselves are conducted by a CMMI Certified Lead Appraiser.

## Sources to check

- CMMI model (V3.0), published by the CMMI Institute at cmmiinstitute.com
- CMMI appraisal method and Method Definition Document, published by the CMMI Institute
- CMMI Institute Published Appraisal Results, the public listing of appraisal results
- ISACA, owner of the CMMI Institute, at isaca.org$p$,
  reading_minutes = 4,
  updated_at = now()
where slug = $p$cmmi-process-maturity-that-improves-delivery$p$
  and md5(concat_ws('|', title, dek, body_md, reading_minutes::text)) <> '90af4a140a7cb8286b80582debb3289c';

-- iso-22301-business-continuity-under-real-disruption: 831 words, 4 min
update blogs set
  title = $p$ISO 22301: continuity plans that survive tests$p$,
  dek = $p$Customers and regulators expect proven resilience. A grounded Business Impact Analysis and realistic exercises show whether recovery plans actually work.$p$,
  body_md = $p$## Why continuity plans fail when tested

![Structured corridor representing resilient business continuity planning](/images/approach-corridor.webp)

A continuity plan written years ago rarely survives contact with a real disruption. The building is fine, but a cloud region is down.

- Plans written for the loss of an office, while today's disruptions are often technical or supplier-related
- **Dependencies** on SaaS platforms, cloud services and single suppliers that nobody has mapped
- Recovery times that were assumed, never demonstrated
- Contact lists, escalation paths and access credentials that are out of date
- Plans too long to use under pressure

**ISO 22301:2019** specifies requirements for a **business continuity management system** (BCMS). Like other ISO management system standards, it was amended in 2024 to ask organizations to consider whether climate change is a relevant issue.

## What ISO 22301 requires

The standard uses the harmonized structure: context, leadership, planning, support, operation, performance evaluation and improvement. The core continuity work sits in **clause 8, Operation**:

- **8.2 Business impact analysis and risk assessment:** understand what matters most, how quickly disruption causes harm, and what could cause it
- **8.3 Business continuity strategies and solutions:** decide how you will continue or recover each prioritized activity
- **8.4 Business continuity plans and procedures:** a response structure, warning and communication, and plans for response and recovery
- **8.5 Exercise programme:** test plans and solutions regularly, against realistic scenarios
- **8.6 Evaluation of business continuity documentation and capabilities:** check that plans and capabilities remain suitable, adequate and effective

ISO 22313 gives guidance on using the standard, and ISO/TS 22317 gives detailed guidance on business impact analysis.

## Building a Business Impact Analysis that holds up

### Key terms

- **Maximum tolerable period of disruption (MTPD):** the time after which the impact of not resuming an activity becomes unacceptable
- **Recovery time objective (RTO):** the target time to resume an activity at an acceptable level, which must be shorter than the MTPD
- **Recovery point objective (RPO):** the point to which information must be restored, which defines how much data loss is acceptable
- **Minimum business continuity objective (MBCO):** the minimum level of service acceptable while recovering

### Steps that produce usable results

1. List the products and services you deliver, and the activities that support them
2. Assess how impact grows over time if each activity stops, across financial, contractual, regulatory, customer and reputational dimensions
3. Set MTPD, RTO, RPO and MBCO for prioritized activities, agreed with their owners
4. Map **dependencies**: people and skills, sites, technology, information and suppliers
5. Have leadership approve the priorities, because they drive investment decisions

> **Takeaway:** an RTO is only a target until recovery has been demonstrated within it. Treat every untested RTO as a risk on the register.

| Metric | Definition | Decision it drives |
| --- | --- | --- |
| **MTPD** | Maximum time before disruption becomes unacceptable | Sets the outer boundary for survival |
| **RTO** | Target time to restore a function after an outage | Determines failover architecture and staffing |
| **RPO** | Maximum tolerable data loss measured in time | Sets backup frequency and replication lag |

## Turning strategy into plans people can use

Strategies address each type of resource an activity depends on:

- **People:** cross-training, documented procedures and alternative staffing
- **Premises:** remote working arrangements or alternate sites
- **Technology:** resilient architecture, tested failover and recovery runbooks, with ICT readiness guidance in ISO/IEC 27031
- **Information:** backups that meet the RPO, including copies protected against deletion or encryption by an attacker
- **Suppliers:** continuity requirements in contracts, evidence of suppliers' own capabilities, and alternative sources for critical inputs

**Ransomware** needs specific planning. Recovery may mean rebuilding systems from known-clean sources rather than restoring the last backup, and that usually takes longer than a conventional failover.

Keep plans short and role-based. A responder at two in the morning needs a checklist: who decides, who to call, what to do first and where the information is.

## Exercising and improving

### Types of exercise

- **Discussion-based tabletop exercises:** walk leaders through a scenario to test decisions, roles and communication
- **Walkthroughs:** step through a plan with the people who would carry it out
- **Simulations:** a realistic scenario with injects and time pressure
- **Technical and functional tests:** actual failover, restore and recovery against the RTO and RPO

Build a **progressive exercise programme** that moves from discussion to live technical tests, and rotates scenarios such as cyberattack, supplier failure, loss of a key site and loss of key people.

Certification to ISO 22301 is carried out by accredited certification bodies over a three-year cycle with periodic surveillance audits. Auditors will look for evidence that exercises happen and that lessons lead to change.

Proincite helps organizations run business impact analyses, design continuity strategies, write usable plans, facilitate exercises and prepare for certification audits.

## Sources to check

- ISO 22301:2019, Security and resilience, Business continuity management systems, Requirements, and Amendment 1:2024, published by ISO at iso.org
- ISO 22313:2020, guidance on the use of ISO 22301
- ISO/TS 22317:2021, guidelines for business impact analysis
- ISO/IEC 27031, guidance on ICT readiness for business continuity
- ISO 22300, security and resilience vocabulary$p$,
  reading_minutes = 4,
  updated_at = now()
where slug = $p$iso-22301-business-continuity-under-real-disruption$p$
  and md5(concat_ws('|', title, dek, body_md, reading_minutes::text)) <> 'c8d63e6026e1968e54be62f7aee0c0f6';

commit;
