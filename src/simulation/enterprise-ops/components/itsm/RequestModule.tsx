import React, { useState } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { DataTable, RecordIdCell, StateCell } from '@eops/components/enterprise/DataTable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  FileText, 
  Plus, 
  Search,
  RefreshCw,
  User,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ServiceRequest {
  id: string;
  number: string;
  requestType: string;
  shortDescription: string;
  requestedFor: string;
  requestedBy: string;
  state: 'pending' | 'approved' | 'in_progress' | 'fulfilled' | 'rejected' | 'closed';
  approvalStatus: 'pending' | 'approved' | 'rejected' | 'not_required';
  fulfillmentGroup: string;
  priority: 1 | 2 | 3 | 4;
  createdAt: string;
  dueDate: string;
}

// Static mock data for requests
const serviceRequests: ServiceRequest[] = [
  {
    id: 'req1',
    number: 'REQ0045678',
    requestType: 'Hardware',
    shortDescription: 'New laptop for remote work setup',
    requestedFor: 'John Smith',
    requestedBy: 'John Smith',
    state: 'approved',
    approvalStatus: 'approved',
    fulfillmentGroup: 'IT Asset Management',
    priority: 3,
    createdAt: '2024-01-15T08:00:00Z',
    dueDate: '2024-01-22',
  },
  {
    id: 'req2',
    number: 'REQ0045679',
    requestType: 'Access',
    shortDescription: 'VPN access for contractor — Project Athena',
    requestedFor: 'External Contractor - Mike Lee',
    requestedBy: 'Sarah Chen',
    state: 'pending',
    approvalStatus: 'pending',
    fulfillmentGroup: 'Identity Management',
    priority: 2,
    createdAt: '2024-01-15T09:30:00Z',
    dueDate: '2024-01-17',
  },
  {
    id: 'req3',
    number: 'REQ0045680',
    requestType: 'Software',
    shortDescription: 'Microsoft Visio license installation',
    requestedFor: 'Jennifer Park',
    requestedBy: 'Jennifer Park',
    state: 'in_progress',
    approvalStatus: 'approved',
    fulfillmentGroup: 'Software Licensing',
    priority: 3,
    createdAt: '2024-01-14T14:00:00Z',
    dueDate: '2024-01-19',
  },
  {
    id: 'req4',
    number: 'REQ0045681',
    requestType: 'Access',
    shortDescription: 'Elevated database access for audit — quarterly PAR',
    requestedFor: 'David Thompson',
    requestedBy: 'David Thompson',
    state: 'rejected',
    approvalStatus: 'rejected',
    fulfillmentGroup: 'Database Administration',
    priority: 2,
    createdAt: '2024-01-14T10:00:00Z',
    dueDate: '2024-01-16',
  },
  {
    id: 'req5',
    number: 'REQ0045682',
    requestType: 'Service',
    shortDescription: 'Conference room AV setup for board meeting',
    requestedFor: 'Executive Team',
    requestedBy: 'Amanda Foster',
    state: 'fulfilled',
    approvalStatus: 'not_required',
    fulfillmentGroup: 'Facilities IT',
    priority: 1,
    createdAt: '2024-01-13T11:00:00Z',
    dueDate: '2024-01-15',
  },
  {
    id: 'req6',
    number: 'REQ0045683',
    requestType: 'Access',
    shortDescription: 'CyberArk privileged session access — Emergency maintenance',
    requestedFor: 'Rajesh Kumar',
    requestedBy: 'Rajesh Kumar',
    state: 'pending',
    approvalStatus: 'pending',
    fulfillmentGroup: 'Identity Management',
    priority: 1,
    createdAt: '2024-01-15T10:15:00Z',
    dueDate: '2024-01-15',
  },
  {
    id: 'req7',
    number: 'REQ0045684',
    requestType: 'Hardware',
    shortDescription: 'Dual monitor setup for trading desk analyst',
    requestedFor: 'Ravi Menon',
    requestedBy: 'Trading Desk Manager',
    state: 'in_progress',
    approvalStatus: 'approved',
    fulfillmentGroup: 'IT Asset Management',
    priority: 3,
    createdAt: '2024-01-14T09:00:00Z',
    dueDate: '2024-01-20',
  },
  {
    id: 'req8',
    number: 'REQ0045685',
    requestType: 'Software',
    shortDescription: 'Splunk search head license upgrade — additional 500GB/day',
    requestedFor: 'SOC Team',
    requestedBy: 'Robert Martinez',
    state: 'approved',
    approvalStatus: 'approved',
    fulfillmentGroup: 'Security Operations',
    priority: 2,
    createdAt: '2024-01-13T15:30:00Z',
    dueDate: '2024-01-18',
  },
  {
    id: 'req9',
    number: 'REQ0045686',
    requestType: 'Service',
    shortDescription: 'New employee onboarding — 5 hires (Engineering team)',
    requestedFor: 'Bengaluru Dev Center',
    requestedBy: 'Meera Iyer (HR)',
    state: 'in_progress',
    approvalStatus: 'not_required',
    fulfillmentGroup: 'IT Asset Management',
    priority: 3,
    createdAt: '2024-01-12T11:00:00Z',
    dueDate: '2024-01-17',
  },
  {
    id: 'req10',
    number: 'REQ0045687',
    requestType: 'Access',
    shortDescription: 'Azure AD Conditional Access exception — Singapore office',
    requestedFor: 'APAC Operations Team',
    requestedBy: 'Sanjay Patel',
    state: 'pending',
    approvalStatus: 'pending',
    fulfillmentGroup: 'Cloud Platform Engineering',
    priority: 2,
    createdAt: '2024-01-15T07:45:00Z',
    dueDate: '2024-01-16',
  },
  {
    id: 'req11',
    number: 'REQ0045688',
    requestType: 'Hardware',
    shortDescription: 'Replace failing SSD in FIN-REPORT-SRV-01',
    requestedFor: 'Data Center',
    requestedBy: 'Monitoring System (Auto)',
    state: 'approved',
    approvalStatus: 'approved',
    fulfillmentGroup: 'Infrastructure',
    priority: 2,
    createdAt: '2024-01-15T06:00:00Z',
    dueDate: '2024-01-16',
  },
  {
    id: 'req12',
    number: 'REQ0045689',
    requestType: 'Service',
    shortDescription: 'Decommission old Oracle reporting server credentials',
    requestedFor: 'Security Team',
    requestedBy: 'James Liu',
    state: 'fulfilled',
    approvalStatus: 'approved',
    fulfillmentGroup: 'Identity Management',
    priority: 3,
    createdAt: '2024-01-10T14:00:00Z',
    dueDate: '2024-01-14',
  },
];

export function RequestModule() {
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);
  const [filter, setFilter] = useState<'all' | 'open' | 'my'>('open');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRequests = serviceRequests.filter(req => {
    if (filter === 'open' && (req.state === 'fulfilled' || req.state === 'closed' || req.state === 'rejected')) return false;
    if (filter === 'my' && req.requestedBy !== 'Sarah Chen') return false;
    if (searchQuery && !req.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !req.number.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const columns = [
    { 
      key: 'number', 
      header: 'Request Number', 
      width: '130px',
      render: (req: ServiceRequest) => <RecordIdCell id={req.number} />
    },
    { 
      key: 'requestType', 
      header: 'Type', 
      width: '100px',
      render: (req: ServiceRequest) => <Badge variant="outline">{req.requestType}</Badge>
    },
    { key: 'shortDescription', header: 'Description' },
    { key: 'requestedFor', header: 'Requested For', width: '150px' },
    { 
      key: 'approvalStatus', 
      header: 'Approval', 
      width: '110px',
      render: (req: ServiceRequest) => {
        const variants: Record<string, 'success' | 'warning' | 'critical' | 'muted'> = {
          'pending': 'warning', 'approved': 'success', 'rejected': 'critical', 'not_required': 'muted',
        };
        const labels: Record<string, string> = {
          'pending': 'Pending', 'approved': 'Approved', 'rejected': 'Rejected', 'not_required': 'N/A',
        };
        return <Badge variant={variants[req.approvalStatus]}>{labels[req.approvalStatus]}</Badge>;
      }
    },
    { 
      key: 'state', 
      header: 'State', 
      width: '110px',
      render: (req: ServiceRequest) => {
        const variants: Record<string, 'success' | 'warning' | 'info' | 'critical' | 'muted'> = {
          'pending': 'warning', 'approved': 'info', 'in_progress': 'info', 
          'fulfilled': 'success', 'rejected': 'critical', 'closed': 'muted',
        };
        return <StateCell state={req.state} variant={variants[req.state]} />;
      }
    },
    { key: 'fulfillmentGroup', header: 'Fulfillment Group', width: '150px' },
  ];

  const getRowVariant = (req: ServiceRequest): 'critical' | 'warning' | 'info' | 'default' => {
    if (req.state === 'rejected') return 'critical';
    if (req.approvalStatus === 'pending') return 'warning';
    if (req.state === 'in_progress') return 'info';
    return 'default';
  };

  const getApprovalIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4 text-success" />;
      case 'rejected': return <XCircle className="w-4 h-4 text-critical" />;
      case 'pending': return <Clock className="w-4 h-4 text-warning" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <FileText className="w-6 h-6 text-info" />
            Service Request Management
          </h1>
          <p className="text-muted-foreground mt-1">
            Track and fulfill service requests across Orion Financial Services
          </p>
        </div>
        <Button variant="action">
          <Plus className="w-4 h-4" />
          New Request
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search requests..." 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          {(['all', 'open', 'my'] as const).map(f => (
            <Button
              key={f}
              variant={filter === f ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(f)}
            >
              {f === 'all' && 'All'}
              {f === 'open' && 'Open'}
              {f === 'my' && <><User className="w-3 h-3 mr-1" /> My Requests</>}
            </Button>
          ))}
        </div>
        <Button variant="ghost" size="icon">
          <RefreshCw className="w-4 h-4" />
        </Button>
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
                <Badge variant="warning">{serviceRequests.filter(r => r.approvalStatus === 'pending').length} Pending Approval</Badge>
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
                  <Badge variant="outline">{selectedRequest.requestType}</Badge>
                </div>
                <CardTitle className="text-base mt-2">{selectedRequest.shortDescription}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Request Number</span>
                    <p className="font-mono text-xs">{selectedRequest.number}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Request Type</span>
                    <p className="font-medium">{selectedRequest.requestType}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Requested For</span>
                    <p className="font-medium">{selectedRequest.requestedFor}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Requested By</span>
                    <p className="font-medium">{selectedRequest.requestedBy}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Approval Status</span>
                    <div className="flex items-center gap-2">
                      {getApprovalIcon(selectedRequest.approvalStatus)}
                      <p className="font-medium capitalize">{selectedRequest.approvalStatus.replace('_', ' ')}</p>
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">State</span>
                    <p className="font-medium capitalize">{selectedRequest.state.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Fulfillment Group</span>
                    <p className="font-medium">{selectedRequest.fulfillmentGroup}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Due Date</span>
                    <p className="font-medium">{selectedRequest.dueDate}</p>
                  </div>
                </div>

                {selectedRequest.approvalStatus === 'pending' && (
                  <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                    <div className="flex items-center gap-2 text-warning text-sm font-medium">
                      <Clock className="w-4 h-4" />
                      Awaiting Manager Approval
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      This request requires approval before fulfillment can begin.
                    </p>
                  </div>
                )}

                {selectedRequest.state === 'rejected' && (
                  <div className="p-3 bg-critical/10 border border-critical/20 rounded-lg">
                    <div className="flex items-center gap-2 text-critical text-sm font-medium">
                      <XCircle className="w-4 h-4" />
                      Request Rejected
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      This request was rejected. Contact the fulfillment group for details.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card variant="glass">
              <CardContent className="py-12 text-center text-muted-foreground">
                <FileText className="w-10 h-10 mx-auto mb-3 opacity-50" />
                <p>Select a request to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
