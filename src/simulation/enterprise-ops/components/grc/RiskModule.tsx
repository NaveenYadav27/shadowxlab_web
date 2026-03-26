import React, { useState } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { hasCapability } from '@eops/config/rolePermissions';
import { getRiskCourseLinks } from '@eops/data/courseModuleMapping';
import { CourseLinkPanel } from '@eops/components/enterprise/CourseLinkPanel';
import { AnalystWorkbench } from '@eops/components/enterprise/AnalystWorkbench';
import { grcWorkflow } from '@eops/data/analystWorkflows';
import { DataTable, RecordIdCell, StateCell } from '@eops/components/enterprise/DataTable';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Risk } from '@eops/types/enterprise';
import { 
  AlertTriangle, 
  Shield,
  CheckCircle, 
  XCircle,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Target,
  Clock,
  BookOpen
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function RiskModule() {
  const { risks, currentRole, acceptRisk, escalateItem, isSuperAdmin } = useEnterprise();
  const [selectedRisk, setSelectedRisk] = useState<Risk | null>(null);
  const [showWorkbench, setShowWorkbench] = useState(false);
  const [filter, setFilter] = useState<'all' | 'open' | 'critical'>('open');
  const [showAcceptDialog, setShowAcceptDialog] = useState(false);
  const [acceptJustification, setAcceptJustification] = useState('');
  
  const canAccept = hasCapability(currentRole, 'canAcceptRisks', isSuperAdmin);
  const isCISO = currentRole === 'ciso' || isSuperAdmin;

  const filteredRisks = risks.filter(risk => {
    if (filter === 'open' && (risk.status === 'closed' || risk.status === 'accepted')) return false;
    if (filter === 'critical' && risk.riskScore < 12) return false;
    return true;
  });

  const columns = [
    { 
      key: 'number', 
      header: 'Risk ID', 
      width: '140px',
      render: (r: Risk) => <RecordIdCell id={r.number} />
    },
    { 
      key: 'riskScore', 
      header: 'Score', 
      width: '80px',
      render: (r: Risk) => (
        <div className={cn(
          "font-bold text-center px-2 py-1 rounded",
          r.riskScore >= 15 ? "bg-critical/20 text-critical" :
          r.riskScore >= 10 ? "bg-warning/20 text-warning" :
          "bg-success/20 text-success"
        )}>
          {r.riskScore}
        </div>
      )
    },
    { key: 'title', header: 'Risk Title' },
    { 
      key: 'category', 
      header: 'Category', 
      width: '110px',
      render: (r: Risk) => <Badge variant="outline">{r.category}</Badge>
    },
    { 
      key: 'status', 
      header: 'Status', 
      width: '110px',
      render: (r: Risk) => {
        const variants: Record<string, 'success' | 'warning' | 'info' | 'muted'> = {
          'identified': 'warning', 'assessed': 'info', 'mitigating': 'info', 
          'accepted': 'success', 'closed': 'success',
        };
        return <StateCell state={r.status} variant={variants[r.status]} />;
      }
    },
    { key: 'owner', header: 'Owner', width: '120px' },
    { 
      key: 'treatment', 
      header: 'Treatment', 
      width: '100px',
      render: (r: Risk) => (
        <Badge variant={r.treatment === 'accept' ? 'success' : r.treatment === 'mitigate' ? 'info' : 'muted'}>
          {r.treatment}
        </Badge>
      )
    },
  ];

  const getRowVariant = (r: Risk): 'critical' | 'warning' | 'info' | 'default' => {
    if (r.riskScore >= 15) return 'critical';
    if (r.riskScore >= 10) return 'warning';
    return 'default';
  };

  const handleAcceptRisk = () => {
    if (selectedRisk && acceptJustification) {
      acceptRisk(selectedRisk.id, acceptJustification);
      setShowAcceptDialog(false);
      setAcceptJustification('');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-warning" />
            Risk Register
          </h1>
          <p className="text-muted-foreground mt-1">
            Identify, assess, and manage organizational risks
          </p>
        </div>
      </div>

      {/* Risk Heatmap Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card variant="critical">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{risks.filter(r => r.riskScore >= 15 && r.status !== 'closed').length}</div>
            <p className="text-sm text-muted-foreground">Critical Risks (15+)</p>
          </CardContent>
        </Card>
        <Card variant="warning">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{risks.filter(r => r.riskScore >= 10 && r.riskScore < 15 && r.status !== 'closed').length}</div>
            <p className="text-sm text-muted-foreground">High Risks (10-14)</p>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{risks.filter(r => r.riskScore < 10 && r.status !== 'closed').length}</div>
            <p className="text-sm text-muted-foreground">Moderate Risks (&lt;10)</p>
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
            {f === 'all' && 'All Risks'}
            {f === 'open' && 'Active'}
            {f === 'critical' && <><AlertTriangle className="w-3 h-3 mr-1" /> Critical (12+)</>}
          </Button>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-0">
              <DataTable
                data={filteredRisks}
                columns={columns}
                getRowId={(r) => r.id}
                getRowVariant={getRowVariant}
                onRowClick={(r) => setSelectedRisk(r)}
                selectedId={selectedRisk?.id}
              />
            </CardContent>
          </Card>
        </div>

        {/* Detail Panel */}
        <div>
          {selectedRisk ? (
            <Card variant={getRowVariant(selectedRisk)}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <RecordIdCell id={selectedRisk.number} />
                  <div className={cn(
                    "font-bold text-lg px-3 py-1 rounded",
                    selectedRisk.riskScore >= 15 ? "bg-critical/20 text-critical" :
                    selectedRisk.riskScore >= 10 ? "bg-warning/20 text-warning" :
                    "bg-success/20 text-success"
                  )}>
                    {selectedRisk.riskScore}
                  </div>
                </div>
                <CardTitle className="text-base mt-2">{selectedRisk.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-muted rounded-lg mb-3">
                  <span className="text-xs text-muted-foreground uppercase">Risk Statement</span>
                  <p className="text-sm mt-1">{selectedRisk.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Risk ID</span>
                    <p className="font-mono text-xs">{selectedRisk.number}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Category</span>
                    <p className="font-medium capitalize">{selectedRisk.category}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Inherent Risk</span>
                    <p className={cn("font-medium", 
                      selectedRisk.riskScore >= 15 && "text-critical",
                      selectedRisk.riskScore >= 10 && selectedRisk.riskScore < 15 && "text-warning"
                    )}>
                      {selectedRisk.likelihood} × {selectedRisk.impact} = {selectedRisk.riskScore}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Residual Risk</span>
                    <p className="font-medium">
                      {selectedRisk.treatment === 'mitigate' 
                        ? Math.max(selectedRisk.riskScore - 5, 1) 
                        : selectedRisk.riskScore}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Risk Owner</span>
                    <p className="font-medium">{selectedRisk.owner}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Treatment</span>
                    <p className="font-medium capitalize">{selectedRisk.treatment}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Status</span>
                    <p className="font-medium capitalize">{selectedRisk.status}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Due Date</span>
                    <p className="font-medium">{selectedRisk.dueDate}</p>
                  </div>
                </div>

                {selectedRisk.linkedIncidents.length > 0 && (
                  <div className="p-3 bg-muted rounded-lg">
                    <span className="text-xs text-muted-foreground uppercase">Linked Incidents</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedRisk.linkedIncidents.map(inc => (
                        <Badge key={inc} variant="outline" className="font-mono text-xs">{inc}</Badge>
                      ))}
                    </div>
                  </div>
                )}

                {selectedRisk.linkedControls.length > 0 && (
                  <div className="p-3 bg-muted rounded-lg">
                    <span className="text-xs text-muted-foreground uppercase">Linked Controls</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedRisk.linkedControls.map(ctrl => (
                        <Badge key={ctrl} variant="outline" className="font-mono text-xs">{ctrl}</Badge>
                      ))}
                    </div>
                  </div>
                )}

                <CourseLinkPanel 
                  links={getRiskCourseLinks(selectedRisk.category)} 
                  title="Related Training Modules"
                />

                {isCISO && selectedRisk.status !== 'accepted' && selectedRisk.status !== 'closed' && (
                  <div className="flex gap-2">
                    <Dialog open={showAcceptDialog} onOpenChange={setShowAcceptDialog}>
                      <DialogTrigger asChild>
                        <Button variant="success" className="flex-1">
                          <Shield className="w-4 h-4" />
                          Accept Risk
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Accept Risk: {selectedRisk.number}</DialogTitle>
                          <DialogDescription>
                            As CISO, you are accepting this risk on behalf of the organization. 
                            This decision will be documented for audit purposes.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="py-4">
                          <label className="text-sm font-medium">Justification (Required)</label>
                          <Textarea 
                            placeholder="Document the business rationale for accepting this risk..."
                            value={acceptJustification}
                            onChange={(e) => setAcceptJustification(e.target.value)}
                            rows={4}
                            className="mt-2"
                          />
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setShowAcceptDialog(false)}>Cancel</Button>
                          <Button 
                            variant="success" 
                            onClick={handleAcceptRisk}
                            disabled={!acceptJustification}
                          >
                            Confirm Acceptance
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    <Button 
                      variant="outline"
                      onClick={() => escalateItem('risk', selectedRisk.id)}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                      Escalate
                    </Button>
                  </div>
                )}

                {!isCISO && selectedRisk.status !== 'accepted' && selectedRisk.status !== 'closed' && (
                  <div className="p-3 bg-muted rounded-lg text-center">
                    <p className="text-sm text-muted-foreground">
                      Only CISO can accept or escalate risks
                    </p>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-2"
                      onClick={() => escalateItem('risk', selectedRisk.id)}
                    >
                      Request CISO Review
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card variant="glass">
              <CardContent className="py-12 text-center text-muted-foreground">
                <AlertTriangle className="w-10 h-10 mx-auto mb-3 opacity-50" />
                <p>Select a risk to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
