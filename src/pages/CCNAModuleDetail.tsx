import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Button } from "@/components/ui/button";
import { LabEngine } from "@/simulation/labs/LabEngine";
import type { LabDefinition } from "@/simulation/labs/LabEngine";
import { getLabsByModule } from "@/simulation/labs/labDefinitions";
import { ccnaModules } from "@/data/ccnaModules";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { Clock, FlaskConical, Lock, Play, ArrowLeft, CheckCircle2 } from "lucide-react";

const CCNAModuleDetail = () => {
  const { id } = useParams();
  const moduleId = Number(id);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, isAdmin } = useAuth();
  const { isEnrolledIn } = useCourseEnrollment();

  const module = useMemo(
    () => ccnaModules.find((m) => m.id === moduleId),
    [moduleId]
  );

  const moduleLabs = useMemo(() => getLabsByModule(moduleId), [moduleId]);
  const canAccessModule = isAdmin || !user || isEnrolledIn("ccna");

  const [activeLab, setActiveLab] = useState<LabDefinition | null>(null);

  if (!module) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold mb-4">CCNA Module Not Found</h1>
          <Link to="/curriculum">
            <Button variant="outline">Back to Curriculum</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleStart = () => {
    if (user && !canAccessModule) {
      toast({
        title: "Enrollment required",
        description: "You need to be enrolled in the CCNA course to access this module.",
        variant: "destructive",
      });
      return;
    }

    if (moduleLabs.length > 0) {
      setActiveLab(moduleLabs[0]);
      return;
    }

    toast({
      title: "Labs coming soon",
      description: "This CCNA module doesn't have labs wired up yet.",
    });
  };

  if (activeLab) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-4">
            <div className="mb-6">
              <Button
                variant="ghost"
                onClick={() => setActiveLab(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Module {module.id}
              </Button>
            </div>

            <LabEngine
              lab={activeLab}
              onComplete={() => {
                // completion persistence handled inside LabEngine/local storage
              }}
              onExit={() => setActiveLab(null)}
            />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <section className="relative py-16 overflow-hidden">
          <CyberGrid className="absolute inset-0" />
          <GlowOrb className="top-0 right-0" size="lg" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/curriculum" className="hover:text-primary transition-colors">
                Curriculum
              </Link>
              <span>/</span>
              <span className="text-foreground">CCNA Module {module.id}</span>
            </div>

            <div className="max-w-4xl">
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
                {module.title}
              </h1>
              <p className="text-lg text-muted-foreground mb-6">{module.description}</p>

              <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>{module.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-primary" />
                  <span>
                    {moduleLabs.length > 0
                      ? `${moduleLabs.length} Interactive Labs`
                      : `${module.labs} Labs (Coming Soon)`}
                  </span>
                </div>
                {isAdmin && (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    <span>Admin access</span>
                  </div>
                )}
              </div>

              {user && !canAccessModule && (
                <div className="mb-6 p-4 rounded-lg bg-warning/10 border border-warning/30">
                  <div className="flex items-center gap-2 text-warning">
                    <Lock className="w-5 h-5" />
                    <span className="font-medium">Enrollment Required</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    You need CCNA enrollment to access labs in this module.
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary"
                  onClick={handleStart}
                  disabled={user && !canAccessModule}
                >
                  {user && !canAccessModule ? (
                    <>
                      <Lock className="w-5 h-5 mr-2" />
                      Locked
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 mr-2" />
                      Start
                    </>
                  )}
                </Button>

                <Button size="lg" variant="outline" onClick={() => navigate("/labs")}
                  className="border-primary/30 text-primary hover:bg-primary/10"
                >
                  Browse Labs
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl font-bold mb-4">Labs</h2>
            {moduleLabs.length === 0 ? (
              <div className="p-6 rounded-lg bg-card/50 border border-border/50 text-muted-foreground">
                No CCNA labs found for this module yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {moduleLabs.map((lab) => (
                  <button
                    key={lab.id}
                    onClick={() => setActiveLab(lab)}
                    className="text-left p-4 rounded-xl border border-border/50 bg-card hover:border-primary/30 transition-all"
                  >
                    <div className="text-xs text-muted-foreground mb-2">{lab.duration} min</div>
                    <div className="font-semibold mb-1">{lab.title}</div>
                    <div className="text-sm text-muted-foreground line-clamp-2">{lab.description}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CCNAModuleDetail;
