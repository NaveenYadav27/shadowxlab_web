// CyberOPS Alert 5W1H Investigation Guide
// Provides structured analytical thinking with recommended analysis for every alert

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Users, FileQuestion, Clock, MapPin, HelpCircle, Wrench,
  CheckCircle2, ChevronDown, ChevronUp, Target, Lightbulb, Eye, EyeOff
} from "lucide-react";
import { SOCWorkflowGuide } from "./SOCWorkflowGuide";

export interface AlertContext {
  severity: string;
  source: string;
  description: string;
  affectedAssets?: string[];
  mitreTactic?: string;
  mitreId?: string;
  timestamp?: string;
  hostname?: string;
  user?: string;
  sourceIP?: string;
  destIP?: string;
}

// Module-level cache to persist responses across unmount/remount cycles
const responseCache = new Map<string, Record<string, string>>();
const revealedCache = new Map<string, Set<string>>();

interface Alert5W1HPanelProps {
  alert: AlertContext;
  alertId?: string; // unique ID to persist responses across unmount/remount
  onComplete?: () => void;
  className?: string;
}

interface Section {
  key: string;
  label: string;
  icon: typeof Users;
  prompts: (alert: AlertContext) => string[];
  recommended: (alert: AlertContext) => string;
}

const SECTIONS: Section[] = [
  {
    key: 'who', label: 'WHO', icon: Users,
    prompts: (a) => [
      `Who is affected by this ${a.severity} alert?`,
      a.user ? `Is ${a.user} authorized for this activity?` : 'Which user or service account is involved?',
      'Who should handle this level of incident (L1/L2/L3)?',
      a.hostname ? `Who owns or manages ${a.hostname}?` : 'Which system owner should be notified?',
    ],
    recommended: (a) => {
      const tier = a.severity === 'critical' ? 'L2/L3 Analyst — immediate escalation required' :
        a.severity === 'high' ? 'L2 Analyst with L1 triage support' : 'L1 Analyst — standard triage';
      const affected = a.user ? `Primary affected entity: ${a.user}.` : 'No specific user identified — investigate service accounts and system processes.';
      const owner = a.hostname ? `System owner for ${a.hostname} must be identified via CMDB and notified per SLA.` :
        a.affectedAssets?.length ? `Asset owners for ${a.affectedAssets.join(', ')} require notification.` : 'Identify asset owner through CMDB lookup.';
      return `${affected} Handling responsibility: ${tier}. ${owner} Stakeholders: SOC Manager, ${a.severity === 'critical' || a.severity === 'high' ? 'CISO (if confirmed), ' : ''}relevant department head.`;
    }
  },
  {
    key: 'what', label: 'WHAT', icon: FileQuestion,
    prompts: (a) => [
      `What exactly is happening? (${a.description})`,
      `What type of threat does this represent?`,
      a.affectedAssets?.length ? `What assets are at risk: ${a.affectedAssets.join(', ')}?` : 'What assets or data could be impacted?',
      a.mitreId ? `What MITRE technique (${a.mitreId}) does this map to?` : 'What attack vector is indicated?',
    ],
    recommended: (a) => {
      const threat = a.mitreTactic ? `This maps to MITRE ATT&CK tactic: ${a.mitreTactic}${a.mitreId ? ` (${a.mitreId})` : ''}.` : '';
      const assets = a.affectedAssets?.length ? `Affected assets: ${a.affectedAssets.join(', ')} — verify criticality in asset inventory.` : '';
      const srcContext = a.source ? `Alert source: ${a.source} detection engine.` : '';
      return `${srcContext} ${a.description}. ${threat} ${assets} Classify threat type: determine if this is reconnaissance, exploitation, lateral movement, exfiltration, or impact. Cross-reference with existing open incidents for correlation.`;
    }
  },
  {
    key: 'when', label: 'WHEN', icon: Clock,
    prompts: (a) => [
      a.timestamp ? `When did this alert fire? (${new Date(a.timestamp).toLocaleString()})` : 'When did this activity begin?',
      'Is this ongoing or a historical event?',
      'Is timing critical to SLA or regulatory reporting?',
      'Are there correlated events in the same timeframe?',
    ],
    recommended: (a) => {
      const time = a.timestamp ? `Alert triggered: ${new Date(a.timestamp).toLocaleString()}.` : 'Timestamp must be verified from source logs.';
      const sla = a.severity === 'critical' ? 'SLA: 15-minute response, 4-hour resolution. CERT-In 6-hour reporting if confirmed breach.' :
        a.severity === 'high' ? 'SLA: 30-minute response, 8-hour resolution. DPDP Act 72-hour notification if PII involved.' :
        'SLA: 2-hour response. Standard operational priority.';
      return `${time} ${sla} Investigate: query SIEM for correlated events ±30 minutes from this timestamp. Check if this is part of an ongoing campaign or isolated event. Determine MTTD — how long was this activity active before detection?`;
    }
  },
  {
    key: 'where', label: 'WHERE', icon: MapPin,
    prompts: (a) => [
      a.sourceIP ? `Where did this originate? (Source: ${a.sourceIP})` : 'Where is the source of this activity?',
      a.destIP ? `Where is the target? (Destination: ${a.destIP})` : 'Which endpoint or segment is targeted?',
      a.hostname ? `Is ${a.hostname} in a critical network zone (DMZ, internal, cloud)?` : 'Which network zone is affected?',
      'Is this internal lateral movement or external ingress?',
    ],
    recommended: (a) => {
      const src = a.sourceIP ? `Source: ${a.sourceIP} — verify via threat intelligence feeds (Tor exit nodes, known C2 infrastructure, geolocation).` : 'Source identification required — check proxy logs, firewall sessions.';
      const dst = a.destIP ? `Target: ${a.destIP} — identify zone (DMZ/internal/cloud) and business criticality.` : '';
      const host = a.hostname ? `${a.hostname} — verify network segment, VLAN assignment, and proximity to critical assets.` : '';
      const internal = a.sourceIP?.startsWith('10.') || a.sourceIP?.startsWith('192.168.') ? 'Internal source detected — investigate for compromised endpoint or insider activity.' : 'External source — verify against threat intelligence and geo-IP databases.';
      return `${src} ${dst} ${host} ${internal} Map the attack path: source → intermediate hops → target. Identify blast radius.`;
    }
  },
  {
    key: 'why', label: 'WHY', icon: HelpCircle,
    prompts: (a) => [
      'Why might this activity have occurred?',
      a.mitreTactic ? `Why would an attacker use ${a.mitreTactic} at this stage?` : 'What is the likely attack motivation?',
      'Why does this matter to business continuity?',
      'Could this be a false positive? What evidence supports or refutes?',
    ],
    recommended: (a) => {
      const motivation = a.mitreTactic === 'Initial Access' ? 'Attacker establishing foothold — could be automated scanning or targeted intrusion. Business impact: potential for full compromise if unchecked.' :
        a.mitreTactic === 'Execution' ? 'Code execution indicates active exploitation. If legitimate admin activity, verify change ticket. Otherwise, treat as confirmed compromise.' :
        a.mitreTactic === 'Credential Access' ? 'Credential harvesting indicates pre-exfiltration or privilege escalation phase. Business impact: potential domain-wide compromise if domain admin credentials exposed.' :
        a.mitreTactic === 'Exfiltration' ? 'Data leaving the network — regulatory impact (DPDP Act, GDPR). Immediate containment priority. Verify data classification of target systems.' :
        a.mitreTactic === 'Impact' ? 'Destructive action in progress. Business continuity at risk. Immediate containment required. Activate incident response playbook.' :
        a.mitreTactic === 'Lateral Movement' ? 'Attacker expanding access within the network. Containment window is narrowing. Identify all touched systems immediately.' :
        a.mitreTactic === 'Command and Control' ? 'Active C2 channel — attacker has persistent access. Identify beacon frequency, data volume, and connected assets.' :
        a.mitreTactic === 'Defense Evasion' ? 'Attacker attempting to evade detection — security tool tampering or log manipulation. Verify integrity of monitoring systems.' :
        `Assess motivation based on target value and attack pattern. Consider: financial gain, espionage, disruption, or insider threat.`;
      const fpCheck = a.severity === 'low' ? 'Higher false positive probability — correlate with baseline before escalating.' :
        a.severity === 'critical' ? 'Low FP tolerance at this severity. Treat as true positive until proven otherwise.' :
        'Verify against baseline behavior and change management records before classifying.';
      return `${motivation} ${fpCheck}`;
    }
  },
  {
    key: 'how', label: 'HOW', icon: Wrench,
    prompts: (a) => [
      'How should this be investigated further?',
      `How should containment be approached for a ${a.severity} alert?`,
      'How could incorrect action worsen the situation?',
      'How should findings be documented and escalated?',
    ],
    recommended: (a) => {
      const investigate = a.source === 'EDR' ? 'Pull process tree, command-line arguments, parent-child relationships. Check file hashes against threat intel. Review endpoint timeline for pre/post activity.' :
        a.source === 'IDS/IPS' ? 'Examine payload signatures, verify rule accuracy. Cross-reference source IP with firewall logs and SIEM events. Check for evasion attempts.' :
        a.source === 'Firewall' ? 'Review session logs for source/destination patterns. Check geo-IP, traffic volume anomalies, and protocol misuse. Verify against firewall change log.' :
        a.source === 'SOAR' ? 'Review playbook execution history. Verify automated actions completed correctly. Check for manual approval requirements before proceeding.' :
        'Correlate across SIEM, EDR, and network logs. Build timeline of events. Identify indicators of compromise (IOCs) for threat intel enrichment.';
      const containment = a.severity === 'critical' ? 'Immediate containment: isolate affected endpoint, block source IP at perimeter, disable compromised accounts. Preserve forensic evidence before remediation.' :
        a.severity === 'high' ? 'Controlled containment: monitor before isolating. Ensure evidence preservation. Coordinate with asset owner before disruptive actions.' :
        'Standard investigation: gather evidence, document findings, escalate only if threat is confirmed. Avoid premature containment that could alert the attacker.';
      const risk = 'Incorrect action risks: premature isolation may alert attacker to pivot faster. Blocking without evidence preservation destroys forensic value. Uncoordinated response may violate change management or regulatory requirements.';
      return `${investigate} ${containment} ${risk} Document all actions in incident ticket with timestamps.`;
    }
  },
];

export function Alert5W1HPanel({ alert, alertId, onComplete, className }: Alert5W1HPanelProps) {
  const cacheKey = alertId || `${alert.source}-${alert.description}`.slice(0, 60);
  const [responses, setResponses] = useState<Record<string, string>>(() => responseCache.get(cacheKey) || {});
  const [expandedSection, setExpandedSection] = useState<string>('who');
  const [isMinimized, setIsMinimized] = useState(false);
  const [revealedSections, setRevealedSections] = useState<Set<string>>(() => revealedCache.get(cacheKey) || new Set());

  const completedSections = SECTIONS.filter(s => (responses[s.key]?.trim().length || 0) >= 5);
  const allComplete = completedSections.length === SECTIONS.length;

  const handleResponseChange = (key: string, value: string) => {
    setResponses(prev => {
      const next = { ...prev, [key]: value };
      responseCache.set(cacheKey, next);
      return next;
    });
  };

  const toggleReveal = (key: string) => {
    setRevealedSections(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key); else next.add(key);
      revealedCache.set(cacheKey, next);
      return next;
    });
  };

  if (isMinimized) {
    return (
      <button
        onClick={() => setIsMinimized(false)}
        className={cn(
          "w-full flex items-center justify-between px-3 py-2 rounded-lg border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors",
          className
        )}
      >
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold">5W1H Investigation Guide</span>
          <span className="text-[10px] text-muted-foreground">
            {completedSections.length}/{SECTIONS.length} completed
          </span>
        </div>
        <div className="flex items-center gap-1">
          {SECTIONS.map(s => (
            <div
              key={s.key}
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                (responses[s.key]?.trim().length || 0) >= 5 ? "bg-success" : "bg-muted-foreground/30"
              )}
            />
          ))}
          <ChevronDown className="w-3 h-3 text-muted-foreground ml-1" />
        </div>
      </button>
    );
  }

  return (
    <div className={cn("rounded-lg border border-primary/20 bg-card/80 overflow-hidden", className)}>
      {/* Header */}
      <div className="px-3 py-2 bg-primary/5 border-b border-primary/20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" />
          <div>
            <h4 className="text-xs font-semibold">5W1H Investigation Guide</h4>
            <p className="text-[9px] text-muted-foreground">Analyze before you act. Reveal recommended analysis after your attempt.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            {SECTIONS.map(s => (
              <div
                key={s.key}
                className={cn(
                  "h-1 w-4 rounded-full transition-colors",
                  (responses[s.key]?.trim().length || 0) >= 5 ? "bg-success" : "bg-secondary/50"
                )}
              />
            ))}
          </div>
          <button onClick={() => setIsMinimized(true)} className="p-0.5 hover:bg-secondary/30 rounded">
            <ChevronUp className="w-3 h-3 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Sections */}
      <div className="p-2 space-y-1 max-h-[420px] overflow-y-auto">
        {SECTIONS.map(({ key, label, icon: Icon, prompts, recommended }) => {
          const isExpanded = expandedSection === key;
          const isDone = (responses[key]?.trim().length || 0) >= 5;
          const alertPrompts = prompts(alert);
          const isRevealed = revealedSections.has(key);
          const recommendedText = recommended(alert);

          return (
            <div key={key} className={cn(
              "rounded-lg border transition-all",
              isDone ? "border-success/30 bg-success/5" : "border-border/30"
            )}>
              <button
                onClick={() => setExpandedSection(isExpanded ? '' : key)}
                className="w-full flex items-center gap-2 px-2.5 py-2 text-left"
              >
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-success flex-shrink-0" />
                ) : (
                  <Icon className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                )}
                <span className="text-[11px] font-semibold">{label}</span>
                {isDone && <span className="text-[9px] text-success ml-auto">✓</span>}
              </button>
              {isExpanded && (
                <div className="px-2.5 pb-2.5 space-y-1.5">
                  <ul className="space-y-0.5">
                    {alertPrompts.map((q, i) => (
                      <li key={i} className="text-[10px] text-muted-foreground flex items-start gap-1">
                        <span className="text-primary mt-0.5">•</span>
                        {q}
                      </li>
                    ))}
                  </ul>
                  <Textarea
                    value={responses[key] || ''}
                    onChange={e => handleResponseChange(key, e.target.value)}
                    placeholder={`Your ${label} analysis...`}
                    className="min-h-[48px] text-[11px]"
                    rows={2}
                  />

                  {/* Recommended Analysis Toggle */}
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleReveal(key); }}
                    className={cn(
                      "w-full flex items-center gap-1.5 px-2 py-1.5 rounded text-[10px] font-medium transition-colors",
                      isRevealed
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : "bg-secondary/30 text-muted-foreground hover:bg-secondary/50 border border-border/30"
                    )}
                  >
                    {isRevealed ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    <Lightbulb className="w-3 h-3" />
                    {isRevealed ? 'Hide Recommended Analysis' : 'Reveal Recommended Analysis'}
                  </button>

                  {isRevealed && (
                    <div className="rounded-lg border border-primary/20 bg-primary/5 p-2.5 space-y-1">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Lightbulb className="w-3 h-3 text-primary" />
                        <span className="text-[10px] font-semibold text-primary">Senior Analyst Perspective</span>
                      </div>
                      <p className="text-[10px] text-foreground leading-relaxed">
                        {recommendedText}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
        {/* SOC Workflow Handling Guide — auto-matched to this alert */}
        <SOCWorkflowGuide
          description={alert.description}
          mitreId={alert.mitreId}
          severity={alert.severity}
          className="mt-1"
        />
        </div>

      {/* Footer */}
      {onComplete && (
        <div className="px-3 py-2 border-t border-border/30">
          <Button
            onClick={onComplete}
            disabled={!allComplete}
            size="sm"
            className="w-full text-xs h-7"
          >
            {allComplete
              ? 'Investigation Analysis Complete — Proceed'
              : `Complete ${SECTIONS.length - completedSections.length} remaining sections`}
          </Button>
        </div>
      )}
    </div>
  );
}
