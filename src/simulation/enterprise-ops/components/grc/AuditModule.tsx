import React, { useState } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { hasCapability } from '@eops/config/rolePermissions';
import { getAuditCourseLinks } from '@eops/data/courseModuleMapping';
import { CourseLinkPanel } from '@eops/components/enterprise/CourseLinkPanel';
import { AnalystWorkbench } from '@eops/components/enterprise/AnalystWorkbench';
import { grcWorkflow } from '@eops/data/analystWorkflows';
import { DataTable, RecordIdCell, StateCell } from '@eops/components/enterprise/DataTable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AuditFinding } from '@eops/types/enterprise';
import { 
  Scale, 
  CheckCircle, 
  Upload,
  FileCheck,
  Clock,
  AlertTriangle,
  ArrowUpRight,
  BookOpen
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function AuditModule() {
  const { auditFindings, currentRole, closeAuditFinding, escalateItem, isSuperAdmin } = useEnterprise();
  const [selectedFinding, setSelectedFinding] = useState<AuditFinding | null>(null);
  const [showWorkbench, setShowWorkbench] = useState(false);
  const [filter, setFilter] = useState<'all' | 'open' | 'overdue'>('open');
  
  const canClose = hasCapability(currentRole, 'canCloseFindings', isSuperAdmin);

  const filteredFindings = auditFindings.filter(f => {
    if (filter === 'open' && f.status === 'closed') return false;
    if (filter === 'overdue' && (new Date(f.dueDate) >= new Date() || f.status === 'closed')) return false;
    return true;
  });

  const columns = [
    { 
      key: 'number', 
      header: 'Finding ID', 
      width: '150px',
      render: (f: AuditFinding) => <RecordIdCell id={f.number} />
    },
    { 
      key: 'severity', 
      header: 'Severity', 
      width: '100px',
      render: (f: AuditFinding) => {
        const variants: Record<string, 'critical' | 'warning' | 'info' | 'muted'> = {
          'critical': 'critical', 'high': 'warning', 'medium': 'info', 'low': 'muted',
        };
        return <Badge variant={variants[f.severity]}>{f.severity}</Badge>;
      }
    },
    { key: 'title', header: 'Finding' },
    { 
      key: 'status', 
      header: 'Status', 
      width: '130px',
      render: (f: AuditFinding) => {
        const variants: Record<string, 'success' | 'warning' | 'info' | 'muted'> = {
          'open': 'warning', 'in_progress': 'info', 'pending_validation': 'info', 'closed': 'success',
        };
        return <StateCell state={f.status} variant={variants[f.status]} />;
      }
    },
    { key: 'owner', header: 'Owner', width: '120px' },
    { 
      key: 'dueDate', 
      header: 'Due', 
      width: '110px',
      render: (f: AuditFinding) => {
        const isOverdue = new Date(f.dueDate) < new Date() && f.status !== 'closed';
        return (
          <span className={cn("text-sm", isOverdue && "text-critical font-medium")}>
            {isOverdue && <Clock className="w-3 h-3 inline mr-1" />}
            {f.dueDate}
          </span>
        );
      }
    },
    { 
      key: 'evidence', 
      header: 'Evidence', 
      width: '90px',
      render: (f: AuditFinding) => f.evidenceProvided 
        ? <FileCheck className="w-4 h-4 text-success" /> 
        : <Upload className="w-4 h-4 text-warning" />
    },
  ];

  const getRowVariant = (f: AuditFinding): 'critical' | 'warning' | 'info' | 'default' => {
    if (f.severity === 'critical') return 'critical';
    if (f.severity === 'high' || (new Date(f.dueDate) < new Date() && f.status !== 'closed')) return 'warning';
    return 'default';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Scale className="w-6 h-6 text-info" />
            Audit Findings
          </h1>
          <p className="text-muted-foreground mt-1">
            Track and remediate control deficiencies from audits
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{auditFindings.filter(f => f.status !== 'closed').length}</div>
            <p className="text-sm text-muted-foreground">Open Findings</p>
          </CardContent>
        </Card>
        <Card variant="critical">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{auditFindings.filter(f => f.severity === 'critical' && f.status !== 'closed').length}</div>
            <p className="text-sm text-muted-foreground">Critical</p>
          </CardContent>
        </Card>
        <Card variant="warning">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{auditFindings.filter(f => new Date(f.dueDate) < new Date() && f.status !== 'closed').length}</div>
            <p className="text-sm text-muted-foreground">Overdue</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{auditFindings.filter(f => f.status === 'pending_validation').length}</div>
            <p className="text-sm text-muted-foreground">Pending Validation</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2">
        {(['all', 'open', 'overdue'] as const).map(f => (
          <Button
            key={f}
            variant={filter === f ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(f)}
          >
            {f === 'all' && 'All Findings'}
            {f === 'open' && 'Open'}
            {f === 'overdue' && <><Clock className="w-3 h-3 mr-1" /> Overdue</>}
          </Button>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-0">
              <DataTable
                data={filteredFindings}
                columns={columns}
                getRowId={(f) => f.id}
                getRowVariant={getRowVariant}
                onRowClick={(f) => setSelectedFinding(f)}
                selectedId={selectedFinding?.id}
              />
            </CardContent>
          </Card>
        </div>

        {/* Detail Panel / Analyst Workbench */}
        <div>
          {selectedFinding ? (
            showWorkbench ? (
              <AnalystWorkbench
                title="Audit Finding Investigation"
                recordId={selectedFinding.number}
                recordSummary={selectedFinding.title}
                severity={selectedFinding.severity as 'critical' | 'high' | 'medium' | 'low'}
                steps={grcWorkflow}
                courseLinks={getAuditCourseLinks(selectedFinding.severity)}
                onClose={() => setShowWorkbench(false)}
                metadata={{
                  'Severity': selectedFinding.severity,
                  'Control Ref': selectedFinding.controlRef,
                  'Owner': selectedFinding.owner,
                  'Audit': selectedFinding.auditName,
                  'Due': selectedFinding.dueDate,
                  'Evidence': selectedFinding.evidenceProvided ? 'Provided' : 'Required',
                }}
              />
            ) : (
              <Card variant={getRowVariant(selectedFinding)}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <RecordIdCell id={selectedFinding.number} />
                    <Badge variant={selectedFinding.severity === 'critical' ? 'critical' : 'warning'}>
                      {selectedFinding.severity}
                    </Badge>
                  </div>
                  <h3 className="text-base font-semibold mt-2">{selectedFinding.title}</h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{selectedFinding.description}</p>
                  
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-muted-foreground">Control Reference</span>
                      <p className="font-mono">{selectedFinding.controlRef}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Owner</span>
                      <p className="font-medium">{selectedFinding.owner}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Status</span>
                      <p className="font-medium capitalize">{selectedFinding.status.replace('_', ' ')}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Due Date</span>
                      <p className={cn("font-medium", 
                        new Date(selectedFinding.dueDate) < new Date() && selectedFinding.status !== 'closed' && "text-critical"
                      )}>
                        {selectedFinding.dueDate}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-muted rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Evidence</span>
                      {selectedFinding.evidenceProvided ? (
                        <Badge variant="success"><FileCheck className="w-3 h-3 mr-1" /> Provided</Badge>
                      ) : (
                        <Badge variant="warning"><Upload className="w-3 h-3 mr-1" /> Required</Badge>
                      )}
                    </div>
                  </div>

                  {selectedFinding.regulatoryImpact && (
                    <div className="p-3 bg-critical/10 border border-critical/20 rounded-lg">
                      <div className="flex items-center gap-2 text-critical text-sm font-medium">
                        <AlertTriangle className="w-4 h-4" />
                        Regulatory Impact - Priority Resolution Required
                      </div>
                    </div>
                  )}

                  <CourseLinkPanel 
                    links={getAuditCourseLinks(selectedFinding.severity)} 
                    title="Related Training Modules"
                  />

                  {/* Open Analyst Workbench Button */}
                  <Button
                    variant="action"
                    className="w-full"
                    onClick={() => setShowWorkbench(true)}
                  >
                    <BookOpen className="w-4 h-4" />
                    Open Analyst Workbench
                  </Button>

                  <div className="flex gap-2">
                    {canClose && selectedFinding.status !== 'closed' && selectedFinding.evidenceProvided && (
                      <Button 
                        variant="success" 
                        className="flex-1"
                        onClick={() => closeAuditFinding(selectedFinding.id)}
                      >
                        <CheckCircle className="w-4 h-4" />
                        Close Finding
                      </Button>
                    )}
                    {!selectedFinding.evidenceProvided && (
                      <Button variant="outline" className="flex-1">
                        <Upload className="w-4 h-4" />
                        Upload Evidence
                      </Button>
                    )}
                    <Button 
                      variant="outline"
                      size="icon"
                      onClick={() => escalateItem('finding', selectedFinding.id)}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          ) : (
            <Card variant="glass">
              <CardContent className="py-12 text-center text-muted-foreground">
                <Scale className="w-10 h-10 mx-auto mb-3 opacity-50" />
                <p>Select a finding to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
