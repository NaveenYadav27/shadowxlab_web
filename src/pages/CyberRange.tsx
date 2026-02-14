// SHADOWXLAB SOC Control Room - Course-Gated Access
// Access requires SOC course enrollment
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
  ArrowLeft, AlertCircle, Scale, UserCheck, HardDrive, Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSimulation } from "@/simulation/state/SimulationContext";
import type { SIEMAlert } from "@/simulation/data/logs";
import { allLabs, getLabsByModule } from "@/simulation/labs/labDefinitions";
import { LabEngine } from "@/simulation/labs/LabEngine";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GlowOrb } from "@/components/ui/CyberGrid";
import { Link } from "react-router-dom";

const CyberRange = () => {
  const navigate = useNavigate();
  const { state, dispatch, triageAlert, escalateAlert, acknowledgeMessage } = useSimulation();
  const { isAdmin } = useAuth();
  const { isEnrolledIn, loading: enrollmentLoading } = useCourseEnrollment();
  
  const [activePanel, setActivePanel] = useState<"alerts" | "logs" | "incidents" | "compliance" | "lab">("alerts");
  const [selectedAlert, setSelectedAlert] = useState<SIEMAlert | null>(null);
  const [triageNotes, setTriageNotes] = useState("");
  const [activeLab, setActiveLab] = useState<string | null>(null);
  const [showMessagePanel, setShowMessagePanel] = useState(false);

  // Course access check - SOC course required
  const hasSOCAccess = isAdmin || isEnrolledIn('soc');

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

  // Loading state
  if (enrollmentLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Access Denied - Not enrolled in SOC course
  if (!hasSOCAccess) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          <section className="relative py-12 overflow-hidden">
            <CyberGrid className="absolute inset-0" />
            <GlowOrb className="top-0 right-1/4" size="lg" />

            <div className="container mx-auto px-4 relative z-10">
              <div className="max-w-2xl mx-auto text-center">
                <div className="w-20 h-20 rounded-full bg-warning/10 border border-warning/30 mx-auto mb-6 flex items-center justify-center">
                  <Lock className="w-10 h-10 text-warning" />
                </div>
                
                <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
                  SOC Cyber Range
                </h1>
                <p className="text-lg text-muted-foreground mb-6">
                  Access to the Cyber Range requires enrollment in the 
                  <span className="text-primary font-medium"> SOC Launchpad</span> course.
                </p>
                
                <div className="p-6 rounded-xl bg-card/50 border border-border/50 mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className="w-6 h-6 text-primary" />
                    <h3 className="font-semibold">Cyber Range Features</h3>
                  </div>
                  <ul className="text-left text-sm text-muted-foreground space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Real-time SIEM Alert Triage
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Log Analysis (Auth, Network, System)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Incident Response Workflows
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Compliance & Legal Notice Handling
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link to="/curriculum">
                    <Button variant="outline" className="border-primary/30">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      View Curriculum
                    </Button>
                  </Link>
                  <Link to="/dashboard">
                    <Button className="bg-primary text-primary-foreground">
                      Request Access
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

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
              <span className="text-xs bg-success/20 text-success px-2 py-0.5 rounded-full">Enrolled</span>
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
                  : "bg-card/50 border-border/50 hover:border-primary/30",
                alert.severity === 'critical' && "border-l-4 border-l-destructive",
                alert.severity === 'high' && "border-l-4 border-l-warning"
              )}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "px-2 py-0.5 rounded text-xs font-medium uppercase",
                    alert.severity === 'critical' && "bg-destructive/20 text-destructive",
                    alert.severity === 'high' && "bg-warning/20 text-warning",
                    alert.severity === 'medium' && "bg-info/20 text-info",
                    alert.severity === 'low' && "bg-secondary text-muted-foreground"
                  )}>
                    {alert.severity}
                  </span>
                  <span className={cn(
                    "px-2 py-0.5 rounded text-xs capitalize",
                    alert.status === 'new' && "bg-primary/20 text-primary",
                    alert.status === 'in_progress' && "bg-warning/20 text-warning",
                    alert.status === 'resolved' && "bg-success/20 text-success"
                  )}>
                    {alert.status}
                  </span>
                </div>
                {timer && (
                  <span className={cn(
                    "font-mono text-xs",
                    timer.isBreached ? "text-destructive" : "text-muted-foreground"
                  )}>
                    {timer.isBreached ? "BREACHED" : `${timer.remainingMinutes}m`}
                  </span>
                )}
              </div>
              <div className="font-medium mb-1">{alert.name}</div>
              <div className="text-sm text-muted-foreground">{alert.source}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Logs Panel
const LogsPanel: React.FC<{
  authLogs: any[];
  networkLogs: any[];
}> = ({ authLogs, networkLogs }) => (
  <div className="space-y-6">
    <div>
      <h3 className="font-semibold mb-3">Authentication Logs</h3>
      <Terminal className="max-h-48 overflow-y-auto">
        {authLogs.slice(0, 10).map((log, i) => (
          <TerminalLine 
            key={i} 
            prompt={log.outcome === 'failure' ? '✗' : '✓'}
            command={`[${log.timestamp}] ${log.user} - ${log.action} (${log.outcome})`}
          />
        ))}
      </Terminal>
    </div>
    <div>
      <h3 className="font-semibold mb-3">Network Logs</h3>
      <Terminal className="max-h-48 overflow-y-auto">
        {networkLogs.slice(0, 10).map((log, i) => (
          <TerminalLine 
            key={i}
            prompt={log.action === 'DENY' ? '⛔' : '→'}
            command={`[${log.timestamp}] ${log.srcIP}:${log.srcPort} → ${log.dstIP}:${log.dstPort} (${log.action})`}
          />
        ))}
      </Terminal>
    </div>
  </div>
);

// Incidents Panel
const IncidentsPanel: React.FC<{ incidents: any[] }> = ({ incidents }) => (
  <div className="space-y-4">
    <h2 className="font-display font-semibold">Active Incidents</h2>
    {incidents.length === 0 ? (
      <div className="text-center py-8 text-muted-foreground">
        <Shield className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No active incidents</p>
      </div>
    ) : (
      <div className="space-y-3">
        {incidents.map(incident => (
          <div key={incident.id} className="p-4 rounded-lg bg-card/50 border border-border/50">
            <div className="flex items-start justify-between mb-2">
              <div className="font-medium">{incident.title}</div>
              <span className={cn(
                "px-2 py-0.5 rounded text-xs",
                incident.status === 'open' && "bg-destructive/20 text-destructive",
                incident.status === 'investigating' && "bg-warning/20 text-warning",
                incident.status === 'contained' && "bg-success/20 text-success"
              )}>
                {incident.status}
              </span>
            </div>
            <div className="text-sm text-muted-foreground">{incident.description}</div>
          </div>
        ))}
      </div>
    )}
  </div>
);

// Compliance Panel
const CompliancePanel: React.FC<{ legalNotices: any[]; complianceScore: number }> = ({ legalNotices, complianceScore }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="font-display font-semibold">Compliance & Legal</h2>
      <div className={cn(
        "px-3 py-1 rounded-lg text-sm font-medium",
        complianceScore >= 90 ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
      )}>
        {complianceScore}% Compliant
      </div>
    </div>
    
    <div className="space-y-3">
      {legalNotices.map(notice => (
        <div key={notice.id} className={cn(
          "p-4 rounded-lg border",
          notice.status === 'pending' ? "bg-warning/10 border-warning/30" : "bg-card/50 border-border/50"
        )}>
          <div className="flex items-start justify-between mb-2">
            <div className="font-medium">{notice.type}</div>
            <span className={cn(
              "px-2 py-0.5 rounded text-xs",
              notice.status === 'pending' && "bg-warning/20 text-warning",
              notice.status === 'submitted' && "bg-success/20 text-success"
            )}>
              {notice.status}
            </span>
          </div>
          <div className="text-sm text-muted-foreground">{notice.description}</div>
          {notice.deadline && (
            <div className="mt-2 text-xs text-warning">
              Deadline: {notice.deadline.toLocaleDateString()}
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
);

// Labs Panel - Real-World Scenario Categories
const scenarioCategories = [
  {
    id: 'threat-detection',
    title: 'Threat Detection & Triage',
    icon: AlertTriangle,
    color: 'text-destructive',
    bgColor: 'bg-destructive/10 border-destructive/20',
    description: 'Live alert queues, SIEM triage, and false positive elimination under SLA pressure.',
    realWorldContext: 'Day 1 SOC shift — you inherit a queue of 47 alerts. Clock is ticking.',
    moduleRange: [7, 8, 9, 10, 11, 12],
    tags: ['triage', 'siem', 'alerts', 'detection', 'l1-skills'],
  },
  {
    id: 'incident-response',
    title: 'Incident Response & Containment',
    icon: Shield,
    color: 'text-warning',
    bgColor: 'bg-warning/10 border-warning/20',
    description: 'End-to-end IR workflows: detect, contain, eradicate, recover, and document.',
    realWorldContext: 'Ransomware hit the finance server at 2 AM. You are the first responder.',
    moduleRange: [13, 14, 15, 16, 17],
    tags: ['incident', 'response', 'containment', 'forensics', 'playbook'],
  },
  {
    id: 'foundation-ops',
    title: 'SOC Foundation & Operations',
    icon: Monitor,
    color: 'text-primary',
    bgColor: 'bg-primary/10 border-primary/20',
    description: 'Company onboarding, asset discovery, network mapping, and security control identification.',
    realWorldContext: 'Your first week as SOC L1 — understand the environment before you defend it.',
    moduleRange: [1, 2, 3, 4, 5, 6],
    tags: ['foundation', 'onboarding', 'assets', 'network', 'controls'],
  },
  {
    id: 'log-analysis',
    title: 'Log Analysis & Evidence Collection',
    icon: Database,
    color: 'text-info',
    bgColor: 'bg-info/10 border-info/20',
    description: 'Parse auth logs, network traffic, endpoint telemetry — build timelines from raw evidence.',
    realWorldContext: 'Legal wants a forensic timeline by EOD. All you have are 6 log sources.',
    moduleRange: [6, 9, 10, 11],
    tags: ['logs', 'evidence', 'timeline', 'analysis', 'forensics'],
  },
  {
    id: 'compliance-grc',
    title: 'Compliance & Regulatory Response',
    icon: Scale,
    color: 'text-success',
    bgColor: 'bg-success/10 border-success/20',
    description: 'CERT-In 6-hour reporting, DPDP Act compliance, ISO 27001 audit evidence preparation.',
    realWorldContext: 'Breach confirmed. CERT-In wants your report in 6 hours. DPDP clock starts now.',
    moduleRange: [15, 16, 17, 18, 19],
    tags: ['compliance', 'legal', 'cert-in', 'dpdp', 'iso27001', 'grc'],
  },
  {
    id: 'soc-readiness',
    title: 'Full SOC Readiness & Stress Testing',
    icon: Activity,
    color: 'text-accent-foreground',
    bgColor: 'bg-accent/30 border-accent/30',
    description: 'Near-production SOC shifts with noise, pressure, conflicting priorities, and real consequences.',
    realWorldContext: '8-hour simulated shift. Multiple incidents. Stakeholder pressure. No hand-holding.',
    moduleRange: [18, 19],
    tags: ['readiness', 'stress', 'shift', 'production', 'workday'],
  },
];

const difficultyConfig = {
  beginner: { label: 'Foundation', color: 'bg-primary/20 text-primary', order: 0 },
  intermediate: { label: 'Operational', color: 'bg-warning/20 text-warning', order: 1 },
  advanced: { label: 'Pressure', color: 'bg-destructive/20 text-destructive', order: 2 },
};

const LabsPanel: React.FC<{ labs: any[]; onStartLab: (id: string) => void }> = ({ labs, onStartLab }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');

  // Only SOC labs (moduleId 1-99)
  const socLabs = labs.filter((l: any) => l.moduleId >= 1 && l.moduleId <= 99);

  const getLabsForCategory = (cat: typeof scenarioCategories[0]) => {
    return socLabs.filter((lab: any) => {
      const moduleMatch = cat.moduleRange.includes(lab.moduleId);
      const tagMatch = lab.tags?.some((t: string) => cat.tags.includes(t));
      return moduleMatch || tagMatch;
    });
  };

  const filteredCategories = activeCategory === 'all'
    ? scenarioCategories
    : scenarioCategories.filter(c => c.id === activeCategory);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="font-display text-xl font-bold mb-1">Cyber Range — Live Scenario Labs</h2>
        <p className="text-sm text-muted-foreground">
          Real-world incident scenarios. Every lab mirrors an actual SOC task — triage, investigate, contain, report.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveCategory('all')}
          className={cn(
            "px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
            activeCategory === 'all'
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-secondary/30 text-muted-foreground border-border/50 hover:border-primary/30"
          )}
        >
          All Scenarios ({socLabs.length})
        </button>
        {scenarioCategories.map(cat => {
          const count = getLabsForCategory(cat).length;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id === activeCategory ? 'all' : cat.id)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5",
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-secondary/30 text-muted-foreground border-border/50 hover:border-primary/30"
              )}
            >
              <cat.icon className="w-3 h-3" />
              {cat.title.split(' & ')[0]} ({count})
            </button>
          );
        })}
      </div>

      {/* Difficulty Filter */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">Difficulty:</span>
        {['all', 'beginner', 'intermediate', 'advanced'].map(d => (
          <button
            key={d}
            onClick={() => setDifficultyFilter(d)}
            className={cn(
              "px-2.5 py-1 rounded text-xs font-medium transition-colors",
              difficultyFilter === d
                ? "bg-primary/20 text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {d === 'all' ? 'All' : difficultyConfig[d as keyof typeof difficultyConfig]?.label || d}
          </button>
        ))}
      </div>

      {/* Scenario Sections */}
      {filteredCategories.map(cat => {
        let catLabs = getLabsForCategory(cat);
        if (difficultyFilter !== 'all') {
          catLabs = catLabs.filter((l: any) => l.difficulty === difficultyFilter);
        }
        if (catLabs.length === 0) return null;

        return (
          <div key={cat.id} className="space-y-3">
            {/* Category Header */}
            <div className={cn("p-4 rounded-xl border", cat.bgColor)}>
              <div className="flex items-start gap-3">
                <div className={cn("p-2 rounded-lg bg-background/50")}>
                  <cat.icon className={cn("w-5 h-5", cat.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-semibold text-base">{cat.title}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{cat.description}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-background/60 text-xs font-mono text-muted-foreground border border-border/30">
                      <Eye className="w-3 h-3 text-primary/70" />
                      {cat.realWorldContext}
                    </span>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {catLabs.length} lab{catLabs.length !== 1 ? 's' : ''}
                </span>
              </div>
            </div>

            {/* Labs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 pl-2">
              {catLabs.map((lab: any) => {
                const diff = difficultyConfig[lab.difficulty as keyof typeof difficultyConfig];
                return (
                  <button
                    key={lab.id}
                    onClick={() => onStartLab(lab.id)}
                    className="group p-4 rounded-xl bg-card/50 border border-border/50 hover:border-primary/40 hover:bg-card/80 transition-all text-left"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <Play className="w-3.5 h-3.5 text-primary" />
                        </div>
                        <div>
                          <div className="text-sm font-medium leading-tight group-hover:text-primary transition-colors">
                            {lab.title}
                          </div>
                          <div className="text-[10px] text-muted-foreground mt-0.5">
                            Module {lab.moduleId}
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
                      {lab.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={cn("px-2 py-0.5 rounded text-[10px] font-medium", diff?.color || 'bg-secondary text-muted-foreground')}>
                          {diff?.label || lab.difficulty}
                        </span>
                        <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5" />
                          {lab.duration}m
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Stats Footer */}
      <div className="mt-6 p-4 rounded-xl bg-secondary/20 border border-border/30">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-xl font-bold text-primary">{socLabs.length}</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Total Labs</div>
          </div>
          <div>
            <div className="text-xl font-bold text-primary">{scenarioCategories.length}</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Scenario Types</div>
          </div>
          <div>
            <div className="text-xl font-bold text-primary">19</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Modules Covered</div>
          </div>
          <div>
            <div className="text-xl font-bold text-primary">
              {Math.round(socLabs.reduce((acc: number, l: any) => acc + (l.duration || 0), 0) / 60)}h+
            </div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Total Lab Time</div>
          </div>
        </div>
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
      <h3 className="font-semibold">Alert Details</h3>
      <Button variant="ghost" size="sm" onClick={onClose}>
        <X className="w-4 h-4" />
      </Button>
    </div>
    
    <div className="space-y-3">
    <div>
        <div className="text-xs text-muted-foreground">Name</div>
        <div className="font-medium">{alert.name}</div>
      </div>
      <div>
        <div className="text-xs text-muted-foreground">Source</div>
        <div>{alert.source}</div>
      </div>
      <div>
        <div className="text-xs text-muted-foreground">Description</div>
        <div className="text-sm">{alert.description}</div>
      </div>
      <div>
        <div className="text-xs text-muted-foreground mb-2">Triage Notes</div>
        <textarea
          value={triageNotes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder="Add investigation notes..."
          className="w-full p-3 rounded-lg bg-secondary/30 border border-border/50 text-sm resize-none"
          rows={3}
        />
      </div>
    </div>
    
    <div className="grid grid-cols-2 gap-2">
      <Button variant="outline" size="sm" onClick={() => onTriage('in_progress')}>
        Investigate
      </Button>
      <Button variant="outline" size="sm" onClick={() => onTriage('resolved')}>
        Resolve
      </Button>
      <Button variant="destructive" size="sm" onClick={onEscalate} className="col-span-2">
        Escalate to L2
      </Button>
    </div>
  </div>
);

export default CyberRange;