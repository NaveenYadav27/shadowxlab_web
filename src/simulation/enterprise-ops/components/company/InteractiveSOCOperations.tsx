import React, { useState, useCallback } from 'react';
import { interactiveAlerts, threatHuntQueries, SOCAlert, AlertStatus } from '@eops/data/socAlertData';
import { socMetrics, socTools, threatFeeds } from '@eops/data/companyData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import {
  Shield, Activity, Zap, Radio, AlertTriangle, CheckCircle, XCircle,
  Search, Clock, Radar, ChevronRight, ChevronDown, Eye, Target,
  Terminal, Play, Copy, FileText, ArrowRight, X, Crosshair,
  ExternalLink, RefreshCw, Globe, Server, Lock, Wifi, Database,
  MonitorSmartphone, Fingerprint, BarChart3, TrendingUp, Hash
} from 'lucide-react';

const severityColors: Record<string, string> = {
  critical: 'text-destructive border-destructive/30 bg-destructive/5',
  high: 'text-warning border-warning/30 bg-warning/5',
  medium: 'text-info border-info/30 bg-info/5',
  low: 'text-muted-foreground border-border bg-muted/20',
};

const statusColors: Record<AlertStatus, string> = {
  new: 'bg-destructive/20 text-destructive',
  acknowledged: 'bg-warning/20 text-warning',
  investigating: 'bg-info/20 text-info',
  escalated: 'bg-amber-500/20 text-amber-400',
  resolved: 'bg-success/20 text-success',
  false_positive: 'bg-muted text-muted-foreground',
};

const eventIcons: Record<string, React.ReactNode> = {
  alert: <AlertTriangle className="w-4 h-4 text-warning" />,
  block: <XCircle className="w-4 h-4 text-destructive" />,
  investigation: <Search className="w-4 h-4 text-info" />,
  resolved: <CheckCircle className="w-4 h-4 text-success" />,
};

export function InteractiveSOCOperations() {
  const [alerts, setAlerts] = useState<SOCAlert[]>(interactiveAlerts);
  const [selectedAlert, setSelectedAlert] = useState<SOCAlert | null>(null);
  const [activeTab, setActiveTab] = useState<'alerts' | 'hunting' | 'tools'>('alerts');
  const [analystNote, setAnalystNote] = useState('');
  const [selectedQuery, setSelectedQuery] = useState<string | null>(null);
  const [pulse, setPulse] = useState(true);
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [selectedFeed, setSelectedFeed] = useState<string | null>(null);
  const [iocSearch, setIocSearch] = useState('');
  const [iocResults, setIocResults] = useState<any[] | null>(null);
  const [toolHealthRefreshing, setToolHealthRefreshing] = useState<string | null>(null);

  React.useEffect(() => {
    const interval = setInterval(() => setPulse(p => !p), 2000);
    return () => clearInterval(interval);
  }, []);

  const updateAlertStatus = useCallback((alertId: string, newStatus: AlertStatus) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, status: newStatus } : a));
    if (selectedAlert?.id === alertId) {
      setSelectedAlert(prev => prev ? { ...prev, status: newStatus } : null);
    }
  }, [selectedAlert]);

  const addNote = useCallback((alertId: string, note: string) => {
    if (!note.trim()) return;
    const timestamp = new Date().toLocaleTimeString();
    const fullNote = `[${timestamp}] ${note}`;
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, analystNotes: [...a.analystNotes, fullNote] } : a));
    if (selectedAlert?.id === alertId) {
      setSelectedAlert(prev => prev ? { ...prev, analystNotes: [...prev.analystNotes, fullNote] } : null);
    }
    setAnalystNote('');
  }, [selectedAlert]);

  const triageStats = {
    total: alerts.length,
    new: alerts.filter(a => a.status === 'new').length,
    investigating: alerts.filter(a => a.status === 'investigating').length,
    escalated: alerts.filter(a => a.status === 'escalated').length,
    resolved: alerts.filter(a => a.status === 'resolved' || a.status === 'false_positive').length,
  };

  return (
    <div className="space-y-4 animate-fade-in h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Radar className="w-6 h-6 text-destructive" />
            <span className={cn("absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success border-2 border-background", pulse && "animate-ping")} />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Interactive SOC Operations</h2>
            <p className="text-xs text-muted-foreground">24/7 Monitoring · Orion Financial Services · Live Triage Mode</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[10px] font-mono"><Activity className="w-3 h-3 mr-1" />Shift: Alpha</Badge>
          <Badge variant="outline" className="text-[10px] font-mono"><Clock className="w-3 h-3 mr-1" />{new Date().toLocaleTimeString()}</Badge>
        </div>
      </div>

      {/* Triage Stats Bar */}
      <div className="grid grid-cols-5 gap-2 flex-shrink-0">
        <Card className="p-2.5 text-center"><div className="text-[10px] text-muted-foreground">Total</div><div className="text-lg font-bold">{triageStats.total}</div></Card>
        <Card className="p-2.5 text-center border-destructive/30 bg-destructive/5"><div className="text-[10px] text-destructive">New</div><div className="text-lg font-bold text-destructive">{triageStats.new}</div></Card>
        <Card className="p-2.5 text-center border-info/30 bg-info/5"><div className="text-[10px] text-info">Investigating</div><div className="text-lg font-bold text-info">{triageStats.investigating}</div></Card>
        <Card className="p-2.5 text-center border-amber-500/30 bg-amber-500/5"><div className="text-[10px] text-amber-400">Escalated</div><div className="text-lg font-bold text-amber-400">{triageStats.escalated}</div></Card>
        <Card className="p-2.5 text-center border-success/30 bg-success/5"><div className="text-[10px] text-success">Resolved</div><div className="text-lg font-bold text-success">{triageStats.resolved}</div></Card>
      </div>

      {/* SOC Metrics Row */}
      <div className="grid grid-cols-4 lg:grid-cols-8 gap-2 flex-shrink-0">
        {socMetrics.map(m => (
          <Card key={m.label} className={cn("p-2.5", m.severity === 'critical' && 'border-destructive/30 bg-destructive/5', m.severity === 'warning' && 'border-warning/30 bg-warning/5')}>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{m.label}</div>
            <div className="text-lg font-bold mt-0.5">{m.value}</div>
            {m.trend && <div className={cn("text-[10px] font-medium", m.trend === 'down' ? 'text-success' : 'text-warning')}>{m.trend === 'down' ? '↓' : '↑'}</div>}
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={v => setActiveTab(v as any)} className="flex-1 flex flex-col min-h-0">
        <TabsList className="flex-shrink-0">
          <TabsTrigger value="alerts" className="gap-1.5"><Radio className="w-3.5 h-3.5" />Live Alert Feed</TabsTrigger>
          <TabsTrigger value="hunting" className="gap-1.5"><Crosshair className="w-3.5 h-3.5" />Threat Hunting</TabsTrigger>
          <TabsTrigger value="tools" className="gap-1.5"><Shield className="w-3.5 h-3.5" />Tools & Intel</TabsTrigger>
        </TabsList>

        {/* ALERTS TAB */}
        <TabsContent value="alerts" className="flex-1 min-h-0 mt-3">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
            {/* Alert List */}
            <Card className="flex flex-col">
              <CardHeader className="py-3 flex-shrink-0">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Radio className="w-4 h-4 text-destructive" />Live Event Feed
                  <span className={cn("w-2 h-2 rounded-full bg-destructive", pulse && "animate-pulse")} />
                </CardTitle>
                <CardDescription className="text-xs">Click any alert to open investigation panel</CardDescription>
              </CardHeader>
              <CardContent className="p-0 flex-1 min-h-0">
                <ScrollArea className="h-[420px]">
                  <div className="divide-y divide-border">
                    {alerts.map(alert => (
                      <button
                        key={alert.id}
                        onClick={() => setSelectedAlert(alert)}
                        className={cn(
                          "w-full text-left px-4 py-3 hover:bg-muted/30 transition-colors",
                          alert.severity === 'critical' && 'border-l-2 border-l-destructive bg-destructive/5',
                          alert.severity === 'high' && 'border-l-2 border-l-warning',
                          selectedAlert?.id === alert.id && 'bg-primary/5 ring-1 ring-primary/20',
                        )}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 shrink-0">{eventIcons[alert.type]}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge className={cn("text-[9px] px-1.5 py-0 h-4", statusColors[alert.status])}>{alert.status.replace('_', ' ')}</Badge>
                              <span className="text-[10px] font-mono text-muted-foreground">{alert.id}</span>
                            </div>
                            <p className="text-xs leading-relaxed line-clamp-2">{alert.message}</p>
                            <div className="flex items-center gap-2 mt-1.5">
                              <span className="text-[10px] text-muted-foreground font-mono">{alert.time}</span>
                              <Badge variant="outline" className="text-[9px] px-1 py-0 h-4">{alert.severity}</Badge>
                              <span className="text-[10px] text-muted-foreground">{alert.source.split('(')[0].trim()}</span>
                            </div>
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground mt-1 shrink-0" />
                        </div>
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Investigation Panel */}
            <Card className="flex flex-col">
              {selectedAlert ? (
                <>
                  <CardHeader className="py-3 flex-shrink-0 border-b border-border/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-sm flex items-center gap-2">
                          <Eye className="w-4 h-4 text-primary" />
                          Investigation: {selectedAlert.id}
                        </CardTitle>
                        <CardDescription className="text-xs mt-1">{selectedAlert.affectedAsset} · {selectedAlert.source}</CardDescription>
                      </div>
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setSelectedAlert(null)}><X className="w-4 h-4" /></Button>
                    </div>
                    {/* Triage Actions */}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <Button size="sm" variant="outline" className="h-7 text-[11px]" onClick={() => updateAlertStatus(selectedAlert.id, 'acknowledged')}>Acknowledge</Button>
                      <Button size="sm" variant="outline" className="h-7 text-[11px] text-info border-info/30" onClick={() => updateAlertStatus(selectedAlert.id, 'investigating')}>
                        <Search className="w-3 h-3 mr-1" />Investigate
                      </Button>
                      <Button size="sm" variant="outline" className="h-7 text-[11px] text-amber-400 border-amber-500/30" onClick={() => updateAlertStatus(selectedAlert.id, 'escalated')}>
                        <ArrowRight className="w-3 h-3 mr-1" />Escalate
                      </Button>
                      <Button size="sm" variant="outline" className="h-7 text-[11px] text-success border-success/30" onClick={() => updateAlertStatus(selectedAlert.id, 'resolved')}>
                        <CheckCircle className="w-3 h-3 mr-1" />Resolve
                      </Button>
                      <Button size="sm" variant="outline" className="h-7 text-[11px] text-muted-foreground" onClick={() => updateAlertStatus(selectedAlert.id, 'false_positive')}>Mark FP</Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0 flex-1 min-h-0">
                    <ScrollArea className="h-[360px]">
                      <div className="p-4 space-y-4">
                        {/* 5W1H Panel */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5"><Target className="w-3.5 h-3.5" />5W1H Investigation</h4>
                          {[
                            { label: 'WHAT', value: selectedAlert.what, color: 'text-destructive' },
                            { label: 'WHY', value: selectedAlert.why, color: 'text-warning' },
                            { label: 'WHO', value: selectedAlert.who, color: 'text-info' },
                            { label: 'WHEN', value: selectedAlert.when, color: 'text-success' },
                            { label: 'WHERE', value: selectedAlert.where, color: 'text-amber-400' },
                            { label: 'HOW', value: selectedAlert.how, color: 'text-primary' },
                          ].map(item => (
                            <div key={item.label} className="bg-muted/20 rounded-lg p-3 border border-border/30">
                              <span className={cn("text-[10px] font-bold uppercase tracking-wider", item.color)}>{item.label}</span>
                              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.value}</p>
                            </div>
                          ))}
                        </div>

                        {/* IOCs */}
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-warning" />Indicators of Compromise</h4>
                          <div className="space-y-1.5">
                            {selectedAlert.iocs.map((ioc, i) => (
                              <div key={i} className="flex items-center justify-between bg-muted/20 rounded-lg px-3 py-2 border border-border/30">
                                <div>
                                  <span className="text-[10px] text-muted-foreground">{ioc.type}</span>
                                  <p className="text-xs font-mono">{ioc.value}</p>
                                </div>
                                <Badge className={cn("text-[9px]",
                                  ioc.reputation === 'malicious' && 'bg-destructive/20 text-destructive',
                                  ioc.reputation === 'suspicious' && 'bg-warning/20 text-warning',
                                  ioc.reputation === 'clean' && 'bg-success/20 text-success',
                                  ioc.reputation === 'unknown' && 'bg-muted text-muted-foreground',
                                )}>{ioc.reputation}</Badge>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* MITRE ATT&CK */}
                        <div className="bg-primary/5 rounded-lg p-3 border border-primary/20">
                          <h4 className="text-[10px] font-bold text-primary uppercase tracking-wider">MITRE ATT&CK</h4>
                          <div className="mt-1.5 space-y-1">
                            <p className="text-xs"><span className="text-muted-foreground">Tactic:</span> {selectedAlert.mitreTactic}</p>
                            <p className="text-xs"><span className="text-muted-foreground">Technique:</span> {selectedAlert.mitreTechnique}</p>
                            <p className="text-xs font-mono"><span className="text-muted-foreground">ID:</span> {selectedAlert.mitreId}</p>
                          </div>
                        </div>

                        {/* Recommended Actions */}
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider mb-2">Recommended Actions</h4>
                          <div className="space-y-1.5">
                            {selectedAlert.recommendedActions.map((action, i) => (
                              <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                                <span className="text-primary font-bold mt-0.5">{i + 1}.</span>
                                <span>{action}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Analyst Notes */}
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5"><FileText className="w-3.5 h-3.5" />Analyst Notes</h4>
                          {selectedAlert.analystNotes.length > 0 && (
                            <div className="space-y-1 mb-2">
                              {selectedAlert.analystNotes.map((note, i) => (
                                <p key={i} className="text-xs text-muted-foreground bg-muted/20 rounded px-2 py-1 font-mono">{note}</p>
                              ))}
                            </div>
                          )}
                          <div className="flex gap-2">
                            <input
                              value={analystNote}
                              onChange={e => setAnalystNote(e.target.value)}
                              onKeyDown={e => e.key === 'Enter' && addNote(selectedAlert.id, analystNote)}
                              placeholder="Add investigation note..."
                              className="flex-1 bg-muted/30 border border-border/50 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                            <Button size="sm" className="h-7" onClick={() => addNote(selectedAlert.id, analystNote)}>Add</Button>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </CardContent>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Eye className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm font-medium">Select an alert to investigate</p>
                    <p className="text-xs mt-1">Click any alert from the feed to open the 5W1H investigation panel</p>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </TabsContent>

        {/* THREAT HUNTING TAB */}
        <TabsContent value="hunting" className="flex-1 min-h-0 mt-3">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
            {/* Query Library */}
            <Card className="flex flex-col">
              <CardHeader className="py-3 flex-shrink-0">
                <CardTitle className="text-sm flex items-center gap-2"><Crosshair className="w-4 h-4 text-primary" />Hunt Query Library</CardTitle>
                <CardDescription className="text-xs">{threatHuntQueries.length} detection queries</CardDescription>
              </CardHeader>
              <CardContent className="p-0 flex-1 min-h-0">
                <ScrollArea className="h-[420px]">
                  <div className="divide-y divide-border">
                    {threatHuntQueries.map(q => (
                      <button
                        key={q.id}
                        onClick={() => setSelectedQuery(q.id)}
                        className={cn(
                          "w-full text-left px-4 py-3 hover:bg-muted/30 transition-colors",
                          selectedQuery === q.id && 'bg-primary/5 ring-1 ring-primary/20'
                        )}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-[9px] px-1 py-0 h-4">{q.language}</Badge>
                          <Badge variant="outline" className="text-[9px] px-1 py-0 h-4">{q.category.replace('_', ' ')}</Badge>
                        </div>
                        <p className="text-xs font-medium">{q.name}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{q.description}</p>
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Query Detail */}
            <Card className="lg:col-span-2 flex flex-col">
              {selectedQuery ? (() => {
                const q = threatHuntQueries.find(x => x.id === selectedQuery)!;
                return (
                  <>
                    <CardHeader className="py-3 flex-shrink-0 border-b border-border/50">
                      <CardTitle className="text-sm">{q.name}</CardTitle>
                      <CardDescription className="text-xs">{q.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 p-4 space-y-4">
                      {/* Query */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-primary" />{q.language} Query</h4>
                          <Button size="sm" variant="ghost" className="h-6 text-[10px] gap-1" onClick={() => navigator.clipboard.writeText(q.query)}>
                            <Copy className="w-3 h-3" />Copy
                          </Button>
                        </div>
                        <pre className="bg-background/80 border border-border/50 rounded-lg p-4 text-xs font-mono text-primary overflow-x-auto whitespace-pre-wrap">{q.query}</pre>
                      </div>

                      {/* MITRE Mapping */}
                      <div className="bg-primary/5 rounded-lg p-3 border border-primary/20">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-wider">MITRE ATT&CK</span>
                        <p className="text-xs mt-1">{q.mitreTechnique}</p>
                      </div>

                      {/* Expected Results */}
                      <div className="bg-muted/20 rounded-lg p-3 border border-border/30">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Expected Results</span>
                        <p className="text-xs mt-1 text-muted-foreground">{q.expectedResults}</p>
                      </div>

                      {/* Simulated Run */}
                      <Button className="w-full gap-2" variant="outline">
                        <Play className="w-4 h-4" />Run Query (Simulated)
                      </Button>
                    </CardContent>
                  </>
                );
              })() : (
                <div className="flex-1 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Crosshair className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm font-medium">Select a hunt query</p>
                    <p className="text-xs mt-1">Browse the query library to explore detection techniques</p>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </TabsContent>

        {/* TOOLS & INTEL TAB */}
        <TabsContent value="tools" className="flex-1 min-h-0 mt-3">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
            {/* Left: Tool Stack + Threat Feeds */}
            <div className="space-y-4 flex flex-col">
              {/* SOC Tool Stack */}
              <Card className="flex flex-col flex-1">
                <CardHeader className="py-3 flex-shrink-0">
                  <CardTitle className="text-sm flex items-center gap-2"><Shield className="w-4 h-4 text-primary" />SOC Tool Stack</CardTitle>
                  <CardDescription className="text-xs">Click any tool to inspect</CardDescription>
                </CardHeader>
                <CardContent className="p-0 flex-1 min-h-0">
                  <ScrollArea className="h-[200px]">
                    <div className="divide-y divide-border">
                      {socTools.map(tool => (
                        <button
                          key={tool.name}
                          onClick={() => { setSelectedTool(tool.name); setSelectedFeed(null); }}
                          className={cn(
                            "w-full text-left px-4 py-2.5 hover:bg-muted/30 transition-colors flex items-center gap-3",
                            selectedTool === tool.name && 'bg-primary/5 ring-1 ring-primary/20'
                          )}
                        >
                          <span className="w-2 h-2 rounded-full bg-success shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium truncate">{tool.name}</p>
                            <p className="text-[10px] text-muted-foreground">{tool.role}</p>
                          </div>
                          <ChevronRight className="w-3 h-3 text-muted-foreground shrink-0" />
                        </button>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Threat Intel Feeds */}
              <Card className="flex flex-col flex-1">
                <CardHeader className="py-3 flex-shrink-0">
                  <CardTitle className="text-sm flex items-center gap-2"><Zap className="w-4 h-4 text-warning" />Threat Intel Feeds</CardTitle>
                  <CardDescription className="text-xs">Click feed to explore IOCs</CardDescription>
                </CardHeader>
                <CardContent className="p-0 flex-1 min-h-0">
                  <ScrollArea className="h-[200px]">
                    <div className="divide-y divide-border">
                      {threatFeeds.map(feed => (
                        <button
                          key={feed.name}
                          onClick={() => { setSelectedFeed(feed.name); setSelectedTool(null); }}
                          className={cn(
                            "w-full text-left px-4 py-2.5 hover:bg-muted/30 transition-colors flex items-center gap-3",
                            selectedFeed === feed.name && 'bg-warning/5 ring-1 ring-warning/20'
                          )}
                        >
                          <span className="w-2 h-2 rounded-full bg-success shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium">{feed.name}</p>
                            <p className="text-[10px] text-muted-foreground">{feed.indicators.toLocaleString()} IOCs · {feed.lastSync}</p>
                          </div>
                          <ChevronRight className="w-3 h-3 text-muted-foreground shrink-0" />
                        </button>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            {/* Right: Detail Panel */}
            <Card className="lg:col-span-2 flex flex-col">
              {selectedTool ? (() => {
                const tool = socTools.find(t => t.name === selectedTool)!;
                const toolDetails = getToolDeepDive(tool.name);
                return (
                  <>
                    <CardHeader className="py-3 flex-shrink-0 border-b border-border/50">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-sm flex items-center gap-2">
                            {toolDetails.icon}
                            {tool.name}
                            <Badge variant="outline" className="text-[9px] h-4 px-1.5">{tool.role}</Badge>
                          </CardTitle>
                          <CardDescription className="text-xs mt-0.5">{tool.details}</CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm" variant="ghost" className="h-7 text-[10px] gap-1"
                            onClick={() => {
                              setToolHealthRefreshing(tool.name);
                              setTimeout(() => setToolHealthRefreshing(null), 1500);
                            }}
                          >
                            <RefreshCw className={cn("w-3 h-3", toolHealthRefreshing === tool.name && "animate-spin")} />
                            Health Check
                          </Button>
                          <Button size="sm" variant="ghost" className="h-7 text-[10px]" onClick={() => setSelectedTool(null)}>
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 p-4 space-y-4 overflow-y-auto">
                      {/* Status & Health */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-success/10 border border-success/20 rounded-lg p-3 text-center">
                          <CheckCircle className="w-5 h-5 text-success mx-auto mb-1" />
                          <p className="text-[10px] font-bold text-success uppercase">Operational</p>
                          <p className="text-[9px] text-muted-foreground mt-0.5">99.97% uptime</p>
                        </div>
                        <div className="bg-muted/20 border border-border/30 rounded-lg p-3 text-center">
                          <BarChart3 className="w-5 h-5 text-primary mx-auto mb-1" />
                          <p className="text-xs font-bold">{toolDetails.eventsPerDay}</p>
                          <p className="text-[9px] text-muted-foreground">Events/Day</p>
                        </div>
                        <div className="bg-muted/20 border border-border/30 rounded-lg p-3 text-center">
                          <TrendingUp className="w-5 h-5 text-info mx-auto mb-1" />
                          <p className="text-xs font-bold">{toolDetails.avgLatency}</p>
                          <p className="text-[9px] text-muted-foreground">Avg Latency</p>
                        </div>
                      </div>

                      {/* SOC Workflow Role */}
                      <div className="bg-primary/5 rounded-lg p-3 border border-primary/20">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-wider">SOC Workflow Role</span>
                        <p className="text-xs mt-1.5 leading-relaxed">{toolDetails.workflowRole}</p>
                      </div>

                      {/* Key Capabilities */}
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Key Capabilities</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {toolDetails.capabilities.map((cap, i) => (
                            <div key={i} className="flex items-start gap-2 p-2 bg-muted/20 rounded-md border border-border/20">
                              <CheckCircle className="w-3 h-3 text-success mt-0.5 shrink-0" />
                              <span className="text-[11px]">{cap}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Integration Map */}
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Integrations</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {toolDetails.integrations.map((int, i) => (
                            <Badge key={i} variant="outline" className="text-[10px] py-0.5 px-2">{int}</Badge>
                          ))}
                        </div>
                      </div>

                      {/* MITRE Coverage */}
                      <div className="bg-muted/20 rounded-lg p-3 border border-border/30">
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">MITRE ATT&CK Coverage</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {toolDetails.mitreCoverage.map((m, i) => (
                            <Badge key={i} className="text-[9px] py-0.5 px-2 bg-primary/10 text-primary border-primary/20">{m}</Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </>
                );
              })() : selectedFeed ? (() => {
                const feed = threatFeeds.find(f => f.name === selectedFeed)!;
                const feedDetail = getFeedDeepDive(feed.name);
                return (
                  <>
                    <CardHeader className="py-3 flex-shrink-0 border-b border-border/50">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-sm flex items-center gap-2">
                            <Globe className="w-4 h-4 text-warning" />
                            {feed.name}
                            <Badge className="text-[9px] h-4 px-1.5 bg-success/20 text-success">Active</Badge>
                          </CardTitle>
                          <CardDescription className="text-xs mt-0.5">{feed.indicators.toLocaleString()} indicators · Last sync: {feed.lastSync}</CardDescription>
                        </div>
                        <Button size="sm" variant="ghost" className="h-7 text-[10px]" onClick={() => setSelectedFeed(null)}>
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 p-4 space-y-4 overflow-y-auto">
                      {/* IOC Search */}
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">IOC Lookup</h4>
                        <div className="flex gap-2">
                          <Input
                            placeholder="Search IP, domain, hash..."
                            value={iocSearch}
                            onChange={(e) => setIocSearch(e.target.value)}
                            className="h-8 text-xs"
                          />
                          <Button size="sm" className="h-8 gap-1 text-xs" onClick={() => {
                            if (!iocSearch.trim()) return;
                            setIocResults(generateIOCResults(iocSearch, feed.name));
                          }}>
                            <Search className="w-3 h-3" />Search
                          </Button>
                        </div>
                      </div>

                      {/* IOC Results */}
                      {iocResults && (
                        <div className="space-y-2">
                          <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            Results for "{iocSearch}" — {iocResults.length} matches
                          </h4>
                          {iocResults.map((r, i) => (
                            <div key={i} className={cn(
                              "p-3 rounded-lg border",
                              r.reputation === 'malicious' && 'border-destructive/30 bg-destructive/5',
                              r.reputation === 'suspicious' && 'border-warning/30 bg-warning/5',
                              r.reputation === 'clean' && 'border-success/30 bg-success/5'
                            )}>
                              <div className="flex items-center justify-between mb-1.5">
                                <div className="flex items-center gap-2">
                                  <Badge className={cn("text-[9px] h-4 px-1.5",
                                    r.reputation === 'malicious' && 'bg-destructive/20 text-destructive',
                                    r.reputation === 'suspicious' && 'bg-warning/20 text-warning',
                                    r.reputation === 'clean' && 'bg-success/20 text-success'
                                  )}>{r.reputation}</Badge>
                                  <span className="text-xs font-mono font-medium">{r.indicator}</span>
                                </div>
                                <Badge variant="outline" className="text-[9px] h-4 px-1">{r.type}</Badge>
                              </div>
                              <p className="text-[11px] text-muted-foreground">{r.context}</p>
                              <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground">
                                <span>First seen: {r.firstSeen}</span>
                                <span>·</span>
                                <span>Confidence: {r.confidence}%</span>
                                {r.mitreId && <><span>·</span><Badge variant="outline" className="text-[9px] px-1 h-3.5">{r.mitreId}</Badge></>}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Feed Description */}
                      <div className="bg-warning/5 rounded-lg p-3 border border-warning/20">
                        <span className="text-[10px] font-bold text-warning uppercase tracking-wider">Feed Purpose</span>
                        <p className="text-xs mt-1.5 leading-relaxed">{feedDetail.description}</p>
                      </div>

                      {/* Indicator Breakdown */}
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Indicator Breakdown</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {feedDetail.breakdown.map((b, i) => (
                            <div key={i} className="flex items-center justify-between p-2 bg-muted/20 rounded-md border border-border/20">
                              <div className="flex items-center gap-2">
                                <Hash className="w-3 h-3 text-muted-foreground" />
                                <span className="text-[11px]">{b.type}</span>
                              </div>
                              <span className="text-[11px] font-mono font-bold">{b.count.toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Recent IOCs from feed */}
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Recent High-Confidence IOCs</h4>
                        <div className="space-y-1.5">
                          {feedDetail.recentIOCs.map((ioc, i) => (
                            <div key={i} className="flex items-center justify-between px-3 py-2 bg-muted/20 rounded-md border border-border/20">
                              <div className="flex items-center gap-2">
                                <Badge className={cn("text-[8px] h-3.5 px-1",
                                  ioc.reputation === 'malicious' ? 'bg-destructive/20 text-destructive' : 'bg-warning/20 text-warning'
                                )}>{ioc.reputation}</Badge>
                                <span className="text-[11px] font-mono">{ioc.value}</span>
                              </div>
                              <span className="text-[10px] text-muted-foreground">{ioc.type}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </>
                );
              })() : (
                <div className="flex-1 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Shield className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm font-medium">Select a tool or feed</p>
                    <p className="text-xs mt-1">Click any SOC tool or threat intel feed to explore details</p>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
