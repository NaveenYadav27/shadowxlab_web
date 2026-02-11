// SHADOWXLAB - Microsoft Security View
// Interactive MS Security tool simulators with live incidents tied to enterprise state

import React, { useState } from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Shield, Search, Lock, Eye, ArrowLeft, ChevronRight, CheckCircle2,
  XCircle, Zap, Clock, AlertTriangle, Activity
} from 'lucide-react';

// ── Interactive scenarios per MS tool ────────────────────────────────
interface MSScenarioStep {
  instruction: string;
  options: {
    label: string;
    isCorrect: boolean;
    feedback: string;
    metricChanges?: Record<string, number>;
  }[];
}

interface MSToolScenario {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium';
  context: string;
  steps: MSScenarioStep[];
}

interface MSToolDef {
  name: string;
  icon: typeof Shield;
  color: string;
  certification: string;
  description: string;
  features: string[];
  scenarios: MSToolScenario[];
}

const MS_TOOLS: MSToolDef[] = [
  {
    name: 'Microsoft Sentinel',
    icon: Search,
    color: 'text-blue-400',
    certification: 'SC-200',
    description: 'Cloud-native SIEM — KQL hunting, incident investigation, automated playbooks',
    features: ['KQL Query Lab', 'Incident Queue', 'Threat Hunting', 'Workbooks'],
    scenarios: [
      {
        id: 'MS-SENT-01',
        title: 'KQL Threat Hunt: Lateral Movement Detection',
        severity: 'critical',
        context: 'You receive a tip from threat intelligence: APT group "Shadow Crane" uses PsExec for lateral movement. Write and execute a KQL query to detect this activity in the last 7 days.',
        steps: [
          {
            instruction: 'Which KQL table should you query first to detect PsExec-based lateral movement?',
            options: [
              { label: 'SecurityEvent (Event ID 4688 — Process Creation)', isCorrect: true, feedback: 'Correct! SecurityEvent with EventID 4688 captures process creation events, which will show PsExec execution. This is the primary detection surface for lateral movement tools.' },
              { label: 'SigninLogs', isCorrect: false, feedback: 'SigninLogs tracks Azure AD authentication, not endpoint process activity. PsExec lateral movement happens at the OS level, not the identity layer.' },
              { label: 'AzureActivity', isCorrect: false, feedback: 'AzureActivity tracks Azure resource management operations, not on-premises or endpoint-level process execution.' },
            ],
          },
          {
            instruction: 'Your KQL query found 23 PsExec executions. 18 are from the IT admin team (expected). How do you filter to find suspicious activity?',
            options: [
              { label: 'Exclude known admin accounts + filter by off-hours + check source-destination pairs', isCorrect: true, feedback: 'Excellent! Multi-factor filtering: exclude known admins, check for off-hours execution, and analyze source→destination pairs to identify anomalous lateral movement chains.', metricChanges: { riskScore: -5, complianceStatus: 3 } },
              { label: 'Alert on all 23 executions', isCorrect: false, feedback: 'This creates 18 false positives (78% noise). Alert fatigue is the #1 enemy of SOC effectiveness. Tune your detections to focus on anomalous behavior.', metricChanges: { riskScore: 3, employeeMorale: -3 } },
              { label: 'Ignore — PsExec is a legitimate admin tool', isCorrect: false, feedback: 'CRITICAL: PsExec is dual-use — legitimate for admins but a top tool for attackers. Dismissing all PsExec activity means missing the 5 suspicious executions from a compromised service account.', metricChanges: { riskScore: 12, reputationScore: -8 } },
            ],
          },
          {
            instruction: 'You identified 5 suspicious PsExec sessions from svc-backup@corp.local at 2:30 AM targeting finance servers. What is your next action?',
            options: [
              { label: 'Create Sentinel incident + isolate svc-backup + trigger SOAR playbook for credential investigation', isCorrect: true, feedback: 'Perfect response! You created an incident for tracking, contained the threat by isolating the account, and leveraged automation for deeper investigation. This is the SOC triage gold standard.', metricChanges: { riskScore: -8, complianceStatus: 5, reputationScore: 3 } },
              { label: 'Disable the service account', isCorrect: false, feedback: 'Disabling the account helps containment but you missed creating an incident for tracking and didn\'t investigate whether data was already exfiltrated. Containment without investigation leaves blind spots.', metricChanges: { riskScore: -2, complianceStatus: 1 } },
              { label: 'Add to watchlist for monitoring', isCorrect: false, feedback: 'Watchlists are for ongoing monitoring, not active threats. The account is already compromised and actively targeting finance servers. This requires immediate containment, not passive observation.', metricChanges: { riskScore: 10, financialImpact: 8 } },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Microsoft Defender XDR',
    icon: Shield,
    color: 'text-emerald-400',
    certification: 'SC-200',
    description: 'Extended detection and response — attack timeline, alert correlation, automated investigation',
    features: ['Alert Queue', 'Attack Timeline', 'Device Inventory', 'Threat Analytics'],
    scenarios: [
      {
        id: 'MS-DEF-01',
        title: 'Multi-Stage Attack Investigation',
        severity: 'critical',
        context: 'Defender XDR shows a correlated incident with 7 alerts across email, endpoint, and identity. The attack timeline spans 48 hours. You need to determine the full attack chain.',
        steps: [
          {
            instruction: 'The first alert is "Suspicious email delivery" to user@company.com. Where do you start your investigation in Defender?',
            options: [
              { label: 'Email entity page → check attachment detonation → trace user actions post-delivery', isCorrect: true, feedback: 'Correct! Starting with the email entity gives you the delivery details, attachment analysis results, and a timeline of what the user did after receiving it. This establishes the initial access vector.' },
              { label: 'Go directly to the endpoint alerts', isCorrect: false, feedback: 'Skipping the email analysis means you miss the initial access vector. Understanding HOW the attack started is critical for determining scope and preventing similar attacks.' },
              { label: 'Check the identity alerts first', isCorrect: false, feedback: 'Identity alerts are important but they\'re typically downstream effects. Starting at the beginning (email delivery) gives you the complete attack narrative.' },
            ],
          },
          {
            instruction: 'Detonation shows the attachment dropped a DLL that established persistence. The attack timeline shows credential theft 6 hours later. Which Defender feature reveals the full scope?',
            options: [
              { label: 'Incident Graph — shows all entities, connections, and lateral movement paths', isCorrect: true, feedback: 'The Incident Graph is Defender XDR\'s most powerful investigation tool. It visualizes all connected entities (devices, users, emails, files) and their relationships, revealing the full blast radius.', metricChanges: { riskScore: -3, complianceStatus: 2 } },
              { label: 'Advanced Hunting with custom KQL', isCorrect: false, feedback: 'Advanced Hunting is powerful but you\'re reinventing the wheel. Defender XDR already correlated these alerts — the Incident Graph gives you the same information instantly.' },
              { label: 'Device inventory for affected endpoints', isCorrect: false, feedback: 'Device inventory shows device health but doesn\'t reveal the attack chain or relationships between entities. You need the correlation view, not an asset list.' },
            ],
          },
          {
            instruction: 'The Incident Graph reveals 3 compromised devices and 2 compromised accounts. What\'s the priority remediation sequence?',
            options: [
              { label: 'Contain accounts → Isolate devices → Run automated investigation → Reset credentials', isCorrect: true, feedback: 'Perfect priority sequence! Containing accounts stops active abuse. Isolating devices prevents further lateral movement. Automated investigation ensures nothing is missed. Credential reset eliminates persistence.', metricChanges: { riskScore: -10, systemStability: 5, reputationScore: 3 } },
              { label: 'Reset all passwords company-wide', isCorrect: false, feedback: 'Mass password reset is disruptive and doesn\'t address the root cause. The DLL persistence mechanism will survive a password reset. You need targeted containment first.', metricChanges: { riskScore: 2, employeeMorale: -8, systemStability: -5 } },
              { label: 'Isolate devices only', isCorrect: false, feedback: 'Device isolation helps but the compromised accounts can still be used from other devices. You need to contain both accounts AND devices simultaneously.', metricChanges: { riskScore: 5, financialImpact: 5 } },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Microsoft Entra ID',
    icon: Lock,
    color: 'text-violet-400',
    certification: 'SC-300',
    description: 'Identity & access management — Conditional Access, MFA, risky sign-ins, identity protection',
    features: ['Sign-in Logs', 'Risk Detection', 'Conditional Access', 'Access Reviews'],
    scenarios: [
      {
        id: 'MS-ENTRA-01',
        title: 'Conditional Access Policy Design Challenge',
        severity: 'high',
        context: 'The CISO requests a Zero Trust Conditional Access policy for the finance team (50 users). They access SAP and banking portals from corporate and personal devices. You must balance security with usability.',
        steps: [
          {
            instruction: 'What should be the baseline Conditional Access requirement for all finance team access?',
            options: [
              { label: 'MFA required + compliant device OR app protection policy for personal devices', isCorrect: true, feedback: 'Excellent Zero Trust design! MFA is non-negotiable. Compliant device for corporate endpoints ensures patch/config compliance. App protection policy for BYOD allows flexibility without sacrificing data protection.' },
              { label: 'MFA required only', isCorrect: false, feedback: 'MFA alone is insufficient for Zero Trust. It verifies the user but not the device posture. A user could authenticate via MFA from a compromised personal device and exfiltrate data.' },
              { label: 'Block all personal device access', isCorrect: false, feedback: 'Too restrictive. Finance team members need emergency access from personal devices. Blocking entirely creates shadow IT risk — users will find workarounds that bypass security entirely.', metricChanges: { employeeMorale: -5 } },
            ],
          },
          {
            instruction: 'For SAP access specifically (contains financial data), what additional Conditional Access controls should you enforce?',
            options: [
              { label: 'Compliant device required + session control (sign-in frequency: 1 hour) + block legacy auth', isCorrect: true, feedback: 'Strong defense-in-depth! Compliant device ensures endpoint security. Short session lifetime limits exposure window if a session is hijacked. Blocking legacy auth closes the MFA bypass vulnerability.', metricChanges: { riskScore: -5, complianceStatus: 5 } },
              { label: 'Same policy as other apps', isCorrect: false, feedback: 'SAP contains highly sensitive financial data and requires elevated controls. Treating all apps equally violates the principle of data classification — more sensitive data requires stronger controls.' },
              { label: 'IP-based restriction to office networks only', isCorrect: false, feedback: 'IP restrictions break remote work and don\'t account for VPN users, traveling employees, or cloud-based access. Modern Zero Trust evaluates multiple signals, not just network location.', metricChanges: { employeeMorale: -3 } },
            ],
          },
          {
            instruction: 'A week after deployment, 12 finance users report being locked out when working from home. Sign-in logs show "Conditional Access failure: device not compliant." How do you respond?',
            options: [
              { label: 'Add named location exception for verified home IPs + enable app protection policy for home access', isCorrect: true, feedback: 'Balanced approach! Named locations for verified home networks maintain some trust. App protection policy allows access from non-compliant home devices while still enforcing data protection (encryption, cut/paste restrictions, etc.).', metricChanges: { riskScore: -2, employeeMorale: 5, complianceStatus: 2 } },
              { label: 'Disable compliant device requirement', isCorrect: false, feedback: 'This removes a critical Zero Trust control for ALL access, not just home users. The correct approach is to create targeted exceptions, not weaken the entire policy.', metricChanges: { riskScore: 8, complianceStatus: -5 } },
              { label: 'Tell users to enroll home devices in Intune', isCorrect: false, feedback: 'Enrolling personal devices in corporate MDM is a privacy concern and often violates employee consent. Many users will refuse, creating an access gap. App protection policies are the BYOD-friendly alternative.', metricChanges: { employeeMorale: -8 } },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Microsoft Purview',
    icon: Eye,
    color: 'text-amber-400',
    certification: 'SC-400',
    description: 'Data governance & compliance — DLP policies, sensitivity labels, data catalog, activity explorer',
    features: ['DLP Policies', 'Sensitivity Labels', 'Data Catalog', 'Activity Explorer'],
    scenarios: [
      {
        id: 'MS-PUR-01',
        title: 'DLP Policy Incident: PII Leak via Teams',
        severity: 'high',
        context: 'Purview DLP policy triggered: A support agent shared a spreadsheet containing 200+ customer Aadhaar numbers in a public Teams channel. The file has been viewed 47 times.',
        steps: [
          {
            instruction: 'What is your immediate first action?',
            options: [
              { label: 'Block/remove the file from Teams + preserve audit log + notify Privacy Officer', isCorrect: true, feedback: 'Correct priority! Stop the bleeding (remove file), preserve evidence (audit log), and engage the Privacy Officer for DPDP Act compliance assessment. Time is critical — every minute the file remains accessible increases exposure.' },
              { label: 'Interview the support agent', isCorrect: false, feedback: 'Investigation is important but the file is still accessible to 340 channel members. Every minute you spend interviewing, more people can view or download the PII. Containment ALWAYS comes before investigation.' },
              { label: 'Check if DLP policy is correctly configured', isCorrect: false, feedback: 'Policy review is post-incident. The policy WORKED — it detected the PII. The issue is response, not detection. Focus on containment first.' },
            ],
          },
          {
            instruction: 'The file was viewed 47 times and downloaded 8 times. Under DPDP Act, what is your regulatory obligation?',
            options: [
              { label: 'Notify Data Protection Board within 72 hours + prepare breach notification for affected data principals', isCorrect: true, feedback: 'Correct DPDP Act compliance! The Data Protection Board must be notified of significant personal data breaches. Affected data principals (customers whose Aadhaar numbers were exposed) must also be informed. Failure to notify carries penalties up to ₹250 Crore.', metricChanges: { complianceStatus: 5, legalExposure: -3 } },
              { label: 'No notification needed — it was internal', isCorrect: false, feedback: 'WRONG: The DPDP Act applies regardless of whether the breach is internal or external. 340 channel members had access, and 8 downloaded the file. This constitutes a breach of personal data requiring notification.', metricChanges: { legalExposure: 15, complianceStatus: -10 } },
              { label: 'Report to CERT-In only', isCorrect: false, feedback: 'CERT-In handles cybersecurity incidents (attacks, intrusions). DPDP Act breaches require notification to the Data Protection Board specifically. CERT-In reporting may also be needed, but it\'s not the primary obligation here.', metricChanges: { complianceStatus: -3 } },
            ],
          },
          {
            instruction: 'How do you prevent this from recurring?',
            options: [
              { label: 'Auto-labeling for PII + DLP block action (not just alert) + mandatory privacy training for support team', isCorrect: true, feedback: 'Comprehensive prevention! Auto-labeling catches PII automatically. Changing DLP from "alert" to "block" prevents sharing rather than just detecting it. Training addresses the human factor. This is the defense-in-depth approach.', metricChanges: { riskScore: -5, complianceStatus: 5, employeeMorale: -1 } },
              { label: 'Send a company-wide email about data handling', isCorrect: false, feedback: 'Awareness is good but insufficient. Without technical controls, the same mistake will happen again. People forget emails; DLP policies don\'t.' },
              { label: 'Restrict Teams channel creation', isCorrect: false, feedback: 'This is overly broad and impacts collaboration. The issue isn\'t Teams channels — it\'s sharing PII in any channel. DLP policies with block actions address the specific risk without killing productivity.', metricChanges: { employeeMorale: -5 } },
            ],
          },
        ],
      },
    ],
  },
];

export const MSSecurityView: React.FC = () => {
  const { metrics, dispatch, logConsequence } = useEnterprise();
  const [activeTool, setActiveTool] = useState<MSToolDef | null>(null);
  const [activeScenario, setActiveScenario] = useState<MSToolScenario | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [stepResults, setStepResults] = useState<{ isCorrect: boolean; feedback: string; label: string }[]>([]);
  const [completedScenarios, setCompletedScenarios] = useState<Set<string>>(new Set());

  const handleStepAnswer = (option: MSScenarioStep['options'][0]) => {
    setStepResults(prev => [...prev, { isCorrect: option.isCorrect, feedback: option.feedback, label: option.label }]);

    if (option.metricChanges) {
      dispatch({ type: 'UPDATE_METRICS', payload: option.metricChanges });
      logConsequence({
        triggeredBy: `${activeScenario?.id} Step ${currentStep + 1}: ${option.label}`,
        description: option.feedback,
        metricDeltas: option.metricChanges,
        affectedDepartments: ['SOC', 'IT', 'Compliance'],
        cascadeEffects: [],
        isReversible: false,
      });
    }
  };

  const advanceStep = () => {
    if (activeScenario && currentStep + 1 < activeScenario.steps.length) {
      setCurrentStep(prev => prev + 1);
    } else if (activeScenario) {
      setCompletedScenarios(prev => new Set(prev).add(activeScenario.id));
    }
  };

  const resetScenario = () => {
    setActiveScenario(null);
    setCurrentStep(0);
    setStepResults([]);
  };

  const isScenarioComplete = activeScenario && stepResults.length > 0 && currentStep + 1 >= (activeScenario?.steps.length || 0) && stepResults.length >= (activeScenario?.steps.length || 0);

  // ── Scenario completion summary ─────────────────────────────────
  if (isScenarioComplete && activeScenario) {
    const correctCount = stepResults.filter(r => r.isCorrect).length;
    const totalSteps = activeScenario.steps.length;
    const score = Math.round((correctCount / totalSteps) * 100);

    return (
      <div className="p-6 overflow-y-auto h-full space-y-4">
        <Button variant="ghost" size="sm" onClick={resetScenario}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to {activeTool?.name}
        </Button>

        <div className={cn('p-5 rounded-xl border text-center', score >= 70 ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-amber-500/30 bg-amber-500/5')}>
          <div className={cn('text-4xl font-bold mb-1', score >= 70 ? 'text-emerald-400' : 'text-amber-400')}>{score}%</div>
          <div className="text-sm font-semibold">{score >= 70 ? 'Scenario Passed' : 'Needs Improvement'}</div>
          <div className="text-xs text-muted-foreground mt-1">{correctCount}/{totalSteps} correct decisions</div>
        </div>

        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Decision Review</h3>
        <div className="space-y-3">
          {stepResults.map((result, i) => (
            <div key={i} className={cn('p-3 rounded-lg border', result.isCorrect ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-destructive/20 bg-destructive/5')}>
              <div className="flex items-center gap-2 mb-1">
                {result.isCorrect ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-destructive" />}
                <span className="text-xs font-semibold">Step {i + 1}: {result.label}</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">{result.feedback}</p>
            </div>
          ))}
        </div>

        <Button variant="outline" size="sm" onClick={() => { setCurrentStep(0); setStepResults([]); }}>
          <Zap className="w-3 h-3 mr-1" /> Retry Scenario
        </Button>
      </div>
    );
  }

  // ── Active scenario step view ───────────────────────────────────
  if (activeScenario) {
    const step = activeScenario.steps[currentStep];
    const hasAnswered = stepResults.length > currentStep;

    return (
      <div className="p-6 overflow-y-auto h-full space-y-4">
        <Button variant="ghost" size="sm" onClick={resetScenario}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to {activeTool?.name}
        </Button>

        {/* Progress */}
        <div className="flex items-center gap-2">
          {activeScenario.steps.map((_, i) => (
            <div key={i} className={cn('h-1.5 flex-1 rounded-full', i < stepResults.length ? (stepResults[i]?.isCorrect ? 'bg-emerald-400' : 'bg-destructive') : i === currentStep ? 'bg-primary' : 'bg-secondary')} />
          ))}
          <span className="text-[10px] text-muted-foreground ml-2">Step {currentStep + 1}/{activeScenario.steps.length}</span>
        </div>

        <div className="p-4 rounded-xl border border-border/50 bg-card/30">
          <h3 className="text-sm font-bold mb-1">{activeScenario.title}</h3>
          <p className="text-xs text-muted-foreground">{activeScenario.context}</p>
        </div>

        <div className="p-4 rounded-xl border border-primary/20 bg-primary/5">
          <h4 className="text-xs font-bold mb-1 flex items-center gap-2">
            <Activity className="w-3 h-3 text-primary" /> Decision Required
          </h4>
          <p className="text-sm">{step.instruction}</p>
        </div>

        {/* Options */}
        <div className="space-y-2">
          {step.options.map((option, i) => {
            const isSelected = hasAnswered && stepResults[currentStep]?.label === option.label;
            const showResult = hasAnswered;

            return (
              <button
                key={i}
                onClick={() => !hasAnswered && handleStepAnswer(option)}
                disabled={hasAnswered}
                className={cn(
                  'w-full text-left p-3 rounded-lg border transition-all',
                  hasAnswered
                    ? isSelected
                      ? option.isCorrect ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-destructive/30 bg-destructive/5'
                      : showResult && option.isCorrect ? 'border-emerald-500/20 bg-emerald-500/5 opacity-60' : 'border-border/30 opacity-40'
                    : 'border-border/50 bg-card/20 hover:border-primary/40 hover:bg-primary/5 cursor-pointer'
                )}
              >
                <span className="text-xs font-semibold">{option.label}</span>
                {showResult && (isSelected || option.isCorrect) && (
                  <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">{option.feedback}</p>
                )}
              </button>
            );
          })}
        </div>

        {hasAnswered && (
          <Button size="sm" onClick={advanceStep}>
            {currentStep + 1 < activeScenario.steps.length ? 'Next Step →' : 'View Results'}
          </Button>
        )}
      </div>
    );
  }

  // ── Tool scenario list ──────────────────────────────────────────
  if (activeTool) {
    return (
      <div className="p-6 overflow-y-auto h-full space-y-4">
        <Button variant="ghost" size="sm" onClick={() => setActiveTool(null)}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Microsoft Security
        </Button>

        <div className="flex items-center gap-3 mb-2">
          {React.createElement(activeTool.icon, { className: cn('w-6 h-6', activeTool.color) })}
          <div>
            <h1 className="text-xl font-bold">{activeTool.name}</h1>
            <p className="text-xs text-muted-foreground">{activeTool.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          <Badge variant="outline" className="text-[10px]">{activeTool.certification}</Badge>
          {activeTool.features.map(f => (
            <Badge key={f} variant="outline" className="text-[10px]">{f}</Badge>
          ))}
        </div>

        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
          <AlertTriangle className="w-3 h-3" /> Interactive Scenarios — Learn by Doing
        </h3>

        <div className="space-y-3">
          {activeTool.scenarios.map(scenario => {
            const isComplete = completedScenarios.has(scenario.id);
            return (
              <button
                key={scenario.id}
                onClick={() => { setActiveScenario(scenario); setCurrentStep(0); setStepResults([]); }}
                className={cn(
                  'w-full text-left p-4 rounded-xl border transition-all group',
                  isComplete ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-border/50 bg-card/30 hover:border-primary/30'
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Badge className={cn('text-[10px]', scenario.severity === 'critical' ? 'text-red-400 bg-red-500/10 border-red-500/30' : scenario.severity === 'high' ? 'text-orange-400 bg-orange-500/10 border-orange-500/30' : 'text-amber-400 bg-amber-500/10 border-amber-500/30')}>
                      {scenario.severity.toUpperCase()}
                    </Badge>
                    <span className="text-[10px] font-mono text-muted-foreground">{scenario.id}</span>
                    {isComplete && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                </div>
                <h4 className="text-sm font-semibold mb-1 group-hover:text-primary transition-colors">{scenario.title}</h4>
                <p className="text-[11px] text-muted-foreground line-clamp-2">{scenario.context}</p>
                <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {scenario.steps.length} steps</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Main tool grid ──────────────────────────────────────────────
  const totalScenarios = MS_TOOLS.reduce((s, t) => s + t.scenarios.length, 0);
  const completedCount = completedScenarios.size;

  return (
    <div className="p-6 overflow-y-auto h-full space-y-6">
      <div>
        <h1 className="text-xl font-bold mb-1">Microsoft Security Suite</h1>
        <p className="text-xs text-muted-foreground">
          SC-200 / SC-300 / SC-400 aligned interactive simulators — step-by-step scenarios with real consequences
        </p>
      </div>

      {/* Metrics + progress */}
      <div className="flex items-center gap-4 text-xs">
        <div>Risk: <span className={cn('font-mono font-bold', metrics.riskScore > 60 ? 'text-destructive' : 'text-emerald-400')}>{metrics.riskScore}%</span></div>
        <div>Compliance: <span className={cn('font-mono font-bold', metrics.complianceStatus < 70 ? 'text-destructive' : 'text-emerald-400')}>{metrics.complianceStatus}%</span></div>
        <div className="ml-auto font-mono">{completedCount}/{totalScenarios} scenarios complete</div>
      </div>

      <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
        <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${totalScenarios > 0 ? (completedCount / totalScenarios) * 100 : 0}%` }} />
      </div>

      {/* Tool cards */}
      <div className="grid grid-cols-2 gap-4">
        {MS_TOOLS.map(tool => {
          const Icon = tool.icon;
          const toolComplete = tool.scenarios.filter(s => completedScenarios.has(s.id)).length;

          return (
            <button
              key={tool.name}
              onClick={() => setActiveTool(tool)}
              className="text-left p-5 rounded-xl border border-border/50 bg-card/30 hover:border-primary/30 transition-all group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center bg-secondary/30', tool.color)}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold group-hover:text-primary transition-colors">{tool.name}</h3>
                  <span className="text-[10px] text-muted-foreground">{tool.certification}</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{tool.description}</p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {tool.features.map(f => (
                  <Badge key={f} variant="outline" className="text-[10px]">{f}</Badge>
                ))}
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-muted-foreground">{tool.scenarios.length} scenario{tool.scenarios.length !== 1 ? 's' : ''}</span>
                <span className="text-muted-foreground">{toolComplete}/{tool.scenarios.length} done</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
