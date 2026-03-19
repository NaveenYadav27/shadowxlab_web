import React, { useState } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { hasCapability } from '@eops/config/rolePermissions';
import { DataTable, RecordIdCell, StateCell } from '@eops/components/enterprise/DataTable';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { changeRequests } from '@eops/data/mockData';
import { ChangeRequest } from '@eops/types/enterprise';
import { 
  GitBranch, 
  Plus, 
  CheckCircle, 
  XCircle,
  Calendar,
  AlertTriangle,
  Clock,
  Users
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function ChangeModule() {
  const { currentRole, isSuperAdmin } = useEnterprise();
  const [selectedChange, setSelectedChange] = useState<ChangeRequest | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'cab'>('pending');
  
  const canApprove = hasCapability(currentRole, 'canApproveChanges', isSuperAdmin);

  const filteredChanges = changeRequests.filter(chg => {
    if (filter === 'pending' && chg.state === 'closed') return false;
    if (filter === 'cab' && !chg.cabRequired) return false;
    return true;
  });

  const columns = [
    { 
      key: 'number', 
      header: 'Number', 
      width: '130px',
      render: (chg: ChangeRequest) => <RecordIdCell id={chg.number} />
    },
    { 
      key: 'type', 
      header: 'Type', 
      width: '100px',
      render: (chg: ChangeRequest) => {
        const variants: Record<string, 'critical' | 'warning' | 'info'> = {
          'emergency': 'critical', 'normal': 'info', 'standard': 'info',
        };
        return <Badge variant={variants[chg.type]}>{chg.type}</Badge>;
      }
    },
    { key: 'shortDescription', header: 'Description' },
    { 
      key: 'state', 
      header: 'State', 
      width: '110px',
      render: (chg: ChangeRequest) => {
        const variants: Record<string, 'success' | 'warning' | 'info' | 'muted'> = {
          'draft': 'muted', 'assess': 'info', 'authorize': 'warning', 
          'scheduled': 'info', 'implement': 'warning', 'review': 'info', 'closed': 'success',
        };
        return <StateCell state={chg.state} variant={variants[chg.state]} />;
      }
    },
    { 
      key: 'risk', 
      header: 'Risk', 
      width: '80px',
      render: (chg: ChangeRequest) => (
        <Badge variant={chg.risk === 'high' ? 'critical' : chg.risk === 'moderate' ? 'warning' : 'success'}>
          {chg.risk}
        </Badge>
      )
    },
    { key: 'assignedTo', header: 'Owner', width: '120px' },
    { 
      key: 'cabRequired', 
      header: 'CAB', 
      width: '70px',
      render: (chg: ChangeRequest) => chg.cabRequired ? <Users className="w-4 h-4 text-warning" /> : '—'
    },
  ];

  const getRowVariant = (chg: ChangeRequest): 'critical' | 'warning' | 'info' | 'default' => {
    if (chg.type === 'emergency') return 'critical';
    if (chg.risk === 'high') return 'warning';
    if (chg.state === 'authorize') return 'warning';
    return 'default';
  };

  const handleApprove = (id: string) => {
    console.log('Approved change:', id);
    // In real app, this would update state
  };

  const handleReject = (id: string) => {
    console.log('Rejected change:', id);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <GitBranch className="w-6 h-6 text-info" />
            Change Management
          </h1>
          <p className="text-muted-foreground mt-1">
            Review, approve, and track changes to IT systems
          </p>
        </div>
        <Button variant="action">
          <Plus className="w-4 h-4" />
          New Change Request
        </Button>
      </div>

      {/* CAB Alert */}
      {changeRequests.some(c => c.state === 'authorize' && c.cabRequired) && (
        <Card variant="warning" className="border-l-4">
          <CardContent className="py-4">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-warning" />
              <div>
                <p className="font-medium">CAB Meeting Required</p>
                <p className="text-sm text-muted-foreground">
                  {changeRequests.filter(c => c.state === 'authorize' && c.cabRequired).length} changes awaiting CAB approval
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <div className="flex items-center gap-2">
        {(['all', 'pending', 'cab'] as const).map(f => (
          <Button
            key={f}
            variant={filter === f ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(f)}
          >
            {f === 'all' && 'All Changes'}
            {f === 'pending' && 'Active'}
            {f === 'cab' && <><Users className="w-3 h-3 mr-1" /> CAB Required</>}
          </Button>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-0">
              <DataTable
                data={filteredChanges}
                columns={columns}
                getRowId={(chg) => chg.id}
                getRowVariant={getRowVariant}
                onRowClick={(chg) => setSelectedChange(chg)}
                selectedId={selectedChange?.id}
              />
            </CardContent>
          </Card>
        </div>

        {/* Detail Panel */}
        <div>
          {selectedChange ? (
            <Card variant={getRowVariant(selectedChange)}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <RecordIdCell id={selectedChange.number} />
                  <Badge variant={selectedChange.type === 'emergency' ? 'critical' : 'info'}>
                    {selectedChange.type}
                  </Badge>
                </div>
                <CardTitle className="text-base mt-2">{selectedChange.shortDescription}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{selectedChange.description}</p>
                
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Change Number</span>
                    <p className="font-mono text-xs">{selectedChange.number}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Change Type</span>
                    <p className="font-medium capitalize">{selectedChange.type}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Risk</span>
                    <p className={cn("font-medium capitalize", selectedChange.risk === 'high' && "text-critical")}>
                      {selectedChange.risk}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Impact</span>
                    <p className="font-medium capitalize">{selectedChange.impact}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">State</span>
                    <p className="font-medium capitalize">{selectedChange.state}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Approval Status</span>
                    <p className={cn("font-medium", 
                      selectedChange.approvalStatus === 'approved' && "text-success",
                      selectedChange.approvalStatus === 'rejected' && "text-critical"
                    )}>
                      {selectedChange.approvalStatus.toUpperCase()}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Requested By</span>
                    <p className="font-medium">{selectedChange.requestedBy}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Owner</span>
                    <p className="font-medium">{selectedChange.assignedTo}</p>
                  </div>
                </div>

                {selectedChange.configurationItems.length > 0 && (
                  <div className="p-3 bg-muted rounded-lg">
                    <span className="text-xs text-muted-foreground uppercase">Linked CIs</span>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {selectedChange.configurationItems.map(ci => (
                        <Badge key={ci} variant="outline" className="font-mono text-xs">{ci}</Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-2 text-sm mb-2">
                    <Calendar className="w-4 h-4" />
                    <span className="font-medium">Implementation Window</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {new Date(selectedChange.startDate).toLocaleString()} — {new Date(selectedChange.endDate).toLocaleString()}
                  </p>
                </div>

                {selectedChange.cabRequired && (
                  <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                    <div className="flex items-center gap-2 text-warning text-sm font-medium">
                      <Users className="w-4 h-4" />
                      CAB Approval Required
                    </div>
                  </div>
                )}

                {selectedChange.backoutPlan && (
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-2 text-sm mb-2">
                      <AlertTriangle className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">Backout Plan</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{selectedChange.backoutPlan}</p>
                  </div>
                )}

                {canApprove && selectedChange.state === 'authorize' && (
                  <div className="flex gap-2">
                    <Button 
                      variant="success" 
                      className="flex-1"
                      onClick={() => handleApprove(selectedChange.id)}
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </Button>
                    <Button 
                      variant="destructive"
                      className="flex-1"
                      onClick={() => handleReject(selectedChange.id)}
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card variant="glass">
              <CardContent className="py-12 text-center text-muted-foreground">
                <GitBranch className="w-10 h-10 mx-auto mb-3 opacity-50" />
                <p>Select a change to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
