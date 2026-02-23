// Portal CyberOPS — Interactive Operations Console
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { Button } from '@/components/ui/button';
import { AlertTriangle, CheckCircle2, Clock, Shield, ChevronDown, ChevronRight, Activity, Target, Zap, Eye, TrendingDown, TrendingUp } from 'lucide-react';

interface Props { role: SOCRole; }

interface OpsPanel {
  title: string;
  desc: string;
  metrics: { label: string; value: string; trend?: 'up' | 'down' | 'flat'; critical?: boolean }[];
  actions: { label: string; desc: string }[];
  detail: string;
}

const L1_PANELS: OpsPanel[] = [
  { title: 'Alert Queue', desc: 'Active alerts sorted by severity and SLA', metrics: [
    { label: 'Critical', value: '12', critical: true },
    { label: 'High', value: '28' },
    { label: 'Medium', value: '45' },
    { label: 'Low', value: '89' },
  ], actions: [
    { label: 'Triage Next Critical', desc: 'Open the highest-priority unassigned alert' },
    { label: 'View SLA Dashboard', desc: 'Check all active SLA timers' },
  ], detail: 'Total alert volume is 174 across all severities. Critical alerts must be triaged within 15 minutes. 3 alerts are approaching SLA breach.' },
  { title: 'Ticket Updates', desc: 'Recent ticket actions and pending items', metrics: [
    { label: 'Open', value: '3' },
    { label: 'Pending Escalation', value: '2', critical: true },
    { label: 'Closed Today', value: '5' },
    { label: 'SLA Compliance', value: '96.4%', trend: 'up' },
  ], actions: [
    { label: 'Process Pending', desc: 'Review tickets waiting for action' },
    { label: 'Shift Handover', desc: 'Generate shift handover report' },
  ], detail: '2 tickets are pending escalation and require L2 routing. Average triage time today: 8.2 minutes.' },
  { title: 'SLA Timers', desc: 'Active SLA countdowns by severity', metrics: [
    { label: 'Critical SLA', value: '14m remaining', critical: true },
    { label: 'High SLA', value: '48m remaining' },
    { label: 'Breached Today', value: '1', critical: true },
    { label: 'Compliance Rate', value: '97.8%', trend: 'down' },
  ], actions: [
    { label: 'View Breaches', desc: 'Review SLA breaches and root causes' },
  ], detail: 'One SLA breach occurred at 02:14 — critical alert on DC-PROD-01 was not triaged within 15-minute window due to concurrent alert volume.' },
  { title: 'Escalation Queue', desc: 'Pending and completed escalations', metrics: [
    { label: 'Pending', value: '1' },
    { label: 'Completed Today', value: '4' },
    { label: 'Avg Escalation Time', value: '6.3m', trend: 'down' },
  ], actions: [
    { label: 'Review Pending', desc: 'Check escalation that needs routing' },
    { label: 'View History', desc: 'Review past escalation decisions' },
  ], detail: 'One escalation pending: TKT-2024-002 (credential spray on domain controller). L2 analyst assigned but not yet acknowledged.' },
];

const L2_PANELS: OpsPanel[] = [
  { title: 'Investigation Console', desc: 'Active investigations and evidence correlation', metrics: [
    { label: 'Active Cases', value: '3' },
    { label: 'Awaiting Evidence', value: '2' },
    { label: 'Containment Pending', value: '1', critical: true },
    { label: 'Avg Investigation Time', value: '3.4h', trend: 'down' },
  ], actions: [
    { label: 'Open Active Case', desc: 'Continue work on highest-priority case' },
    { label: 'Evidence Dashboard', desc: 'View multi-source evidence status' },
  ], detail: 'INC-2024-042 has containment pending — attacker C2 still active. Evidence from 4 of 6 sources confirmed. Blast radius assessment in progress.' },
  { title: 'Timeline Analysis', desc: 'Attack timeline reconstruction workspace', metrics: [
    { label: 'Current Case', value: 'INC-2024-042' },
    { label: 'Events Correlated', value: '147' },
    { label: 'Duration', value: '4h 32m' },
    { label: 'Sources', value: '6' },
  ], actions: [
    { label: 'View Timeline', desc: 'Open attack timeline for active case' },
    { label: 'Add Evidence', desc: 'Correlate new evidence source' },
  ], detail: 'Timeline spans from initial phishing email (14:23) through credential use (14:47) to data exfiltration attempt (15:01). Lateral movement assessment needed.' },
  { title: 'Evidence Validation', desc: 'Multi-source evidence correlation status', metrics: [
    { label: 'Sources Confirmed', value: '4/6' },
    { label: 'Confidence', value: '87%', trend: 'up' },
    { label: 'Pending Validation', value: '2' },
  ], actions: [
    { label: 'Validate Pending', desc: 'Review unconfirmed evidence sources' },
  ], detail: 'Pending: Network lateral movement indicators (waiting for firewall logs) and AD privilege escalation check (waiting for AD team response).' },
  { title: 'Containment Actions', desc: 'Active and pending containment decisions', metrics: [
    { label: 'Executed', value: '3' },
    { label: 'Pending Approval', value: '1', critical: true },
    { label: 'Business Impact', value: 'MEDIUM' },
  ], actions: [
    { label: 'Execute Pending', desc: 'Review and approve containment action' },
    { label: 'Impact Assessment', desc: 'View business impact of containment' },
  ], detail: 'Pending: Isolate WKSTN-FIN-042. Impact: Finance user (J.Smith) loses access. Risk of delay: attacker may establish additional persistence.' },
];

const L3_PANELS: OpsPanel[] = [
  { title: 'SOC Health', desc: 'Overall performance metrics and trends', metrics: [
    { label: 'MTTD', value: '4.2m', trend: 'down' },
    { label: 'MTTR', value: '18m', trend: 'down' },
    { label: 'FP Rate', value: '23%', trend: 'down' },
    { label: 'SLA Compliance', value: '98.2%', trend: 'up' },
  ], actions: [
    { label: 'Trend Analysis', desc: 'View 90-day performance trends' },
    { label: 'Generate Report', desc: 'Create executive summary report' },
  ], detail: 'All key metrics trending positive. MTTD improved 14% month-over-month after new detection rules deployed. FP rate down 4% from L1 triage quality improvements.' },
  { title: 'Detection Coverage', desc: 'ATT&CK technique coverage assessment', metrics: [
    { label: 'Coverage', value: '68%' },
    { label: 'Critical Gaps', value: '5', critical: true },
    { label: 'Rules Active', value: '342' },
    { label: 'Rules Disabled', value: '23' },
  ], actions: [
    { label: 'View Gap Analysis', desc: 'Review ATT&CK coverage matrix' },
    { label: 'Rule Performance', desc: 'Check detection rule ROI metrics' },
  ], detail: '5 critical gaps identified: T1055 (Process Injection), T1134 (Access Token Manipulation), T1574 (Hijack Execution Flow), T1548 (Abuse Elevation Control), T1218 (System Binary Proxy Execution).' },
  { title: 'Workforce Readiness', desc: 'Team performance and skill assessment', metrics: [
    { label: 'L1 Accuracy', value: '85%', trend: 'up' },
    { label: 'L2 MTTR', value: '3.4h', trend: 'down' },
    { label: 'Training Completion', value: '72%' },
    { label: 'Skill Gaps', value: '3' },
  ], actions: [
    { label: 'View Assessment', desc: 'Review team skill gap analysis' },
    { label: 'Training Plan', desc: 'View current training program status' },
  ], detail: '3 skill gaps: L1 network alert correlation (62% accuracy), L2 memory forensics (no capability), L1 cloud security alerts (limited knowledge).' },
  { title: 'Incident Summaries', desc: 'Post-incident review dashboard', metrics: [
    { label: 'PIRs Pending', value: '3' },
    { label: 'Actions Open', value: '8' },
    { label: 'Actions Completed', value: '12' },
    { label: 'Avg PIR Time', value: '5.2d' },
  ], actions: [
    { label: 'Review PIRs', desc: 'Open pending post-incident reviews' },
    { label: 'Track Actions', desc: 'View improvement action tracker' },
  ], detail: '3 PIRs pending review. 8 improvement actions open across 4 teams. Oldest action: 23 days (network micro-segmentation — blocked by vendor procurement).' },
];

export const PortalCyberOPS = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const panels = role === 'soc_l1' ? L1_PANELS : role === 'soc_l2' ? L2_PANELS : L3_PANELS;
  const [expandedPanel, setExpandedPanel] = useState<number | null>(null);
  const [actionLog, setActionLog] = useState<string[]>([]);

  const handleAction = (panelTitle: string, actionLabel: string) => {
    setActionLog(prev => [`[${new Date().toLocaleTimeString()}] ${panelTitle} → ${actionLabel}`, ...prev.slice(0, 19)]);
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-4">
      <div className="rounded-lg border border-border/30 bg-card/30 p-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold" style={{ borderColor: `hsl(${config.accentHue} / 0.3)`, backgroundColor: `hsl(${config.accentHue} / 0.08)`, color: `hsl(${config.accentForeground})` }}>{config.shortLabel}</div>
          <div>
            <h1 className="text-base font-bold text-foreground tracking-tight">{config.label} — Operations</h1>
            <p className="text-[11px] text-muted-foreground">
              {role === 'soc_l1' ? 'Alert queue, ticket management, and escalation workspace.' :
               role === 'soc_l2' ? 'Investigation console, timeline analysis, and evidence validation.' :
               'SOC health metrics, SLA trends, and strategic oversight.'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {panels.map((panel, i) => (
          <div key={i} className={cn('rounded-lg border bg-card/30 transition-all duration-200', expandedPanel === i ? 'border-border/50' : 'border-border/30 hover:border-border/40')}>
            <button className="w-full text-left p-4" onClick={() => setExpandedPanel(expandedPanel === i ? null : i)}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-foreground tracking-tight">{panel.title}</h3>
                {expandedPanel === i ? <ChevronDown className="w-3.5 h-3.5 text-muted-foreground/40" /> : <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/40" />}
              </div>
              <p className="text-[11px] text-muted-foreground mb-3">{panel.desc}</p>
              <div className="grid grid-cols-2 gap-1.5">
                {panel.metrics.map((m, j) => (
                  <div key={j} className="flex items-center justify-between px-2.5 py-1.5 rounded-md bg-muted/10 border border-border/10">
                    <span className="text-[10px] text-muted-foreground/60">{m.label}</span>
                    <div className="flex items-center gap-1">
                      <span className={cn('text-[11px] font-mono font-bold', m.critical ? 'text-red-400' : 'text-foreground')}>{m.value}</span>
                      {m.trend === 'up' && <TrendingUp className="w-2.5 h-2.5 text-emerald-400" />}
                      {m.trend === 'down' && <TrendingDown className="w-2.5 h-2.5 text-emerald-400" />}
                    </div>
                  </div>
                ))}
              </div>
            </button>

            {expandedPanel === i && (
              <div className="px-4 pb-4 space-y-3 border-t border-border/15 pt-3">
                <p className="text-[11px] text-foreground/70 leading-relaxed">{panel.detail}</p>
                <div className="flex flex-wrap gap-2">
                  {panel.actions.map((action, j) => (
                    <Button key={j} size="sm" variant="outline" className="text-[10px] h-7 gap-1" onClick={() => handleAction(panel.title, action.label)}>
                      <Zap className="w-3 h-3" /> {action.label}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Activity Log */}
      {actionLog.length > 0 && (
        <div className="rounded-lg border border-border/20 bg-card/20 p-4">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2">Operations Log</p>
          <div className="space-y-0.5 max-h-32 overflow-y-auto">
            {actionLog.map((log, i) => (
              <p key={i} className="text-[10px] text-muted-foreground font-mono">{log}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
