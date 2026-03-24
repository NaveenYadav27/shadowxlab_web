import { InterviewStageId, StageQuestion } from './stageInterviewBank';

type ModuleQuestionBank = Record<number, Record<InterviewStageId, StageQuestion[]>>;

type ModuleDescriptor = {
  id: number;
  title: string;
  focus: [string, string, string];
  domain: NonNullable<StageQuestion['domain']>;
};

const moduleDescriptors: ModuleDescriptor[] = [
  { id: 4, title: 'Control & Threat Baseline', focus: ['CIA triad mapping', 'control validation', 'Zero Trust coverage'], domain: 'enterprise' },
  { id: 5, title: 'Threat Awareness', focus: ['MITRE ATT&CK mapping', 'phishing telemetry', 'credential abuse'], domain: 'general' },
  { id: 6, title: 'Log Literacy', focus: ['event normalization', 'time drift correction', 'evidence integrity'], domain: 'general' },
  { id: 7, title: 'Endpoint Investigation', focus: ['process ancestry', 'LOLBins abuse', 'privilege context'], domain: 'enterprise' },
  { id: 8, title: 'Network Defense', focus: ['east-west traffic baselines', 'segmentation exceptions', 'exfiltration channels'], domain: 'enterprise' },
  { id: 9, title: 'SIEM Operations', focus: ['rule tuning quality', 'suppression guardrails', 'high-fidelity detections'], domain: 'enterprise' },
  { id: 10, title: 'SOC Governance', focus: ['SLA adherence', 'handover quality', 'audit evidence'], domain: 'enterprise' },
  { id: 11, title: 'Alert Triage', focus: ['signal vs noise', 'confidence scoring', 'escalation readiness'], domain: 'general' },
  { id: 12, title: 'EDR Investigation', focus: ['timeline reconstruction', 'containment sequencing', 'persistence hunting'], domain: 'enterprise' },
  { id: 13, title: 'Threat Intelligence', focus: ['IOC context scoring', 'campaign correlation', 'detection gap closure'], domain: 'general' },
  { id: 14, title: 'Incident Response', focus: ['containment strategy', 'evidence preservation', 'communications cadence'], domain: 'enterprise' },
  { id: 15, title: 'SOAR Operations', focus: ['playbook reliability', 'automation risk gates', 'human-in-loop checks'], domain: 'enterprise' },
  { id: 16, title: 'GRC & Compliance', focus: ['control evidence mapping', 'regulatory timelines', 'exception governance'], domain: 'enterprise' },
  { id: 17, title: 'Multi-Incident Handling', focus: ['parallel triage', 'resource arbitration', 'priority rebalancing'], domain: 'enterprise' },
  { id: 18, title: 'Shift Execution', focus: ['queue discipline', 'handover precision', 'stakeholder updates'], domain: 'enterprise' },
  { id: 19, title: 'Readiness Assessment', focus: ['quality scoring', 'repeat-error reduction', 'coaching loops'], domain: 'general' },
];

const stageAbbrev: Record<InterviewStageId, string> = {
  initial_panel: 'ip',
  team_leader: 'tl',
  manager: 'mgr',
  ciso: 'ciso',
  hr: 'hr',
};

const stageOrder: InterviewStageId[] = ['initial_panel', 'team_leader', 'manager', 'ciso', 'hr'];
const optionIds = ['a', 'b', 'c', 'd'];

function options(labels: [string, string, string, string], correctIndex: number, correctRationale: string, wrongRationales: [string, string, string, string]) {
  return labels.map((label, idx) => ({
    id: optionIds[idx],
    label,
    isCorrect: idx === correctIndex,
    explanation: idx === correctIndex ? `Correct! ${correctRationale}` : wrongRationales[idx],
  }));
}

function buildInitialPanelQuestions(module: ModuleDescriptor): StageQuestion[] {
  const [f1, f2, f3] = module.focus;
  return [
    {
      id: `m${module.id}-${stageAbbrev.initial_panel}-01`,
      category: 'technical',
      difficulty: 6,
      timeLimit: 75,
      domain: module.domain,
      question: `Module ${module.id} (${module.title}): an alert references ${f1}. What is the strongest FIRST triage step?`,
      options: options(
        [
          `Validate ${f1} using at least two telemetry sources, then scope impacted assets before assigning severity.`,
          'Immediately isolate all related systems before validating telemetry to avoid any delay.',
          'Mark it low-risk until a second analyst confirms there is business impact.',
          'Escalate directly to executive leadership because module themes are strategic by default.',
        ],
        0,
        'Early evidence validation plus scoped impact prevents both under-reaction and unnecessary disruption.',
        [
          'This is actually the correct response.',
          'Premature containment can create unnecessary downtime and destroys triage discipline.',
          'Delaying triage without validation logic can cause SLA misses.',
          'Executive escalation is not the first operational step for an L1/L2 analyst.',
        ],
      ),
      whyItMatters: 'Strong first-step triage is what keeps SOC decisions fast and defensible.',
      interviewerTip: 'Show sequencing discipline: validate, scope, classify, then escalate.',
    },
    {
      id: `m${module.id}-${stageAbbrev.initial_panel}-02`,
      category: 'analytical',
      difficulty: 6,
      timeLimit: 75,
      domain: module.domain,
      question: `Which evidence combination is most reliable to confirm risk around ${f2}?`,
      options: options(
        [
          'A single critical alert from one tool with no corroboration but high severity text.',
          `Correlated host + network + identity telemetry aligned by timestamp and tied to ${f2}.`,
          'A historical ticket that looks similar and was previously closed as benign.',
          'One analyst note and one user complaint without machine evidence.',
        ],
        1,
        'Cross-source correlation with aligned timing provides the most reliable confidence.',
        [
          'Single-source alerts can be noisy and need corroboration.',
          'This is the correct response.',
          'Historical similarity is useful context, not confirmation.',
          'Human reports without telemetry cannot confirm technical impact.',
        ],
      ),
      whyItMatters: 'SOC quality depends on evidence depth, not alert wording.',
      interviewerTip: 'They are testing evidence hierarchy, not just tool familiarity.',
    },
    {
      id: `m${module.id}-${stageAbbrev.initial_panel}-03`,
      category: 'scenario',
      difficulty: 7,
      timeLimit: 90,
      domain: module.domain,
      question: `A shift spike contains 300 alerts tied to ${f3}. Which query strategy should you run first?`,
      options: options(
        [
          'Query all raw logs without filters and manually inspect every event line by line.',
          'Filter by impacted critical assets first, then group alerts by common indicator and timeline.',
          'Ignore repeated indicators and only investigate one random sample alert.',
          'Close all low-confidence alerts first and investigate whatever remains.',
        ],
        1,
        'Risk-prioritized clustering lets you reduce noise while preserving high-impact signals.',
        [
          'Unfiltered review is too slow for production SOC operations.',
          'This is the correct response.',
          'Random sampling can miss concentrated high-risk behavior.',
          'Bulk closure before analysis can remove early-warning context.',
        ],
      ),
      whyItMatters: 'During spikes, structure beats brute force.',
      interviewerTip: 'Demonstrate triage strategy that scales under pressure.',
    },
  ];
}

function buildTeamLeaderQuestions(module: ModuleDescriptor): StageQuestion[] {
  const [f1, f2, f3] = module.focus;
  return [
    {
      id: `m${module.id}-${stageAbbrev.team_leader}-01`,
      category: 'analytical',
      difficulty: 7,
      timeLimit: 90,
      domain: module.domain,
      question: `Your queue has mixed priorities. How should you sequence work for alerts touching ${f1}?`,
      options: options(
        [
          'Process strictly by arrival time so handling remains fair for all alerts.',
          'Prioritize by asset criticality, exploitability, and SLA breach risk, then rebalance every 15 minutes.',
          'Only process critical severity labels from tooling and ignore all medium alerts until shift end.',
          'Push everything to L2 to avoid making prioritization mistakes at L1.',
        ],
        1,
        'Risk-based sequencing with periodic rebalance is the strongest team-lead triage model.',
        [
          'FIFO ignores risk and SLA realities.',
          'This is the correct response.',
          'Severity labels alone often miss contextual risk.',
          'Blanket escalation floods higher tiers and lowers SOC efficiency.',
        ],
      ),
      whyItMatters: 'Queue control defines whether your SOC is proactive or constantly late.',
      interviewerTip: 'Team leads look for triage logic, not just effort level.',
    },
    {
      id: `m${module.id}-${stageAbbrev.team_leader}-02`,
      category: 'scenario',
      difficulty: 7,
      timeLimit: 90,
      domain: module.domain,
      question: `An escalation for ${f2} is required. What package should you send to L2 first?`,
      options: options(
        [
          'A short message saying the alert looks suspicious with no timeline attached.',
          'Raw log export only; L2 can infer context independently.',
          'Timeline, affected assets/users, confidence statement, evidence links, and immediate containment status.',
          'A screenshot of the SIEM dashboard and a handover comment in chat.',
        ],
        2,
        'A complete escalation package reduces rework and accelerates containment.',
        [
          'Insufficient context causes ping-pong between tiers.',
          'Raw logs without synthesis slow response.',
          'This is the correct response.',
          'Screenshots are evidence supplements, not a full escalation payload.',
        ],
      ),
      whyItMatters: 'Escalation quality directly affects MTTR and analyst trust.',
      interviewerTip: 'Think like the receiver: what would help them act in minutes?',
    },
    {
      id: `m${module.id}-${stageAbbrev.team_leader}-03`,
      category: 'behavioral',
      difficulty: 6,
      timeLimit: 75,
      domain: module.domain,
      question: `A teammate disagrees with your classification of ${f3}. What is the best response?`,
      options: options(
        [
          'Override them immediately to keep throughput high and avoid discussion delays.',
          'Re-open the evidence together, compare criteria against runbook thresholds, and document the final rationale.',
          'Ask the manager to decide every disagreement so no one feels responsible.',
          'Keep both classifications in the ticket and let the next shift choose one.',
        ],
        1,
        'Evidence-based resolution with documented rationale improves both quality and team alignment.',
        [
          'Authority-only resolution harms learning and increases future errors.',
          'This is the correct response.',
          'Constant manager arbitration does not scale in live operations.',
          'Ambiguous tickets create handover risk and rework.',
        ],
      ),
      whyItMatters: 'Healthy disagreement handling is a core SOC teamwork skill.',
      interviewerTip: 'They want calm, evidence-led collaboration under pressure.',
    },
  ];
}

function buildManagerQuestions(module: ModuleDescriptor): StageQuestion[] {
  const [f1, f2, f3] = module.focus;
  return [
    {
      id: `m${module.id}-${stageAbbrev.manager}-01`,
      category: 'strategic',
      difficulty: 8,
      timeLimit: 90,
      domain: module.domain,
      question: `You must improve SOC outcomes for ${module.title}. Which KPI pairing is most useful?`,
      options: options(
        [
          'Total alerts handled and analyst hours worked.',
          `Detection precision for ${f1} + median containment initiation time for validated incidents.`,
          'Number of dashboards created and weekly report count.',
          'Ticket comment length and chat response speed.',
        ],
        1,
        'Precision + time-to-action best capture both quality and operational effectiveness.',
        [
          'Volume metrics alone do not prove risk reduction.',
          'This is the correct response.',
          'Reporting output is not the same as incident outcomes.',
          'Communication speed without decision quality is incomplete.',
        ],
      ),
      whyItMatters: 'Managers need metrics that connect SOC effort to measurable protection.',
      interviewerTip: 'Pick KPIs that guide decisions, not vanity reporting.',
    },
    {
      id: `m${module.id}-${stageAbbrev.manager}-02`,
      category: 'leadership',
      difficulty: 8,
      timeLimit: 90,
      domain: module.domain,
      question: `A process change is proposed for ${f2}. What approval gate is strongest before rollout?`,
      options: options(
        [
          'Approve immediately if two senior analysts say it feels right.',
          'Deploy directly to production for one shift and revert if incidents rise.',
          'Run a controlled pilot with baseline metrics, rollback criteria, and documented risk owner sign-off.',
          'Delay all process changes until the annual governance review cycle.',
        ],
        2,
        'Pilot + baseline + rollback + ownership is the safest operational change model.',
        [
          'Expert intuition is useful but insufficient without data and controls.',
          'Uncontrolled rollout risks avoidable service degradation.',
          'This is the correct response.',
          'Over-delaying improvements keeps known inefficiencies in place.',
        ],
      ),
      whyItMatters: 'Strong change governance prevents accidental detection regressions.',
      interviewerTip: 'They are testing operational leadership maturity.',
    },
    {
      id: `m${module.id}-${stageAbbrev.manager}-03`,
      category: 'analytical',
      difficulty: 7,
      timeLimit: 90,
      domain: module.domain,
      question: `False positives increased after updates around ${f3}. What should you do first?`,
      options: options(
        [
          'Disable all related detections for one week to clear analyst backlog.',
          'Immediately retrain all analysts before changing any detection logic.',
          'Compare pre/post change telemetry distributions, identify noisy conditions, and tune with guardrails.',
          'Ignore the increase temporarily because high sensitivity is always safer.',
        ],
        2,
        'Evidence-based tuning with guardrails preserves detection fidelity while reducing fatigue.',
        [
          'Blanket disablement can create critical blind spots.',
          'Training helps, but first isolate whether logic or behavior shifted.',
          'This is the correct response.',
          'Sustained noise degrades response quality and SLA performance.',
        ],
      ),
      whyItMatters: 'Manager-level tuning decisions shape both analyst load and detection reliability.',
      interviewerTip: 'Balance noise reduction with detection coverage integrity.',
    },
  ];
}

function buildCisoQuestions(module: ModuleDescriptor): StageQuestion[] {
  const [f1, f2, f3] = module.focus;
  return [
    {
      id: `m${module.id}-${stageAbbrev.ciso}-01`,
      category: 'strategic',
      difficulty: 9,
      timeLimit: 90,
      domain: module.domain,
      question: `How should a CISO frame board-level risk for weaknesses in ${f1}?`,
      options: options(
        [
          'As a technical debt item with low urgency unless auditors demand remediation.',
          'As a quantified exposure scenario linking probable attack paths, business interruption, and recovery cost range.',
          'As a tooling gap that can wait until next fiscal year procurement.',
          'As an analyst training issue with no strategic implications.',
        ],
        1,
        'Board communication must tie technical weakness to financial and operational risk exposure.',
        [
          'This underestimates active threat exposure.',
          'This is the correct response.',
          'Delaying without risk quantification is not defensible governance.',
          'Training alone does not resolve architectural or control risk.',
        ],
      ),
      whyItMatters: 'Executive risk framing determines funding speed and organizational urgency.',
      interviewerTip: 'Answer in business impact terms, not tool features.',
    },
    {
      id: `m${module.id}-${stageAbbrev.ciso}-02`,
      category: 'strategic',
      difficulty: 9,
      timeLimit: 90,
      domain: module.domain,
      question: `You can fund only one initiative this quarter for ${module.title}. Which choice is strongest?`,
      options: options(
        [
          `Invest in controls that measurably reduce incident probability and detection delay for ${f2}.`,
          'Expand reporting presentation quality for executive dashboards first.',
          'Purchase additional licenses without integration planning to move faster.',
          'Freeze investments and wait for a full-year architecture redesign.',
        ],
        0,
        'Investment should target measurable risk reduction, not cosmetic output or procurement speed.',
        [
          'This is the correct response.',
          'Presentation quality alone does not reduce risk.',
          'Unintegrated tooling can increase operational complexity.',
          'Doing nothing prolongs known exposure.',
        ],
      ),
      whyItMatters: 'CISO tradeoffs must optimize risk reduction per unit of budget.',
      interviewerTip: 'Show prioritization logic that is measurable and defensible.',
    },
    {
      id: `m${module.id}-${stageAbbrev.ciso}-03`,
      category: 'leadership',
      difficulty: 8,
      timeLimit: 90,
      domain: module.domain,
      question: `A regulator asks for assurance on ${f3}. What is the best immediate response pattern?`,
      options: options(
        [
          'Provide a high-level statement first and gather supporting evidence later if requested.',
          'Delay response until all teams submit complete data, regardless of deadline pressure.',
          'Submit structured evidence mapped to controls, state residual risk clearly, and document current remediation milestones.',
          'Redirect the request to legal only and avoid technical detail in written responses.',
        ],
        2,
        'Evidence-mapped responses with transparent residual risk are strongest for regulators and auditors.',
        [
          'Unsubstantiated assurances increase compliance risk.',
          'Missing deadlines can create separate governance findings.',
          'This is the correct response.',
          'Legal partnership is important, but technical substantiation is still required.',
        ],
      ),
      whyItMatters: 'Regulatory communication quality impacts trust, penalties, and remediation scope.',
      interviewerTip: 'They are testing governance maturity under scrutiny.',
    },
  ];
}

function buildHrQuestions(module: ModuleDescriptor): StageQuestion[] {
  const [f1, f2, f3] = module.focus;
  return [
    {
      id: `m${module.id}-${stageAbbrev.hr}-01`,
      category: 'behavioral',
      difficulty: 5,
      timeLimit: 60,
      domain: module.domain,
      question: `You receive corrective feedback on your handling of ${f1}. What is the best response?`,
      options: options(
        [
          'Defend your original choice immediately because speed mattered more than process.',
          'Acknowledge the gap, request concrete examples, and convert feedback into a tracked improvement plan.',
          'Avoid similar alerts in future by escalating earlier so responsibility is shared.',
          'Wait until quarterly review to revisit the feedback with your manager.',
        ],
        1,
        'Ownership plus specific improvement actions demonstrates coachability and professionalism.',
        [
          'Defensiveness blocks growth and team trust.',
          'This is the correct response.',
          'Escalation should follow criteria, not fear of accountability.',
          'Delayed correction allows repeat errors.',
        ],
      ),
      whyItMatters: 'SOC roles require continuous learning from incident outcomes.',
      interviewerTip: 'Show accountability without losing confidence.',
    },
    {
      id: `m${module.id}-${stageAbbrev.hr}-02`,
      category: 'cultural',
      difficulty: 5,
      timeLimit: 60,
      domain: module.domain,
      question: `How do you maintain quality during repetitive tasks tied to ${f2}?`,
      options: options(
        [
          'Rely on memory and speed once patterns feel familiar.',
          'Use checklists, periodic self-audits, and anomaly-focused review windows to stay consistent.',
          'Ask to rotate out of repetitive tasks whenever possible.',
          'Skip documentation for routine events to preserve focus for major incidents.',
        ],
        1,
        'Structured habits maintain quality and reduce silent error accumulation.',
        [
          'Memory-only workflows increase drift and misses.',
          'This is the correct response.',
          'Avoidance does not build reliability under SOC realities.',
          'Documentation gaps break continuity and auditability.',
        ],
      ),
      whyItMatters: 'SOC excellence is sustained by consistency during routine volume.',
      interviewerTip: 'They look for discipline systems, not motivational slogans.',
    },
    {
      id: `m${module.id}-${stageAbbrev.hr}-03`,
      category: 'behavioral',
      difficulty: 6,
      timeLimit: 75,
      domain: module.domain,
      question: `A high-pressure shift includes multiple disputes about ${f3}. How do you contribute to team stability?`,
      options: options(
        [
          'Push for immediate decisions by majority vote and move on without documenting rationale.',
          'Pause briefly, anchor decisions to runbook criteria, and summarize decisions with owners and timestamps.',
          'Escalate all disputed items to management to avoid interpersonal friction.',
          'Focus only on your assigned tickets and ignore cross-team disagreements.',
        ],
        1,
        'Calm criteria-based facilitation keeps teams aligned while preserving speed and traceability.',
        [
          'Undocumented decisions create future confusion.',
          'This is the correct response.',
          'Over-escalation slows operations and weakens team autonomy.',
          'Isolation harms shared situational awareness during pressure events.',
        ],
      ),
      whyItMatters: 'High-pressure collaboration quality is a differentiator in real SOC operations.',
      interviewerTip: 'Show that you can stabilize the room, not just your own task list.',
    },
  ];
}

function buildStageQuestions(module: ModuleDescriptor, stageId: InterviewStageId): StageQuestion[] {
  switch (stageId) {
    case 'initial_panel':
      return buildInitialPanelQuestions(module);
    case 'team_leader':
      return buildTeamLeaderQuestions(module);
    case 'manager':
      return buildManagerQuestions(module);
    case 'ciso':
      return buildCisoQuestions(module);
    case 'hr':
      return buildHrQuestions(module);
    default:
      return [];
  }
}

export const modules4to19InterviewBank: ModuleQuestionBank = moduleDescriptors.reduce((acc, module) => {
  acc[module.id] = {
    initial_panel: buildStageQuestions(module, 'initial_panel'),
    team_leader: buildStageQuestions(module, 'team_leader'),
    manager: buildStageQuestions(module, 'manager'),
    ciso: buildStageQuestions(module, 'ciso'),
    hr: buildStageQuestions(module, 'hr'),
  };
  return acc;
}, {} as ModuleQuestionBank);

export const generatedModuleIds = moduleDescriptors.map((module) => module.id);

export const generatedQuestionCount = moduleDescriptors.length * stageOrder.length * 3;