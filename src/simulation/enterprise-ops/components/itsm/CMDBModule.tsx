import React, { useState, useMemo } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { networkZones } from '@eops/data/companyData';
import { assetRecords, calculateAssetMetrics } from '@eops/data/assetData';
import { AssetRecord, AssetLifecycleStage } from '@eops/types/asset';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Server, Database, Globe, Network, Layers, ArrowRight, Shield, Cloud,
  Monitor, Cpu, AlertTriangle, Package, DollarSign, FileText, Clock,
  CheckCircle2, XCircle, Wrench, Archive, Truck, Box, ChevronRight,
  Building2, User, MapPin, HardDrive, Wifi, ShieldCheck, Calendar,
  TrendingDown, BarChart3, Search
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

const lifecycleStageConfig: Record<AssetLifecycleStage, { label: string; color: string; icon: React.ReactNode }> = {
  requested:       { label: 'Requested',        color: 'bg-muted text-muted-foreground',         icon: <FileText className="w-3 h-3" /> },
  approved:        { label: 'Approved',          color: 'bg-info/20 text-info',                   icon: <CheckCircle2 className="w-3 h-3" /> },
  on_order:        { label: 'On Order',          color: 'bg-warning/20 text-warning',             icon: <Truck className="w-3 h-3" /> },
  received:        { label: 'Received',          color: 'bg-success/20 text-success',             icon: <Package className="w-3 h-3" /> },
  staging:         { label: 'Staging',           color: 'bg-info/20 text-info',                   icon: <Wrench className="w-3 h-3" /> },
  deployed:        { label: 'Deployed',          color: 'bg-success/20 text-success',             icon: <CheckCircle2 className="w-3 h-3" /> },
  in_maintenance:  { label: 'In Maintenance',    color: 'bg-warning/20 text-warning',             icon: <Wrench className="w-3 h-3" /> },
  in_stock:        { label: 'In Stock',          color: 'bg-info/20 text-info',                   icon: <Box className="w-3 h-3" /> },
  pending_disposal:{ label: 'Pending Disposal',  color: 'bg-warning/20 text-warning',             icon: <Clock className="w-3 h-3" /> },
  decommissioned:  { label: 'Decommissioned',    color: 'bg-muted text-muted-foreground',         icon: <Archive className="w-3 h-3" /> },
  disposed:        { label: 'Disposed',          color: 'bg-muted text-muted-foreground',         icon: <XCircle className="w-3 h-3" /> },
  released:        { label: 'Released',          color: 'bg-muted text-muted-foreground',         icon: <ArrowRight className="w-3 h-3" /> },
  lost:            { label: 'Lost',              color: 'bg-critical/20 text-critical',           icon: <AlertTriangle className="w-3 h-3" /> },
  stolen:          { label: 'Stolen',            color: 'bg-critical/20 text-critical',           icon: <AlertTriangle className="w-3 h-3" /> },
};

const classIcons: Record<string, React.ReactNode> = {
  server: <Server className="w-4 h-4" />,
  database: <Database className="w-4 h-4" />,
  application: <Globe className="w-4 h-4" />,
  network_device: <Network className="w-4 h-4" />,
  firewall: <Shield className="w-4 h-4" />,
  load_balancer: <Layers className="w-4 h-4" />,
  storage: <HardDrive className="w-4 h-4" />,
  laptop: <Monitor className="w-4 h-4" />,
  workstation: <Monitor className="w-4 h-4" />,
  saas_subscription: <Cloud className="w-4 h-4" />,
  virtual_machine: <Cpu className="w-4 h-4" />,
  license: <FileText className="w-4 h-4" />,
};

export function CMDBModule() {
  const { vulnerabilities, incidents } = useEnterprise();
  const [selectedAsset, setSelectedAsset] = useState<AssetRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [lifecycleFilter, setLifecycleFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState('assets');

  const metrics = useMemo(() => calculateAssetMetrics(assetRecords), []);

  const filteredAssets = useMemo(() => {
    return assetRecords.filter(a => {
      if (classFilter !== 'all' && a.class !== classFilter) return false;
      if (lifecycleFilter !== 'all' && a.lifecycleStage !== lifecycleFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          a.displayName.toLowerCase().includes(q) ||
          a.assetTag.toLowerCase().includes(q) ||
          a.hostname?.toLowerCase().includes(q) ||
          a.serialNumber.toLowerCase().includes(q) ||
          a.ownership.businessUnit.toLowerCase().includes(q) ||
          a.manufacturer.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [classFilter, lifecycleFilter, searchQuery]);

  const assetClasses = Array.from(new Set(assetRecords.map(a => a.class)));
  const activeLifecycles = Array.from(new Set(assetRecords.map(a => a.lifecycleStage)));

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  const formatDate = (d?: string) => d ? new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '—';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Layers className="w-6 h-6 text-info" />
            Configuration Management Database
          </h1>
          <p className="text-muted-foreground mt-1">
            Orion Financial Services — Full asset lifecycle, financials, compliance & topology
          </p>
        </div>
        <Badge variant="outline" className="text-xs">{assetRecords.length} Assets Tracked</Badge>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {[
          { label: 'Total Assets', value: metrics.totalAssets, icon: <Package className="w-4 h-4" /> },
          { label: 'Active', value: metrics.activeAssets, icon: <CheckCircle2 className="w-4 h-4 text-success" />, variant: 'success' as const },
          { label: 'In Stock', value: metrics.inStock, icon: <Box className="w-4 h-4 text-info" /> },
          { label: 'Total Value', value: formatCurrency(metrics.totalAssetValue), icon: <DollarSign className="w-4 h-4" /> },
          { label: 'Non-Compliant', value: metrics.nonCompliant, icon: <AlertTriangle className="w-4 h-4 text-critical" />, variant: metrics.nonCompliant > 0 ? 'critical' as const : undefined },
          { label: 'EOL Assets', value: metrics.eolAssets, icon: <TrendingDown className="w-4 h-4 text-warning" />, variant: metrics.eolAssets > 0 ? 'warning' as const : undefined },
        ].map(m => (
          <Card key={m.label} variant={m.variant}>
            <CardContent className="p-3 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">{m.icon}</div>
              <div className="text-xl font-bold">{m.value}</div>
              <p className="text-xs text-muted-foreground">{m.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-muted/50">
          <TabsTrigger value="assets">Asset Database</TabsTrigger>
          <TabsTrigger value="lifecycle">Lifecycle Tracker</TabsTrigger>
          <TabsTrigger value="financials">Financials</TabsTrigger>
          <TabsTrigger value="contracts">Contracts & Warranties</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="topology">Network Topology</TabsTrigger>
        </TabsList>

        {/* ========== ASSET DATABASE TAB ========== */}
        <TabsContent value="assets" className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search assets, tags, hosts..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-8 h-9 bg-muted/50" />
            </div>
            <div className="flex gap-1">
              <button onClick={() => setClassFilter('all')} className={cn("px-2 py-1 rounded text-xs", classFilter === 'all' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>All Classes</button>
              {assetClasses.map(c => (
                <button key={c} onClick={() => setClassFilter(c)} className={cn("px-2 py-1 rounded text-xs capitalize flex items-center gap-1", classFilter === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                  {classIcons[c]} {c.replace('_', ' ')}
                </button>
              ))}
            </div>
            <div className="flex gap-1">
              <button onClick={() => setLifecycleFilter('all')} className={cn("px-2 py-1 rounded text-xs", lifecycleFilter === 'all' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>All Stages</button>
              {activeLifecycles.map(s => (
                <button key={s} onClick={() => setLifecycleFilter(s)} className={cn("px-2 py-1 rounded text-xs", lifecycleFilter === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                  {lifecycleStageConfig[s]?.label || s}
                </button>
              ))}
            </div>
          </div>

          {/* Asset List + Detail */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-0">
                  <ScrollArea className="h-[600px]">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[50px]">Type</TableHead>
                          <TableHead>Asset Tag / Name</TableHead>
                          <TableHead>Stage</TableHead>
                          <TableHead>BU / Owner</TableHead>
                          <TableHead>Criticality</TableHead>
                          <TableHead>Vulns</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredAssets.map(asset => (
                          <TableRow
                            key={asset.id}
                            className={cn("cursor-pointer transition-colors", selectedAsset?.id === asset.id && "bg-accent", asset.compliance.complianceStatus === 'non_compliant' && "bg-critical/5")}
                            onClick={() => setSelectedAsset(asset)}
                          >
                            <TableCell>{classIcons[asset.class] || <Layers className="w-4 h-4" />}</TableCell>
                            <TableCell>
                              <div>
                                <span className="font-mono text-xs text-muted-foreground">{asset.assetTag}</span>
                                <p className="text-sm font-medium truncate max-w-[250px]">{asset.displayName}</p>
                                {asset.hostname && <span className="text-xs text-muted-foreground font-mono">{asset.hostname}</span>}
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium inline-flex items-center gap-1", lifecycleStageConfig[asset.lifecycleStage]?.color)}>
                                {lifecycleStageConfig[asset.lifecycleStage]?.icon}
                                {lifecycleStageConfig[asset.lifecycleStage]?.label}
                              </span>
                            </TableCell>
                            <TableCell>
                              <div className="text-xs">
                                <p className="font-medium">{asset.ownership.businessUnit}</p>
                                <p className="text-muted-foreground">{asset.ownership.assignedUser || asset.ownership.managedBy}</p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant={asset.criticality === 'critical' ? 'critical' : asset.criticality === 'high' ? 'warning' : 'muted'}>
                                {asset.criticality}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {asset.openVulnerabilities > 0 ? (
                                <span className={cn("text-xs font-mono font-bold", asset.criticalVulnerabilities > 0 ? "text-critical" : "text-warning")}>
                                  {asset.openVulnerabilities} ({asset.criticalVulnerabilities}C)
                                </span>
                              ) : <span className="text-xs text-success">Clean</span>}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            {/* Detail Panel */}
            <div>
              {selectedAsset ? (
                <AssetDetailPanel asset={selectedAsset} formatCurrency={formatCurrency} formatDate={formatDate} />
              ) : (
                <Card variant="glass">
                  <CardContent className="py-16 text-center text-muted-foreground">
                    <Layers className="w-10 h-10 mx-auto mb-3 opacity-50" />
                    <p className="font-medium">Select an asset to view full details</p>
                    <p className="text-xs mt-1">Lifecycle, ownership, financials, compliance & relationships</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        {/* ========== LIFECYCLE TRACKER TAB ========== */}
        <TabsContent value="lifecycle" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Lifecycle Pipeline */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2"><Clock className="w-4 h-4 text-info" /> Asset Lifecycle Pipeline</CardTitle>
                <CardDescription>Distribution of assets across lifecycle stages</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {(['requested', 'approved', 'on_order', 'received', 'staging', 'deployed', 'in_maintenance', 'in_stock', 'pending_disposal', 'decommissioned', 'disposed', 'released'] as AssetLifecycleStage[]).map(stage => {
                    const count = assetRecords.filter(a => a.lifecycleStage === stage).length;
                    const pct = assetRecords.length > 0 ? (count / assetRecords.length) * 100 : 0;
                    const cfg = lifecycleStageConfig[stage];
                    return (
                      <div key={stage} className="flex items-center gap-3">
                        <div className={cn("flex items-center gap-1.5 w-36 text-xs px-2 py-1 rounded", cfg.color)}>
                          {cfg.icon} {cfg.label}
                        </div>
                        <div className="flex-1">
                          <Progress value={pct} className="h-2" />
                        </div>
                        <span className="text-sm font-mono w-8 text-right">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Recent Lifecycle Events */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2"><Calendar className="w-4 h-4 text-info" /> Recent Lifecycle Events</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[400px]">
                  <div className="space-y-2">
                    {assetRecords
                      .flatMap(a => a.lifecycleHistory.map(e => ({ ...e, assetTag: a.assetTag, assetName: a.displayName })))
                      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                      .slice(0, 20)
                      .map(evt => {
                        const cfg = lifecycleStageConfig[evt.stage];
                        return (
                          <div key={evt.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                            <div className={cn("mt-0.5 p-1 rounded", cfg.color)}>{cfg.icon}</div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs text-muted-foreground">{evt.assetTag}</span>
                                <ChevronRight className="w-3 h-3 text-muted-foreground" />
                                <span className="text-xs font-medium">{cfg.label}</span>
                              </div>
                              <p className="text-xs text-muted-foreground truncate">{evt.notes}</p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[10px] text-muted-foreground">{formatDate(evt.timestamp)}</span>
                                <span className="text-[10px] text-muted-foreground">by {evt.performedBy}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ========== FINANCIALS TAB ========== */}
        <TabsContent value="financials" className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: 'Total Purchase Cost', value: formatCurrency(assetRecords.reduce((s, a) => s + a.financials.purchaseCost, 0)) },
              { label: 'Current Book Value', value: formatCurrency(assetRecords.reduce((s, a) => s + a.financials.currentBookValue, 0)) },
              { label: 'Total TCO', value: formatCurrency(assetRecords.reduce((s, a) => s + a.financials.totalCostOfOwnership, 0)) },
              { label: 'Annual Support', value: formatCurrency(assetRecords.reduce((s, a) => s + a.contracts.filter(c => c.status === 'active').reduce((cs, c) => cs + c.annualCost, 0), 0)) },
            ].map(m => (
              <Card key={m.label}>
                <CardContent className="p-4 text-center">
                  <DollarSign className="w-5 h-5 mx-auto text-muted-foreground mb-1" />
                  <div className="text-lg font-bold">{m.value}</div>
                  <p className="text-xs text-muted-foreground">{m.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card>
            <CardContent className="p-0">
              <ScrollArea className="h-[500px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Asset</TableHead>
                      <TableHead>Purchase Cost</TableHead>
                      <TableHead>Book Value</TableHead>
                      <TableHead>TCO</TableHead>
                      <TableHead>Depreciation</TableHead>
                      <TableHead>Cost Center</TableHead>
                      <TableHead>PO #</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {assetRecords.map(a => (
                      <TableRow key={a.id} className="cursor-pointer hover:bg-muted/50" onClick={() => { setSelectedAsset(a); setActiveTab('assets'); }}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {classIcons[a.class]}
                            <div>
                              <p className="text-sm font-medium">{a.displayName}</p>
                              <span className="font-mono text-xs text-muted-foreground">{a.assetTag}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{formatCurrency(a.financials.purchaseCost)}</TableCell>
                        <TableCell className="font-mono text-sm">{formatCurrency(a.financials.currentBookValue)}</TableCell>
                        <TableCell className="font-mono text-sm">{formatCurrency(a.financials.totalCostOfOwnership)}</TableCell>
                        <TableCell className="text-xs capitalize">{a.financials.depreciationMethod.replace('_', ' ')}</TableCell>
                        <TableCell className="text-xs">{a.financials.costCenter}</TableCell>
                        <TableCell className="font-mono text-xs">{a.financials.poNumber}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ========== CONTRACTS TAB ========== */}
        <TabsContent value="contracts" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <ScrollArea className="h-[550px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Contract ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Asset</TableHead>
                      <TableHead>Vendor</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>SLA</TableHead>
                      <TableHead>End Date</TableHead>
                      <TableHead>Annual Cost</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {assetRecords.flatMap(a => a.contracts.map(c => ({ ...c, assetTag: a.assetTag, assetName: a.displayName }))).map(c => (
                      <TableRow key={`${c.assetTag}-${c.contractId}`}>
                        <TableCell className="font-mono text-xs">{c.contractId}</TableCell>
                        <TableCell className="text-sm font-medium max-w-[200px] truncate">{c.contractName}</TableCell>
                        <TableCell className="text-xs">{c.assetTag}</TableCell>
                        <TableCell className="text-sm">{c.vendor}</TableCell>
                        <TableCell><Badge variant="outline" className="capitalize text-xs">{c.type}</Badge></TableCell>
                        <TableCell><Badge variant={c.slaLevel === 'platinum' ? 'info' : c.slaLevel === 'gold' ? 'warning' : 'muted'} className="text-xs">{c.slaLevel}</Badge></TableCell>
                        <TableCell className="text-xs">{formatDate(c.endDate)}</TableCell>
                        <TableCell className="font-mono text-sm">{formatCurrency(c.annualCost)}</TableCell>
                        <TableCell>
                          <Badge variant={c.status === 'active' ? 'success' : c.status === 'expired' ? 'critical' : 'warning'} className="text-xs capitalize">{c.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ========== COMPLIANCE TAB ========== */}
        <TabsContent value="compliance" className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: 'Compliant', value: assetRecords.filter(a => a.compliance.complianceStatus === 'compliant').length, variant: 'success' as const },
              { label: 'Non-Compliant', value: assetRecords.filter(a => a.compliance.complianceStatus === 'non_compliant').length, variant: 'critical' as const },
              { label: 'Encryption Enabled', value: assetRecords.filter(a => a.compliance.encryptionEnabled).length },
              { label: 'Behind on Patches', value: assetRecords.filter(a => a.compliance.patchLevel !== 'current' && a.compliance.patchLevel !== 'n_a').length, variant: 'warning' as const },
            ].map(m => (
              <Card key={m.label} variant={m.variant}>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold">{m.value}</div>
                  <p className="text-xs text-muted-foreground">{m.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card>
            <CardContent className="p-0">
              <ScrollArea className="h-[500px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Asset</TableHead>
                      <TableHead>Data Class</TableHead>
                      <TableHead>Regulatory Scope</TableHead>
                      <TableHead>Compliance</TableHead>
                      <TableHead>Patch Level</TableHead>
                      <TableHead>Encryption</TableHead>
                      <TableHead>Backup</TableHead>
                      <TableHead>Monitoring</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {assetRecords.map(a => (
                      <TableRow key={a.id} className={cn(a.compliance.complianceStatus === 'non_compliant' && "bg-critical/5")}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {classIcons[a.class]}
                            <span className="text-sm">{a.assetTag}</span>
                          </div>
                        </TableCell>
                        <TableCell><Badge variant={a.compliance.dataClassification === 'restricted' ? 'critical' : a.compliance.dataClassification === 'confidential' ? 'warning' : 'muted'} className="text-xs capitalize">{a.compliance.dataClassification}</Badge></TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {a.compliance.regulatoryScope.map(r => <Badge key={r} variant="outline" className="text-[10px]">{r}</Badge>)}
                            {a.compliance.regulatoryScope.length === 0 && <span className="text-xs text-muted-foreground">None</span>}
                          </div>
                        </TableCell>
                        <TableCell><Badge variant={a.compliance.complianceStatus === 'compliant' ? 'success' : a.compliance.complianceStatus === 'non_compliant' ? 'critical' : 'warning'} className="text-xs capitalize">{a.compliance.complianceStatus.replace('_', ' ')}</Badge></TableCell>
                        <TableCell><Badge variant={a.compliance.patchLevel === 'current' ? 'success' : a.compliance.patchLevel === 'eol' ? 'critical' : 'warning'} className="text-xs">{a.compliance.patchLevel}</Badge></TableCell>
                        <TableCell>{a.compliance.encryptionEnabled ? <CheckCircle2 className="w-4 h-4 text-success" /> : <XCircle className="w-4 h-4 text-critical" />}</TableCell>
                        <TableCell>{a.compliance.backupEnabled ? <CheckCircle2 className="w-4 h-4 text-success" /> : <XCircle className="w-4 h-4 text-critical" />}</TableCell>
                        <TableCell>{a.compliance.monitoringEnabled ? <CheckCircle2 className="w-4 h-4 text-success" /> : <XCircle className="w-4 h-4 text-critical" />}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ========== TOPOLOGY TAB ========== */}
        <TabsContent value="topology" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Network className="w-5 h-5 text-info" />
                Network Topology — Orion Financial Services
              </CardTitle>
              <CardDescription>Logical zones from Internet edge to Cloud infrastructure</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-3">
                {networkZones.map((zone, idx) => (
                  <React.Fragment key={zone.id}>
                    <div className={cn(
                      "p-4 rounded-lg border",
                      zone.color === 'critical' && 'bg-critical/5 border-critical/30',
                      zone.color === 'warning' && 'bg-warning/5 border-warning/30',
                      zone.color === 'info' && 'bg-info/5 border-info/30',
                      zone.color === 'success' && 'bg-success/5 border-success/30',
                    )}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Badge variant={zone.color === 'critical' ? 'critical' : zone.color === 'warning' ? 'warning' : zone.color === 'success' ? 'success' : 'info'}>
                            {zone.name}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{zone.description}</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                        {zone.nodes.map(node => (
                          <div key={node.id} className="flex items-center gap-2 p-2 bg-background/60 rounded-md border border-border/50">
                            <span className={cn(
                              "w-2 h-2 rounded-full shrink-0",
                              node.status === 'operational' && 'bg-success',
                              node.status === 'warning' && 'bg-warning',
                              node.status === 'critical' && 'bg-critical',
                            )} />
                            <div className="min-w-0">
                              <p className="text-xs font-medium truncate">{node.name}</p>
                              {node.ip && <p className="text-[10px] text-muted-foreground font-mono">{node.ip}</p>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    {zone.connections && idx < networkZones.length - 1 && (
                      <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                        <div className="h-px w-12 bg-border" />
                        <ArrowRight className="w-3 h-3" />
                        <span className="font-mono">{zone.connections[0].label}</span>
                        <ArrowRight className="w-3 h-3" />
                        <div className="h-px w-12 bg-border" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ============= ASSET DETAIL PANEL =============
function AssetDetailPanel({ asset, formatCurrency, formatDate }: { asset: AssetRecord; formatCurrency: (v: number) => string; formatDate: (d?: string) => string }) {
  const [detailTab, setDetailTab] = useState<'overview' | 'lifecycle' | 'financial' | 'specs'>('overview');
  const cfg = lifecycleStageConfig[asset.lifecycleStage];

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          {classIcons[asset.class] || <Layers className="w-4 h-4" />}
          <span className="font-mono text-xs text-muted-foreground">{asset.assetTag}</span>
          <span className={cn("ml-auto px-2 py-0.5 rounded-full text-xs font-medium inline-flex items-center gap-1", cfg.color)}>
            {cfg.icon} {cfg.label}
          </span>
        </div>
        <CardTitle className="text-base mt-1">{asset.displayName}</CardTitle>
        <p className="text-xs text-muted-foreground">{asset.manufacturer} {asset.model}</p>
      </CardHeader>
      <CardContent>
        <Tabs value={detailTab} onValueChange={v => setDetailTab(v as any)}>
          <TabsList className="w-full bg-muted/50 h-8">
            <TabsTrigger value="overview" className="text-xs">Overview</TabsTrigger>
            <TabsTrigger value="lifecycle" className="text-xs">Lifecycle</TabsTrigger>
            <TabsTrigger value="financial" className="text-xs">Financial</TabsTrigger>
            <TabsTrigger value="specs" className="text-xs">Specs</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-3 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Field label="Serial #" value={asset.serialNumber} />
              <Field label="Hostname" value={asset.hostname || '—'} mono />
              <Field label="Business Unit" value={asset.ownership.businessUnit} />
              <Field label="Department" value={asset.ownership.department} />
              <Field label="Business Owner" value={asset.ownership.businessOwner} />
              <Field label="Technical Owner" value={asset.ownership.technicalOwner} />
              <Field label="Assigned User" value={asset.ownership.assignedUser || 'Unassigned'} />
              <Field label="Managed By" value={asset.ownership.managedBy} />
              <Field label="Business Service" value={asset.businessService} />
              <Field label="Criticality" value={asset.criticality} />
              <Field label="Environment" value={asset.environment} />
              <Field label="Status" value={asset.status.replace('_', ' ')} />
            </div>
            {/* Location */}
            <div className="p-2 bg-muted/50 rounded-lg">
              <span className="text-[10px] text-muted-foreground uppercase font-semibold flex items-center gap-1"><MapPin className="w-3 h-3" /> Location</span>
              <p className="text-xs mt-1">{asset.location.site} / {asset.location.building} / Floor {asset.location.floor} / {asset.location.room}</p>
              {asset.location.rack && <p className="text-xs text-muted-foreground">Rack {asset.location.rack} {asset.location.rackUnit}</p>}
              <Badge variant="outline" className="mt-1 text-[10px]">{asset.location.zone.replace('_', ' ')}</Badge>
            </div>
            {/* Network */}
            {(asset.ipAddress || asset.fqdn) && (
              <div className="p-2 bg-muted/50 rounded-lg">
                <span className="text-[10px] text-muted-foreground uppercase font-semibold flex items-center gap-1"><Wifi className="w-3 h-3" /> Network</span>
                <div className="grid grid-cols-2 gap-1 mt-1 text-xs">
                  {asset.ipAddress && <Field label="IP" value={asset.ipAddress} mono />}
                  {asset.macAddress && <Field label="MAC" value={asset.macAddress} mono />}
                  {asset.fqdn && <Field label="FQDN" value={asset.fqdn} mono />}
                  {asset.vlan && <Field label="VLAN" value={asset.vlan} />}
                </div>
              </div>
            )}
            {/* Compliance */}
            <div className="p-2 bg-muted/50 rounded-lg">
              <span className="text-[10px] text-muted-foreground uppercase font-semibold flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Compliance</span>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={asset.compliance.complianceStatus === 'compliant' ? 'success' : asset.compliance.complianceStatus === 'non_compliant' ? 'critical' : 'warning'} className="text-xs capitalize">{asset.compliance.complianceStatus.replace('_', ' ')}</Badge>
                <Badge variant={asset.compliance.patchLevel === 'current' ? 'success' : 'warning'} className="text-xs">Patch: {asset.compliance.patchLevel}</Badge>
              </div>
              <div className="flex flex-wrap gap-1 mt-1">
                {asset.compliance.regulatoryScope.map(r => <Badge key={r} variant="outline" className="text-[10px]">{r}</Badge>)}
              </div>
            </div>
            {/* Vulnerabilities */}
            {asset.openVulnerabilities > 0 && (
              <div className="p-2 bg-warning/10 border border-warning/20 rounded-lg">
                <span className="text-xs text-warning font-semibold flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> {asset.openVulnerabilities} Open Vulnerabilities ({asset.criticalVulnerabilities} Critical)</span>
              </div>
            )}
            {/* Relationships */}
            {(asset.relationships.dependsOn.length > 0 || asset.relationships.usedBy.length > 0) && (
              <div className="p-2 bg-muted/50 rounded-lg space-y-2">
                <span className="text-[10px] text-muted-foreground uppercase font-semibold">Relationships</span>
                {asset.relationships.dependsOn.length > 0 && (
                  <div><span className="text-[10px] text-muted-foreground">Depends On:</span><div className="flex flex-wrap gap-1 mt-0.5">{asset.relationships.dependsOn.map(d => <Badge key={d} variant="outline" className="font-mono text-[10px]">{d}</Badge>)}</div></div>
                )}
                {asset.relationships.usedBy.length > 0 && (
                  <div><span className="text-[10px] text-muted-foreground">Used By:</span><div className="flex flex-wrap gap-1 mt-0.5">{asset.relationships.usedBy.map(d => <Badge key={d} variant="outline" className="font-mono text-[10px]">{d}</Badge>)}</div></div>
                )}
                {asset.relationships.partOf.length > 0 && (
                  <div><span className="text-[10px] text-muted-foreground">Part Of:</span><div className="flex flex-wrap gap-1 mt-0.5">{asset.relationships.partOf.map(d => <Badge key={d} variant="outline" className="font-mono text-[10px]">{d}</Badge>)}</div></div>
                )}
              </div>
            )}
            {/* Key Dates */}
            <div className="p-2 bg-muted/50 rounded-lg">
              <span className="text-[10px] text-muted-foreground uppercase font-semibold flex items-center gap-1"><Calendar className="w-3 h-3" /> Key Dates</span>
              <div className="grid grid-cols-2 gap-1 mt-1 text-xs">
                <Field label="Purchased" value={formatDate(asset.purchaseDate)} />
                <Field label="Deployed" value={formatDate(asset.deployedDate)} />
                <Field label="Warranty" value={formatDate(asset.warrantyExpiry)} />
                <Field label="End of Life" value={formatDate(asset.endOfLife)} />
                <Field label="End of Support" value={formatDate(asset.endOfSupport)} />
                {asset.disposalDate && <Field label="Disposed" value={formatDate(asset.disposalDate)} />}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="lifecycle" className="mt-3">
            <ScrollArea className="h-[400px]">
              <div className="relative pl-6">
                <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border" />
                {asset.lifecycleHistory.map((evt, i) => {
                  const evtCfg = lifecycleStageConfig[evt.stage];
                  return (
                    <div key={evt.id} className="relative mb-4 last:mb-0">
                      <div className={cn("absolute -left-[14px] w-6 h-6 rounded-full flex items-center justify-center border-2 border-background", evtCfg.color)}>
                        {evtCfg.icon}
                      </div>
                      <div className="ml-4 p-2 bg-muted/30 rounded-lg">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-xs font-medium">{evtCfg.label}</span>
                          <span className="text-[10px] text-muted-foreground">{formatDate(evt.timestamp)}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{evt.notes}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] text-muted-foreground">by {evt.performedBy}</span>
                          {evt.linkedDocument && <Badge variant="outline" className="text-[10px] font-mono">{evt.linkedDocument}</Badge>}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="financial" className="mt-3 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Field label="Purchase Cost" value={formatCurrency(asset.financials.purchaseCost)} />
              <Field label="Current Book Value" value={formatCurrency(asset.financials.currentBookValue)} />
              <Field label="Residual Value" value={formatCurrency(asset.financials.residualValue)} />
              <Field label="Total TCO" value={formatCurrency(asset.financials.totalCostOfOwnership)} />
              <Field label="Depreciation" value={asset.financials.depreciationMethod.replace('_', ' ')} />
              <Field label="Useful Life" value={`${asset.financials.usefulLifeMonths} months`} />
              <Field label="PO #" value={asset.financials.poNumber} mono />
              {asset.financials.invoiceNumber && <Field label="Invoice #" value={asset.financials.invoiceNumber} mono />}
              <Field label="Cost Center" value={asset.financials.costCenter} />
              <Field label="GL Account" value={asset.financials.glAccount} mono />
            </div>
            {/* Contracts */}
            {asset.contracts.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs text-muted-foreground uppercase font-semibold">Contracts</span>
                {asset.contracts.map(c => (
                  <div key={c.contractId} className="p-2 bg-muted/50 rounded-lg text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{c.contractName}</span>
                      <Badge variant={c.status === 'active' ? 'success' : 'critical'} className="text-[10px]">{c.status}</Badge>
                    </div>
                    <p className="text-muted-foreground mt-0.5">{c.vendor} • {c.type} • {formatCurrency(c.annualCost)}/yr</p>
                    <p className="text-muted-foreground">{formatDate(c.startDate)} → {formatDate(c.endDate)}</p>
                  </div>
                ))}
              </div>
            )}
            {/* Maintenance History */}
            {asset.maintenanceHistory.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs text-muted-foreground uppercase font-semibold">Maintenance History</span>
                {asset.maintenanceHistory.map(m => (
                  <div key={m.id} className="p-2 bg-muted/50 rounded-lg text-xs">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px] capitalize">{m.type}</Badge>
                      <Badge variant={m.outcome === 'completed' ? 'success' : m.outcome === 'failed' ? 'critical' : 'warning'} className="text-[10px]">{m.outcome}</Badge>
                    </div>
                    <p className="mt-0.5">{m.description}</p>
                    <p className="text-muted-foreground">{formatDate(m.performedAt)} by {m.performedBy} • Cost: {formatCurrency(m.cost)}</p>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="specs" className="mt-3">
            {asset.specs ? (
              <div className="space-y-2">
                {Object.entries(asset.specs).map(([key, value]) => (
                  <div key={key} className="flex items-start gap-3 p-2 bg-muted/30 rounded">
                    <span className="text-xs text-muted-foreground font-medium w-24 shrink-0">{key}</span>
                    <span className="text-xs font-mono">{value}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-8">No specifications available</p>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

function Field({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <span className="text-muted-foreground text-[10px]">{label}</span>
      <p className={cn("font-medium capitalize", mono && "font-mono text-[11px]")}>{value}</p>
    </div>
  );
}
