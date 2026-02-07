// SHADOWXLAB - Enterprise SOC Dashboard
// QRadar-inspired SIEM interface for the unified SOC

import React, { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { useSOCEnvironment } from './SOCEnvironment';
import { SOCToolType, SOC_TOOLS, MODULE_SOC_MAPPINGS, LogSourceType } from './types';
import { 
  Shield, AlertTriangle, Activity, Clock, TrendingUp, 
  TrendingDown, Users, Database, Bell, Lock, Zap, 
  FileText, Scale, Timer, ChevronRight, Eye, Network,
  Server, HardDrive, Gauge, RefreshCw, Settings, Search,
  Filter, LayoutGrid, List, Terminal, ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// ============================================================================
// METRIC CARD
// ============================================================================
interface MetricCardProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  subValue?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'success' | 'warning' | 'destructive' | 'info' | 'primary';
  pulse?: boolean;
}

const MetricCard: React.FC<MetricCardProps> = ({
  icon: Icon,
  label,
  value,
  subValue,
  trend,
  color = 'primary',
  pulse = false
}) => {
  const colorClasses = {
    success: 'text-success',
    warning: 'text-warning',
    destructive: 'text-destructive',
    info: 'text-info',
    primary: 'text-primary'
  };

  const bgClasses = {
    success: 'bg-success/10 border-success/30',
    warning: 'bg-warning/10 border-warning/30',
    destructive: 'bg-destructive/10 border-destructive/30',
    info: 'bg-info/10 border-info/30',
    primary: 'bg-primary/10 border-primary/30'
  };

  return (
    <div className={cn(
      "p-4 rounded-xl border transition-all",
      bgClasses[color]
    )}>
      <div className="flex items-center justify-between mb-2">
        <Icon className={cn("w-5 h-5", colorClasses[color])} />
        {trend && (
          <div className={cn(
            "flex items-center gap-1 text-xs font-medium",
            trend === 'up' ? "text-success" : trend === 'down' ? "text-destructive" : "text-muted-foreground"
          )}>
            {trend === 'up' && <TrendingUp className="w-3 h-3" />}
            {trend === 'down' && <TrendingDown className="w-3 h-3" />}
          </div>
        )}
      </div>
      <div className={cn(
        "text-2xl font-bold font-mono",
        colorClasses[color],
        pulse && "animate-pulse"
      )}>
        {value}
      </div>
      <div className="text-xs text-muted-foreground">{label}</div>
      {subValue && (
        <div className="text-xs text-muted-foreground/70 mt-1">{subValue}</div>
      )}
    </div>
  );
};

// ============================================================================
// LOG SOURCE STATUS
// ============================================================================
const LogSourceStatus: React.FC = () => {
  const { state } = useSOCEnvironment();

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
      case 'windows_event':
      case 'linux_syslog':
        return Server;
      case 'firewall':
      case 'proxy':
      case 'vpn':
        return Shield;
      case 'dns':
        return Network;
      case 'edr_telemetry':
        return Eye;
      case 'cloud_trail':
        return Database;
      default:
        return HardDrive;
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
          return (
            <div
              key={source.id}
              className="flex items-center justify-between p-2 rounded-lg bg-secondary/30 text-sm"
            >
              <div className="flex items-center gap-2">
                <div className={cn("w-2 h-2 rounded-full", statusColor(source.status))} />
                <Icon className="w-4 h-4 text-muted-foreground" />
                <span className="truncate">{source.name}</span>
              </div>
              <span className="text-xs text-muted-foreground font-mono">
                {source.eventsPerSecond} eps
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================================
// OFFENSE QUEUE
// ============================================================================
const OffenseQueue: React.FC = () => {
  const { state, triageOffense } = useSOCEnvironment();
  const [selectedOffenseId, setSelectedOffenseId] = useState<string | null>(null);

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

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold flex items-center gap-2">
          <Bell className="w-4 h-4 text-primary" />
          Offense Queue
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-xs bg-destructive/20 text-destructive px-2 py-1 rounded">
            {state.offenses.filter(o => o.severity === 'critical').length} Critical
          </span>
        </div>
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        {state.offenses.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Shield className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No active offenses</p>
          </div>
        ) : (
          state.offenses.map(offense => (
            <button
              key={offense.id}
              onClick={() => setSelectedOffenseId(offense.id)}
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
                      {offense.status}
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
                </div>
              </div>
            </button>
          ))
        )}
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
      <div className={cn(
        "w-10 h-10 rounded-lg flex items-center justify-center",
        isActive ? "bg-primary/20" : "bg-secondary"
      )}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <div className="text-sm font-medium">{tool.name}</div>
        <div className="text-xs text-muted-foreground">{tool.vendor}</div>
      </div>
      <div className={cn(
        "w-2 h-2 rounded-full",
        tool.isActive ? "bg-success" : "bg-muted-foreground"
      )} />
    </button>
  );
};

// ============================================================================
// SHIFT INFO BAR
// ============================================================================
const ShiftInfoBar: React.FC = () => {
  const { state } = useSOCEnvironment();

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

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
          <div 
            className="h-full bg-primary transition-all"
            style={{ width: `${getShiftProgress()}%` }}
          />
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

export const EnterpriseSOCDashboard: React.FC<EnterprisSOCDashboardProps> = ({
  moduleId,
  className
}) => {
  const { state, getModuleMapping, getToolsForModule } = useSOCEnvironment();
  const [activeTool, setActiveTool] = useState<SOCToolType>('siem');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Get module-specific context if provided
  const moduleMapping = moduleId ? getModuleMapping(moduleId) : null;
  const moduleTools = moduleId ? getToolsForModule(moduleId) : state.tools;

  return (
    <div className={cn("space-y-4", className)}>
      {/* Shift Info */}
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
                return (
                  <span 
                    key={toolId}
                    className="text-xs bg-secondary px-2 py-1 rounded"
                  >
                    {tool?.name || toolId}
                  </span>
                );
              })}
            </div>
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {moduleMapping.focusAreas.map((area, idx) => (
              <span key={idx} className="text-xs text-muted-foreground">
                • {area}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        <MetricCard
          icon={AlertTriangle}
          label="Active Offenses"
          value={state.metrics.activeOffenses}
          subValue={`${state.offenses.filter(o => o.severity === 'critical').length} critical`}
          color={state.metrics.activeOffenses > 5 ? 'destructive' : 'warning'}
          pulse={state.metrics.activeOffenses > 5}
        />
        <MetricCard
          icon={Clock}
          label="MTTR"
          value={`${state.metrics.mttr}m`}
          subValue="Mean Time to Respond"
          color="info"
        />
        <MetricCard
          icon={TrendingUp}
          label="SLA Compliance"
          value={`${state.metrics.slaCompliance}%`}
          color={state.metrics.slaCompliance >= 95 ? 'success' : 'warning'}
        />
        <MetricCard
          icon={Users}
          label="Identity Risk"
          value={state.metrics.identityRiskScore}
          color={state.metrics.identityRiskScore > 70 ? 'destructive' : state.metrics.identityRiskScore > 40 ? 'warning' : 'success'}
        />
        <MetricCard
          icon={Database}
          label="Data Exposure"
          value={state.metrics.dataExposureScore}
          color={state.metrics.dataExposureScore > 60 ? 'destructive' : 'info'}
        />
        <MetricCard
          icon={Scale}
          label="Compliance"
          value={`${state.metrics.complianceScore}%`}
          color={state.metrics.complianceScore >= 90 ? 'success' : 'warning'}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-4 gap-4">
        {/* Tools Panel */}
        <div className="space-y-3">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary" />
            SOC Tools
          </h3>
          <div className="space-y-2">
            {moduleTools.map(tool => (
              <ToolPanel
                key={tool.id}
                tool={tool}
                isActive={activeTool === tool.id}
                onClick={() => setActiveTool(tool.id)}
              />
            ))}
          </div>
          
          {/* Log Sources */}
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
              <Button variant="ghost" size="sm">
                <Search className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Filter className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}>
                {viewMode === 'grid' ? <List className="w-4 h-4" /> : <LayoutGrid className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          <Tabs defaultValue="offenses" className="w-full">
            <TabsList className="w-full grid grid-cols-4">
              <TabsTrigger value="offenses">Offenses</TabsTrigger>
              <TabsTrigger value="events">Events</TabsTrigger>
              <TabsTrigger value="assets">Assets</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>
            
            <TabsContent value="offenses" className="mt-3">
              <OffenseQueue />
            </TabsContent>
            
            <TabsContent value="events" className="mt-3">
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {state.eventStream.slice(0, 20).map((event, idx) => (
                  <div 
                    key={idx}
                    className="p-2 rounded-lg bg-secondary/30 text-sm font-mono"
                  >
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                      <span>{event.timestamp.toLocaleTimeString()}</span>
                      <span>•</span>
                      <span>{event.source}</span>
                    </div>
                    <div className="truncate">{event.description}</div>
                  </div>
                ))}
                {state.eventStream.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Activity className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No events in stream</p>
                  </div>
                )}
              </div>
            </TabsContent>
            
            <TabsContent value="assets" className="mt-3">
              <div className="text-center py-8 text-muted-foreground">
                <Server className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Asset inventory available in Module 2+</p>
              </div>
            </TabsContent>
            
            <TabsContent value="reports" className="mt-3">
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Reporting module available in Module 18+</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Panel - Context & Actions */}
        <div className="space-y-4">
          {/* Handover Notes */}
          <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
            <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-warning" />
              Shift Handover Notes
            </h4>
            <div className="space-y-2">
              {state.shift.handoverNotes.map((note, idx) => (
                <p key={idx} className="text-xs text-muted-foreground">
                  • {note}
                </p>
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
