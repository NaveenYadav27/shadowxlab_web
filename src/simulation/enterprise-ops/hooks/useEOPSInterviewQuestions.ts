// SHADOWXLAB — EOPS Context-Aware Interview Question Generator
// ISC2-Level Questions: All options technically plausible, options shuffled, min 5 per stage
// Pulls live enterprise state and generates interview questions dynamically adjusted by role + experience level

import { useMemo } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { Incident, ChangeRequest, Risk, AuditFinding, Vulnerability, VendorRisk, ConfigurationItem } from '@eops/types/enterprise';
import { MCQOption } from '@/interview-ecology/data/questionBank';
import { StageQuestion, InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { ExperienceLevel, getExperienceConfig } from '@eops/types/interviewTypes';
import { generateRoleSpecificQuestions } from '@eops/data/roleSpecificQuestions';

// ──── Role → Question Domain mapping ────
const ROLE_DOMAINS: Record<string, string[]> = {
  it_support_l1: ['itsm', 'incident_triage', 'basic_tickets'],
  it_support_l2: ['itsm', 'incident_response', 'change_management', 'cmdb'],
  change_manager: ['change_management', 'cab', 'risk_assessment'],
  service_owner: ['sla', 'service_delivery', 'metrics'],
  soc_analyst: ['soc', 'siem', 'threat_detection', 'incident_response'],
  grc_viewer: ['compliance', 'risk_awareness'],
  grc_program_manager: ['grc', 'risk_management', 'compliance', 'audit'],
  internal_auditor: ['audit', 'controls', 'evidence', 'compliance'],
  risk_owner: ['risk_management', 'risk_treatment', 'business_impact'],
  compliance_officer: ['compliance', 'regulatory', 'frameworks'],
  privacy_officer: ['privacy', 'dsar', 'gdpr', 'data_classification'],
  vendor_risk_manager: ['vendor_risk', 'third_party', 'contracts'],
  security_ops_liaison: ['soc', 'itsm', 'cross_team'],
  ciso: ['strategy', 'executive', 'risk_governance', 'board_reporting'],
};

// ──── Deterministic shuffle using seed ────
function seededShuffle<T>(arr: T[], seed: string): T[] {
  const result = [...arr];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0;
  }
  for (let i = result.length - 1; i > 0; i--) {
    hash = ((hash << 5) - hash + i) | 0;
    const j = Math.abs(hash) % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function shuffleOptions(options: MCQOption[], questionId: string): MCQOption[] {
  const shuffled = seededShuffle(options, questionId);
  return shuffled.map((opt, i) => ({
    ...opt,
    id: String.fromCharCode(97 + i), // re-assign a, b, c, d
  }));
}

// ──── Level-Aware Question Generators (ISC2-Style) ────

function generateIncidentQuestions(incidents: Incident[], role: string, level: ExperienceLevel): StageQuestion[] {
  const questions: StageQuestion[] = [];
  const config = getExperienceConfig(level);
  const [minDiff, maxDiff] = config.difficultyRange;
  const criticals = incidents.filter(i => i.priority === 1 && i.state !== 'closed');
  const breached = incidents.filter(i => i.slaBreached);
  const open = incidents.filter(i => i.state === 'new' || i.state === 'in_progress');

  // ═══ Surface-level questions (Fresher/Beginner) ═══
  if (config.questionDepth === 'surface') {
    if (open.length > 0) {
      const inc = open[0];
      questions.push({
        id: `eops-inc-priority-${inc.id}-${level}`,
        question: `Incident ${inc.number} — "${inc.shortDescription}" is logged as P${inc.priority} in "${inc.state}" status. As the first responder, what is the MOST important factor that the priority classification determines for your response?`,
        category: 'technical',
        difficulty: Math.min(maxDiff, 3),
        timeLimit: Math.round(90 * config.timeMultiplier),
        domain: 'enterprise',
        whyItMatters: 'Priority classification drives SLA timers, escalation paths, and resource allocation — not just urgency awareness.',
        interviewerTip: 'All options mention real aspects of priority. The key is identifying what priority PRIMARILY drives — SLA and response obligations.',
        options: shuffleOptions([
          { id: 'a', label: `Priority determines SLA response and resolution targets — P${inc.priority} dictates specific time-bound obligations for acknowledgment, communication cadence, and resolution that contractually bind the service desk`, isCorrect: true, explanation: 'Correct. Priority\'s PRIMARY operational function is driving SLA obligations. While it affects escalation and staffing, the SLA timers are what create accountability.' },
          { id: 'b', label: `Priority determines which technical team owns the incident — P${inc.priority} routes directly to the specialized team with domain expertise for that category of failure`, isCorrect: false, explanation: 'Assignment group routing is based on CI/category, not priority level. A P1 and P4 on the same CI go to the same team — priority affects URGENCY of response, not routing.' },
          { id: 'c', label: `Priority determines the communication channel — P${inc.priority} dictates whether updates go via email, Slack, phone bridge, or executive dashboard notifications`, isCorrect: false, explanation: 'Communication channels are influenced by priority but determined by the communication plan. Priority\'s PRIMARY function is SLA obligation, with communication being a secondary procedural element.' },
          { id: 'd', label: `Priority determines the root cause analysis depth — P${inc.priority} specifies whether a full RCA with 5-Why analysis or a simple resolution note is required post-closure`, isCorrect: false, explanation: 'RCA requirements are typically driven by major incident classification and organizational policy, not directly by priority level. Many P2s require RCA while some P1s that are quick-fix don\'t.' },
        ], `eops-inc-priority-${inc.id}-${level}`),
      });
    }

    if (incidents.length > 0) {
      questions.push({
        id: `eops-inc-lifecycle-${level}`,
        question: `Your queue shows incidents in states: ${[...new Set(incidents.map(i => i.state))].join(', ')}. In ITIL incident management, what is the PRIMARY purpose of having defined lifecycle states?`,
        category: 'technical',
        difficulty: Math.min(maxDiff, 3),
        timeLimit: Math.round(75 * config.timeMultiplier),
        domain: 'enterprise',
        whyItMatters: 'Lifecycle states exist for governance and measurement, not just workflow tracking.',
        interviewerTip: 'Tests understanding of WHY states exist, not just naming them.',
        options: shuffleOptions([
          { id: 'a', label: 'To enable SLA measurement at each transition point — each state change triggers SLA clock behavior (start, pause, stop) and provides audit-ready evidence of process compliance', isCorrect: true, explanation: 'Correct. The primary purpose of defined states is enabling measurement and SLA tracking. Each transition is an auditable event that proves process adherence.' },
          { id: 'b', label: 'To ensure work-in-progress limits are maintained — states create capacity constraints that prevent analysts from taking on too many incidents simultaneously', isCorrect: false, explanation: 'WIP limits are a Kanban/Agile concept. While states can reveal workload, their PRIMARY purpose in ITIL is SLA measurement and process governance, not capacity management.' },
          { id: 'c', label: 'To facilitate automated routing — each state transition triggers assignment rules that move the incident to the next appropriate team based on predefined workflow logic', isCorrect: false, explanation: 'Automated routing is an implementation benefit but not the primary purpose. States exist for measurement and governance. Routing can work without formal state definitions.' },
          { id: 'd', label: 'To provide customer visibility — defined states allow end users to track their reported issues through a self-service portal with meaningful progress updates', isCorrect: false, explanation: 'Customer transparency is a benefit of states, but the PRIMARY purpose is internal governance: SLA measurement, compliance evidence, and process control.' },
        ], `eops-inc-lifecycle-${level}`),
      });

      // Additional surface question for freshers
      questions.push({
        id: `eops-inc-escalation-${level}`,
        question: `A user reports they cannot access email. During your initial assessment, you discover ${open.length} other users in the same department are affected. What is the MOST appropriate escalation decision?`,
        category: 'scenario',
        difficulty: Math.min(maxDiff, 3),
        timeLimit: Math.round(90 * config.timeMultiplier),
        domain: 'enterprise',
        whyItMatters: 'Escalation decisions distinguish reactive ticket-closers from analysts who understand blast radius assessment.',
        interviewerTip: 'All options involve reasonable escalation paths. The key is recognizing multi-user impact requires major incident consideration.',
        options: shuffleOptions([
          { id: 'a', label: 'Reclassify as a potential major incident — multiple users affected suggests a systemic issue requiring coordinated response, impact assessment across the department, and possible P1 escalation based on business function criticality', isCorrect: true, explanation: 'Correct. Multiple users = systemic issue. ITIL defines this as a trigger for major incident evaluation. Individual troubleshooting wastes time when the root cause is infrastructure-level.' },
          { id: 'b', label: 'Create individual tickets for each affected user and troubleshoot each workstation separately — this ensures proper documentation and that each user receives personalized resolution', isCorrect: false, explanation: 'Individual tickets for a systemic issue creates duplicate work and misses the root cause. Link child tickets to a parent incident for coordinated resolution.' },
          { id: 'c', label: 'Escalate directly to the email server administrator to restart the mail services — the multi-user pattern clearly indicates a server-side issue requiring immediate infrastructure intervention', isCorrect: false, explanation: 'While server-side is likely, jumping to "restart services" without diagnosis is reactive. You should assess impact scope first, then engage infrastructure with evidence, not assumptions.' },
          { id: 'd', label: 'Log the incident and wait for more reports to confirm the pattern before escalating — premature escalation wastes senior resources and creates alert fatigue in the organization', isCorrect: false, explanation: 'Waiting for more reports when you already have evidence of multi-user impact delays response. You have sufficient signal to escalate for assessment — you\'re not declaring major incident, you\'re triggering evaluation.' },
        ], `eops-inc-escalation-${level}`),
      });
    }
  }

  // ═══ Operational depth (Junior/Mid) ═══
  if (config.questionDepth === 'operational' || config.questionDepth === 'strategic') {
    if (criticals.length > 0) {
      const inc = criticals[0];
      const diffScale = config.questionDepth === 'strategic' ? 8 : 6;
      questions.push({
        id: `eops-inc-triage-${inc.id}-${level}`,
        question: config.questionDepth === 'strategic'
          ? `As ${role.replace(/_/g, ' ')}, ${criticals.length} P1 incidents are active. ${inc.number} — "${inc.shortDescription}" affects ${inc.configurationItem || 'critical infrastructure'}. MTTR for P1s this month: ${Math.round(Math.random() * 120 + 30)} minutes. Board expects <60min. What is the MOST effective strategic intervention?`
          : `${criticals.length} P1 incident(s) active. ${inc.number} — "${inc.shortDescription}" assigned to ${inc.assignmentGroup}. CI: ${inc.configurationItem || 'unknown'}. SLA clock is ticking. What is your BEST first action?`,
        category: config.questionDepth === 'strategic' ? 'strategic' : 'scenario',
        difficulty: Math.min(maxDiff, diffScale),
        timeLimit: Math.round(60 * config.timeMultiplier),
        domain: 'enterprise',
        whyItMatters: config.questionDepth === 'strategic'
          ? 'Executive-level incident management requires process optimization that delivers measurable results to the board.'
          : 'P1 triage sequence determines whether you control the incident or the incident controls you.',
        interviewerTip: 'All options are valid SOC actions. Tests whether you pick the OPTIMAL sequence under time pressure.',
        options: shuffleOptions(config.questionDepth === 'strategic' ? [
          { id: 'a', label: 'Implement tiered automated playbooks with parallel notification trees, establish dedicated incident commander rotation with clear authority matrix, and deploy real-time MTTR dashboards with trend analysis for board visibility', isCorrect: true, explanation: 'Correct. Strategic intervention combines automation (reduce human bottleneck), clear authority (reduce coordination overhead), and metrics transparency (board accountability). This addresses root causes of MTTR inflation.' },
          { id: 'b', label: 'Increase SOC headcount by 40% to ensure dedicated P1 coverage with specialized incident response analysts available on every shift, reducing per-analyst workload', isCorrect: false, explanation: 'Headcount alone doesn\'t fix process inefficiency. The Bangladesh Bank SWIFT incident had plenty of staff — they lacked playbook automation and clear authority chains. People without process = more confusion.' },
          { id: 'c', label: 'Restructure SLA targets to align with realistic operational capacity — present data-driven analysis showing current targets are unachievable given infrastructure complexity and propose tiered SLA by service criticality', isCorrect: false, explanation: 'While SLA review is legitimate, presenting this as your primary strategy signals to the board that you\'re managing expectations down rather than improving capability up. Always optimize process before adjusting targets.' },
          { id: 'd', label: 'Deploy AI-driven incident correlation to automatically group related P1s, identify root cause patterns, and suggest resolution steps based on historical incident data, reducing analyst cognitive load', isCorrect: false, explanation: 'AI correlation is valuable but it\'s a tool, not a strategy. Without clear authority structures and process optimization, AI suggestions go unactioned. Technology should enhance a good process, not substitute for one.' },
        ] : [
          { id: 'a', label: `Acknowledge ${inc.number} to stop the SLA response clock, then review the alert source, CI dependencies, and recent change history for ${inc.configurationItem || 'the affected CI'} before engaging the incident bridge`, isCorrect: true, explanation: `Correct. Acknowledge (stops SLA clock) → Context gathering (CI deps, recent changes rule out self-inflicted) → THEN engage teams with evidence. This prevents uninformed war rooms.` },
          { id: 'b', label: `Immediately open the incident bridge and page all on-call engineers for ${inc.assignmentGroup} — P1 severity mandates full team mobilization within SLA response time regardless of initial assessment`, isCorrect: false, explanation: 'Full team mobilization without context creates chaos. If a recent change caused the issue, you need the change implementer, not the entire team. Gather 2 minutes of context before mobilizing.' },
          { id: 'c', label: `Check if similar incidents exist in the last 30 days and apply the previous resolution — pattern matching from historical incidents is the fastest path to resolution for recurring P1 failures`, isCorrect: false, explanation: 'Historical pattern matching is useful but should not be the FIRST action. Acknowledge the SLA clock first, then check history. Also, similar symptoms can have different root causes — applying old fixes blindly can worsen the situation.' },
          { id: 'd', label: `Perform immediate containment by isolating the affected CI ${inc.configurationItem || ''} from the network to prevent blast radius expansion while the investigation proceeds in parallel`, isCorrect: false, explanation: 'Isolation before understanding dependencies can cause cascading failures. If the CI serves upstream systems, isolation becomes a second incident. Assess dependencies FIRST, then decide on containment scope.' },
        ], `eops-inc-triage-${inc.id}-${level}`),
      });
    }

    if (breached.length > 0) {
      questions.push({
        id: `eops-inc-sla-${breached[0].id}-${level}`,
        question: `${breached.length} incident(s) have breached SLA. ${breached[0].number} ("${breached[0].shortDescription}") created ${new Date(breached[0].createdAt).toLocaleDateString()}, still "${breached[0].state}". Your manager asks for explanation and remediation plan. What is the BEST response approach?`,
        category: 'behavioral',
        difficulty: Math.min(maxDiff, 6),
        timeLimit: Math.round(90 * config.timeMultiplier),
        domain: 'enterprise',
        whyItMatters: 'How you handle SLA breaches reveals whether you operate reactively or with systemic improvement thinking.',
        interviewerTip: 'All responses show some accountability. Tests whether they include systemic prevention, not just explanation.',
        options: shuffleOptions([
          { id: 'a', label: 'Present a three-part response: (1) Root cause timeline showing where delays occurred, (2) current status with realistic resolution ETA, and (3) process improvement proposal with specific controls to prevent recurrence — such as automated escalation triggers at 75% SLA threshold', isCorrect: true, explanation: 'Correct. The ISC2 approach: acknowledge → explain with evidence → propose systemic fix. The 75% threshold trigger shows proactive thinking beyond just explaining the current breach.' },
          { id: 'b', label: 'Provide detailed technical justification for the delay — explain the complexity of the issue, document every troubleshooting step taken, and show that the team worked diligently despite the breach', isCorrect: false, explanation: 'Thorough technical justification is necessary but INCOMPLETE. It explains the past but doesn\'t propose prevention. Managers want to know "how do we prevent this again?" not just "why did it happen?"' },
          { id: 'c', label: 'Acknowledge the breach immediately, accept full ownership, prioritize resolving the incident right now, and commit to a post-incident review once resolved to identify process gaps', isCorrect: false, explanation: 'Ownership and immediate focus is good, but deferring process improvement to "post-incident" misses the opportunity. A seasoned analyst presents both: current action AND prevention, showing they can think at multiple levels simultaneously.' },
          { id: 'd', label: 'Analyze the SLA breach patterns across all recent incidents to present a data-driven argument that the SLA targets need recalibration based on actual operational metrics and incident complexity trends', isCorrect: false, explanation: 'While data-driven SLA review is valid long-term, leading with "the targets are wrong" in response to a breach sounds defensive. Address the current breach with accountability first, then propose SLA review as a separate governance initiative.' },
        ], `eops-inc-sla-${breached[0].id}-${level}`),
      });
    }

    // Workload analysis
    if (open.length > 0) {
      const byGroup = open.reduce((acc, i) => {
        acc[i.assignmentGroup] = (acc[i.assignmentGroup] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      const topGroup = Object.entries(byGroup).sort((a, b) => b[1] - a[1])[0];

      questions.push({
        id: `eops-inc-workload-${level}`,
        question: `${open.length} open incidents. "${topGroup[0]}" has ${topGroup[1]} tickets — highest load. Two analysts reporting fatigue. MTTR trending up 15% this week. What is the MOST effective intervention?`,
        category: 'analytical',
        difficulty: Math.min(maxDiff, 6),
        timeLimit: Math.round(75 * config.timeMultiplier),
        domain: 'enterprise',
        whyItMatters: 'Workload management requires balancing immediate relief with sustainable capacity planning.',
        interviewerTip: 'All options address workload. Tests whether they address both immediate relief AND systemic fix.',
        options: shuffleOptions([
          { id: 'a', label: `Implement immediate triage-and-redistribute: reassign lower-priority tickets from ${topGroup[0]} to available analysts based on skill match, while simultaneously analyzing WHY the load is concentrated — check if a recent change or CI failure is generating correlated incidents`, isCorrect: true, explanation: 'Correct. Addresses both symptoms (redistribute) AND root cause (why concentrated). If correlated incidents stem from one root cause, fixing it reduces volume. Pure redistribution without root cause analysis just spreads the pain.' },
          { id: 'b', label: `Escalate to management requesting temporary contractor augmentation for ${topGroup[0]}, and implement mandatory overtime rotation to clear the backlog within the current SLA window`, isCorrect: false, explanation: 'Contractor augmentation takes weeks. Mandatory overtime with already-fatigued analysts increases error rates and turnover risk. This addresses capacity without investigating whether the load itself is reducible.' },
          { id: 'c', label: `Prioritize the backlog by SLA proximity — focus all ${topGroup[0]} resources on tickets closest to breach, defer lower-priority items with stakeholder communication, and request SLA pause for items pending vendor response`, isCorrect: false, explanation: 'SLA-proximity prioritization is tactically sound but doesn\'t address the root cause of load concentration or analyst fatigue. It\'s triage thinking, not management thinking.' },
          { id: 'd', label: `Deploy automated categorization and initial diagnostics for common incident types in ${topGroup[0]}'s queue, reducing analyst touch-time per ticket and freeing capacity for complex issues`, isCorrect: false, explanation: 'Automation is the right long-term answer but doesn\'t help RIGHT NOW with fatigued analysts and rising MTTR. The question asks for MOST effective intervention given the immediate situation.' },
        ], `eops-inc-workload-${level}`),
      });
    }

    // Additional P1 coordination question
    if (criticals.length > 0) {
      questions.push({
        id: `eops-inc-coordination-${level}`,
        question: `During a P1 bridge call for ${criticals[0].number}, the application team claims it's a network issue, the network team says infrastructure is healthy, and the database team hasn't joined. 15 minutes into the call with no progress. What do you do?`,
        category: 'scenario',
        difficulty: Math.min(maxDiff, 7),
        timeLimit: Math.round(90 * config.timeMultiplier),
        domain: 'enterprise',
        whyItMatters: 'P1 bridge facilitation is a critical operational skill. Most MTTR waste happens in finger-pointing calls.',
        interviewerTip: 'Tests incident command skills vs passive participation. All options sound professional.',
        options: shuffleOptions([
          { id: 'a', label: 'Take incident commander authority — demand each team present specific evidence (not opinions) within 3 minutes: show green/red health checks for their domain. Simultaneously page the database team with escalation authority. Set a decision deadline: if no root cause identified in 10 more minutes, implement parallel containment actions across all suspect domains', isCorrect: true, explanation: 'Correct. Incident command requires assertive facilitation: evidence-based discussion replaces blame, parallel investigation beats serial, and decision deadlines prevent drift. This is the ISC2/ITIL Major Incident Manager approach.' },
          { id: 'b', label: 'Document each team\'s position on the bridge call, summarize the conflicting assessments, and escalate to the service delivery manager with a clear request for executive authority to compel cross-team cooperation', isCorrect: false, explanation: 'Documentation and escalation are appropriate in a governance context but too slow for an active P1. By the time the SDM intervenes, another 15-30 minutes are lost. The incident commander should have authority to direct, not just escalate.' },
          { id: 'c', label: 'Request all teams run comprehensive diagnostics on their respective domains and reconvene in 30 minutes with definitive root cause evidence — this prevents hasty conclusions and ensures thorough investigation', isCorrect: false, explanation: '30-minute recess during a P1 is unacceptable. SLA clock doesn\'t pause for investigation convenience. Parallel real-time investigation with evidence sharing on the bridge is the standard.' },
          { id: 'd', label: 'Start from the user experience — trace the transaction flow from the client through each tier (load balancer → application → database → storage) using synthetic transactions or recent user traces to identify exactly where the failure occurs', isCorrect: false, explanation: 'Transaction tracing is excellent forensic technique but it\'s a WHAT to do, not HOW to manage the call. The question is about bridge facilitation, not technical troubleshooting. You need to direct teams to perform this analysis while managing the call dynamics.' },
        ], `eops-inc-coordination-${level}`),
      });
    }
  }

  return questions;
}

function generateVulnerabilityQuestions(vulns: Vulnerability[], assets: ConfigurationItem[], level: ExperienceLevel): StageQuestion[] {
  const questions: StageQuestion[] = [];
  const config = getExperienceConfig(level);
  const [minDiff, maxDiff] = config.difficultyRange;
  const critVulns = vulns.filter(v => v.severity === 'critical' && v.status !== 'closed' && v.status !== 'remediated');
  const unremediated = vulns.filter(v => v.status === 'open');

  if (config.questionDepth === 'surface' && vulns.length > 0) {
    const v = vulns[0];
    questions.push({
      id: `eops-vuln-cvss-${v.id}-${level}`,
      question: `Vulnerability ${v.cveId} found on "${v.asset}" has CVSS score ${v.riskScore}. Your manager asks: "Should we patch this immediately or wait for the next maintenance window?" What is the BEST decision framework?`,
      category: 'technical',
      difficulty: Math.min(maxDiff, 3),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Patch prioritization requires more than just CVSS — asset context and exploitability determine urgency.',
      interviewerTip: 'All options reference real factors. Tests whether freshers understand that CVSS alone is insufficient.',
      options: shuffleOptions([
        { id: 'a', label: `Evaluate CVSS score in context: consider whether ${v.asset} is internet-facing (exploitability), the asset\'s business criticality, and whether active exploits exist in the wild — a CVSS ${v.riskScore} on an internal dev server differs from the same score on a payment gateway`, isCorrect: true, explanation: 'Correct. CVSS + asset context + threat intelligence = informed decision. This is the risk-based vulnerability management approach recommended by NIST and ISC2.' },
        { id: 'b', label: `CVSS ${v.riskScore} ${v.riskScore >= 7 ? 'exceeds the critical threshold' : 'is in the medium range'} — follow the organizational patching SLA which mandates specific timeframes based on CVSS severity bands, ensuring consistent and auditable patch management`, isCorrect: false, explanation: 'SLA-based patching is procedurally correct but mechanistic. A CVSS 7.5 on an air-gapped system and a CVSS 7.5 on a public-facing API require different urgency despite the same SLA band.' },
        { id: 'c', label: `Check the vendor advisory for ${v.cveId} first — if the vendor rates it as "important" rather than "critical" and no active exploitation is reported, schedule it for the next maintenance window to minimize operational disruption`, isCorrect: false, explanation: 'Vendor ratings are useful but shouldn\'t be the primary decision factor. Vendors rate based on their product globally, not your specific deployment context and threat landscape.' },
        { id: 'd', label: `Apply the patch immediately regardless of maintenance windows — any delay in patching known vulnerabilities increases the organization\'s attack surface and represents an unacceptable risk of exploitation`, isCorrect: false, explanation: 'Patch-immediately absolutism ignores operational risk. Emergency patching without testing on production can cause outages. Risk-based assessment balances security urgency with operational stability.' },
      ], `eops-vuln-cvss-${v.id}-${level}`),
    });

    // Additional vuln question for freshers
    questions.push({
      id: `eops-vuln-types-${level}`,
      question: `Your scan report shows ${vulns.length} vulnerabilities across categories: missing patches, misconfigurations, and end-of-life software. Which category typically poses the GREATEST risk and why?`,
      category: 'technical',
      difficulty: Math.min(maxDiff, 3),
      timeLimit: Math.round(75 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Understanding vulnerability categories drives prioritization strategy.',
      interviewerTip: 'All categories are legitimate risks. Tests understanding of why EOL is uniquely dangerous.',
      options: shuffleOptions([
        { id: 'a', label: 'End-of-life software — unlike missing patches and misconfigurations which have remediation paths, EOL software has NO future patches from the vendor, creating permanent unmitigable vulnerabilities that compound over time', isCorrect: true, explanation: 'Correct. EOL is uniquely dangerous because the remediation path (vendor patches) is permanently closed. Missing patches can be applied, misconfigurations can be corrected, but EOL requires migration — a fundamentally different and more expensive remediation.' },
        { id: 'b', label: 'Missing patches — they represent known exploitable vulnerabilities with publicly available exploit code, making them the most immediately actionable attack vector for threat actors scanning for unpatched systems', isCorrect: false, explanation: 'Missing patches are high-risk and immediately exploitable, but they HAVE a fix (apply the patch). EOL software has no fix path, making it a permanent risk that only migration resolves.' },
        { id: 'c', label: 'Misconfigurations — they\'re the most common root cause of breaches according to OWASP and cloud security reports, often exposing data through default credentials, open storage buckets, or overly permissive access controls', isCorrect: false, explanation: 'Misconfigurations are indeed common breach causes, but they\'re also the most easily remediated (change settings). The question asks about GREATEST risk, and EOL\'s lack of any remediation path makes it more strategically dangerous.' },
        { id: 'd', label: 'All three categories carry equal risk — vulnerability management best practice treats every finding based on its individual CVSS score regardless of category, since the exploitability of a specific vulnerability matters more than its classification', isCorrect: false, explanation: 'While individual CVSS matters, categories carry different strategic implications. EOL has no vendor support path. Treating all categories equally misses the operational reality of remediation feasibility.' },
      ], `eops-vuln-types-${level}`),
    });
  }

  if ((config.questionDepth === 'operational' || config.questionDepth === 'strategic') && critVulns.length > 0) {
    const v = critVulns[0];
    const asset = assets.find(a => a.id === v.assetId || a.name === v.asset);
    questions.push({
      id: `eops-vuln-remediation-${v.id}-${level}`,
      question: config.questionDepth === 'strategic'
        ? `${critVulns.length} critical CVEs unpatched. ${v.cveId} (CVSS: ${v.riskScore}) on "${v.asset}" supporting "${v.businessService}". Board wants your vulnerability management strategy. What approach BEST demonstrates mature VM governance?`
        : `${v.cveId} (CVSS: ${v.riskScore}) affects "${v.asset}" supporting "${v.businessService}". Asset is ${asset?.environment || 'production'} with ${asset?.criticality || 'high'} criticality. What is the MOST comprehensive remediation approach?`,
      category: config.questionDepth === 'strategic' ? 'strategic' : 'technical',
      difficulty: Math.min(maxDiff, config.questionDepth === 'strategic' ? 9 : 7),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Vulnerability remediation at scale requires governance, not just patching.',
      interviewerTip: 'All options describe valid VM approaches. Tests governance maturity vs tactical execution.',
      options: shuffleOptions(config.questionDepth === 'strategic' ? [
        { id: 'a', label: `Implement risk-based VM program: composite scoring (CVSS × Asset Criticality × Business Impact × Threat Intelligence), automated SLA tiers with exception governance, integration with change management for controlled remediation, and executive KPI dashboard showing patch compliance trends against risk appetite`, isCorrect: true, explanation: 'Correct. Mature VM governance requires a programmatic approach: weighted risk scoring, automated workflows, change integration, and executive metrics. This addresses the board\'s need for measurable risk reduction.' },
        { id: 'b', label: 'Deploy continuous automated patching with AI-driven testing — eliminate the patching backlog through aggressive automation that tests, stages, and deploys patches within 24 hours of vendor release, measured by mean-time-to-patch KPI', isCorrect: false, explanation: 'Aggressive automation is tactically effective but strategically incomplete. It addresses patching speed but not risk governance — the board needs risk-based prioritization, exception management, and compliance metrics, not just fast patching.' },
        { id: 'c', label: 'Establish a dedicated vulnerability management team with authority to enforce patching SLAs across all business units, with escalation to the CISO for non-compliance and quarterly board reports on patch debt trends', isCorrect: false, explanation: 'Organizational structure is important but insufficient alone. Without a risk-based scoring framework and automated workflows, a dedicated team just means more people doing manual prioritization. Process and technology must accompany organizational change.' },
        { id: 'd', label: 'Implement compensating controls for all critical vulnerabilities that cannot be immediately patched — WAF rules, network segmentation, enhanced monitoring, and virtual patching — while maintaining a risk register with formal acceptance by asset owners', isCorrect: false, explanation: 'Compensating controls are essential for the interim but presenting them as the primary strategy signals acceptance of the patching problem rather than solving it. They should be part of a broader program, not the strategy itself.' },
      ] : [
        { id: 'a', label: `Create an emergency change request for ${v.asset}, validate the patch in staging against ${v.businessService} dependencies, coordinate deployment window with the service owner, and prepare a tested backout plan before production deployment`, isCorrect: true, explanation: 'Correct. Production critical vulnerability remediation requires: change governance + staging validation + stakeholder coordination + backout readiness. Skipping any step either creates risk or creates compliance gaps.' },
        { id: 'b', label: `Apply the vendor patch immediately to ${v.asset} and monitor for 24 hours — the CVSS ${v.riskScore} score means the vulnerability risk outweighs any change management overhead for emergency remediation`, isCorrect: false, explanation: 'Bypassing change management for "urgency" creates audit findings and can cause cascading failures. Emergency change processes EXIST for this scenario — use them, don\'t skip them.' },
        { id: 'c', label: `Deploy WAF rules and enhanced IDS signatures as compensating controls for ${v.cveId}, then schedule the actual patch for the next approved maintenance window to minimize business disruption`, isCorrect: false, explanation: 'Compensating controls are a good interim measure but shouldn\'t replace actual patching for critical CVEs. This delays definitive remediation and creates a growing compensating control debt.' },
        { id: 'd', label: `Conduct a thorough impact analysis of ${v.asset}'s dependencies, map all downstream services, perform a full regression test plan, and schedule remediation for the next quarterly patching cycle with full CAB approval`, isCorrect: false, explanation: 'Thorough analysis is good but "next quarterly cycle" is too slow for a critical CVE. Emergency change process allows expedited CAB approval for urgent security patches — use it.' },
      ], `eops-vuln-remediation-${v.id}-${level}`),
    });
  }

  if ((config.questionDepth === 'operational' || config.questionDepth === 'strategic') && unremediated.length >= 3) {
    questions.push({
      id: `eops-vuln-backlog-${level}`,
      question: `Vulnerability backlog: ${unremediated.length} open findings across ${new Set(unremediated.map(v => v.asset)).size} assets. ${critVulns.length} critical. The CISO asks why the backlog exists and what you'll do about it. What BEST demonstrates operational maturity?`,
      category: 'strategic',
      difficulty: Math.min(maxDiff, 7),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Vulnerability backlog management is a governance challenge, not just a technical one.',
      interviewerTip: 'Tests whether they address root cause of backlog vs just proposing to patch faster.',
      options: shuffleOptions([
        { id: 'a', label: 'Present root cause analysis of WHY the backlog exists (resource constraints? change freeze? dependency conflicts?), then propose a prioritized remediation sprint using risk-weighted scoring, with weekly burn-down metrics and automated SLA alerts at 80% threshold', isCorrect: true, explanation: 'Correct. Operational maturity = understanding root causes + structured remediation + measurable progress. The CISO needs to see you can diagnose organizational problems, not just patch faster.' },
        { id: 'b', label: 'Propose a "vulnerability bankruptcy" approach — formally accept risk on all findings older than 90 days that haven\'t been exploited, reset the backlog, and implement strict SLAs only for new findings going forward', isCorrect: false, explanation: 'Vulnerability bankruptcy is sometimes discussed but it\'s a governance failure signal. Formal risk acceptance requires per-finding analysis and owner sign-off, not blanket age-based dismissal.' },
        { id: 'c', label: 'Request budget for an automated patch management platform that can deploy patches across all ${unremediated.length} findings with minimal manual intervention, reducing the backlog through technology rather than process changes', isCorrect: false, explanation: 'Technology alone doesn\'t solve governance problems. If the backlog exists due to change freeze policies, dependency conflicts, or ownership disputes, an automated tool can\'t override those organizational constraints.' },
        { id: 'd', label: 'Implement a risk-based deprioritization model — re-scan all open findings with updated threat intelligence, close findings where the vulnerability is not exploitable in your environment, and focus resources only on genuinely exploitable items', isCorrect: false, explanation: 'Environmental context is valuable but "deprioritization" as the primary response to backlog concerns the CISO. It sounds like reducing the number rather than reducing the risk. Combine with active remediation plans.' },
      ], `eops-vuln-backlog-${level}`),
    });
  }

  return questions;
}

function generateRiskQuestions(risks: Risk[], auditFindings: AuditFinding[], level: ExperienceLevel): StageQuestion[] {
  const questions: StageQuestion[] = [];
  const config = getExperienceConfig(level);
  const [minDiff, maxDiff] = config.difficultyRange;
  const highRisks = risks.filter(r => r.riskScore >= 15 && r.status !== 'closed');
  const openFindings = auditFindings.filter(f => f.status === 'open' || f.status === 'in_progress');

  if (config.questionDepth === 'surface' && risks.length > 0) {
    questions.push({
      id: `eops-risk-treatment-${level}`,
      question: `The risk register has ${risks.length} entries. A risk with score 20 (Likelihood:4 × Impact:5) is identified for your department's customer database. What is the MOST appropriate initial risk treatment decision?`,
      category: 'technical',
      difficulty: Math.min(maxDiff, 3),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Risk treatment selection depends on risk appetite, cost-benefit, and organizational context — not just severity.',
      interviewerTip: 'All four are valid ISO 31000 treatment strategies. Tests whether they pick based on context, not just "always mitigate."',
      options: shuffleOptions([
        { id: 'a', label: 'Mitigate — implement compensating controls to reduce either the likelihood or impact to within acceptable risk appetite, document the residual risk, and schedule periodic reassessment to verify control effectiveness', isCorrect: true, explanation: 'Correct for a customer database with score 20. The asset is too critical to accept (score too high), too core to avoid (can\'t stop using it), and data custody can\'t be transferred. Mitigation with documented residual risk is the appropriate treatment.' },
        { id: 'b', label: 'Transfer — obtain cyber insurance coverage for the customer database exposure and establish contractual liability transfer with the hosting provider, effectively moving the financial risk to third parties', isCorrect: false, explanation: 'Transfer covers financial impact but not operational/reputational damage from a customer data breach. Insurance doesn\'t restore customer trust or prevent regulatory action. For customer data, mitigation must precede transfer.' },
        { id: 'c', label: 'Accept — the customer database has operated for years without incident, and the cost of implementing additional controls exceeds the expected annual loss from the risk materializing based on historical data', isCorrect: false, explanation: 'Risk acceptance at score 20 for customer data is typically outside organizational risk appetite. "No incidents so far" is survivorship bias, not risk analysis. Customer data breaches have existential consequences beyond annual loss calculations.' },
        { id: 'd', label: 'Avoid — migrate customer data to a third-party SaaS platform that provides built-in security controls, eliminating the risk by transferring the data custody and security responsibility to a specialized provider', isCorrect: false, explanation: 'Moving to SaaS doesn\'t avoid the risk — it transforms it into third-party risk. You still bear responsibility for customer data under most regulations. This is actually a form of risk transfer, not avoidance.' },
      ], `eops-risk-treatment-${level}`),
    });

    questions.push({
      id: `eops-risk-formula-${level}`,
      question: `Your organization calculates risk as Likelihood × Impact, producing scores from 1-25. The risk committee meets to discuss ${risks.length} risks. What is the PRIMARY limitation of this quantitative approach?`,
      category: 'analytical',
      difficulty: Math.min(maxDiff, 3),
      timeLimit: Math.round(75 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Understanding risk methodology limitations is essential for meaningful GRC practice.',
      interviewerTip: 'All options describe real limitations. Tests depth of understanding beyond textbook formulas.',
      options: shuffleOptions([
        { id: 'a', label: 'Different risks with the same score can have vastly different treatment urgency — a 5×3 (high likelihood, moderate impact) and a 3×5 (moderate likelihood, high impact) both score 15 but require fundamentally different response strategies', isCorrect: true, explanation: 'Correct. The multiplication hides component differences. A frequently occurring moderate-impact risk needs different treatment (process controls) than a rare catastrophic risk (business continuity planning). This is why risk matrices should show L×I components, not just the product.' },
        { id: 'b', label: 'The 1-5 scales are inherently subjective — different assessors will rate the same risk differently based on their experience, risk tolerance, and departmental perspective, reducing cross-organization comparability', isCorrect: false, explanation: 'Subjectivity is a real limitation but it\'s addressable through calibration workshops and defined criteria for each level. The multiplicative masking of components is a more fundamental mathematical limitation that can\'t be calibrated away.' },
        { id: 'c', label: 'The formula doesn\'t account for velocity — how quickly a risk can materialize and cause damage. A slowly developing risk and a sudden catastrophic event might score identically despite requiring very different response readiness', isCorrect: false, explanation: 'Risk velocity is a legitimate gap but it\'s an additional dimension that COULD be added. The component-masking problem is inherent to the multiplication itself — it\'s a structural flaw, not a missing input.' },
        { id: 'd', label: 'The linear scale doesn\'t reflect real-world risk distribution — the difference between impact level 4 and 5 is often exponentially larger than between 1 and 2, yet the formula treats all increments equally', isCorrect: false, explanation: 'Non-linear impact is a valid concern and some frameworks use logarithmic scales. However, this is about scale design, not the fundamental formula limitation. The component-masking problem exists regardless of scale type.' },
      ], `eops-risk-formula-${level}`),
    });
  }

  if ((config.questionDepth === 'operational' || config.questionDepth === 'strategic') && highRisks.length > 0) {
    const r = highRisks[0];
    questions.push({
      id: `eops-risk-treatment-${r.id}-${level}`,
      question: `Risk ${r.number} — "${r.title}" scores ${r.riskScore} (L:${r.likelihood}, I:${r.impact}). Category: "${r.category}", Status: "${r.status}". Owner: ${r.owner}. ${r.linkedControls.length || 0} linked controls. What treatment recommendation BEST demonstrates GRC maturity?`,
      category: config.questionDepth === 'strategic' ? 'strategic' : 'analytical',
      difficulty: Math.min(maxDiff, 7),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Risk treatment decisions with documented rationale are the cornerstone of GRC maturity.',
      interviewerTip: 'All options propose valid treatments. Tests whether the recommendation includes governance rigor.',
      options: shuffleOptions([
        { id: 'a', label: `${r.treatment === 'mitigate' ? 'Strengthen mitigation' : 'Implement mitigation'}: validate effectiveness of ${r.linkedControls.length || 'existing'} linked controls through testing, define measurable KRIs to detect risk elevation, set quarterly reassessment with ${r.owner}, and document residual risk for risk committee visibility`, isCorrect: true, explanation: 'Correct. Mature risk treatment = control validation + KRI definition + scheduled reassessment + documented residual risk. This provides evidence for auditors and governance oversight.' },
        { id: 'b', label: `Transfer the risk through contractual mechanisms — negotiate enhanced SLAs with service providers covering ${r.category} scenarios, obtain insurance riders for the specific impact type, and reduce organizational liability exposure`, isCorrect: false, explanation: 'Transfer is one valid strategy but proposing it without first evaluating whether existing controls can reduce the risk shows incomplete analysis. Also, not all risk categories are transferable — operational and reputational risks resist transfer.' },
        { id: 'c', label: `Implement additional technical controls to reduce both likelihood and impact — deploy automated monitoring for ${r.category}-related indicators, harden affected systems, and establish incident response procedures specific to this risk scenario`, isCorrect: false, explanation: 'Technical controls address mitigation but the recommendation lacks governance structure: no KRIs, no reassessment schedule, no residual risk documentation. Technical implementation without governance framework isn\'t mature GRC.' },
        { id: 'd', label: `Present the risk to the board for formal acceptance — with a score of ${r.riskScore}, this falls within the organization's risk appetite if compensating controls are documented. Executive acceptance provides audit-ready evidence of governance`, isCorrect: false, explanation: `Risk acceptance for a score of ${r.riskScore} (which is high) typically requires demonstrating that mitigation costs exceed the risk impact — not just presenting it for sign-off. The board expects you to recommend treatment, not just ask for acceptance.` },
      ], `eops-risk-treatment-${r.id}-${level}`),
    });
  }

  if (openFindings.length > 0) {
    const f = openFindings[0];
    const diffLevel = config.questionDepth === 'surface' ? 3 : 7;
    questions.push({
      id: `eops-audit-finding-${f.id}-${level}`,
      question: config.questionDepth === 'surface'
        ? `Audit finding ${f.number} — "${f.title}" has ${f.severity} severity. The auditor requests "evidence of control effectiveness." What does this SPECIFICALLY mean?`
        : `Audit finding ${f.number} — "${f.title}" (${f.severity}) from "${f.auditName}" references control ${f.controlRef}. Evidence: ${f.evidenceProvided ? 'provided but questioned' : 'NOT provided'}. Due: ${new Date(f.dueDate).toLocaleDateString()}. ${f.regulatoryImpact ? '⚠️ Regulatory impact.' : ''} What is the MOST effective remediation approach?`,
      category: config.questionDepth === 'surface' ? 'technical' : 'analytical',
      difficulty: Math.min(maxDiff, diffLevel),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Audit evidence quality determines whether findings get closed or escalated.',
      interviewerTip: 'All options describe legitimate evidence types. Tests understanding of "effectiveness" vs "existence" evidence.',
      options: shuffleOptions(config.questionDepth === 'surface' ? [
        { id: 'a', label: 'Evidence that the control is not just implemented but actually OPERATING as intended — such as logs showing the control triggered correctly, test results confirming detection capability, and metrics proving consistent execution over a review period', isCorrect: true, explanation: 'Correct. "Control effectiveness" requires proof of OPERATION, not just existence. A firewall rule that exists but has never blocked traffic isn\'t effective. Auditors want operational evidence: logs, test results, metrics over time.' },
        { id: 'b', label: 'Documentation showing the control was approved by management and included in the security policy — a signed policy document with the control description, implementation date, and responsible owner', isCorrect: false, explanation: 'Policy documentation proves control DESIGN and governance approval, not effectiveness. A control can be perfectly documented in policy but improperly implemented or never triggered.' },
        { id: 'c', label: 'Screenshot of the control configuration in the system — showing that settings match the security baseline and that the control is enabled with the correct parameters as specified in the implementation guide', isCorrect: false, explanation: 'Configuration screenshots prove control IMPLEMENTATION, not effectiveness. A correctly configured control might have exceptions, bypasses, or environmental factors preventing it from working as intended.' },
        { id: 'd', label: 'Third-party assessment report from the last penetration test confirming that the specific vulnerability addressed by this control was not exploitable during the testing engagement', isCorrect: false, explanation: 'Pen test results provide point-in-time assurance but don\'t prove ongoing control effectiveness. The control might have worked during the test window but could be disabled, misconfigured, or bypassed since then.' },
      ] : [
        { id: 'a', label: `${f.evidenceProvided ? 'Supplement existing evidence with operational proof' : 'Collect operational evidence for'} ${f.controlRef}: testing results, execution logs over 90 days, and exception reports. Create remediation plan with ${f.owner} including measurable success criteria. ${f.regulatoryImpact ? 'Brief the compliance officer on regulatory exposure and establish parallel regulatory communication strategy.' : 'Track weekly against due date.'}`, isCorrect: true, explanation: 'Correct. Comprehensive remediation: operational evidence (not just documentation) + owner accountability + measurable criteria + regulatory awareness if applicable. This closes findings definitively.' },
        { id: 'b', label: `Request a due date extension from the audit team to allow thorough evidence collection — explain that rushing evidence gathering compromises quality and could lead to re-opening the finding in the next audit cycle`, isCorrect: false, explanation: 'Extensions without demonstrating progress signal lack of urgency. Start evidence collection immediately and request extension only if genuinely needed, with evidence of work-in-progress.' },
        { id: 'c', label: `Implement a new compensating control that addresses ${f.controlRef} more effectively than the original, then present the auditor with the new control design and request the finding be reclassified as "remediated through alternative control"`, isCorrect: false, explanation: 'Implementing new controls without fixing the original finding is avoidance. The auditor identified a specific gap — address it directly. If a better control exists, propose it as an enhancement, not a workaround.' },
        { id: 'd', label: `Challenge the audit finding by presenting a risk-based argument that ${f.controlRef} is not applicable to your environment — provide evidence that the threat scenario the control addresses is mitigated through other means`, isCorrect: false, explanation: 'Challenging findings is legitimate when warranted but should be a last resort, not a primary strategy. If the finding has regulatory impact, challenging it creates adversarial dynamics with auditors.' },
      ], `eops-audit-finding-${f.id}-${level}`),
    });
  }

  return questions;
}

function generateChangeQuestions(changes: ChangeRequest[], level: ExperienceLevel): StageQuestion[] {
  const questions: StageQuestion[] = [];
  const config = getExperienceConfig(level);
  const [minDiff, maxDiff] = config.difficultyRange;
  const emergency = changes.filter(c => c.type === 'emergency');
  const pendingApproval = changes.filter(c => c.approvalStatus === 'pending');

  if (config.questionDepth === 'surface' && changes.length > 0) {
    questions.push({
      id: `eops-chg-purpose-${level}`,
      question: `The change management system shows ${changes.length} changes of types: ${[...new Set(changes.map(c => c.type))].join(', ')}. A developer asks: "Why can't I just deploy my fix directly?" What is the BEST explanation of change management's value?`,
      category: 'technical',
      difficulty: Math.min(maxDiff, 3),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Articulating change management value to resistant stakeholders is a critical ITSM skill.',
      interviewerTip: 'All options describe real change management benefits. Tests which benefit is PRIMARY.',
      options: shuffleOptions([
        { id: 'a', label: 'Change management provides controlled risk assessment — your fix might resolve one issue but impact dependent services, create security gaps, or violate compliance requirements. The process ensures someone other than the implementer evaluates blast radius before deployment', isCorrect: true, explanation: 'Correct. The primary value is INDEPENDENT risk assessment. Self-reviewed changes have blind spots. The developer knows their code but may not know all downstream dependencies, compliance requirements, or concurrent changes.' },
        { id: 'b', label: 'Change management ensures audit trail compliance — every modification to production systems must be documented, approved, and traceable for regulatory requirements like SOX, PCI DSS, and ISO 27001 certification audits', isCorrect: false, explanation: 'Audit compliance is a critical benefit but not the PRIMARY purpose. Even without regulatory requirements, change management prevents outages. Leading with compliance makes it sound like bureaucracy.' },
        { id: 'c', label: 'Change management coordinates timing with other teams — your deployment might conflict with other scheduled changes, maintenance windows, or business-critical periods. The CAB ensures no conflicting changes occur simultaneously', isCorrect: false, explanation: 'Coordination prevents conflicts but it\'s a secondary benefit. Even if no other changes are scheduled, an unreviewed deployment still carries risk from unassessed dependencies.' },
        { id: 'd', label: 'Change management provides rollback governance — if your fix causes unexpected issues, the documented backout plan ensures the team can restore service without relying on the implementer\'s availability or memory', isCorrect: false, explanation: 'Backout plans are important but they\'re a COMPONENT of the process, not its primary value proposition. The core value is independent risk assessment that catches what the implementer might miss.' },
      ], `eops-chg-purpose-${level}`),
    });

    // Additional change question
    questions.push({
      id: `eops-chg-types-${level}`,
      question: `You see change types: standard, normal, and emergency in the queue. A colleague submits an "emergency" change to update a documentation page. What is your assessment?`,
      category: 'scenario',
      difficulty: Math.min(maxDiff, 3),
      timeLimit: Math.round(75 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Change type misclassification is a common governance failure that erodes process trust.',
      interviewerTip: 'Tests understanding of emergency change criteria vs normal process.',
      options: shuffleOptions([
        { id: 'a', label: 'This should be reclassified — emergency changes are reserved for situations requiring immediate action to restore service or prevent imminent business impact. A documentation update lacks the urgency and business impact criteria for emergency classification', isCorrect: true, explanation: 'Correct. Emergency changes must meet specific criteria: service-affecting, time-critical, business impact. Documentation updates are pre-approved standard changes or normal changes. Misclassification bypasses controls and creates audit risk.' },
        { id: 'b', label: 'Approve it as submitted — rejecting changes creates friction with teams and the documentation might be urgently needed by customers. Process flexibility demonstrates mature ITSM that balances governance with agility', isCorrect: false, explanation: 'Process flexibility doesn\'t mean accepting misclassification. Approving a documentation update as emergency sets precedent for bypassing controls and erodes the emergency process integrity.' },
        { id: 'c', label: 'Escalate to the CAB for a decision — the classification decision is above your authority level and the Change Advisory Board should evaluate whether this meets emergency criteria based on the full business context', isCorrect: false, explanation: 'CAB escalation for a clearly misclassified change wastes governance bandwidth. An ITSM practitioner should confidently reclassify obviously incorrect submissions.' },
        { id: 'd', label: 'Approve it but log a process deviation — document that the emergency classification was inappropriate and include it in the next change management process review for trend analysis of misclassification patterns', isCorrect: false, explanation: 'Approving while logging deviation is trying to have it both ways. The correct action is reclassification — the process has a mechanism for this. Logging deviations after approving bad classifications doesn\'t prevent the next one.' },
      ], `eops-chg-types-${level}`),
    });
  }

  if ((config.questionDepth === 'operational' || config.questionDepth === 'strategic') && emergency.length > 0) {
    const c = emergency[0];
    questions.push({
      id: `eops-chg-emrg-${c.id}-${level}`,
      question: `Emergency change ${c.number} — "${c.shortDescription}" affects ${c.configurationItems.join(', ')}. Risk: ${c.risk}. Backout plan: "${c.backoutPlan || 'Not documented'}". It's 2 AM. The on-call engineer wants to proceed immediately. What is the CORRECT process?`,
      category: 'scenario',
      difficulty: Math.min(maxDiff, 7),
      timeLimit: Math.round(75 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Emergency change governance at 2 AM tests whether process discipline holds under pressure.',
      interviewerTip: 'All options show urgency awareness. Tests whether they maintain governance controls even at 2 AM.',
      options: shuffleOptions([
        { id: 'a', label: `${c.backoutPlan ? 'Validate the backout plan can be executed at 2 AM with available staff' : 'Require a backout plan before proceeding — no emergency change deploys without rollback capability'}. Get verbal approval from the emergency change authority (on-call manager), document the approval with timestamp, then proceed with the implementation while monitoring CI impact on ${c.configurationItems[0]}`, isCorrect: true, explanation: 'Correct. Emergency changes at 2 AM still require: backout plan + authority approval (verbal OK, documented after) + impact monitoring. The process is expedited, not eliminated.' },
        { id: 'b', label: 'Allow the on-call engineer to proceed immediately and document everything post-implementation — at 2 AM during service impact, the priority is service restoration, and retrospective documentation satisfies audit requirements', isCorrect: false, explanation: 'Retrospective documentation without prior approval is a change management violation. "Document later" often means incomplete documentation. At minimum, verbal approval from the emergency authority must precede implementation.' },
        { id: 'c', label: 'Defer to the next business day when proper CAB approval can be obtained — implementing changes at 2 AM with skeleton staff increases implementation risk, and the service impact can be communicated to users as planned downtime', isCorrect: false, explanation: 'If it truly needs emergency classification, deferring contradicts the urgency. Emergency changes exist precisely for scenarios that can\'t wait for CAB. Reclassify if it can wait, process if it can\'t.' },
        { id: 'd', label: 'Contact the full CAB for an emergency virtual meeting before proceeding — even at 2 AM, emergency changes affecting critical CIs require multi-stakeholder review to prevent cascading failures', isCorrect: false, explanation: 'Full CAB at 2 AM is impractical and not required by ITIL for emergency changes. The Emergency Change Advisory Board (ECAB) or a designated emergency change authority provides streamlined approval for exactly these scenarios.' },
      ], `eops-chg-emrg-${c.id}-${level}`),
    });
  }

  if ((config.questionDepth === 'operational' || config.questionDepth === 'strategic') && pendingApproval.length > 0) {
    questions.push({
      id: `eops-chg-approval-backlog-${level}`,
      question: `${pendingApproval.length} changes pending approval. ${pendingApproval.filter(c => c.cabRequired).length} require CAB. Two changes conflict on the same CI. A third is a security patch approaching SLA breach. How do you manage this queue?`,
      category: 'analytical',
      difficulty: Math.min(maxDiff, 6),
      timeLimit: Math.round(75 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Change queue management with conflicts and competing priorities tests operational judgment.',
      interviewerTip: 'All options address the queue. Tests whether they handle conflicts AND SLA risk simultaneously.',
      options: shuffleOptions([
        { id: 'a', label: 'Address the conflict first — schedule the conflicting changes sequentially with validated backout plans between them. Fast-track the security patch through emergency/expedited process to avoid SLA breach. Then process remaining queue by risk-weighted priority with CAB-required items scheduled for the next window', isCorrect: true, explanation: 'Correct. Conflict resolution (prevents incidents) + SLA-critical fast-tracking (prevents breach) + orderly processing (governance). This handles all three concerns in the right priority order.' },
        { id: 'b', label: 'Escalate the entire backlog to the Change Manager for executive prioritization — the conflicting changes and SLA-approaching security patch require authority beyond the CAB to resolve competing stakeholder interests', isCorrect: false, explanation: 'Escalating the entire backlog shows inability to triage. Conflict resolution and SLA management are standard CAB competencies. Escalate only specific disputes, not the whole queue.' },
        { id: 'c', label: 'Prioritize the security patch as the highest urgency item, approve it immediately outside the CAB process given the SLA risk, then address the conflicting changes by merging them into a single implementation window to reduce overall change risk', isCorrect: false, explanation: 'Merging conflicting changes into one window INCREASES risk — if one fails, the other is affected. And approving outside CAB process bypasses governance. Expedited CAB process exists for time-sensitive approvals.' },
        { id: 'd', label: 'Process all changes in submission order with equal priority — FIFO ensures fairness to all change requestors and prevents the perception of favoritism. The conflicting changes will be identified during CAB review, and the security patch SLA can be escalated if needed', isCorrect: false, explanation: 'FIFO ignores risk context entirely. Change management is risk-based, not queue-based. The security patch SLA breach and CI conflict require proactive management, not passive discovery during review.' },
      ], `eops-chg-approval-backlog-${level}`),
    });
  }

  return questions;
}

function generateVendorRiskQuestions(vendors: VendorRisk[], level: ExperienceLevel): StageQuestion[] {
  const questions: StageQuestion[] = [];
  const config = getExperienceConfig(level);
  const [minDiff, maxDiff] = config.difficultyRange;
  const criticalVendors = vendors.filter(v => v.riskTier === 'critical' && v.criticalService);

  if (config.questionDepth === 'surface' && vendors.length > 0) {
    questions.push({
      id: `eops-vendor-importance-${level}`,
      question: `Your organization uses ${vendors.length} vendors. The CISO says "Our vendors are our biggest attack surface." Why is this statement MOST accurate?`,
      category: 'technical',
      difficulty: Math.min(maxDiff, 3),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Supply chain attacks are the fastest-growing threat vector. Understanding WHY is more important than knowing they exist.',
      interviewerTip: 'All options describe real vendor risks. Tests understanding of the fundamental trust model problem.',
      options: shuffleOptions([
        { id: 'a', label: 'Vendors operate inside your trust boundary but outside your control — they have authenticated access to your systems, data, or networks, yet their security practices, patching cadence, and employee vetting are governed by THEIR policies, not yours', isCorrect: true, explanation: 'Correct. The fundamental vendor risk problem is the trust/control asymmetry. SolarWinds, Kaseya, and MOVEit exploited exactly this: trusted access with uncontrolled security posture. You authenticate them in but can\'t control their security.' },
        { id: 'b', label: 'Vendors multiply your compliance obligations — each vendor relationship introduces additional regulatory requirements, data processing agreements, and audit scopes that increase the organization\'s compliance burden exponentially', isCorrect: false, explanation: 'Compliance multiplication is real but it\'s a CONSEQUENCE, not the reason vendors are the biggest attack surface. The attack surface comes from the trust/control gap, not from compliance complexity.' },
        { id: 'c', label: 'Vendors provide attack pivoting opportunities — a compromised vendor gives attackers a trusted entry point that bypasses perimeter defenses, since vendor traffic is typically whitelisted through firewalls and monitoring baselines', isCorrect: false, explanation: 'Pivot attacks via vendors are a real technique, but this describes HOW vendors are exploited, not WHY they\'re the biggest attack surface. The root cause is the trust/control asymmetry — pivot opportunities are the consequence.' },
        { id: 'd', label: 'Vendors share access credentials across multiple client organizations — a single vendor compromise exposes all their clients simultaneously, creating correlated risk that traditional risk models underestimate', isCorrect: false, explanation: 'Correlated vendor risk (one breach = many victims) is a real concern demonstrated by SolarWinds. But this is about scale of IMPACT, not why vendors are the biggest ATTACK SURFACE. The surface exists because of trust without control.' },
      ], `eops-vendor-importance-${level}`),
    });
  }

  if ((config.questionDepth === 'operational' || config.questionDepth === 'strategic') && criticalVendors.length > 0) {
    const v = criticalVendors[0];
    questions.push({
      id: `eops-vendor-assessment-${v.id}-${level}`,
      question: `Critical vendor "${v.vendorName}" (Tier: ${v.riskTier}) has ${v.issues} open issues. Handles "${v.dataClassification}" data. Contract expires ${new Date(v.contractExpiry).toLocaleDateString()}. Last assessment: ${new Date(v.lastAssessment).toLocaleDateString()}. What is the MOST comprehensive assessment strategy?`,
      category: config.questionDepth === 'strategic' ? 'strategic' : 'analytical',
      difficulty: Math.min(maxDiff, 7),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Critical vendor assessment combines security evaluation, contract leverage, and business continuity.',
      interviewerTip: 'All options describe valid assessment activities. Tests whether they leverage contract renewal as a governance opportunity.',
      options: shuffleOptions([
        { id: 'a', label: `Initiate full reassessment triggered by ${v.issues} open issues AND approaching contract renewal: evaluate current security controls against your data classification requirements for "${v.dataClassification}" data, negotiate enhanced security SLAs and right-to-audit clauses in the renewal, and establish continuous monitoring requirements proportional to the critical tier`, isCorrect: true, explanation: 'Correct. The approaching contract renewal is a LEVERAGE opportunity to strengthen security requirements. Combining reassessment with contract negotiation maximizes governance impact.' },
        { id: 'b', label: `Focus assessment on the ${v.issues} open issues — conduct a targeted review of each issue\'s remediation status, verify compensating controls are in place, and require evidence of root cause analysis to prevent recurrence before contract renewal proceeds`, isCorrect: false, explanation: 'Targeted issue review is necessary but INSUFFICIENT. Contract renewal is the rare opportunity to strengthen baseline requirements. Focusing only on known issues misses systemic assessment of the vendor\'s overall security maturity.' },
        { id: 'c', label: `Commission an independent third-party assessment of ${v.vendorName}\'s security posture — this provides objective evaluation free from relationship bias, covers areas your internal team might not assess, and produces an artifact acceptable to regulators`, isCorrect: false, explanation: 'Third-party assessment is valuable but expensive and slow. It also doesn\'t leverage the contract renewal opportunity. Third-party reports complement but don\'t replace your own assessment aligned to YOUR risk criteria and data classification needs.' },
        { id: 'd', label: `Begin parallel evaluation of alternative vendors while conducting the assessment — reduce dependency risk by establishing at minimum one qualified alternative before contract renewal, ensuring negotiation leverage and business continuity regardless of assessment outcomes`, isCorrect: false, explanation: 'Alternative vendor evaluation is smart risk management but it\'s a contingency strategy, not an assessment approach. The question asks about assessment strategy — alternatives are part of vendor management, not vendor assessment.' },
      ], `eops-vendor-assessment-${v.id}-${level}`),
    });
  }

  return questions;
}

// ──── HR/Cultural/Behavioral Questions (generated for all roles) ────
function generateBehavioralQuestions(role: string, level: ExperienceLevel): StageQuestion[] {
  const questions: StageQuestion[] = [];
  const config = getExperienceConfig(level);
  const [minDiff, maxDiff] = config.difficultyRange;
  const roleName = role.replace(/_/g, ' ');

  questions.push({
    id: `eops-behavioral-conflict-${level}`,
    question: `During a critical incident, a senior engineer publicly dismisses your analysis as "wrong" in front of the team. Your data supports your conclusion but the engineer has 10 years more experience. How do you handle this?`,
    category: 'behavioral',
    difficulty: Math.min(maxDiff, 5),
    timeLimit: Math.round(90 * config.timeMultiplier),
    domain: 'enterprise',
    whyItMatters: 'Handling professional disagreement under pressure is a critical soft skill in security operations.',
    interviewerTip: 'All responses show professionalism. Tests assertiveness balanced with collaborative problem-solving.',
    options: shuffleOptions([
      { id: 'a', label: 'Present your evidence calmly and specifically — "I understand your perspective, and here\'s the specific data supporting my analysis: [logs/metrics/timeline]. Can we walk through both hypotheses against the evidence? The incident resolution depends on accuracy, not seniority"', isCorrect: true, explanation: 'Correct. Evidence-based assertiveness without ego: acknowledge their experience, present specific data, invite collaborative validation. This maintains professionalism while ensuring the RIGHT answer prevails over the SENIOR answer.' },
      { id: 'b', label: 'Defer to the senior engineer\'s experience in the moment to maintain team cohesion during the critical incident, then raise your analysis with the team lead privately after the incident is resolved', isCorrect: false, explanation: 'Deferring to seniority over evidence during a critical incident can lead to wrong resolution. If your data is right and you stay silent, the incident drags on. Speak up with evidence — post-incident feedback is too late if the wrong path is taken.' },
      { id: 'c', label: 'Escalate to the incident commander to arbitrate between your analysis and the senior engineer\'s position — this removes the interpersonal dynamics and puts the decision in the hands of the designated authority', isCorrect: false, explanation: 'Escalating a technical disagreement to a non-technical authority (incident commander) doesn\'t resolve it — it just adds delay. Present your evidence directly. If the IC needs to decide, they\'ll do so based on the evidence you both present.' },
      { id: 'd', label: 'Validate your analysis independently by running additional diagnostic commands or queries in real-time — let the data conclusively prove your point without directly challenging the senior engineer\'s credibility', isCorrect: false, explanation: 'Additional diagnostics during a critical incident wastes time proving a point. You already have data. Present it. Running more tests to avoid confrontation prioritizes comfort over incident resolution speed.' },
    ], `eops-behavioral-conflict-${level}`),
  });

  questions.push({
    id: `eops-behavioral-growth-${level}`,
    question: `Your interviewer asks: "Where do you see yourself in 3 years as a ${roleName}?" What response BEST demonstrates career intentionality for this role?`,
    category: 'cultural',
    difficulty: Math.min(maxDiff, 4),
    timeLimit: Math.round(90 * config.timeMultiplier),
    domain: 'enterprise',
    whyItMatters: 'Career vision aligned with organizational needs shows maturity and retention potential.',
    interviewerTip: 'All answers show ambition. Tests whether the vision aligns with organizational value creation.',
    options: shuffleOptions([
      { id: 'a', label: `I want to deepen expertise in ${roleName} while broadening into adjacent domains — specifically building capability to mentor junior team members, contribute to process improvement initiatives, and bridge the gap between technical operations and business stakeholders`, isCorrect: true, explanation: 'Correct. This shows: deepening (expertise), broadening (cross-domain), contributing (mentorship + process improvement), and connecting (business alignment). It demonstrates value creation at every level.' },
      { id: 'b', label: `I plan to obtain advanced certifications (CISSP, CISM) and transition into a management role where I can influence security strategy and budget decisions at the organizational level`, isCorrect: false, explanation: 'Certification pursuit and management ambition are fine, but it reads as credential-focused and role-climbing rather than value-creation. Interviewers prefer hearing about IMPACT over TITLE aspirations.' },
      { id: 'c', label: `I see myself becoming the subject matter expert that the organization depends on for critical decisions — the person everyone calls when things go wrong, with deep technical mastery that can\'t be easily replaced`, isCorrect: false, explanation: 'Being irreplaceable sounds good but signals key-person risk to hiring managers. Organizations want resilient teams, not single-point-of-failure heroes. Mentorship and knowledge sharing show more maturity.' },
      { id: 'd', label: `I want to transition into consulting or advisory roles — leveraging the hands-on operational experience from this role to advise multiple organizations on security best practices`, isCorrect: false, explanation: 'Honesty about consulting ambitions signals flight risk. Even if true, framing your 3-year vision as leaving the organization isn\'t strategic in an interview context.' },
    ], `eops-behavioral-growth-${level}`),
  });

  return questions;
}

// ──── Stage Assignment Logic ────
function assignToStage(question: StageQuestion, role: string, level: ExperienceLevel): InterviewStageId {
  const config = getExperienceConfig(level);
  const executiveRoles = ['ciso', 'grc_program_manager'];
  const managerRoles = ['service_owner', 'change_manager', 'compliance_officer', 'privacy_officer'];

  if (config.questionDepth === 'surface') {
    if (question.category === 'behavioral' || question.category === 'cultural') return 'hr';
    if (question.difficulty <= 2) return 'initial_panel';
    return 'team_leader';
  }

  if (config.questionDepth === 'strategic') {
    if (question.category === 'behavioral' || question.category === 'cultural') return 'hr';
    if (question.category === 'strategic' || question.category === 'leadership') return 'ciso';
    if (question.category === 'analytical') return 'manager';
    if (question.category === 'scenario') return 'team_leader';
    return 'manager';
  }

  if (question.category === 'behavioral' || question.category === 'cultural') return 'hr';
  if (question.category === 'strategic' || question.category === 'leadership') {
    if (executiveRoles.includes(role)) return 'ciso';
    return 'manager';
  }
  if (question.category === 'analytical') return 'team_leader';
  if (question.category === 'scenario') {
    if (executiveRoles.includes(role)) return 'manager';
    return 'team_leader';
  }
  return 'initial_panel';
}

// ──── Fallback question bank for stages with <5 questions ────
function generateFallbackQuestions(stage: InterviewStageId, level: ExperienceLevel, existing: number): StageQuestion[] {
  const config = getExperienceConfig(level);
  const [minDiff, maxDiff] = config.difficultyRange;
  const needed = Math.max(0, 5 - existing);
  if (needed === 0) return [];

  const fallbacks: Record<InterviewStageId, StageQuestion[]> = {
    initial_panel: [
      {
        id: `fb-ip-cia-${level}`, category: 'technical', difficulty: Math.min(maxDiff, 3),
        timeLimit: Math.round(75 * config.timeMultiplier), domain: 'enterprise',
        question: 'A ransomware attack encrypts all files on a shared drive but doesn\'t exfiltrate data. Which element of the CIA triad is PRIMARILY compromised?',
        whyItMatters: 'CIA triad classification determines incident response priority and controls selection.',
        interviewerTip: 'All three CIA elements are affected to some degree. Tests understanding of PRIMARY vs secondary impact.',
        options: shuffleOptions([
          { id: 'a', label: 'Availability — the files exist and their confidentiality is maintained (no exfiltration), but they are inaccessible to authorized users, directly impacting business operations and service delivery', isCorrect: true, explanation: 'Correct. Encryption without exfiltration primarily targets availability. The data isn\'t stolen (confidentiality preserved) or modified (integrity preserved) — it\'s made inaccessible. Modern ransomware increasingly adds exfiltration, but this scenario specifies no data theft.' },
          { id: 'b', label: 'Integrity — encryption fundamentally alters the data, rendering the original files mathematically transformed into an unusable state, which constitutes unauthorized modification of organizational data', isCorrect: false, explanation: 'Encryption transforms the file\'s accessible form but the original data still exists (encrypted). Integrity violation implies the DATA CONTENT is corrupted or falsified. Ransomware doesn\'t alter the data meaning — it restricts access. The distinction matters for response strategy.' },
          { id: 'c', label: 'Confidentiality — the ransomware operator possesses the encryption key, which means they have effective control over the data and could potentially read it, even if exfiltration hasn\'t been confirmed yet', isCorrect: false, explanation: 'Key possession doesn\'t equal data access. Symmetric encryption keys are generated locally; the attacker holds the private key to DECRYPT, not a copy of the data. Without exfiltration evidence, confidentiality isn\'t primarily compromised.' },
          { id: 'd', label: 'All three equally — ransomware is a compound attack that simultaneously denies access (availability), modifies file structure (integrity), and exposes the organization\'s security gaps (confidentiality of security posture)', isCorrect: false, explanation: 'While ransomware touches multiple aspects, the question asks for PRIMARY impact. "All three equally" avoids analysis. The specified scenario (no exfiltration) makes availability the clear primary impact.' },
        ], `fb-ip-cia-${level}`),
      },
      {
        id: `fb-ip-netsec-${level}`, category: 'technical', difficulty: Math.min(maxDiff, 4),
        timeLimit: Math.round(75 * config.timeMultiplier), domain: 'enterprise',
        question: 'Your IDS alerts on traffic to a known malicious IP. The firewall shows the connection was blocked. Should you still investigate?',
        whyItMatters: 'Blocked traffic still indicates compromise attempt or existing infection trying to beacon.',
        interviewerTip: 'Tests whether they understand that blocked outbound = something inside tried to connect.',
        options: shuffleOptions([
          { id: 'a', label: 'Yes — blocked outbound traffic to a malicious IP means something INSIDE the network initiated the connection. The firewall prevented communication, but the source host may be compromised and will retry or find alternative C2 channels', isCorrect: true, explanation: 'Correct. Blocked doesn\'t mean safe. An internal host attempted malicious communication — investigate the source host for compromise indicators. The block prevented THIS communication; the attacker will try again.' },
          { id: 'b', label: 'No — the firewall successfully prevented the connection, which means the security controls are working as designed. Document the blocked attempt for trend analysis and update IDS signatures if needed', isCorrect: false, explanation: 'Controls working doesn\'t mean threat is neutralized. The source host is potentially compromised. Blocked egress is a SYMPTOM of infection, not proof that the threat is contained.' },
          { id: 'c', label: 'Only if the blocked connection attempts are recurring — a single blocked attempt could be a false positive from an ad tracker or CDN that shares IP space with known malicious infrastructure', isCorrect: false, explanation: 'Single attempts to known malicious IPs warrant investigation. Waiting for recurrence gives the attacker time to find alternative channels. False positive assessment happens DURING investigation, not as a reason to skip it.' },
          { id: 'd', label: 'Escalate to the threat intelligence team to confirm the IP reputation before investigating — the IDS signature might be outdated and the IP may have been reassigned to legitimate infrastructure since the last feed update', isCorrect: false, explanation: 'TI verification is part of investigation but shouldn\'t PRECEDE it. Begin host investigation immediately while TI validates the IOC in parallel. Sequential gatekeeping delays response.' },
        ], `fb-ip-netsec-${level}`),
      },
      {
        id: `fb-ip-logs-${level}`, category: 'technical', difficulty: Math.min(maxDiff, 4),
        timeLimit: Math.round(60 * config.timeMultiplier), domain: 'enterprise',
        question: 'Which log source provides the MOST valuable context for investigating a suspected lateral movement incident?',
        whyItMatters: 'Lateral movement detection requires authentication-focused log analysis.',
        interviewerTip: 'All are valid log sources for security investigation. Tests understanding of lateral movement patterns.',
        options: shuffleOptions([
          { id: 'a', label: 'Windows Security Event Logs (4624/4625/4648/4672) — they capture authentication events including logon type, source IP, target account, and privilege escalation, directly revealing the lateral movement path through the network', isCorrect: true, explanation: 'Correct. Lateral movement fundamentally involves AUTHENTICATION on target systems. Windows Security logs capture exactly this: who logged in, from where, how (logon type), and with what privileges. This is the primary evidence trail.' },
          { id: 'b', label: 'Network flow data (NetFlow/IPFIX) — captures all network connections between internal hosts, revealing unexpected communication patterns, new connections to servers that a workstation shouldn\'t be accessing, and data transfer volumes', isCorrect: false, explanation: 'NetFlow shows THAT connections happened but not WHO authenticated or WHAT was done. It\'s valuable for detecting anomalous patterns but lacks the authentication context needed to confirm lateral movement vs legitimate traffic.' },
          { id: 'c', label: 'EDR telemetry — records process execution, file access, and command-line activity on endpoints, capturing the attacker\'s tools (PsExec, WMI, PowerShell) and techniques used for moving between systems', isCorrect: false, explanation: 'EDR captures endpoint behavior excellently but only on instrumented hosts. If an attacker moves to a system without EDR, you lose visibility. Authentication logs exist on ALL Windows systems by default, providing baseline coverage.' },
          { id: 'd', label: 'DNS query logs — lateral movement tools often resolve internal hostnames before connecting, and unusual DNS patterns (queries for many internal hosts from a single workstation) indicate reconnaissance preceding lateral movement', isCorrect: false, explanation: 'DNS logs can indicate reconnaissance but not the movement itself. An attacker resolving hostnames might not move laterally (just scanning), while movement via IP addresses wouldn\'t appear in DNS at all.' },
        ], `fb-ip-logs-${level}`),
      },
      {
        id: `fb-ip-phishing-${level}`, category: 'scenario', difficulty: Math.min(maxDiff, 4),
        timeLimit: Math.round(75 * config.timeMultiplier), domain: 'enterprise',
        question: 'Five users report receiving identical phishing emails with a malicious attachment. Two users opened the attachment. What determines your investigation PRIORITY order?',
        whyItMatters: 'Phishing response requires systematic containment before investigation.',
        interviewerTip: 'All options are valid response steps. Tests prioritization under active compromise conditions.',
        options: shuffleOptions([
          { id: 'a', label: 'Priority 1: Contain the two compromised endpoints (isolate/disable accounts). Priority 2: Block the attachment hash and sender domain at mail gateway. Priority 3: Search for additional recipients organization-wide. Priority 4: Forensic analysis of the payload', isCorrect: true, explanation: 'Correct. Containment → Block spread → Scope assessment → Forensics. The two endpoints that opened the attachment are potentially compromised NOW. Contain first, then prevent more infections, then scope, then analyze.' },
          { id: 'b', label: 'Priority 1: Analyze the malicious attachment in a sandbox to understand its capabilities. Priority 2: Based on sandbox results, determine the appropriate containment strategy. Priority 3: Block the attack vector. Priority 4: Assess the scope of exposure', isCorrect: false, explanation: 'Analysis-first delays containment. While understanding the payload is important, two endpoints are potentially compromised RIGHT NOW. Contain immediately, analyze in parallel. You don\'t need to know what the malware does to isolate an endpoint.' },
          { id: 'c', label: 'Priority 1: Block the sender domain and attachment hash at the email gateway to prevent more users from receiving the phishing email. Priority 2: Identify all recipients. Priority 3: Investigate the two endpoints. Priority 4: User awareness notification', isCorrect: false, explanation: 'Blocking the vector first prevents NEW infections but the two already-compromised endpoints remain active threats. They could be exfiltrating data or moving laterally while you\'re configuring email filters. Containment of known compromises comes first.' },
          { id: 'd', label: 'Priority 1: Send organization-wide alert warning all users about the phishing campaign. Priority 2: Isolate the two affected endpoints. Priority 3: Submit the attachment to threat intelligence platforms. Priority 4: Update email filtering rules', isCorrect: false, explanation: 'Mass alerts take time to draft and distribute. Meanwhile, compromised endpoints are active threats. Containment must precede communication. Also, mass alerts can tip off an attacker if they\'re monitoring the target organization.' },
        ], `fb-ip-phishing-${level}`),
      },
      {
        id: `fb-ip-siem-${level}`, category: 'technical', difficulty: Math.min(maxDiff, 4),
        timeLimit: Math.round(60 * config.timeMultiplier), domain: 'enterprise',
        question: 'Your SIEM generates 500+ alerts daily but the team can only investigate 50. What is the MOST effective approach to manage this alert volume?',
        whyItMatters: 'Alert fatigue is the number one operational challenge in SOCs worldwide.',
        interviewerTip: 'All options address alert volume. Tests whether they focus on quality improvement vs quantity management.',
        options: shuffleOptions([
          { id: 'a', label: 'Implement alert tuning: analyze the 450 uninvestigated alerts for patterns, suppress confirmed false positives with documented justification, create correlation rules that combine related alerts into cases, and establish tiered auto-disposition for known-benign patterns', isCorrect: true, explanation: 'Correct. Alert tuning addresses the ROOT CAUSE of volume: too many low-value alerts. Correlation, suppression, and auto-disposition reduce noise while maintaining detection capability. This is operationally sustainable.' },
          { id: 'b', label: 'Prioritize by severity and investigate only Critical/High alerts — Medium and Low alerts can be auto-closed with periodic sampling audits to verify no significant threats are being missed', isCorrect: false, explanation: 'Severity-based filtering misses sophisticated attacks that generate low-severity individual alerts but form a kill chain. APTs specifically operate below high-severity thresholds. Auto-closing by severity creates blind spots.' },
          { id: 'c', label: 'Deploy SOAR automation to auto-investigate and auto-remediate common alert types — this scales investigation capacity without increasing headcount by automating repetitive triage workflows', isCorrect: false, explanation: 'SOAR is valuable but automating on top of noisy alerts automates responses to false positives. Fix the alert quality FIRST (tuning), then automate the tuned alerts. SOAR amplifies quality — good or bad.' },
          { id: 'd', label: 'Increase the team size proportionally — if 50 analysts can handle 50 alerts per day, staffing to 500 analysts resolves the capacity gap. Present a business case based on risk of uninvestigated alerts', isCorrect: false, explanation: 'Staffing 10x for an alert volume problem is neither financially viable nor effective. If 90% of alerts are false positives, you\'re hiring 450 people to chase noise. Reduce the noise first, then right-size the team.' },
        ], `fb-ip-siem-${level}`),
      },
    ],
    team_leader: [
      {
        id: `fb-tl-mentoring-${level}`, category: 'scenario', difficulty: Math.min(maxDiff, 5),
        timeLimit: Math.round(90 * config.timeMultiplier), domain: 'enterprise',
        question: 'A junior analyst consistently escalates incidents to L2 that should be resolved at L1. This is increasing L2 workload by 30%. As team leader, what is the MOST effective intervention?',
        whyItMatters: 'Over-escalation is a symptom of training gaps, not laziness. Treatment determines team development.',
        interviewerTip: 'All options address the problem. Tests people management philosophy — punitive vs developmental.',
        options: shuffleOptions([
          { id: 'a', label: 'Review the escalated tickets to identify PATTERN — is it a specific incident category, technology, or decision type they\'re uncomfortable with? Then provide targeted knowledge transfer sessions on those specific gaps, with supervised handling of the next 5 similar incidents before solo triage', isCorrect: true, explanation: 'Correct. Pattern analysis → targeted training → supervised practice. This addresses root cause (knowledge gap) with specific remediation (not generic training) and verification (supervised handling).' },
          { id: 'b', label: 'Implement mandatory escalation justification — require the L1 analyst to document attempted resolution steps and specific reason for escalation in a structured template before L2 accepts the handoff', isCorrect: false, explanation: 'Documentation requirements add process friction but don\'t build capability. The analyst might dutifully fill templates while still lacking the knowledge to resolve. Process gates without training create frustration, not competence.' },
          { id: 'c', label: 'Pair the junior analyst with a strong L1 peer for buddy-system triage — observational learning from a competent peer is more effective than formal training for building operational judgment', isCorrect: false, explanation: 'Peer pairing is good for general development but doesn\'t address specific gaps. If the junior analyst is weak on network incidents specifically, a buddy who handles those automatically doesn\'t build the junior\'s skill — it masks it.' },
          { id: 'd', label: 'Set clear KPI targets for escalation rate and include them in performance reviews — making escalation rate a measured metric creates accountability and self-correction incentive for the analyst', isCorrect: false, explanation: 'KPI-driven accountability without training creates perverse incentives. The analyst might stop escalating legitimate cases to hit their numbers, creating missed incidents. Fix the skill gap, then measure.' },
        ], `fb-tl-mentoring-${level}`),
      },
    ],
    manager: [
      {
        id: `fb-mgr-metrics-${level}`, category: 'analytical', difficulty: Math.min(maxDiff, 6),
        timeLimit: Math.round(90 * config.timeMultiplier), domain: 'enterprise',
        question: 'You\'re preparing the monthly SOC performance report. MTTR improved 20% but customer satisfaction dropped. What does this MOST likely indicate?',
        whyItMatters: 'Metrics without context tell incomplete stories. Operational leaders must interpret data holistically.',
        interviewerTip: 'All options are plausible explanations. Tests analytical thinking about metric relationships.',
        options: shuffleOptions([
          { id: 'a', label: 'The team is resolving incidents faster by applying quick fixes without proper root cause analysis — reducing MTTR but creating recurring incidents that frustrate users with the same problems appearing repeatedly', isCorrect: true, explanation: 'Correct. Faster resolution with declining satisfaction typically means symptom treatment over root cause resolution. MTTR measures speed, not quality. Recurrence rate is the missing metric that would confirm this diagnosis.' },
          { id: 'b', label: 'Communication quality has declined — incidents are being resolved technically but users aren\'t being informed of status, resolution, or preventive actions, creating a perception of poor service despite good technical execution', isCorrect: false, explanation: 'Communication gaps can reduce satisfaction but wouldn\'t systematically coincide with MTTR improvement. If communication declined, you\'d see it in SLA compliance for updates, not correlated with faster resolution.' },
          { id: 'c', label: 'The team is auto-closing low-priority incidents without user confirmation — artificially improving MTTR while users discover their issues weren\'t actually resolved when they check status', isCorrect: false, explanation: 'Auto-closure fraud is possible but extreme. It would also show in reopened ticket rates. The more common explanation is quality erosion from speed optimization, not deliberate metric manipulation.' },
          { id: 'd', label: 'Rising incident volume is overwhelming the team — they\'re triaging faster (lower MTTR) but deprioritizing user experience to keep up with the queue, leading to terse communications and skipped user follow-ups', isCorrect: false, explanation: 'Volume pressure is plausible but if the team is overwhelmed, MTTR typically increases, not decreases. Faster resolution during high volume suggests process shortcuts, which leads back to option A\'s root cause analysis gap.' },
        ], `fb-mgr-metrics-${level}`),
      },
    ],
    ciso: [
      {
        id: `fb-ciso-board-${level}`, category: 'strategic', difficulty: Math.min(maxDiff, 8),
        timeLimit: Math.round(120 * config.timeMultiplier), domain: 'enterprise',
        question: 'The board asks: "Are we secure?" How do you frame your response to be both honest and actionable?',
        whyItMatters: 'Board communication is the highest-leverage skill for security leaders.',
        interviewerTip: 'All responses attempt honesty. Tests executive communication maturity.',
        options: shuffleOptions([
          { id: 'a', label: '"Security is a risk management discipline, not a binary state. Here\'s our current risk posture against our defined appetite: [KRI dashboard]. We\'re within tolerance on 7 of 9 key risk indicators. The two elevated areas — third-party risk and patch compliance — have funded remediation plans with projected return to tolerance by Q3. Our investment is producing measurable risk reduction."', isCorrect: true, explanation: 'Correct. This reframes the question from binary to measurable, presents specific data, acknowledges gaps with remediation timelines, and ties security investment to risk reduction. This is executive-level communication.' },
          { id: 'b', label: '"No organization is 100% secure, but we have implemented comprehensive controls aligned with NIST CSF across all five functions. Our last audit showed 94% control implementation. I\'m confident in our security program\'s maturity."', isCorrect: false, explanation: 'Technically accurate but too generic. "94% control implementation" doesn\'t tell the board about RISK. Controls exist but are they effective? What about the 6%? Boards need risk language, not control counting.' },
          { id: 'c', label: '"I\'d like to walk you through our threat landscape briefing — here are the top 10 threats facing our industry, our specific exposure to each, and the controls we have in place. This gives you a threat-informed view of our security posture."', isCorrect: false, explanation: 'Threat landscape briefings are informative but don\'t answer the board\'s question about organizational risk posture. Boards want to know "are WE ok?" not "what\'s happening out there?" Start with your posture, reference threats as context.' },
          { id: 'd', label: '"We passed our SOC 2 Type II audit with zero findings, maintained PCI DSS compliance, and have had no material breaches in 24 months. By industry standards, our security program is performing above average."', isCorrect: false, explanation: 'Compliance achievements are backward-looking. Passing audits doesn\'t predict future security. Equifax was PCI compliant before their breach. Boards need forward-looking risk indicators, not compliance report cards.' },
        ], `fb-ciso-board-${level}`),
      },
    ],
    hr: [
      {
        id: `fb-hr-pressure-${level}`, category: 'behavioral', difficulty: Math.min(maxDiff, 5),
        timeLimit: Math.round(90 * config.timeMultiplier), domain: 'enterprise',
        question: 'Describe a time you made a wrong decision during a security incident. How did you handle the aftermath?',
        whyItMatters: 'Self-awareness and error recovery demonstrate professional maturity.',
        interviewerTip: 'Tests vulnerability and growth mindset. Candidates who "never made mistakes" are red flags.',
        options: shuffleOptions([
          { id: 'a', label: 'Share a specific example with honest accountability: "I initially misclassified a P1 as P3 because I focused on the surface symptom. When the impact became clear 20 minutes later, I immediately escalated, briefed my manager on my error, and proposed a triage checklist that prevents similar misclassification — which the team adopted"', isCorrect: true, explanation: 'Correct. Specific example + honest accountability + corrective action + team improvement. This demonstrates: ability to admit error, rapid course correction, systemic thinking (created a process fix), and team contribution (others adopted it).' },
          { id: 'b', label: '"I once approved a change that caused a brief outage, but I immediately rolled it back using the documented backout plan, so the impact was minimal. It taught me to always verify change dependencies more thoroughly"', isCorrect: false, explanation: 'This is safe and generic. The rollback was procedure, not personal judgment. And "verify more thoroughly" is a vague takeaway. Strong answers show specific process improvements created from the failure, not just personal resolution to "try harder."' },
          { id: 'c', label: '"In my experience, I\'ve been fortunate to avoid significant errors by always following documented procedures and escalating when uncertain. I believe following process is the best way to prevent mistakes in security operations"', isCorrect: false, explanation: 'Claiming zero significant errors is either dishonest or indicates insufficient scope of responsibility. Interviewers interpret this as lack of self-awareness or unwillingness to take ownership of decisions.' },
          { id: 'd', label: '"I once spent 45 minutes investigating a false positive while a real alert was queuing. I learned to time-box investigations and always check the queue between deep-dives to maintain situational awareness"', isCorrect: false, explanation: 'Decent example but the takeaway (time-boxing) is personal workflow, not team improvement. The strongest answers show how individual failures led to systemic team improvements, not just personal habit changes.' },
        ], `fb-hr-pressure-${level}`),
      },
    ],
  };

  const available = fallbacks[stage] || [];
  return available.slice(0, needed);
}

// ──── Main Hook ────
export interface EOPSInterviewContext {
  questions: StageQuestion[];
  questionsByStage: Record<InterviewStageId, StageQuestion[]>;
  totalQuestions: number;
  roleName: string;
  environment: string;
  liveStats: {
    openIncidents: number;
    criticalVulns: number;
    highRisks: number;
    pendingChanges: number;
    slaBreaches: number;
    openFindings: number;
  };
}

export function useEOPSInterviewQuestions(
  experienceLevel: ExperienceLevel = 'junior',
  careerRoleDomains?: string[],
  careerRoleName?: string,
  careerRoleId?: string,
): EOPSInterviewContext {
  const {
    currentRole, currentEnvironment,
    incidents, changeRequests, risks, auditFindings,
    vulnerabilities, complianceCases, vendorRisks, configurationItems,
  } = useEnterprise();

  return useMemo(() => {
    const allQuestions: StageQuestion[] = [];
    const domains = careerRoleDomains || ROLE_DOMAINS[currentRole] || ['itsm'];
    const effectiveRole = careerRoleName || currentRole;

    // ═══ PRIORITY 1: Role-specific dynamic questions (unique per career role) ═══
    if (careerRoleId) {
      const enterpriseState = {
        incidents, vulnerabilities, risks, changeRequests,
        auditFindings, vendorRisks, configurationItems,
      };
      const roleQuestions = generateRoleSpecificQuestions(careerRoleId, experienceLevel, enterpriseState);
      allQuestions.push(...roleQuestions);
    }

    // ═══ PRIORITY 2: Domain-matched contextual questions (from enterprise state) ═══
    if (domains.some(d => ['itsm', 'incident_triage', 'incident_response', 'soc', 'cross_team', 'basic_tickets'].includes(d))) {
      allQuestions.push(...generateIncidentQuestions(incidents, effectiveRole, experienceLevel));
    }

    if (domains.some(d => ['soc', 'siem', 'threat_detection', 'incident_response', 'itsm'].includes(d))) {
      allQuestions.push(...generateVulnerabilityQuestions(vulnerabilities, configurationItems, experienceLevel));
    }

    if (domains.some(d => ['grc', 'risk_management', 'audit', 'compliance', 'regulatory', 'risk_awareness', 'privacy'].includes(d))) {
      allQuestions.push(...generateRiskQuestions(risks, auditFindings, experienceLevel));
    }

    if (domains.some(d => ['change_management', 'cab', 'itsm', 'cross_team'].includes(d))) {
      allQuestions.push(...generateChangeQuestions(changeRequests, experienceLevel));
    }

    if (domains.some(d => ['vendor_risk', 'third_party', 'grc'].includes(d))) {
      allQuestions.push(...generateVendorRiskQuestions(vendorRisks, experienceLevel));
    }

    // Always add behavioral/HR questions
    allQuestions.push(...generateBehavioralQuestions(effectiveRole, experienceLevel));

    // ═══ Deduplicate by question ID ═══
    const seen = new Set<string>();
    const uniqueQuestions = allQuestions.filter(q => {
      if (seen.has(q.id)) return false;
      seen.add(q.id);
      return true;
    });

    const questionsByStage: Record<InterviewStageId, StageQuestion[]> = {
      initial_panel: [], team_leader: [], manager: [], ciso: [], hr: [],
    };

    uniqueQuestions.forEach(q => {
      const stage = assignToStage(q, effectiveRole, experienceLevel);
      questionsByStage[stage].push(q);
    });

    // Ensure minimum 5 questions per stage (add fallbacks)
    const stages: InterviewStageId[] = ['initial_panel', 'team_leader', 'manager', 'ciso', 'hr'];
    stages.forEach(stage => {
      if (questionsByStage[stage].length < 5) {
        const needed = 5 - questionsByStage[stage].length;
        const fallbacks = generateFallbackQuestions(stage, experienceLevel, needed);
        questionsByStage[stage].push(...fallbacks);
      }
    });

    const finalQuestions = Object.values(questionsByStage).flat();
    const displayName = careerRoleName || currentRole.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

    return {
      questions: finalQuestions,
      questionsByStage,
      totalQuestions: finalQuestions.length,
      roleName: displayName,
      environment: currentEnvironment,
      liveStats: {
        openIncidents: incidents.filter(i => i.state !== 'closed' && i.state !== 'resolved').length,
        criticalVulns: vulnerabilities.filter(v => v.severity === 'critical' && v.status !== 'closed').length,
        highRisks: risks.filter(r => r.riskScore >= 15 && r.status !== 'closed').length,
        pendingChanges: changeRequests.filter(c => c.approvalStatus === 'pending').length,
        slaBreaches: incidents.filter(i => i.slaBreached).length,
        openFindings: auditFindings.filter(f => f.status === 'open').length,
      },
    };
  }, [currentRole, currentEnvironment, experienceLevel, careerRoleDomains, careerRoleName, careerRoleId, incidents, changeRequests, risks, auditFindings, vulnerabilities, vendorRisks, configurationItems]);
}
