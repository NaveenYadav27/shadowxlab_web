// Demo Page - Time-limited demo content wrapper
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import { useVerificationState } from "@/hooks/useVerificationState";
import { useDemoTimer } from "@/hooks/useDemoTimer";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { 
  Clock, 
  Play, 
  AlertTriangle, 
  Shield, 
  Lock,
  Terminal,
  Loader2
} from "lucide-react";
import { WallModeLauncher } from "@/components/ui/WallModeLauncher";

// Whitelisted demo labs
const DEMO_LABS = [
  {
    id: "soc_alert_triage_demo",
    title: "SOC Alert Triage",
    description: "Learn to prioritize and investigate security alerts in a simulated SOC environment.",
    icon: Shield,
    difficulty: "Beginner",
  },
  {
    id: "incident_comm_failure_demo",
    title: "Incident Communication",
    description: "Practice incident response communication protocols during a simulated breach.",
    icon: Terminal,
    difficulty: "Intermediate",
  },
];

const Demo = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const verificationState = useVerificationState(user);
  const [hasStarted, setHasStarted] = useState(false);
  
  const demoTimer = useDemoTimer(
    user?.id,
    hasStarted || verificationState.demoStarted,
    verificationState.demoRemainingSeconds
  );

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/signin");
      return;
    }

    if (!verificationState.loading) {
      // Check verification state
      if (!verificationState.emailVerified) {
        navigate("/verify-email");
        return;
      }
      // Mobile verification DISABLED
      // if (!verificationState.mobileVerified) {
      //   navigate("/verify-mobile");
      //   return;
      // }
      if (!verificationState.feedbackSubmitted) {
        navigate("/visitor-feedback");
        return;
      }
      if (verificationState.hasFullAccess) {
        navigate("/curriculum");
        return;
      }
      if (verificationState.demoExpired || demoTimer.isExpired) {
        navigate("/invite-pending");
        return;
      }
    }
  }, [authLoading, user, verificationState, demoTimer.isExpired, navigate]);

  const handleStartDemo = async () => {
    const result = await demoTimer.startDemo();
    if (result.success) {
      setHasStarted(true);
      toast({
        title: "Demo Started!",
        description: "You have 60 minutes to explore. Timer has started.",
      });
    } else {
      toast({
        title: "Error",
        description: result.error || "Failed to start demo",
        variant: "destructive",
      });
      if (result.error === "Demo has expired") {
        navigate("/invite-pending");
      }
    }
  };

  const handleLabClick = (labId: string) => {
    // Track lab access
    demoTimer.sendHeartbeat(labId);
    
    // Navigate to lab (you can customize this based on your lab routing)
    toast({
      title: "Lab Access",
      description: `Opening ${labId}... (Demo mode)`,
    });
    // In production, navigate to the actual lab
    // navigate(`/labs/${labId}`);
  };

  if (authLoading || verificationState.loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const isActive = hasStarted || verificationState.demoStarted;
  const progressPercent = isActive 
    ? ((3600 - demoTimer.remainingSeconds) / 3600) * 100 
    : 0;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 relative overflow-hidden">
        <CyberGrid className="absolute inset-0" />
        <GlowOrb className="top-0 right-0" size="lg" />

        <div className="container mx-auto px-4 py-8 relative z-10">
          {/* Demo Timer Header */}
          <div className="mb-8 p-6 rounded-xl bg-card/80 backdrop-blur border border-border/50">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  isActive ? "bg-warning/20" : "bg-primary/20"
                }`}>
                  <Clock className={`w-6 h-6 ${isActive ? "text-warning" : "text-primary"}`} />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="font-display text-2xl font-bold">Demo Access</h1>
                    <WallModeLauncher />
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {isActive 
                      ? "Explore available labs before time runs out" 
                      : "Start your 60-minute demo session"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {isActive ? (
                  <div className="text-right">
                    <div className="font-mono text-2xl font-bold text-warning">
                      {demoTimer.formattedTime}
                    </div>
                    <p className="text-xs text-muted-foreground">remaining</p>
                  </div>
                ) : (
                  <Button onClick={handleStartDemo} className="glow-primary">
                    <Play className="w-4 h-4 mr-2" />
                    Start Demo
                  </Button>
                )}
              </div>
            </div>

            {isActive && (
              <div className="mt-4">
                <Progress value={progressPercent} className="h-2" />
              </div>
            )}
          </div>

          {/* Warning Banner */}
          {isActive && demoTimer.remainingSeconds < 300 && (
            <div className="mb-6 p-4 rounded-lg bg-warning/10 border border-warning/30 flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0" />
              <p className="text-sm text-warning">
                Less than 5 minutes remaining! Save your progress.
              </p>
            </div>
          )}

          {/* Demo Labs Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {DEMO_LABS.map((lab) => (
              <Card 
                key={lab.id} 
                className={`border-primary/20 bg-card/80 backdrop-blur transition-all ${
                  isActive 
                    ? "hover:border-primary/50 cursor-pointer" 
                    : "opacity-50"
                }`}
                onClick={() => isActive && handleLabClick(lab.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <lab.icon className="w-6 h-6 text-primary" />
                    </div>
                    <Badge variant="secondary">{lab.difficulty}</Badge>
                  </div>
                  <CardTitle className="mt-4">{lab.title}</CardTitle>
                  <CardDescription>{lab.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    variant={isActive ? "default" : "secondary"} 
                    className="w-full"
                    disabled={!isActive}
                  >
                    {isActive ? (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Launch Lab
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 mr-2" />
                        Start Demo First
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Locked Content Notice */}
          <div className="p-6 rounded-xl bg-muted/30 border border-border/50 text-center">
            <Lock className="w-8 h-8 mx-auto mb-3 text-muted-foreground" />
            <h3 className="font-display text-lg font-semibold mb-2">
              Full Access is Invite-Only
            </h3>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Complete the demo labs and our team will review your performance.
              Qualified candidates receive an invitation for full platform access.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Demo;
