// Demo Lab — 1-hour self-contained lab experience for demo users
import { useEffect, useState, lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useDemoTimer } from "@/hooks/useDemoTimer";
import { useVerificationState } from "@/hooks/useVerificationState";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Clock, Play, AlertTriangle, Shield, Lock, Loader2, Terminal, ArrowLeft } from "lucide-react";
import shadowxLabLogo from "@/assets/shadowxlab-logo.png";
import { LabEngine } from "@/simulation/labs/LabEngine";
import { freeLinuxLoginInvestigationLab } from "@/simulation/labs/freeLabDefinitions";

const DEMO_DURATION = 3600; // 60 minutes

const DemoLab = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const verificationState = useVerificationState(user);
  const [hasStarted, setHasStarted] = useState(false);
  const [labActive, setLabActive] = useState(false);

  const demoTimer = useDemoTimer(
    user?.id,
    hasStarted || verificationState.demoStarted,
    verificationState.demoRemainingSeconds
  );

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/demo-register");
      return;
    }
    if (!verificationState.loading) {
      if (!verificationState.emailVerified) {
        navigate("/verify-email");
        return;
      }
      if (verificationState.demoExpired || demoTimer.isExpired) {
        navigate("/invite-pending");
        return;
      }
      // If demo already started, auto-activate
      if (verificationState.demoStarted && !demoTimer.isExpired) {
        setHasStarted(true);
      }
    }
  }, [authLoading, user, verificationState, demoTimer.isExpired, navigate]);

  const handleStartDemo = async () => {
    const result = await demoTimer.startDemo();
    if (result.success) {
      setHasStarted(true);
      toast({ title: "Demo Started!", description: "You have 60 minutes. Timer is running." });
    } else {
      toast({ title: "Error", description: result.error || "Failed to start demo", variant: "destructive" });
      if (result.error === "Demo has expired") navigate("/invite-pending");
    }
  };

  if (authLoading || verificationState.loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const isActive = hasStarted || verificationState.demoStarted;
  const progressPercent = isActive ? ((DEMO_DURATION - demoTimer.remainingSeconds) / DEMO_DURATION) * 100 : 0;

  // Pre-start screen
  if (!isActive) {
    return (
      <div className="min-h-screen bg-background relative overflow-hidden">
        <CyberGrid className="absolute inset-0" />
        <GlowOrb className="top-0 right-0" size="lg" />
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
          <div className="max-w-lg w-full bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-8 shadow-2xl text-center">
            <img src={shadowxLabLogo} alt="SHADOWXLAB" className="w-16 h-16 mx-auto mb-4 object-contain" />
            <h1 className="font-display text-3xl font-bold mb-2">Demo Lab</h1>
            <p className="text-muted-foreground mb-6">Investigate suspicious Linux login activity in a real SOC scenario</p>

            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { icon: Clock, label: "60 Minutes", sub: "Time Limit" },
                { icon: Terminal, label: "Hands-On", sub: "CLI Investigation" },
                { icon: Shield, label: "Real Scenario", sub: "Incident Response" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="p-3 rounded-lg border border-primary/20 bg-primary/5">
                  <Icon className="w-5 h-5 text-primary mx-auto mb-1" />
                  <p className="text-sm font-semibold">{label}</p>
                  <p className="text-xs text-muted-foreground">{sub}</p>
                </div>
              ))}
            </div>

            <Button onClick={handleStartDemo} size="lg" className="w-full glow-primary text-lg py-6">
              <Play className="w-5 h-5 mr-2" /> Start 60-Minute Demo
            </Button>

            <p className="text-xs text-muted-foreground mt-4">
              Once started, the timer cannot be paused. Complete the investigation before time runs out.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Active lab
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Sticky Timer Bar */}
      <div className="sticky top-0 z-50 bg-card/95 backdrop-blur border-b border-border/50 px-4 py-2">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <img src={shadowxLabLogo} alt="SHADOWXLAB" className="w-8 h-8 object-contain" />
            <div>
              <h2 className="font-display text-sm font-bold">Demo Lab</h2>
              <p className="text-xs text-muted-foreground">Linux Login Investigation</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Warning */}
            {demoTimer.remainingSeconds < 300 && demoTimer.remainingSeconds > 0 && (
              <Badge variant="destructive" className="animate-pulse">
                <AlertTriangle className="w-3 h-3 mr-1" /> Under 5 min!
              </Badge>
            )}

            {/* Timer */}
            <div className="flex items-center gap-2">
              <Clock className={`w-4 h-4 ${demoTimer.remainingSeconds < 300 ? "text-destructive" : "text-warning"}`} />
              <span className={`font-mono text-lg font-bold ${demoTimer.remainingSeconds < 300 ? "text-destructive" : "text-warning"}`}>
                {demoTimer.formattedTime}
              </span>
            </div>

            {/* Progress */}
            <div className="w-32 hidden sm:block">
              <Progress value={progressPercent} className="h-1.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Lab Content */}
      <main className="flex-1">
        <LabEngine lab={freeLinuxLoginInvestigationLab} />
      </main>

      {/* Expired Overlay */}
      {demoTimer.isExpired && (
        <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur flex items-center justify-center">
          <div className="max-w-md text-center p-8">
            <Lock className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <h2 className="font-display text-2xl font-bold mb-2">Demo Time Expired</h2>
            <p className="text-muted-foreground mb-6">
              Your 60-minute demo session has ended. Our team will review your performance.
            </p>
            <Button onClick={() => navigate("/invite-pending")} className="glow-primary">
              View Next Steps
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DemoLab;
