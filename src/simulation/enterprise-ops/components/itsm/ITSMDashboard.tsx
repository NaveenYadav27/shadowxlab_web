import React from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { getIncidentCourseLinks } from '@eops/data/courseModuleMapping';
import { CourseLinkPanel } from '@eops/components/enterprise/CourseLinkPanel';
import { MetricCard, ProgressMetric } from '@eops/components/enterprise/MetricCard';
import { DataTable, RecordIdCell, PriorityCell, StateCell, SlaCell } from '@eops/components/enterprise/DataTable';
import { ContextHelp } from '@eops/components/enterprise/ContextHelp';
import { SmartText, TermTooltip } from '@eops/components/enterprise/TermTooltip';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Incident, ChangeRequest } from '@eops/types/enterprise';
import { 
  AlertTriangle, Clock, CheckCircle, Server, GitBranch,
  TrendingUp, ArrowRight, RefreshCw, ShieldAlert
} from 'lucide-react';

export function ITSMDashboard() {
  const { 
    itsmMetrics, currentRole, resolveIncident, vulnerabilities,
    incidents, changeRequests, configurationItems 
  } = useEnterprise();
  const [selectedIncidentId, setSelectedIncidentId] = React.useState<string | null>(null);
  const selectedIncident = selectedIncidentId ? incidents.find(i => i.id === selectedIncidentId) || null : null;

  const incidentColumns = [
    { 
      key: 'number', header: 'Number', width: '130px',
      render: (inc: Incident) => <RecordIdCell id={inc.number} />
    },
    { 
      key: 'priority', header: 'Priority', width: '80px',
      render: (inc: Incident) => <PriorityCell priority={inc.priority} />
    },
    { 
      key: 'shortDescription', header: 'Description',
      render: (inc: Incident) => <SmartText text={inc.shortDescription} />
    },
    { 
      key: 'state', header: 'State', width: '110px',
      render: (inc: Incident) => {
        const variants: Record<string, 'success' | 'warning' | 'info' | 'muted'> = {
          'new': 'warning', 'in_progress': 'info', 'on_hold': 'muted',
          'resolved': 'success', 'closed': 'success',
        };
        return <StateCell state={inc.state} variant={variants[inc.state]} />;
      }
    },
    { key: 'assignedTo', header: 'Assigned To', width: '140px' },
    { 
      key: 'slaDueAt', header: 'SLA', width: '120px',
      render: (inc: Incident) => <SlaCell dueAt={inc.slaDueAt} breached={inc.slaBreached} />
    },
  ];

  const getIncidentVariant = (inc: Incident): 'critical' | 'warning' | 'info' | 'default' => {
    if (inc.priority === 1) return 'critical';
    if (inc.priority === 2 || inc.slaBreached) return 'warning';
    if (inc.state === 'in_progress') return 'info';
    return 'default';
  };

  const canResolve = ['it_support_l1', 'it_support_l2', 'service_owner'].includes(currentRole);

  return (
    <div className="space-y-6 animate-fade-in">
      <Card variant="info" className="border-l-4">
        <CardContent className="py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-info/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-info" />
              </div>
              <div>
                <p className="font-medium text-foreground">
                  <TermTooltip term="ITSM">ITSM</TermTooltip> data feeds <TermTooltip term="GRC">GRC</TermTooltip>
                </p>
                <p className="text-sm text-muted-foreground">
                  Incidents and changes automatically surface in Risk and Compliance tracking
                </p>
              </div>
            </div>
            <Badge variant="info">Bridge Active</Badge>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-8 gap-4">
        <MetricCard
          title="Open Incidents"
          value={itsmMetrics.openIncidents}
          trend="up"
          trendValue="+3 today"
          icon={<AlertTriangle className="w-5 h-5" />}
        />
        <MetricCard
          title="Critical (P1)"
          value={itsmMetrics.criticalIncidents}
          variant={itsmMetrics.criticalIncidents > 0 ? 'critical' : 'default'}
          icon={<AlertTriangle className="w-5 h-5" />}
        />
        <MetricCard
          title="SLAs at Risk"
          value={itsmMetrics.slasAtRisk}
          variant={itsmMetrics.slasAtRisk > 2 ? 'warning' : 'default'}
          icon={<Clock className="w-5 h-5" />}
        />
        <MetricCard
          title="Pending Changes"
          value={itsmMetrics.pendingChanges}
          icon={<GitBranch className="w-5 h-5" />}
        />
        <MetricCard
          title="Failed Changes"
          value={itsmMetrics.failedChanges}
          variant={itsmMetrics.failedChanges > 0 ? 'warning' : 'success'}
          icon={<RefreshCw className="w-5 h-5" />}
        />
        <MetricCard
          title="Total Vulns"
          value={vulnerabilities.filter(v => v.status !== 'closed').length}
          icon={<ShieldAlert className="w-5 h-5" />}
        />
        <MetricCard
          title="Critical Vulns"
          value={vulnerabilities.filter(v => v.severity === 'critical' && v.status !== 'closed' && v.status !== 'remediated').length}
          variant={vulnerabilities.filter(v => v.severity === 'critical' && v.status !== 'closed' && v.status !== 'remediated').length > 0 ? 'critical' : 'default'}
          icon={<ShieldAlert className="w-5 h-5" />}
        />
        <MetricCard
          title="MTTR"
          value={`${itsmMetrics.mttr}h`}
          subtitle="Mean time to resolve"
          icon={<CheckCircle className="w-5 h-5" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <ContextHelp
                  what="Active service disruptions requiring attention"
                  why="Each unresolved incident impacts business operations and customer experience"
                  consequence="SLA breach, customer impact escalation, potential regulatory notification"
                >
                  Active Incidents
                </ContextHelp>
              </CardTitle>
              <Badge variant="outline">{incidents.filter(i => i.state !== 'closed' && i.state !== 'resolved').length} active</Badge>
            </CardHeader>
            <CardContent className="p-0">
              <DataTable
                data={incidents.filter(i => i.state !== 'closed')}
                columns={incidentColumns}
                getRowId={(inc) => inc.id}
                getRowVariant={getIncidentVariant}
                onRowClick={(inc) => setSelectedIncidentId(inc.id)}
                selectedId={selectedIncident?.id}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {selectedIncident ? (
            <Card variant={getIncidentVariant(selectedIncident)}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <RecordIdCell id={selectedIncident.number} />
                  <PriorityCell priority={selectedIncident.priority} />
                </div>
                <CardTitle className="text-base mt-2">
                  <SmartText text={selectedIncident.shortDescription} />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  <SmartText text={selectedIncident.description} />
                </p>
                
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Assigned To</span>
                    <p className="font-medium">{selectedIncident.assignedTo}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Category</span>
                    <p className="font-medium">{selectedIncident.category}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Business Service</span>
                    <p className="font-medium">{selectedIncident.businessService || '—'}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground"><TermTooltip term="CI">Configuration Item</TermTooltip></span>
                    <p className="font-mono text-xs">{selectedIncident.configurationItem || '—'}</p>
                  </div>
                </div>

                {selectedIncident.priority <= 2 && (
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-2 text-sm">
                      <ArrowRight className="w-4 h-4 text-success" />
                      <span className="text-muted-foreground">This incident will create a <TermTooltip term="Risk Score">Risk</TermTooltip> entry in GRC</span>
                    </div>
                  </div>
                )}

                <CourseLinkPanel 
                  links={getIncidentCourseLinks(selectedIncident.category, selectedIncident.priority)} 
                  compact
                />

                {canResolve && selectedIncident.state !== 'resolved' && (
                  <Button 
                    variant="success" className="w-full"
                    onClick={() => resolveIncident(selectedIncident.id)}
                  >
                    <CheckCircle className="w-4 h-4" />
                    Resolve Incident
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card variant="glass">
              <CardContent className="py-12 text-center text-muted-foreground">
                <Server className="w-10 h-10 mx-auto mb-3 opacity-50" />
                <p>Select an incident to view details</p>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">
                <ContextHelp
                  what="Configuration Items related to current incidents"
                  why="Understanding affected systems helps prioritize and route incidents correctly"
                  consequence="Misrouted incidents, longer resolution times, missed dependencies"
                >
                  Affected Systems
                </ContextHelp>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {configurationItems.slice(0, 4).map(ci => (
                  <div key={ci.id} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                    <span className="font-mono text-xs">{ci.name}</span>
                    <Badge variant={ci.status === 'operational' ? 'success' : 'warning'}>
                      {ci.status}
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
              what="Scheduled modifications to IT systems requiring approval"
              why="Uncontrolled changes are the leading cause of incidents"
              consequence="System outages, security vulnerabilities, compliance violations"
            >
              Upcoming Changes
            </ContextHelp>
            <Badge variant="info">{changeRequests.filter(c => c.state !== 'closed').length} pending</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {changeRequests.slice(0, 4).map(change => (
              <Card key={change.id} variant="interactive">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <RecordIdCell id={change.number} />
                    <Badge variant={change.type === 'emergency' ? 'critical' : change.risk === 'high' ? 'warning' : 'info'}>
                      {change.type}
                    </Badge>
                  </div>
                  <p className="text-sm font-medium mb-2 line-clamp-2">
                    <SmartText text={change.shortDescription} />
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{change.state.replace(/_/g, ' ')}</span>
                    <span>Risk: {change.risk}</span>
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
