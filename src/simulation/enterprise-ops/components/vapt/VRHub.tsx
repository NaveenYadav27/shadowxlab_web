import React, { useState, useMemo } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { vulnerableItems, getCMDBImpactChain } from '@eops/data/vrData';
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
} from 'lucide-react';

type HubTab = 'dashboard' | 'vulnerable-items' | 'cmdb' | 'vr-module' | 'training';

export function VRHub() {
  const { vulnerabilities, configurationItems } = useEnterprise();
  const [activeTab, setActiveTab] = useState<HubTab>('dashboard');
  const [selectedVI, setSelectedVI] = useState<VulnerableItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [showPrioritization, setShowPrioritization] = useState(false);

  // Metrics
  const activeVIs = vulnerableItems.filter(vi => vi.status !== 'Closed' && vi.status !== 'Resolved');
  const criticalVIs = activeVIs.filter(vi => vi.dynamicPriority === 'Critical');
  const slaBreached = activeVIs.filter(vi => new Date(vi.slaDueAt) < new Date()).length;
  const resolvedVIs = vulnerableItems.filter(vi => vi.status === 'Resolved' || vi.status === 'Closed');

  // MTTR calculation
  const resolvedWithTime = vulnerableItems.filter(vi => vi.status === 'Resolved' || vi.status === 'Closed');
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

  // Unique CVEs vs Vulnerable Items
  const uniqueCVEs = new Set(vulnerableItems.map(vi => vi.cveId)).size;

  // Filtered VIs
  const filteredVIs = vulnerableItems.filter(vi => {
    if (priorityFilter !== 'all' && vi.dynamicPriority !== priorityFilter) return false;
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

  const priorityBadge = (p: string) => {
    if (p === 'Critical') return 'critical';
    if (p === 'High') return 'warning';
    if (p === 'Medium') return 'info';
    return 'muted';
  };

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
            {uniqueCVEs} CVEs → {vulnerableItems.length} Vulnerable Items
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
          <VAPTDashboard />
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

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-4">
            <QuickMetric label="Vulnerable Items" value={vulnerableItems.length} />
            <QuickMetric label="Unique CVEs" value={uniqueCVEs} />
            <QuickMetric label="Critical" value={criticalVIs.length} variant="critical" />
            <QuickMetric label="SLA Breached" value={slaBreached} variant={slaBreached > 0 ? 'critical' : undefined} />
            <QuickMetric label="Resolved" value={resolvedVIs.length} />
            <QuickMetric label="MTTR (hrs)" value={mttrHours} />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3 mb-4">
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
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* VI List */}
            <div className="lg:col-span-2 space-y-2">
              {filteredVIs.sort((a, b) => b.calculatedRiskScore - a.calculatedRiskScore).map(vi => (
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
                          <Badge variant={vi.status === 'Resolved' || vi.status === 'Closed' ? 'success' : vi.status === 'In Progress' ? 'info' : 'warning'} className="text-[10px]">{vi.status}</Badge>
                          <Badge variant="outline" className="text-[10px]">{vi.sourceScanner}</Badge>
                        </div>
                        <p className="text-sm font-medium">{vi.cveId} on <span className="font-mono">{vi.ciName}</span></p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>CVSS {vi.cvssScore}</span>
                          <span>Risk {vi.calculatedRiskScore}</span>
                          <span>{vi.businessService}</span>
                          <span className="capitalize">{vi.exposure}</span>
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

                      {/* Lifecycle Status */}
                      <div className="pt-2">
                        <p className="text-xs text-muted-foreground mb-2">Lifecycle</p>
                        <div className="flex items-center gap-1">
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
                        {/* Score Breakdown */}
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

                        {/* Reasoning */}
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
          <CMDBView configurationItems={configurationItems} vulnerableItems={vulnerableItems} />
        </TabsContent>

        {/* ═══════ VR WORKFLOWS TAB ═══════ */}
        <TabsContent value="vr-module">
          <VulnerabilityResponseModule />
        </TabsContent>

        {/* ═══════ TRAINING TAB ═══════ */}
        <TabsContent value="training">
          <VRTrainingMode />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ─── CMDB View Component ───
function CMDBView({ configurationItems, vulnerableItems: vis }: { configurationItems: any[]; vulnerableItems: VulnerableItem[] }) {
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
            {/* Attached Vulnerabilities */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Attached Vulnerabilities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {vis.filter(vi => vi.ciName === selectedCI).length === 0 ? (
                  <p className="text-xs text-muted-foreground py-4 text-center">No vulnerabilities on this CI</p>
                ) : vis.filter(vi => vi.ciName === selectedCI).map(vi => (
                  <div key={vi.id} className="flex items-center justify-between p-2 bg-muted/30 rounded text-xs">
                    <div>
                      <span className="font-mono font-semibold">{vi.cveId}</span>
                      <span className="text-muted-foreground ml-2">CVSS {vi.cvssScore}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Badge variant={vi.dynamicPriority === 'Critical' ? 'critical' : vi.dynamicPriority === 'High' ? 'warning' : 'info'} className="text-[10px]">{vi.dynamicPriority}</Badge>
                      <Badge variant={vi.status === 'Resolved' ? 'success' : 'muted'} className="text-[10px]">{vi.status}</Badge>
                    </div>
                  </div>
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

// ─── Score Bar Component ───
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

// ─── Quick Metric ───
function QuickMetric({ label, value, variant }: { label: string; value: number; variant?: 'critical' | 'warning' }) {
  return (
    <Card className={cn(variant === 'critical' && "border-critical/30 bg-critical/5", variant === 'warning' && "border-warning/30 bg-warning/5")}>
      <CardContent className="p-3 text-center">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className={cn("text-xl font-bold", variant === 'critical' && "text-critical", variant === 'warning' && "text-warning")}>{value}</p>
      </CardContent>
    </Card>
  );
}
