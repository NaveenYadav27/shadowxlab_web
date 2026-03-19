import React from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { MetricCard, ProgressMetric } from '@eops/components/enterprise/MetricCard';
import { DataTable, RecordIdCell, StateCell, DateCell } from '@eops/components/enterprise/DataTable';
import { ContextHelp } from '@eops/components/enterprise/ContextHelp';
import { SmartText, TermTooltip } from '@eops/components/enterprise/TermTooltip';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AuditFinding, Risk, ComplianceCase } from '@eops/types/enterprise';
import { 
  Shield, AlertTriangle, Scale, Building, TrendingDown,
  CheckCircle, Clock, FileWarning, ArrowUpRight, Gavel, Eye
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function GRCDashboard() {
  const { 
    grcMetrics, currentRole, closeAuditFinding, acceptRisk, escalateItem,
    risks, auditFindings, complianceCases, vendorRisks
  } = useEnterprise();
  const [selectedFindingId, setSelectedFindingId] = React.useState<string | null>(null);
  const selectedFinding = selectedFindingId ? auditFindings.find(f => f.id === selectedFindingId) || null : null;

  const isCISO = currentRole === 'ciso';
  const canCloseFindings = ['internal_auditor', 'grc_program_manager', 'ciso'].includes(currentRole);

  const findingColumns = [
    { key: 'number', header: 'Finding ID', width: '140px',
      render: (f: AuditFinding) => <RecordIdCell id={f.number} /> },
    { key: 'severity', header: 'Severity', width: '100px',
      render: (f: AuditFinding) => {
        const variants: Record<string, 'critical' | 'warning' | 'info' | 'muted'> = {
          'critical': 'critical', 'high': 'warning', 'medium': 'info', 'low': 'muted',
        };
        return <Badge variant={variants[f.severity]}>{f.severity}</Badge>;
      }
    },
    { key: 'title', header: 'Finding',
      render: (f: AuditFinding) => <SmartText text={f.title} /> },
    { key: 'status', header: 'Status', width: '130px',
      render: (f: AuditFinding) => {
        const variants: Record<string, 'success' | 'warning' | 'info' | 'muted'> = {
          'open': 'warning', 'in_progress': 'info', 'pending_validation': 'info', 'closed': 'success',
        };
        return <StateCell state={f.status} variant={variants[f.status]} />;
      }
    },
    { key: 'owner', header: 'Owner', width: '130px' },
    { key: 'dueDate', header: 'Due Date', width: '120px',
      render: (f: AuditFinding) => {
        const isOverdue = new Date(f.dueDate) < new Date() && f.status !== 'closed';
        return (
          <span className={cn("text-sm", isOverdue && "text-critical font-medium")}>
            {isOverdue && '⚠ '}{f.dueDate}
          </span>
        );
      }
    },
    { key: 'regulatoryImpact', header: 'Reg. Impact', width: '100px',
      render: (f: AuditFinding) => f.regulatoryImpact 
        ? <Badge variant="critical">Yes</Badge> 
        : <span className="text-muted-foreground">No</span>
    },
  ];

  const getFindingVariant = (f: AuditFinding): 'critical' | 'warning' | 'info' | 'default' => {
    if (f.severity === 'critical') return 'critical';
    if (f.severity === 'high' || (new Date(f.dueDate) < new Date() && f.status !== 'closed')) return 'warning';
    if (f.status === 'in_progress') return 'info';
    return 'default';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <Card variant="warning" className="border-l-4">
        <CardContent className="py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
                <Gavel className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Active Regulatory Scenario</p>
                <p className="text-sm text-muted-foreground">
                  Regulator inspection announced + data incident suspected at Orion Financial Services
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="critical">ELEVATED SCRUTINY</Badge>
              <Badge variant="warning"><TermTooltip term="SLA">72h SLA</TermTooltip> Active</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        <MetricCard title="Risk Score" value={grcMetrics.overallRiskScore} subtitle="out of 100"
          variant={grcMetrics.overallRiskScore > 70 ? 'warning' : 'default'}
          trend="down" trendValue="-3 this week" icon={<AlertTriangle className="w-5 h-5" />} />
        <MetricCard title="Open Findings" value={grcMetrics.openFindings}
          variant={grcMetrics.openFindings > 10 ? 'warning' : 'default'} icon={<FileWarning className="w-5 h-5" />} />
        <MetricCard title="Critical Findings" value={grcMetrics.criticalFindings}
          variant={grcMetrics.criticalFindings > 0 ? 'critical' : 'success'} icon={<AlertTriangle className="w-5 h-5" />} />
        <MetricCard title="Compliance" value={`${grcMetrics.complianceScore}%`}
          variant={grcMetrics.complianceScore < 80 ? 'warning' : 'success'} icon={<Scale className="w-5 h-5" />} />
        <MetricCard title="Overdue Items" value={grcMetrics.overdueItems}
          variant={grcMetrics.overdueItems > 0 ? 'critical' : 'success'} icon={<Clock className="w-5 h-5" />} />
        <MetricCard title="Pending Approvals" value={grcMetrics.pendingApprovals}
          subtitle={isCISO ? "Awaiting your decision" : "Escalated to CISO"} icon={<Eye className="w-5 h-5" />} />
        <MetricCard title="Vendor Alerts" value={grcMetrics.vendorAlerts}
          variant={grcMetrics.vendorAlerts > 2 ? 'warning' : 'default'} icon={<Building className="w-5 h-5" />} />
      </div>

      {isCISO && (
        <Card variant="elevated" className="border-primary/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <TermTooltip term="CISO">CISO</TermTooltip> Decision Console
            </CardTitle>
            <CardDescription>Executive authority actions - high impact decisions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {risks.filter(r => r.status === 'assessed' || r.status === 'mitigating').slice(0, 3).map(risk => (
                <Card key={risk.id} variant="interactive" className="relative">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <RecordIdCell id={risk.number} />
                      <Badge variant={risk.riskScore > 12 ? 'critical' : 'warning'}>Score: {risk.riskScore}</Badge>
                    </div>
                    <p className="text-sm font-medium mb-3 line-clamp-2"><SmartText text={risk.title} /></p>
                    <div className="flex gap-2">
                      <Button size="xs" variant="success" onClick={() => acceptRisk(risk.id, 'Accepted by CISO')}>
                        Accept Risk
                      </Button>
                      <Button size="xs" variant="outline" onClick={() => escalateItem('risk', risk.id)}>
                        Demand Remediation
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <ContextHelp
                  what="Control deficiencies identified during audits requiring remediation"
                  why="Open findings represent regulatory exposure and potential penalties"
                  consequence="Regulatory fines, audit qualifications, executive escalation"
                >
                  <TermTooltip term="Audit Finding">Audit Findings</TermTooltip>
                </ContextHelp>
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="critical">{auditFindings.filter(f => f.severity === 'critical' && f.status !== 'closed').length} critical</Badge>
                <Badge variant="outline">{auditFindings.filter(f => f.status !== 'closed').length} open</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <DataTable
                data={auditFindings.filter(f => f.status !== 'closed')}
                columns={findingColumns}
                getRowId={(f) => f.id}
                getRowVariant={getFindingVariant}
                onRowClick={(f) => setSelectedFindingId(f.id)}
                selectedId={selectedFinding?.id}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {selectedFinding ? (
            <Card variant={getFindingVariant(selectedFinding)}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <RecordIdCell id={selectedFinding.number} />
                  <Badge variant={selectedFinding.severity === 'critical' ? 'critical' : selectedFinding.severity === 'high' ? 'warning' : 'info'}>
                    {selectedFinding.severity}
                  </Badge>
                </div>
                <CardTitle className="text-base mt-2"><SmartText text={selectedFinding.title} /></CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground"><SmartText text={selectedFinding.description} /></p>
                
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Audit</span>
                    <p className="font-medium">{selectedFinding.auditName}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground"><TermTooltip term="Control">Control Ref</TermTooltip></span>
                    <p className="font-mono">{selectedFinding.controlRef}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Owner</span>
                    <p className="font-medium">{selectedFinding.owner}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground"><TermTooltip term="Evidence">Evidence</TermTooltip></span>
                    <p className={selectedFinding.evidenceProvided ? "text-success" : "text-warning"}>
                      {selectedFinding.evidenceProvided ? 'Provided' : 'Required'}
                    </p>
                  </div>
                </div>

                {selectedFinding.remediationPlan && (
                  <div className="p-3 bg-muted rounded-lg">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      <TermTooltip term="Remediation Plan">Remediation Plan</TermTooltip>
                    </span>
                    <p className="text-sm mt-1"><SmartText text={selectedFinding.remediationPlan} /></p>
                  </div>
                )}

                {selectedFinding.regulatoryImpact && (
                  <div className="p-3 bg-critical/10 border border-critical/20 rounded-lg">
                    <div className="flex items-center gap-2 text-critical text-sm font-medium">
                      <Gavel className="w-4 h-4" />
                      Regulatory Impact - Requires Priority Resolution
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  {canCloseFindings && selectedFinding.status !== 'closed' && selectedFinding.evidenceProvided && (
                    <Button variant="success" className="flex-1" onClick={() => closeAuditFinding(selectedFinding.id)}>
                      <CheckCircle className="w-4 h-4" />
                      Close Finding
                    </Button>
                  )}
                  <Button variant="outline" size="icon" onClick={() => escalateItem('finding', selectedFinding.id)}>
                    <ArrowUpRight className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card variant="glass">
              <CardContent className="py-12 text-center text-muted-foreground">
                <FileWarning className="w-10 h-10 mx-auto mb-3 opacity-50" />
                <p>Select a finding to view details</p>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <ContextHelp
                  what="Third-party vendors with elevated risk indicators"
                  why="Vendors with access to sensitive data pose significant compliance risk"
                  consequence="Data breach, regulatory penalties, contract violations"
                >
                  <TermTooltip term="Vendor Risk">Vendor Risk Alerts</TermTooltip>
                </ContextHelp>
                <Badge variant="warning">{vendorRisks.filter(v => v.issues > 0).length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {vendorRisks.filter(v => v.issues > 0).map(vendor => (
                  <div key={vendor.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{vendor.vendorName}</p>
                      <p className="text-xs text-muted-foreground">
                        {vendor.criticalService && <span className="text-critical">Critical Service • </span>}
                        {vendor.issues} open issues
                      </p>
                    </div>
                    <Badge variant={vendor.riskTier === 'critical' ? 'critical' : vendor.riskTier === 'high' ? 'warning' : 'info'}>
                      {vendor.riskTier}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ContextHelp
              what="Active compliance investigations and remediation efforts"
              why="Compliance cases may require regulator notification within strict timeframes"
              consequence="Mandatory breach notification, regulatory investigation, reputational damage"
            >
              Active Compliance Cases
            </ContextHelp>
            <Badge variant="warning">{complianceCases.filter(c => c.status !== 'closed').length} active</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {complianceCases.map(ccase => (
              <Card key={ccase.id} variant={ccase.priority === 'critical' ? 'critical' : ccase.escalated ? 'warning' : 'interactive'}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <RecordIdCell id={ccase.number} />
                    <Badge variant={ccase.framework === 'GDPR' ? 'info' : ccase.framework === 'SOC2' ? 'success' : 'warning'}>
                      {ccase.framework}
                    </Badge>
                  </div>
                  <p className="text-sm font-medium mb-2 line-clamp-2"><SmartText text={ccase.title} /></p>
                  <div className="flex items-center justify-between text-xs">
                    <span className={cn(
                      "flex items-center gap-1",
                      ccase.priority === 'critical' && "text-critical",
                      ccase.priority === 'high' && "text-warning"
                    )}>
                      {ccase.priority === 'critical' && <AlertTriangle className="w-3 h-3" />}
                      {ccase.priority}
                    </span>
                    {ccase.escalated && <Badge variant="warning" className="text-xs">Escalated</Badge>}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
