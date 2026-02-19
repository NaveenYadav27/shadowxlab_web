// SOC Workflow Handling Guide Component
// Displays the full SOC workflow for any alert, mapped to modules
// Includes professional readiness checkpoints, framework alignment, and term explanations

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import {
  Eye, EyeOff, ChevronDown, ChevronUp, Shield, Clock,
  Search, AlertTriangle, Lock, Trash2, RefreshCw, FileText,
  BookOpen, ArrowRight, Workflow, UserCheck, MessageSquare,
  Brain, CheckSquare, Info, Briefcase
} from 'lucide-react';
import {
  matchAlertToWorkflow,
  WORKFLOW_PHASE_LABELS,
  SECURITY_TERM_GLOSSARY,
  type AlertWorkflow,
  type WorkflowStep,
  type WorkflowPhase,
} from '../data/socWorkflowGuide';
import type { AnalystTier } from '@/hooks/useAnalystRole';

const PHASE_ICONS: Record<WorkflowPhase, typeof Shield> = {
  detect: Search,
  triage: AlertTriangle,
  investigate: Eye,
  contain: Lock,
  eradicate: Trash2,
  recover: RefreshCw,
  document: FileText,
};

// Inline term tooltip — highlights glossary terms in text
const TermHighlight = ({ term, children }: { term: string; children?: React.ReactNode }) => {
  const entry = SECURITY_TERM_GLOSSARY[term];
  if (!entry) return <span>{children || term}</span>;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="text-primary font-medium cursor-help border-b border-dashed border-primary/40">{children || term}</span>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-[320px] text-[10px] leading-relaxed p-3">
        <div className="font-semibold text-xs mb-1">{term}</div>
        <p className="text-muted-foreground mb-1.5">{entry.definition}</p>
        <div className="flex flex-wrap gap-1 mb-1">
          {entry.frameworks.map(f => (
            <Badge key={f} variant="outline" className="text-[7px] px-1 py-0 border-primary/20 text-primary">{f}</Badge>
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          {entry.tools.map(t => (
            <Badge key={t} variant="secondary" className="text-[7px] px-1 py-0">{t}</Badge>
          ))}
        </div>
        <div className="text-[8px] text-muted-foreground mt-1">Category: {entry.category}</div>
      </TooltipContent>
    </Tooltip>
  );
};

interface SOCWorkflowGuideProps {
  description: string;
  mitreId?: string;
  severity?: string;
  analystTier?: AnalystTier | null;
  className?: string;
}

type ReadinessTab = 'tools' | 'comms' | 'behavior' | 'ai' | 'eval';

export function SOCWorkflowGuide({ description, mitreId, severity, analystTier, className }: SOCWorkflowGuideProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedPhase, setExpandedPhase] = useState<string | null>(null);
  const [showModuleLinks, setShowModuleLinks] = useState(false);
  const [showReadiness, setShowReadiness] = useState(false);
  const [readinessTab, setReadinessTab] = useState<ReadinessTab>('tools');

  const workflow = matchAlertToWorkflow(description, mitreId, severity);

  if (!workflow) return null;

  const tierLevel = analystTier === 'soc_l1' ? 1 : analystTier === 'soc_l2' ? 2 : analystTier === 'soc_l3' ? 3 : 3;

  const canExecuteStep = (step: WorkflowStep) => {
    if (!analystTier || analystTier === 'incident_commander') return true;
    if (step.tier === 'All') return true;
    const stepLevel = step.tier === 'L1' ? 1 : step.tier === 'L2' ? 2 : 3;
    return tierLevel >= stepLevel;
  };

  if (!isExpanded) {
    return (
      <TooltipProvider delayDuration={200}>
        <button
          onClick={() => setIsExpanded(true)}
          className={cn(
            'w-full flex items-center justify-between px-3 py-2 rounded-lg border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors',
            className
          )}
        >
          <div className="flex items-center gap-2">
            <Workflow className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold">SOC Handling Workflow</span>
            <Badge variant="outline" className="text-[9px] border-primary/30 text-primary">
              {workflow.alertCategory}
            </Badge>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
        </button>
      </TooltipProvider>
    );
  }

  return (
    <TooltipProvider delayDuration={200}>
    <div className={cn('rounded-lg border border-primary/20 bg-card/60 overflow-hidden', className)}>
      {/* Header */}
      <button
        onClick={() => setIsExpanded(false)}
        className="w-full flex items-center justify-between px-3 py-2.5 bg-primary/5 hover:bg-primary/10 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Workflow className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold">SOC Handling Workflow</span>
          <Badge variant="outline" className="text-[9px] border-primary/30 text-primary">
            {workflow.alertCategory}
          </Badge>
        </div>
        <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" />
      </button>

      <div className="px-3 py-2 space-y-2">
        {/* Description with term explanations */}
        <p className="text-[10px] text-muted-foreground">{workflow.description}</p>

        {/* Framework alignment banner */}
        <div className="flex flex-wrap items-center gap-1 text-[9px]">
          <span className="text-muted-foreground font-medium">Frameworks:</span>
          <TermHighlight term="NIST CSF">NIST CSF</TermHighlight>
          <span className="text-muted-foreground">•</span>
          <TermHighlight term="SANS IRP">SANS IRP</TermHighlight>
          <span className="text-muted-foreground">•</span>
          <TermHighlight term="MITRE ATT&CK">MITRE ATT&CK</TermHighlight>
          {workflow.regulatoryFlags.some(r => r.includes('CERT-In')) && (
            <>
              <span className="text-muted-foreground">•</span>
              <TermHighlight term="CERT-In">CERT-In</TermHighlight>
            </>
          )}
          {workflow.regulatoryFlags.some(r => r.includes('DPDP')) && (
            <>
              <span className="text-muted-foreground">•</span>
              <TermHighlight term="DPDP Act">DPDP Act</TermHighlight>
            </>
          )}
        </div>

        {/* Phase Timeline */}
        <div className="flex items-center gap-0.5 overflow-x-auto pb-1">
          {workflow.workflow.map((step, i) => {
            const phaseLabel = WORKFLOW_PHASE_LABELS[step.phase];
            const isActive = expandedPhase === step.phase;
            const canDo = canExecuteStep(step);
            return (
              <div key={i} className="flex items-center">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => setExpandedPhase(isActive ? null : step.phase)}
                      className={cn(
                        'flex items-center gap-1 px-2 py-1 rounded text-[9px] font-medium transition-all whitespace-nowrap',
                        isActive ? 'bg-primary/20 text-primary border border-primary/30' :
                        canDo ? 'bg-secondary/30 text-foreground/80 hover:bg-secondary/50' :
                        'bg-muted/30 text-muted-foreground/50 cursor-not-allowed'
                      )}
                    >
                      <span className={phaseLabel.color}>●</span>
                      {phaseLabel.label}
                      <span className="text-[8px] text-muted-foreground">{step.tier}</span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="max-w-[300px] text-[10px] leading-relaxed p-3">
                    <div className="font-semibold text-xs mb-1">{phaseLabel.label} Phase</div>
                    <p className="text-muted-foreground mb-1.5">{phaseLabel.description}</p>
                    <div className="flex flex-wrap gap-1 text-[8px]">
                      <Badge variant="outline" className="text-[7px] px-1 py-0 border-primary/20 text-primary">{phaseLabel.nistFunction}</Badge>
                      <Badge variant="outline" className="text-[7px] px-1 py-0 border-amber-500/20 text-amber-400">{phaseLabel.sansPhase}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {phaseLabel.frameworks.map(f => (
                        <span key={f} className="text-[7px] text-muted-foreground">{f}</span>
                      ))}
                    </div>
                  </TooltipContent>
                </Tooltip>
                {i < workflow.workflow.length - 1 && (
                  <ArrowRight className="w-2.5 h-2.5 text-muted-foreground/40 mx-0.5 flex-shrink-0" />
                )}
              </div>
            );
          })}
        </div>

        {/* Expanded Phase Detail */}
        {expandedPhase && (() => {
          const step = workflow.workflow.find(s => s.phase === expandedPhase);
          if (!step) return null;
          const PhaseIcon = PHASE_ICONS[step.phase];
          const phaseLabel = WORKFLOW_PHASE_LABELS[step.phase];
          const canDo = canExecuteStep(step);
          const pr = step.professionalReadiness;

          return (
            <div className="rounded-md border border-border/40 bg-secondary/10 p-2.5 space-y-2">
              {/* Phase header with framework tags */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <PhaseIcon className={cn('w-3.5 h-3.5', phaseLabel.color)} />
                  <span className="text-xs font-semibold">{step.title}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Badge variant="outline" className="text-[8px]">{step.tier}</Badge>
                  {step.sla && (
                    <Badge variant="outline" className="text-[8px] border-amber-500/30 text-amber-400">
                      <Clock className="w-2.5 h-2.5 mr-0.5" />{step.sla}
                    </Badge>
                  )}
                </div>
              </div>

              {/* NIST + SANS alignment */}
              <div className="flex items-center gap-1 flex-wrap">
                <Badge variant="outline" className="text-[7px] px-1.5 py-0 border-primary/20 text-primary">{phaseLabel.nistFunction}</Badge>
                <Badge variant="outline" className="text-[7px] px-1.5 py-0 border-amber-500/20 text-amber-400">{phaseLabel.sansPhase}</Badge>
                {phaseLabel.frameworks.slice(0, 3).map(f => (
                  <Badge key={f} variant="secondary" className="text-[7px] px-1.5 py-0">{f}</Badge>
                ))}
              </div>

              {!canDo && (
                <div className="text-[10px] text-amber-400 bg-amber-500/10 rounded px-2 py-1 border border-amber-500/20">
                  ⚠ This phase requires {step.tier} — escalation needed from your current tier.
                </div>
              )}

              {/* Technical Actions */}
              <div className="space-y-1">
                <div className="text-[9px] font-semibold text-muted-foreground flex items-center gap-1">
                  <Shield className="w-3 h-3" /> Technical Actions
                </div>
                {step.actions.map((action, j) => (
                  <div key={j} className="flex items-start gap-1.5 text-[10px] text-foreground/80">
                    <span className={cn('mt-0.5 w-1 h-1 rounded-full flex-shrink-0', canDo ? 'bg-primary' : 'bg-muted-foreground/30')} />
                    {action}
                  </div>
                ))}
              </div>

              {/* Tools Required */}
              <div className="flex items-center gap-1 flex-wrap">
                <span className="text-[9px] text-muted-foreground">Tools:</span>
                {step.tools.map(tool => (
                  <Tooltip key={tool}>
                    <TooltipTrigger asChild>
                      <span className="cursor-help">
                        <Badge variant="secondary" className="text-[8px] px-1.5 py-0">{tool.toUpperCase()}</Badge>
                      </span>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="text-[10px] max-w-[250px]">
                      {(() => {
                        const toolMap: Record<string, string> = {
                          'siem': 'AGH-SIEM: Centralized log correlation and alert generation engine.',
                          'edr': 'AGH-EDR: Endpoint behavioral detection, process tree analysis, and isolation.',
                          'firewall': 'Perimeter Gateway: Network traffic filtering, geo-blocking, and rule management.',
                          'ids-ips': 'IDS/IPS: Network intrusion detection using signature and anomaly analysis.',
                          'idam': 'IAM/PAM: Identity lifecycle, access reviews, and privileged account management.',
                          'soar': 'AGH-SOAR: Automated playbook execution and cross-tool orchestration.',
                          'ticketing': 'ITSM Ticketing: Incident tracking, SLA management, and documentation.',
                          'grc-dashboard': 'GRC Dashboard: Compliance monitoring, risk registers, and regulatory reporting.',
                          'network-analyzer': 'Network Forensics: Packet capture, DNS analysis, and traffic reconstruction.',
                          'cloud-console': 'Cloud Security Console: CSPM, IAM policy review, and CIS benchmark scanning.',
                          'vm-manager': 'Vulnerability Manager: Patch management and vulnerability lifecycle tracking.',
                          'cicd': 'DevSecOps Pipeline: SAST/DAST scanning and secure deployment workflows.',
                        };
                        return toolMap[tool] || `${tool.toUpperCase()} — Security operations tool.`;
                      })()}
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>

              {/* Module References */}
              <div className="flex items-center gap-1 flex-wrap">
                <span className="text-[9px] text-muted-foreground">Learn in:</span>
                {step.moduleRef.map(mId => (
                  <Badge key={mId} variant="outline" className="text-[8px] px-1.5 py-0 border-primary/20 text-primary">
                    Module {mId}
                  </Badge>
                ))}
              </div>

              {/* Professional Readiness Section */}
              <div className="border-t border-border/20 pt-2">
                <button
                  onClick={() => setShowReadiness(!showReadiness)}
                  className="flex items-center gap-1.5 text-[10px] font-semibold text-primary hover:text-primary/80 transition-colors"
                >
                  <Briefcase className="w-3 h-3" />
                  {showReadiness ? 'Hide' : 'Show'} Professional Readiness Checkpoints
                  {showReadiness ? <ChevronUp className="w-2.5 h-2.5" /> : <ChevronDown className="w-2.5 h-2.5" />}
                </button>

                {showReadiness && (
                  <div className="mt-2 space-y-2 animate-in slide-in-from-top-1 duration-150">
                    {/* Readiness tabs */}
                    <div className="flex items-center gap-1 flex-wrap">
                      {([
                        { key: 'tools' as ReadinessTab, label: 'Tool Usage', icon: Shield },
                        { key: 'comms' as ReadinessTab, label: 'Communication', icon: MessageSquare },
                        { key: 'behavior' as ReadinessTab, label: 'Behavior', icon: UserCheck },
                        ...(pr.aiUsageBoundaries ? [{ key: 'ai' as ReadinessTab, label: 'AI Usage', icon: Brain }] : []),
                        { key: 'eval' as ReadinessTab, label: 'Evaluation', icon: CheckSquare },
                      ]).map(tab => (
                        <button
                          key={tab.key}
                          onClick={() => setReadinessTab(tab.key)}
                          className={cn(
                            'flex items-center gap-1 px-2 py-1 rounded text-[9px] font-medium transition-colors',
                            readinessTab === tab.key
                              ? 'bg-primary/20 text-primary border border-primary/30'
                              : 'bg-secondary/30 text-muted-foreground hover:bg-secondary/50'
                          )}
                        >
                          <tab.icon className="w-3 h-3" />
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {/* Tab content */}
                    <div className="rounded-md border border-border/30 bg-card/40 p-2.5 space-y-1.5">
                      {readinessTab === 'tools' && (
                        <>
                          <div className="text-[9px] font-semibold text-foreground/80 flex items-center gap-1 mb-1">
                            <Shield className="w-3 h-3 text-primary" /> Tool-Usage Expectations
                          </div>
                          {pr.toolExpectations.map((t, i) => (
                            <div key={i} className="flex items-start gap-1.5 text-[10px] text-foreground/80">
                              <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                              {t}
                            </div>
                          ))}
                        </>
                      )}
                      {readinessTab === 'comms' && (
                        <>
                          <div className="text-[9px] font-semibold text-foreground/80 flex items-center gap-1 mb-1">
                            <MessageSquare className="w-3 h-3 text-amber-400" /> Communication Requirements
                          </div>
                          {pr.communicationRequirements.map((c, i) => (
                            <div key={i} className="flex items-start gap-1.5 text-[10px] text-foreground/80">
                              <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-amber-500/60 flex-shrink-0" />
                              {c}
                            </div>
                          ))}
                        </>
                      )}
                      {readinessTab === 'behavior' && (
                        <>
                          <div className="text-[9px] font-semibold text-foreground/80 flex items-center gap-1 mb-1">
                            <UserCheck className="w-3 h-3 text-emerald-400" /> Professional Behavior Checks
                          </div>
                          {pr.behaviorChecks.map((b, i) => (
                            <div key={i} className="flex items-start gap-1.5 text-[10px] text-foreground/80">
                              <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-emerald-500/60 flex-shrink-0" />
                              {b}
                            </div>
                          ))}
                        </>
                      )}
                      {readinessTab === 'ai' && pr.aiUsageBoundaries && (
                        <>
                          <div className="text-[9px] font-semibold text-foreground/80 flex items-center gap-1 mb-1">
                            <Brain className="w-3 h-3 text-purple-400" /> AI Usage Boundaries
                          </div>
                          {pr.aiUsageBoundaries.map((a, i) => (
                            <div key={i} className={cn(
                              'flex items-start gap-1.5 text-[10px]',
                              a.startsWith('✅') ? 'text-emerald-400' : a.startsWith('❌') ? 'text-destructive' : 'text-foreground/80'
                            )}>
                              {a}
                            </div>
                          ))}
                        </>
                      )}
                      {readinessTab === 'eval' && (
                        <>
                          <div className="text-[9px] font-semibold text-foreground/80 flex items-center gap-1 mb-1">
                            <CheckSquare className="w-3 h-3 text-primary" /> Evaluation Criteria
                          </div>
                          {pr.evaluationCriteria.map((e, i) => (
                            <div key={i} className="flex items-start gap-1.5 text-[10px] text-foreground/80">
                              <span className="mt-0.5 text-muted-foreground">□</span>
                              {e}
                            </div>
                          ))}
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })()}

        {/* Escalation Criteria & Module Alignment */}
        <div className="pt-1 border-t border-border/20">
          <button
            onClick={() => setShowModuleLinks(!showModuleLinks)}
            className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors"
          >
            <BookOpen className="w-3 h-3" />
            {showModuleLinks ? 'Hide' : 'Show'} Escalation & Module Alignment
            {showModuleLinks ? <ChevronUp className="w-2.5 h-2.5" /> : <ChevronDown className="w-2.5 h-2.5" />}
          </button>

          {showModuleLinks && (
            <div className="mt-1.5 space-y-2">
              {/* Escalation */}
              <div>
                <span className="text-[9px] font-semibold text-destructive">
                  <TermHighlight term="Escalation">Escalation</TermHighlight> Criteria:
                </span>
                {workflow.escalationCriteria.map((c, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-[10px] text-foreground/70 ml-2">
                    <span className="text-destructive mt-0.5">▸</span> {c}
                  </div>
                ))}
              </div>

              {/* Regulatory */}
              <div className="flex items-center gap-1 flex-wrap">
                <span className="text-[9px] font-semibold text-amber-400">Regulatory:</span>
                {workflow.regulatoryFlags.map((r, i) => (
                  <Badge key={i} variant="outline" className="text-[8px] border-amber-500/20 text-amber-400">{r}</Badge>
                ))}
              </div>

              {/* Module Alignment */}
              <div>
                <span className="text-[9px] font-semibold text-primary">Module Alignment:</span>
                {workflow.moduleAlignment.map((m, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-[10px] text-foreground/70 ml-2">
                    <Badge variant="outline" className="text-[8px] px-1 py-0 border-primary/20 text-primary flex-shrink-0">M{m.moduleId}</Badge>
                    {m.relevance}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    </TooltipProvider>
  );
}
