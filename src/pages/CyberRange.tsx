// SHADOWXLAB SOC Control Room - The Main Operational Interface
// This is the CORE of the simulator - a fully functional SOC dashboard
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { CyberGrid } from "@/components/ui/CyberGrid";
import { Terminal, TerminalLine } from "@/components/ui/Terminal";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Shield, Monitor, Activity, Bell, Users, AlertTriangle, 
  CheckCircle, Clock, TrendingUp, Lock, ChevronRight, 
  Play, Pause, RefreshCw, FileText, Eye, Send, X, 
  Inbox, Database, Network, Terminal as TerminalIcon,
  ArrowLeft, AlertCircle, Scale, UserCheck, HardDrive
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSimulation } from "@/simulation/state/SimulationContext";
import type { SIEMAlert } from "@/simulation/data/logs";
import { allLabs, getLabsByModule } from "@/simulation/labs/labDefinitions";
import { LabEngine } from "@/simulation/labs/LabEngine";

const CyberRange = () => {
  const navigate = useNavigate();
  const { state, dispatch, triageAlert, escalateAlert, acknowledgeMessage } = useSimulation();
  
  const [activePanel, setActivePanel] = useState<"alerts" | "logs" | "incidents" | "compliance" | "lab">("alerts");
  const [selectedAlert, setSelectedAlert] = useState<SIEMAlert | null>(null);
  const [triageNotes, setTriageNotes] = useState("");
  const [activeLab, setActiveLab] = useState<string | null>(null);
  const [showMessagePanel, setShowMessagePanel] = useState(false);

  // Auto-refresh data periodically
  useEffect(() => {
    if (!state.isRunning) return;
    const interval = setInterval(() => {
      dispatch({ type: 'UPDATE_SLA_TIMERS' });
    }, 5000);
    return () => clearInterval(interval);
  }, [state.isRunning, dispatch]);

  // Handle alert triage
  const handleTriageSubmit = useCallback((status: SIEMAlert['status']) => {
    if (!selectedAlert) return;
    triageAlert(selectedAlert.id, status, triageNotes);
    setSelectedAlert(null);
    setTriageNotes("");
  }, [selectedAlert, triageNotes, triageAlert]);

  // Handle escalation
  const handleEscalate = useCallback(() => {
    if (!selectedAlert) return;
    escalateAlert(selectedAlert.id, "L2 SOC Team");
    setSelectedAlert(null);
    setTriageNotes("");
  }, [selectedAlert, escalateAlert]);

  // Get lab to run
  const labToRun = activeLab ? allLabs.find(l => l.id === activeLab) : null;

  // If running a lab, show full-screen lab engine
  if (labToRun) {
    return (
      <div className="min-h-screen bg-background">
        <div className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/95 backdrop-blur-sm">
          <div className="container mx-auto px-4 h-14 flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={() => setActiveLab(null)}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Exit Lab
            </Button>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-sm font-medium">Lab Active</span>
            </div>
          </div>
        </div>
        <main className="pt-14 pb-8">
          <div className="container mx-auto px-4">
            <LabEngine 
              lab={labToRun}
              onComplete={(score) => {
                setActiveLab(null);
              }}
              onExit={() => setActiveLab(null)}
            />
          </div>
        </main>
      </div>
    );
  }

  const { metrics, alerts, authLogs, networkLogs, incidents, managerMessages, legalNotices, slaTimers } = state;
  const unreadMessages = managerMessages.filter(m => !m.isRead).length;
  const breachedSLAs = slaTimers.filter(t => t.isBreached).length;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* SOC Header */}
      <header className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Exit SOC
            </Button>
            <div className="hidden md:flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <span className="font-display font-semibold">SHADOWXLAB SOC</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Simulation Controls */}
            <div className="flex items-center gap-2 border-r border-border/50 pr-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => dispatch({ type: 'TOGGLE_SIMULATION' })}
              >
                {state.isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => dispatch({ type: 'REFRESH_DATA' })}
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>

            {/* Message Indicator */}
            <button 
              onClick={() => setShowMessagePanel(!showMessagePanel)}
              className={cn(
                "relative p-2 rounded-lg transition-colors",
                unreadMessages > 0 ? "bg-warning/20 text-warning" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Inbox className="w-5 h-5" />
              {unreadMessages > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-warning text-[10px] font-bold flex items-center justify-center text-warning-foreground">
                  {unreadMessages}
                </span>
              )}
            </button>

            {/* Time */}
            <div className="font-mono text-sm text-muted-foreground">
              {state.currentTime.toLocaleTimeString('en-IN', { hour12: false })}
            </div>
          </div>
        </div>
      </header>

      {/* Main SOC Interface */}
      <main className="flex-1 pt-14 flex">
        {/* Left Sidebar - Metrics & Quick Actions */}
        <aside className="w-64 border-r border-border/50 bg-card/30 p-4 hidden lg:block overflow-y-auto">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            SOC Metrics
          </h3>
          
          <div className="space-y-3">
            <MetricWidget
              icon={AlertTriangle}
              label="Active Alerts"
              value={metrics.activeAlerts}
              color={metrics.criticalAlerts > 0 ? "destructive" : "warning"}
              detail={`${metrics.criticalAlerts} critical, ${metrics.highAlerts} high`}
            />
            <MetricWidget
              icon={Clock}
              label="Avg MTTR"
              value={`${metrics.averageMTTR}m`}
              color="primary"
              detail="Mean time to respond"
            />
            <MetricWidget
              icon={TrendingUp}
              label="SLA Compliance"
              value={`${metrics.slaCompliance}%`}
              color={metrics.slaCompliance >= 95 ? "success" : "warning"}
              detail={breachedSLAs > 0 ? `${breachedSLAs} breached` : "All within SLA"}
            />
            <MetricWidget
              icon={UserCheck}
              label="Identity Risk"
              value={metrics.identityRiskScore}
              color={metrics.identityRiskScore >= 70 ? "destructive" : metrics.identityRiskScore >= 40 ? "warning" : "success"}
              detail="Risk score (0-100)"
            />
            <MetricWidget
              icon={Scale}
              label="Compliance"
              value={`${metrics.complianceScore}%`}
              color={metrics.complianceScore >= 90 ? "success" : "warning"}
              detail="Overall score"
            />
            <MetricWidget
              icon={AlertCircle}
              label="Open Incidents"
              value={metrics.openIncidents}
              color={metrics.openIncidents > 0 ? "warning" : "success"}
              detail="Active investigations"
            />
          </div>

          {/* Quick Lab Access */}
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-8 mb-4">
            Quick Labs
          </h3>
          <div className="space-y-2">
            {allLabs.slice(0, 3).map(lab => (
              <button
                key={lab.id}
                onClick={() => setActiveLab(lab.id)}
                className="w-full text-left p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className="text-sm font-medium truncate">{lab.title}</div>
                <div className="text-xs text-muted-foreground">{lab.duration}m • Module {lab.moduleId}</div>
              </button>
            ))}
            <Button variant="ghost" size="sm" className="w-full" onClick={() => navigate('/labs')}>
              View All Labs →
            </Button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Tab Navigation */}
          <div className="border-b border-border/50 bg-card/30 px-4">
            <div className="flex items-center gap-2 h-12 overflow-x-auto">
              <TabButton active={activePanel === "alerts"} onClick={() => setActivePanel("alerts")} icon={Bell} label="Alerts" badge={metrics.activeAlerts} />
              <TabButton active={activePanel === "logs"} onClick={() => setActivePanel("logs")} icon={TerminalIcon} label="Logs" />
              <TabButton active={activePanel === "incidents"} onClick={() => setActivePanel("incidents")} icon={AlertCircle} label="Incidents" badge={metrics.openIncidents} />
              <TabButton active={activePanel === "compliance"} onClick={() => setActivePanel("compliance")} icon={Scale} label="Compliance" badge={legalNotices.filter(n => n.status === 'pending').length} />
              <TabButton active={activePanel === "lab"} onClick={() => setActivePanel("lab")} icon={Play} label="Labs" />
            </div>
          </div>

          {/* Panel Content */}
          <div className="flex-1 overflow-hidden flex">
            {/* Main Panel */}
            <div className="flex-1 overflow-y-auto p-4">
              {activePanel === "alerts" && (
                <AlertsPanel 
                  alerts={alerts}
                  slaTimers={slaTimers}
                  selectedAlert={selectedAlert}
                  onSelectAlert={setSelectedAlert}
                />
              )}
              
              {activePanel === "logs" && (
                <LogsPanel 
                  authLogs={authLogs}
                  networkLogs={networkLogs}
                />
              )}
              
              {activePanel === "incidents" && (
                <IncidentsPanel incidents={incidents} />
              )}
              
              {activePanel === "compliance" && (
                <CompliancePanel 
                  legalNotices={legalNotices}
                  complianceScore={metrics.complianceScore}
                />
              )}
              
              {activePanel === "lab" && (
                <LabsPanel 
                  labs={allLabs}
                  onStartLab={(labId) => setActiveLab(labId)}
                />
              )}
            </div>

            {/* Right Panel - Alert Details / Investigation */}
            {selectedAlert && activePanel === "alerts" && (
              <div className="w-96 border-l border-border/50 bg-card/30 p-4 overflow-y-auto">
                <AlertDetailPanel
                  alert={selectedAlert}
                  triageNotes={triageNotes}
                  onNotesChange={setTriageNotes}
                  onTriage={handleTriageSubmit}
                  onEscalate={handleEscalate}
                  onClose={() => setSelectedAlert(null)}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Manager Messages Panel */}
      {showMessagePanel && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-card border border-border rounded-xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-secondary/30">
              <h3 className="font-semibold">Messages</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowMessagePanel(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="max-h-96 overflow-y-auto p-4 space-y-3">
              {managerMessages.map(msg => (
                <div 
                  key={msg.id}
                  className={cn(
                    "p-4 rounded-lg border transition-colors cursor-pointer",
                    msg.isRead 
                      ? "bg-secondary/20 border-border/50" 
                      : "bg-warning/10 border-warning/30"
                  )}
                  onClick={() => acknowledgeMessage(msg.id)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-sm font-medium">{msg.from}</div>
                    <div className={cn(
                      "px-2 py-0.5 rounded text-xs font-medium",
                      msg.priority === 'critical' && "bg-destructive/20 text-destructive",
                      msg.priority === 'urgent' && "bg-warning/20 text-warning",
                      msg.priority === 'normal' && "bg-secondary text-muted-foreground"
                    )}>
                      {msg.priority}
                    </div>
                  </div>
                  <div className="text-sm font-medium mb-1">{msg.subject}</div>
                  <div className="text-sm text-muted-foreground">{msg.message}</div>
                  {msg.responseDeadline && (
                    <div className="mt-2 text-xs text-warning">
                      Response needed by: {msg.responseDeadline.toLocaleTimeString()}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ========== Sub-Components ==========

// Tab Button
const TabButton: React.FC<{
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  label: string;
  badge?: number;
}> = ({ active, onClick, icon: Icon, label, badge }) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap",
      active 
        ? "bg-primary text-primary-foreground" 
        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
    )}
  >
    <Icon className="w-4 h-4" />
    {label}
    {badge !== undefined && badge > 0 && (
      <span className={cn(
        "ml-1 px-1.5 py-0.5 rounded text-[10px] font-bold",
        active ? "bg-primary-foreground/20 text-primary-foreground" : "bg-warning/20 text-warning"
      )}>
        {badge}
      </span>
    )}
  </button>
);

// Metric Widget
const MetricWidget: React.FC<{
  icon: React.ElementType;
  label: string;
  value: number | string;
  color: "success" | "warning" | "destructive" | "primary";
  detail: string;
}> = ({ icon: Icon, label, value, color, detail }) => {
  const colorClasses = {
    success: "text-success",
    warning: "text-warning",
    destructive: "text-destructive",
    primary: "text-primary"
  };

  return (
    <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
      <div className="flex items-center gap-2 mb-1">
        <Icon className={cn("w-4 h-4", colorClasses[color])} />
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <div className={cn("text-xl font-bold", colorClasses[color])}>{value}</div>
      <div className="text-[10px] text-muted-foreground">{detail}</div>
    </div>
  );
};

// Alerts Panel
const AlertsPanel: React.FC<{
  alerts: SIEMAlert[];
  slaTimers: { alertId: string; remainingMinutes: number; isBreached: boolean }[];
  selectedAlert: SIEMAlert | null;
  onSelectAlert: (alert: SIEMAlert) => void;
}> = ({ alerts, slaTimers, selectedAlert, onSelectAlert }) => {
  const getSLATimer = (alertId: string) => slaTimers.find(t => t.alertId === alertId);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-semibold">Alert Queue</h2>
        <div className="text-sm text-muted-foreground">
          {alerts.filter(a => a.status === 'new').length} new • {alerts.filter(a => a.status === 'in_progress').length} in progress
        </div>
      </div>

      <div className="space-y-2">
        {alerts.map(alert => {
          const timer = getSLATimer(alert.id);
          return (
            <div
              key={alert.id}
              onClick={() => onSelectAlert(alert)}
              className={cn(
                "p-4 rounded-lg border cursor-pointer transition-all",
                selectedAlert?.id === alert.id 
                  ? "bg-primary/10 border-primary/50" 
                  : "bg-card hover:bg-card/80 border-border/50 hover:border-primary/30",
                alert.status === 'resolved' && "opacity-50"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <SeverityBadge severity={alert.severity} />
                    <StatusBadge status={alert.status} />
                    {timer?.isBreached && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-destructive/20 text-destructive">
                        SLA BREACH
                      </span>
                    )}
                  </div>
                  <h3 className="font-medium text-sm mb-1 truncate">{alert.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-1">{alert.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted-foreground">
                    {getRelativeTime(alert.timestamp)}
                  </div>
                  {timer && !timer.isBreached && (
                    <div className={cn(
                      "text-xs font-mono mt-1",
                      timer.remainingMinutes <= 5 ? "text-destructive" : "text-muted-foreground"
                    )}>
                      SLA: {timer.remainingMinutes}m
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                <span>Source: {alert.source}</span>
                {alert.hostname && <span>Host: {alert.hostname}</span>}
                {alert.username && <span>User: {alert.username}</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Alert Detail Panel
const AlertDetailPanel: React.FC<{
  alert: SIEMAlert;
  triageNotes: string;
  onNotesChange: (notes: string) => void;
  onTriage: (status: SIEMAlert['status']) => void;
  onEscalate: () => void;
  onClose: () => void;
}> = ({ alert, triageNotes, onNotesChange, onTriage, onEscalate, onClose }) => (
  <div className="space-y-4">
    <div className="flex items-center justify-between">
      <h3 className="font-semibold">Alert Investigation</h3>
      <Button variant="ghost" size="sm" onClick={onClose}>
        <X className="w-4 h-4" />
      </Button>
    </div>

    <div className="space-y-3">
      <div>
        <div className="text-xs text-muted-foreground mb-1">Alert Name</div>
        <div className="text-sm font-medium">{alert.name}</div>
      </div>
      <div>
        <div className="text-xs text-muted-foreground mb-1">Description</div>
        <div className="text-sm">{alert.description}</div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="text-xs text-muted-foreground mb-1">Severity</div>
          <SeverityBadge severity={alert.severity} />
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-1">Category</div>
          <div className="text-sm">{alert.category}</div>
        </div>
      </div>
      {alert.mitreAttackIds.length > 0 && (
        <div>
          <div className="text-xs text-muted-foreground mb-1">MITRE ATT&CK</div>
          <div className="flex flex-wrap gap-1">
            {alert.mitreAttackIds.map(id => (
              <span key={id} className="px-2 py-0.5 rounded text-xs bg-secondary">{id}</span>
            ))}
          </div>
        </div>
      )}
      {alert.iocIndicators.length > 0 && (
        <div>
          <div className="text-xs text-muted-foreground mb-1">IOC Indicators</div>
          <div className="space-y-1">
            {alert.iocIndicators.slice(0, 3).map((ioc, i) => (
              <div key={i} className="text-xs font-mono bg-secondary/50 px-2 py-1 rounded truncate">{ioc}</div>
            ))}
          </div>
        </div>
      )}
    </div>

    <div>
      <div className="text-xs text-muted-foreground mb-2">Triage Notes</div>
      <textarea
        value={triageNotes}
        onChange={(e) => onNotesChange(e.target.value)}
        placeholder="Document your investigation findings..."
        className="w-full h-24 px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>

    <div className="space-y-2">
      <div className="text-xs text-muted-foreground">Triage Decision</div>
      <div className="grid grid-cols-2 gap-2">
        <Button size="sm" variant="outline" className="border-success/30 text-success hover:bg-success/10" onClick={() => onTriage('false_positive')}>
          False Positive
        </Button>
        <Button size="sm" variant="outline" className="border-warning/30 text-warning hover:bg-warning/10" onClick={() => onTriage('in_progress')}>
          Investigate
        </Button>
        <Button size="sm" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10" onClick={() => onTriage('resolved')}>
          Resolved
        </Button>
        <Button size="sm" className="bg-destructive text-destructive-foreground" onClick={onEscalate}>
          Escalate
        </Button>
      </div>
    </div>
  </div>
);

// Logs Panel
const LogsPanel: React.FC<{
  authLogs: any[];
  networkLogs: any[];
}> = ({ authLogs, networkLogs }) => {
  const [logType, setLogType] = useState<"auth" | "network">("auth");

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-semibold">Log Viewer</h2>
        <div className="flex gap-2">
          <Button 
            size="sm" 
            variant={logType === "auth" ? "default" : "outline"}
            onClick={() => setLogType("auth")}
          >
            <UserCheck className="w-4 h-4 mr-1" />
            Auth
          </Button>
          <Button 
            size="sm" 
            variant={logType === "network" ? "default" : "outline"}
            onClick={() => setLogType("network")}
          >
            <Network className="w-4 h-4 mr-1" />
            Network
          </Button>
        </div>
      </div>

      <Terminal title={logType === "auth" ? "auth-logs" : "network-logs"} className="max-h-[500px] overflow-y-auto">
        <div className="space-y-1 text-xs font-mono">
          {logType === "auth" && authLogs.slice(0, 20).map((log, i) => (
            <div key={i} className={cn(
              "px-2 py-1 rounded",
              log.isAnomalous ? "bg-destructive/10 text-destructive" : ""
            )}>
              <span className="text-muted-foreground">[{log.timestamp.toLocaleTimeString()}]</span>
              {" "}
              <span className={log.result === 'failure' ? "text-destructive" : "text-success"}>
                {log.eventType}
              </span>
              {" "}
              <span>user={log.username}</span>
              {" "}
              <span className="text-muted-foreground">src={log.sourceIP}</span>
              {log.reason && <span className="text-warning"> reason="{log.reason}"</span>}
            </div>
          ))}
          {logType === "network" && networkLogs.slice(0, 20).map((log, i) => (
            <div key={i} className={cn(
              "px-2 py-1 rounded",
              log.category === 'malicious' ? "bg-destructive/10 text-destructive" :
              log.category === 'suspicious' ? "bg-warning/10 text-warning" : ""
            )}>
              <span className="text-muted-foreground">[{log.timestamp.toLocaleTimeString()}]</span>
              {" "}
              <span>{log.sourceIP}</span>
              <span className="text-muted-foreground">:{log.sourcePort}</span>
              {" → "}
              <span>{log.destIP}</span>
              <span className="text-muted-foreground">:{log.destPort}</span>
              {" "}
              <span className={log.action === 'deny' ? "text-destructive" : "text-success"}>
                [{log.action}]
              </span>
              {log.threatIndicator && <span className="text-destructive"> ⚠ {log.threatIndicator}</span>}
            </div>
          ))}
        </div>
      </Terminal>
    </div>
  );
};

// Incidents Panel
const IncidentsPanel: React.FC<{ incidents: any[] }> = ({ incidents }) => (
  <div className="space-y-4">
    <div className="flex items-center justify-between">
      <h2 className="font-display font-semibold">Incident Board</h2>
      <div className="text-sm text-muted-foreground">
        {incidents.filter(i => i.status !== 'closed').length} open incidents
      </div>
    </div>

    <div className="space-y-3">
      {incidents.map(incident => (
        <div key={incident.id} className="p-4 rounded-lg bg-card border border-border/50">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <SeverityBadge severity={incident.severity} />
              <span className="text-xs text-muted-foreground">{incident.id}</span>
            </div>
            <span className={cn(
              "px-2 py-0.5 rounded text-xs font-medium",
              incident.status === 'closed' && "bg-success/20 text-success",
              incident.status === 'analyzing' && "bg-warning/20 text-warning",
              incident.status === 'containing' && "bg-primary/20 text-primary",
              incident.status === 'detected' && "bg-destructive/20 text-destructive"
            )}>
              {incident.status}
            </span>
          </div>
          <h3 className="font-medium text-sm mb-1">{incident.title}</h3>
          <p className="text-xs text-muted-foreground mb-2">{incident.description}</p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>Category: {incident.category}</span>
            <span>Assets: {incident.affectedAssets.length}</span>
            {incident.isCertInReportable && (
              <span className="text-destructive font-medium">CERT-In Reportable</span>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Compliance Panel - Enhanced with GRC tools
const CompliancePanel: React.FC<{
  legalNotices: any[];
  complianceScore: number;
}> = ({ legalNotices, complianceScore }) => {
  const certInNotice = legalNotices.find(n => n.type === 'cert_in');
  const dpdpNotice = legalNotices.find(n => n.type === 'dpdp');
  
  // Calculate CERT-In timer
  const getCertInTimer = () => {
    if (!certInNotice) return null;
    const now = new Date();
    const deadline = new Date(certInNotice.deadline);
    const remainingMs = deadline.getTime() - now.getTime();
    const remainingMinutes = Math.max(0, Math.floor(remainingMs / 60000));
    const hours = Math.floor(remainingMinutes / 60);
    const minutes = remainingMinutes % 60;
    return { hours, minutes, isUrgent: remainingMinutes < 60, isCritical: remainingMinutes < 30 };
  };
  
  const timer = getCertInTimer();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-semibold">Compliance & Legal</h2>
        <div className={cn(
          "text-sm font-medium",
          complianceScore >= 90 ? "text-success" : complianceScore >= 70 ? "text-warning" : "text-destructive"
        )}>
          Score: {complianceScore}%
        </div>
      </div>

      {/* CERT-In Timer Widget */}
      {certInNotice && timer && (
        <div className={cn(
          "p-4 rounded-xl border-2",
          timer.isCritical ? "bg-destructive/10 border-destructive animate-pulse" :
          timer.isUrgent ? "bg-warning/10 border-warning" :
          "bg-card border-primary/30"
        )}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Scale className={cn("w-5 h-5", timer.isCritical ? "text-destructive" : "text-primary")} />
              <span className="font-semibold">CERT-In 6-Hour Deadline</span>
            </div>
            <div className={cn(
              "px-3 py-1 rounded-lg font-mono font-bold",
              timer.isCritical ? "bg-destructive text-destructive-foreground" :
              timer.isUrgent ? "bg-warning text-warning-foreground" :
              "bg-primary/20 text-primary"
            )}>
              {timer.hours}h {timer.minutes}m
            </div>
          </div>
          <p className="text-xs text-muted-foreground mb-2">
            CERT-In Directions 2022 require incident reporting within 6 hours. Non-compliance: Up to ₹1 Crore penalty.
          </p>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
              <div 
                className={cn("h-full", timer.isCritical ? "bg-destructive" : "bg-success")}
                style={{ width: `${(certInNotice.submittedDocuments.length / certInNotice.requiredDocuments.length) * 100}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground">
              {certInNotice.submittedDocuments.length}/{certInNotice.requiredDocuments.length} docs
            </span>
          </div>
        </div>
      )}

      {/* Framework Compliance Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { name: 'ISO 27001', score: 87 },
          { name: 'NIST CSF', score: 82 },
          { name: 'PCI-DSS', score: 91 },
          { name: 'DPDP 2023', score: 68 }
        ].map(fw => (
          <div key={fw.name} className="p-3 rounded-lg border border-border/50 bg-card/50">
            <div className="text-xs text-muted-foreground mb-1">{fw.name}</div>
            <div className={cn(
              "text-lg font-bold",
              fw.score >= 80 ? "text-success" : fw.score >= 60 ? "text-warning" : "text-destructive"
            )}>
              {fw.score}%
            </div>
          </div>
        ))}
      </div>

      {/* Legal Notices */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">Active Notices</h3>
        {legalNotices.map(notice => (
          <div key={notice.id} className={cn(
            "p-4 rounded-lg border",
            notice.status === 'overdue' ? "bg-destructive/10 border-destructive/30" :
            notice.status === 'pending' ? "bg-warning/10 border-warning/30" :
            notice.status === 'submitted' ? "bg-success/10 border-success/30" :
            "bg-card border-border/50"
          )}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={cn(
                  "px-2 py-0.5 rounded text-xs font-medium uppercase",
                  notice.type === 'cert_in' && "bg-destructive/20 text-destructive",
                  notice.type === 'dpdp' && "bg-warning/20 text-warning",
                  notice.type === 'internal_audit' && "bg-primary/20 text-primary"
                )}>
                  {notice.type.replace('_', ' ')}
                </span>
                <span className="text-xs text-muted-foreground">{notice.id}</span>
              </div>
              <span className={cn(
                "px-2 py-0.5 rounded text-xs font-medium",
                notice.status === 'pending' && "bg-warning/20 text-warning",
                notice.status === 'overdue' && "bg-destructive/20 text-destructive",
                notice.status === 'submitted' && "bg-success/20 text-success",
                notice.status === 'in_progress' && "bg-primary/20 text-primary"
              )}>
                {notice.status}
              </span>
            </div>
            <h3 className="font-medium text-sm mb-1">{notice.title}</h3>
            <p className="text-xs text-muted-foreground mb-2">{notice.description}</p>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">
                Deadline: {notice.deadline.toLocaleString()}
              </span>
              <span>
                Docs: {notice.submittedDocuments.length}/{notice.requiredDocuments.length}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Labs Panel
const LabsPanel: React.FC<{
  labs: any[];
  onStartLab: (labId: string) => void;
}> = ({ labs, onStartLab }) => (
  <div className="space-y-4">
    <div className="flex items-center justify-between">
      <h2 className="font-display font-semibold">Training Labs</h2>
      <div className="text-sm text-muted-foreground">
        {labs.length} available
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {labs.map(lab => (
        <button
          key={lab.id}
          onClick={() => onStartLab(lab.id)}
          className="text-left p-4 rounded-lg bg-card border border-border/50 hover:border-primary/30 transition-all group"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className={cn(
              "px-2 py-0.5 rounded text-xs font-medium",
              lab.difficulty === 'beginner' && "bg-success/20 text-success",
              lab.difficulty === 'intermediate' && "bg-warning/20 text-warning",
              lab.difficulty === 'advanced' && "bg-destructive/20 text-destructive"
            )}>
              {lab.difficulty}
            </span>
            <span className="text-xs text-muted-foreground">Module {lab.moduleId}</span>
          </div>
          <h3 className="font-medium text-sm mb-1 group-hover:text-primary transition-colors">{lab.title}</h3>
          <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{lab.description}</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {lab.duration}m
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle className="w-3 h-3" />
              {lab.steps.length} steps
            </span>
          </div>
        </button>
      ))}
    </div>
  </div>
);

// Helper Components
const SeverityBadge: React.FC<{ severity: string }> = ({ severity }) => {
  const classes = {
    critical: "bg-destructive/20 text-destructive border-destructive/30",
    high: "bg-warning/20 text-warning border-warning/30",
    medium: "bg-primary/20 text-primary border-primary/30",
    low: "bg-secondary text-muted-foreground border-border/50"
  };

  return (
    <span className={cn("px-1.5 py-0.5 rounded text-[10px] font-bold uppercase border", classes[severity as keyof typeof classes])}>
      {severity}
    </span>
  );
};

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const classes = {
    new: "bg-primary/20 text-primary",
    in_progress: "bg-warning/20 text-warning",
    escalated: "bg-destructive/20 text-destructive",
    resolved: "bg-success/20 text-success",
    false_positive: "bg-secondary text-muted-foreground"
  };

  return (
    <span className={cn("px-1.5 py-0.5 rounded text-[10px] font-medium", classes[status as keyof typeof classes])}>
      {status.replace('_', ' ')}
    </span>
  );
};

function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${Math.floor(diffHours / 24)}d ago`;
}

export default CyberRange;
