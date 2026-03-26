import React, { useState } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { hasCapability } from '@eops/config/rolePermissions';
import { getIncidentCourseLinks } from '@eops/data/courseModuleMapping';
import { CourseLinkPanel } from '@eops/components/enterprise/CourseLinkPanel';
import { AnalystWorkbench } from '@eops/components/enterprise/AnalystWorkbench';
import { itsmIncidentWorkflow } from '@eops/data/analystWorkflows';
import { DataTable, RecordIdCell, PriorityCell, StateCell, SlaCell } from '@eops/components/enterprise/DataTable';
import { ContextHelp } from '@eops/components/enterprise/ContextHelp';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Incident } from '@eops/types/enterprise';
import { 
  AlertTriangle, 
  Plus, 
  CheckCircle, 
  ArrowUpRight,
  Clock,
  Filter,
  Search,
  RefreshCw,
  User,
  Building,
  BookOpen,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePortalNavigation } from '@eops/context/PortalNavigationContext';
import { GuideButton } from '@eops/components/enterprise/GuidedWalkthrough';

export function IncidentModule() {
  const { incidents, currentRole, resolveIncident, escalateItem, isSuperAdmin } = useEnterprise();
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [showWorkbench, setShowWorkbench] = useState(false);
  const [filter, setFilter] = useState<'all' | 'open' | 'critical' | 'my'>('open');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  
  const { navigateTo } = usePortalNavigation();
  const canCreate = hasCapability(currentRole, 'canCreateIncidents', isSuperAdmin);
  const canResolve = hasCapability(currentRole, 'canResolveIncidents', isSuperAdmin);
  const canEscalate = hasCapability(currentRole, 'canEscalateIncidents', isSuperAdmin);

  const filteredIncidents = incidents.filter(inc => {
    if (filter === 'open' && (inc.state === 'closed' || inc.state === 'resolved')) return false;
    if (filter === 'critical' && inc.priority > 2) return false;
    if (filter === 'my' && inc.assignedTo !== 'Sarah Chen') return false;
    if (serviceFilter !== 'all' && inc.businessService !== serviceFilter) return false;
    if (searchQuery && !inc.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !inc.number.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const uniqueServices = [...new Set(incidents.map(i => i.businessService).filter(Boolean))];

  const columns = [
    { 
      key: 'number', 
      header: 'Number', 
      width: '130px',
      render: (inc: Incident) => <RecordIdCell id={inc.number} />
    },
    { 
      key: 'priority', 
      header: 'P', 
      width: '50px',
      render: (inc: Incident) => <PriorityCell priority={inc.priority} />
    },
    { key: 'shortDescription', header: 'Short Description' },
    { 
      key: 'state', 
      header: 'State', 
      width: '110px',
      render: (inc: Incident) => {
        const variants: Record<string, 'success' | 'warning' | 'info' | 'muted'> = {
          'new': 'warning', 'in_progress': 'info', 'on_hold': 'muted', 'resolved': 'success', 'closed': 'success',
        };
        return <StateCell state={inc.state} variant={variants[inc.state]} />;
      }
    },
    { key: 'assignedTo', header: 'Assigned To', width: '130px' },
    { key: 'assignmentGroup', header: 'Group', width: '130px' },
    { key: 'businessService', header: 'Service', width: '130px' },
    { 
      key: 'slaDueAt', 
      header: 'SLA', 
      width: '100px',
      render: (inc: Incident) => <SlaCell dueAt={inc.slaDueAt} breached={inc.slaBreached} />
    },
  ];

  const getRowVariant = (inc: Incident): 'critical' | 'warning' | 'info' | 'default' => {
    if (inc.priority === 1) return 'critical';
    if (inc.priority === 2 || inc.slaBreached) return 'warning';
    if (inc.state === 'in_progress') return 'info';
    return 'default';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-warning" />
            Incident Management
          </h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            Track and resolve service disruptions affecting Orion Financial Services
            <GuideButton guideId="guide-p1-incident" label="P1 Guide" />
          </p>
        </div>
        {canCreate && (
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button variant="action">
                <Plus className="w-4 h-4" />
                New Incident
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Incident</DialogTitle>
                <DialogDescription>
                  Log a new incident. Priority will be calculated from urgency and impact.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Short Description</label>
                  <Input placeholder="Brief summary of the issue..." />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea placeholder="Detailed description of the incident..." rows={4} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <label className="text-sm font-medium">Urgency</label>
                    <Select defaultValue="medium">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="critical">Critical - Immediate</SelectItem>
                        <SelectItem value="high">High - Within 4 hours</SelectItem>
                        <SelectItem value="medium">Medium - Within 1 day</SelectItem>
                        <SelectItem value="low">Low - Within 1 week</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm font-medium">Impact</label>
                    <Select defaultValue="medium">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="critical">Critical - Enterprise-wide</SelectItem>
                        <SelectItem value="high">High - Multiple departments</SelectItem>
                        <SelectItem value="medium">Medium - Single department</SelectItem>
                        <SelectItem value="low">Low - Individual user</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <label className="text-sm font-medium">Category</label>
                    <Select defaultValue="application">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="application">Application</SelectItem>
                        <SelectItem value="network">Network</SelectItem>
                        <SelectItem value="hardware">Hardware</SelectItem>
                        <SelectItem value="security">Security</SelectItem>
                        <SelectItem value="database">Database</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm font-medium">Assignment Group</label>
                    <Select defaultValue="platform">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="platform">Platform Engineering</SelectItem>
                        <SelectItem value="network">Network Operations</SelectItem>
                        <SelectItem value="database">Database Administration</SelectItem>
                        <SelectItem value="security">Security Operations</SelectItem>
                        <SelectItem value="helpdesk">Help Desk</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>Cancel</Button>
                <Button variant="action" onClick={() => setShowCreateDialog(false)}>Create Incident</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 flex-wrap">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search incidents..." 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          {(['all', 'open', 'critical', 'my'] as const).map(f => (
            <Button
              key={f}
              variant={filter === f ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(f)}
            >
              {f === 'all' && 'All'}
              {f === 'open' && 'Open'}
              {f === 'critical' && <><AlertTriangle className="w-3 h-3 mr-1" /> Critical</>}
              {f === 'my' && <><User className="w-3 h-3 mr-1" /> My Queue</>}
            </Button>
          ))}
        </div>
        <Select value={serviceFilter} onValueChange={setServiceFilter}>
          <SelectTrigger className="w-[180px]"><SelectValue placeholder="Business Service" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Services</SelectItem>
            {uniqueServices.map((s) => <SelectItem key={s} value={s!}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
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
                {filteredIncidents.length} incidents
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="critical">{incidents.filter(i => i.priority === 1 && i.state !== 'closed').length} P1</Badge>
                <Badge variant="warning">{incidents.filter(i => i.slaBreached).length} SLA Breached</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <DataTable
                data={filteredIncidents}
                columns={columns}
                getRowId={(inc) => inc.id}
                getRowVariant={getRowVariant}
                onRowClick={(inc) => setSelectedIncident(inc)}
                selectedId={selectedIncident?.id}
              />
            </CardContent>
          </Card>
        </div>

        {/* Detail Panel */}
        <div>
          {selectedIncident ? (
            <Card variant={getRowVariant(selectedIncident)}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <RecordIdCell id={selectedIncident.number} />
                  <PriorityCell priority={selectedIncident.priority} />
                </div>
                <CardTitle className="text-base mt-2">{selectedIncident.shortDescription}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{selectedIncident.description}</p>
                
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Incident Number</span>
                    <p className="font-mono text-xs">{selectedIncident.number}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Caller</span>
                    <p className="font-medium">{selectedIncident.caller}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Category</span>
                    <p className="font-medium">{selectedIncident.category}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Subcategory</span>
                    <p className="font-medium">{selectedIncident.subcategory}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Impact</span>
                    <p className="font-medium capitalize">{selectedIncident.impact}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Urgency</span>
                    <p className="font-medium capitalize">{selectedIncident.urgency}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Priority</span>
                    <p className="font-medium">P{selectedIncident.priority}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">State</span>
                    <p className="font-medium capitalize">{selectedIncident.state.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Assignment Group</span>
                    <p className="font-medium">{selectedIncident.assignmentGroup}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Assigned To</span>
                    <p className="font-medium">{selectedIncident.assignedTo}</p>
                  </div>
                <div>
                    <span className="text-muted-foreground">Configuration Item</span>
                    {selectedIncident.configurationItem ? (
                      <button className="font-mono text-xs text-info hover:underline cursor-pointer" onClick={() => navigateTo({ module: 'cmdb' })}>
                        {selectedIncident.configurationItem} <ExternalLink className="w-2.5 h-2.5 inline" />
                      </button>
                    ) : <p className="font-mono text-xs">—</p>}
                  </div>
                  <div>
                    <span className="text-muted-foreground">Business Service</span>
                    <p className="font-medium">{selectedIncident.businessService || '—'}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Created</span>
                    <p className="font-medium text-xs">{new Date(selectedIncident.createdAt).toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">SLA Due</span>
                    <p className={cn("font-medium text-xs", selectedIncident.slaBreached && "text-critical")}>
                      {selectedIncident.slaDueAt ? new Date(selectedIncident.slaDueAt).toLocaleString() : '—'}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">SLA Status</span>
                    <p className={cn("font-medium", selectedIncident.slaBreached && "text-critical")}>
                      {selectedIncident.slaBreached ? 'BREACHED' : 'On Track'}
                    </p>
                  </div>
                  {selectedIncident.resolvedAt && (
                    <div>
                      <span className="text-muted-foreground">Resolution Time</span>
                      <p className="font-medium text-xs text-success">{new Date(selectedIncident.resolvedAt).toLocaleString()}</p>
                    </div>
                  )}
                </div>

                {selectedIncident.priority <= 2 && (
                  <div className="p-3 bg-info/10 border border-info/20 rounded-lg">
                    <p className="text-sm text-info">
                      <strong>GRC Impact:</strong> This P{selectedIncident.priority} incident will automatically create a Risk entry for tracking.
                    </p>
                  </div>
                )}

                <CourseLinkPanel 
                  links={getIncidentCourseLinks(selectedIncident.category, selectedIncident.priority)} 
                  title="Related Training Modules"
                />

                <div className="flex gap-2">
                  {canResolve && selectedIncident.state !== 'resolved' && selectedIncident.state !== 'closed' && (
                    <Button 
                      variant="success" 
                      className="flex-1"
                      onClick={() => resolveIncident(selectedIncident.id)}
                    >
                      <CheckCircle className="w-4 h-4" />
                      Resolve
                    </Button>
                  )}
                  {canEscalate && (
                    <Button 
                      variant="outline"
                      onClick={() => escalateItem('incident', selectedIncident.id)}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                      Escalate
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card variant="glass">
              <CardContent className="py-12 text-center text-muted-foreground">
                <AlertTriangle className="w-10 h-10 mx-auto mb-3 opacity-50" />
                <p>Select an incident to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
