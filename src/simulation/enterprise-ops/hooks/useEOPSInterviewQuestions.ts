// SHADOWXLAB — EOPS Context-Aware Interview Question Generator
// Pulls live enterprise state and generates interview questions referencing actual data

import { useMemo } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { Incident, ChangeRequest, Risk, AuditFinding, Vulnerability, VendorRisk, ConfigurationItem } from '@eops/types/enterprise';
import { MCQOption } from '@/interview-ecology/data/questionBank';
import { StageQuestion, InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';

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

// ──── Question Generator Functions ────

function generateIncidentQuestions(incidents: Incident[], role: string): StageQuestion[] {
  const questions: StageQuestion[] = [];
  const criticals = incidents.filter(i => i.priority === 1 && i.state !== 'closed');
  const breached = incidents.filter(i => i.slaBreached);
  const open = incidents.filter(i => i.state === 'new' || i.state === 'in_progress');

  if (criticals.length > 0) {
    const inc = criticals[0];
    questions.push({
      id: `eops-inc-triage-${inc.id}`,
      question: `You have ${criticals.length} P1 incident(s) in the queue. ${inc.number} — "${inc.shortDescription}" is assigned to ${inc.assignmentGroup}. The CI affected is ${inc.configurationItem || 'unknown'}. What is your FIRST action?`,
      category: 'scenario',
      difficulty: 7,
      timeLimit: 60,
      domain: 'enterprise',
      whyItMatters: 'P1 incident triage under pressure tests whether you follow established IRP or panic-escalate without context.',
      interviewerTip: 'Watch if they gather context first or immediately escalate without understanding scope.',
      options: [
        { id: 'a', label: `Acknowledge ${inc.number}, review the alert source logs and CI dependencies before engaging the bridge`, isCorrect: true, explanation: `Correct. Acknowledging stops SLA clock, and reviewing CI dependencies (${inc.configurationItem}) determines blast radius before pulling in teams.` },
        { id: 'b', label: 'Immediately escalate to management and open a war room', isCorrect: false, explanation: 'Escalation without initial triage wastes executive time. You need to understand scope first.' },
        { id: 'c', label: 'Close the incident as duplicate since similar incidents exist', isCorrect: false, explanation: 'Never close P1s without investigation. Similar symptoms can have different root causes.' },
        { id: 'd', label: 'Reassign it to another team since it\'s not in your assignment group', isCorrect: false, explanation: 'P1 incidents require immediate ownership. Reassignment delays response time and breaches SLA.' },
      ],
    });
  }

  if (breached.length > 0) {
    questions.push({
      id: `eops-inc-sla-${breached[0].id}`,
      question: `${breached.length} incident(s) have breached SLA. ${breached[0].number} ("${breached[0].shortDescription}") was created on ${new Date(breached[0].createdAt).toLocaleDateString()} and is still "${breached[0].state}". Your SOC Manager asks you to explain. What's your response?`,
      category: 'behavioral',
      difficulty: 6,
      timeLimit: 90,
      domain: 'enterprise',
      whyItMatters: 'SLA breaches have real business consequences — regulatory fines, executive scrutiny, and customer impact.',
      interviewerTip: 'Look for accountability, root cause thinking, and a forward-looking remediation plan.',
      options: [
        { id: 'a', label: 'Explain the root cause of the delay, current status, and propose a remediation timeline with process improvements to prevent recurrence', isCorrect: true, explanation: 'Correct. This shows accountability, analytical thinking, and proactive improvement — exactly what managers want to hear.' },
        { id: 'b', label: 'Blame the previous shift for not handling it properly', isCorrect: false, explanation: 'Blame-shifting is a red flag. SOC teams operate as a unit across shifts.' },
        { id: 'c', label: 'Say the SLA targets are unrealistic and need to be changed', isCorrect: false, explanation: 'While SLA review is valid feedback, it doesn\'t address the current breach or show ownership.' },
        { id: 'd', label: 'Immediately close the incident to improve metrics', isCorrect: false, explanation: 'Closing without resolution is data falsification. This creates audit and compliance risks.' },
      ],
    });
  }

  if (open.length > 0) {
    const byGroup = open.reduce((acc, i) => {
      acc[i.assignmentGroup] = (acc[i.assignmentGroup] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const topGroup = Object.entries(byGroup).sort((a, b) => b[1] - a[1])[0];

    questions.push({
      id: `eops-inc-workload-${Date.now()}`,
      question: `Currently there are ${open.length} open incidents. "${topGroup[0]}" has the highest load with ${topGroup[1]} tickets. As a ${role.replace(/_/g, ' ')}, how do you assess whether this workload is manageable?`,
      category: 'analytical',
      difficulty: 5,
      timeLimit: 75,
      domain: 'enterprise',
      whyItMatters: 'Workload analysis prevents burnout and SLA breaches. Understanding capacity is a key operational skill.',
      interviewerTip: 'Check if they reference MTTR, analyst-to-ticket ratios, or SLA risk indicators.',
      options: [
        { id: 'a', label: `Review MTTR trends, check SLA timers on each ticket, and assess if ${topGroup[0]} needs temporary resource augmentation`, isCorrect: true, explanation: 'Correct. Data-driven workload assessment using MTTR and SLA risk is the professional approach.' },
        { id: 'b', label: 'It\'s fine as long as no one is complaining', isCorrect: false, explanation: 'Reactive management misses early warning signs. Analysts may not escalate burnout until it\'s too late.' },
        { id: 'c', label: 'Redistribute all tickets equally regardless of skillset', isCorrect: false, explanation: 'Equal distribution ignores specialization. Critical incidents need experienced analysts.' },
        { id: 'd', label: 'Close the oldest tickets to reduce the count', isCorrect: false, explanation: 'Artificially closing tickets is metric manipulation and creates unresolved issues.' },
      ],
    });
  }

  return questions;
}

function generateVulnerabilityQuestions(vulns: Vulnerability[], assets: ConfigurationItem[]): StageQuestion[] {
  const questions: StageQuestion[] = [];
  const critVulns = vulns.filter(v => v.severity === 'critical' && v.status !== 'closed' && v.status !== 'remediated');
  const unremediated = vulns.filter(v => v.status === 'open');

  if (critVulns.length > 0) {
    const v = critVulns[0];
    const asset = assets.find(a => a.id === v.assetId || a.name === v.asset);
    questions.push({
      id: `eops-vuln-${v.id}`,
      question: `${v.cveId} (CVSS Risk Score: ${v.riskScore}) affects "${v.asset}" which supports "${v.businessService}". The asset is ${asset?.environment || 'production'} with ${asset?.criticality || 'high'} criticality. Source: ${v.source}. What's your prioritized remediation approach?`,
      category: 'technical',
      difficulty: 8,
      timeLimit: 90,
      domain: 'enterprise',
      whyItMatters: 'Vulnerability prioritization using asset criticality and business context separates reactive patching from risk-based security.',
      interviewerTip: 'Look for risk-based prioritization, not just CVSS-based.',
      options: [
        { id: 'a', label: `Create a change request for emergency patching, coordinate with ${v.assignedTo}, validate the backout plan against ${v.asset}'s dependencies`, isCorrect: true, explanation: `Correct. Emergency patching with change management process ensures controlled remediation. Backout plans protect ${v.businessService} from patch failures.` },
        { id: 'b', label: 'Add it to the next quarterly patching cycle', isCorrect: false, explanation: `A critical CVE on a ${asset?.criticality || 'high'}-criticality production asset cannot wait for quarterly cycles. Attackers exploit CVEs within days.` },
        { id: 'c', label: 'Ignore it since the firewall should block exploitation', isCorrect: false, explanation: 'Defense-in-depth means never relying on a single control. Lateral movement can bypass perimeter defenses.' },
        { id: 'd', label: 'Accept the risk and document it', isCorrect: false, explanation: 'Risk acceptance for critical CVEs on production assets requires CISO-level approval and compensating controls.' },
      ],
    });
  }

  if (unremediated.length >= 3) {
    questions.push({
      id: `eops-vuln-backlog-${Date.now()}`,
      question: `Your vulnerability backlog shows ${unremediated.length} open findings across ${new Set(unremediated.map(v => v.asset)).size} assets. ${critVulns.length} are critical severity. The CISO wants a prioritization framework. What do you present?`,
      category: 'strategic',
      difficulty: 7,
      timeLimit: 90,
      domain: 'enterprise',
      whyItMatters: 'Vulnerability management at scale requires a framework, not ad-hoc patching.',
      interviewerTip: 'Look for a multi-factor risk formula, not just CVSS sorting.',
      options: [
        { id: 'a', label: 'Risk-based priority = (CVSS × 0.45) + (Asset Criticality × 0.35) + (Exposure × 0.20), mapped to SLA tiers with business service context', isCorrect: true, explanation: 'Correct. This weighted formula considers vulnerability severity, asset importance, and exposure — matching industry best practice.' },
        { id: 'b', label: 'Sort by CVSS score descending and patch from the top', isCorrect: false, explanation: 'CVSS alone ignores asset context. A CVSS 9.8 on a dev sandbox matters less than a 7.5 on a production payment system.' },
        { id: 'c', label: 'Patch everything in alphabetical order by asset name', isCorrect: false, explanation: 'No risk logic whatsoever. This fails basic security prioritization.' },
        { id: 'd', label: 'Only patch vulnerabilities that have known exploits in the wild', isCorrect: false, explanation: 'Waiting for exploitation is reactive. Zero-day windows can be exploited before public disclosure.' },
      ],
    });
  }

  return questions;
}

function generateRiskQuestions(risks: Risk[], auditFindings: AuditFinding[]): StageQuestion[] {
  const questions: StageQuestion[] = [];
  const highRisks = risks.filter(r => r.riskScore >= 15 && r.status !== 'closed');
  const openFindings = auditFindings.filter(f => f.status === 'open' || f.status === 'in_progress');

  if (highRisks.length > 0) {
    const r = highRisks[0];
    questions.push({
      id: `eops-risk-${r.id}`,
      question: `Risk ${r.number} — "${r.title}" has a risk score of ${r.riskScore} (Likelihood: ${r.likelihood}, Impact: ${r.impact}). It's classified as "${r.category}" and currently "${r.status}". The owner is ${r.owner}. What treatment strategy do you recommend?`,
      category: 'strategic',
      difficulty: 7,
      timeLimit: 90,
      domain: 'enterprise',
      whyItMatters: 'Risk treatment decisions directly impact business resilience and audit outcomes.',
      interviewerTip: 'Check if they consider business context, not just technical mitigation.',
      options: [
        { id: 'a', label: `${r.treatment === 'mitigate' ? 'Continue mitigation' : 'Implement mitigation'} with compensating controls, link to ${r.linkedControls.length || 'relevant'} controls, and schedule quarterly reassessment`, isCorrect: true, explanation: `Correct. Linking to controls ensures traceability. Quarterly reassessment keeps the risk register current and audit-ready.` },
        { id: 'b', label: 'Accept all risks below score 20 without documentation', isCorrect: false, explanation: 'Undocumented risk acceptance violates ISO 27001 and SOC 2 requirements. Every acceptance needs justification.' },
        { id: 'c', label: 'Transfer all risk to cyber insurance', isCorrect: false, explanation: 'Insurance covers financial impact, not operational remediation. You still need technical controls.' },
        { id: 'd', label: 'Close the risk entry since it hasn\'t materialized yet', isCorrect: false, explanation: 'Risks don\'t need to materialize to be valid. Closing without treatment creates audit gaps.' },
      ],
    });
  }

  if (openFindings.length > 0) {
    const f = openFindings[0];
    questions.push({
      id: `eops-audit-${f.id}`,
      question: `Audit finding ${f.number} — "${f.title}" (${f.severity} severity) from "${f.auditName}" references control ${f.controlRef}. Evidence is ${f.evidenceProvided ? 'provided' : 'NOT provided'}. Due date: ${new Date(f.dueDate).toLocaleDateString()}. ${f.regulatoryImpact ? '⚠️ Has regulatory impact.' : ''} How do you handle this?`,
      category: 'analytical',
      difficulty: 6,
      timeLimit: 75,
      domain: 'enterprise',
      whyItMatters: 'Audit finding remediation demonstrates compliance maturity and operational discipline.',
      interviewerTip: 'Look for evidence collection rigor and awareness of regulatory implications.',
      options: [
        { id: 'a', label: `${f.evidenceProvided ? 'Validate existing evidence against' : 'Collect evidence for'} ${f.controlRef}, create a remediation plan with ${f.owner}, and ${f.regulatoryImpact ? 'notify the compliance officer about regulatory exposure' : 'track to closure before due date'}`, isCorrect: true, explanation: `Correct. ${f.regulatoryImpact ? 'Regulatory findings require compliance officer involvement and may need regulator notification.' : 'Systematic evidence collection with owner accountability ensures audit closure.'}` },
        { id: 'b', label: 'Request an extension on the due date', isCorrect: false, explanation: 'Extensions without a remediation plan signal lack of ownership. Auditors track extension requests.' },
        { id: 'c', label: 'Mark it as closed since the control exists', isCorrect: false, explanation: 'Control existence ≠ control effectiveness. Auditors verify operating effectiveness, not just design.' },
        { id: 'd', label: 'Dispute the finding with the audit team', isCorrect: false, explanation: 'While valid challenges exist, disputing without counter-evidence wastes time and damages credibility.' },
      ],
    });
  }

  return questions;
}

function generateChangeQuestions(changes: ChangeRequest[]): StageQuestion[] {
  const questions: StageQuestion[] = [];
  const emergency = changes.filter(c => c.type === 'emergency');
  const pendingApproval = changes.filter(c => c.approvalStatus === 'pending');

  if (emergency.length > 0) {
    const c = emergency[0];
    questions.push({
      id: `eops-chg-emrg-${c.id}`,
      question: `Emergency change ${c.number} — "${c.shortDescription}" affects ${c.configurationItems.join(', ')}. Risk level: ${c.risk}. CAB required: ${c.cabRequired ? 'Yes' : 'No'}. Backout plan: "${c.backoutPlan || 'Not documented'}". Should this proceed?`,
      category: 'scenario',
      difficulty: 7,
      timeLimit: 60,
      domain: 'enterprise',
      whyItMatters: 'Emergency changes bypass normal controls. Proper assessment prevents creating more incidents.',
      interviewerTip: 'Look for backout plan validation and impact assessment, not just rubber-stamping.',
      options: [
        { id: 'a', label: `${c.backoutPlan ? 'Validate the backout plan feasibility' : 'Require a backout plan first'}, assess CI impact on ${c.configurationItems[0]}, then ${c.cabRequired ? 'convene emergency CAB' : 'proceed with documented approval'}`, isCorrect: true, explanation: `Correct. ${c.backoutPlan ? 'Backout plan validation ensures rollback capability.' : 'No emergency change should proceed without a rollback strategy.'} CI impact assessment prevents cascading failures.` },
        { id: 'b', label: 'Approve immediately since it\'s marked emergency', isCorrect: false, explanation: 'Emergency ≠ skip all controls. Emergency changes still require assessment and documented approval.' },
        { id: 'c', label: 'Convert it to a normal change and wait for the next CAB window', isCorrect: false, explanation: 'If the change is genuinely emergency (e.g., security patch), delaying creates operational risk.' },
        { id: 'd', label: 'Reject it because emergency changes are too risky', isCorrect: false, explanation: 'Blanket rejection ignores business context. Some emergencies (security patches) must proceed with controls.' },
      ],
    });
  }

  if (pendingApproval.length > 0) {
    questions.push({
      id: `eops-chg-approval-${Date.now()}`,
      question: `There are ${pendingApproval.length} changes pending approval. ${pendingApproval.filter(c => c.cabRequired).length} require CAB review. How do you prioritize the approval queue?`,
      category: 'analytical',
      difficulty: 5,
      timeLimit: 60,
      domain: 'enterprise',
      whyItMatters: 'Change approval backlog directly impacts delivery velocity and risk management.',
      interviewerTip: 'Look for risk-based prioritization and awareness of change freeze windows.',
      options: [
        { id: 'a', label: 'Prioritize by risk level and business impact, schedule CAB-required changes for the next window, and fast-track standard pre-approved changes', isCorrect: true, explanation: 'Correct. Risk-based prioritization with process compliance ensures both velocity and governance.' },
        { id: 'b', label: 'Approve them all in batch to clear the backlog', isCorrect: false, explanation: 'Batch approval without review is rubber-stamping — creates audit findings and operational risk.' },
        { id: 'c', label: 'Approve in FIFO order regardless of risk', isCorrect: false, explanation: 'FIFO ignores risk and business criticality. A P1 security patch should not wait behind cosmetic changes.' },
        { id: 'd', label: 'Reject all and ask requestors to resubmit with more detail', isCorrect: false, explanation: 'Mass rejection damages team relationships and creates process friction without improving quality.' },
      ],
    });
  }

  return questions;
}

function generateVendorRiskQuestions(vendors: VendorRisk[]): StageQuestion[] {
  const questions: StageQuestion[] = [];
  const criticalVendors = vendors.filter(v => v.riskTier === 'critical' && v.criticalService);

  if (criticalVendors.length > 0) {
    const v = criticalVendors[0];
    questions.push({
      id: `eops-vendor-${v.id}`,
      question: `Vendor "${v.vendorName}" is tier "${v.riskTier}" with ${v.issues} open issues. They handle "${v.dataClassification}" data and their contract expires ${new Date(v.contractExpiry).toLocaleDateString()}. Last assessment: ${new Date(v.lastAssessment).toLocaleDateString()}. What's your assessment strategy?`,
      category: 'strategic',
      difficulty: 6,
      timeLimit: 75,
      domain: 'enterprise',
      whyItMatters: 'Third-party risk is one of the top attack vectors. Vendor assessment directly impacts organizational security posture.',
      interviewerTip: 'Check for data classification awareness and contract renewal risk.',
      options: [
        { id: 'a', label: `Initiate reassessment given ${v.issues} open issues, review data processing agreements for ${v.dataClassification} data, and flag contract renewal risk for procurement`, isCorrect: true, explanation: `Correct. Critical vendors with open issues and ${v.dataClassification} data need proactive reassessment, especially near contract expiry.` },
        { id: 'b', label: 'Wait until the next scheduled assessment date', isCorrect: false, explanation: `With ${v.issues} open issues on a critical-tier vendor, waiting creates unmanaged risk.` },
        { id: 'c', label: 'Terminate the vendor relationship immediately', isCorrect: false, explanation: 'Terminating a critical service vendor without transition planning causes business disruption.' },
        { id: 'd', label: 'Accept the risk since they passed the last assessment', isCorrect: false, explanation: 'Past assessments don\'t guarantee current security posture. Open issues indicate degradation.' },
      ],
    });
  }

  return questions;
}

// ──── Stage Assignment Logic ────
function assignToStage(question: StageQuestion, role: string): InterviewStageId {
  const executiveRoles = ['ciso', 'grc_program_manager'];
  const managerRoles = ['service_owner', 'change_manager', 'compliance_officer', 'privacy_officer'];
  const leadRoles = ['it_support_l2', 'soc_analyst', 'security_ops_liaison', 'vendor_risk_manager', 'internal_auditor'];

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

export function useEOPSInterviewQuestions(): EOPSInterviewContext {
  const {
    currentRole, currentEnvironment,
    incidents, changeRequests, risks, auditFindings,
    vulnerabilities, complianceCases, vendorRisks, configurationItems,
    itsmMetrics, grcMetrics,
  } = useEnterprise();

  return useMemo(() => {
    const allQuestions: StageQuestion[] = [];

    // Generate questions from live data based on role domains
    const domains = ROLE_DOMAINS[currentRole] || ['itsm'];

    // Always generate incident questions for operational roles
    if (domains.some(d => ['itsm', 'incident_triage', 'incident_response', 'soc', 'cross_team'].includes(d))) {
      allQuestions.push(...generateIncidentQuestions(incidents, currentRole));
    }

    // Vulnerability questions for security-focused roles
    if (domains.some(d => ['soc', 'siem', 'threat_detection', 'incident_response', 'itsm'].includes(d))) {
      allQuestions.push(...generateVulnerabilityQuestions(vulnerabilities, configurationItems));
    }

    // Risk & audit questions for GRC roles
    if (domains.some(d => ['grc', 'risk_management', 'audit', 'compliance', 'regulatory', 'risk_awareness'].includes(d))) {
      allQuestions.push(...generateRiskQuestions(risks, auditFindings));
    }

    // Change management questions
    if (domains.some(d => ['change_management', 'cab', 'itsm', 'cross_team'].includes(d))) {
      allQuestions.push(...generateChangeQuestions(changeRequests));
    }

    // Vendor risk questions
    if (domains.some(d => ['vendor_risk', 'third_party', 'grc'].includes(d))) {
      allQuestions.push(...generateVendorRiskQuestions(vendorRisks));
    }

    // Assign to stages
    const questionsByStage: Record<InterviewStageId, StageQuestion[]> = {
      initial_panel: [],
      team_leader: [],
      manager: [],
      ciso: [],
      hr: [],
    };

    allQuestions.forEach(q => {
      const stage = assignToStage(q, currentRole);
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
  }, [currentRole, currentEnvironment, incidents, changeRequests, risks, auditFindings, vulnerabilities, vendorRisks, configurationItems]);
}
