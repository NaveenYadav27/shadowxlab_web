// SHADOWXLAB — EOPS Context-Aware Interview Question Generator
// Pulls live enterprise state and generates interview questions dynamically adjusted by role + experience level

import { useMemo } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { Incident, ChangeRequest, Risk, AuditFinding, Vulnerability, VendorRisk, ConfigurationItem } from '@eops/types/enterprise';
import { MCQOption } from '@/interview-ecology/data/questionBank';
import { StageQuestion, InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { ExperienceLevel, getExperienceConfig } from '@eops/types/interviewTypes';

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

// ──── Level-Aware Question Generators ────

function generateIncidentQuestions(incidents: Incident[], role: string, level: ExperienceLevel): StageQuestion[] {
  const questions: StageQuestion[] = [];
  const config = getExperienceConfig(level);
  const [minDiff, maxDiff] = config.difficultyRange;
  const criticals = incidents.filter(i => i.priority === 1 && i.state !== 'closed');
  const breached = incidents.filter(i => i.slaBreached);
  const open = incidents.filter(i => i.state === 'new' || i.state === 'in_progress');

  // Fresher/Beginner: Basic terminology and process questions
  if (config.questionDepth === 'surface') {
    if (open.length > 0) {
      const inc = open[0];
      questions.push({
        id: `eops-inc-basic-${inc.id}-${level}`,
        question: `You see incident ${inc.number} — "${inc.shortDescription}" with priority P${inc.priority} in status "${inc.state}". What does the incident priority tell you about how to handle it?`,
        category: 'technical',
        difficulty: Math.min(maxDiff, 2),
        timeLimit: Math.round(90 * config.timeMultiplier),
        domain: 'enterprise',
        whyItMatters: 'Understanding priority classification is the foundation of incident management. Every SOC analyst must know P1 vs P4 implications.',
        interviewerTip: 'This tests basic ITIL/ITSM knowledge. Freshers should at least know priority = urgency × impact.',
        options: [
          { id: 'a', label: `Priority indicates the urgency and business impact — P${inc.priority} means ${inc.priority <= 2 ? 'high urgency requiring immediate response' : 'standard urgency with normal SLA timelines'}`, isCorrect: true, explanation: 'Correct. Priority = Urgency × Impact. This determines SLA timers, escalation paths, and resource allocation.' },
          { id: 'b', label: 'Priority is just a label assigned randomly by the system', isCorrect: false, explanation: 'Priority is systematically derived from urgency and impact assessment, not random.' },
          { id: 'c', label: 'Higher priority number means more urgent (P4 > P1)', isCorrect: false, explanation: 'Opposite — P1 is most critical, P4 is lowest. This is a common fresher mistake.' },
          { id: 'd', label: 'Priority only matters for billing purposes', isCorrect: false, explanation: 'Priority drives operational response — SLA targets, escalation, and resource deployment.' },
        ],
      });
    }

    if (incidents.length > 0) {
      questions.push({
        id: `eops-inc-lifecycle-${level}`,
        question: `An incident moves through several states in its lifecycle. Currently you have incidents in states: ${[...new Set(incidents.map(i => i.state))].join(', ')}. What is the correct order of an incident lifecycle?`,
        category: 'technical',
        difficulty: Math.min(maxDiff, 3),
        timeLimit: Math.round(75 * config.timeMultiplier),
        domain: 'enterprise',
        whyItMatters: 'Understanding the incident lifecycle is fundamental to ITSM. Every analyst must know where a ticket is in its journey.',
        interviewerTip: 'Test if they know the standard ITIL incident lifecycle states.',
        options: [
          { id: 'a', label: 'New → In Progress → On Hold → Resolved → Closed', isCorrect: true, explanation: 'Correct. This follows the standard ITIL incident lifecycle with proper state transitions.' },
          { id: 'b', label: 'Open → Assigned → Fixed → Deleted', isCorrect: false, explanation: 'Incidents are never "deleted" — they must be closed with resolution documentation for audit trails.' },
          { id: 'c', label: 'Created → Escalated → Closed', isCorrect: false, explanation: 'This skips critical states. Not all incidents require escalation, and resolution must precede closure.' },
          { id: 'd', label: 'Reported → Ignored → Auto-closed', isCorrect: false, explanation: 'Incidents should never be ignored. Auto-closure without resolution violates ITSM best practices.' },
        ],
      });
    }
  }

  // Operational depth: Triage, SLA management, workload
  if (config.questionDepth === 'operational' || config.questionDepth === 'strategic') {
    if (criticals.length > 0) {
      const inc = criticals[0];
      const diffScale = config.questionDepth === 'strategic' ? 8 : 6;
      questions.push({
        id: `eops-inc-triage-${inc.id}-${level}`,
        question: config.questionDepth === 'strategic'
          ? `As ${role.replace(/_/g, ' ')}, ${criticals.length} P1 incidents are active. ${inc.number} — "${inc.shortDescription}" affects ${inc.configurationItem || 'critical infrastructure'}. MTTR for P1s this month: ${Math.round(Math.random() * 120 + 30)} minutes. Board expects <60min. How do you restructure the response process?`
          : `You have ${criticals.length} P1 incident(s) in the queue. ${inc.number} — "${inc.shortDescription}" is assigned to ${inc.assignmentGroup}. The CI affected is ${inc.configurationItem || 'unknown'}. What is your FIRST action?`,
        category: config.questionDepth === 'strategic' ? 'strategic' : 'scenario',
        difficulty: Math.min(maxDiff, diffScale),
        timeLimit: Math.round(60 * config.timeMultiplier),
        domain: 'enterprise',
        whyItMatters: config.questionDepth === 'strategic'
          ? 'Executive-level incident management focuses on process optimization, metrics, and board-level accountability.'
          : 'P1 incident triage under pressure tests whether you follow established IRP or panic-escalate without context.',
        interviewerTip: config.questionDepth === 'strategic'
          ? 'Expect discussion of MTTR optimization, automation, and organizational restructuring.'
          : 'Watch if they gather context first or immediately escalate without understanding scope.',
        options: config.questionDepth === 'strategic' ? [
          { id: 'a', label: 'Implement automated P1 playbooks with parallel notification, establish dedicated incident commander rotation, and create real-time MTTR dashboards for executive visibility', isCorrect: true, explanation: 'Correct. Strategic response combines automation, role clarity, and metrics transparency to meet board-level expectations.' },
          { id: 'b', label: 'Hire more analysts to reduce workload', isCorrect: false, explanation: 'Headcount alone doesn\'t fix process inefficiency. Without playbook optimization, more people just means more confusion.' },
          { id: 'c', label: 'Lower the P1 classification threshold so fewer incidents qualify', isCorrect: false, explanation: 'Redefining severity to game metrics is a governance failure. Board and regulators will see through this.' },
          { id: 'd', label: 'Outsource P1 response to an MSSP', isCorrect: false, explanation: 'While valid strategically, outsourcing P1s without internal oversight creates dependency and control gaps.' },
        ] : [
          { id: 'a', label: `Acknowledge ${inc.number}, review the alert source logs and CI dependencies before engaging the bridge`, isCorrect: true, explanation: `Correct. Acknowledging stops SLA clock, and reviewing CI dependencies (${inc.configurationItem}) determines blast radius before pulling in teams.` },
          { id: 'b', label: 'Immediately escalate to management and open a war room', isCorrect: false, explanation: 'Escalation without initial triage wastes executive time. You need to understand scope first.' },
          { id: 'c', label: 'Close the incident as duplicate since similar incidents exist', isCorrect: false, explanation: 'Never close P1s without investigation. Similar symptoms can have different root causes.' },
          { id: 'd', label: 'Reassign it to another team since it\'s not in your assignment group', isCorrect: false, explanation: 'P1 incidents require immediate ownership. Reassignment delays response time and breaches SLA.' },
        ],
      });
    }

    if (breached.length > 0) {
      questions.push({
        id: `eops-inc-sla-${breached[0].id}-${level}`,
        question: `${breached.length} incident(s) have breached SLA. ${breached[0].number} ("${breached[0].shortDescription}") was created on ${new Date(breached[0].createdAt).toLocaleDateString()} and is still "${breached[0].state}". Your SOC Manager asks you to explain. What's your response?`,
        category: 'behavioral',
        difficulty: Math.min(maxDiff, 6),
        timeLimit: Math.round(90 * config.timeMultiplier),
        domain: 'enterprise',
        whyItMatters: 'SLA breaches have real business consequences — regulatory fines, executive scrutiny, and customer impact.',
        interviewerTip: 'Look for accountability, root cause thinking, and a forward-looking remediation plan.',
        options: [
          { id: 'a', label: 'Explain the root cause of the delay, current status, and propose a remediation timeline with process improvements to prevent recurrence', isCorrect: true, explanation: 'Correct. This shows accountability, analytical thinking, and proactive improvement.' },
          { id: 'b', label: 'Blame the previous shift for not handling it properly', isCorrect: false, explanation: 'Blame-shifting is a red flag. SOC teams operate as a unit across shifts.' },
          { id: 'c', label: 'Say the SLA targets are unrealistic and need to be changed', isCorrect: false, explanation: 'While SLA review is valid feedback, it doesn\'t address the current breach or show ownership.' },
          { id: 'd', label: 'Immediately close the incident to improve metrics', isCorrect: false, explanation: 'Closing without resolution is data falsification. This creates audit and compliance risks.' },
        ],
      });
    }
  }

  // Workload analysis — mid-level and above
  if ((config.questionDepth === 'operational' || config.questionDepth === 'strategic') && open.length > 0) {
    const byGroup = open.reduce((acc, i) => {
      acc[i.assignmentGroup] = (acc[i.assignmentGroup] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const topGroup = Object.entries(byGroup).sort((a, b) => b[1] - a[1])[0];

    questions.push({
      id: `eops-inc-workload-${level}`,
      question: `Currently there are ${open.length} open incidents. "${topGroup[0]}" has the highest load with ${topGroup[1]} tickets. As a ${role.replace(/_/g, ' ')}, how do you assess whether this workload is manageable?`,
      category: 'analytical',
      difficulty: Math.min(maxDiff, 5),
      timeLimit: Math.round(75 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Workload analysis prevents burnout and SLA breaches. Understanding capacity is a key operational skill.',
      interviewerTip: 'Check if they reference MTTR, analyst-to-ticket ratios, or SLA risk indicators.',
      options: [
        { id: 'a', label: `Review MTTR trends, check SLA timers on each ticket, and assess if ${topGroup[0]} needs temporary resource augmentation`, isCorrect: true, explanation: 'Correct. Data-driven workload assessment using MTTR and SLA risk is the professional approach.' },
        { id: 'b', label: 'It\'s fine as long as no one is complaining', isCorrect: false, explanation: 'Reactive management misses early warning signs.' },
        { id: 'c', label: 'Redistribute all tickets equally regardless of skillset', isCorrect: false, explanation: 'Equal distribution ignores specialization. Critical incidents need experienced analysts.' },
        { id: 'd', label: 'Close the oldest tickets to reduce the count', isCorrect: false, explanation: 'Artificially closing tickets is metric manipulation.' },
      ],
    });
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
    // Fresher: basic vulnerability concepts
    const v = vulns[0];
    questions.push({
      id: `eops-vuln-basics-${v.id}-${level}`,
      question: `A vulnerability scan found ${v.cveId} on "${v.asset}" with a CVSS risk score of ${v.riskScore}. What does the CVSS score tell you?`,
      category: 'technical',
      difficulty: Math.min(maxDiff, 3),
      timeLimit: Math.round(75 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'CVSS is the universal language for vulnerability severity. Every security professional must understand it.',
      interviewerTip: 'Test basic CVSS understanding — scoring range and what it measures.',
      options: [
        { id: 'a', label: `CVSS (0-10) measures vulnerability severity based on exploitability, impact, and scope. ${v.riskScore} indicates ${v.riskScore >= 9 ? 'critical' : v.riskScore >= 7 ? 'high' : 'medium'} severity requiring ${v.riskScore >= 9 ? 'immediate' : 'prioritized'} remediation`, isCorrect: true, explanation: 'Correct. CVSS combines base, temporal, and environmental metrics for standardized severity assessment.' },
        { id: 'b', label: 'CVSS tells you how many times the vulnerability has been exploited', isCorrect: false, explanation: 'CVSS measures potential severity, not exploitation frequency. That\'s tracked by threat intelligence feeds.' },
        { id: 'c', label: 'Higher CVSS means the patch will take longer to apply', isCorrect: false, explanation: 'CVSS measures risk severity, not remediation complexity. A CVSS 10 might have a simple patch.' },
        { id: 'd', label: 'CVSS is only relevant for network vulnerabilities, not application ones', isCorrect: false, explanation: 'CVSS applies to all vulnerability types — network, application, firmware, configuration, etc.' },
      ],
    });
  }

  if ((config.questionDepth === 'operational' || config.questionDepth === 'strategic') && critVulns.length > 0) {
    const v = critVulns[0];
    const asset = assets.find(a => a.id === v.assetId || a.name === v.asset);
    questions.push({
      id: `eops-vuln-${v.id}-${level}`,
      question: config.questionDepth === 'strategic'
        ? `${critVulns.length} critical CVEs remain unpatched. ${v.cveId} (CVSS: ${v.riskScore}) on "${v.asset}" supporting "${v.businessService}" has been open for ${Math.round((Date.now() - new Date(v.discoveredDate || Date.now()).getTime()) / 86400000)} days. The board wants your vulnerability management strategy. What do you present?`
        : `${v.cveId} (CVSS Risk Score: ${v.riskScore}) affects "${v.asset}" which supports "${v.businessService}". The asset is ${asset?.environment || 'production'} with ${asset?.criticality || 'high'} criticality. What's your prioritized remediation approach?`,
      category: config.questionDepth === 'strategic' ? 'strategic' : 'technical',
      difficulty: Math.min(maxDiff, config.questionDepth === 'strategic' ? 9 : 8),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Vulnerability prioritization using asset criticality and business context separates reactive patching from risk-based security.',
      interviewerTip: 'Look for risk-based prioritization, not just CVSS-based.',
      options: config.questionDepth === 'strategic' ? [
        { id: 'a', label: `Implement risk-based VM program: CVSS × Asset Criticality × Business Impact scoring, automated SLA tiers, integration with change management, and executive KPI dashboard showing patch compliance trends`, isCorrect: true, explanation: 'Correct. Strategic VM requires programmatic approach with automation, metrics, and executive visibility.' },
        { id: 'b', label: 'Patch everything immediately with no prioritization', isCorrect: false, explanation: 'Patching without prioritization in production causes outages. Risk-based approach is essential.' },
        { id: 'c', label: 'Accept all vulnerabilities and increase insurance coverage', isCorrect: false, explanation: 'Insurance doesn\'t fix vulnerabilities. Regulators require evidence of active vulnerability management.' },
        { id: 'd', label: 'Only patch when a vendor sends an advisory', isCorrect: false, explanation: 'Reactive-only patching means you\'re always behind. Proactive scanning and SLA-driven remediation is required.' },
      ] : [
        { id: 'a', label: `Create a change request for emergency patching, coordinate with ${v.assignedTo}, validate the backout plan against ${v.asset}'s dependencies`, isCorrect: true, explanation: `Correct. Emergency patching with change management ensures controlled remediation.` },
        { id: 'b', label: 'Add it to the next quarterly patching cycle', isCorrect: false, explanation: `A critical CVE on production cannot wait for quarterly cycles.` },
        { id: 'c', label: 'Ignore it since the firewall should block exploitation', isCorrect: false, explanation: 'Defense-in-depth means never relying on a single control.' },
        { id: 'd', label: 'Accept the risk and document it', isCorrect: false, explanation: 'Risk acceptance for critical CVEs requires CISO-level approval and compensating controls.' },
      ],
    });
  }

  if ((config.questionDepth === 'operational' || config.questionDepth === 'strategic') && unremediated.length >= 3) {
    questions.push({
      id: `eops-vuln-backlog-${level}`,
      question: `Your vulnerability backlog shows ${unremediated.length} open findings across ${new Set(unremediated.map(v => v.asset)).size} assets. ${critVulns.length} are critical severity. The CISO wants a prioritization framework. What do you present?`,
      category: 'strategic',
      difficulty: Math.min(maxDiff, 7),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Vulnerability management at scale requires a framework, not ad-hoc patching.',
      interviewerTip: 'Look for a multi-factor risk formula, not just CVSS sorting.',
      options: [
        { id: 'a', label: 'Risk-based priority = (CVSS × 0.45) + (Asset Criticality × 0.35) + (Exposure × 0.20), mapped to SLA tiers with business service context', isCorrect: true, explanation: 'Correct. Weighted formula considers severity, asset importance, and exposure.' },
        { id: 'b', label: 'Sort by CVSS score descending and patch from the top', isCorrect: false, explanation: 'CVSS alone ignores asset context.' },
        { id: 'c', label: 'Patch everything in alphabetical order by asset name', isCorrect: false, explanation: 'No risk logic whatsoever.' },
        { id: 'd', label: 'Only patch vulnerabilities that have known exploits in the wild', isCorrect: false, explanation: 'Waiting for exploitation is reactive.' },
      ],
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

  // Fresher: basic risk concepts
  if (config.questionDepth === 'surface' && risks.length > 0) {
    questions.push({
      id: `eops-risk-basics-${level}`,
      question: `The risk register shows ${risks.length} entries. A risk score is calculated as Likelihood × Impact. What are the four standard risk treatment options?`,
      category: 'technical',
      difficulty: Math.min(maxDiff, 2),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Risk treatment options are fundamental GRC knowledge tested in every security interview.',
      interviewerTip: 'This is textbook knowledge — freshers must know the four treatments.',
      options: [
        { id: 'a', label: 'Mitigate (reduce), Transfer (insurance/outsource), Accept (with justification), Avoid (eliminate the activity)', isCorrect: true, explanation: 'Correct. These are the four ISO 27005/31000 risk treatment strategies.' },
        { id: 'b', label: 'Ignore, Delay, Escalate, Close', isCorrect: false, explanation: 'These are actions, not treatment strategies. "Ignore" is never a valid risk treatment.' },
        { id: 'c', label: 'Patch, Firewall, Encrypt, Monitor', isCorrect: false, explanation: 'These are security controls, not risk treatment categories. Controls implement mitigation strategy.' },
        { id: 'd', label: 'High, Medium, Low, None', isCorrect: false, explanation: 'These are severity levels, not treatment options.' },
      ],
    });
  }

  if ((config.questionDepth === 'operational' || config.questionDepth === 'strategic') && highRisks.length > 0) {
    const r = highRisks[0];
    questions.push({
      id: `eops-risk-${r.id}-${level}`,
      question: `Risk ${r.number} — "${r.title}" has a risk score of ${r.riskScore} (Likelihood: ${r.likelihood}, Impact: ${r.impact}). It's classified as "${r.category}" and currently "${r.status}". The owner is ${r.owner}. What treatment strategy do you recommend?`,
      category: config.questionDepth === 'strategic' ? 'strategic' : 'analytical',
      difficulty: Math.min(maxDiff, 7),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Risk treatment decisions directly impact business resilience and audit outcomes.',
      interviewerTip: 'Check if they consider business context, not just technical mitigation.',
      options: [
        { id: 'a', label: `${r.treatment === 'mitigate' ? 'Continue mitigation' : 'Implement mitigation'} with compensating controls, link to ${r.linkedControls.length || 'relevant'} controls, and schedule quarterly reassessment`, isCorrect: true, explanation: 'Correct. Linking to controls ensures traceability.' },
        { id: 'b', label: 'Accept all risks below score 20 without documentation', isCorrect: false, explanation: 'Undocumented risk acceptance violates ISO 27001 and SOC 2 requirements.' },
        { id: 'c', label: 'Transfer all risk to cyber insurance', isCorrect: false, explanation: 'Insurance covers financial impact, not operational remediation.' },
        { id: 'd', label: 'Close the risk entry since it hasn\'t materialized yet', isCorrect: false, explanation: 'Risks don\'t need to materialize to be valid.' },
      ],
    });
  }

  if (openFindings.length > 0) {
    const f = openFindings[0];
    const diffLevel = config.questionDepth === 'surface' ? 3 : 6;
    questions.push({
      id: `eops-audit-${f.id}-${level}`,
      question: config.questionDepth === 'surface'
        ? `An audit finding ${f.number} — "${f.title}" has been identified with ${f.severity} severity. What is an audit finding?`
        : `Audit finding ${f.number} — "${f.title}" (${f.severity} severity) from "${f.auditName}" references control ${f.controlRef}. Evidence is ${f.evidenceProvided ? 'provided' : 'NOT provided'}. Due date: ${new Date(f.dueDate).toLocaleDateString()}. ${f.regulatoryImpact ? '⚠️ Has regulatory impact.' : ''} How do you handle this?`,
      category: config.questionDepth === 'surface' ? 'technical' : 'analytical',
      difficulty: Math.min(maxDiff, diffLevel),
      timeLimit: Math.round(75 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Audit finding remediation demonstrates compliance maturity.',
      interviewerTip: config.questionDepth === 'surface' ? 'Test basic audit vocabulary.' : 'Look for evidence collection rigor.',
      options: config.questionDepth === 'surface' ? [
        { id: 'a', label: 'An audit finding is a gap or deficiency identified during an audit where a control is missing, ineffective, or not operating as intended', isCorrect: true, explanation: 'Correct. Audit findings identify control gaps that need remediation to maintain compliance.' },
        { id: 'b', label: 'An audit finding is a bug found in software code', isCorrect: false, explanation: 'Audit findings relate to process/control gaps, not software defects.' },
        { id: 'c', label: 'An audit finding means someone did something illegal', isCorrect: false, explanation: 'Findings indicate control gaps, not necessarily illegal activity.' },
        { id: 'd', label: 'An audit finding is a positive observation about good practices', isCorrect: false, explanation: 'While audits can note positives, "findings" specifically refer to gaps needing remediation.' },
      ] : [
        { id: 'a', label: `${f.evidenceProvided ? 'Validate existing evidence against' : 'Collect evidence for'} ${f.controlRef}, create a remediation plan with ${f.owner}, and ${f.regulatoryImpact ? 'notify the compliance officer about regulatory exposure' : 'track to closure before due date'}`, isCorrect: true, explanation: 'Correct. Systematic evidence collection with owner accountability ensures audit closure.' },
        { id: 'b', label: 'Request an extension on the due date', isCorrect: false, explanation: 'Extensions without a remediation plan signal lack of ownership.' },
        { id: 'c', label: 'Mark it as closed since the control exists', isCorrect: false, explanation: 'Control existence ≠ control effectiveness.' },
        { id: 'd', label: 'Dispute the finding with the audit team', isCorrect: false, explanation: 'Disputing without counter-evidence wastes time.' },
      ],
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
      id: `eops-chg-basics-${level}`,
      question: `The change management system shows ${changes.length} changes. You see types: ${[...new Set(changes.map(c => c.type))].join(', ')}. What is the purpose of change management in ITSM?`,
      category: 'technical',
      difficulty: Math.min(maxDiff, 2),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Change management prevents unauthorized modifications that could cause outages.',
      interviewerTip: 'Freshers should understand why changes need approval.',
      options: [
        { id: 'a', label: 'To ensure all changes to IT services are recorded, evaluated, authorized, and reviewed in a controlled manner to minimize risk of disruption', isCorrect: true, explanation: 'Correct. Change management provides governance, traceability, and risk reduction for IT modifications.' },
        { id: 'b', label: 'To slow down development teams with bureaucratic approvals', isCorrect: false, explanation: 'Change management balances speed with risk — it\'s not bureaucracy but governance.' },
        { id: 'c', label: 'To track who to blame when things go wrong', isCorrect: false, explanation: 'Change management is about risk prevention, not blame assignment.' },
        { id: 'd', label: 'To create documentation that nobody reads', isCorrect: false, explanation: 'Change records are actively used for audit, RCA, and compliance evidence.' },
      ],
    });
  }

  if ((config.questionDepth === 'operational' || config.questionDepth === 'strategic') && emergency.length > 0) {
    const c = emergency[0];
    questions.push({
      id: `eops-chg-emrg-${c.id}-${level}`,
      question: `Emergency change ${c.number} — "${c.shortDescription}" affects ${c.configurationItems.join(', ')}. Risk level: ${c.risk}. CAB required: ${c.cabRequired ? 'Yes' : 'No'}. Backout plan: "${c.backoutPlan || 'Not documented'}". Should this proceed?`,
      category: 'scenario',
      difficulty: Math.min(maxDiff, 7),
      timeLimit: Math.round(60 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Emergency changes bypass normal controls. Proper assessment prevents creating more incidents.',
      interviewerTip: 'Look for backout plan validation and impact assessment.',
      options: [
        { id: 'a', label: `${c.backoutPlan ? 'Validate the backout plan feasibility' : 'Require a backout plan first'}, assess CI impact on ${c.configurationItems[0]}, then ${c.cabRequired ? 'convene emergency CAB' : 'proceed with documented approval'}`, isCorrect: true, explanation: 'Correct. Emergency changes still require assessment and documented approval.' },
        { id: 'b', label: 'Approve immediately since it\'s marked emergency', isCorrect: false, explanation: 'Emergency ≠ skip all controls.' },
        { id: 'c', label: 'Convert it to a normal change and wait for the next CAB window', isCorrect: false, explanation: 'If genuinely emergency, delaying creates operational risk.' },
        { id: 'd', label: 'Reject it because emergency changes are too risky', isCorrect: false, explanation: 'Blanket rejection ignores business context.' },
      ],
    });
  }

  if ((config.questionDepth === 'operational' || config.questionDepth === 'strategic') && pendingApproval.length > 0) {
    questions.push({
      id: `eops-chg-approval-${level}`,
      question: `There are ${pendingApproval.length} changes pending approval. ${pendingApproval.filter(c => c.cabRequired).length} require CAB review. How do you prioritize the approval queue?`,
      category: 'analytical',
      difficulty: Math.min(maxDiff, 5),
      timeLimit: Math.round(60 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Change approval backlog directly impacts delivery velocity.',
      interviewerTip: 'Look for risk-based prioritization.',
      options: [
        { id: 'a', label: 'Prioritize by risk level and business impact, schedule CAB-required changes for the next window, and fast-track standard pre-approved changes', isCorrect: true, explanation: 'Correct. Risk-based prioritization with process compliance ensures both velocity and governance.' },
        { id: 'b', label: 'Approve them all in batch to clear the backlog', isCorrect: false, explanation: 'Batch approval without review is rubber-stamping.' },
        { id: 'c', label: 'Approve in FIFO order regardless of risk', isCorrect: false, explanation: 'FIFO ignores risk and business criticality.' },
        { id: 'd', label: 'Reject all and ask requestors to resubmit with more detail', isCorrect: false, explanation: 'Mass rejection damages team relationships.' },
      ],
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
      id: `eops-vendor-basics-${level}`,
      question: `Your organization works with ${vendors.length} vendors. Why is third-party/vendor risk management important?`,
      category: 'technical',
      difficulty: Math.min(maxDiff, 2),
      timeLimit: Math.round(90 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Supply chain attacks (SolarWinds, Kaseya) show that vendor risk is organizational risk.',
      interviewerTip: 'Freshers should understand that vendors extend the attack surface.',
      options: [
        { id: 'a', label: 'Vendors have access to your data and systems — their security weaknesses become your vulnerabilities. Supply chain attacks exploit this trust relationship.', isCorrect: true, explanation: 'Correct. Third-party risk management protects against supply chain compromises.' },
        { id: 'b', label: 'It\'s only important for legal compliance, not actual security', isCorrect: false, explanation: 'Vendor breaches cause real security incidents, not just compliance gaps.' },
        { id: 'c', label: 'Vendor risk management only applies to IT vendors', isCorrect: false, explanation: 'Any vendor handling data or connecting to systems creates risk — janitorial, HR, legal, etc.' },
        { id: 'd', label: 'If a vendor is ISO 27001 certified, they don\'t need assessment', isCorrect: false, explanation: 'Certifications are point-in-time. Continuous assessment is needed, especially for critical vendors.' },
      ],
    });
  }

  if ((config.questionDepth === 'operational' || config.questionDepth === 'strategic') && criticalVendors.length > 0) {
    const v = criticalVendors[0];
    questions.push({
      id: `eops-vendor-${v.id}-${level}`,
      question: `Vendor "${v.vendorName}" is tier "${v.riskTier}" with ${v.issues} open issues. They handle "${v.dataClassification}" data and their contract expires ${new Date(v.contractExpiry).toLocaleDateString()}. Last assessment: ${new Date(v.lastAssessment).toLocaleDateString()}. What's your assessment strategy?`,
      category: config.questionDepth === 'strategic' ? 'strategic' : 'analytical',
      difficulty: Math.min(maxDiff, 6),
      timeLimit: Math.round(75 * config.timeMultiplier),
      domain: 'enterprise',
      whyItMatters: 'Third-party risk is one of the top attack vectors.',
      interviewerTip: 'Check for data classification awareness and contract renewal risk.',
      options: [
        { id: 'a', label: `Initiate reassessment given ${v.issues} open issues, review data processing agreements for ${v.dataClassification} data, and flag contract renewal risk for procurement`, isCorrect: true, explanation: 'Correct. Critical vendors with open issues need proactive reassessment.' },
        { id: 'b', label: 'Wait until the next scheduled assessment date', isCorrect: false, explanation: `With ${v.issues} open issues on a critical-tier vendor, waiting creates unmanaged risk.` },
        { id: 'c', label: 'Terminate the vendor relationship immediately', isCorrect: false, explanation: 'Terminating a critical service vendor without transition planning causes disruption.' },
        { id: 'd', label: 'Accept the risk since they passed the last assessment', isCorrect: false, explanation: 'Past assessments don\'t guarantee current security posture.' },
      ],
    });
  }

  return questions;
}

// ──── Stage Assignment Logic ────
function assignToStage(question: StageQuestion, role: string, level: ExperienceLevel): InterviewStageId {
  const config = getExperienceConfig(level);
  const executiveRoles = ['ciso', 'grc_program_manager'];
  const managerRoles = ['service_owner', 'change_manager', 'compliance_officer', 'privacy_officer'];

  // Fresher/Beginner: mostly initial panel and team leader
  if (config.questionDepth === 'surface') {
    if (question.category === 'behavioral' || question.category === 'cultural') return 'hr';
    if (question.difficulty <= 2) return 'initial_panel';
    return 'team_leader';
  }

  // Strategic depth: more CISO and manager stages
  if (config.questionDepth === 'strategic') {
    if (question.category === 'behavioral' || question.category === 'cultural') return 'hr';
    if (question.category === 'strategic' || question.category === 'leadership') return 'ciso';
    if (question.category === 'analytical') return 'manager';
    if (question.category === 'scenario') return 'team_leader';
    return 'manager';
  }

  // Operational: distribute across all stages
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

export function useEOPSInterviewQuestions(experienceLevel: ExperienceLevel = 'junior'): EOPSInterviewContext {
  const {
    currentRole, currentEnvironment,
    incidents, changeRequests, risks, auditFindings,
    vulnerabilities, complianceCases, vendorRisks, configurationItems,
  } = useEnterprise();

  return useMemo(() => {
    const allQuestions: StageQuestion[] = [];
    const domains = ROLE_DOMAINS[currentRole] || ['itsm'];

    if (domains.some(d => ['itsm', 'incident_triage', 'incident_response', 'soc', 'cross_team', 'basic_tickets'].includes(d))) {
      allQuestions.push(...generateIncidentQuestions(incidents, currentRole, experienceLevel));
    }

    if (domains.some(d => ['soc', 'siem', 'threat_detection', 'incident_response', 'itsm'].includes(d))) {
      allQuestions.push(...generateVulnerabilityQuestions(vulnerabilities, configurationItems, experienceLevel));
    }

    if (domains.some(d => ['grc', 'risk_management', 'audit', 'compliance', 'regulatory', 'risk_awareness'].includes(d))) {
      allQuestions.push(...generateRiskQuestions(risks, auditFindings, experienceLevel));
    }

    if (domains.some(d => ['change_management', 'cab', 'itsm', 'cross_team'].includes(d))) {
      allQuestions.push(...generateChangeQuestions(changeRequests, experienceLevel));
    }

    if (domains.some(d => ['vendor_risk', 'third_party', 'grc'].includes(d))) {
      allQuestions.push(...generateVendorRiskQuestions(vendorRisks, experienceLevel));
    }

    const questionsByStage: Record<InterviewStageId, StageQuestion[]> = {
      initial_panel: [], team_leader: [], manager: [], ciso: [], hr: [],
    };

    allQuestions.forEach(q => {
      const stage = assignToStage(q, currentRole, experienceLevel);
      questionsByStage[stage].push(q);
    });

    return {
      questions: allQuestions,
      questionsByStage,
      totalQuestions: allQuestions.length,
      roleName: currentRole.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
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
  }, [currentRole, currentEnvironment, experienceLevel, incidents, changeRequests, risks, auditFindings, vulnerabilities, vendorRisks, configurationItems]);
}
