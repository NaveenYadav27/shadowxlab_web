import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileCheck, Shield, AlertTriangle, CheckCircle2, XCircle, Clock } from "lucide-react";

interface ComplianceFramework {
  id: string; name: string; shortName: string; compliance: number;
  controls: { id: string; name: string; status: 'compliant' | 'non_compliant' | 'partial' | 'not_applicable'; evidence?: string }[];
}

interface RiskEntry {
  id: string; title: string; category: string; likelihood: 'low' | 'medium' | 'high' | 'very_high';
  impact: 'low' | 'medium' | 'high' | 'critical'; status: 'open' | 'mitigated' | 'accepted';
  owner: string; mitigation: string; dueDate: string;
}

const frameworks: ComplianceFramework[] = [
  { id: 'CF-001', name: 'ISO 27001:2022', shortName: 'ISO 27001', compliance: 78,
    controls: [
      { id: 'A.5.1', name: 'Information Security Policies', status: 'compliant', evidence: 'Policy v3.2 approved 2026-01-15' },
      { id: 'A.8.1', name: 'User Endpoint Devices', status: 'non_compliant', evidence: 'EDR agent outdated on 2 endpoints' },
      { id: 'A.8.5', name: 'Secure Authentication', status: 'partial', evidence: 'MFA not enforced for all service accounts' },
      { id: 'A.8.9', name: 'Configuration Management', status: 'compliant' },
      { id: 'A.8.16', name: 'Monitoring Activities', status: 'compliant', evidence: 'SIEM operational 24/7' },
    ]},
  { id: 'CF-002', name: 'NIST Cybersecurity Framework', shortName: 'NIST CSF', compliance: 82,
    controls: [
      { id: 'ID.AM', name: 'Asset Management', status: 'compliant' },
      { id: 'PR.AC', name: 'Access Control', status: 'partial', evidence: 'PAM deployment 80% complete' },
      { id: 'DE.CM', name: 'Security Continuous Monitoring', status: 'compliant' },
      { id: 'RS.RP', name: 'Response Planning', status: 'compliant' },
      { id: 'RC.RP', name: 'Recovery Planning', status: 'non_compliant', evidence: 'DR test overdue by 30 days' },
    ]},
  { id: 'CF-003', name: 'DPDP Act 2023 (India)', shortName: 'DPDP', compliance: 65,
    controls: [
      { id: 'S.4', name: 'Consent Management', status: 'partial', evidence: 'Cookie consent updated, but app consent pending' },
      { id: 'S.8', name: 'Data Breach Notification (72h)', status: 'compliant', evidence: 'Automated CERT-In notification configured' },
      { id: 'S.11', name: 'Data Protection Officer', status: 'compliant' },
      { id: 'S.13', name: 'Cross-Border Data Transfer', status: 'non_compliant', evidence: 'AWS Mumbai only — but CDN nodes in multiple countries' },
    ]},
];

const risks: RiskEntry[] = [
  { id: 'R-001', title: 'Ransomware via Phishing', category: 'Cyber Threat', likelihood: 'high', impact: 'critical', status: 'open', owner: 'SOC Lead', mitigation: 'Email filtering + EDR + user training', dueDate: '2026-03-01' },
  { id: 'R-002', title: 'Cloud Misconfiguration', category: 'Cloud Security', likelihood: 'medium', impact: 'high', status: 'open', owner: 'Cloud Team', mitigation: 'CSPM deployment + IAM review', dueDate: '2026-02-28' },
  { id: 'R-003', title: 'Insider Threat - Privileged Users', category: 'Identity', likelihood: 'medium', impact: 'high', status: 'mitigated', owner: 'IAM Team', mitigation: 'PAM + session recording + access reviews', dueDate: '2026-02-15' },
  { id: 'R-004', title: 'Third-Party Data Breach', category: 'Supply Chain', likelihood: 'low', impact: 'critical', status: 'accepted', owner: 'CISO', mitigation: 'Vendor assessment program + contract SLAs', dueDate: '2026-04-01' },
  { id: 'R-005', title: 'DPDP Non-Compliance Penalty', category: 'Regulatory', likelihood: 'medium', impact: 'critical', status: 'open', owner: 'DPO', mitigation: 'Consent mechanism + data mapping', dueDate: '2026-03-15' },
];

const controlStatusIcon: Record<string, typeof CheckCircle2> = {
  compliant: CheckCircle2, non_compliant: XCircle, partial: AlertTriangle, not_applicable: Clock,
};
const controlStatusColor: Record<string, string> = {
  compliant: 'text-success', non_compliant: 'text-destructive', partial: 'text-warning', not_applicable: 'text-muted-foreground',
};
const likelihoodColor: Record<string, string> = {
  low: 'text-success', medium: 'text-warning', high: 'text-orange-400', very_high: 'text-destructive',
};
const impactColor: Record<string, string> = {
  low: 'bg-success/20 text-success', medium: 'bg-warning/20 text-warning', high: 'bg-orange-500/20 text-orange-400', critical: 'bg-destructive/20 text-destructive',
};

export const GRCDashboardSimulator = () => {
  const [selectedFramework, setSelectedFramework] = useState<string | null>(null);

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-4 gap-3 p-4 border-b border-border/50">
        {[
          { label: 'Frameworks', value: frameworks.length, color: 'text-foreground' },
          { label: 'Avg Compliance', value: `${Math.round(frameworks.reduce((a, f) => a + f.compliance, 0) / frameworks.length)}%`, color: 'text-primary' },
          { label: 'Open Risks', value: risks.filter(r => r.status === 'open').length, color: 'text-destructive' },
          { label: 'Controls Failed', value: frameworks.reduce((a, f) => a + f.controls.filter(c => c.status === 'non_compliant').length, 0), color: 'text-warning' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
            <div className={cn("text-2xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="compliance" className="flex-1 flex flex-col">
        <TabsList className="mx-4 mt-3 bg-secondary/30 border border-border/30">
          <TabsTrigger value="compliance" className="gap-1.5"><FileCheck className="w-3.5 h-3.5" />Compliance</TabsTrigger>
          <TabsTrigger value="risks" className="gap-1.5"><Shield className="w-3.5 h-3.5" />Risk Register ({risks.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="compliance" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-3 mt-3">
            {frameworks.map(fw => (
              <div key={fw.id} className={cn("rounded-lg border p-3 cursor-pointer transition-all hover:bg-secondary/20", selectedFramework === fw.id ? "border-primary bg-primary/5" : "border-border/30")} onClick={() => setSelectedFramework(selectedFramework === fw.id ? null : fw.id)}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="font-medium text-sm">{fw.name}</div>
                    <div className="text-xs text-muted-foreground">{fw.controls.length} controls mapped</div>
                  </div>
                  <div className={cn("text-2xl font-bold font-display", fw.compliance >= 80 ? 'text-success' : fw.compliance >= 60 ? 'text-warning' : 'text-destructive')}>{fw.compliance}%</div>
                </div>
                <Progress value={fw.compliance} className="h-2" />

                {selectedFramework === fw.id && (
                  <div className="mt-3 pt-3 border-t border-border/30 space-y-1">
                    {fw.controls.map(c => {
                      const Icon = controlStatusIcon[c.status];
                      return (
                        <div key={c.id} className="flex items-center gap-2 text-xs bg-secondary/10 rounded px-2 py-1.5">
                          <Icon className={cn("w-3.5 h-3.5 flex-shrink-0", controlStatusColor[c.status])} />
                          <span className="font-mono text-muted-foreground w-12">{c.id}</span>
                          <span className="flex-1">{c.name}</span>
                          {c.evidence && <span className="text-[10px] text-muted-foreground max-w-[200px] truncate">{c.evidence}</span>}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="risks" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-2 mt-3">
            {risks.map(r => (
              <div key={r.id} className="rounded-lg border border-border/30 p-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="font-medium text-sm">{r.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{r.category} • Owner: {r.owner}</div>
                  </div>
                  <Badge variant="outline" className={cn("text-[10px]", r.status === 'open' ? 'border-destructive/30 text-destructive' : r.status === 'mitigated' ? 'border-success/30 text-success' : 'border-warning/30 text-warning')}>{r.status}</Badge>
                </div>
                <div className="flex items-center gap-4 mt-2 text-xs">
                  <div>Likelihood: <span className={likelihoodColor[r.likelihood]}>{r.likelihood}</span></div>
                  <div>Impact: <Badge variant="outline" className={cn("text-[9px]", impactColor[r.impact])}>{r.impact}</Badge></div>
                  <div className="text-muted-foreground">Due: {r.dueDate}</div>
                </div>
                <div className="text-xs text-muted-foreground mt-1">Mitigation: {r.mitigation}</div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
