import { useParams, Link, useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { getModuleById, modules, stageInfo } from "@/data/modules";
import { StageIndicator } from "@/components/ui/StageIndicator";
import { Button } from "@/components/ui/button";
import { 
  Clock, FlaskConical, ChevronLeft, ChevronRight, 
  CheckCircle2, Wrench, Target, BookOpen, Play 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getLabsByModule } from "@/simulation/labs/labDefinitions";

const ModuleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const moduleId = parseInt(id || "1");
  const module = getModuleById(moduleId);
  const moduleLabs = getLabsByModule(moduleId);
  
  const handleStartModule = () => {
    // Navigate to labs page - if module has labs, they'll be available there
    navigate("/labs");
  };

  const handlePreviewLabs = () => {
    navigate("/labs");
  };

  if (!module) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold mb-4">Module Not Found</h1>
          <Link to="/curriculum">
            <Button variant="outline">Back to Curriculum</Button>
          </Link>
        </div>
      </div>
    );
  }

  const prevModule = moduleId > 1 ? getModuleById(moduleId - 1) : null;
  const nextModule = moduleId < modules.length ? getModuleById(moduleId + 1) : null;
  const stageStyle = `stage-${module.stage}` as const;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative py-16 overflow-hidden">
          <CyberGrid className="absolute inset-0" />
          <GlowOrb className="top-0 right-0" size="lg" />

          <div className="container mx-auto px-4 relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/curriculum" className="hover:text-primary transition-colors">Curriculum</Link>
              <span>/</span>
              <span className="text-foreground">Module {module.id}</span>
            </div>

            <div className="max-w-4xl">
              {/* Stage & Module Number */}
              <div className="flex items-center gap-4 mb-4">
                <span className="font-mono text-5xl font-bold text-muted-foreground/20">
                  {String(module.id).padStart(2, '0')}
                </span>
                <StageIndicator stage={module.stage} />
              </div>

              {/* Title */}
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
                {module.title}
              </h1>
              <p className="text-xl text-primary font-medium mb-4">{module.subtitle}</p>
              <p className="text-lg text-muted-foreground mb-8">{module.description}</p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>{module.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-primary" />
                  <span>{module.labs} Hands-on Labs</span>
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary group"
                  onClick={handleStartModule}
                >
                  <Play className="w-5 h-5 mr-2" />
                  Start Module
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-primary/30 text-primary hover:bg-primary/10"
                  onClick={handlePreviewLabs}
                >
                  Preview Labs {moduleLabs.length > 0 && `(${moduleLabs.length})`}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Content Sections */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Topics */}
              <div className="lg:col-span-2 space-y-8">
                {/* What You'll Learn */}
                <div className="p-6 rounded-xl bg-background border border-border/50">
                  <div className="flex items-center gap-2 mb-4">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <h2 className="font-display text-xl font-semibold">Topics Covered</h2>
                  </div>
                  <ul className="space-y-3">
                    {module.topics.map((topic, index) => (
                      <li key={index} className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Lab Flow */}
                <div className="p-6 rounded-xl bg-background border border-border/50">
                  <div className="flex items-center gap-2 mb-4">
                    <FlaskConical className="w-5 h-5 text-primary" />
                    <h2 className="font-display text-xl font-semibold">Lab Flow</h2>
                  </div>
                  <div className="space-y-4">
                    {module.labFlow.map((step, index) => (
                      <div key={index} className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-mono text-sm font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground">{step.step}</h4>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Learning Outcomes */}
                <div className="p-6 rounded-xl bg-background border border-border/50">
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="w-5 h-5 text-primary" />
                    <h2 className="font-display text-xl font-semibold">Learning Outcomes</h2>
                  </div>
                  <ul className="space-y-3">
                    {module.outcomes.map((outcome, index) => (
                      <li key={index} className="flex items-start gap-3 text-muted-foreground">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Tools */}
                <div className="p-6 rounded-xl bg-background border border-border/50">
                  <div className="flex items-center gap-2 mb-4">
                    <Wrench className="w-5 h-5 text-primary" />
                    <h3 className="font-display text-lg font-semibold">Tools & Simulators</h3>
                  </div>
                  <ul className="space-y-2">
                    {module.tools.map((tool, index) => (
                      <li key={index} className="text-sm text-muted-foreground px-3 py-2 rounded-lg bg-secondary/30">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Integrations */}
                <div className="p-6 rounded-xl bg-background border border-border/50">
                  <h3 className="font-display text-lg font-semibold mb-4">Integrated Concepts</h3>
                  <div className="flex flex-wrap gap-2">
                    {module.integrations.soc && <IntegrationTag label="SOC Operations" />}
                    {module.integrations.grc && <IntegrationTag label="GRC & Compliance" />}
                    {module.integrations.iam && <IntegrationTag label="IAM / Identity" />}
                    {module.integrations.dataSecurity && <IntegrationTag label="Data Security" />}
                    {module.integrations.ai && <IntegrationTag label="AI Assistance" />}
                  </div>
                </div>

                {/* Stage Info */}
                <div className={cn("p-6 rounded-xl border border-border/50", stageStyle)}>
                  <h3 className="font-display text-lg font-semibold mb-2">
                    {stageInfo[module.stage].icon} {stageInfo[module.stage].name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {stageInfo[module.stage].description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className="py-12 border-t border-border/50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center">
              {prevModule ? (
                <Link to={`/modules/${prevModule.id}`}>
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    <ChevronLeft className="w-5 h-5 mr-2" />
                    <div className="text-left">
                      <div className="text-xs text-muted-foreground">Previous</div>
                      <div className="font-medium">{prevModule.title}</div>
                    </div>
                  </Button>
                </Link>
              ) : <div />}

              {nextModule ? (
                <Link to={`/modules/${nextModule.id}`}>
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">Next</div>
                      <div className="font-medium">{nextModule.title}</div>
                    </div>
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              ) : <div />}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

const IntegrationTag = ({ label }: { label: string }) => (
  <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
    {label}
  </span>
);

export default ModuleDetail;
