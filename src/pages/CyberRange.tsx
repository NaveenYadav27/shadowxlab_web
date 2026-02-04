import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Terminal, TerminalLine } from "@/components/ui/Terminal";
import { AlertInvestigator, exampleAlert } from "@/components/simulation/AlertInvestigator";
import { Button } from "@/components/ui/button";
import { 
  Shield, Monitor, Database, Activity, Bell, 
  Users, AlertTriangle, CheckCircle, Clock,
  TrendingUp, Lock, Zap, ChevronRight, Play
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useSimulation } from "@/simulation/state/SimulationContext";
import { allLabs } from "@/simulation/labs/labDefinitions";

const CyberRange = () => {
  const navigate = useNavigate();
  const { state } = useSimulation();
  const [activeTab, setActiveTab] = useState<"dashboard" | "investigate" | "labs">("dashboard");
  const [selectedAlert, setSelectedAlert] = useState<number | null>(null);

  // Use real alerts from simulation state
  const simulationAlerts = state.alerts.slice(0, 5).map((alert, index) => ({
    id: index + 1,
    severity: alert.severity === 'critical' ? 'high' as const : alert.severity,
    title: alert.name,
    source: alert.source,
    time: getRelativeTime(alert.timestamp)
  }));

  // Fallback if no alerts
  const alerts = simulationAlerts.length > 0 ? simulationAlerts : [
    { id: 1, severity: "high" as const, title: "Suspicious PowerShell Activity", source: "EDR-001", time: "2 min ago" },
    { id: 2, severity: "medium" as const, title: "Multiple Failed Login Attempts", source: "SIEM-AUTH", time: "5 min ago" },
    { id: 3, severity: "low" as const, title: "Unusual DNS Query Pattern", source: "DNS-MON", time: "8 min ago" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="relative py-12 overflow-hidden">
          <CyberGrid className="absolute inset-0" animated />
          <GlowOrb className="top-0 left-1/4" size="lg" />
          <GlowOrb className="bottom-0 right-1/4" size="md" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm text-primary font-medium">Visual Cyber Range Active</span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
                SOC <span className="text-primary text-glow">Command Center</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                Experience a fully visual Security Operations Center. Monitor threats, analyze alerts, 
                and respond to incidents in our immersive cyber range simulation.
              </p>

              {/* Tab Navigation */}
              <div className="flex justify-center gap-2 mb-8">
                <TabButton 
                  active={activeTab === "dashboard"} 
                  onClick={() => setActiveTab("dashboard")}
                  icon={Monitor}
                  label="Dashboard"
                />
                <TabButton 
                  active={activeTab === "investigate"} 
                  onClick={() => setActiveTab("investigate")}
                  icon={AlertTriangle}
                  label="Investigate"
                />
                <TabButton 
                  active={activeTab === "labs"} 
                  onClick={() => setActiveTab("labs")}
                  icon={Play}
                  label="Labs"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Based on Tab */}
        {activeTab === "dashboard" && (
          <section className="py-8 relative">
            <div className="container mx-auto px-4">
              {/* Dashboard using real metrics */}
              <div className="max-w-6xl mx-auto border-glow rounded-2xl bg-card/50 backdrop-blur-sm overflow-hidden">
                {/* Dashboard Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-border/50 bg-secondary/30">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Shield className="w-6 h-6 text-primary" />
                      <span className="font-display font-semibold">SHADOWXLAB SOC</span>
                    </div>
                    <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-2 h-2 rounded-full bg-success" />
                      <span>All Systems Operational</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span className="font-mono">{state.currentTime.toLocaleTimeString('en-IN')}</span>
                  </div>
                </div>

                {/* Dashboard Body */}
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <MetricCard 
                      icon={AlertTriangle} 
                      label="Active Alerts" 
                      value={String(state.metrics.activeAlerts)} 
                      trend={`${state.metrics.criticalAlerts} critical`} 
                      color="warning" 
                    />
                    <MetricCard 
                      icon={CheckCircle} 
                      label="Resolved Today" 
                      value={String(state.metrics.resolvedToday)} 
                      trend="+8" 
                      color="success" 
                    />
                    <MetricCard 
                      icon={Clock} 
                      label="Avg MTTR" 
                      value={`${state.metrics.averageMTTR}m`} 
                      trend="-5m" 
                      color="info" 
                    />
                    <MetricCard 
                      icon={TrendingUp} 
                      label="SLA Met" 
                      value={`${state.metrics.slaCompliance}%`} 
                      trend="+0.4%" 
                      color="success" 
                    />
                  </div>

                  {/* Additional metrics row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                      <div className="text-xs text-muted-foreground mb-1">Identity Risk Score</div>
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "text-2xl font-bold",
                          state.metrics.identityRiskScore >= 70 ? "text-destructive" :
                          state.metrics.identityRiskScore >= 40 ? "text-warning" : "text-success"
                        )}>
                          {state.metrics.identityRiskScore}
                        </div>
                        <div className="text-xs text-muted-foreground">/100</div>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                      <div className="text-xs text-muted-foreground mb-1">Compliance Score</div>
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "text-2xl font-bold",
                          state.metrics.complianceScore >= 90 ? "text-success" :
                          state.metrics.complianceScore >= 70 ? "text-warning" : "text-destructive"
                        )}>
                          {state.metrics.complianceScore}%
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                      <div className="text-xs text-muted-foreground mb-1">Open Incidents</div>
                      <div className="flex items-center gap-2">
                        <div className="text-2xl font-bold text-warning">
                          {state.metrics.openIncidents}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Alert Queue Preview */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="rounded-xl bg-background/50 border border-border/50 overflow-hidden">
                      <div className="px-4 py-3 border-b border-border/50 flex items-center justify-between">
                        <h3 className="font-display font-semibold text-sm flex items-center gap-2">
                          <Bell className="w-4 h-4 text-primary" />
                          Alert Queue
                        </h3>
                        <button 
                          className="text-xs text-primary hover:text-primary/80"
                          onClick={() => setActiveTab("investigate")}
                        >
                          View All →
                        </button>
                      </div>
                      <div className="p-4 space-y-3">
                        {alerts.slice(0, 3).map((alert) => (
                          <AlertItem 
                            key={alert.id}
                            {...alert}
                            onClick={() => {
                              setSelectedAlert(alert.id);
                              setActiveTab("investigate");
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl bg-background/50 border border-border/50 overflow-hidden">
                      <div className="px-4 py-3 border-b border-border/50">
                        <h3 className="font-display font-semibold text-sm flex items-center gap-2">
                          <Activity className="w-4 h-4 text-primary" />
                          Live Activity Feed
                        </h3>
                      </div>
                      <div className="p-4">
                        <Terminal title="activity-stream" className="text-xs">
                          <div className="space-y-1">
                            {state.authLogs.slice(0, 5).map((log, i) => (
                              <TerminalLine 
                                key={i}
                                output={`[${log.timestamp.toLocaleTimeString()}] ${log.eventType} - ${log.username} from ${log.sourceIP}`} 
                              />
                            ))}
                          </div>
                        </Terminal>
                      </div>
                    </div>
                  </div>

                  {/* Manager Messages */}
                  {state.managerMessages.length > 0 && (
                    <div className="mt-6 p-4 rounded-xl bg-warning/10 border border-warning/30">
                      <div className="flex items-start gap-3">
                        <Users className="w-5 h-5 text-warning mt-0.5" />
                        <div>
                          <div className="text-sm font-medium text-warning">
                            {state.managerMessages[0].from}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {state.managerMessages[0].message}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "investigate" && (
          <section className="py-8 relative">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Alert List */}
                  <div className="lg:col-span-1">
                    <div className="rounded-xl bg-card border border-border/50 overflow-hidden sticky top-24">
                      <div className="px-4 py-3 border-b border-border/50">
                        <h3 className="font-display font-semibold flex items-center gap-2">
                          <Bell className="w-4 h-4 text-primary" />
                          Alert Queue ({alerts.length})
                        </h3>
                      </div>
                      <div className="p-4 space-y-2 max-h-[500px] overflow-y-auto">
                        {alerts.map((alert) => (
                          <div
                            key={alert.id}
                            onClick={() => setSelectedAlert(alert.id)}
                            className={cn(
                              "cursor-pointer transition-all",
                              selectedAlert === alert.id && "ring-2 ring-primary rounded-lg"
                            )}
                          >
                            <AlertItem {...alert} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Alert Details */}
                  <div className="lg:col-span-2">
                    {selectedAlert ? (
                      <AlertInvestigator 
                        alert={exampleAlert}
                        onTriage={(decision) => {
                          console.log("Triage decision:", decision);
                          setSelectedAlert(null);
                        }}
                      />
                    ) : (
                      <div className="h-full flex items-center justify-center p-12 rounded-xl border border-dashed border-border/50 bg-card/30">
                        <div className="text-center">
                          <AlertTriangle className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                          <h3 className="font-display font-semibold mb-2">Select an Alert</h3>
                          <p className="text-sm text-muted-foreground">
                            Click on an alert from the queue to begin investigation
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "labs" && (
          <section className="py-8 relative">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <div className="mb-6 flex justify-between items-center">
                  <h2 className="font-display text-xl font-semibold">Interactive Labs</h2>
                  <Button onClick={() => navigate("/labs")} variant="outline" size="sm">
                    View All Labs →
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {allLabs.slice(0, 4).map((lab) => (
                    <button 
                      key={lab.id} 
                      onClick={() => navigate("/labs")}
                      className="text-left p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all group"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={cn(
                          "px-2 py-1 rounded text-xs font-medium",
                          lab.difficulty === "beginner" && "bg-success/20 text-success",
                          lab.difficulty === "intermediate" && "bg-warning/20 text-warning",
                          lab.difficulty === "advanced" && "bg-destructive/20 text-destructive"
                        )}>
                          {lab.difficulty}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {lab.duration} min
                        </div>
                      </div>
                      <h3 className="font-display font-semibold mb-2 group-hover:text-primary transition-colors">
                        {lab.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {lab.description}
                      </p>
                      <div className="flex items-center text-primary text-sm font-medium">
                        Start Lab <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Range Features */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
              Cyber Range <span className="text-primary">Capabilities</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <FeatureCard 
                icon={Monitor}
                title="Visual SOC Console"
                description="Full graphical interface simulating real SOC dashboards and tools."
              />
              <FeatureCard 
                icon={Database}
                title="Log Visualization"
                description="See logs come alive with visual representations of events and patterns."
              />
              <FeatureCard 
                icon={Shield}
                title="Attack Simulations"
                description="Safe, replay-based attack scenarios from real-world incidents."
              />
              <FeatureCard 
                icon={Users}
                title="Team Dynamics"
                description="Experience manager communications, escalations, and SLA pressure."
              />
              <FeatureCard 
                icon={Zap}
                title="SOAR Integration"
                description="Practice with automated playbooks and human-in-loop decisions."
              />
              <FeatureCard 
                icon={Lock}
                title="Compliance Triggers"
                description="Handle legal notices, CERT-In reports, and audit requests."
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 relative">
          <CyberGrid className="absolute inset-0 opacity-50" />
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Ready to Enter the <span className="text-primary">Range</span>?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Start with Module 1 and progressively unlock more advanced simulations as you build your skills.
            </p>
            <Link to="/modules/1">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary">
                Start Training Now
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

// Helper function for relative time
function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins} min ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${Math.floor(diffHours / 24)}d ago`;
}

const TabButton = ({ 
  active, 
  onClick, 
  icon: Icon, 
  label 
}: { 
  active: boolean; 
  onClick: () => void; 
  icon: any; 
  label: string;
}) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center gap-2 px-4 py-2 rounded-lg transition-all",
      active 
        ? "bg-primary text-primary-foreground" 
        : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
    )}
  >
    <Icon className="w-4 h-4" />
    <span className="text-sm font-medium">{label}</span>
  </button>
);

const MetricCard = ({ 
  icon: Icon, 
  label, 
  value, 
  trend, 
  color 
}: { 
  icon: any; 
  label: string; 
  value: string; 
  trend: string; 
  color: 'success' | 'warning' | 'info'; 
}) => {
  const colors = {
    success: "text-success",
    warning: "text-warning",
    info: "text-info"
  };

  return (
    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
      <div className="flex items-center justify-between mb-2">
        <Icon className={cn("w-5 h-5", colors[color])} />
        <span className={cn("text-xs", colors[color])}>{trend}</span>
      </div>
      <div className="text-2xl font-bold mb-1">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
};

const AlertItem = ({ 
  severity, 
  title, 
  source, 
  time, 
  onClick 
}: { 
  severity: "high" | "medium" | "low"; 
  title: string; 
  source: string; 
  time: string; 
  onClick?: () => void;
}) => {
  const severityColors = {
    high: "bg-destructive/20 text-destructive border-destructive/30",
    medium: "bg-warning/20 text-warning border-warning/30",
    low: "bg-info/20 text-info border-info/30"
  };

  return (
    <div 
      onClick={onClick}
      className="p-3 rounded-lg bg-secondary/30 border border-border/50 hover:bg-secondary/50 transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn(
              "px-1.5 py-0.5 rounded text-[10px] font-medium border",
              severityColors[severity]
            )}>
              {severity.toUpperCase()}
            </span>
            <span className="text-xs text-muted-foreground">{source}</span>
          </div>
          <div className="text-sm font-medium truncate">{title}</div>
        </div>
        <div className="text-xs text-muted-foreground whitespace-nowrap">{time}</div>
      </div>
    </div>
  );
};

const FeatureCard = ({ 
  icon: Icon, 
  title, 
  description 
}: { 
  icon: any; 
  title: string; 
  description: string; 
}) => (
  <div className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all group">
    <Icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
    <h3 className="font-display font-semibold mb-2">{title}</h3>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
);

export default CyberRange;