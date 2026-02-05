// SHADOWXLAB SOC Simulator - Entry Point
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useSimulation } from "@/simulation/state/SimulationContext";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { cn } from "@/lib/utils";
import { 
  Shield, Play, Clock, AlertTriangle, Users, 
  Activity, Target, Award, ChevronRight, Zap,
  FileText, Bell, TrendingUp, LogIn, LogOut, Settings
} from "lucide-react";
import shadowxLabLogo from "@/assets/shadowxlab-logo.png";

const Index = () => {
  const navigate = useNavigate();
  const { user, isAdmin, signOut, loading: authLoading } = useAuth();
  const { state, dispatch } = useSimulation();
  const [isStarting, setIsStarting] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Live clock
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleStartShift = () => {
    setIsStarting(true);
    dispatch({ type: 'REFRESH_DATA' });
    dispatch({ type: 'TOGGLE_SIMULATION', payload: true });
    
    setTimeout(() => {
      navigate('/cyber-range');
    }, 1500);
  };

  const handleContinueShift = () => {
    navigate('/cyber-range');
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const { metrics, studentProgress, managerMessages, legalNotices } = state;
  const unreadMessages = managerMessages.filter(m => !m.isRead).length;
  const pendingCompliance = legalNotices.filter(n => n.status === 'pending').length;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header Bar */}
      <header className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={shadowxLabLogo} alt="SHADOWXLAB" className="w-[100px] h-[100px] object-contain" />
            <div>
              <h1 className="font-display font-bold text-lg tracking-tight">SHADOWXLAB</h1>
              <p className="text-xs text-muted-foreground">Centre for Cybersecurity Excellence</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-muted-foreground">Systems Online</span>
            </div>
            <div className="hidden md:block font-mono text-sm text-muted-foreground">
              {currentTime.toLocaleTimeString('en-IN', { hour12: false })}
            </div>
            
            {/* Auth Buttons */}
            {!authLoading && (
              user ? (
                <div className="flex items-center gap-2">
                  {isAdmin && (
                    <Link to="/admin">
                      <Button variant="ghost" size="sm" className="text-primary">
                        <Settings className="w-4 h-4 mr-1" />
                        Admin
                      </Button>
                    </Link>
                  )}
                  <Button variant="outline" size="sm" onClick={handleSignOut}>
                    <LogOut className="w-4 h-4 mr-1" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <Link to="/login">
                  <Button size="sm" className="bg-primary text-primary-foreground">
                    <LogIn className="w-4 h-4 mr-1" />
                    Sign In
                  </Button>
                </Link>
              )
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-16">
        <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">
          <CyberGrid className="absolute inset-0" animated />
          <GlowOrb className="top-1/4 left-1/4" size="lg" />
          <GlowOrb className="bottom-1/4 right-1/4" size="md" />

          <div className="container mx-auto px-4 py-12 relative z-10">
            <div className="max-w-4xl mx-auto">
              {/* SOC Status Overview */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6">
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                  <span className="text-sm text-primary font-medium">SHADOWXLAB SOC - Live Simulation</span>
                </div>

                <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
                  Security Operations
                  <span className="block text-primary text-glow">Command Center</span>
                </h1>
                
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                  Step into a realistic Security Operations Center. Monitor threats, 
                  investigate alerts, handle compliance, and respond to incidents in real-time.
                </p>
              </div>

              {/* Current SOC Status Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <StatusCard
                  icon={AlertTriangle}
                  label="Active Alerts"
                  value={metrics.activeAlerts}
                  subValue={`${metrics.criticalAlerts} critical`}
                  color={metrics.criticalAlerts > 0 ? "destructive" : "warning"}
                />
                <StatusCard
                  icon={TrendingUp}
                  label="SLA Compliance"
                  value={`${metrics.slaCompliance}%`}
                  subValue="Current shift"
                  color={metrics.slaCompliance >= 95 ? "success" : "warning"}
                />
                <StatusCard
                  icon={Bell}
                  label="Messages"
                  value={unreadMessages}
                  subValue={unreadMessages > 0 ? "Unread urgent" : "All read"}
                  color={unreadMessages > 0 ? "warning" : "muted"}
                />
                <StatusCard
                  icon={FileText}
                  label="Compliance"
                  value={pendingCompliance}
                  subValue="Pending reports"
                  color={pendingCompliance > 0 ? "destructive" : "success"}
                />
              </div>

              {/* Shift Start Panel */}
              <div className="border-glow rounded-2xl bg-card/50 backdrop-blur-sm overflow-hidden">
                <div className="p-8 text-center">
                  {/* Student Progress Summary */}
                  <div className="grid grid-cols-3 gap-4 mb-8 max-w-md mx-auto">
                    <div className="p-4 rounded-lg bg-secondary/30">
                      <Award className="w-6 h-6 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold">{studentProgress.completedLabs.length}</div>
                      <div className="text-xs text-muted-foreground">Labs Done</div>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary/30">
                      <Target className="w-6 h-6 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold">{studentProgress.averageScore}%</div>
                      <div className="text-xs text-muted-foreground">Avg Score</div>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary/30">
                      <Zap className="w-6 h-6 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold">{studentProgress.currentStreak}</div>
                      <div className="text-xs text-muted-foreground">Day Streak</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      size="lg"
                      onClick={handleStartShift}
                      disabled={isStarting}
                      className={cn(
                        "bg-primary text-primary-foreground glow-primary px-8 py-6 text-lg",
                        isStarting && "animate-pulse"
                      )}
                    >
                      {isStarting ? (
                        <>
                          <Activity className="w-5 h-5 mr-2 animate-spin" />
                          Initializing SOC...
                        </>
                      ) : (
                        <>
                          <Play className="w-5 h-5 mr-2" />
                          Start New Shift
                        </>
                      )}
                    </Button>
                    
                    {state.isRunning && (
                      <Button
                        size="lg"
                        variant="outline"
                        onClick={handleContinueShift}
                        className="border-primary/30 px-8 py-6 text-lg"
                      >
                        <ChevronRight className="w-5 h-5 mr-2" />
                        Continue Current Shift
                      </Button>
                    )}
                  </div>

                  {/* Pending Alerts Warning */}
                  {metrics.criticalAlerts > 0 && (
                    <div className="mt-6 p-4 rounded-lg bg-destructive/10 border border-destructive/30 max-w-md mx-auto">
                      <div className="flex items-center gap-3 text-destructive">
                        <AlertTriangle className="w-5 h-5" />
                        <span className="text-sm font-medium">
                          {metrics.criticalAlerts} critical alert{metrics.criticalAlerts > 1 ? 's' : ''} awaiting triage
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="border-t border-border/50 p-6 bg-secondary/10">
                  <div className="flex flex-wrap justify-center gap-4">
                    <QuickAction
                      label="Training Labs"
                      description="Practice specific skills"
                      onClick={() => navigate('/labs')}
                    />
                    <QuickAction
                      label="Curriculum"
                      description="Structured learning path"
                      onClick={() => navigate('/curriculum')}
                    />
                    <QuickAction
                      label="Student Dashboard"
                      description="Track your progress"
                      onClick={() => navigate('/dashboard')}
                    />
                  </div>
                </div>
              </div>

              {/* Simulation Features */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                <FeatureCard
                  icon={Activity}
                  title="Live Alert Queue"
                  description="Real-time alerts with severity scoring, SLA timers, and escalation workflows"
                />
                <FeatureCard
                  icon={Users}
                  title="Realistic Pressure"
                  description="Manager messages, compliance deadlines, and business impact awareness"
                />
                <FeatureCard
                  icon={Shield}
                  title="Consequence-Driven"
                  description="Every decision affects SOC metrics, risk scores, and compliance status"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Status Card Component
interface StatusCardProps {
  icon: React.ElementType;
  label: string;
  value: number | string;
  subValue: string;
  color: "success" | "warning" | "destructive" | "muted" | "primary";
}

const StatusCard: React.FC<StatusCardProps> = ({ icon: Icon, label, value, subValue, color }) => {
  const colorClasses = {
    success: "text-success",
    warning: "text-warning",
    destructive: "text-destructive",
    muted: "text-muted-foreground",
    primary: "text-primary"
  };

  return (
    <div className="p-4 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-2">
        <Icon className={cn("w-4 h-4", colorClasses[color])} />
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <div className={cn("text-2xl font-bold", colorClasses[color])}>{value}</div>
      <div className="text-xs text-muted-foreground">{subValue}</div>
    </div>
  );
};

// Quick Action Component
interface QuickActionProps {
  label: string;
  description: string;
  onClick: () => void;
}

const QuickAction: React.FC<QuickActionProps> = ({ label, description, onClick }) => (
  <button
    onClick={onClick}
    className="px-4 py-3 rounded-lg bg-secondary/50 hover:bg-secondary/70 transition-colors text-left group"
  >
    <div className="text-sm font-medium group-hover:text-primary transition-colors">{label}</div>
    <div className="text-xs text-muted-foreground">{description}</div>
  </button>
);

// Feature Card Component
interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description }) => (
  <div className="p-6 rounded-xl bg-card/30 border border-border/50">
    <Icon className="w-8 h-8 text-primary mb-4" />
    <h3 className="font-display font-semibold mb-2">{title}</h3>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
);

export default Index;
