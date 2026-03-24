// ============================================================================
// MODULE-ALIGNED INTERVIEW BANK — 19 SOC Modules × 5 Stages × 3+ Questions
// Each module has its own 5-stage interview ecosystem
// HARDENED: All options technically adjacent — requires genuine expertise
// ============================================================================

import { MCQOption } from './questionBank';
import { InterviewStageId, StageQuestion, InterviewStage, StageInterviewer } from './stageInterviewBank';
import { modules4to19InterviewBank } from './modules4to19InterviewBank';

// ─── Stage interviewer templates (reused across modules) ───
const STAGE_INTERVIEWERS: Record<InterviewStageId, StageInterviewer[]> = {
  initial_panel: [
    { name: 'Ravi Kumar', role: 'Senior SOC Analyst', avatar: '👨‍💻', style: 'methodical', interjections: ['Walk me through your exact steps.', 'What tool would you use?'], pressureLines: ['Time is critical. Be faster.'] },
    { name: 'Sneha Patel', role: 'L2 Analyst', avatar: '👩‍💻', style: 'detail-oriented', interjections: ['Which specific log field?', 'Name the exact Event ID.'], pressureLines: ['Precision matters in a SOC.'] },
  ],
  team_leader: [
    { name: 'Arjun Mehta', role: 'SOC Team Lead', avatar: '👨‍💼', style: 'challenging', interjections: ['How would you handle this in a live shift?', 'What\'s the SLA impact?'], pressureLines: ['My team handles 800+ alerts/day.'] },
    { name: 'Priya Sharma', role: 'Shift Lead', avatar: '👩‍💼', style: 'practical', interjections: ['What would you escalate vs close?', 'How do you document this?'], pressureLines: ['We need reliable analysts, not just knowledgeable ones.'] },
  ],
  manager: [
    { name: 'Vikram Singh', role: 'SOC Manager', avatar: '🧑‍💼', style: 'strategic', interjections: ['How does this affect our MTTD?', 'What\'s the business impact?'], pressureLines: ['I report to the CISO weekly on these metrics.'] },
    { name: 'Kavitha Rajan', role: 'Operations Manager', avatar: '👩‍💼', style: 'metrics-driven', interjections: ['Show me the data behind that decision.', 'What KPI does this improve?'], pressureLines: ['We measure everything here.'] },
  ],
  ciso: [
    { name: 'Rajesh Iyer', role: 'CISO', avatar: '🏢', style: 'executive', interjections: ['How does this protect the business?', 'What\'s the risk to the board?'], pressureLines: ['I need to explain this to the CEO tomorrow.'] },
    { name: 'Ananya Das', role: 'VP Security', avatar: '👩‍💻', style: 'risk-focused', interjections: ['What\'s the regulatory exposure?', 'Quantify the risk.'], pressureLines: ['Our compliance audit is in 2 weeks.'] },
  ],
  hr: [
    { name: 'Meera Joshi', role: 'HR Director', avatar: '👩‍💼', style: 'behavioral', interjections: ['Tell me about a time when...', 'How do you handle disagreements?'], pressureLines: ['Culture fit is non-negotiable.'] },
    { name: 'Suresh Nair', role: 'People Partner', avatar: '👨‍💼', style: 'empathetic', interjections: ['What motivates you in high-pressure situations?'], pressureLines: ['Burnout is real in SOC teams.'] },
  ],
};

const STAGE_META: Record<InterviewStageId, { name: string; icon: string; color: string; duration: number; passingScore: number }> = {
  initial_panel: { name: 'Initial Technical Panel', icon: '🎯', color: 'blue', duration: 45, passingScore: 60 },
  team_leader: { name: 'Team Leader Round', icon: '⚔️', color: 'orange', duration: 45, passingScore: 65 },
  manager: { name: 'SOC Manager Round', icon: '📊', color: 'purple', duration: 45, passingScore: 65 },
  ciso: { name: 'CISO Strategy Round', icon: '🏛️', color: 'red', duration: 45, passingScore: 70 },
  hr: { name: 'HR & Culture Fit', icon: '🤝', color: 'green', duration: 45, passingScore: 60 },
};

// ─── Module-specific questions (19 modules × 5 stages × 3 questions) ───

type ModuleQuestionBank = Record<number, Record<InterviewStageId, StageQuestion[]>>;

export const moduleInterviewBank: ModuleQuestionBank = {
  // ════════════════════════════════════════════════════════════════
  // MODULE 1: Enterprise Context & SOC Mission
  // ════════════════════════════════════════════════════════════════
  1: {
    initial_panel: [
      {
        id: 'm1-ip-01', category: 'technical', difficulty: 5, timeLimit: 60, domain: 'enterprise',
        question: 'A critical database server hosting customer PII goes offline. From a SOC L1 perspective, what is your FIRST action?',
        options: [
          { id: 'a', label: 'Check the SIEM for correlated alerts on the DB server IP to determine if this is a security incident or operational issue', isCorrect: true, explanation: 'Correct! L1 must first determine if the outage is security-related by checking SIEM correlation. This establishes whether to follow IR or escalate to IT Ops.' },
          { id: 'b', label: 'Immediately escalate to L2 as any critical asset outage is automatically a P1 security incident requiring senior investigation', isCorrect: false, explanation: 'Not all outages are security incidents. Blind escalation without initial triage wastes L2 resources and violates triage methodology.' },
          { id: 'c', label: 'Contact the DBA team directly to restart the server since restoring availability is the top priority per CIA triad', isCorrect: false, explanation: 'L1 SOC analysts don\'t manage infrastructure. Restarting could destroy forensic evidence if this is a security incident.' },
          { id: 'd', label: 'Open a ticket documenting the outage with business impact assessment and wait for the asset owner to confirm severity', isCorrect: false, explanation: 'Documentation is important but waiting passively violates SLA obligations. L1 must actively investigate, not just document and wait.' },
        ],
        whyItMatters: 'Understanding when an operational event crosses into security territory is the foundational SOC skill that separates effective analysts from help desk operators.',
        interviewerTip: 'They\'re testing whether you understand the SOC\'s jurisdiction boundary — not every outage is your incident, but every outage needs initial security validation.',
      },
      {
        id: 'm1-ip-02', category: 'analytical', difficulty: 6, timeLimit: 60, domain: 'general',
        question: 'Your organization\'s SOC has L1, L2, L3 tiers and an IR team. A phishing email with a malicious attachment is reported by an employee. Who owns this initially and what determines escalation?',
        options: [
          { id: 'a', label: 'L1 owns initial triage — they validate the phishing indicators, check if the attachment was executed, and escalate to L2 only if endpoint compromise indicators are confirmed', isCorrect: true, explanation: 'Correct! L1 validates and triages. Escalation happens based on evidence of compromise, not just the report itself.' },
          { id: 'b', label: 'IR team owns all phishing cases directly since phishing is classified as a security incident requiring immediate containment and forensic analysis', isCorrect: false, explanation: 'IR handles confirmed incidents, not reports. Most phishing reports are non-events after triage — sending all to IR would overwhelm them.' },
          { id: 'c', label: 'L2 owns phishing analysis since email artifact investigation requires advanced skills beyond L1 capability like header analysis and sandbox detonation', isCorrect: false, explanation: 'L1 can and should perform initial phishing triage (URL checks, attachment hash lookup, sender validation). L2 handles complex cases L1 can\'t resolve.' },
          { id: 'd', label: 'The email security gateway team owns phishing since they manage the email infrastructure and can quarantine the message across all mailboxes', isCorrect: false, explanation: 'Email gateway team handles technical remediation, but SOC L1 owns the security triage and investigation workflow. These are different responsibilities.' },
        ],
        whyItMatters: 'Clear ownership and escalation criteria prevent both alert fatigue at higher tiers and missed threats at L1.',
        interviewerTip: 'They want to see you understand tier boundaries — not just the hierarchy, but the decision logic that moves work between tiers.',
      },
      {
        id: 'm1-ip-03', category: 'scenario', difficulty: 5, timeLimit: 60, domain: 'banking',
        question: 'In a banking SOC, the compliance team asks you to prioritize alerts from the SWIFT payment system over all other alerts. As an L1 analyst, how should you respond?',
        options: [
          { id: 'a', label: 'Acknowledge the request and follow the organization\'s asset criticality matrix — if SWIFT is classified as Tier 1 critical, its alerts should indeed receive priority handling per the SLA framework', isCorrect: true, explanation: 'Correct! Asset criticality drives alert priority. SWIFT systems in banking ARE typically Tier 1, and the SOC should have documented priority frameworks.' },
          { id: 'b', label: 'Treat all alerts equally regardless of source system since applying different priority to different systems introduces bias and could cause you to miss threats elsewhere', isCorrect: false, explanation: 'Equal treatment sounds fair but ignores business reality. Not all systems carry equal risk — a SWIFT compromise could mean millions in fraud.' },
          { id: 'c', label: 'Decline the request since compliance teams shouldn\'t dictate SOC operational priorities — alert triage should be based purely on technical severity indicators', isCorrect: false, explanation: 'SOC priorities should be informed by business context. Compliance teams represent regulatory requirements that directly affect alert prioritization.' },
          { id: 'd', label: 'Automatically escalate all SWIFT alerts to L2 without triage since the financial risk is too high for L1 to handle and any delay could result in regulatory penalties', isCorrect: false, explanation: 'Bypassing L1 triage for all SWIFT alerts would flood L2 with noise. L1 should still triage, but within tighter SLA windows for critical systems.' },
        ],
        whyItMatters: 'In banking, regulatory and business context directly shapes SOC priorities. Analysts who ignore business criticality make poor triage decisions.',
        interviewerTip: 'Testing whether you can balance technical independence with business alignment — SOC isn\'t an island.',
      },
    ],
    team_leader: [
      {
        id: 'm1-tl-01', category: 'analytical', difficulty: 6, timeLimit: 75, domain: 'general',
        question: 'During your shift, you notice IT Support has been closing tickets that should be SOC incidents — a compromised laptop was treated as a "hardware issue." How do you handle this?',
        options: [
          { id: 'a', label: 'Document the misrouted incident, reopen it under SOC jurisdiction with proper classification, and recommend a joint SOC-IT meeting to clarify routing criteria', isCorrect: true, explanation: 'Correct! This addresses the immediate gap (reopen and classify) while fixing the systemic issue (routing clarity) through collaboration, not blame.' },
          { id: 'b', label: 'Escalate directly to the SOC Manager since jurisdiction violations are a governance issue that requires management-level intervention immediately', isCorrect: false, explanation: 'While management should know, immediately escalating without first documenting and attempting resolution shows poor problem-solving initiative.' },
          { id: 'c', label: 'Send an email to IT Support leadership explaining that they violated SOC procedures and require them to implement mandatory SOC consultation for all endpoint issues', isCorrect: false, explanation: 'Confrontational approach damages cross-team relationships. The goal is better routing, not blame assignment.' },
          { id: 'd', label: 'Add a note to your shift report mentioning the misrouted ticket and let the next shift decide how to handle the retrospective investigation', isCorrect: false, explanation: 'Passive handling of a security incident misclassification could mean evidence loss and delayed containment. Active response is required.' },
        ],
        whyItMatters: 'SOC vs IT Support jurisdiction boundaries are a daily operational challenge. How you handle overlap determines both security outcomes and team relationships.',
        interviewerTip: 'Looking for professional maturity — can you fix problems without creating new ones?',
      },
      {
        id: 'm1-tl-02', category: 'behavioral', difficulty: 5, timeLimit: 60, domain: 'general',
        question: 'Your team lead asks you to explain the business impact of a 30-minute SIEM outage to a non-technical stakeholder. How do you frame it?',
        options: [
          { id: 'a', label: '"During those 30 minutes, we had zero visibility into security threats across all systems — any attack during that window would go undetected, potentially allowing data theft or system compromise before we could respond"', isCorrect: true, explanation: 'Correct! Business-relevant framing — translates technical gap into risk language stakeholders understand without jargon.' },
          { id: 'b', label: '"The SIEM correlation engine was offline so no log normalization or rule matching occurred, meaning our detection coverage dropped to zero across all ingestion pipelines"', isCorrect: false, explanation: 'Technically accurate but too jargon-heavy for non-technical stakeholders. They won\'t understand "correlation engine" or "ingestion pipelines."' },
          { id: 'c', label: '"It\'s like having no security cameras for 30 minutes — things happened but we have no recording, so we need to manually review everything after restoration"', isCorrect: false, explanation: 'The camera analogy is partially helpful but misleading — SIEM doesn\'t just record, it actively detects. This undersells the impact.' },
          { id: 'd', label: '"The outage was within our 99.9% SLA uptime target so there\'s no contractual impact, and we have compensating controls like EDR that continued monitoring independently"', isCorrect: false, explanation: 'Minimizing the risk by citing SLA compliance misses the point. Stakeholders need to understand actual security exposure, not contract terms.' },
        ],
        whyItMatters: 'Translating technical events into business risk language is essential for SOC analysts who interact with leadership.',
        interviewerTip: 'Testing communication skills — can you make security relevant to business people?',
      },
      {
        id: 'm1-tl-03', category: 'scenario', difficulty: 6, timeLimit: 75, domain: 'healthcare',
        question: 'In a healthcare organization, the SOC receives an alert about unauthorized access to patient records during non-business hours. The accessed system is an EHR (Electronic Health Record). What makes this alert particularly critical in a healthcare context?',
        options: [
          { id: 'a', label: 'HIPAA breach notification requirements have strict 60-day timelines, and unauthorized PHI access triggers mandatory investigation, documentation, and potential reporting to HHS — regardless of whether data was exfiltrated', isCorrect: true, explanation: 'Correct! In healthcare, unauthorized access to PHI triggers compliance obligations even without confirmed exfiltration. The access itself is the breach.' },
          { id: 'b', label: 'EHR systems contain the most valuable data on the dark web, making healthcare organizations the #1 target for ransomware, so any unauthorized access likely indicates an active ransomware deployment', isCorrect: false, explanation: 'While healthcare data is valuable, jumping to ransomware from an access alert is speculative. The regulatory angle is what makes this uniquely critical in healthcare.' },
          { id: 'c', label: 'After-hours access to clinical systems could indicate a medical professional accessing records for patient care, which means the alert needs clinical context before any SOC action is taken', isCorrect: false, explanation: 'While clinical context matters, SOC shouldn\'t delay investigation waiting for clinical confirmation. Triage and investigation proceed in parallel.' },
          { id: 'd', label: 'Healthcare SOCs operate under FDA cybersecurity guidelines that require any system access anomaly to be treated as a Class I recall event until proven otherwise', isCorrect: false, explanation: 'FDA guidelines apply to medical devices, not EHR access. This confuses regulatory frameworks — a common mistake in healthcare security.' },
        ],
        whyItMatters: 'Healthcare SOC analysts must understand that HIPAA changes the risk calculus — access alone can constitute a reportable breach.',
        interviewerTip: 'Testing domain-specific regulatory knowledge — healthcare SOC is fundamentally different from general enterprise SOC.',
      },
    ],
    manager: [
      {
        id: 'm1-mgr-01', category: 'strategic', difficulty: 7, timeLimit: 90, domain: 'general',
        question: 'As SOC Manager, you need to justify the SOC budget to the CFO. Which metric framework best demonstrates SOC value to a financial executive?',
        options: [
          { id: 'a', label: 'Risk reduction quantification — showing how SOC operations reduced the annualized loss expectancy (ALE) from cyber incidents by preventing X confirmed threats worth $Y in potential damage', isCorrect: true, explanation: 'Correct! CFOs think in financial terms. ALE reduction directly translates SOC activity into prevented financial loss — the language of business value.' },
          { id: 'b', label: 'MTTD and MTTR improvements — showing that detection time dropped from 48 hours to 2 hours and response time from 12 hours to 45 minutes over the past quarter', isCorrect: false, explanation: 'MTTD/MTTR are excellent SOC metrics but they\'re operational, not financial. A CFO needs to understand what faster detection SAVES in dollars.' },
          { id: 'c', label: 'Alert volume and analyst productivity — showing the SOC processed 50,000 alerts with a 94% true positive rate and 99.8% SLA compliance across all severity tiers', isCorrect: false, explanation: 'Volume metrics show the SOC is busy but don\'t prove value. A CFO might question why 50,000 alerts exist rather than seeing this as positive.' },
          { id: 'd', label: 'Compliance audit scores — showing zero audit findings in the last ISO 27001 assessment and CERT-In reporting compliance at 100% proves the SOC protects the organization', isCorrect: false, explanation: 'Compliance is necessary but doesn\'t quantify value. Zero findings means you passed the test, not that you\'re generating ROI.' },
        ],
        whyItMatters: 'SOC leaders who can\'t translate operations into business value lose budget. Financial framing is a survival skill for SOC programs.',
        interviewerTip: 'Testing whether you understand the business context of SOC operations — can you speak the CFO\'s language?',
      },
      {
        id: 'm1-mgr-02', category: 'leadership', difficulty: 7, timeLimit: 90, domain: 'industrial',
        question: 'An industrial manufacturing company wants to extend SOC monitoring to their OT/SCADA network. What is the primary challenge that differentiates OT SOC operations from IT SOC?',
        options: [
          { id: 'a', label: 'OT environments prioritize availability over confidentiality — standard IT containment actions like network isolation could halt production lines, causing physical safety risks and millions in downtime losses', isCorrect: true, explanation: 'Correct! The CIA triad is inverted in OT. Availability and safety trump confidentiality. Standard IT playbooks can cause physical harm in OT environments.' },
          { id: 'b', label: 'OT/SCADA systems use proprietary protocols like Modbus and DNP3 that SIEM tools cannot parse, making traditional log-based detection completely ineffective in industrial environments', isCorrect: false, explanation: 'While OT protocols are different, modern OT security tools (Claroty, Nozomi, Dragos) can parse them. The challenge isn\'t detection capability — it\'s response philosophy.' },
          { id: 'c', label: 'OT networks are air-gapped by design so SOC monitoring requires physical on-site presence and cannot be done remotely from a centralized SOC facility', isCorrect: false, explanation: 'True air gaps are increasingly rare. Most OT networks have IT convergence points. The real challenge is safe response, not monitoring access.' },
          { id: 'd', label: 'OT systems run legacy operating systems like Windows XP that cannot support EDR agents, so the SOC must rely entirely on network-based detection with no endpoint visibility', isCorrect: false, explanation: 'While legacy OS is common in OT, this is a detection challenge, not the PRIMARY differentiator. The fundamental issue is that standard IT response actions can cause physical harm.' },
        ],
        whyItMatters: 'OT/IT convergence is the fastest-growing SOC challenge. Analysts who apply IT thinking to OT environments create safety incidents.',
        interviewerTip: 'Testing whether you understand that security response in OT has physical consequences — this isn\'t just about data anymore.',
      },
      {
        id: 'm1-mgr-03', category: 'strategic', difficulty: 7, timeLimit: 90, domain: 'general',
        question: 'The board asks: "What happens if we don\'t have a SOC?" How do you articulate the risk?',
        options: [
          { id: 'a', label: 'Without a SOC, threats go undetected for an average of 197 days (IBM breach data), turning containable incidents into catastrophic breaches — the difference between a $50K incident and a $4.5M breach', isCorrect: true, explanation: 'Correct! Using industry data to quantify the dwell time risk and financial impact creates an undeniable business case.' },
          { id: 'b', label: 'Without a SOC, the organization cannot achieve ISO 27001 certification or meet CERT-In reporting requirements, which means regulatory penalties and loss of business contracts', isCorrect: false, explanation: 'True but narrow. Compliance is one consequence, not the full picture. The board cares about existential business risk, not just certifications.' },
          { id: 'c', label: 'Without a SOC, security tools like SIEM, EDR, and firewalls still generate alerts but nobody investigates them — it\'s like having smoke detectors with no fire department', isCorrect: false, explanation: 'Decent analogy but lacks financial quantification. The board needs numbers, not metaphors, to make investment decisions.' },
          { id: 'd', label: 'Without a SOC, the organization is fully exposed to nation-state attacks, zero-day exploits, and advanced persistent threats that no automated tool can detect or respond to alone', isCorrect: false, explanation: 'Fear-based framing without data. Boards are skeptical of scare tactics. Evidence-based risk quantification is more persuasive.' },
        ],
        whyItMatters: 'Articulating SOC value to non-technical leadership determines whether the SOC gets funded, expanded, or cut.',
        interviewerTip: 'Testing executive communication — can you make the case with data, not fear?',
      },
    ],
    ciso: [
      {
        id: 'm1-ciso-01', category: 'strategic', difficulty: 8, timeLimit: 90, domain: 'general',
        question: 'The CISO wants to benchmark the SOC against industry standards. Which maturity model provides the most actionable SOC-specific assessment?',
        options: [
          { id: 'a', label: 'SOC-CMM (SOC Capability Maturity Model) — it evaluates SOC-specific domains including people, process, technology, business alignment, and services across 5 maturity levels with actionable improvement roadmaps', isCorrect: true, explanation: 'Correct! SOC-CMM is purpose-built for SOC assessment with granular domains. NIST CSF is broader, CMMI is generic, and C2M2 is energy-sector focused.' },
          { id: 'b', label: 'NIST Cybersecurity Framework (CSF) — its five functions (Identify, Protect, Detect, Respond, Recover) map directly to SOC operations and provide industry-recognized assessment criteria', isCorrect: false, explanation: 'NIST CSF is an excellent security framework but it\'s organization-wide, not SOC-specific. It doesn\'t assess SOC operations at the granular level needed for benchmarking.' },
          { id: 'c', label: 'CMMI (Capability Maturity Model Integration) — it provides the most rigorous process maturity assessment with 5 levels that apply to any operational function including SOC', isCorrect: false, explanation: 'CMMI is a generic process maturity model. While applicable, it lacks SOC-specific domains like alert triage quality, detection coverage, and threat intelligence integration.' },
          { id: 'd', label: 'MITRE ATT&CK-based coverage assessment — mapping detection rules to ATT&CK techniques provides the most concrete measure of SOC detection capability and gaps', isCorrect: false, explanation: 'ATT&CK mapping measures detection coverage, which is ONE dimension of SOC maturity. It doesn\'t assess people, processes, governance, or operational effectiveness.' },
        ],
        whyItMatters: 'Choosing the right maturity model determines whether improvement efforts are targeted and measurable.',
        interviewerTip: 'Testing strategic awareness — do you know the difference between security frameworks and SOC-specific maturity models?',
      },
      {
        id: 'm1-ciso-02', category: 'strategic', difficulty: 8, timeLimit: 90, domain: 'banking',
        question: 'A banking CISO asks: "Should we build an in-house SOC or outsource to an MSSP?" What is the MOST important factor in this decision?',
        options: [
          { id: 'a', label: 'Data sovereignty and regulatory requirements — banking regulations in many jurisdictions require security monitoring data to remain within national borders and under direct organizational control', isCorrect: true, explanation: 'Correct! For banking, regulatory constraints around data residency and control often make the decision. RBI guidelines, PCI DSS, and data localization laws may prohibit MSSP models.' },
          { id: 'b', label: 'Total cost of ownership comparison — an in-house SOC costs 3-5x more than MSSP in Year 1 (facility, hiring, tools), making MSSP the clear financial choice for most banks', isCorrect: false, explanation: 'Cost is important but not primary for banking. If regulations require in-house control, cost savings from MSSP become irrelevant.' },
          { id: 'c', label: 'Threat landscape complexity — banks face sophisticated nation-state and financially-motivated attacks that require dedicated, domain-expert analysts an MSSP cannot provide', isCorrect: false, explanation: 'While banking threats are complex, specialized MSSPs with financial sector expertise do exist. The constraint isn\'t capability — it\'s regulatory permission.' },
          { id: 'd', label: 'Speed of deployment — an MSSP can be operational in weeks versus 6-12 months for in-house SOC buildout, and the gap period leaves the bank exposed', isCorrect: false, explanation: 'Speed matters but isn\'t the primary decision factor. Banks can use interim MSSP while building in-house. The strategic decision is about long-term control and compliance.' },
        ],
        whyItMatters: 'SOC sourcing decisions in regulated industries are driven by compliance, not just cost or capability.',
        interviewerTip: 'Testing whether you understand that banking SOC decisions are regulatory-first, not technology-first.',
      },
      {
        id: 'm1-ciso-03', category: 'leadership', difficulty: 8, timeLimit: 90, domain: 'general',
        question: 'The CISO establishes a "security champion" program embedding SOC-trained employees in business units. What is the primary SOC benefit of this program?',
        options: [
          { id: 'a', label: 'Improved alert context — security champions provide business-unit context for alerts, reducing investigation time and false positive rates by helping SOC understand what\'s "normal" in each department', isCorrect: true, explanation: 'Correct! The biggest SOC challenge is context. Security champions bridge the gap between raw alerts and business reality, dramatically improving triage accuracy.' },
          { id: 'b', label: 'Reduced alert volume — security champions handle low-severity alerts within their business units, acting as a distributed L0.5 tier that filters noise before it reaches the SOC', isCorrect: false, explanation: 'Security champions aren\'t additional SOC tiers. They\'re business-side advocates. Asking them to handle alerts creates accountability and skill gaps.' },
          { id: 'c', label: 'Better incident reporting — security champions ensure all potential incidents from their business unit are reported to the SOC, increasing detection coverage through human sensors', isCorrect: false, explanation: 'Improved reporting is a benefit but secondary. The primary value is contextual enrichment of existing alerts, not generating more reports.' },
          { id: 'd', label: 'Compliance evidence — security champions document security activities in their departments, providing audit evidence that the organization has a security-aware culture', isCorrect: false, explanation: 'Documentation value is real but minimal compared to operational improvements. The SOC benefit is better triage, not better paperwork.' },
        ],
        whyItMatters: 'Context is the SOC\'s biggest challenge. Programs that improve contextual understanding directly improve detection accuracy.',
        interviewerTip: 'Testing whether you understand that SOC effectiveness depends on organizational integration, not just technical capability.',
      },
    ],
    hr: [
      {
        id: 'm1-hr-01', category: 'behavioral', difficulty: 5, timeLimit: 60, domain: 'general',
        question: 'You discover that your organization\'s SOC has been incorrectly classifying business-critical assets as low-priority for 6 months. How do you raise this issue?',
        options: [
          { id: 'a', label: 'Document the misclassification with specific examples and impact analysis, then present it to your team lead as a process improvement opportunity with proposed corrective actions', isCorrect: true, explanation: 'Correct! Professional, solution-oriented approach. You identified the problem, quantified it, and proposed fixes — demonstrating initiative without blame.' },
          { id: 'b', label: 'Immediately email the SOC Manager and CISO since a 6-month misclassification represents a critical governance failure that requires executive attention', isCorrect: false, explanation: 'Escalating to the CISO without first discussing with your direct lead bypasses the chain of command and could be seen as creating drama.' },
          { id: 'c', label: 'Fix the classification in the asset inventory yourself and update the SIEM rules accordingly, then mention it in the next team meeting as a minor correction', isCorrect: false, explanation: 'Making unauthorized changes to asset classification without approval violates change management. A 6-month gap is not "minor" — it needs proper review.' },
          { id: 'd', label: 'Raise it in the next shift handover meeting so the entire team is aware and can collectively decide the best remediation approach', isCorrect: false, explanation: 'Shift handover isn\'t the right forum for systemic issues. This needs dedicated attention, not a brief mention during operational handover.' },
        ],
        whyItMatters: 'How you raise systemic issues reveals your professional maturity, communication skills, and understanding of organizational dynamics.',
        interviewerTip: 'Testing professional conduct — initiative + respect for process = ideal candidate.',
      },
      {
        id: 'm1-hr-02', category: 'cultural', difficulty: 5, timeLimit: 60, domain: 'general',
        question: 'Your colleague on the previous shift made a triage error that caused a real incident to be marked as a false positive. You discover it 4 hours later. What do you do?',
        options: [
          { id: 'a', label: 'Immediately begin incident response for the missed alert, document the timeline including the original misclassification, and inform your colleague privately so they can learn from the mistake', isCorrect: true, explanation: 'Correct! Priority is incident response (security first), documentation (accountability), and private feedback (professional respect + learning).' },
          { id: 'b', label: 'Reclassify the alert and begin IR, then report the error to the SOC Manager during your next 1:1 since systematic triage failures need management visibility', isCorrect: false, explanation: 'Going to the manager before giving your colleague a chance to acknowledge and learn creates a blame culture. Private feedback first.' },
          { id: 'c', label: 'Handle the incident quietly and correct the classification without documenting the error, since everyone makes mistakes and reporting it would damage your colleague\'s reputation', isCorrect: false, explanation: 'Covering up errors prevents organizational learning. Undocumented timeline gaps also compromise forensic integrity and IR quality.' },
          { id: 'd', label: 'Send a team-wide message about the importance of careful triage without naming the individual, using this as a teaching moment for the entire SOC team', isCorrect: false, explanation: 'Team-wide messages about errors are passive-aggressive. Everyone knows who was on shift. Direct, private feedback is more respectful and effective.' },
        ],
        whyItMatters: 'Blameless post-mortem culture is essential in SOC teams. How you handle peer errors defines the team\'s learning culture.',
        interviewerTip: 'Testing cultural fit — do you prioritize security, learning, and respect simultaneously?',
      },
      {
        id: 'm1-hr-03', category: 'behavioral', difficulty: 5, timeLimit: 60, domain: 'general',
        question: 'Why do you want to work in a SOC specifically, rather than other cybersecurity roles like penetration testing or GRC?',
        options: [
          { id: 'a', label: 'SOC is the operational frontline where security theory becomes real-time decision-making — I\'m motivated by the challenge of protecting an organization\'s operations under pressure with measurable outcomes', isCorrect: true, explanation: 'Correct! Shows genuine understanding of SOC\'s unique nature — operational, real-time, pressure-driven, and measurable. Not just "I like security."' },
          { id: 'b', label: 'SOC provides the broadest exposure to security technologies and attack types, making it the best starting point for a cybersecurity career before specializing in other areas', isCorrect: false, explanation: 'Treating SOC as a stepping stone rather than a destination suggests you\'ll leave quickly. Organizations invest in analysts who are committed.' },
          { id: 'c', label: 'SOC L1 roles have the highest demand and lowest barrier to entry in cybersecurity, making it the most practical career choice for someone starting in the field', isCorrect: false, explanation: 'Honest but suggests you chose SOC by convenience, not passion. Interviewers want analysts who are excited about the work, not just the job market.' },
          { id: 'd', label: 'I\'m drawn to the structured, shift-based nature of SOC work where tasks are well-defined and there\'s always a clear playbook to follow for every situation', isCorrect: false, explanation: 'This misunderstands SOC work. Real SOC operations are anything but predictable — novel threats, ambiguous alerts, and judgment calls are constant.' },
        ],
        whyItMatters: 'Motivation alignment predicts job satisfaction and retention. SOC work is demanding — only genuinely motivated analysts thrive.',
        interviewerTip: 'Testing intrinsic motivation — passion for the operational challenge vs. career convenience.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // MODULE 2: Infrastructure & Asset Identification
  // ════════════════════════════════════════════════════════════════
  2: {
    initial_panel: [
      {
        id: 'm2-ip-01', category: 'technical', difficulty: 5, timeLimit: 60, domain: 'general',
        question: 'An alert fires for suspicious PowerShell execution on a server. The CMDB shows this server as "Linux - Ubuntu 22.04." What should you conclude?',
        options: [
          { id: 'a', label: 'The CMDB record is likely outdated or incorrect — PowerShell can run on Linux (pwsh) but is unusual. Investigate the process and simultaneously verify the actual OS via EDR or asset scan', isCorrect: true, explanation: 'Correct! PowerShell Core (pwsh) runs on Linux, so it\'s possible but suspicious. The analyst should investigate AND validate asset data — both paths simultaneously.' },
          { id: 'b', label: 'This is a false positive — PowerShell is a Windows-only tool and cannot execute on Linux, so the alert is either misconfigured or the log source is sending corrupted data', isCorrect: false, explanation: 'Wrong! PowerShell Core (pwsh) has been available on Linux since 2016. Dismissing this as impossible is a dangerous knowledge gap.' },
          { id: 'c', label: 'The server has been compromised and reimaged with Windows by an attacker — legitimate Linux servers cannot run PowerShell, so this indicates a complete system takeover', isCorrect: false, explanation: 'Jumping to "complete system takeover" from a single alert is extreme. PowerShell on Linux is a valid (if unusual) configuration.' },
          { id: 'd', label: 'Close the alert as informational since the CMDB is the authoritative source — if it says Linux, then the PowerShell detection is a sensor error that should be reported to the SIEM team', isCorrect: false, explanation: 'Never trust CMDB as absolute truth during investigation. CMDB can be outdated. The alert deserves investigation regardless of asset records.' },
        ],
        whyItMatters: 'Asset context from CMDB is essential but not infallible. Analysts must validate asset data during investigation, not blindly trust it.',
        interviewerTip: 'Testing whether you know PowerShell runs cross-platform AND whether you blindly trust asset databases.',
      },
      {
        id: 'm2-ip-02', category: 'technical', difficulty: 6, timeLimit: 60, domain: 'general',
        question: 'You see the process "svchost.exe" running on a Windows workstation. Under what condition should this trigger investigation?',
        options: [
          { id: 'a', label: 'When svchost.exe is running from a directory other than C:\\Windows\\System32\\ — legitimate svchost always runs from System32, and any other path indicates masquerading malware', isCorrect: true, explanation: 'Correct! Legitimate svchost.exe ONLY runs from System32. Path-based validation is a core endpoint investigation technique for detecting process masquerading.' },
          { id: 'b', label: 'When more than 10 instances of svchost.exe are running simultaneously — normal Windows systems run 6-8 instances, and exceeding this indicates potential malware spawning', isCorrect: false, explanation: 'Modern Windows often runs 15+ svchost instances legitimately. Instance count alone is not a reliable indicator — path and parent process matter more.' },
          { id: 'c', label: 'When svchost.exe is consuming more than 25% CPU — the process should be lightweight, and high resource usage indicates crypto-mining malware or DDoS botnet activity', isCorrect: false, explanation: 'svchost.exe hosts Windows services, some of which legitimately use significant CPU (Windows Update, WMI). High CPU alone doesn\'t indicate malware.' },
          { id: 'd', label: 'When svchost.exe has network connections to external IP addresses — as a system process, it should only communicate with internal services and Microsoft update servers', isCorrect: false, explanation: 'svchost hosts many services that make external connections (DNS Client, BITS, Windows Update). External connections are normal for many hosted services.' },
        ],
        whyItMatters: 'Process masquerading is one of the most common adversary techniques. Path validation is a fundamental L1 investigation skill.',
        interviewerTip: 'Testing process baseline knowledge — can you tell legitimate from malicious at the filesystem level?',
      },
      {
        id: 'm2-ip-03', category: 'scenario', difficulty: 5, timeLimit: 60, domain: 'enterprise',
        question: 'During asset discovery, you find 47 devices on the network that are NOT in the CMDB. What is the correct SOC response?',
        options: [
          { id: 'a', label: 'Document all 47 devices with IP, MAC, OS fingerprint, and open ports. Flag them as "Unmanaged Assets" requiring immediate classification, and report to IT Operations for CMDB reconciliation', isCorrect: true, explanation: 'Correct! Unknown assets are a security risk. SOC documents what they find, flags the gap, and collaborates with IT Ops to reconcile — systematic, not reactive.' },
          { id: 'b', label: 'Isolate all 47 devices from the network immediately since unregistered devices represent potential rogue assets that could be attacker-controlled implants or shadow IT', isCorrect: false, explanation: 'Mass isolation without investigation could disrupt legitimate business operations. Many unknown devices are simply CMDB gaps, not threats.' },
          { id: 'c', label: 'Run vulnerability scans on all 47 devices to determine their risk posture before taking any action, since unmanaged devices likely have unpatched vulnerabilities', isCorrect: false, explanation: 'Vulnerability scanning is secondary. First priority is identification and classification. Scanning unknown devices without authorization may also violate policy.' },
          { id: 'd', label: 'Add them to the CMDB yourself with "Unknown" classification and set up SIEM monitoring rules for their IP addresses to detect any suspicious activity', isCorrect: false, explanation: 'SOC doesn\'t own CMDB updates — that\'s IT Operations. Creating CMDB entries without proper device classification creates data quality problems.' },
        ],
        whyItMatters: 'You can\'t protect what you don\'t know exists. Asset visibility gaps are the #1 blind spot in SOC operations.',
        interviewerTip: 'Testing your understanding of SOC vs IT Ops boundaries in asset management.',
      },
    ],
    team_leader: [
      {
        id: 'm2-tl-01', category: 'analytical', difficulty: 6, timeLimit: 75, domain: 'general',
        question: 'Your CMDB shows 2,000 assets but your SIEM only ingests logs from 1,400. How do you approach this 30% visibility gap?',
        options: [
          { id: 'a', label: 'Map the 600 missing assets by criticality tier — prioritize onboarding Tier 1 critical assets first, then systematically work through Tier 2 and 3, documenting the risk of each gap', isCorrect: true, explanation: 'Correct! Risk-prioritized approach. Not all gaps are equal — a missing domain controller matters more than a missing printer. Systematic closure is key.' },
          { id: 'b', label: 'Request budget to deploy a unified log agent across all 2,000 assets to achieve 100% visibility, since any gap represents unacceptable detection blind spots', isCorrect: false, explanation: '100% coverage sounds ideal but is impractical and unnecessary. Some assets (printers, IoT) may not support agents or justify the cost.' },
          { id: 'c', label: 'Focus on network-based detection for the 600 missing assets using NetFlow and packet capture, since network visibility can compensate for missing endpoint logs', isCorrect: false, explanation: 'Network detection is a compensating control, not a solution. It doesn\'t replace host-level visibility for critical assets.' },
          { id: 'd', label: 'Accept the 70% coverage as adequate since industry average SIEM coverage is only 60-65%, and focus optimization efforts on improving detection quality for existing 1,400 assets', isCorrect: false, explanation: 'Accepting gaps without understanding what\'s missing is negligent. The severity depends entirely on WHAT\'s in the 30% — it could include the most critical assets.' },
        ],
        whyItMatters: 'Visibility gaps are the most common root cause of missed breaches. Systematic, risk-prioritized gap closure is essential.',
        interviewerTip: 'Testing whether you can prioritize pragmatically rather than chasing perfection or accepting mediocrity.',
      },
      {
        id: 'm2-tl-02', category: 'scenario', difficulty: 6, timeLimit: 75, domain: 'healthcare',
        question: 'In a hospital, biomedical devices (MRI, ventilators, infusion pumps) are connected to the network but running embedded OS versions that cannot accept security agents. How should the SOC handle these?',
        options: [
          { id: 'a', label: 'Implement network segmentation to isolate biomedical devices, deploy passive network monitoring (like Medigate or Claroty) for agentless visibility, and create device-specific behavioral baselines', isCorrect: true, explanation: 'Correct! Biomedical devices need agentless monitoring + network segmentation. Patient safety means you can\'t install agents or disrupt device operation.' },
          { id: 'b', label: 'Exclude biomedical devices from SOC monitoring scope since they\'re managed by the clinical engineering team and fall under FDA regulations, not cybersecurity governance', isCorrect: false, explanation: 'Exclusion creates dangerous blind spots. Medical device cyber attacks are real and growing. SOC must monitor even if response requires clinical coordination.' },
          { id: 'c', label: 'Work with vendors to install lightweight security agents on each device during scheduled maintenance windows, ensuring no impact to clinical operations', isCorrect: false, explanation: 'Most biomedical device vendors explicitly prohibit third-party software installation. Adding agents may void certifications and warranties.' },
          { id: 'd', label: 'Monitor only the network switches and firewalls that biomedical devices connect through, since perimeter monitoring provides sufficient visibility for threat detection', isCorrect: false, explanation: 'Perimeter-only monitoring misses device-to-device lateral movement and behavioral anomalies that are critical for medical device security.' },
        ],
        whyItMatters: 'Healthcare SOC must balance cybersecurity with patient safety. Biomedical device monitoring is a growing specialization.',
        interviewerTip: 'Testing healthcare domain knowledge — do you understand the constraints of medical device environments?',
      },
      {
        id: 'm2-tl-03', category: 'behavioral', difficulty: 5, timeLimit: 60, domain: 'general',
        question: 'An asset owner pushes back on installing a SIEM agent on their production database server, citing performance concerns. How do you handle this?',
        options: [
          { id: 'a', label: 'Acknowledge their concern, propose a staged deployment with performance benchmarking before and after agent installation, and offer a rollback plan if performance degrades beyond agreed thresholds', isCorrect: true, explanation: 'Correct! Collaboration + evidence-based approach. You respect their concern while maintaining security requirements with a structured, reversible plan.' },
          { id: 'b', label: 'Escalate to the CISO since security monitoring is mandatory per policy and individual asset owners cannot opt out of organizational security controls', isCorrect: false, explanation: 'Policy enforcement through escalation creates adversarial relationships. Try collaboration first — escalation should be a last resort.' },
          { id: 'c', label: 'Accept the exemption and implement compensating controls like database activity monitoring (DAM) and network-based log collection to maintain visibility without an agent', isCorrect: false, explanation: 'Accepting exemptions too easily sets precedent. Every team will cite "performance concerns." Try the staged approach first before accepting alternatives.' },
          { id: 'd', label: 'Provide documentation showing the agent uses less than 2% CPU and 50MB RAM, which should be negligible on any production database server with enterprise-grade resources', isCorrect: false, explanation: 'Dismissing performance concerns with spec sheets is condescending. Database servers have strict performance requirements — show respect by testing, not assuming.' },
        ],
        whyItMatters: 'SOC coverage depends on organizational cooperation. How you handle resistance determines your long-term monitoring coverage.',
        interviewerTip: 'Testing stakeholder management skills — can you achieve security objectives through collaboration?',
      },
    ],
    manager: [
      {
        id: 'm2-mgr-01', category: 'strategic', difficulty: 7, timeLimit: 90, domain: 'general',
        question: 'Your asset inventory reveals that 35% of endpoints run Windows 10 which reaches end-of-life in October 2025. What is the SOC\'s role in this risk?',
        options: [
          { id: 'a', label: 'Quantify the increased detection burden — EOL systems won\'t receive security patches, meaning the SOC must compensate with enhanced monitoring rules, behavioral baselines, and accelerated triage for alerts from these endpoints', isCorrect: true, explanation: 'Correct! SOC must articulate how EOL systems increase operational load. This gives leadership a security-operations perspective to drive migration urgency.' },
          { id: 'b', label: 'Recommend immediate migration to Windows 11 and refuse to accept risk for monitoring unpatched systems, since EOL endpoints represent an unacceptable security posture', isCorrect: false, explanation: 'SOC can recommend but can\'t dictate IT infrastructure decisions. Refusing to monitor creates a worse security gap than monitoring EOL systems.' },
          { id: 'c', label: 'Create a risk acceptance document for leadership to sign, absolving the SOC of responsibility for any breaches that originate from EOL endpoints', isCorrect: false, explanation: 'Risk acceptance is appropriate but "absolving SOC" is the wrong framing. SOC should quantify the operational impact, not avoid responsibility.' },
          { id: 'd', label: 'Network-isolate all EOL endpoints into a separate VLAN with enhanced firewall rules to reduce attack surface while maintaining business functionality', isCorrect: false, explanation: 'Network isolation is an IT infrastructure decision, not SOC\'s to make. SOC\'s role is to quantify the monitoring impact and inform the decision-makers.' },
        ],
        whyItMatters: 'SOC teams bear the operational burden of technical debt. Articulating this burden in measurable terms drives better organizational decisions.',
        interviewerTip: 'Testing whether you understand SOC\'s advisory role vs. decision-making authority in infrastructure risks.',
      },
      {
        id: 'm2-mgr-02', category: 'leadership', difficulty: 7, timeLimit: 90, domain: 'enterprise',
        question: 'Shadow IT discovery reveals 200+ unauthorized SaaS applications in use across the organization. What is your priority action?',
        options: [
          { id: 'a', label: 'Risk-rank the shadow SaaS applications by data sensitivity (which ones handle PII, financials, IP), integrate high-risk ones into monitoring, and work with IT governance to create an approved SaaS catalog', isCorrect: true, explanation: 'Correct! Pragmatic approach — you can\'t monitor 200 apps overnight. Risk-rank, monitor the dangerous ones first, and work toward governance.' },
          { id: 'b', label: 'Block all unauthorized SaaS applications at the proxy/firewall immediately since any unapproved application represents uncontrolled data flow and potential compliance violation', isCorrect: false, explanation: 'Mass blocking disrupts business operations. Shadow IT exists because employees need these tools. Block first, understand later = chaos.' },
          { id: 'c', label: 'Deploy a CASB (Cloud Access Security Broker) to gain visibility and control over all SaaS usage, providing real-time monitoring and policy enforcement', isCorrect: false, explanation: 'CASB is the right long-term solution but it\'s a technology deployment, not an immediate priority action. Risk-ranking comes first.' },
          { id: 'd', label: 'Report the findings to compliance and legal teams since unauthorized SaaS usage likely violates data protection regulations and requires immediate organizational response', isCorrect: false, explanation: 'Compliance reporting is important but isn\'t the SOC\'s first action. Understand the risk landscape first, then engage compliance with data.' },
        ],
        whyItMatters: 'Shadow IT is the fastest-growing attack surface in modern organizations. SOC must partner with governance, not just detect.',
        interviewerTip: 'Testing pragmatic risk management — can you balance security urgency with business reality?',
      },
      {
        id: 'm2-mgr-03', category: 'strategic', difficulty: 7, timeLimit: 90, domain: 'industrial',
        question: 'An industrial SOC needs to build an asset inventory for a manufacturing plant with 5,000+ OT devices. What is the safest discovery approach?',
        options: [
          { id: 'a', label: 'Use passive network monitoring tools (like Nozomi Networks or Claroty) that listen to network traffic without sending any packets to OT devices, building the inventory through traffic analysis', isCorrect: true, explanation: 'Correct! Active scanning can crash OT devices. Passive monitoring is the only safe approach for industrial environments where device availability = safety.' },
          { id: 'b', label: 'Run Nmap scans during scheduled maintenance windows when production is halted, using the -sS (SYN scan) flag for minimal network impact on industrial devices', isCorrect: false, explanation: 'Even SYN scans can crash fragile OT devices with limited TCP/IP stacks. Many PLCs and RTUs cannot handle unexpected network packets safely.' },
          { id: 'c', label: 'Request the plant engineering team to provide their existing asset spreadsheets and P&ID diagrams, since they maintain detailed records of all installed equipment', isCorrect: false, explanation: 'Engineering records are valuable but often outdated and don\'t include network-level details (IPs, protocols, connections) needed for security monitoring.' },
          { id: 'd', label: 'Deploy SNMP-based discovery tools configured with read-only community strings to safely enumerate device information without modifying any OT device configuration', isCorrect: false, explanation: 'Many OT devices don\'t support SNMP, and even read-only SNMP queries can cause issues on fragile legacy controllers.' },
        ],
        whyItMatters: 'OT asset discovery is a safety-critical activity. The wrong approach can shut down production lines or cause physical harm.',
        interviewerTip: 'Testing OT security awareness — do you understand that "scanning" in OT can be physically dangerous?',
      },
    ],
    ciso: [
      {
        id: 'm2-ciso-01', category: 'strategic', difficulty: 8, timeLimit: 90, domain: 'general',
        question: 'The CISO wants to implement "Zero Trust" across the organization. How does asset identification serve as the foundation for Zero Trust architecture?',
        options: [
          { id: 'a', label: 'Zero Trust requires knowing every asset, its trust level, and its data access patterns — without comprehensive asset identification, you cannot enforce "never trust, always verify" because you don\'t know what to verify', isCorrect: true, explanation: 'Correct! Zero Trust is fundamentally about identity and access decisions per-asset. Without knowing your assets, you can\'t make trust decisions about them.' },
          { id: 'b', label: 'Asset identification enables micro-segmentation — once you know every device, you can create network segments that enforce least-privilege access between asset groups', isCorrect: false, explanation: 'Micro-segmentation is a Zero Trust implementation technique, not the foundational relationship. The question asks about why asset ID is foundational, not how to implement it.' },
          { id: 'c', label: 'Zero Trust replaces perimeter-based security with identity-based access control, making asset identification less important since access decisions are based on user identity, not device identity', isCorrect: false, explanation: 'Wrong! Zero Trust requires BOTH user AND device identity verification. Device posture assessment is a core Zero Trust principle.' },
          { id: 'd', label: 'Asset identification supports Zero Trust by enabling the deployment of endpoint agents on every device, which is required for continuous validation of device health and compliance', isCorrect: false, explanation: 'Agent deployment is one implementation approach but not the foundational relationship. Many Zero Trust architectures work with agentless validation.' },
        ],
        whyItMatters: 'Zero Trust is the dominant security architecture trend. Understanding its dependency on asset identification is strategically critical.',
        interviewerTip: 'Testing architectural understanding — do you see the logical dependency chain in security strategy?',
      },
      {
        id: 'm2-ciso-02', category: 'strategic', difficulty: 8, timeLimit: 90, domain: 'general',
        question: 'Your organization is acquiring a company with 3,000 endpoints. What is the CISO\'s primary security concern during M&A from an asset perspective?',
        options: [
          { id: 'a', label: 'Inherited risk from unknown assets — the acquired company\'s asset inventory may be incomplete, meaning you\'re inheriting unmanaged devices with unknown vulnerabilities, potential compromises, and unpatched systems', isCorrect: true, explanation: 'Correct! M&A is one of the highest-risk periods because you inherit an entire environment you don\'t fully understand. Unknown assets = unknown risk.' },
          { id: 'b', label: 'Network integration complexity — connecting two networks creates new attack paths and the merged environment doubles the SOC monitoring surface overnight', isCorrect: false, explanation: 'Integration complexity is real but it\'s a technical challenge, not the primary CISO concern. The unknown state of acquired assets is the existential risk.' },
          { id: 'c', label: 'License compliance — the acquired company may be running unlicensed security tools that create legal liability for the parent organization post-acquisition', isCorrect: false, explanation: 'License compliance is a procurement concern, not a CISO-level security priority during M&A. The focus should be on security posture risk.' },
          { id: 'd', label: 'Cultural alignment — the acquired company may have different security practices and standards that need to be harmonized before network integration can proceed safely', isCorrect: false, explanation: 'Cultural alignment matters long-term but isn\'t the primary immediate concern. You need to understand WHAT you\'re acquiring before worrying about HOW to align cultures.' },
        ],
        whyItMatters: 'M&A is a high-risk period where organizations inherit unknown assets and their associated risks. Asset due diligence is critical.',
        interviewerTip: 'Testing strategic awareness of how asset management intersects with business operations at the executive level.',
      },
      {
        id: 'm2-ciso-03', category: 'leadership', difficulty: 8, timeLimit: 90, domain: 'general',
        question: 'How should asset criticality classification align with business continuity planning (BCP)?',
        options: [
          { id: 'a', label: 'SOC asset criticality tiers should directly mirror BCP recovery priorities — Tier 1 critical assets should be the same systems with the lowest RTO/RPO in the BCP, ensuring security and business resilience are aligned', isCorrect: true, explanation: 'Correct! When SOC and BCP priorities diverge, the organization has conflicting recovery priorities during incidents. Alignment ensures coherent response.' },
          { id: 'b', label: 'Asset criticality should be based on threat exposure and attack surface, independent of BCP — security prioritization follows different logic than business continuity', isCorrect: false, explanation: 'Security prioritization that ignores business impact leads to protecting the wrong things. A heavily attacked asset might be less business-critical than a quieter one.' },
          { id: 'c', label: 'BCP drives the overall classification and SOC simply inherits the tiers, since business continuity defines what matters to the organization', isCorrect: false, explanation: 'SOC needs to ADD security context to BCP classifications. Some low-BCP assets may be security-critical (e.g., a CA server isn\'t in BCP but is vital for security).' },
          { id: 'd', label: 'Asset criticality and BCP should be reviewed together annually but maintained as separate frameworks to avoid creating dependencies that slow down updates to either', isCorrect: false, explanation: 'Separate frameworks that are only aligned annually will drift. Real-time alignment ensures incident response priorities match business priorities.' },
        ],
        whyItMatters: 'Misaligned priorities between security and business continuity cause confusion during incidents when clarity matters most.',
        interviewerTip: 'Testing whether you understand the intersection of security operations and business resilience at the strategic level.',
      },
    ],
    hr: [
      {
        id: 'm2-hr-01', category: 'behavioral', difficulty: 5, timeLimit: 60, domain: 'general',
        question: 'You realize the asset inventory you\'ve been relying on has significant gaps that have been present for over a year. How do you handle discovering this systemic issue?',
        options: [
          { id: 'a', label: 'Treat it as a process improvement opportunity — document the gaps with risk context, propose a systematic remediation plan, and present it constructively to demonstrate analytical thinking', isCorrect: true, explanation: 'Correct! Framing systemic issues as improvement opportunities shows maturity. The focus is on fixing forward, not assigning blame.' },
          { id: 'b', label: 'Report it through the formal risk register process since a year-long asset visibility gap constitutes a material security risk that requires governance oversight', isCorrect: false, explanation: 'Risk register reporting is appropriate eventually, but jumping straight to formal governance before understanding the scope feels premature and bureaucratic.' },
          { id: 'c', label: 'Quietly fix the gaps yourself over the next few weeks without raising alarm, since highlighting a year-long oversight could make your team look bad', isCorrect: false, explanation: 'Quietly fixing hides the systemic issue. Organizations need to know about persistent blind spots to prevent recurrence.' },
          { id: 'd', label: 'Discuss it informally with your team lead to understand if this was a known, accepted risk before escalating it further up the management chain', isCorrect: false, explanation: 'Checking context is reasonable, but the framing suggests you might drop it if it\'s "accepted." A genuine improvement mindset pushes for resolution regardless.' },
        ],
        whyItMatters: 'How you handle discovering systemic issues reveals whether you\'re a passive operator or an active improver.',
        interviewerTip: 'Testing growth mindset and professional initiative — finding problems is easy; improving systems is valuable.',
      },
      {
        id: 'm2-hr-02', category: 'cultural', difficulty: 5, timeLimit: 60, domain: 'general',
        question: 'How do you stay current with new technologies and asset types that appear in enterprise environments?',
        options: [
          { id: 'a', label: 'Combine structured learning (vendor docs, certifications) with hands-on lab practice and active participation in SOC community forums — applying knowledge to real scenarios is more important than passive reading', isCorrect: true, explanation: 'Correct! Demonstrates a balanced, practical approach to continuous learning. Hands-on application shows genuine skill development, not just knowledge accumulation.' },
          { id: 'b', label: 'Focus on vendor certifications (CompTIA, Microsoft, Cisco) since they provide structured curricula that ensure comprehensive coverage of new technologies', isCorrect: false, explanation: 'Certifications are valuable but insufficient alone. They\'re often behind current threats. Real learning requires hands-on practice and community engagement.' },
          { id: 'c', label: 'Follow cybersecurity influencers on social media and subscribe to threat intelligence newsletters to stay aware of emerging technologies and associated risks', isCorrect: false, explanation: 'Social media awareness is surface-level. It keeps you informed but doesn\'t develop the deep technical skills needed for SOC work.' },
          { id: 'd', label: 'Rely on organizational training programs since the employer is responsible for ensuring analysts have the skills needed to handle the technologies in their environment', isCorrect: false, explanation: 'Depending solely on employer training shows lack of self-motivation. Top analysts drive their own learning beyond what\'s provided.' },
        ],
        whyItMatters: 'Technology evolves faster than training programs. Self-directed learning separates good analysts from great ones.',
        interviewerTip: 'Testing learning agility and self-motivation — critical traits for SOC analysts in rapidly evolving environments.',
      },
      {
        id: 'm2-hr-03', category: 'behavioral', difficulty: 5, timeLimit: 60, domain: 'general',
        question: 'Describe how you would handle a situation where you encounter a technology during triage that you\'ve never seen before.',
        options: [
          { id: 'a', label: 'Apply first principles — identify the system\'s function, network connections, and data flows using available tools, while simultaneously researching the technology. If triage SLA is at risk, escalate with documented findings', isCorrect: true, explanation: 'Correct! First principles thinking + parallel research + SLA awareness. This shows you can handle unknowns methodically without panicking or stalling.' },
          { id: 'b', label: 'Immediately escalate to L2 since investigating unfamiliar technology is beyond L1 scope and attempting to triage without knowledge could lead to incorrect classifications', isCorrect: false, explanation: 'Immediate escalation for every unknown wastes L2 resources. L1 should gather basic context before escalating — even partial information helps L2.' },
          { id: 'c', label: 'Close the alert as "needs investigation" and move to the next one in the queue, since spending too much time on unfamiliar technology impacts your overall triage throughput', isCorrect: false, explanation: 'Deferring investigation without any analysis is irresponsible. The alert could be critical. You need to at least determine severity before moving on.' },
          { id: 'd', label: 'Search the internal knowledge base and ask colleagues on the SOC chat channel for guidance on the unfamiliar technology before taking any triage action', isCorrect: false, explanation: 'Asking colleagues is fine but waiting for answers before taking any action creates delays. Start investigating with available tools while waiting for input.' },
        ],
        whyItMatters: 'SOC analysts encounter unknown technologies regularly. Your approach to unknowns reveals your analytical methodology.',
        interviewerTip: 'Testing problem-solving under uncertainty — the core SOC analyst skill.',
      },
    ],
  },

  // Modules 3-19 follow the same pattern — generating remaining modules with module-specific content

  // ════════════════════════════════════════════════════════════════
  // MODULE 3: Network Monitoring Foundations
  // ════════════════════════════════════════════════════════════════
  3: {
    initial_panel: [
      {
        id: 'm3-ip-01', category: 'technical', difficulty: 5, timeLimit: 60, domain: 'general',
        question: 'A SIEM alert shows repeated DNS queries to a domain with 64-character random subdomains (e.g., a8f3d2...b7c.malware.com). What does this pattern indicate?',
        options: [
          { id: 'a', label: 'DNS tunneling — the random subdomains are encoded data being exfiltrated through DNS queries, using the DNS protocol as a covert communication channel to bypass firewall restrictions', isCorrect: true, explanation: 'Correct! Long random subdomains are the hallmark of DNS tunneling. Data is encoded in the subdomain field and decoded by the attacker\'s authoritative DNS server.' },
          { id: 'b', label: 'Domain Generation Algorithm (DGA) — malware is algorithmically generating domain names to locate its command-and-control server, rotating domains to evade blocklists', isCorrect: false, explanation: 'DGA generates different TOP-LEVEL domains (not subdomains of one domain). Here the parent domain is fixed (malware.com) with varying subdomains — that\'s tunneling.' },
          { id: 'c', label: 'DNS cache poisoning attempt — an attacker is flooding the DNS resolver with queries to overflow the cache and inject malicious records for the target domain', isCorrect: false, explanation: 'Cache poisoning uses spoofed DNS responses, not queries with long subdomains. This pattern is exfiltration, not cache manipulation.' },
          { id: 'd', label: 'CDN (Content Delivery Network) load balancing — some CDN providers use hashed subdomains for routing optimization and content distribution across edge servers', isCorrect: false, explanation: 'CDN subdomains are structured (e.g., edge01.cdn.example.com), not 64-character random strings. The randomness and length are definitive tunneling indicators.' },
        ],
        whyItMatters: 'DNS tunneling bypasses traditional security controls because DNS traffic is rarely blocked. Recognizing this pattern is a critical L1 detection skill.',
        interviewerTip: 'Testing protocol-level understanding — can you distinguish DNS tunneling from DGA from legitimate DNS patterns?',
      },
      {
        id: 'm3-ip-02', category: 'technical', difficulty: 6, timeLimit: 60, domain: 'general',
        question: 'You observe a workstation making HTTP connections to an external IP on port 443. The connection shows regular intervals of exactly 60 seconds with small, consistent payload sizes. What concerns you?',
        options: [
          { id: 'a', label: 'C2 beaconing — the perfectly regular intervals and consistent payload sizes indicate automated malware communication with a command-and-control server, not human browsing behavior', isCorrect: true, explanation: 'Correct! Human traffic is irregular and variable. Machine-generated beaconing has consistent timing (jitter-free) and payload sizes — classic C2 indicator.' },
          { id: 'b', label: 'Heartbeat monitoring — many enterprise applications send periodic health checks to cloud services, and 60-second intervals with small payloads is consistent with application telemetry', isCorrect: false, explanation: 'Application heartbeats do exist but they typically go to KNOWN service endpoints, not bare IP addresses. The combination of external IP + perfect intervals warrants investigation.' },
          { id: 'c', label: 'HTTPS keep-alive connections — port 443 traffic with regular intervals is normal TCP keep-alive behavior to maintain persistent HTTPS sessions with web servers', isCorrect: false, explanation: 'TCP keep-alives are protocol-level (no application payload) and their intervals are typically 30 or 75 seconds by default, not precisely 60. The payload size consistency is the key C2 indicator.' },
          { id: 'd', label: 'Automated backup or sync service — cloud backup agents frequently synchronize data at fixed intervals, and the consistent payload suggests incremental change detection', isCorrect: false, explanation: 'Backup sync payloads vary significantly based on data changes. Consistent small payloads suggest command polling, not data synchronization.' },
        ],
        whyItMatters: 'C2 beaconing detection is one of the most valuable SOC skills. The difference between beaconing and legitimate traffic is in the behavioral patterns.',
        interviewerTip: 'Testing behavioral analysis capability — can you spot machine-generated traffic patterns that mimic legitimate communication?',
      },
      {
        id: 'm3-ip-03', category: 'scenario', difficulty: 5, timeLimit: 60, domain: 'banking',
        question: 'In a banking SOC, you see a large data transfer (500MB) from the SWIFT payment server to an external IP at 2:00 AM. Normal SWIFT transactions are under 1MB. What is your assessment?',
        options: [
          { id: 'a', label: 'Potential data exfiltration — SWIFT servers should never transfer large volumes to external IPs. The timing (2 AM) and size deviation (500x normal) require immediate P1 escalation with network isolation consideration', isCorrect: true, explanation: 'Correct! SWIFT servers have highly predictable behavior. A 500x deviation to an external IP at off-hours is a critical indicator. In banking, SWIFT anomalies are always P1.' },
          { id: 'b', label: 'Scheduled SWIFT software update — SWIFT Alliance Lite2 and Alliance Access receive regular updates from SWIFT\'s secure update servers, which can be several hundred MB', isCorrect: false, explanation: 'SWIFT updates are legitimate but go to/from known SWIFT infrastructure IPs, not arbitrary external IPs. The destination matters as much as the size.' },
          { id: 'c', label: 'Database backup to offsite disaster recovery — banking regulations require SWIFT transaction data to be replicated to DR sites, and 2 AM is a common backup window', isCorrect: false, explanation: 'DR replication goes to KNOWN DR infrastructure, not arbitrary external IPs. Also, DR replication is typically continuous, not burst transfers.' },
          { id: 'd', label: 'End-of-month reporting — banks process large SWIFT reconciliation reports at month-end that may involve data transfers to correspondent banking partners', isCorrect: false, explanation: 'Reconciliation reports go through defined channels, not direct 500MB transfers. Also, reconciliation wouldn\'t explain the 500x size deviation from normal.' },
        ],
        whyItMatters: 'SWIFT-related anomalies have caused $81M+ in losses (Bangladesh Bank heist). Banking SOC analysts must treat SWIFT deviations as critical.',
        interviewerTip: 'Testing domain-specific risk assessment — do you understand why SWIFT anomalies are existentially important in banking?',
      },
    ],
    team_leader: [
      {
        id: 'm3-tl-01', category: 'analytical', difficulty: 6, timeLimit: 75, domain: 'general',
        question: 'Your firewall logs show 10,000 connection attempts from a single external IP to port 445 across 200 internal hosts in 5 minutes. How do you classify this and what\'s your response?',
        options: [
          { id: 'a', label: 'Network reconnaissance/scanning — block the source IP at the perimeter immediately, check if any connections succeeded (especially to port 445/SMB), and hunt for lateral movement from any compromised hosts', isCorrect: true, explanation: 'Correct! Sequential port 445 scanning across hosts = automated reconnaissance. Immediate blocking + success validation + lateral movement hunt is the proper response chain.' },
          { id: 'b', label: 'DDoS attack targeting SMB services — the volume of connections suggests a denial-of-service attempt, so engage the DDoS mitigation provider and rate-limit traffic from the source', isCorrect: false, explanation: '10,000 connections across 200 hosts in 5 minutes isn\'t DDoS volume. DDoS targets one service with millions of requests. This is scanning, not flooding.' },
          { id: 'c', label: 'Worm propagation — the pattern matches WannaCry-style worm behavior spreading via EternalBlue/SMB, so immediately isolate all affected network segments', isCorrect: false, explanation: 'Worms spread FROM compromised internal hosts, not from an external IP scanning inward. This is external reconnaissance, not active worm propagation.' },
          { id: 'd', label: 'Vulnerability scanner from a third-party penetration test — check with the security team whether an authorized assessment is in progress before taking blocking action', isCorrect: false, explanation: 'While checking for authorized tests is good practice, 10,000 connections to port 445 from an external IP is aggressive. Block first, verify authorization second.' },
        ],
        whyItMatters: 'Rapid classification of network attacks determines response speed. Confusing scanning with DDoS or worm leads to wrong containment.',
        interviewerTip: 'Testing attack pattern recognition and prioritized response — the core network SOC skill.',
      },
      {
        id: 'm3-tl-02', category: 'scenario', difficulty: 6, timeLimit: 75, domain: 'general',
        question: 'You notice that a workstation is sending DNS queries to an external DNS resolver (8.8.8.8) instead of the corporate DNS server. Why is this a SOC concern?',
        options: [
          { id: 'a', label: 'Bypassing DNS security controls — corporate DNS servers typically have security filtering, logging, and threat intelligence integration. External DNS usage evades all these protections and hides the endpoint\'s browsing activity', isCorrect: true, explanation: 'Correct! Corporate DNS is a security control layer. Bypassing it means no visibility into the endpoint\'s DNS queries and no DNS-based threat detection.' },
          { id: 'b', label: 'Performance issue — using external DNS adds latency to name resolution, which could indicate the endpoint has network configuration problems that need IT support attention', isCorrect: false, explanation: 'Performance isn\'t a SOC concern. The security implications of bypassing DNS controls are what matter — loss of visibility and control.' },
          { id: 'c', label: 'Policy violation — corporate policy requires use of internal DNS, and this deviation should be reported to IT compliance for corrective action during the next review cycle', isCorrect: false, explanation: 'Policy violation framing is too passive. Bypassing DNS security controls is an active security concern that needs investigation, not just a compliance note.' },
          { id: 'd', label: 'DNS server issue — the endpoint may have switched to external DNS because the corporate DNS server is experiencing problems, indicating an infrastructure issue', isCorrect: false, explanation: 'If corporate DNS was down, MANY endpoints would switch. A single endpoint using external DNS is more likely deliberate configuration — which is the security concern.' },
        ],
        whyItMatters: 'DNS is a critical visibility layer in SOC operations. Endpoints bypassing it create blind spots in threat detection.',
        interviewerTip: 'Testing whether you understand DNS as a SECURITY CONTROL, not just a name resolution service.',
      },
      {
        id: 'm3-tl-03', category: 'behavioral', difficulty: 5, timeLimit: 60, domain: 'general',
        question: 'A network engineer tells you the high volume of IDS alerts is caused by a misconfigured switch and there\'s no security issue. How do you respond?',
        options: [
          { id: 'a', label: 'Thank them for the context, but still investigate a sample of alerts independently to verify the misconfiguration theory before closing them — trust but verify is essential in SOC operations', isCorrect: true, explanation: 'Correct! Collaboration with network teams is valuable but SOC must independently validate. Attackers can cause "misconfiguration-like" alert patterns.' },
          { id: 'b', label: 'Accept their assessment since network engineers understand their infrastructure better than SOC analysts, and close all related alerts as false positives with their explanation as documentation', isCorrect: false, explanation: 'Blindly accepting another team\'s assessment without validation is a SOC failure. Network engineers may be wrong, or attackers may be masquerading as misconfigurations.' },
          { id: 'c', label: 'Escalate to L2 since conflicting assessments between SOC and network teams need senior analyst resolution to determine the true nature of the alerts', isCorrect: false, explanation: 'This isn\'t a conflict requiring escalation — it\'s standard cross-team validation. L1 should be able to verify a misconfiguration hypothesis independently.' },
          { id: 'd', label: 'Ask the network engineer to fix the misconfiguration first, and if the alerts stop, that confirms their theory — use the fix as validation rather than investigating independently', isCorrect: false, explanation: 'Waiting for a fix delays security investigation. If it IS an attack, the delay gives the attacker more time. Investigate and fix in parallel.' },
        ],
        whyItMatters: 'Cross-team collaboration is essential but SOC must maintain independent verification capability. Trust but verify.',
        interviewerTip: 'Testing professional independence — can you maintain SOC rigor while being collaborative?',
      },
    ],
    manager: [
      {
        id: 'm3-mgr-01', category: 'strategic', difficulty: 7, timeLimit: 90, domain: 'general',
        question: 'Your organization is moving 60% of workloads to the cloud. How does this transform the SOC\'s network monitoring approach?',
        options: [
          { id: 'a', label: 'Shift from perimeter-based monitoring to cloud-native telemetry — VPC flow logs, cloud WAF, API gateway logs, and CASB replace traditional firewall/IDS monitoring for cloud workloads', isCorrect: true, explanation: 'Correct! Cloud eliminates traditional network perimeter. SOC must adopt cloud-native data sources while maintaining on-prem monitoring for hybrid visibility.' },
          { id: 'b', label: 'Deploy virtual firewalls and IDS sensors in every cloud VPC to replicate the on-premises monitoring architecture in the cloud environment', isCorrect: false, explanation: 'Lift-and-shift of on-prem security to cloud is inefficient and expensive. Cloud-native monitoring tools are purpose-built for cloud environments.' },
          { id: 'c', label: 'Reduce network monitoring investment since cloud providers (AWS, Azure) include built-in security that handles threat detection, making SOC network monitoring redundant for cloud workloads', isCorrect: false, explanation: 'Cloud provider security is a shared responsibility model. They secure the infrastructure; you secure the workloads. SOC monitoring remains essential.' },
          { id: 'd', label: 'Centralize all network traffic through an on-premises inspection point using cloud VPN tunnels so existing SIEM and IDS can continue monitoring without architectural changes', isCorrect: false, explanation: 'Hair-pinning all cloud traffic through on-prem adds latency, cost, and creates a bottleneck. Cloud-native monitoring is more effective and scalable.' },
        ],
        whyItMatters: 'Cloud migration fundamentally changes SOC monitoring architecture. Teams that don\'t adapt lose visibility.',
        interviewerTip: 'Testing whether you understand how cloud transforms network security operations, not just replaces infrastructure.',
      },
      {
        id: 'm3-mgr-02', category: 'leadership', difficulty: 7, timeLimit: 90, domain: 'general',
        question: 'Your SOC\'s IDS generates 5,000 alerts daily with a 92% false positive rate. How do you approach tuning?',
        options: [
          { id: 'a', label: 'Analyze the top 20% of rules generating 80% of false positives, tune those first based on environment context (known services, expected traffic patterns), and measure FP rate reduction weekly', isCorrect: true, explanation: 'Correct! Pareto principle applied to tuning. Focus on the noisiest rules first for maximum impact, with measurable outcomes to track progress.' },
          { id: 'b', label: 'Replace the current IDS with a next-gen IDS/IPS that uses machine learning-based detection to automatically reduce false positives without manual tuning', isCorrect: false, explanation: 'Technology replacement doesn\'t solve tuning problems. ML-based tools still require environmental baseline and produce FPs that need investigation.' },
          { id: 'c', label: 'Hire an additional L1 analyst to handle the alert volume rather than tuning, since aggressive tuning risks creating detection gaps by disabling rules that might catch real threats', isCorrect: false, explanation: 'Adding headcount to handle noise is expensive and unsustainable. Proper tuning maintains detection while reducing noise — it doesn\'t mean disabling rules.' },
          { id: 'd', label: 'Set all IDS rules to "alert only" mode and use SIEM correlation to determine which IDS alerts are truly relevant, filtering noise at the SIEM layer', isCorrect: false, explanation: 'SIEM correlation can help but processing 5,000 daily IDS alerts at the SIEM level wastes ingestion capacity and licensing costs. Tune at source.' },
        ],
        whyItMatters: 'Alert fatigue from untuned detection is the #1 cause of missed breaches. Systematic tuning is an operational survival skill.',
        interviewerTip: 'Testing operational pragmatism — can you improve detection quality without just throwing resources at the problem?',
      },
      {
        id: 'm3-mgr-03', category: 'strategic', difficulty: 7, timeLimit: 90, domain: 'healthcare',
        question: 'A hospital network has medical devices, guest WiFi, corporate systems, and clinical systems all on the same flat network. What is the SOC\'s recommended network architecture change?',
        options: [
          { id: 'a', label: 'Implement network segmentation with dedicated VLANs for each zone (medical devices, clinical, corporate, guest), with firewall rules enforcing least-privilege communication between zones and monitoring at segment boundaries', isCorrect: true, explanation: 'Correct! Segmentation is the foundational network security control for healthcare. It limits lateral movement, protects medical devices, and enables zone-specific monitoring.' },
          { id: 'b', label: 'Deploy NAC (Network Access Control) to authenticate every device before granting network access, ensuring only authorized devices can connect to any network segment', isCorrect: false, explanation: 'NAC is valuable but doesn\'t solve the flat network problem. Even authenticated devices on a flat network can reach everything. Segmentation must come first.' },
          { id: 'c', label: 'Prioritize deploying EDR on all endpoints to compensate for the flat network, since endpoint-level detection can identify lateral movement regardless of network architecture', isCorrect: false, explanation: 'EDR can\'t run on most medical devices (embedded OS). Also, EDR is detection, not prevention. Segmentation prevents lateral movement; EDR detects it.' },
          { id: 'd', label: 'Upgrade to a Software-Defined Networking (SDN) architecture that provides micro-segmentation at the application layer, eliminating the need for traditional VLAN-based segmentation', isCorrect: false, explanation: 'SDN/micro-segmentation is ideal long-term but is complex to implement in healthcare environments with legacy devices. VLAN segmentation is the practical first step.' },
        ],
        whyItMatters: 'Flat networks in healthcare are existentially dangerous. A compromised guest device can reach life-critical medical equipment.',
        interviewerTip: 'Testing whether you understand that network architecture is a security control, especially in regulated environments.',
      },
    ],
    ciso: [
      {
        id: 'm3-ciso-01', category: 'strategic', difficulty: 8, timeLimit: 90, domain: 'general',
        question: 'The CISO is evaluating Network Detection and Response (NDR) vs enhanced SIEM for improving network visibility. What is the key differentiator?',
        options: [
          { id: 'a', label: 'NDR analyzes raw network traffic and metadata in real-time using behavioral ML models, detecting threats without relying on log ingestion — it sees what SIEM cannot because it operates at the packet/flow level', isCorrect: true, explanation: 'Correct! NDR provides network-level visibility independent of log sources. SIEM depends on what systems send it. NDR sees everything on the wire.' },
          { id: 'b', label: 'SIEM is always superior because it correlates data from all sources (network, endpoint, cloud, identity) while NDR is limited to network traffic and misses endpoint-level attacks', isCorrect: false, explanation: 'SIEM\'s correlation is powerful but SIEM only sees what\'s logged. NDR provides a fundamentally different data source — raw network traffic — that fills SIEM\'s blind spots.' },
          { id: 'c', label: 'NDR is essentially an evolution of IDS/IPS with machine learning, making traditional IDS obsolete. The CISO should replace IDS with NDR as a cost optimization', isCorrect: false, explanation: 'NDR has different capabilities than IDS (behavioral analysis vs. signature matching). They\'re complementary, not replacement technologies.' },
          { id: 'd', label: 'The decision depends entirely on the organization\'s network encryption level — if most internal traffic is encrypted (TLS 1.3), NDR is ineffective and SIEM is the better investment', isCorrect: false, explanation: 'Modern NDR solutions analyze encrypted traffic metadata (JA3/JA3S fingerprints, certificate analysis, flow patterns) without decryption. Encryption doesn\'t make NDR useless.' },
        ],
        whyItMatters: 'Understanding detection tool capabilities at the architectural level enables better security investment decisions.',
        interviewerTip: 'Testing technical depth at the strategic level — can you articulate tool capabilities beyond marketing buzzwords?',
      },
      {
        id: 'm3-ciso-02', category: 'strategic', difficulty: 8, timeLimit: 90, domain: 'general',
        question: 'Encrypted traffic now represents 95% of all network communications. How should the SOC adapt its network monitoring strategy?',
        options: [
          { id: 'a', label: 'Leverage metadata analysis — TLS certificate information, JA3/JA3S fingerprints, traffic timing patterns, connection volumes, and destination reputation can reveal threats without decrypting content', isCorrect: true, explanation: 'Correct! Modern network security increasingly relies on metadata and behavioral analysis. You don\'t need to see content to detect C2, exfiltration, or lateral movement patterns.' },
          { id: 'b', label: 'Deploy SSL/TLS inspection at the network perimeter to decrypt, inspect, and re-encrypt all traffic, providing full content visibility for the SIEM and IDS', isCorrect: false, explanation: 'TLS inspection is useful but has significant limitations: performance overhead, privacy concerns, certificate management complexity, and many services use certificate pinning.' },
          { id: 'c', label: 'Accept that network-level detection is becoming obsolete and shift investment entirely to endpoint detection (EDR) where data is visible before encryption', isCorrect: false, explanation: 'Network detection remains essential — it catches lateral movement, C2 traffic, and exfiltration that EDR may miss. The approach changes, not the need.' },
          { id: 'd', label: 'Require all internal applications to use the organization\'s Certificate Authority for TLS, enabling man-in-the-middle decryption for security monitoring of all internal traffic', isCorrect: false, explanation: 'Mandating internal CA for all traffic is impractical (breaks SaaS, external services) and doesn\'t address the fundamental monitoring challenge.' },
        ],
        whyItMatters: 'Encrypted traffic is the new normal. SOC teams that can\'t monitor encrypted communications lose visibility.',
        interviewerTip: 'Testing whether you understand modern network security analysis techniques beyond traditional packet inspection.',
      },
      {
        id: 'm3-ciso-03', category: 'leadership', difficulty: 8, timeLimit: 90, domain: 'general',
        question: 'The organization plans to implement SASE (Secure Access Service Edge). What is the primary impact on SOC network monitoring?',
        options: [
          { id: 'a', label: 'SASE centralizes network security in the cloud, meaning SOC monitoring shifts from on-prem firewall/IDS logs to cloud-delivered security event streams — requiring new data sources, detection rules, and analyst skills', isCorrect: true, explanation: 'Correct! SASE fundamentally changes where network security data originates. SOC must adapt tooling, training, and detection logic for cloud-delivered security.' },
          { id: 'b', label: 'SASE simplifies SOC operations by consolidating multiple security tools into a single platform, reducing the number of data sources the SOC needs to monitor', isCorrect: false, explanation: 'While SASE consolidates tools, it doesn\'t simplify SOC work — it changes it. New data formats, APIs, and detection patterns require adaptation, not just reduction.' },
          { id: 'c', label: 'SASE eliminates the need for on-premises network monitoring since all traffic flows through the SASE cloud platform, making local network security infrastructure redundant', isCorrect: false, explanation: 'SASE handles remote and cloud traffic but on-prem networks (data centers, OT) still need local monitoring. SASE is additive, not replacement.' },
          { id: 'd', label: 'SASE provides built-in SOC capabilities with automated threat detection and response, reducing the need for dedicated SOC analysts to monitor network security events', isCorrect: false, explanation: 'SASE provides security controls but doesn\'t replace SOC investigation and response. Automated detection still needs human analysis and decision-making.' },
        ],
        whyItMatters: 'SASE adoption is accelerating. SOC teams that don\'t prepare for the architectural shift will lose network visibility.',
        interviewerTip: 'Testing awareness of emerging network architecture trends and their operational implications for SOC.',
      },
    ],
    hr: [
      {
        id: 'm3-hr-01', category: 'behavioral', difficulty: 5, timeLimit: 60, domain: 'general',
        question: 'During network analysis, you discover that a senior executive\'s laptop is communicating with a known malicious IP. How do you handle the sensitivity of this finding?',
        options: [
          { id: 'a', label: 'Follow standard triage procedure regardless of who owns the device — document findings objectively, escalate through the defined chain, and maintain confidentiality until the investigation concludes', isCorrect: true, explanation: 'Correct! Security applies equally regardless of rank. Professional handling means following process, maintaining confidentiality, and letting the investigation determine the facts.' },
          { id: 'b', label: 'Directly contact the executive to ask if they\'re aware of the connection, since it could be a legitimate business tool that\'s been misclassified as malicious', isCorrect: false, explanation: 'Contacting the subject of an investigation before escalating through proper channels compromises the investigation. They could be the threat or could alert others.' },
          { id: 'c', label: 'Escalate directly to the CISO bypassing normal channels since executive device investigations are sensitive and should only be handled by the most senior security leadership', isCorrect: false, explanation: 'While executive investigations may need senior attention, bypassing the chain of command is not L1\'s decision. Follow process — the process handles escalation.' },
          { id: 'd', label: 'Double-check the threat intelligence on the IP before escalating, since falsely accusing a senior executive of compromise would be career-damaging and embarrassing for the SOC', isCorrect: false, explanation: 'While verification is good practice, the motivation here (fear of embarrassment) is wrong. You verify because it\'s good process, not because of the person\'s rank.' },
        ],
        whyItMatters: 'Professional integrity in SOC means applying the same rigor regardless of who\'s involved. This is tested in every SOC environment.',
        interviewerTip: 'Testing integrity and professionalism — do you treat all alerts equally regardless of political sensitivity?',
      },
      {
        id: 'm3-hr-02', category: 'cultural', difficulty: 5, timeLimit: 60, domain: 'general',
        question: 'Your SOC team has varying levels of network analysis skills. Some analysts struggle with packet captures while others are experts. How do you contribute to team capability?',
        options: [
          { id: 'a', label: 'Offer to create shared reference materials and run informal knowledge-sharing sessions during low-alert periods, sharing techniques I\'ve learned while also learning from others\' strengths', isCorrect: true, explanation: 'Correct! Demonstrates team orientation, knowledge sharing, and humility (learning from others too). SOC teams succeed through collective capability.' },
          { id: 'b', label: 'Focus on developing my own skills to become the team\'s network analysis expert, since specialization benefits the team more than generalized knowledge sharing', isCorrect: false, explanation: 'Individual specialization helps but creates single points of failure. A team where only one person can analyze pcaps is fragile.' },
          { id: 'c', label: 'Suggest that management send struggling analysts to formal network training courses since skill development is the organization\'s responsibility, not individual analysts\' burden', isCorrect: false, explanation: 'Formal training is valuable but relying only on organizational programs shows lack of team initiative. Peer learning complements formal training.' },
          { id: 'd', label: 'During triage, take on the network analysis tasks myself when they arise, protecting less skilled colleagues from assignments they might handle incorrectly', isCorrect: false, explanation: 'Shielding colleagues from challenges prevents their growth. Better to help them develop than to create dependency on your skills.' },
        ],
        whyItMatters: 'SOC is a team sport. Individual brilliance matters less than collective capability in 24/7 operations.',
        interviewerTip: 'Testing team orientation — do you elevate the team or just yourself?',
      },
      {
        id: 'm3-hr-03', category: 'behavioral', difficulty: 5, timeLimit: 60, domain: 'general',
        question: 'How do you handle the monotony of reviewing thousands of firewall logs that are mostly normal traffic?',
        options: [
          { id: 'a', label: 'Develop systematic review patterns and automated filters to focus attention on anomalies, while maintaining discipline that every "boring" shift could be the one where a real attack hides in the noise', isCorrect: true, explanation: 'Correct! Acknowledges the reality of monotony while showing the discipline to maintain vigilance. SOC work requires sustained attention despite routine.' },
          { id: 'b', label: 'Create automated scripts to handle routine log review so I can focus my attention on more interesting and challenging security tasks during my shift', isCorrect: false, explanation: 'Automation is good but the framing (avoiding boring work) is concerning. Automated tools still need human oversight and contextual judgment.' },
          { id: 'c', label: 'Stay motivated by remembering that my work protects the organization — the mission-driven aspect of SOC work keeps me engaged even during routine monitoring tasks', isCorrect: false, explanation: 'Mission-driven motivation is genuine but doesn\'t address the practical challenge. You need BOTH motivation AND systematic approaches to maintain quality during monotony.' },
          { id: 'd', label: 'Rotate between different monitoring tasks (firewall, SIEM, EDR) throughout the shift to maintain freshness and avoid the attention degradation that comes from staring at one data source', isCorrect: false, explanation: 'Task rotation can help but isn\'t always under L1\'s control. The answer should focus on maintaining quality within assigned tasks, not avoiding them.' },
        ],
        whyItMatters: 'SOC work is 95% routine monitoring and 5% critical response. How you handle the 95% determines if you catch the 5%.',
        interviewerTip: 'Testing realistic self-awareness — does the candidate understand what SOC work actually feels like day-to-day?',
      },
    ],
  },
  ...modules4to19InterviewBank,
};

// ─── Generate module interview stages from the bank ───

export const getModuleInterviewStages = (moduleId: number): InterviewStage[] => {
  const moduleQuestions = moduleInterviewBank[moduleId];
  
  // If module doesn't have specific questions, generate from the general bank
  if (!moduleQuestions) {
    return getDefaultModuleStages(moduleId);
  }

  const stageIds: InterviewStageId[] = ['initial_panel', 'team_leader', 'manager', 'ciso', 'hr'];
  
  return stageIds.map(stageId => {
    const meta = STAGE_META[stageId];
    const questions = moduleQuestions[stageId] || [];
    
    return {
      id: stageId,
      name: meta.name,
      description: `Module-specific ${meta.name.toLowerCase()} focusing on the topics and skills from this module.`,
      duration: meta.duration,
      icon: meta.icon,
      color: meta.color,
      interviewers: STAGE_INTERVIEWERS[stageId],
      focusAreas: getModuleFocusAreas(moduleId, stageId),
      passingScore: meta.passingScore,
      questions,
      stageAdvice: getStageAdvice(stageId),
    };
  });
};

// ─── Default stages for modules without specific banks ───
function getDefaultModuleStages(moduleId: number): InterviewStage[] {
  // For any module without a dedicated bank, pull from the general stageInterviewBank
  // and tag them with module context
  const { interviewStages } = require('./stageInterviewBank');
  return (interviewStages as InterviewStage[]).map(stage => ({
    ...stage,
    description: `Module ${moduleId} aligned: ${stage.description}`,
  }));
}

function getModuleFocusAreas(moduleId: number, stageId: InterviewStageId): string[] {
  const moduleTopics: Record<number, string[]> = {
    1: ['Enterprise Context', 'SOC Mission', 'Business Impact', 'SOC Hierarchy', 'Asset Criticality'],
    2: ['Asset Identification', 'CMDB', 'OS Baselines', 'Process Validation', 'Endpoint Types'],
    3: ['Network Monitoring', 'DNS Analysis', 'Traffic Patterns', 'Protocol Detection', 'C2 Beaconing'],
    4: ['Threat Baseline', 'CIA Triad', 'Attack Surface', 'Security Controls', 'Zero Trust'],
    5: ['Adversary Modeling', 'Malware Behavior', 'Phishing Analysis', 'Credential Attacks', 'MITRE ATT&CK'],
    6: ['Log Literacy', 'Evidence Recognition', 'Log Parsing', 'Event Classification', 'Chain of Custody'],
    7: ['Endpoint Logs', 'Windows Events', 'Linux Auth', 'Privilege Escalation', 'Process Execution'],
    8: ['Network Detection', 'Firewall Logs', 'DNS Threats', 'Lateral Movement', 'Data Exfiltration'],
    9: ['SIEM Operations', 'Correlation Rules', 'Alert Lifecycle', 'Queue Management', 'False Positive Tuning'],
    10: ['SOC Governance', 'Shift Handover', 'SLA Management', 'KPI Tracking', 'Operational Discipline'],
    11: ['Alert Triage', 'Classification', 'True/False Positive', 'Escalation Criteria', 'Queue Management'],
    12: ['EDR Investigation', 'Process Trees', 'Timeline Reconstruction', 'Containment', 'Persistence Detection'],
    13: ['Threat Intelligence', 'MITRE ATT&CK', 'IOC Correlation', 'Detection Gaps', 'Actor Profiling'],
    14: ['Incident Response', 'NIST IR Lifecycle', 'Containment Strategy', 'Evidence Preservation', 'Communication'],
    15: ['SOAR Operations', 'Playbook Execution', 'Automation Risk', 'Decision Gates', 'MTTR Impact'],
    16: ['GRC Compliance', 'CERT-In Reporting', 'DPDP Act', 'ISO 27001', 'Audit Evidence'],
    17: ['Multi-Incident', 'Concurrent Handling', 'SLA Pressure', 'Cross-Team Coordination', 'Campaign Tracking'],
    18: ['Shift Execution', 'Production Alerts', 'Handover Quality', 'Stakeholder Communication', 'Operational Discipline'],
    19: ['Readiness Assessment', 'Benchmarking', 'Triage Accuracy', 'Response Quality', 'Gap Analysis'],
  };

  const stageSuffix: Record<InterviewStageId, string[]> = {
    initial_panel: ['Technical Fundamentals', 'Tool Proficiency'],
    team_leader: ['Methodology', 'Team Operations'],
    manager: ['Strategy', 'Metrics'],
    ciso: ['Business Alignment', 'Risk Governance'],
    hr: ['Culture Fit', 'Professional Growth'],
  };

  return [...(moduleTopics[moduleId] || ['SOC Operations']), ...(stageSuffix[stageId] || [])];
}

function getStageAdvice(stageId: InterviewStageId): string {
  const advice: Record<InterviewStageId, string> = {
    initial_panel: 'Focus on demonstrating hands-on knowledge. Show you can operate tools, not just define them. Be ready for domain-specific scenarios.',
    team_leader: 'The team lead wants to see how you operate under real conditions. Show methodology, not just knowledge. Demonstrate you can be trusted on a live shift.',
    manager: 'Think strategically. The manager cares about metrics, SLAs, and how your work impacts the broader SOC. Quantify your answers when possible.',
    ciso: 'Frame everything in business terms. The CISO needs to justify security investments to the board. Show you understand security\'s role in business success.',
    hr: 'Be authentic. Show your genuine motivation for SOC work, your team orientation, and your ability to handle the unique pressures of 24/7 security operations.',
  };
  return advice[stageId];
}

// ─── Check if a module has dedicated questions ───
export const hasModuleQuestions = (moduleId: number): boolean => {
  return moduleId in moduleInterviewBank;
};

// ─── Get all available module IDs with interview banks ───
export const getAvailableModuleIds = (): number[] => {
  return Object.keys(moduleInterviewBank).map(Number).sort((a, b) => a - b);
};
