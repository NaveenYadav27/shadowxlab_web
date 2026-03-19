import React, { useState } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { complianceCases } from '@eops/data/mockData';
import { DataTable, RecordIdCell, StateCell } from '@eops/components/enterprise/DataTable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ComplianceCase } from '@eops/types/enterprise';
import { 
  FileWarning, 
  AlertTriangle,
  Clock,
  Shield,
  User,
  Calendar,
  ArrowUpRight,
  CheckCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function ComplianceModule() {
  const { escalateItem } = useEnterprise();
  const [selectedCase, setSelectedCase] = useState<ComplianceCase | null>(null);
  const [filter, setFilter] = useState<'all' | 'open' | 'critical'>('open');

  const filteredCases = complianceCases.filter(c => {
    if (filter === 'open' && c.status === 'closed') return false;
    if (filter === 'critical' && c.priority !== 'critical') return false;
    return true;
  });

  const getSlaStatus = (slaAt: string): { label: string; variant: 'success' | 'warning' | 'critical' } => {
    const now = new Date();
    const slaDate = new Date(slaAt);
    const hoursRemaining = (slaDate.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    if (hoursRemaining < 0) return { label: 'Breached', variant: 'critical' };
    if (hoursRemaining < 24) return { label: 'At Risk', variant: 'warning' };
    return { label: 'On Track', variant: 'success' };
  };

  const columns = [
    { 
      key: 'number', 
      header: 'Case ID', 
      width: '150px',
      render: (c: ComplianceCase) => <RecordIdCell id={c.number} />
    },
    { 
      key: 'framework', 
      header: 'Regulation', 
      width: '100px',
      render: (c: ComplianceCase) => <Badge variant="outline">{c.framework}</Badge>
    },
    { key: 'title', header: 'Requirement / Description' },
    { 
      key: 'priority', 
      header: 'Priority', 
      width: '90px',
      render: (c: ComplianceCase) => {
        const variants: Record<string, 'critical' | 'warning' | 'info' | 'muted'> = {
          'critical': 'critical', 'high': 'warning', 'medium': 'info', 'low': 'muted',
        };
        return <Badge variant={variants[c.priority]}>{c.priority}</Badge>;
      }
    },
    { key: 'owner', header: 'Owner', width: '120px' },
    { 
      key: 'slaAt', 
      header: 'SLA Status', 
      width: '100px',
      render: (c: ComplianceCase) => {
        const slaStatus = getSlaStatus(c.slaAt);
        return (
          <Badge variant={slaStatus.variant}>
            {slaStatus.label}
          </Badge>
        );
      }
    },
    { 
      key: 'status', 
      header: 'State', 
      width: '120px',
      render: (c: ComplianceCase) => {
        const variants: Record<string, 'success' | 'warning' | 'info' | 'muted'> = {
          'open': 'warning', 'investigating': 'info', 'remediation': 'warning', 'closed': 'success',
        };
        return <StateCell state={c.status} variant={variants[c.status]} />;
      }
    },
  ];

  const getRowVariant = (c: ComplianceCase): 'critical' | 'warning' | 'info' | 'default' => {
    if (c.priority === 'critical' || c.escalated) return 'critical';
    if (c.priority === 'high' || getSlaStatus(c.slaAt).variant === 'warning') return 'warning';
    return 'default';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <FileWarning className="w-6 h-6 text-warning" />
            Compliance Case Management
          </h1>
          <p className="text-muted-foreground mt-1">
            Track regulatory compliance cases and requirements
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{complianceCases.filter(c => c.status !== 'closed').length}</div>
            <p className="text-sm text-muted-foreground">Open Cases</p>
          </CardContent>
        </Card>
        <Card variant="critical">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{complianceCases.filter(c => c.priority === 'critical' && c.status !== 'closed').length}</div>
            <p className="text-sm text-muted-foreground">Critical</p>
          </CardContent>
        </Card>
        <Card variant="warning">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{complianceCases.filter(c => c.escalated).length}</div>
            <p className="text-sm text-muted-foreground">Escalated</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{complianceCases.filter(c => c.regulatorNotified).length}</div>
            <p className="text-sm text-muted-foreground">Regulator Notified</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2">
        {(['all', 'open', 'critical'] as const).map(f => (
          <Button
            key={f}
            variant={filter === f ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(f)}
          >
            {f === 'all' && 'All Cases'}
            {f === 'open' && 'Open'}
            {f === 'critical' && <><AlertTriangle className="w-3 h-3 mr-1" /> Critical</>}
          </Button>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-0">
              <DataTable
                data={filteredCases}
                columns={columns}
                getRowId={(c) => c.id}
                getRowVariant={getRowVariant}
                onRowClick={(c) => setSelectedCase(c)}
                selectedId={selectedCase?.id}
              />
            </CardContent>
          </Card>
        </div>

        {/* Detail Panel */}
        <div>
          {selectedCase ? (
            <Card variant={getRowVariant(selectedCase)}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <RecordIdCell id={selectedCase.number} />
                  <Badge variant={selectedCase.priority === 'critical' ? 'critical' : 'warning'}>
                    {selectedCase.priority}
                  </Badge>
                </div>
                <CardTitle className="text-base mt-2">{selectedCase.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{selectedCase.description}</p>
                
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Case ID</span>
                    <p className="font-mono text-xs">{selectedCase.number}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Regulation</span>
                    <p className="font-medium">{selectedCase.framework}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Requirement</span>
                    <p className="font-medium text-xs">See case description</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Owner</span>
                    <p className="font-medium">{selectedCase.owner}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">SLA Status</span>
                    <p className={cn("font-medium", 
                      getSlaStatus(selectedCase.slaAt).variant === 'critical' && "text-critical",
                      getSlaStatus(selectedCase.slaAt).variant === 'warning' && "text-warning"
                    )}>
                      {getSlaStatus(selectedCase.slaAt).label}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">State</span>
                    <p className="font-medium capitalize">{selectedCase.status}</p>
                  </div>
                </div>

                <div className="p-3 bg-muted rounded-lg space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> SLA Deadline
                    </span>
                    <span className="font-medium">{new Date(selectedCase.slaAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Regulator Notified</span>
                    <Badge variant={selectedCase.regulatorNotified ? 'success' : 'muted'}>
                      {selectedCase.regulatorNotified ? 'Yes' : 'No'}
                    </Badge>
                  </div>
                </div>

                {selectedCase.linkedRisks.length > 0 && (
                  <div className="p-3 bg-muted rounded-lg">
                    <span className="text-xs text-muted-foreground uppercase">Linked Risks</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedCase.linkedRisks.map(risk => (
                        <Badge key={risk} variant="outline" className="font-mono text-xs">{risk}</Badge>
                      ))}
                    </div>
                  </div>
                )}

                {selectedCase.escalated && (
                  <div className="p-3 bg-critical/10 border border-critical/20 rounded-lg">
                    <div className="flex items-center gap-2 text-critical text-sm font-medium">
                      <ArrowUpRight className="w-4 h-4" />
                      Case Escalated
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      This case has been escalated to senior management.
                    </p>
                  </div>
                )}

                {selectedCase.status !== 'closed' && (
                  <div className="flex gap-2">
                    <Button 
                      variant="outline"
                      className="flex-1"
                      onClick={() => escalateItem('risk', selectedCase.id)}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                      Escalate
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card variant="glass">
              <CardContent className="py-12 text-center text-muted-foreground">
                <FileWarning className="w-10 h-10 mx-auto mb-3 opacity-50" />
                <p>Select a case to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
