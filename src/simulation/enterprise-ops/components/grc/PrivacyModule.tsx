import React, { useState } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { hasCapability } from '@eops/config/rolePermissions';
import { DataTable, RecordIdCell, StateCell, SlaCell } from '@eops/components/enterprise/DataTable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Lock, 
  User,
  Clock,
  AlertTriangle,
  CheckCircle,
  FileText,
  Calendar
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface PrivacyRequest {
  id: string;
  number: string;
  dataSubject: string;
  requestType: 'access' | 'erasure' | 'portability' | 'rectification' | 'restriction';
  status: 'received' | 'verified' | 'in_progress' | 'pending_approval' | 'completed' | 'rejected';
  submittedDate: string;
  dueDate: string;
  owner: string;
  regulation: string;
  slaBreached: boolean;
}

// Static mock data for privacy/DSAR requests (30-day SLA)
const privacyRequests: PrivacyRequest[] = [
  {
    id: 'dsar1',
    number: 'DSAR-2024-0047',
    dataSubject: 'Michael Johnson',
    requestType: 'access',
    status: 'in_progress',
    submittedDate: '2024-01-05T10:00:00Z',
    dueDate: '2024-02-04',
    owner: 'Michelle Brown',
    regulation: 'GDPR Art. 15',
    slaBreached: false,
  },
  {
    id: 'dsar2',
    number: 'DSAR-2024-0046',
    dataSubject: 'Emma Wilson',
    requestType: 'erasure',
    status: 'pending_approval',
    submittedDate: '2024-01-02T14:00:00Z',
    dueDate: '2024-02-01',
    owner: 'Michelle Brown',
    regulation: 'GDPR Art. 17',
    slaBreached: false,
  },
  {
    id: 'dsar3',
    number: 'DSAR-2024-0045',
    dataSubject: 'Robert Davis',
    requestType: 'portability',
    status: 'verified',
    submittedDate: '2024-01-10T09:00:00Z',
    dueDate: '2024-02-09',
    owner: 'Michelle Brown',
    regulation: 'GDPR Art. 20',
    slaBreached: false,
  },
  {
    id: 'dsar4',
    number: 'DSAR-2024-0044',
    dataSubject: 'Sarah Martinez',
    requestType: 'access',
    status: 'completed',
    submittedDate: '2023-12-15T11:00:00Z',
    dueDate: '2024-01-14',
    owner: 'Michelle Brown',
    regulation: 'CCPA',
    slaBreached: false,
  },
  {
    id: 'dsar5',
    number: 'DSAR-2024-0043',
    dataSubject: 'James Thompson',
    requestType: 'erasure',
    status: 'received',
    submittedDate: '2024-01-14T08:00:00Z',
    dueDate: '2024-02-13',
    owner: 'Unassigned',
    regulation: 'GDPR Art. 17',
    slaBreached: false,
  },
  {
    id: 'dsar6',
    number: 'DSAR-2023-0198',
    dataSubject: 'Lisa Anderson',
    requestType: 'rectification',
    status: 'in_progress',
    submittedDate: '2023-12-20T15:00:00Z',
    dueDate: '2024-01-19',
    owner: 'Michelle Brown',
    regulation: 'GDPR Art. 16',
    slaBreached: true,
  },
];

export function PrivacyModule() {
  const { currentRole, isSuperAdmin } = useEnterprise();
  const [selectedRequest, setSelectedRequest] = useState<PrivacyRequest | null>(null);
  const [filter, setFilter] = useState<'all' | 'open' | 'overdue'>('open');
  
  const canProcess = hasCapability(currentRole, 'canProcessDSAR', isSuperAdmin);

  const filteredRequests = privacyRequests.filter(req => {
    if (filter === 'open' && (req.status === 'completed' || req.status === 'rejected')) return false;
    if (filter === 'overdue' && !req.slaBreached) return false;
    return true;
  });

  const getRequestTypeLabel = (type: string): string => {
    const labels: Record<string, string> = {
      'access': 'Data Access',
      'erasure': 'Right to Erasure',
      'portability': 'Data Portability',
      'rectification': 'Rectification',
      'restriction': 'Processing Restriction',
    };
    return labels[type] || type;
  };

  const columns = [
    { 
      key: 'number', 
      header: 'Request ID', 
      width: '150px',
      render: (req: PrivacyRequest) => <RecordIdCell id={req.number} />
    },
    { key: 'dataSubject', header: 'Data Subject', width: '150px' },
    { 
      key: 'requestType', 
      header: 'Request Type', 
      width: '140px',
      render: (req: PrivacyRequest) => <Badge variant="outline">{getRequestTypeLabel(req.requestType)}</Badge>
    },
    { 
      key: 'status', 
      header: 'Status', 
      width: '130px',
      render: (req: PrivacyRequest) => {
        const variants: Record<string, 'success' | 'warning' | 'info' | 'muted'> = {
          'received': 'muted', 'verified': 'info', 'in_progress': 'info', 
          'pending_approval': 'warning', 'completed': 'success', 'rejected': 'muted',
        };
        return <StateCell state={req.status} variant={variants[req.status]} />;
      }
    },
    { 
      key: 'dueDate', 
      header: 'Due Date', 
      width: '110px',
      render: (req: PrivacyRequest) => <SlaCell dueAt={req.dueDate} breached={req.slaBreached} />
    },
    { key: 'owner', header: 'Owner', width: '130px' },
    { 
      key: 'regulation', 
      header: 'Regulation', 
      width: '120px',
      render: (req: PrivacyRequest) => <span className="text-xs font-mono">{req.regulation}</span>
    },
  ];

  const getRowVariant = (req: PrivacyRequest): 'critical' | 'warning' | 'info' | 'default' => {
    if (req.slaBreached) return 'critical';
    if (req.status === 'pending_approval') return 'warning';
    if (req.requestType === 'erasure') return 'warning';
    return 'default';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Lock className="w-6 h-6 text-info" />
            Privacy & DSAR Management
          </h1>
          <p className="text-muted-foreground mt-1">
            Process data subject access requests within 30-day SLA
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{privacyRequests.filter(r => r.status !== 'completed' && r.status !== 'rejected').length}</div>
            <p className="text-sm text-muted-foreground">Open Requests</p>
          </CardContent>
        </Card>
        <Card variant="warning">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{privacyRequests.filter(r => r.requestType === 'erasure' && r.status !== 'completed').length}</div>
            <p className="text-sm text-muted-foreground">Erasure Requests</p>
          </CardContent>
        </Card>
        <Card variant="critical">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{privacyRequests.filter(r => r.slaBreached).length}</div>
            <p className="text-sm text-muted-foreground">SLA Breached</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{privacyRequests.filter(r => r.status === 'pending_approval').length}</div>
            <p className="text-sm text-muted-foreground">Pending Approval</p>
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
            {f === 'all' && 'All Requests'}
            {f === 'open' && 'Open'}
            {f === 'overdue' && <><Clock className="w-3 h-3 mr-1" /> Overdue</>}
          </Button>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between py-3">
              <CardTitle className="text-sm">
                {filteredRequests.length} requests
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="info">30-Day SLA</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <DataTable
                data={filteredRequests}
                columns={columns}
                getRowId={(req) => req.id}
                getRowVariant={getRowVariant}
                onRowClick={(req) => setSelectedRequest(req)}
                selectedId={selectedRequest?.id}
              />
            </CardContent>
          </Card>
        </div>

        {/* Detail Panel */}
        <div>
          {selectedRequest ? (
            <Card variant={getRowVariant(selectedRequest)}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <RecordIdCell id={selectedRequest.number} />
                  <Badge variant={selectedRequest.requestType === 'erasure' ? 'warning' : 'info'}>
                    {getRequestTypeLabel(selectedRequest.requestType)}
                  </Badge>
                </div>
                <CardTitle className="text-base mt-2">Data Subject Request</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Request ID</span>
                    <p className="font-mono text-xs">{selectedRequest.number}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Data Subject</span>
                    <p className="font-medium">{selectedRequest.dataSubject}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Request Type</span>
                    <p className="font-medium">{getRequestTypeLabel(selectedRequest.requestType)}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Status</span>
                    <p className="font-medium capitalize">{selectedRequest.status.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Due Date</span>
                    <p className={cn("font-medium", selectedRequest.slaBreached && "text-critical")}>
                      {selectedRequest.dueDate}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Owner</span>
                    <p className="font-medium">{selectedRequest.owner}</p>
                  </div>
                </div>

                <div className="p-3 bg-muted rounded-lg space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <FileText className="w-3 h-3" /> Regulation
                    </span>
                    <span className="font-mono text-xs">{selectedRequest.regulation}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> Submitted
                    </span>
                    <span className="font-medium">{new Date(selectedRequest.submittedDate).toLocaleDateString()}</span>
                  </div>
                </div>

                {selectedRequest.slaBreached && (
                  <div className="p-3 bg-critical/10 border border-critical/20 rounded-lg">
                    <div className="flex items-center gap-2 text-critical text-sm font-medium">
                      <AlertTriangle className="w-4 h-4" />
                      30-Day SLA Breached
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Immediate action required. Document delay justification.
                    </p>
                  </div>
                )}

                {selectedRequest.requestType === 'erasure' && (
                  <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                    <div className="flex items-center gap-2 text-warning text-sm font-medium">
                      <AlertTriangle className="w-4 h-4" />
                      Right to Erasure Request
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Verify no legal hold or legitimate business need before deletion.
                    </p>
                  </div>
                )}

                {canProcess && selectedRequest.status !== 'completed' && selectedRequest.status !== 'rejected' && (
                  <div className="flex gap-2">
                    <Button variant="success" className="flex-1">
                      <CheckCircle className="w-4 h-4" />
                      Complete Request
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card variant="glass">
              <CardContent className="py-12 text-center text-muted-foreground">
                <Lock className="w-10 h-10 mx-auto mb-3 opacity-50" />
                <p>Select a request to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
