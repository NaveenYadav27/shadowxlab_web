// SHADOWXLAB - Enterprise SOC Tools with Access Gating
// Enterprise Operations Simulator access: SOC Launchpad OR Enterprise Ops enrolled users only
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { EnterpriseSOCDashboard } from "@/simulation/soc/EnterpriseSOCDashboard";
import { GuidedSOCSystem } from "@/simulation/guided/GuidedSOCSystem";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Lock, Shield, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { WallModeLauncher } from "@/components/ui/WallModeLauncher";

const SOCTools = () => {
  const { user, isAdmin } = useAuth();
  const { isEnrolledIn, loading } = useCourseEnrollment();

  // Enterprise Operations Simulator access rules:
  // - AUTO-ENABLED for SOC Launchpad users (soc course)
  // - Or users explicitly assigned Enterprise Ops course
  // - Admins bypass all restrictions
  const hasSOCAccess = isEnrolledIn('soc');
  const canAccessEnterpriseSim = isAdmin || hasSOCAccess;

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Access Denied View
  if (!canAccessEnterpriseSim) {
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
                  Enterprise Operations Simulator
                </h1>
                <p className="text-lg text-muted-foreground mb-6">
                  Access to the Enterprise SOC Dashboard requires enrollment in the 
                  <span className="text-primary font-medium"> SOC Launchpad</span> course.
                </p>
                
                <div className="p-6 rounded-xl bg-card/50 border border-border/50 mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className="w-6 h-6 text-primary" />
                    <h3 className="font-semibold">What You'll Get Access To</h3>
                  </div>
                  <ul className="text-left text-sm text-muted-foreground space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Enterprise SIEM Dashboard (QRadar-inspired)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      EDR, NDR, SOAR Console Simulators
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Live Offense Queue & Alert Triage
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Compliance & Risk Dashboards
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

  // Full Access View
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <section className="relative py-12 overflow-hidden">
          <CyberGrid className="absolute inset-0" animated />
          <GlowOrb className="top-0 right-1/4" size="lg" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 border border-success/30 text-success text-sm">
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                  SOC Enrolled
                </div>
                <WallModeLauncher />
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold">
                SOC <span className="text-primary text-glow">Tools</span>
              </h1>
              <p className="mt-3 text-lg text-muted-foreground">
                Your always-on enterprise SOC workspace (SIEM / EDR / NDR / SOAR / Risk / Compliance) — shared across every lab.
              </p>
            </div>
          </div>
        </section>

        <section className="pb-16">
          <div className="container mx-auto px-4 space-y-8">
            <GuidedSOCSystem />
            <EnterpriseSOCDashboard />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SOCTools;