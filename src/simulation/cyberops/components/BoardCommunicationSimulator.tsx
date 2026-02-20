// Board Communication Simulator — auto-generated executive briefing templates
// Students edit and review drafts for CEO, CISO, and CFO audiences

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Building2, Shield, BadgeIndianRupee, FileText, CheckCircle2, Edit } from 'lucide-react';

interface BoardCommsProps {
  severity: 'critical' | 'high' | 'medium' | 'low';
  alertTitle: string;
  mitreTactic?: string;
  affectedAssets: string[];
  timestamp: string;
}

const SEVERITY_IMPACT: Record<string, string> = {
  critical: 'Material risk to enterprise operations and shareholder value',
  high: 'Significant risk requiring executive attention and resource allocation',
  medium: 'Moderate risk contained within operational parameters',
  low: 'Minor risk with limited business impact',
};

export const BoardCommunicationSimulator = ({ severity, alertTitle, mitreTactic, affectedAssets, timestamp }: BoardCommsProps) => {
  const time = new Date(timestamp).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  const [ceoBrief, setCeoBrief] = useState(
`EXECUTIVE INCIDENT BRIEFING — CONFIDENTIAL
Date: ${time}
Classification: ${severity.toUpperCase()} SEVERITY

SITUATION SUMMARY
A ${severity}-severity security incident ("${alertTitle}") has been detected affecting ${affectedAssets.join(', ')}. The incident maps to ${mitreTactic || 'unknown'} adversary technique.

BUSINESS IMPACT
${SEVERITY_IMPACT[severity]}. Affected systems include ${affectedAssets.length} enterprise asset(s). Preliminary financial exposure assessment is in progress.

CURRENT STATUS
• Detection: Confirmed via enterprise SIEM at ${time}
• Containment: ${severity === 'critical' ? 'Emergency containment in progress' : 'Standard containment procedures activated'}
• Investigation: SOC team assigned, root cause analysis underway

REGULATORY OBLIGATIONS
• CERT-In: 6-hour mandatory notification (clock started at detection)
• DPDP Act: 72-hour assessment for personal data impact
• SEBI: Material event assessment pending (listed company obligation)

RECOMMENDED ACTIONS FOR CEO
1. Authorize crisis communication strategy (CMO + Legal review)
2. Approve emergency response spending if >₹50L threshold
3. Schedule board audit committee briefing if incident confirmed material

NEXT UPDATE: [CISO to provide update in 60 minutes]`
  );

  const [cisoBrief, setCisoBrief] = useState(
`TECHNICAL INCIDENT REPORT — CISO BRIEFING
Incident ID: INC-${Date.now().toString(36).toUpperCase()}
Severity: ${severity.toUpperCase()} | MITRE: ${mitreTactic || 'TBD'}
Detection Time: ${time}

TECHNICAL ASSESSMENT
Alert: "${alertTitle}"
Affected Assets: ${affectedAssets.join(', ')}
Kill Chain Stage: ${mitreTactic || 'Under investigation'}
Detection Source: AGH-SIEM correlation engine

INVESTIGATION STATUS
• L1 Triage: Complete — classified as True Positive
• L2 Investigation: In progress — correlating SIEM, EDR, and NDR telemetry
• L3 Threat Hunt: ${severity === 'critical' ? 'Activated — searching for lateral movement indicators' : 'Standby — awaiting L2 findings'}

CONTAINMENT ACTIONS TAKEN
1. ${severity === 'critical' ? 'Affected endpoint(s) isolated from network' : 'Enhanced monitoring enabled on affected assets'}
2. Firewall rules updated to block identified IOCs
3. Affected user accounts flagged for enhanced authentication

METRICS IMPACT
• MTTD: ${severity === 'critical' ? '4 min' : '12 min'} (SLA: ${severity === 'critical' ? '5 min' : '15 min'})
• Current MTTR trajectory: ${severity === 'critical' ? '2.5 hours' : '45 min'}
• SLA Status: ${severity === 'critical' || severity === 'high' ? 'AT RISK' : 'WITHIN BOUNDS'}

CERT-In REPORTING
Status: Draft prepared, pending CISO review
Deadline: ${new Date(new Date(timestamp).getTime() + 6 * 3600000).toLocaleString('en-IN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' })}

RESOURCE REQUIREMENTS
• Additional L2 analyst allocation: ${severity === 'critical' ? 'YES — 2 analysts' : 'NO'}
• External forensics: ${severity === 'critical' ? 'RECOMMENDED' : 'NOT REQUIRED'}
• Legal hold: ${severity === 'critical' || severity === 'high' ? 'ACTIVATED' : 'NOT REQUIRED'}`
  );

  const [cfoBrief, setCfoBrief] = useState(
`FINANCIAL EXPOSURE ASSESSMENT — CFO BRIEFING
Incident: "${alertTitle}" | Severity: ${severity.toUpperCase()}
Date: ${time}

IMMEDIATE FINANCIAL IMPACT
• Incident Response Costs: ₹${severity === 'critical' ? '50–150' : severity === 'high' ? '20–60' : '5–15'}L (IR team, forensics, remediation)
• Business Disruption: ₹${severity === 'critical' ? '100–500' : severity === 'high' ? '30–100' : '5–20'}L (estimated revenue impact)
• Emergency Spending: ${severity === 'critical' ? 'Requires CEO approval (>₹50L threshold)' : 'Within CISO operational budget'}

REGULATORY PENALTY EXPOSURE
• DPDP Act 2023: Up to ₹250Cr (if personal data breach confirmed)
• CERT-In Non-compliance: IT Act penalties + regulatory scrutiny
• PCI-DSS: ${affectedAssets.some(a => a.includes('FIN')) ? 'Potential card brand fines if payment data affected' : 'Not applicable'}

INSURANCE ASSESSMENT
• Notification to insurer: Required within 48 hours (policy terms)
• Estimated claim range: ₹${severity === 'critical' ? '80–300' : severity === 'high' ? '25–80' : '5–20'}L
• Coverage risks: Check exclusions for ${mitreTactic === 'Impact' ? 'ransomware/nation-state' : 'negligence/insider'} scenarios

MATERIALITY ASSESSMENT (SEBI/Ind AS)
• Material event threshold: Review against company-specific criteria
• Ind AS 37 provision: ${severity === 'critical' ? 'LIKELY REQUIRED — contingent liability for penalties' : 'Monitor — provision if probability increases'}
• Auditor notification: ${severity === 'critical' ? 'REQUIRED — inform statutory auditors' : 'Not yet required'}

RECOMMENDED CFO ACTIONS
1. Activate cyber insurance claim process
2. ${severity === 'critical' ? 'Prepare board audit committee financial impact presentation' : 'Document costs for quarterly board report'}
3. Reserve budget for potential regulatory penalty (₹${severity === 'critical' ? '50–250' : '10–50'}L provision)`
  );

  const tabs = [
    { id: 'ceo', label: 'CEO 1-Pager', icon: Building2, content: ceoBrief, setter: setCeoBrief },
    { id: 'ciso', label: 'CISO Technical', icon: Shield, content: cisoBrief, setter: setCisoBrief },
    { id: 'cfo', label: 'CFO Financial', icon: BadgeIndianRupee, content: cfoBrief, setter: setCfoBrief },
  ];

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 text-[8px] text-muted-foreground">
        <Edit className="w-3 h-3" />
        Auto-generated from alert metadata. Edit to practise executive communication — assess clarity, urgency tone, regulatory mention, and actionable recommendations.
      </div>

      <Tabs defaultValue="ceo" className="w-full">
        <TabsList className="bg-secondary/20 border border-border/20 h-7">
          {tabs.map(t => {
            const Icon = t.icon;
            return (
              <TabsTrigger key={t.id} value={t.id} className="text-[9px] gap-1 h-6 px-2">
                <Icon className="w-3 h-3" />{t.label}
              </TabsTrigger>
            );
          })}
        </TabsList>
        {tabs.map(t => (
          <TabsContent key={t.id} value={t.id}>
            <textarea
              value={t.content}
              onChange={e => t.setter(e.target.value)}
              className="w-full h-64 px-3 py-2 text-[9px] font-mono leading-relaxed bg-background/50 border border-border/20 rounded-md resize-y focus:outline-none focus:ring-1 focus:ring-primary/30 text-foreground/80"
            />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};
