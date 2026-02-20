// Attack Chain → Business Cascade — visual MITRE kill chain to business impact flowchart

import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { ArrowDown, AlertTriangle, TrendingDown, Scale, Users, BadgeIndianRupee, Building2 } from 'lucide-react';

interface AttackChainCascadeProps {
  severity: 'critical' | 'high' | 'medium' | 'low';
  mitreTactic?: string;
}

interface CascadeStep {
  stage: string;
  type: 'technical' | 'business';
  description: string;
  timeframe: string;
  icon: typeof AlertTriangle;
  color: string;
}

const CASCADES: Record<string, CascadeStep[]> = {
  Exfiltration: [
    { stage: 'Data Staging', type: 'technical', description: 'Adversary compresses and stages data for extraction', timeframe: 'T+0h', icon: AlertTriangle, color: 'border-destructive/30 bg-destructive/5' },
    { stage: 'Data Exfiltrated', type: 'technical', description: 'Sensitive data leaves organization perimeter via C2 or cloud', timeframe: 'T+2h', icon: AlertTriangle, color: 'border-destructive/40 bg-destructive/10' },
    { stage: 'CERT-In Notification', type: 'business', description: 'Mandatory 6-hour reporting triggered. Legal hold activated.', timeframe: 'T+6h', icon: Scale, color: 'border-warning/30 bg-warning/5' },
    { stage: 'Data Principal Notification', type: 'business', description: 'DPDP Act §8 — affected individuals must be notified', timeframe: 'T+72h', icon: Users, color: 'border-warning/40 bg-warning/10' },
    { stage: 'Media Coverage', type: 'business', description: 'Breach becomes public. Social media sentiment shifts negative.', timeframe: 'T+1w', icon: TrendingDown, color: 'border-amber-500/30 bg-amber-500/5' },
    { stage: 'Stock Price Impact', type: 'business', description: 'Market reacts — 3–7% decline for listed companies (avg)', timeframe: 'T+2w', icon: BadgeIndianRupee, color: 'border-destructive/30 bg-destructive/5' },
    { stage: 'Customer Churn', type: 'business', description: 'CLV erosion 15–40%. Competitor acquisition of affected customers.', timeframe: 'T+1–6mo', icon: Users, color: 'border-destructive/40 bg-destructive/10' },
    { stage: 'Regulatory Penalty', type: 'business', description: 'DPDP Act penalty hearing. Potential ₹250Cr maximum.', timeframe: 'T+6–12mo', icon: Scale, color: 'border-destructive/50 bg-destructive/15' },
  ],
  Impact: [
    { stage: 'Ransomware Deployed', type: 'technical', description: 'Encryption/wiper payload executes across endpoints', timeframe: 'T+0h', icon: AlertTriangle, color: 'border-destructive/30 bg-destructive/5' },
    { stage: 'Operations Halted', type: 'technical', description: 'Production systems offline. Revenue generation stops.', timeframe: 'T+1h', icon: Building2, color: 'border-destructive/40 bg-destructive/10' },
    { stage: 'BCP Activated', type: 'business', description: 'Business Continuity Plan — manual workarounds begin', timeframe: 'T+2h', icon: Building2, color: 'border-warning/30 bg-warning/5' },
    { stage: 'Supply Chain Impact', type: 'business', description: 'Vendor/partner dependencies cascade. SLA breaches begin.', timeframe: 'T+12h', icon: Users, color: 'border-warning/40 bg-warning/10' },
    { stage: 'Revenue Loss', type: 'business', description: 'Per-day revenue impact compounds. CFO activates insurance.', timeframe: 'T+24h', icon: BadgeIndianRupee, color: 'border-destructive/30 bg-destructive/5' },
    { stage: 'Board Emergency Meeting', type: 'business', description: 'Audit Committee convened. CEO accountability review.', timeframe: 'T+48h', icon: Building2, color: 'border-amber-500/30 bg-amber-500/5' },
    { stage: 'Regulatory Inquiry', type: 'business', description: 'CERT-In, RBI (BFSI), SEBI (listed) investigations begin', timeframe: 'T+1w', icon: Scale, color: 'border-destructive/40 bg-destructive/10' },
    { stage: 'Strategic Reset', type: 'business', description: 'M&A plans paused. Transformation roadmap delayed 6–12mo.', timeframe: 'T+1–3mo', icon: TrendingDown, color: 'border-destructive/50 bg-destructive/15' },
  ],
  'Credential Access': [
    { stage: 'Credentials Harvested', type: 'technical', description: 'Valid credentials obtained — brute force, phishing, or dump', timeframe: 'T+0h', icon: AlertTriangle, color: 'border-destructive/30 bg-destructive/5' },
    { stage: 'Lateral Movement', type: 'technical', description: 'Adversary moves to high-value targets using stolen creds', timeframe: 'T+1h', icon: AlertTriangle, color: 'border-destructive/40 bg-destructive/10' },
    { stage: 'Privilege Escalation', type: 'technical', description: 'Domain Admin or equivalent privileges obtained', timeframe: 'T+4h', icon: AlertTriangle, color: 'border-destructive/50 bg-destructive/15' },
    { stage: 'Identity Crisis', type: 'business', description: 'Organization-wide password reset. MFA re-enrollment surge.', timeframe: 'T+6h', icon: Users, color: 'border-warning/30 bg-warning/5' },
    { stage: 'Productivity Loss', type: 'business', description: 'Workforce disrupted by credential resets. Help desk overwhelmed.', timeframe: 'T+24h', icon: Building2, color: 'border-warning/40 bg-warning/10' },
    { stage: 'Trust Erosion', type: 'business', description: 'Insider threat investigation required. Employee morale impact.', timeframe: 'T+1w', icon: Users, color: 'border-amber-500/30 bg-amber-500/5' },
  ],
};

// Default cascade for unmapped tactics
const DEFAULT_CASCADE: CascadeStep[] = [
  { stage: 'Threat Detected', type: 'technical', description: 'Security alert triggered by detection system', timeframe: 'T+0h', icon: AlertTriangle, color: 'border-warning/30 bg-warning/5' },
  { stage: 'Investigation', type: 'technical', description: 'SOC team assesses scope, validates threat legitimacy', timeframe: 'T+15min', icon: AlertTriangle, color: 'border-warning/40 bg-warning/10' },
  { stage: 'Containment Decision', type: 'business', description: 'Business impact weighed against containment actions', timeframe: 'T+1h', icon: Building2, color: 'border-primary/30 bg-primary/5' },
  { stage: 'Regulatory Assessment', type: 'business', description: 'DPO and Legal evaluate notification obligations', timeframe: 'T+4h', icon: Scale, color: 'border-warning/30 bg-warning/5' },
  { stage: 'Recovery', type: 'business', description: 'Systems restored, controls verified, lessons learned', timeframe: 'T+24–72h', icon: Building2, color: 'border-emerald-500/30 bg-emerald-500/5' },
];

export const AttackChainCascade = ({ severity, mitreTactic }: AttackChainCascadeProps) => {
  const cascade = CASCADES[mitreTactic || ''] || DEFAULT_CASCADE;

  return (
    <div className="space-y-0">
      {cascade.map((step, i) => {
        const Icon = step.icon;
        return (
          <div key={i}>
            {i > 0 && (
              <div className="flex justify-center py-0.5">
                <ArrowDown className="w-3 h-3 text-muted-foreground/50" />
              </div>
            )}
            <div className={cn("rounded border p-2 flex items-start gap-2", step.color)}>
              <Icon className="w-3 h-3 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold">{step.stage}</span>
                  <Badge variant="outline" className={cn("text-[7px] px-1 py-0", step.type === 'technical' ? 'border-primary/30 text-primary' : 'border-warning/30 text-warning')}>
                    {step.type === 'technical' ? 'TECHNICAL' : 'BUSINESS'}
                  </Badge>
                  <span className="text-[8px] font-mono text-muted-foreground ml-auto">{step.timeframe}</span>
                </div>
                <p className="text-[9px] text-muted-foreground mt-0.5">{step.description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
