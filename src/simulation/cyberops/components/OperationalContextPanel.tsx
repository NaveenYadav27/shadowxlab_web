// 5W1H Operational Context Panel — structured operational thinking overlay for alerts
// Displays WHO, WHAT, WHEN, WHERE, WHY, HOW with acknowledgment gate

import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { LiveAlert, AnalystTier } from '../state/CyberOPSStateEngine';
import {
  User, Shield, Clock, MapPin, HelpCircle, Route,
  CheckCircle2, AlertTriangle, ChevronDown, ChevronRight,
  Building2, Server, Globe, Crosshair, ArrowRight, Zap,
  Landmark
} from 'lucide-react';
import { BusinessImpactAnalysis } from './BusinessImpactAnalysis';

// --- Operational context generators ---

const ASSET_OWNERS: Record<string, string> = {
  'DC-PRIMARY': 'Infrastructure — AD Team',
  'FIN-WS-07': 'Finance — AP/AR Division',
  'MKT-WS-03': 'Marketing — Digital Campaigns',
  'FS-SHARE-01': 'IT Operations — Shared Services',
  'HR-WS-12': 'HR — Employee Records',
  'MAIL-GW-01': 'IT Operations — Email Gateway',
  'prod-customer-data': 'Cloud Engineering — Customer PII',
  'SRV-WEB-01': 'Engineering — Public Web Services',
  'AD-PRIMARY': 'Infrastructure — Active Directory',
  'WKS-HR-07': 'HR — Payroll Processing',
  'DEV-WS-15': 'Engineering — Developer Workstation',
  'GRC-SYSTEM': 'Governance — Compliance Platform',
};

const THREAT_CLASSES: Record<string, string> = {
  'Credential Access': 'Identity Compromise',
  'Execution': 'Malicious Code Execution',
  'Exfiltration': 'Data Theft & Leakage',
  'Lateral Movement': 'Internal Propagation',
  'Initial Access': 'Perimeter Breach Attempt',
  'Defense Evasion': 'Security Control Bypass',
  'Persistence': 'Backdoor Establishment',
  'Impact': 'Business Disruption / Destruction',
  'Command and Control': 'Adversary Communication Channel',
};

const NETWORK_SEGMENTS: Record<string, string> = {
  '10.0.1': 'Core Infrastructure (DC, File Servers)',
  '10.0.2': 'DMZ (Public-Facing Services)',
  '10.0.3': 'Infrastructure Management',
  '10.0.4': 'Marketing & Communications',
  '10.0.5': 'Finance & Treasury',
  '10.0.6': 'Human Resources',
  '10.0.7': 'Engineering & Development',
  '172.16': 'VPN / Remote Access',
  '198.51': 'External / Unknown',
  '203.0': 'External / Known Malicious',
};

const getNetworkSegment = (ip?: string): string => {
  if (!ip) return 'Unknown';
  const prefix = ip.split('.').slice(0, 2).join('.');
  const threeOctet = ip.split('.').slice(0, 3).join('.');
  return NETWORK_SEGMENTS[threeOctet] || NETWORK_SEGMENTS[prefix] || 'External Network';
};

const getResponsibleTier = (severity: string): { tier: AnalystTier; reason: string } => {
  if (severity === 'critical') return { tier: 'L2', reason: 'Critical severity requires L2 investigation. L3 standby for escalation.' };
  if (severity === 'high') return { tier: 'L2', reason: 'High severity assigned to L2. L1 performs initial triage.' };
  return { tier: 'L1', reason: 'Standard severity. L1 triages and escalates if anomalous indicators found.' };
};

const getEscalationRequired = (alert: LiveAlert): { required: boolean; reason: string } => {
  if (alert.severity === 'critical') return { required: true, reason: 'Critical severity mandates L2/L3 involvement and potential CERT-In notification within 6 hours.' };
  if (alert.involvedTools.length >= 4) return { required: true, reason: 'Multi-tool correlation indicates complex attack chain. Cross-team coordination required.' };
  if (alert.slaBreach) return { required: true, reason: 'SLA breach detected. Management escalation per incident management policy.' };
  return { required: false, reason: 'No escalation indicators. Standard investigation workflow applies.' };
};

const getBaselineDeviation = (alert: LiveAlert): string[] => {
  const deviations: string[] = [];
  if (alert.mitreTactic === 'Credential Access') deviations.push('Logon failure volume exceeds 99th percentile for this asset.');
  if (alert.mitreTactic === 'Execution') deviations.push('PowerShell execution with encoding is not standard for this endpoint profile.');
  if (alert.mitreTactic === 'Exfiltration') deviations.push('Outbound data volume to unknown external domain exceeds baseline by 400%.');
  if (alert.mitreTactic === 'Lateral Movement') deviations.push('SMB session initiated from a workstation not authorized for file server access.');
  if (alert.mitreTactic === 'Command and Control') deviations.push('DNS query entropy exceeds normal threshold. Pattern consistent with covert channel.');
  if (alert.mitreTactic === 'Persistence') deviations.push('Account reactivation without corresponding HR or IT ticket. Dormancy period: 180+ days.');
  if (alert.mitreTactic === 'Impact') deviations.push('File modification rate (847 files in 90s) far exceeds normal user behavior profile.');
  if (alert.mitreTactic === 'Defense Evasion') deviations.push('IAM policy modification by non-admin role violates least-privilege baseline.');
  if (alert.mitreTactic === 'Initial Access') deviations.push('Inbound traffic from known threat intelligence IOC or suspicious geographic origin.');
  if (deviations.length === 0) deviations.push('Activity does not match established behavioral baseline for this asset/user combination.');
  return deviations;
};

const getInvestigationPath = (alert: LiveAlert): { tool: string; action: string }[] => {
  const path: { tool: string; action: string }[] = [];
  if (alert.involvedTools.includes('siem')) path.push({ tool: 'AGH-SIEM', action: 'Correlate source events, check related alerts within ±15min window' });
  if (alert.involvedTools.includes('edr')) path.push({ tool: 'AGH-EDR', action: 'Inspect process tree, check parent/child relationships, review command-line args' });
  if (alert.involvedTools.includes('firewall')) path.push({ tool: 'Perimeter Gateway', action: 'Verify traffic direction, check geo-IP, review blocked/allowed connections' });
  if (alert.involvedTools.includes('ids-ips')) path.push({ tool: 'IDS/IPS', action: 'Review matched signatures, check for evasion attempts, validate payload' });
  if (alert.involvedTools.includes('identity-cloud')) path.push({ tool: 'Identity & Cloud', action: 'Check account history, MFA status, privilege level, last access review date' });
  if (alert.involvedTools.includes('soar')) path.push({ tool: 'AGH-SOAR', action: 'Trigger enrichment playbook, check IOC reputation, prepare containment workflow' });
  if (alert.involvedTools.includes('governance-resilience')) path.push({ tool: 'GRC Console', action: 'Map to compliance controls, check regulatory reporting deadlines' });
  if (alert.involvedTools.includes('network-analyzer')) path.push({ tool: 'Network Forensics', action: 'Capture relevant packets, analyze DNS/HTTP patterns, identify C2 indicators' });
  return path;
};

const getContainmentStrategy = (alert: LiveAlert): string[] => {
  const strategies: string[] = [];
  if (alert.severity === 'critical' || alert.mitreTactic === 'Impact') {
    strategies.push('Immediate: Isolate affected endpoint(s) from network');
    strategies.push('Block all communication to identified C2/external IPs at perimeter');
  }
  if (alert.mitreTactic === 'Credential Access' || alert.mitreTactic === 'Persistence') {
    strategies.push('Force password reset for affected accounts');
    strategies.push('Revoke active sessions and disable compromised service accounts');
  }
  if (alert.mitreTactic === 'Exfiltration' || alert.mitreTactic === 'Command and Control') {
    strategies.push('Block external domain/IP at DNS and firewall level');
    strategies.push('Preserve network capture for forensic analysis');
  }
  if (alert.mitreTactic === 'Defense Evasion') {
    strategies.push('Revert unauthorized configuration changes');
    strategies.push('Audit all recent IAM/policy modifications by same actor');
  }
  if (strategies.length === 0) {
    strategies.push('Assess scope before containment to avoid operational disruption');
    strategies.push('Coordinate with asset owner before taking action');
  }
  return strategies;
};

interface OperationalContextPanelProps {
  alert: LiveAlert;
  onAcknowledge: () => void;
  acknowledged: boolean;
}

export const OperationalContextPanel = ({ alert, onAcknowledge, acknowledged }: OperationalContextPanelProps) => {
  const [expandedSection, setExpandedSection] = useState<string | null>('who');

  const responsible = getResponsibleTier(alert.severity);
  const escalation = getEscalationRequired(alert);
  const deviations = getBaselineDeviation(alert);
  const investigationPath = getInvestigationPath(alert);
  const containment = getContainmentStrategy(alert);
  const slaRemaining = Math.max(0, Math.round((alert.slaDeadline - Date.now()) / 60000));
  const assetOwner = alert.affectedAssets.map(a => ASSET_OWNERS[a] || 'Unregistered Asset').join(', ');

  const sections = [
    {
      id: 'who',
      label: 'WHO',
      icon: User,
      color: 'text-primary',
      content: (
        <div className="space-y-2">
          <Row label="System Owner" value={assetOwner} />
          <Row label="Responsible Tier" value={`${responsible.tier} — ${responsible.reason}`} />
          <Row label="Escalation" value={escalation.reason} highlight={escalation.required} />
          {alert.assignedTo && <Row label="Assigned Analyst" value={alert.assignedTo} />}
        </div>
      ),
    },
    {
      id: 'what',
      label: 'WHAT',
      icon: Shield,
      color: 'text-destructive',
      content: (
        <div className="space-y-2">
          <Row label="Threat Classification" value={THREAT_CLASSES[alert.mitreTactic || ''] || alert.mitreTactic || 'Unclassified'} />
          <Row label="Severity" value={alert.severity.toUpperCase()} highlight={alert.severity === 'critical'} />
          <Row label="MITRE ATT&CK" value={`${alert.mitreTactic || 'N/A'} ${alert.mitreId ? `(${alert.mitreId})` : ''}`} />
          <Row label="Asset Criticality" value={alert.affectedAssets.some(a => a.includes('DC-') || a.includes('prod-')) ? 'High — Production/Infrastructure asset' : 'Standard — Workstation/Service'} />
        </div>
      ),
    },
    {
      id: 'when',
      label: 'WHEN',
      icon: Clock,
      color: 'text-warning',
      content: (
        <div className="space-y-2">
          <Row label="Alert Timestamp" value={new Date(alert.createdAt).toLocaleString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', day: '2-digit', month: 'short' })} />
          <Row label="SLA Remaining" value={alert.slaBreach ? 'BREACHED' : `${slaRemaining} minutes`} highlight={alert.slaBreach || slaRemaining < 5} />
          <Row label="SLA Window" value={alert.severity === 'critical' ? '15 minutes (Critical)' : alert.severity === 'high' ? '30 minutes (High)' : '2 hours (Standard)'} />
          {alert.triagedAt && <Row label="Triaged At" value={new Date(alert.triagedAt).toLocaleTimeString('en-GB')} />}
          {alert.investigatedAt && <Row label="Investigation Started" value={new Date(alert.investigatedAt).toLocaleTimeString('en-GB')} />}
        </div>
      ),
    },
    {
      id: 'where',
      label: 'WHERE',
      icon: MapPin,
      color: 'text-success',
      content: (
        <div className="space-y-2">
          <Row label="Endpoint(s)" value={alert.affectedAssets.join(', ')} />
          <Row label="Network Segment" value={getNetworkSegment(alert.sourceIP || alert.destIP)} />
          {alert.sourceIP && <Row label="Source IP" value={`${alert.sourceIP} — ${getNetworkSegment(alert.sourceIP)}`} />}
          {alert.destIP && <Row label="Destination IP" value={`${alert.destIP} — ${getNetworkSegment(alert.destIP)}`} />}
          <Row label="Detection Source" value={alert.source} />
        </div>
      ),
    },
    {
      id: 'why',
      label: 'WHY',
      icon: HelpCircle,
      color: 'text-amber-400',
      content: (
        <div className="space-y-2">
          <div>
            <div className="text-[9px] text-muted-foreground mb-1">Why is this suspicious?</div>
            <p className="text-[11px] text-foreground/90 leading-relaxed">{alert.description}</p>
          </div>
          <div>
            <div className="text-[9px] text-muted-foreground mb-1">Baseline Deviations</div>
            <ul className="space-y-1">
              {deviations.map((d, i) => (
                <li key={i} className="text-[10px] text-foreground/80 flex items-start gap-1.5">
                  <AlertTriangle className="w-3 h-3 text-warning flex-shrink-0 mt-0.5" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'business_impact',
      label: 'BUSINESS IMPACT',
      icon: Landmark,
      color: 'text-amber-400',
      content: (
        <BusinessImpactAnalysis
          alert={{
            id: alert.id,
            severity: alert.severity as "critical" | "high" | "medium" | "low",
            title: alert.title,
            mitreTactic: alert.mitreTactic,
            affectedAssets: alert.affectedAssets,
            timestamp: new Date(alert.createdAt).toISOString(),
          }}
          compact
        />
      ),
    },
    {
      id: 'how',
      label: 'HOW',
      icon: Route,
      color: 'text-primary',
      content: (
        <div className="space-y-3">
          <div>
            <div className="text-[9px] text-muted-foreground mb-1.5">Investigation Path</div>
            <div className="space-y-1">
              {investigationPath.map((step, i) => (
                <div key={i} className="flex items-start gap-2 px-2 py-1.5 rounded-md bg-secondary/10">
                  <span className="text-[9px] font-mono text-primary mt-0.5">{i + 1}.</span>
                  <div>
                    <div className="text-[10px] font-semibold">{step.tool}</div>
                    <div className="text-[9px] text-muted-foreground">{step.action}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[9px] text-muted-foreground mb-1.5">Containment Strategy</div>
            <ul className="space-y-1">
              {containment.map((c, i) => (
                <li key={i} className="text-[10px] text-foreground/80 flex items-start gap-1.5">
                  <Zap className="w-3 h-3 text-primary flex-shrink-0 mt-0.5" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="border border-primary/20 rounded-lg bg-card/80 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border/30 bg-primary/5">
        <div className="flex items-center gap-2">
          <Crosshair className="w-3.5 h-3.5 text-primary" />
          <span className="text-[11px] font-semibold">Operational Context — 5W1H Analysis</span>
        </div>
        <span className="text-[9px] text-muted-foreground font-mono">{alert.id}</span>
      </div>

      {/* Sections */}
      <div className="divide-y divide-border/20">
        {sections.map(section => {
          const Icon = section.icon;
          const isExpanded = expandedSection === section.id;
          return (
            <div key={section.id}>
              <button
                onClick={() => setExpandedSection(isExpanded ? null : section.id)}
                className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-secondary/10 transition-colors"
              >
                <Icon className={cn('w-3.5 h-3.5 flex-shrink-0', section.color)} />
                <span className={cn('text-[11px] font-bold', section.color)}>{section.label}</span>
                {isExpanded ? <ChevronDown className="w-3 h-3 text-muted-foreground ml-auto" /> : <ChevronRight className="w-3 h-3 text-muted-foreground ml-auto" />}
              </button>
              {isExpanded && (
                <div className="px-3 pb-2.5 pt-0.5 animate-in slide-in-from-top-1 duration-150">
                  {section.content}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Acknowledgment Gate */}
      {!acknowledged && (
        <div className="px-3 py-2.5 border-t border-primary/20 bg-primary/5">
          <button
            onClick={onAcknowledge}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-[11px] font-semibold hover:bg-primary/90 transition-colors"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Acknowledge Context — Begin Investigation
          </button>
          <p className="text-[9px] text-muted-foreground text-center mt-1.5">
            Review the operational context above before proceeding. Acknowledging confirms you understand the scope, impact, and investigation path.
          </p>
        </div>
      )}
    </div>
  );
};

// --- Row sub-component ---
const Row = ({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) => (
  <div className="flex items-start gap-2">
    <span className="text-[9px] text-muted-foreground min-w-[100px] flex-shrink-0">{label}</span>
    <span className={cn('text-[10px] leading-relaxed', highlight ? 'text-destructive font-semibold' : 'text-foreground/90')}>{value}</span>
  </div>
);
