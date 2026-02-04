import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { modules, stageInfo, Stage, getModulesByStage } from "@/data/modules";
import { ModuleCard } from "@/components/cards/ModuleCard";
import { StageIndicator } from "@/components/ui/StageIndicator";
import { Clock, FlaskConical, GraduationCap, Target } from "lucide-react";

const Curriculum = () => {
  const stages: Stage[] = ['foundation', 'controlled', 'operational', 'readiness'];
  
  const totalHours = modules.reduce((acc, m) => acc + parseInt(m.duration), 0);
  const totalLabs = modules.reduce((acc, m) => acc + m.labs, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="relative py-16 overflow-hidden">
          <CyberGrid className="absolute inset-0" />
          <GlowOrb className="top-0 right-1/4" size="lg" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
                Complete <span className="text-primary">Training Curriculum</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                19 comprehensive modules taking you from zero knowledge to SOC L1 analyst. 
                Each module integrates SOC, GRC, IAM, Data Security, and AI concepts organically.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                <StatCard icon={GraduationCap} value="19" label="Modules" />
                <StatCard icon={Clock} value={`${totalHours}+`} label="Hours" />
                <StatCard icon={FlaskConical} value={`${totalLabs}`} label="Labs" />
                <StatCard icon={Target} value="4" label="Stages" />
              </div>
            </div>
          </div>
        </section>

        {/* Stages */}
        {stages.map((stage, stageIndex) => {
          const stageModules = getModulesByStage(stage);
          const info = stageInfo[stage];

          return (
            <section key={stage} className="py-16 relative">
              <div className="container mx-auto px-4">
                {/* Stage Header */}
                <div className="flex items-center gap-4 mb-8">
                  <StageIndicator stage={stage} size="lg" />
                  <div>
                    <p className="text-sm text-muted-foreground">{info.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Modules {stageModules[0]?.id}–{stageModules[stageModules.length - 1]?.id}
                    </p>
                  </div>
                </div>

                {/* Module Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {stageModules.map((module, index) => (
                    <div 
                      key={module.id}
                      className="animate-fade-in-up"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <ModuleCard module={module} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Stage Separator */}
              {stageIndex < stages.length - 1 && (
                <div className="container mx-auto px-4 mt-16">
                  <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                </div>
              )}
            </section>
          );
        })}
      </main>
      <Footer />
    </div>
  );
};

const StatCard = ({ icon: Icon, value, label }: { icon: any; value: string; label: string }) => (
  <div className="p-4 rounded-lg bg-card/50 border border-border/50">
    <Icon className="w-5 h-5 text-primary mb-2 mx-auto" />
    <div className="font-display text-2xl font-bold text-foreground">{value}</div>
    <div className="text-xs text-muted-foreground">{label}</div>
  </div>
);

export default Curriculum;
