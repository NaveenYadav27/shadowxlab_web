// SHADOWXLAB - Enterprise SOC Dashboard
// QRadar-inspired SIEM interface for the unified SOC — Fully Interactive

import React, { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { useSOCEnvironment } from './SOCEnvironment';
import { SOCToolType, SOC_TOOLS, MODULE_SOC_MAPPINGS, LogSourceType } from './types';
import { 
  Shield, AlertTriangle, Activity, Clock, TrendingUp, 
  TrendingDown, Users, Database, Bell, Lock, Zap, 
  FileText, Scale, Timer, ChevronRight, Eye, Network,
  Server, HardDrive, Gauge, RefreshCw, Settings, Search,
  Filter, LayoutGrid, List, Terminal, ExternalLink,
  ChevronDown, ChevronUp, X, Star, ThumbsUp, ThumbsDown,
  AlertCircle, CheckCircle2, ArrowUpRight, Crosshair, Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SOCToolWorkspace } from './SOCToolWorkspace';

// ============================================================================
// INTERACTIVE METRIC CARD WITH DRILL-DOWN
// ============================================================================
interface MetricCardProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  subValue?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'success' | 'warning' | 'destructive' | 'info' | 'primary';
  pulse?: boolean;
  onClick?: () => void;
  isActive?: boolean;
}

const MetricCard: React.FC<MetricCardProps> = ({
  icon: Icon, label, value, subValue, trend, color = 'primary', pulse = false, onClick, isActive = false
}) => {
  const colorClasses: Record<string, string> = {
    success: 'text-success', warning: 'text-warning', destructive: 'text-destructive', info: 'text-info', primary: 'text-primary'
  };
  const bgClasses: Record<string, string> = {
    success: 'bg-success/10 border-success/30', warning: 'bg-warning/10 border-warning/30',
    destructive: 'bg-destructive/10 border-destructive/30', info: 'bg-info/10 border-info/30',
    primary: 'bg-primary/10 border-primary/30'
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "p-4 rounded-xl border transition-all text-left w-full",
        bgClasses[color],
        onClick && "cursor-pointer hover:scale-[1.02] hover:shadow-lg",
        isActive && "ring-2 ring-primary shadow-lg"
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <Icon className={cn("w-5 h-5", colorClasses[color])} />
        <div className="flex items-center gap-1">
          {trend && (
            <span className={cn("text-xs", trend === 'up' ? "text-success" : trend === 'down' ? "text-destructive" : "text-muted-foreground")}>
              {trend === 'up' && <TrendingUp className="w-3 h-3" />}
              {trend === 'down' && <TrendingDown className="w-3 h-3" />}
            </span>
          )}
          {onClick && <ArrowUpRight className="w-3 h-3 text-muted-foreground/50" />}
        </div>
      </div>
      <div className={cn("text-2xl font-bold font-mono", colorClasses[color], pulse && "animate-pulse")}>{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
      {subValue && <div className="text-xs text-muted-foreground/70 mt-1">{subValue}</div>}
    </button>
  );
};

// ============================================================================
// METRIC DRILL-DOWN PANEL
// ============================================================================
interface DrillDownData {
  title: string;
  description: string;
  items: { label: string; value: string; severity?: 'success' | 'warning' | 'destructive' }[];
  recommendations: string[];
}

const MetricDrillDown: React.FC<{ data: DrillDownData; onClose: () => void }> = ({ data, onClose }) => (
  <div className="p-4 rounded-xl bg-card/80 border border-primary/30 backdrop-blur-sm space-y-3 animate-in slide-in-from-top-2">
    <div className="flex items-center justify-between">
      <h4 className="font-display font-bold text-sm flex items-center gap-2">
        <Crosshair className="w-4 h-4 text-primary" />
        {data.title}
      </h4>
      <Button variant="ghost" size="sm" onClick={onClose} className="h-6 w-6 p-0">
        <X className="w-3 h-3" />
      </Button>
    </div>
    <p className="text-xs text-muted-foreground">{data.description}</p>
    <div className="grid grid-cols-2 gap-2">
      {data.items.map((item, i) => (
        <div key={i} className="p-2 rounded-lg bg-secondary/30 border border-border/30">
          <div className="text-[10px] text-muted-foreground">{item.label}</div>
          <div className={cn("text-sm font-mono font-bold", 
            item.severity === 'success' && "text-success",
            item.severity === 'warning' && "text-warning",
            item.severity === 'destructive' && "text-destructive",
            !item.severity && "text-foreground"
          )}>{item.value}</div>
        </div>
      ))}
    </div>
    <div className="space-y-1">
      <div className="text-[10px] font-medium text-primary">Recommendations:</div>
      {data.recommendations.map((r, i) => (
        <div key={i} className="text-[10px] text-muted-foreground flex items-start gap-1">
          <CheckCircle2 className="w-3 h-3 text-primary shrink-0 mt-0.5" />
          {r}
        </div>
      ))}
    </div>
  </div>
);

// ============================================================================
// INTERACTIVE LOG SOURCE STATUS
// ============================================================================
const LogSourceStatus: React.FC = () => {
  const { state } = useSOCEnvironment();
  const [expandedSource, setExpandedSource] = useState<string | null>(null);

  const statusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success';
      case 'degraded': return 'bg-warning';
      case 'offline': return 'bg-destructive';
      default: return 'bg-muted-foreground';
    }
  };

  const getSourceIcon = (type: LogSourceType) => {
    switch (type) {
      case 'windows_event': case 'linux_syslog': return Server;
      case 'firewall': case 'proxy': case 'vpn': return Shield;
      case 'dns': return Network;
      case 'edr_telemetry': return Eye;
      case 'cloud_trail': return Database;
      default: return HardDrive;
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">Log Sources</span>
        <span className="text-muted-foreground">
          {state.logSources.filter(ls => ls.status === 'active').length}/{state.logSources.length} active
        </span>
      </div>
      <div className="space-y-1 max-h-[200px] overflow-y-auto">
        {state.logSources.map(source => {
          const Icon = getSourceIcon(source.type);
          const isExpanded = expandedSource === source.id;
          return (
            <div key={source.id}>
              <button
                onClick={() => setExpandedSource(isExpanded ? null : source.id)}
                className={cn(
                  "w-full flex items-center justify-between p-2 rounded-lg bg-secondary/30 text-sm transition-all",
                  "hover:bg-secondary/50 cursor-pointer",
                  isExpanded && "bg-primary/10 border border-primary/30"
                )}
              >
                <div className="flex items-center gap-2">
                  <div className={cn("w-2 h-2 rounded-full", statusColor(source.status))} />
                  <Icon className="w-4 h-4 text-muted-foreground" />
                  <span className="truncate">{source.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-mono">{source.eventsPerSecond} eps</span>
                  {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </div>
              </button>
              {isExpanded && (
                <div className="ml-4 mt-1 p-2 rounded-lg bg-secondary/20 border border-border/30 space-y-1 animate-in slide-in-from-top-1">
                  <div className="grid grid-cols-2 gap-1 text-[10px]">
                    <div><span className="text-muted-foreground">Type:</span> <span className="font-mono">{source.type}</span></div>
                    <div><span className="text-muted-foreground">Status:</span> <span className={cn("font-mono capitalize", source.status === 'active' ? 'text-success' : source.status === 'degraded' ? 'text-warning' : 'text-destructive')}>{source.status}</span></div>
                    <div><span className="text-muted-foreground">EPS:</span> <span className="font-mono text-primary">{source.eventsPerSecond}</span></div>
                    <div><span className="text-muted-foreground">Health:</span> <span className="font-mono">{source.status === 'active' ? '100%' : source.status === 'degraded' ? '60%' : '0%'}</span></div>
                  </div>
                  {source.status !== 'active' && (
                    <div className="text-[10px] text-warning flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" />
                      {source.status === 'degraded' ? 'Intermittent connectivity — packet loss detected' : 'Source offline — blind spot risk'}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================================
// INTERACTIVE OFFENSE QUEUE WITH INVESTIGATION PANEL
// ============================================================================
const OffenseQueue: React.FC = () => {
  const { state, triageOffense } = useSOCEnvironment();
  const [selectedOffenseId, setSelectedOffenseId] = useState<string | null>(null);
  const [triageDecisions, setTriageDecisions] = useState<Record<string, string>>({});

  const selectedOffense = state.offenses.find(o => o.id === selectedOffenseId);

  const severityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-l-destructive bg-destructive/5';
      case 'high': return 'border-l-warning bg-warning/5';
      case 'medium': return 'border-l-info bg-info/5';
      default: return 'border-l-muted-foreground bg-secondary/30';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  const handleTriage = (offenseId: string, decision: string) => {
    setTriageDecisions(prev => ({ ...prev, [offenseId]: decision }));
    triageOffense(offenseId, decision as any, `Triaged as ${decision} by analyst`);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold flex items-center gap-2">
          <Bell className="w-4 h-4 text-primary" />
          Offense Queue
        </h3>
        <span className="text-xs bg-destructive/20 text-destructive px-2 py-1 rounded">
          {state.offenses.filter(o => o.severity === 'critical').length} Critical
        </span>
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        {state.offenses.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Shield className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No active offenses</p>
          </div>
        ) : (
          state.offenses.map(offense => (
            <div key={offense.id}>
              <button
                onClick={() => setSelectedOffenseId(selectedOffenseId === offense.id ? null : offense.id)}
                className={cn(
                  "w-full p-3 rounded-lg border-l-4 border text-left transition-all",
                  severityColor(offense.severity),
                  selectedOffenseId === offense.id && "ring-2 ring-primary"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-muted-foreground">{offense.id}</span>
                      <span className={cn(
                        "text-xs px-1.5 py-0.5 rounded capitalize",
                        offense.status === 'new' && "bg-primary/20 text-primary",
                        offense.status === 'investigating' && "bg-warning/20 text-warning",
                        offense.status === 'escalated' && "bg-destructive/20 text-destructive"
                      )}>
                        {triageDecisions[offense.id] || offense.status}
                      </span>
                    </div>
                    <div className="text-sm font-medium">{offense.name}</div>
                    <div className="text-xs text-muted-foreground mt-1">{offense.category}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">{formatTimeAgo(offense.timestamp)}</div>
                    {offense.mitreMapping && (
                      <div className="text-xs font-mono text-primary mt-1">{offense.mitreMapping}</div>
                    )}
                    {selectedOffenseId === offense.id ? <ChevronUp className="w-3 h-3 ml-auto mt-1" /> : <ChevronDown className="w-3 h-3 ml-auto mt-1" />}
                  </div>
                </div>
              </button>

              {/* Expanded Investigation Panel */}
              {selectedOffenseId === offense.id && (
                <div className="ml-2 mt-1 p-3 rounded-lg bg-card/80 border border-primary/20 space-y-3 animate-in slide-in-from-top-2">
                  {/* 5W1H Summary */}
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="p-2 rounded bg-secondary/30">
                      <span className="text-primary font-bold">WHO:</span>
                      <span className="ml-1">{offense.category.includes('Insider') ? 'Internal actor' : 'External threat actor'}</span>
                    </div>
                    <div className="p-2 rounded bg-secondary/30">
                      <span className="text-primary font-bold">WHAT:</span>
                      <span className="ml-1">{offense.name}</span>
                    </div>
                    <div className="p-2 rounded bg-secondary/30">
                      <span className="text-primary font-bold">WHEN:</span>
                      <span className="ml-1">{offense.timestamp.toLocaleString()}</span>
                    </div>
                    <div className="p-2 rounded bg-secondary/30">
                      <span className="text-primary font-bold">WHERE:</span>
                      <span className="ml-1">Enterprise Network</span>
                    </div>
                    <div className="p-2 rounded bg-secondary/30 col-span-2">
                      <span className="text-primary font-bold">WHY:</span>
                      <span className="ml-1">{offense.severity === 'critical' ? 'Active compromise indicators — credential abuse or lateral movement detected' : 'Anomalous activity exceeding behavioral baseline'}</span>
                    </div>
                  </div>

                  {/* MITRE Mapping */}
                  {offense.mitreMapping && (
                    <div className="flex items-center gap-2 text-[10px]">
                      <span className="font-mono bg-primary/10 text-primary px-2 py-1 rounded">{offense.mitreMapping}</span>
                      <span className="text-muted-foreground">MITRE ATT&CK Technique</span>
                    </div>
                  )}

                  {/* Action Buttons */}
                  {!triageDecisions[offense.id] ? (
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline" className="text-xs h-7 border-success/30 text-success hover:bg-success/10"
                        onClick={(e) => { e.stopPropagation(); handleTriage(offense.id, 'investigating'); }}>
                        <Search className="w-3 h-3 mr-1" /> Investigate
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs h-7 border-warning/30 text-warning hover:bg-warning/10"
                        onClick={(e) => { e.stopPropagation(); handleTriage(offense.id, 'escalated'); }}>
                        <ArrowUpRight className="w-3 h-3 mr-1" /> Escalate
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs h-7 border-muted-foreground/30 text-muted-foreground hover:bg-secondary/50"
                        onClick={(e) => { e.stopPropagation(); handleTriage(offense.id, 'false_positive'); }}>
                        <X className="w-3 h-3 mr-1" /> False Positive
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-[10px]">
                      <CheckCircle2 className="w-4 h-4 text-success" />
                      <span className="text-success font-medium">
                        Decision: {triageDecisions[offense.id] === 'investigating' ? 'Under Investigation' : triageDecisions[offense.id] === 'escalated' ? 'Escalated to L2' : 'Closed as False Positive'}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// ============================================================================
// INTERACTIVE EVENT STREAM
// ============================================================================
const EventStream: React.FC = () => {
  const { state } = useSOCEnvironment();
  const [expandedEvent, setExpandedEvent] = useState<number | null>(null);

  return (
    <div className="space-y-2 max-h-[400px] overflow-y-auto">
      {state.eventStream.slice(0, 20).map((event, idx) => (
        <div key={idx}>
          <button
            onClick={() => setExpandedEvent(expandedEvent === idx ? null : idx)}
            className={cn(
              "w-full p-2 rounded-lg bg-secondary/30 text-sm font-mono text-left transition-all",
              "hover:bg-secondary/50 cursor-pointer",
              expandedEvent === idx && "bg-primary/10 border border-primary/30"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{event.timestamp.toLocaleTimeString()}</span>
                <span>•</span>
                <span className="text-primary">{event.source}</span>
              </div>
              {expandedEvent === idx ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </div>
            <div className="truncate text-xs mt-1">{event.description}</div>
          </button>

          {expandedEvent === idx && (
            <div className="ml-2 mt-1 p-3 rounded-lg bg-card/80 border border-border/30 space-y-2 animate-in slide-in-from-top-1">
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="p-1.5 rounded bg-secondary/30">
                  <span className="text-muted-foreground">Source:</span> <span className="font-mono text-primary">{event.source}</span>
                </div>
                <div className="p-1.5 rounded bg-secondary/30">
                  <span className="text-muted-foreground">Time:</span> <span className="font-mono">{event.timestamp.toLocaleString()}</span>
                </div>
                <div className="p-1.5 rounded bg-secondary/30">
                  <span className="text-muted-foreground">Severity:</span> <span className={cn("font-mono capitalize",
                    event.severity === 'critical' ? 'text-destructive' : event.severity === 'high' ? 'text-warning' : 'text-info'
                  )}>{event.severity || 'medium'}</span>
                </div>
                <div className="p-1.5 rounded bg-secondary/30">
                  <span className="text-muted-foreground">Category:</span> <span className="font-mono">{event.eventType || 'Security Event'}</span>
                </div>
              </div>
              <div className="p-2 rounded bg-background/50 border border-border/30">
                <div className="text-[10px] text-muted-foreground mb-1">Raw Event:</div>
                <pre className="text-[10px] font-mono text-foreground/80 whitespace-pre-wrap break-all">
                  {event.description}
                </pre>
              </div>
              {event.iocIndicators && event.iocIndicators.length > 0 && (
                <div className="flex items-center gap-1 text-[10px] text-warning">
                  <AlertTriangle className="w-3 h-3" />
                  IOC Detected: <span className="font-mono">{event.iocIndicators.join(', ')}</span>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
      {state.eventStream.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Activity className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No events in stream</p>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// CSAT PANEL
// ============================================================================
const CSATPanel: React.FC = () => {
  const csatData = {
    score: 4.2,
    total: 156,
    breakdown: [
      { rating: 5, count: 72, label: 'Excellent' },
      { rating: 4, count: 48, label: 'Good' },
      { rating: 3, count: 24, label: 'Average' },
      { rating: 2, count: 8, label: 'Below Avg' },
      { rating: 1, count: 4, label: 'Poor' },
    ],
    recentFeedback: [
      { stakeholder: 'VP Engineering', rating: 5, comment: 'Excellent response to the PowerShell incident — contained within 12 minutes.', time: '2h ago' },
      { stakeholder: 'CISO Office', rating: 4, comment: 'Good detection on insider threat. Improve CERT-In reporting documentation.', time: '1d ago' },
      { stakeholder: 'HR Director', rating: 4, comment: 'Quick lockout of terminated employee access. Well coordinated.', time: '2d ago' },
    ]
  };

  return (
    <div className="p-4 rounded-lg bg-secondary/30 border border-border/50 space-y-3">
      <h4 className="font-semibold text-sm flex items-center gap-2">
        <Star className="w-4 h-4 text-warning" />
        CSAT — Stakeholder Satisfaction
      </h4>
      <div className="flex items-center gap-4">
        <div className="text-3xl font-bold font-mono text-warning">{csatData.score}</div>
        <div className="flex-1 space-y-1">
          {csatData.breakdown.map(b => (
            <div key={b.rating} className="flex items-center gap-2 text-[10px]">
              <span className="w-4 text-right">{b.rating}★</span>
              <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-warning rounded-full transition-all" style={{ width: `${(b.count / csatData.total) * 100}%` }} />
              </div>
              <span className="text-muted-foreground w-6 text-right">{b.count}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-2 pt-2 border-t border-border/30">
        <div className="text-[10px] font-medium text-muted-foreground">Recent Feedback:</div>
        {csatData.recentFeedback.map((fb, i) => (
          <div key={i} className="p-2 rounded bg-secondary/20 text-[10px]">
            <div className="flex items-center justify-between mb-1">
              <span className="font-medium">{fb.stakeholder}</span>
              <div className="flex items-center gap-1">
                <span className="text-warning">{'★'.repeat(fb.rating)}</span>
                <span className="text-muted-foreground">{fb.time}</span>
              </div>
            </div>
            <p className="text-muted-foreground">{fb.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// TOOL PANEL
// ============================================================================
interface ToolPanelProps {
  tool: typeof SOC_TOOLS[0];
  isActive: boolean;
  onClick: () => void;
}

const ToolPanel: React.FC<ToolPanelProps> = ({ tool, isActive, onClick }) => {
  const getToolIcon = (toolId: SOCToolType) => {
    switch (toolId) {
      case 'siem': return Database;
      case 'edr': return Shield;
      case 'ndr': return Network;
      case 'soar': return Activity;
      case 'asset_mgmt': return Server;
      case 'threat_intel': return Eye;
      case 'compliance': return Scale;
      default: return Terminal;
    }
  };
  const Icon = getToolIcon(tool.id);

  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 p-3 rounded-lg border transition-all w-full text-left",
        isActive 
          ? "bg-primary/10 border-primary/50 text-primary" 
          : "bg-secondary/30 border-border/50 hover:bg-secondary/50"
      )}
    >
      <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", isActive ? "bg-primary/20" : "bg-secondary")}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <div className="text-sm font-medium">{tool.name}</div>
        <div className="text-xs text-muted-foreground">{tool.vendor}</div>
      </div>
      <div className={cn("w-2 h-2 rounded-full", tool.isActive ? "bg-success" : "bg-muted-foreground")} />
    </button>
  );
};

// ============================================================================
// SHIFT INFO BAR
// ============================================================================
const ShiftInfoBar: React.FC = () => {
  const { state } = useSOCEnvironment();
  const formatTime = (date: Date) => date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const getShiftProgress = () => {
    const now = Date.now();
    const start = state.shift.start.getTime();
    const end = state.shift.end.getTime();
    return Math.min(100, Math.max(0, ((now - start) / (end - start)) * 100));
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border/50">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">{state.operator.name}</span>
          <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
            {state.operator.role === 'l1_analyst' ? 'L1 Analyst' : state.operator.role}
          </span>
        </div>
        <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>Shift: {formatTime(state.shift.start)} - {formatTime(state.shift.end)}</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-2">
          <span className="text-xs text-muted-foreground">EPS:</span>
          <span className="text-sm font-mono text-primary">{state.metrics.eventsPerSecond.toLocaleString()}</span>
        </div>
        <div className="w-32 h-2 bg-secondary rounded-full overflow-hidden">
          <div className="h-full bg-primary transition-all" style={{ width: `${getShiftProgress()}%` }} />
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN SOC DASHBOARD
// ============================================================================
interface EnterprisSOCDashboardProps {
  moduleId?: number;
  className?: string;
}

export const EnterpriseSOCDashboard: React.FC<EnterprisSOCDashboardProps> = ({ moduleId, className }) => {
  const { state, getModuleMapping, getToolsForModule } = useSOCEnvironment();
  const [activeTool, setActiveTool] = useState<SOCToolType>('siem');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [drillDown, setDrillDown] = useState<string | null>(null);

  const moduleMapping = moduleId ? getModuleMapping(moduleId) : null;
  const moduleTools = moduleId ? getToolsForModule(moduleId) : state.tools;

  // Build drill-down data for each metric
  const drillDownData: Record<string, DrillDownData> = {
    offenses: {
      title: 'Active Offenses Breakdown',
      description: 'Distribution of unresolved offenses by severity and category across the enterprise.',
      items: [
        { label: 'Critical', value: `${state.offenses.filter(o => o.severity === 'critical').length}`, severity: 'destructive' },
        { label: 'High', value: `${state.offenses.filter(o => o.severity === 'high').length}`, severity: 'warning' },
        { label: 'Medium', value: `${state.offenses.filter(o => o.severity === 'medium').length}` },
        { label: 'Avg Age', value: '45m' },
      ],
      recommendations: [
        'Prioritize critical offenses with expiring SLAs',
        'Review high-volume categories for tuning opportunities',
        'Cross-reference with threat intel for campaign indicators',
      ]
    },
    mttr: {
      title: 'Mean Time to Respond Analysis',
      description: 'Average response time across all triaged offenses in the current shift.',
      items: [
        { label: 'Current MTTR', value: `${state.metrics.mttr}m`, severity: state.metrics.mttr < 15 ? 'success' : 'warning' },
        { label: 'Target', value: '15m', severity: 'success' },
        { label: 'Fastest', value: '3m', severity: 'success' },
        { label: 'Slowest', value: '67m', severity: 'destructive' },
      ],
      recommendations: [
        'Use SOAR playbooks to automate initial triage steps',
        'Pre-filter known false positive signatures to reduce queue noise',
        'Investigate slowest responses for process improvements',
      ]
    },
    sla: {
      title: 'SLA Compliance Details',
      description: 'Compliance against agreed response time targets for each severity level.',
      items: [
        { label: 'Critical SLA (15m)', value: '95%', severity: 'success' },
        { label: 'High SLA (30m)', value: '98%', severity: 'success' },
        { label: 'Medium SLA (2h)', value: '100%', severity: 'success' },
        { label: 'Breaches Today', value: '1', severity: 'warning' },
      ],
      recommendations: [
        'One SLA breach detected on OFF-2024-0041 — review handover gaps',
        'Implement automated escalation when SLA reaches 80% threshold',
        'Add alerting for approaching SLA deadlines to prevent breaches',
      ]
    },
    identity: {
      title: 'Identity Risk Score Breakdown',
      description: 'Aggregated identity risk from suspicious authentication patterns, privilege anomalies, and dormant accounts.',
      items: [
        { label: 'Failed Logins', value: '127', severity: 'warning' },
        { label: 'Privilege Escalations', value: '3', severity: 'destructive' },
        { label: 'Dormant Accounts', value: '42' },
        { label: 'MFA Gaps', value: '18', severity: 'warning' },
      ],
      recommendations: [
        'Review 3 privilege escalation events for unauthorized access',
        'Enforce MFA on 18 accounts without second factor',
        'Disable 42 dormant accounts per IAM hygiene policy',
      ]
    },
    data: {
      title: 'Data Exposure Assessment',
      description: 'Risk score for sensitive data exposure across endpoints, cloud, and network egress.',
      items: [
        { label: 'DLP Alerts', value: '8', severity: 'warning' },
        { label: 'PII at Risk', value: '1,240 records', severity: 'destructive' },
        { label: 'Cloud Shares', value: '6 open' },
        { label: 'USB Events', value: '3', severity: 'warning' },
      ],
      recommendations: [
        'Review 8 DLP alerts — 3 involve Aadhaar data patterns',
        'Audit 6 open cloud shares for sensitive content',
        'Implement USB blocking policy for high-risk endpoints',
      ]
    },
    compliance: {
      title: 'Compliance Score Breakdown',
      description: 'Compliance posture across DPDP Act, CERT-In, ISO 27001, and internal policies.',
      items: [
        { label: 'DPDP Act', value: '92%', severity: 'success' },
        { label: 'CERT-In', value: '88%', severity: 'warning' },
        { label: 'ISO 27001', value: '95%', severity: 'success' },
        { label: 'Internal Policy', value: '90%', severity: 'success' },
      ],
      recommendations: [
        'CERT-In reporting gap: 2 incidents pending 6-hour notification',
        'Update DPDP breach notification template per latest guidance',
        'Schedule quarterly ISO 27001 audit evidence collection',
      ]
    },
  };

  return (
    <div className={cn("space-y-4", className)}>
      <ShiftInfoBar />

      {/* Module Context Banner */}
      {moduleMapping && (
        <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground mb-1">MODULE {moduleMapping.moduleId}</div>
              <div className="font-semibold text-primary">{moduleMapping.moduleName}</div>
            </div>
            <div className="flex items-center gap-2">
              {moduleMapping.primaryTools.map(toolId => {
                const tool = SOC_TOOLS.find(t => t.id === toolId);
                return <span key={toolId} className="text-xs bg-secondary px-2 py-1 rounded">{tool?.name || toolId}</span>;
              })}
            </div>
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {moduleMapping.focusAreas.map((area, idx) => (
              <span key={idx} className="text-xs text-muted-foreground">• {area}</span>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        <MetricCard icon={AlertTriangle} label="Active Offenses" value={state.metrics.activeOffenses}
          subValue={`${state.offenses.filter(o => o.severity === 'critical').length} critical`}
          color={state.metrics.activeOffenses > 5 ? 'destructive' : 'warning'}
          pulse={state.metrics.activeOffenses > 5}
          onClick={() => setDrillDown(drillDown === 'offenses' ? null : 'offenses')}
          isActive={drillDown === 'offenses'}
        />
        <MetricCard icon={Clock} label="MTTR" value={`${state.metrics.mttr}m`}
          subValue="Mean Time to Respond" color="info"
          onClick={() => setDrillDown(drillDown === 'mttr' ? null : 'mttr')}
          isActive={drillDown === 'mttr'}
        />
        <MetricCard icon={TrendingUp} label="SLA Compliance" value={`${state.metrics.slaCompliance}%`}
          color={state.metrics.slaCompliance >= 95 ? 'success' : 'warning'}
          onClick={() => setDrillDown(drillDown === 'sla' ? null : 'sla')}
          isActive={drillDown === 'sla'}
        />
        <MetricCard icon={Users} label="Identity Risk" value={state.metrics.identityRiskScore}
          color={state.metrics.identityRiskScore > 70 ? 'destructive' : state.metrics.identityRiskScore > 40 ? 'warning' : 'success'}
          onClick={() => setDrillDown(drillDown === 'identity' ? null : 'identity')}
          isActive={drillDown === 'identity'}
        />
        <MetricCard icon={Database} label="Data Exposure" value={state.metrics.dataExposureScore}
          color={state.metrics.dataExposureScore > 60 ? 'destructive' : 'info'}
          onClick={() => setDrillDown(drillDown === 'data' ? null : 'data')}
          isActive={drillDown === 'data'}
        />
        <MetricCard icon={Scale} label="Compliance" value={`${state.metrics.complianceScore}%`}
          color={state.metrics.complianceScore >= 90 ? 'success' : 'warning'}
          onClick={() => setDrillDown(drillDown === 'compliance' ? null : 'compliance')}
          isActive={drillDown === 'compliance'}
        />
      </div>

      {/* Drill-Down Panel */}
      {drillDown && drillDownData[drillDown] && (
        <MetricDrillDown data={drillDownData[drillDown]} onClose={() => setDrillDown(null)} />
      )}

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-4 gap-4">
        {/* Tools Panel */}
        <div className="space-y-3">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary" /> SOC Tools
          </h3>
          <div className="space-y-2">
            {moduleTools.map(tool => (
              <ToolPanel key={tool.id} tool={tool} isActive={activeTool === tool.id} onClick={() => setActiveTool(tool.id)} />
            ))}
          </div>
          <div className="pt-4 border-t border-border/50">
            <LogSourceStatus />
          </div>
        </div>

        {/* Main Tool View */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold flex items-center gap-2">
              {SOC_TOOLS.find(t => t.id === activeTool)?.name}
            </h3>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm"><Search className="w-4 h-4" /></Button>
              <Button variant="ghost" size="sm"><Filter className="w-4 h-4" /></Button>
              <Button variant="ghost" size="sm" onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}>
                {viewMode === 'grid' ? <List className="w-4 h-4" /> : <LayoutGrid className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          <Tabs defaultValue="workspace" className="w-full">
            <TabsList className="w-full grid grid-cols-3">
              <TabsTrigger value="workspace">Tool Workspace</TabsTrigger>
              <TabsTrigger value="offenses">Offenses</TabsTrigger>
              <TabsTrigger value="events">Events</TabsTrigger>
            </TabsList>
            <TabsContent value="workspace" className="mt-3">
              <SOCToolWorkspace toolId={activeTool} />
            </TabsContent>
            <TabsContent value="offenses" className="mt-3">
              <OffenseQueue />
            </TabsContent>
            <TabsContent value="events" className="mt-3">
              <EventStream />
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Panel - Context & Actions */}
        <div className="space-y-4">
          {/* Handover Notes */}
          <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
            <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-warning" /> Shift Handover Notes
            </h4>
            <div className="space-y-2">
              {state.shift.handoverNotes.map((note, idx) => (
                <p key={idx} className="text-xs text-muted-foreground">• {note}</p>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
            <h4 className="font-semibold text-sm mb-3">Today's Performance</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">True Positives</span>
                <span className="font-mono text-success">{state.metrics.truePositiveRate}%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">False Positives</span>
                <span className="font-mono text-warning">{state.metrics.falsePositiveRate}%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Escalation Rate</span>
                <span className="font-mono text-info">{state.metrics.escalationRate}%</span>
              </div>
            </div>
          </div>

          {/* CSAT Panel */}
          <CSATPanel />

          {/* Company Context */}
          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
            <h4 className="font-semibold text-sm mb-2 text-primary">{state.company.name}</h4>
            <div className="text-xs text-muted-foreground space-y-1">
              <p>Sector: {state.company.sector}</p>
              <p>Employees: {state.company.employeeCount.toLocaleString()}</p>
              <p>Critical Assets: {state.company.criticalAssets}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnterpriseSOCDashboard;