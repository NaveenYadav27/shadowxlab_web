import React, { useState, useMemo, useCallback } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { vulnerableItems as initialVIs, getCMDBImpactChain } from '@eops/data/vrData';
import { calculatePriority, scoreToPriority } from '@eops/engine/prioritizationEngine';
import { VulnerableItem, PrioritizationBreakdown } from '@eops/types/vulnerable-item';
import { CMDBImpactPanel } from './CMDBImpactPanel';
import { VRTrainingMode } from './VRTrainingMode';
import { VulnerabilityResponseModule } from './VulnerabilityResponseModule';
import { VAPTDashboard } from './VAPTDashboard';
import {
  Shield, Search, Server, Target, AlertTriangle, CheckCircle, Clock,
  Layers, Bug, BookOpen, ChevronRight, BarChart3, Network, Info,
  TrendingUp, Timer, Zap, XCircle, ArrowUpRight, GitBranch,
  UserPlus, FileWarning, PlayCircle, ClipboardCheck, Send,
} from 'lucide-react';

type HubTab = 'dashboard' | 'vulnerable-items' | 'cmdb' | 'vr-module' | 'training';

export function VRHub() {
  const { vulnerabilities, configurationItems, createIncidentFromVuln, createChangeFromVuln, remediateVulnerability } = useEnterprise();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<HubTab>('dashboard');
  const [viState, setVIState] = useState<VulnerableItem[]>(initialVIs);
  const [selectedVI, setSelectedVI] = useState<VulnerableItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showPrioritization, setShowPrioritization] = useState(false);

  // ─── VI lifecycle actions ───
  const transitionVI = useCallback((viId: string, newStatus: VulnerableItem['status'], toastMsg: string) => {
    setVIState(prev => prev.map(vi =>
      vi.id === viId ? { ...vi, status: newStatus, updatedAt: new Date().toISOString() } : vi
    ));
    setSelectedVI(prev => prev?.id === viId ? { ...prev, status: newStatus, updatedAt: new Date().toISOString() } : prev);
    toast({ title: toastMsg });
  }, [toast]);

  const handleAssignVI = useCallback((viId: string) => {
    transitionVI(viId, 'Assigned', 'Vulnerable Item assigned to CI owner');
  }, [transitionVI]);

  const handleStartWork = useCallback((viId: string) => {
    transitionVI(viId, 'In Progress', 'Remediation work started');
  }, [transitionVI]);

  const handleResolveVI = useCallback((viId: string) => {
    transitionVI(viId, 'Resolved', 'Vulnerable Item resolved — awaiting validation rescan');
  }, [transitionVI]);

  const handleCloseVI = useCallback((viId: string) => {
    transitionVI(viId, 'Closed', 'Vulnerable Item closed after validation');
  }, [transitionVI]);

  const handleCreateIncident = useCallback((vi: VulnerableItem) => {
    // Find matching vulnerability in enterprise context
    const matchVuln = vulnerabilities.find(v => v.cveId === vi.cveId && v.asset === vi.ciName);
    if (matchVuln) {
      createIncidentFromVuln(matchVuln.id);
    }
    setVIState(prev => prev.map(v =>
      v.id === vi.id ? { ...v, incidentId: `INC-VR-${Date.now()}`, updatedAt: new Date().toISOString() } : v
    ));
    setSelectedVI(prev => prev?.id === vi.id ? { ...prev, incidentId: `INC-VR-${Date.now()}` } : prev);
    toast({ title: 'Security Incident Created', description: `Linked to ${vi.cveId} on ${vi.ciName}` });
  }, [vulnerabilities, createIncidentFromVuln, toast]);

  const handleCreateChange = useCallback((vi: VulnerableItem) => {
    const matchVuln = vulnerabilities.find(v => v.cveId === vi.cveId && v.asset === vi.ciName);
    if (matchVuln) {
      createChangeFromVuln(matchVuln.id);
    }
    const chgId = `CHG-VR-${Date.now()}`;
    setVIState(prev => prev.map(v =>
      v.id === vi.id ? { ...v, changeRequestId: chgId, updatedAt: new Date().toISOString() } : v
    ));
    setSelectedVI(prev => prev?.id === vi.id ? { ...prev, changeRequestId: chgId } : prev);
    toast({ title: 'Change Request Created', description: `Patch deployment for ${vi.cveId}` });
  }, [vulnerabilities, createChangeFromVuln, toast]);

  const handleCreateRemediationTask = useCallback((vi: VulnerableItem) => {
    const taskId = `RTASK-${Date.now()}`;
    setVIState(prev => prev.map(v =>
      v.id === vi.id ? { ...v, remediationTaskId: taskId, status: 'Assigned' as const, updatedAt: new Date().toISOString() } : v
    ));
    setSelectedVI(prev => prev?.id === vi.id ? { ...prev, remediationTaskId: taskId, status: 'Assigned' as const } : prev);
    toast({ title: 'Remediation Task Created', description: `Task ${taskId} assigned to ${vi.assignedTeam}` });
  }, [toast]);

  // Training mode navigation callback
  const handleTrainingNavigate = useCallback((tab: HubTab, viId?: string) => {
    setActiveTab(tab);
    if (viId) {
      const targetVI = viState.find(v => v.id === viId);
      if (targetVI) setSelectedVI(targetVI);
    }
  }, [viState]);

  // Metrics
  const activeVIs = viState.filter(vi => vi.status !== 'Closed' && vi.status !== 'Resolved');
  const criticalVIs = activeVIs.filter(vi => vi.dynamicPriority === 'Critical');
  const slaBreached = activeVIs.filter(vi => new Date(vi.slaDueAt) < new Date()).length;
  const resolvedVIs = viState.filter(vi => vi.status === 'Resolved' || vi.status === 'Closed');
  const uniqueCVEs = new Set(viState.map(vi => vi.cveId)).size;

  // MTTR
  const resolvedWithTime = viState.filter(vi => vi.status === 'Resolved' || vi.status === 'Closed');
  const mttrHours = resolvedWithTime.length > 0
    ? Math.round(resolvedWithTime.reduce((sum, vi) => {
        const created = new Date(vi.createdAt).getTime();
        const resolved = new Date(vi.updatedAt).getTime();
        return sum + (resolved - created) / 3600000;
      }, 0) / resolvedWithTime.length)
    : 0;

  // Top risky assets
  const assetRiskMap = new Map<string, { count: number; maxScore: number; service: string }>();
  activeVIs.forEach(vi => {
    const existing = assetRiskMap.get(vi.ciName) || { count: 0, maxScore: 0, service: vi.businessService };
    existing.count++;
    existing.maxScore = Math.max(existing.maxScore, vi.calculatedRiskScore);
    assetRiskMap.set(vi.ciName, existing);
  });
  const topRiskyAssets = Array.from(assetRiskMap.entries())
    .sort((a, b) => b[1].maxScore - a[1].maxScore)
    .slice(0, 5);

  // Top vulnerable services
  const serviceMap = new Map<string, number>();
  activeVIs.forEach(vi => serviceMap.set(vi.businessService, (serviceMap.get(vi.businessService) || 0) + 1));
  const topServices = Array.from(serviceMap.entries()).sort((a, b) => b[1] - a[1]).slice(0, 5);

  // Filtered VIs
  const filteredVIs = viState.filter(vi => {
    if (priorityFilter !== 'all' && vi.dynamicPriority !== priorityFilter) return false;
    if (statusFilter !== 'all' && vi.status !== statusFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return vi.cveId.toLowerCase().includes(q) || vi.ciName.toLowerCase().includes(q) || vi.businessService.toLowerCase().includes(q);
    }
    return true;
  });

  // Prioritization detail for selected VI
  const selectedPrioritization = useMemo<PrioritizationBreakdown | null>(() => {
    if (!selectedVI) return null;
    return calculatePriority(selectedVI.cvssScore, selectedVI.criticality, selectedVI.exposure);
  }, [selectedVI]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Shield className="w-6 h-6 text-warning" />
            Vulnerability Response
          </h1>
          <p className="text-muted-foreground mt-1">
            CMDB-integrated vulnerability management — Vulnerability → Vulnerable Item → Remediation → Closure
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono text-xs">
            {uniqueCVEs} CVEs → {viState.length} Vulnerable Items
          </Badge>
        </div>
      </div>

      {/* Navigation Tabs */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as HubTab)}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="dashboard" className="flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5" />VR Dashboard
          </TabsTrigger>
          <TabsTrigger value="vulnerable-items" className="flex items-center gap-1.5">
            <Bug className="w-3.5 h-3.5" />Vulnerable Items
          </TabsTrigger>
          <TabsTrigger value="cmdb" className="flex items-center gap-1.5">
            <Server className="w-3.5 h-3.5" />CMDB View
          </TabsTrigger>
          <TabsTrigger value="vr-module" className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />VR Workflows
          </TabsTrigger>
          <TabsTrigger value="training" className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />Training Mode
          </TabsTrigger>
        </TabsList>

        {/* ═══════ DASHBOARD TAB ═══════ */}
        <TabsContent value="dashboard">
          <VAPTDashboard
            onDrillDown={(filter) => {
              if (filter.tab) setActiveTab(filter.tab as HubTab);
              if (filter.priority) setPriorityFilter(filter.priority);
              if (filter.status) setStatusFilter(filter.status);
            }}
          />
        </TabsContent>

        {/* ═══════ VULNERABLE ITEMS TAB ═══════ */}
        <TabsContent value="vulnerable-items">
          {/* Distinction Banner */}
          <div className="p-3 bg-info/5 border border-info/20 rounded-lg mb-4">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-info mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-info">Vulnerability vs Vulnerable Item</p>
                <p className="text-xs text-muted-foreground">
                  A <strong>Vulnerability</strong> is a CVE (e.g., CVE-2024-1234). A <strong>Vulnerable Item</strong> is an instance of that CVE on a specific CI.
                  One CVE can map to multiple CIs — each is tracked separately with its own risk score, SLA, and remediation task.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Metrics — clickable */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-4">
            <QuickMetric label="Vulnerable Items" value={viState.length} onClick={() => { setPriorityFilter('all'); setStatusFilter('all'); }} />
            <QuickMetric label="Unique CVEs" value={uniqueCVEs} />
            <QuickMetric label="Critical" value={criticalVIs.length} variant="critical" onClick={() => setPriorityFilter('Critical')} />
            <QuickMetric label="SLA Breached" value={slaBreached} variant={slaBreached > 0 ? 'critical' : undefined} />
            <QuickMetric label="Resolved" value={resolvedVIs.length} onClick={() => setStatusFilter('Resolved')} />
            <QuickMetric label="MTTR (hrs)" value={mttrHours} />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search CVE, asset, service..." className="pl-9" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
            </div>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-[140px]"><SelectValue placeholder="Priority" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="Critical">Critical</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px]"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Open">Open</SelectItem>
                <SelectItem value="Assigned">Assigned</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Resolved">Resolved</SelectItem>
                <SelectItem value="Closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            {(priorityFilter !== 'all' || statusFilter !== 'all' || searchQuery) && (
              <Button size="sm" variant="ghost" onClick={() => { setPriorityFilter('all'); setStatusFilter('all'); setSearchQuery(''); }}>
                <XCircle className="w-3.5 h-3.5 mr-1" />Clear
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* VI List */}
            <div className="lg:col-span-2 space-y-2">
              {filteredVIs.length === 0 ? (
                <Card variant="glass"><CardContent className="py-12 text-center text-muted-foreground">
                  <Bug className="w-10 h-10 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">No vulnerable items match your filters</p>
                </CardContent></Card>
              ) : filteredVIs.sort((a, b) => b.calculatedRiskScore - a.calculatedRiskScore).map(vi => (
                <Card
                  key={vi.id}
                  variant="interactive"
                  className={cn(
                    "cursor-pointer transition-all",
                    selectedVI?.id === vi.id && "ring-2 ring-primary",
                    vi.dynamicPriority === 'Critical' && "border-l-2 border-l-critical",
                    vi.dynamicPriority === 'High' && "border-l-2 border-l-warning",
                  )}
                  onClick={() => { setSelectedVI(vi); setShowPrioritization(false); }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="font-mono text-xs text-muted-foreground">{vi.id.toUpperCase()}</span>
                          <Badge variant={priorityBadge(vi.dynamicPriority) as any}>{vi.dynamicPriority}</Badge>
                          <StatusBadge status={vi.status} />
                          <Badge variant="outline" className="text-[10px]">{vi.sourceScanner}</Badge>
                          {vi.remediationTaskId && <Badge variant="info" className="text-[10px]">Task</Badge>}
                          {vi.incidentId && <Badge variant="critical" className="text-[10px]">INC</Badge>}
                          {vi.changeRequestId && <Badge variant="warning" className="text-[10px]">CHG</Badge>}
                        </div>
                        <p className="text-sm font-medium">{vi.cveId} on <span className="font-mono">{vi.ciName}</span></p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>CVSS {vi.cvssScore}</span>
                          <span>Risk {vi.calculatedRiskScore}</span>
                          <span>{vi.businessService}</span>
                          <span className="capitalize">{vi.exposure}</span>
                          {new Date(vi.slaDueAt) < new Date() && vi.status !== 'Resolved' && vi.status !== 'Closed' && (
                            <span className="text-critical font-semibold flex items-center gap-0.5"><Timer className="w-3 h-3" />SLA BREACHED</span>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground mt-1 shrink-0" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* VI Detail Panel */}
            <div className="space-y-4">
              {selectedVI ? (
                <>
                  {/* Detail Card */}
                  <Card>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-muted-foreground">{selectedVI.id.toUpperCase()}</span>
                        <Badge variant={priorityBadge(selectedVI.dynamicPriority) as any}>{selectedVI.dynamicPriority}</Badge>
                      </div>
                      <CardTitle className="text-base">{selectedVI.cveId}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div><span className="text-xs text-muted-foreground">CI (Asset)</span><p className="font-mono text-xs">{selectedVI.ciName}</p></div>
                        <div><span className="text-xs text-muted-foreground">Business Service</span><p className="text-xs">{selectedVI.businessService}</p></div>
                        <div><span className="text-xs text-muted-foreground">Environment</span><p className="text-xs capitalize">{selectedVI.environment}</p></div>
                        <div><span className="text-xs text-muted-foreground">Exposure</span>
                          <Badge variant={selectedVI.exposure === 'internet' ? 'critical' : 'muted'} className="text-[10px] mt-0.5">{selectedVI.exposure}</Badge>
                        </div>
                        <div><span className="text-xs text-muted-foreground">CVSS Score</span><p className="font-bold">{selectedVI.cvssScore}</p></div>
                        <div><span className="text-xs text-muted-foreground">Risk Score</span>
                          <p className={cn("font-bold", selectedVI.calculatedRiskScore >= 8 ? "text-critical" : selectedVI.calculatedRiskScore >= 6 ? "text-warning" : "text-foreground")}>{selectedVI.calculatedRiskScore}</p>
                        </div>
                        <div><span className="text-xs text-muted-foreground">Assigned To</span><p className="text-xs">{selectedVI.assignedTo}</p></div>
                        <div><span className="text-xs text-muted-foreground">Owner</span><p className="text-xs">{selectedVI.owner}</p></div>
                      </div>

                      {/* SLA countdown */}
                      <div className="p-2 bg-muted/30 rounded-lg">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">SLA Deadline</span>
                          <span className={cn("font-mono font-bold", new Date(selectedVI.slaDueAt) < new Date() && selectedVI.status !== 'Resolved' && selectedVI.status !== 'Closed' ? "text-critical" : "text-success")}>
                            {new Date(selectedVI.slaDueAt).toLocaleString()}
                          </span>
                        </div>
                      </div>

                      {/* Lifecycle Status — interactive */}
                      <div className="pt-2">
                        <p className="text-xs text-muted-foreground mb-2">Lifecycle</p>
                        <div className="flex items-center gap-1 flex-wrap">
                          {(['Open', 'Assigned', 'In Progress', 'Resolved', 'Closed'] as const).map((s, i) => {
                            const isCurrent = selectedVI.status === s;
                            const isPast = ['Open', 'Assigned', 'In Progress', 'Resolved', 'Closed'].indexOf(selectedVI.status) > i;
                            return (
                              <React.Fragment key={s}>
                                <div className={cn(
                                  "px-2 py-1 rounded text-[10px] font-medium",
                                  isCurrent ? "bg-primary text-primary-foreground" : isPast ? "bg-success/20 text-success" : "bg-muted text-muted-foreground",
                                )}>{s}</div>
                                {i < 4 && <ChevronRight className="w-3 h-3 text-muted-foreground shrink-0" />}
                              </React.Fragment>
                            );
                          })}
                        </div>
                      </div>

                      {/* ═══ WORKFLOW ACTIONS ═══ */}
                      <div className="pt-3 border-t border-border space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</p>
                        <div className="flex flex-wrap gap-2">
                          {selectedVI.status === 'Open' && (
                            <>
                              <Button size="sm" variant="outline" onClick={() => handleAssignVI(selectedVI.id)}>
                                <UserPlus className="w-3 h-3 mr-1" />Assign to Owner
                              </Button>
                              {!selectedVI.remediationTaskId && (
                                <Button size="sm" variant="outline" onClick={() => handleCreateRemediationTask(selectedVI)}>
                                  <ClipboardCheck className="w-3 h-3 mr-1" />Create Remediation Task
                                </Button>
                              )}
                            </>
                          )}
                          {selectedVI.status === 'Assigned' && (
                            <Button size="sm" onClick={() => handleStartWork(selectedVI.id)}>
                              <PlayCircle className="w-3 h-3 mr-1" />Start Remediation
                            </Button>
                          )}
                          {selectedVI.status === 'In Progress' && (
                            <Button size="sm" onClick={() => handleResolveVI(selectedVI.id)}>
                              <CheckCircle className="w-3 h-3 mr-1" />Mark Resolved
                            </Button>
                          )}
                          {selectedVI.status === 'Resolved' && (
                            <Button size="sm" variant="success" onClick={() => handleCloseVI(selectedVI.id)}>
                              <CheckCircle className="w-3 h-3 mr-1" />Close (Validated)
                            </Button>
                          )}
                          {selectedVI.status !== 'Resolved' && selectedVI.status !== 'Closed' && !selectedVI.incidentId && (
                            <Button size="sm" variant="outline" className="border-critical/30 text-critical hover:bg-critical/10" onClick={() => handleCreateIncident(selectedVI)}>
                              <FileWarning className="w-3 h-3 mr-1" />Create Incident
                            </Button>
                          )}
                          {selectedVI.status !== 'Resolved' && selectedVI.status !== 'Closed' && !selectedVI.changeRequestId && (
                            <Button size="sm" variant="outline" className="border-warning/30 text-warning hover:bg-warning/10" onClick={() => handleCreateChange(selectedVI)}>
                              <GitBranch className="w-3 h-3 mr-1" />Create Change Request
                            </Button>
                          )}
                        </div>
                      </div>

                      {/* Linked Records */}
                      {(selectedVI.incidentId || selectedVI.changeRequestId || selectedVI.remediationTaskId) && (
                        <div className="pt-2 space-y-1">
                          <p className="text-xs font-semibold text-muted-foreground">Linked Records</p>
                          {selectedVI.remediationTaskId && (
                            <div className="flex items-center gap-2 text-xs p-2 bg-info/5 rounded">
                              <ClipboardCheck className="w-3.5 h-3.5 text-info" />
                              <span className="font-mono">{selectedVI.remediationTaskId}</span>
                              <Badge variant="info" className="text-[10px]">Remediation Task</Badge>
                            </div>
                          )}
                          {selectedVI.incidentId && (
                            <div className="flex items-center gap-2 text-xs p-2 bg-critical/5 rounded">
                              <FileWarning className="w-3.5 h-3.5 text-critical" />
                              <span className="font-mono">{selectedVI.incidentId}</span>
                              <Badge variant="critical" className="text-[10px]">Incident</Badge>
                            </div>
                          )}
                          {selectedVI.changeRequestId && (
                            <div className="flex items-center gap-2 text-xs p-2 bg-warning/5 rounded">
                              <GitBranch className="w-3.5 h-3.5 text-warning" />
                              <span className="font-mono">{selectedVI.changeRequestId}</span>
                              <Badge variant="warning" className="text-[10px]">Change Request</Badge>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Prioritization Explainer */}
                      <Button size="sm" variant="outline" className="w-full" onClick={() => setShowPrioritization(!showPrioritization)}>
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {showPrioritization ? 'Hide' : 'Show'} Prioritization Logic
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Prioritization Breakdown */}
                  {showPrioritization && selectedPrioritization && (
                    <Card className="border-info/30 animate-fade-in">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-info" />
                          Why This Priority?
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="space-y-2">
                          <ScoreBar label="CVSS Score" weight={selectedPrioritization.cvssWeight} contribution={selectedPrioritization.cvssContribution} color="bg-critical" />
                          <ScoreBar label="Asset Criticality" weight={selectedPrioritization.criticalityWeight} contribution={selectedPrioritization.criticalityContribution} color="bg-warning" />
                          <ScoreBar label="Exposure" weight={selectedPrioritization.exposureWeight} contribution={selectedPrioritization.exposureContribution} color="bg-info" />
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-border">
                          <span className="text-sm font-semibold">Final Risk Score</span>
                          <span className={cn("text-lg font-bold", selectedPrioritization.finalScore >= 8 ? "text-critical" : selectedPrioritization.finalScore >= 6 ? "text-warning" : "text-foreground")}>
                            {selectedPrioritization.finalScore}
                          </span>
                        </div>
                        <div className="space-y-1.5 pt-2">
                          {selectedPrioritization.reasons.map((r, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                              <Zap className="w-3 h-3 text-warning mt-0.5 shrink-0" />
                              <span>{r}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* CMDB Impact */}
                  <CMDBImpactPanel ciName={selectedVI.ciName} />
                </>
              ) : (
                <Card variant="glass">
                  <CardContent className="py-12 text-center text-muted-foreground">
                    <Bug className="w-10 h-10 mx-auto mb-3 opacity-50" />
                    <p className="text-sm">Select a vulnerable item to view details</p>
                    <p className="text-xs mt-1">Each row = one CVE on one CI</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        {/* ═══════ CMDB TAB ═══════ */}
        <TabsContent value="cmdb">
          <CMDBView configurationItems={configurationItems} vulnerableItems={viState} onNavigateToVI={(viId) => {
            const vi = viState.find(v => v.id === viId);
            if (vi) { setSelectedVI(vi); setActiveTab('vulnerable-items'); }
          }} />
        </TabsContent>

        {/* ═══════ VR WORKFLOWS TAB ═══════ */}
        <TabsContent value="vr-module">
          <VulnerabilityResponseModule />
        </TabsContent>

        {/* ═══════ TRAINING TAB ═══════ */}
        <TabsContent value="training">
          <VRTrainingMode onNavigate={handleTrainingNavigate} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ─── CMDB View Component ───
function CMDBView({ configurationItems, vulnerableItems: vis, onNavigateToVI }: {
  configurationItems: any[];
  vulnerableItems: VulnerableItem[];
  onNavigateToVI: (viId: string) => void;
}) {
  const [selectedCI, setSelectedCI] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-2">
        <div className="p-3 bg-muted/30 rounded-lg mb-3">
          <p className="text-sm font-semibold">Configuration Items (CMDB)</p>
          <p className="text-xs text-muted-foreground">Click a CI to view its dependencies and attached vulnerabilities</p>
        </div>
        {configurationItems.map(ci => {
          const ciVIs = vis.filter(vi => vi.ciName === ci.name && vi.status !== 'Closed' && vi.status !== 'Resolved');
          const hasCritical = ciVIs.some(vi => vi.dynamicPriority === 'Critical');
          return (
            <Card
              key={ci.id}
              variant="interactive"
              className={cn(
                "cursor-pointer",
                selectedCI === ci.name && "ring-2 ring-primary",
                hasCritical && "border-l-2 border-l-critical",
                ciVIs.length > 0 && !hasCritical && "border-l-2 border-l-warning",
              )}
              onClick={() => setSelectedCI(ci.name)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Server className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-mono text-sm font-semibold">{ci.name}</p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span>{ci.businessService}</span>
                        <span>•</span>
                        <span className="capitalize">{ci.environment}</span>
                        <span>•</span>
                        <Badge variant={ci.criticality === 'critical' ? 'critical' : ci.criticality === 'high' ? 'warning' : 'muted'} className="text-[10px]">{ci.criticality}</Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {ciVIs.length > 0 && (
                      <Badge variant={hasCritical ? 'critical' : 'warning'}>{ciVIs.length} vuln{ciVIs.length > 1 ? 's' : ''}</Badge>
                    )}
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="space-y-4">
        {selectedCI ? (
          <>
            <CMDBImpactPanel ciName={selectedCI} />
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Attached Vulnerabilities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {vis.filter(vi => vi.ciName === selectedCI).length === 0 ? (
                  <p className="text-xs text-muted-foreground py-4 text-center">No vulnerabilities on this CI</p>
                ) : vis.filter(vi => vi.ciName === selectedCI).map(vi => (
                  <button
                    key={vi.id}
                    className="w-full flex items-center justify-between p-2 bg-muted/30 rounded text-xs hover:bg-muted/50 transition-colors"
                    onClick={() => onNavigateToVI(vi.id)}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold">{vi.cveId}</span>
                      <span className="text-muted-foreground">CVSS {vi.cvssScore}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Badge variant={vi.dynamicPriority === 'Critical' ? 'critical' : vi.dynamicPriority === 'High' ? 'warning' : 'info'} className="text-[10px]">{vi.dynamicPriority}</Badge>
                      <StatusBadge status={vi.status} />
                      <ArrowUpRight className="w-3 h-3 text-info" />
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>
          </>
        ) : (
          <Card variant="glass">
            <CardContent className="py-12 text-center text-muted-foreground">
              <Network className="w-10 h-10 mx-auto mb-3 opacity-50" />
              <p>Select a CI to view impact analysis</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

// ─── Helpers ───
function priorityBadge(p: string) {
  if (p === 'Critical') return 'critical';
  if (p === 'High') return 'warning';
  if (p === 'Medium') return 'info';
  return 'muted';
}

function StatusBadge({ status }: { status: string }) {
  const variant = status === 'Resolved' || status === 'Closed' ? 'success' : status === 'In Progress' ? 'info' : status === 'Assigned' ? 'warning' : 'muted';
  return <Badge variant={variant as any} className="text-[10px]">{status}</Badge>;
}

function ScoreBar({ label, weight, contribution, color }: { label: string; weight: number; contribution: number; color: string }) {
  const maxContrib = 10 * weight;
  const pct = (contribution / maxContrib) * 100;
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1">
        <span className="text-muted-foreground">{label} ({Math.round(weight * 100)}%)</span>
        <span className="font-mono font-bold">{contribution}</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div className={cn("h-full rounded-full transition-all", color)} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function QuickMetric({ label, value, variant, onClick }: { label: string; value: number; variant?: 'critical' | 'warning'; onClick?: () => void }) {
  return (
    <Card
      className={cn(
        variant === 'critical' && "border-critical/30 bg-critical/5",
        variant === 'warning' && "border-warning/30 bg-warning/5",
        onClick && "cursor-pointer hover:scale-[1.02] transition-transform",
      )}
      onClick={onClick}
    >
      <CardContent className="p-3 text-center">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className={cn("text-xl font-bold", variant === 'critical' && "text-critical", variant === 'warning' && "text-warning")}>{value}</p>
      </CardContent>
    </Card>
  );
}
