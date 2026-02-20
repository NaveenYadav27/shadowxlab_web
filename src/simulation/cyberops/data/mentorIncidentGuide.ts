// Mentor Teaching Guide — Incident Ecosystem
// Deep pedagogical framework for teaching incident response roles, dependencies, and failure patterns
// Aligned with ShadowXLab's operational, consequence-driven teaching philosophy

export interface TeachingPhase {
  id: string;
  phase: string;
  title: string;
  objective: string;
  mentorNarrative: string;
  keyQuestion: string;
  commonMisconception: string;
  correctedThinking: string;
  rolesIntroduced: string[];
  realWorldFailure: {
    scenario: string;
    whatWentWrong: string;
    consequence: string;
    lesson: string;
  };
  assessmentCheckpoint: string;
}

export interface CrossRoleDependency {
  id: string;
  title: string;
  description: string;
  roles: string[];
  failureMode: string;
  operationalImpact: string;
  mentorInsight: string;
}

export interface EcosystemConcept {
  id: string;
  concept: string;
  depth: 'foundational' | 'intermediate' | 'advanced';
  explanation: string;
  whyItMatters: string;
  howToTeach: string;
  antiPattern: string;
}

export interface MentorWarRoomScenario {
  id: string;
  title: string;
  severity: string;
  narrative: string;
  roleActivationSequence: string[];
  decisionPoints: {
    timeOffset: string;
    decision: string;
    correctAction: string;
    wrongAction: string;
    consequence: string;
  }[];
  debriefQuestions: string[];
}

// === TEACHING PHASES ===
// Progressive introduction of roles — from SOC floor to boardroom

export const TEACHING_PHASES: TeachingPhase[] = [
  {
    id: 'phase_1',
    phase: 'Phase 1',
    title: 'The Alert Pipeline — Where Incidents Begin',
    objective: 'Understand that every incident starts as a signal, and the first 5 minutes determine the trajectory of the entire response.',
    mentorNarrative: 'Before we talk about CISOs and boards, understand this: every major breach that made headlines started as a single alert that someone either caught or missed. The SOC L1 analyst who triages that alert at 2 AM is the first decision-maker in a chain that can end at the CEO. Respect that chain.',
    keyQuestion: 'An L1 analyst sees a "medium" severity alert for unusual DNS queries to a newly registered domain at 3:17 AM. The pattern matches 4 other endpoints. What does the L1 do, and what can they NOT do?',
    commonMisconception: 'Students think L1 should immediately isolate affected hosts to "contain the threat quickly."',
    correctedThinking: 'L1 has NO authority to isolate hosts. Their job is classification, enrichment, and escalation. If L1 starts isolating hosts, they bypass the authorization chain, create evidence integrity issues, and may cause unnecessary business disruption. The SOC has tier boundaries for a reason — they prevent junior analysts from making irreversible decisions under pressure.',
    rolesIntroduced: ['soc_l1', 'soc_l2', 'soc_l3'],
    realWorldFailure: {
      scenario: 'A managed SOC provider in Mumbai received 847 alerts in a single shift. The L1 team batch-closed 200+ alerts as "false positives" without enrichment because they were behind on SLA metrics.',
      whatWentWrong: 'Among those batch-closed alerts were 3 correlated events showing credential stuffing against the VPN gateway — the initial access vector for what became a ransomware incident 72 hours later.',
      consequence: 'The organization lost 6 days of operations, ₹12Cr in direct costs, and the CERT-In submission was delayed because the original alerts had been closed without documentation.',
      lesson: 'SLA compliance is not the same as security. An analyst who closes alerts fast but wrong is more dangerous than one who is slow but thorough. Metrics must measure quality, not just speed.',
    },
    assessmentCheckpoint: 'Given 5 mixed-severity alerts, classify each as TP/FP/Needs-L2 within 15 minutes. Justify each classification with at least 2 enrichment data points. Document what L1 CANNOT do for each.',
  },
  {
    id: 'phase_2',
    phase: 'Phase 2',
    title: 'Investigation & Containment — The L2/L3 Decision Space',
    objective: 'Understand that containment is a business decision disguised as a technical action. Every isolation has a cost; every delay has a risk.',
    mentorNarrative: 'When L1 escalates to L2, the nature of the work changes fundamentally. L1 answers "Is this real?" L2 answers "How bad is it and what do we do?" That second question is not purely technical — isolating a production database server stops the attacker but also stops ₹8L/hour of revenue. L2 must think in two dimensions: security AND business.',
    keyQuestion: 'L2 confirms lateral movement from a compromised workstation to the ERP server. Isolation will stop the attacker but take the ERP offline for 200 users during month-end close. What is the correct decision framework?',
    commonMisconception: 'Students believe containment should always be immediate and complete — "isolate everything, ask questions later."',
    correctedThinking: 'Containment is risk-adjusted. The L2 analyst must assess: (1) Is the attacker actively exfiltrating? (2) What is the business criticality of the affected asset? (3) Can we contain partially (network segmentation) instead of fully (host isolation)? (4) Who has authority to approve the business impact? This is why Action Gates exist — they force the analyst to articulate business justification before executing destructive actions.',
    rolesIntroduced: ['incident_commander', 'noc', 'forensics'],
    realWorldFailure: {
      scenario: 'An L2 analyst at a fintech company in Bengaluru detected a compromised service account with admin privileges. Without consulting the IC, they immediately disabled the account.',
      whatWentWrong: 'The service account was used by 14 automated trading systems. Disabling it caused ₹2.3Cr in failed transactions and triggered SEBI reporting obligations for market disruption — a bigger regulatory problem than the original compromise.',
      consequence: 'The company faced dual regulatory action: CERT-In for the breach AND SEBI for market disruption caused by their own containment action.',
      lesson: 'Containment without stakeholder awareness creates new incidents. The Incident Commander exists to prevent containment actions from causing more damage than the attack itself.',
    },
    assessmentCheckpoint: 'For a confirmed ransomware staging scenario, create a containment plan that balances security (stop lateral movement) with business (keep critical services running). Identify which roles must approve each containment action.',
  },
  {
    id: 'phase_3',
    phase: 'Phase 3',
    title: 'The Governance Layer — Why Incidents Are Not Just "IT Problems"',
    objective: 'Recognize that every significant incident triggers obligations across Legal, Compliance, HR, and Finance that operate on different timelines and with different priorities than the SOC.',
    mentorNarrative: 'Here is where most cybersecurity training fails: it treats incidents as technical events. They are not. The moment personal data is compromised, you have activated the DPO\'s obligations under DPDP Act. The moment it becomes "material," you have activated SEBI disclosure. The moment an employee is suspected, CHRO and Legal must coordinate an investigation that follows employment law. These are not optional extras — they are concurrent workstreams that must run alongside technical containment.',
    keyQuestion: 'An incident involves an employee\'s credentials used for unauthorized data access. Is this a security incident, an HR investigation, a legal matter, or a regulatory event?',
    commonMisconception: 'Students treat governance roles as "people who get informed after the incident is over."',
    correctedThinking: 'Governance roles operate IN PARALLEL with technical response, not AFTER. The DPO must assess personal data impact while L2 is still investigating. Legal must activate legal hold while forensics is still collecting evidence. CFO must notify the cyber insurer within the policy window while containment is ongoing. If you wait until the "technical part is done," you have already missed regulatory deadlines.',
    rolesIntroduced: ['dpo', 'general_counsel', 'internal_audit', 'board'],
    realWorldFailure: {
      scenario: 'A healthcare company in Hyderabad suffered a database breach exposing 2.1 lakh patient records. The CISO contained the breach in 4 hours — excellent technical response.',
      whatWentWrong: 'Nobody activated the DPO. The 72-hour DPDP notification window passed without patient notification. Legal was informed on Day 5. The insurer was notified on Day 8 (policy required 48 hours).',
      consequence: 'DPDP Act penalty proceedings. Insurance claim partially denied for late notification. Patients discovered the breach through media reports, not from the company. Trust destruction was total.',
      lesson: 'Technical containment is necessary but not sufficient. An incident is not "handled" until every governance obligation is satisfied. The Incident Commander must maintain a parallel regulatory timeline alongside the technical timeline.',
    },
    assessmentCheckpoint: 'For a data breach scenario, create a dual timeline: Technical Response (SOC actions) and Governance Response (Legal, DPO, CFO, Insurance). Identify the clock-start for each regulatory obligation.',
  },
  {
    id: 'phase_4',
    phase: 'Phase 4',
    title: 'Executive Decision-Making — When Security Becomes Strategy',
    objective: 'Understand how incidents escalate from operational to strategic, and how C-Suite trade-offs shape organizational outcomes.',
    mentorNarrative: 'At some point during a major incident, the conversation shifts from "What happened?" to "What do we tell people?" This is where the CEO, CMO, and General Counsel become the primary decision-makers. The CISO provides technical reality; the executives decide organizational response. And here is the uncomfortable truth: their decisions may not optimize for security. They optimize for enterprise survival — which sometimes means accepting security risk to preserve business continuity.',
    keyQuestion: 'The CEO wants to issue a public statement within 6 hours. Legal says "wait until we understand full scope." CMO says "silence is destroying our brand." CISO says "we are still investigating." Who is right?',
    commonMisconception: 'Students assume the CISO has the final say during incidents.',
    correctedThinking: 'The CISO provides technical assessment. The CEO makes the strategic decision. Sometimes the CEO will overrule the CISO — and that is appropriate IF the CEO understands the trade-offs. The CISO\'s job is not to win arguments but to ensure decision-makers have accurate information. This is why the Board Communication Simulator exists — to practice translating technical findings into executive language.',
    rolesIntroduced: ['ceo', 'cfo', 'coo', 'cmo', 'chro'],
    realWorldFailure: {
      scenario: 'A listed Indian company discovered a breach affecting 50 lakh customer records. The CISO recommended delayed disclosure until investigation was complete. The CEO agreed.',
      whatWentWrong: 'A journalist discovered the breach independently and published before the company disclosed. SEBI determined the delay constituted suppression of material information.',
      consequence: '₹75Cr SEBI penalty. Class-action litigation from institutional investors. CEO personal liability proceedings under Companies Act §166. Customer churn exceeded 30%.',
      lesson: 'Delayed disclosure is not a neutral choice — it is a bet. If the breach becomes public before you disclose, the penalty is not just regulatory; it is existential. The CEO must weigh "disclosure risk" against "discovery risk" with Legal counsel.',
    },
    assessmentCheckpoint: 'Draft three concurrent communications for the same incident: (1) CEO → Board, (2) CMO → Customers, (3) CISO → CERT-In. Each must reflect different priorities while remaining factually consistent.',
  },
  {
    id: 'phase_5',
    phase: 'Phase 5',
    title: 'The External Ecosystem — Regulators, Insurers, and Law Enforcement',
    objective: 'Understand that an organization does not respond to incidents alone. External stakeholders impose timelines, constraints, and obligations that the internal team must navigate.',
    mentorNarrative: 'Your SOC does not operate in a vacuum. CERT-In has a 6-hour reporting window — among the strictest globally. Your cyber insurer has approved vendor lists that may override your CISO\'s preferences. Law enforcement engagement converts your internal investigation into a criminal matter with evidence rules you cannot control. These external forces are not obstacles — they are the operating environment. A mature SOC plans for them; an immature one is surprised by them.',
    keyQuestion: 'The forensic investigation reveals the attacker is likely a nation-state actor. Should you engage law enforcement? What are the trade-offs?',
    commonMisconception: 'Students treat external stakeholders as "notifications to send" rather than active participants who reshape the response.',
    correctedThinking: 'External stakeholders are not passive recipients. CERT-In may request additional data that diverts your forensic team. The insurer may impose their preferred forensic firm, displacing your team. Law enforcement may seize systems you need for recovery. Each external engagement has consequences that ripple back into the technical response. The IC must model these second-order effects.',
    rolesIntroduced: ['certin', 'insurance', 'law_enforcement', 'external_legal'],
    realWorldFailure: {
      scenario: 'A manufacturing company in Pune engaged law enforcement after a ransomware attack. The cyber crime cell seized 6 servers as evidence — including 2 that contained production scheduling data.',
      whatWentWrong: 'The company had not made forensic copies before handover. The seized servers were held for 4 months. Production scheduling reverted to manual processes.',
      consequence: 'Production delays cost ₹18Cr. The forensic evidence on the seized servers was handled by law enforcement without chain-of-custody standards that would be required for civil litigation against the insurer.',
      lesson: 'Always create forensic copies before law enforcement engagement. Coordinate with Legal on evidence preservation strategy. Never assume law enforcement will handle evidence to your standards — their priorities are prosecution, not your recovery.',
    },
    assessmentCheckpoint: 'Create a complete external stakeholder engagement plan for a ransomware incident at a listed BFSI company. Include: CERT-In timeline, insurer notification, law enforcement decision tree, and SEBI disclosure assessment.',
  },
];

// === CROSS-ROLE DEPENDENCIES ===

export const CROSS_ROLE_DEPENDENCIES: CrossRoleDependency[] = [
  {
    id: 'dep_1',
    title: 'The SOC → IC → CISO Escalation Chain',
    description: 'Alert flows from L1 triage through L2 investigation to IC coordination and CISO strategic decision. Each handoff adds context but also adds latency.',
    roles: ['soc_l1', 'soc_l2', 'incident_commander', 'ciso'],
    failureMode: 'If any link in this chain is slow or provides low-quality handoff, downstream decisions are delayed or made on incomplete information.',
    operationalImpact: 'A 30-minute delay at L1 cascades into a 2-hour delay at the CISO level because each subsequent role needs investigation time. CERT-In\'s 6-hour clock is absolute — delays compress downstream decision windows.',
    mentorInsight: 'Teach students to trace their triage SLA backward from CERT-In\'s 6-hour deadline. If CERT-In needs the report at T+6h, and the CISO needs 1h to review, and L2 needs 2h to investigate, and the IC needs 30min to coordinate — L1 has a maximum of 2.5 hours for triage. Most L1 analysts don\'t think about this downstream pressure.',
  },
  {
    id: 'dep_2',
    title: 'The CISO ↔ Legal ↔ DPO Triangle',
    description: 'Three roles that must operate simultaneously but with different priorities: CISO (contain), Legal (protect), DPO (comply). Their priorities often conflict.',
    roles: ['ciso', 'general_counsel', 'dpo'],
    failureMode: 'CISO wants full forensic collection (maximizes security insight). DPO requires data minimization (DPDP compliance). Legal wants privilege protection (litigation defense). These goals conflict.',
    operationalImpact: 'If not pre-aligned, this triangle creates paralysis during incidents. The organization cannot simultaneously maximize all three goals — trade-offs must be pre-negotiated in the incident response plan.',
    mentorInsight: 'This is the most common source of real-world incident response failure. Organizations that have not pre-negotiated these trade-offs waste critical hours in the war room debating legal philosophy instead of executing response actions. The IRP must contain pre-approved parameters for forensic scope, data collection boundaries, and privilege protocols.',
  },
  {
    id: 'dep_3',
    title: 'The SOC ↔ NOC Containment Handoff',
    description: 'SOC identifies what needs to be blocked; NOC executes at the network layer. Ambiguity in this handoff causes either under-blocking or over-blocking.',
    roles: ['soc_l2', 'noc'],
    failureMode: 'SOC says "block the C2 domain." NOC asks "block at DNS, firewall, or proxy?" SOC doesn\'t specify. NOC blocks at all three, disrupting legitimate services that share the CDN.',
    operationalImpact: 'Over-blocking causes business disruption that creates a secondary incident. Under-blocking allows attacker communication to continue. The handoff protocol must specify: what, where, how, and for how long.',
    mentorInsight: 'Teach students to write containment orders like military operations orders: specific, unambiguous, time-bound, and reversible. "Block malicious traffic" is not a containment order. "Block DNS resolution for domain X at the recursive resolver, effective immediately, review in 4 hours" is.',
  },
  {
    id: 'dep_4',
    title: 'The CFO → Insurance → External Counsel Chain',
    description: 'CFO activates insurance claim, insurer assigns breach counsel, counsel shapes the investigation. This chain can override CISO\'s preferred approach.',
    roles: ['cfo', 'insurance', 'external_legal'],
    failureMode: 'Insurer\'s approved counsel and forensic firm may have different standards, tools, and timelines than the internal team. Conflicting investigations waste time and create contradictory findings.',
    operationalImpact: 'If the insurer\'s forensic firm contradicts the internal DFIR team\'s findings, the claim is complicated and the regulatory submission becomes inconsistent. Pre-incident alignment on approved vendors prevents this.',
    mentorInsight: 'CFOs must review the cyber insurance policy\'s vendor requirements annually and ensure the CISO\'s preferred forensic and legal firms are on the insurer\'s approved list. This pre-incident alignment saves days during actual incidents.',
  },
  {
    id: 'dep_5',
    title: 'The CEO ↔ Board ↔ SEBI Disclosure Chain',
    description: 'CEO informs Board, Board assesses materiality, materiality triggers SEBI disclosure. Each step has legal implications and time pressure.',
    roles: ['ceo', 'board', 'cfo', 'general_counsel'],
    failureMode: 'CEO delays Board notification hoping to "have better news." Board is surprised when the breach becomes public. SEBI materiality assessment is done under pressure instead of calmly.',
    operationalImpact: 'Delayed Board notification creates governance failures that compound the original incident. SEBI views delayed materiality assessment as potential suppression of market-sensitive information.',
    mentorInsight: 'The best CEOs brief the Board early with incomplete information rather than late with complete information. "We have a confirmed security incident, scope is still being determined, here is our response plan" is better than silence followed by "We had a breach 3 days ago and here is everything."',
  },
  {
    id: 'dep_6',
    title: 'The CHRO ↔ Legal ↔ SOC Insider Threat Investigation',
    description: 'When the incident involves an insider, SOC provides technical evidence, Legal ensures investigation follows employment law, and CHRO manages the HR process.',
    roles: ['chro', 'general_counsel', 'soc_l2', 'soc_l3'],
    failureMode: 'SOC identifies suspicious employee behavior and directly confronts the employee, contaminating evidence and creating wrongful termination exposure.',
    operationalImpact: 'Insider threat investigations require parallel legal/HR oversight from the start. Technical findings must be reviewed by Legal before any HR action. This slows investigation but protects the organization from employment law liability.',
    mentorInsight: 'The most dangerous insider threat scenario is not the malicious actor — it\'s the case where the SOC thinks someone is malicious but they\'re actually negligent. If you treat negligence as malice without proper HR/Legal process, you face wrongful termination suits. Always assume negligence until Legal confirms otherwise.',
  },
];

// === DEEP ECOSYSTEM CONCEPTS ===

export const ECOSYSTEM_CONCEPTS: EcosystemConcept[] = [
  {
    id: 'concept_1',
    concept: 'Blast Radius Is Organizational, Not Just Technical',
    depth: 'foundational',
    explanation: 'When we say "blast radius" in cybersecurity, students think about affected servers and compromised accounts. But the real blast radius includes: regulatory obligations triggered, contracts potentially breached, insurance policy terms activated, employee trust damaged, and customer relationships strained.',
    whyItMatters: 'An incident that compromises 1 server with 10,000 PII records has a blast radius that extends to: DPO (DPDP notification), Legal (litigation risk), CFO (insurance claim), CMO (customer communication), CHRO (if employee data), and CEO (if material). Teaching technical blast radius without organizational blast radius produces analysts who contain threats but miss obligations.',
    howToTeach: 'For every lab scenario, require students to map TWO blast radii: (1) Technical — affected systems, accounts, data. (2) Organizational — triggered roles, obligations, timelines. Grade them on the completeness of the organizational map.',
    antiPattern: 'Treating incident response as "fix the technical problem, then inform management." This sequential thinking misses parallel obligations.',
  },
  {
    id: 'concept_2',
    concept: 'The 6-Hour Constraint Shapes Everything',
    depth: 'foundational',
    explanation: 'CERT-In\'s 6-hour mandatory reporting window is not just a compliance checkbox — it fundamentally shapes SOC design. If triage takes 2 hours, investigation takes 2 hours, and report preparation takes 1 hour, you have 1 hour of buffer. This means your SIEM correlation rules, playbook automation, and escalation protocols must be designed to deliver within this constraint.',
    whyItMatters: 'Organizations that design SOC workflows without the 6-hour constraint invariably fail compliance during real incidents. The constraint must be a design input, not an afterthought.',
    howToTeach: 'Start every incident scenario with a countdown timer. Make students feel the pressure of the 6-hour window while managing parallel workstreams (investigation, containment, evidence preservation, stakeholder communication). Debrief on how time pressure affected decision quality.',
    antiPattern: 'Teaching incident response in "unlimited time" scenarios. Real incidents have hard deadlines that force trade-offs between thoroughness and timeliness.',
  },
  {
    id: 'concept_3',
    concept: 'Authority vs. Responsibility Asymmetry',
    depth: 'intermediate',
    explanation: 'In incident response, the people with the most responsibility (SOC analysts) often have the least authority (cannot make business decisions). The people with the most authority (CEO) often have the least technical understanding. This asymmetry creates the need for translation layers (CISO, IC) and structured escalation protocols.',
    whyItMatters: 'Without understanding this asymmetry, students expect technical competence to equal decision-making authority. In reality, an L1 analyst who identifies a critical threat still cannot decide to shut down a production system — that decision requires business justification, IC approval, and potentially CISO authorization.',
    howToTeach: 'Create scenarios where technically correct actions require authorization from roles with different priorities. Force students to write business justification for containment actions. Grade them on the quality of their justification, not just the technical correctness of their action.',
    antiPattern: 'Giving students unlimited authority in lab environments. This builds habits that are incompatible with real-world SOC constraints.',
  },
  {
    id: 'concept_4',
    concept: 'Parallel Workstreams, Not Sequential Phases',
    depth: 'intermediate',
    explanation: 'Textbook incident response models (NIST, SANS) present phases: Preparation → Identification → Containment → Eradication → Recovery → Lessons Learned. Reality is messier — containment, evidence preservation, regulatory notification, and stakeholder communication all happen simultaneously.',
    whyItMatters: 'Students trained on sequential models struggle when they encounter real incidents where the DPO is asking about affected data subjects while L2 is still determining blast radius, and the CFO is asking about financial exposure while containment is ongoing.',
    howToTeach: 'Run scenarios where multiple roles are active simultaneously and students must manage competing demands for information and action. Use the War Room simulation to create concurrent pressure from technical, legal, and business stakeholders.',
    antiPattern: 'Teaching NIST IR phases as strict sequential steps. They are concurrent workstreams with different timelines and priorities.',
  },
  {
    id: 'concept_5',
    concept: 'Evidence Has Multiple Consumers',
    depth: 'advanced',
    explanation: 'The same forensic evidence serves different purposes for different roles: SOC uses it for threat hunting, Legal uses it for litigation defense, DPO uses it for DPDP assessment, Insurance uses it for claims, and Law Enforcement uses it for prosecution. Each consumer has different standards for admissibility, relevance, and handling.',
    whyItMatters: 'If evidence is collected only to SOC standards, it may be inadmissible in court (missing §65B certificate), insufficient for insurance claims (missing financial quantification), or non-compliant for DPDP (over-collection of personal data). DFIR must collect evidence that satisfies ALL downstream consumers.',
    howToTeach: 'For every evidence collection exercise, require students to identify all downstream consumers and verify their collection methodology meets each consumer\'s requirements. Grade on comprehensiveness, not just technical soundness.',
    antiPattern: 'Teaching forensics purely as a technical discipline without considering legal admissibility, regulatory requirements, and insurance documentation standards.',
  },
  {
    id: 'concept_6',
    concept: 'The Pre-Negotiation Principle',
    depth: 'advanced',
    explanation: 'Every decision that requires debate during an incident should have been negotiated before the incident. Acceptable containment scope, regulatory notification thresholds, insurance notification timelines, law enforcement engagement criteria, and public disclosure parameters should all be pre-agreed in the IRP.',
    whyItMatters: 'Organizations that negotiate these decisions during incidents waste critical hours on policy debates instead of operational response. Pre-negotiation converts war room arguments into playbook execution.',
    howToTeach: 'Before running incident simulations, have students draft an IRP that pre-negotiates the 10 most common decision points. Then run the simulation and measure whether their pre-negotiated framework held up under pressure. Debrief on what they failed to anticipate.',
    antiPattern: 'Starting incident response training with "the incident happens." The most important work happens before any incident — in the Preparation phase that most training skips.',
  },
];

// === WAR ROOM SCENARIOS ===

export const WAR_ROOM_SCENARIOS: MentorWarRoomScenario[] = [
  {
    id: 'warroom_1',
    title: 'The 3 AM Ransomware — Every Role Activated',
    severity: 'critical',
    narrative: 'At 03:17 AM IST, the SIEM generates a critical alert: "Mass file encryption detected on FIN-FS-01 (Finance File Server)." Within 4 minutes, EDR reports isolation failure on 3 endpoints. By 03:25, the NOC reports unusual outbound traffic to a known Tor exit node. The SOC shift has 2 L1 analysts and 1 L2 on duty. The on-call IC is reached at 03:31.',
    roleActivationSequence: [
      'T+0min: SOC L1 — Alert triage and initial classification',
      'T+3min: SOC L1 → L2 — Escalation with enrichment data',
      'T+8min: L2 → IC — Confirmed ransomware, IC activated',
      'T+12min: IC → CISO — Critical severity, CISO on-call paged',
      'T+15min: IC → NOC — Network containment request issued',
      'T+20min: CISO → Legal — Legal hold activated, evidence preservation ordered',
      'T+25min: CISO → DPO — Personal data impact assessment initiated',
      'T+30min: CISO → CEO — Executive briefing (first of hourly updates)',
      'T+45min: CEO → CFO — Insurance notification clock started',
      'T+60min: IC → DFIR — Forensic imaging of affected systems begins',
      'T+90min: CISO → CERT-In — Draft incident report prepared',
      'T+120min: CEO → CMO — Crisis communication standby activated',
      'T+180min: Legal → External Counsel — Breach counsel engaged under privilege',
      'T+300min: DPO → Data Subjects — DPDP notification if personal data confirmed',
      'T+360min: CISO → CERT-In — Mandatory 6-hour report submitted',
    ],
    decisionPoints: [
      {
        timeOffset: 'T+8min',
        decision: 'L2 wants to isolate the entire finance VLAN. Month-end close is in 2 days.',
        correctAction: 'Isolate compromised hosts specifically, not the entire VLAN. Implement micro-segmentation to contain lateral movement while preserving business-critical finance access.',
        wrongAction: 'Isolating the entire finance VLAN — stops the attacker but halts month-end close for 200 users.',
        consequence: 'Full VLAN isolation causes ₹3.2Cr in delayed financial reporting and triggers SEBI late-filing provisions.',
      },
      {
        timeOffset: 'T+30min',
        decision: 'CEO asks: "Should we pay the ransom?" Ransom demand is ₹5Cr in Bitcoin.',
        correctAction: 'Do not decide yet. First: assess backup integrity (can we recover without paying?), engage Legal on legality of payment, check insurance coverage for ransom payments, and assess data exfiltration risk.',
        wrongAction: 'Making an immediate ransom decision without full assessment.',
        consequence: 'Premature payment without verifying data exfiltration means paying ₹5Cr and STILL facing DPDP notification because stolen data exists regardless of decryption.',
      },
      {
        timeOffset: 'T+180min',
        decision: 'CERT-In deadline approaching. Investigation is incomplete. What do you submit?',
        correctAction: 'Submit what you know with clear "under investigation" flags. CERT-In accepts preliminary reports. Providing incomplete but honest reporting is better than missing the deadline.',
        wrongAction: 'Delaying submission to "have more complete information."',
        consequence: 'Missing the 6-hour deadline creates a separate regulatory violation independent of the underlying incident.',
      },
    ],
    debriefQuestions: [
      'At what point did this stop being a "technical incident" and become an "organizational crisis"? What was the trigger?',
      'Which role had the most difficult decision to make? Why?',
      'What pre-negotiated decisions would have saved time in the war room?',
      'How would this scenario differ if the company was a hospital vs. a fintech vs. a manufacturer?',
      'Identify 3 points where a different decision would have changed the outcome significantly.',
    ],
  },
  {
    id: 'warroom_2',
    title: 'The Insider Exfiltration — Trust vs. Evidence',
    severity: 'high',
    narrative: 'The DLP system flags a senior engineer in the R&D team who has emailed 47 proprietary design files to a personal Gmail account over 3 weeks. The engineer has an accepted offer letter from a competitor. The CISO is informed. The question: how do you investigate without tipping off the subject, violating employment law, or losing evidence?',
    roleActivationSequence: [
      'T+0min: DLP Alert → SOC L2 — Pattern identified as potential insider threat',
      'T+15min: SOC L2 → CISO — Confirmed anomalous data transfer pattern',
      'T+20min: CISO → Legal — Insider threat investigation protocol activated',
      'T+25min: Legal → CHRO — Employment law constraints briefed',
      'T+30min: CISO → DFIR — Covert evidence collection initiated',
      'T+45min: CHRO → Legal — Employee file reviewed for contractual IP obligations',
      'T+60min: CISO → DPO — Employee data processing assessment',
      'T+120min: Legal → CEO — Briefing on IP theft risk and competitive exposure',
    ],
    decisionPoints: [
      {
        timeOffset: 'T+20min',
        decision: 'CISO wants to immediately revoke the engineer\'s access. CHRO warns this could trigger wrongful termination claims.',
        correctAction: 'Implement covert monitoring first. Collect evidence under Legal oversight. Revoke access only after sufficient evidence is documented and Legal approves the action.',
        wrongAction: 'Immediate access revocation without documented evidence.',
        consequence: 'Premature revocation alerts the subject, who may delete evidence on personal devices. If termination follows without proper process, the company faces wrongful termination litigation.',
      },
      {
        timeOffset: 'T+60min',
        decision: 'The investigation reveals the engineer also accessed source code repositories outside their project scope. Is this malicious or negligent?',
        correctAction: 'Document findings without attribution. Present evidence to Legal for classification. Only Legal, in consultation with CHRO, determines intent. SOC provides technical facts, not conclusions about motivation.',
        wrongAction: 'SOC concludes "malicious intent" and recommends termination.',
        consequence: 'If SOC labels the activity as malicious without Legal/HR due process, and it later turns out to be authorized research, the organization faces discrimination claims and loses the employee.',
      },
    ],
    debriefQuestions: [
      'Why can\'t the SOC team simply "follow the evidence" in insider threat cases?',
      'What is the difference between monitoring an employee\'s work activity and surveillance? Where is the legal line?',
      'If the engineer\'s actions were negligent (not malicious), how does the response change?',
      'How does DPDP Act apply to employee monitoring during investigations?',
      'What pre-incident policies would have made this investigation smoother?',
    ],
  },
];

// === MENTOR TEACHING PRINCIPLES ===

export const TEACHING_PRINCIPLES = [
  {
    principle: 'Teach the Ecosystem Before the Tools',
    explanation: 'Students who understand SIEM but not why CERT-In matters, or who can write detection rules but cannot explain why Legal needs to approve containment — these students are technically competent but operationally incomplete.',
  },
  {
    principle: 'Every Action Has a Stakeholder',
    explanation: 'No technical action in incident response is purely technical. Host isolation affects business operations. Evidence collection has legal implications. Disclosure timing has market consequences. Train students to identify the stakeholder impact of every action.',
  },
  {
    principle: 'Failure Patterns Are More Valuable Than Success Patterns',
    explanation: 'Students learn more from understanding why organizations fail during incidents than from studying "best practices." Best practices are aspirational; failure patterns are instructional.',
  },
  {
    principle: 'Pressure Reveals Process Gaps',
    explanation: 'A plan that works in a classroom exercise may fail under the pressure of a 6-hour CERT-In deadline, a CEO demanding answers, and an insurer requiring approved vendors. Training must include pressure to be realistic.',
  },
  {
    principle: 'The War Room Is Where Plans Meet Reality',
    explanation: 'Every incident response plan survives until the war room is activated. The War Room simulation exists to expose the gap between documented procedures and actual execution under concurrent stakeholder pressure.',
  },
];
