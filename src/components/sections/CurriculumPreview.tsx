import { modules, stageInfo, Stage } from "@/data/modules";
import { ModuleCard } from "@/components/cards/ModuleCard";
import { StageIndicator } from "@/components/ui/StageIndicator";
import { CyberGrid } from "@/components/ui/CyberGrid";
import { Link } from "react-router-dom";

export const CurriculumPreview = () => {
  const stages: Stage[] = ['foundation', 'controlled', 'operational', 'readiness'];

  return (
    <section className="relative py-24 bg-background">
      <CyberGrid className="absolute inset-0 opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Complete <span className="text-primary">19-Module</span> Curriculum
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Progress through four skill stages, from foundational concepts to full SOC readiness.
            Each module builds upon the previous, creating one evolving SOC experience.
          </p>
        </div>

        {/* Stage Legend */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {stages.map((stage) => (
            <div key={stage} className="flex items-center gap-3 px-4 py-2 rounded-lg bg-card/50 border border-border/50">
              <StageIndicator stage={stage} size="sm" showLabel={false} />
              <div>
                <span className="text-sm font-medium">{stageInfo[stage].name}</span>
                <p className="text-xs text-muted-foreground hidden sm:block">{stageInfo[stage].description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Module Grid - Show first 6 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {modules.slice(0, 6).map((module, index) => (
            <div 
              key={module.id} 
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ModuleCard module={module} />
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center">
          <Link 
            to="/curriculum" 
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            View all 19 modules
            <span className="text-lg">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
