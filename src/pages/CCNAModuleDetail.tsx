import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ccnaModules, ccnaStageInfo } from "@/data/ccnaModules";
import { ModuleOverview, type ModuleOverviewData } from "@/components/modules/ModuleOverview";
import { CourseConceptExplorer } from "@/components/modules/CourseConceptExplorer";
import { ConnectedLabFlow } from "@/simulation/labs/components/ConnectedLabFlow";
import { SOCModuleInterviewTab } from "@/simulation/soc-training/components/SOCModuleInterviewTab";
import { ModuleNavButtons } from "@/components/modules/ModuleNavButtons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { 
  Network, BookOpen, FlaskConical, MessageSquare, ArrowLeft, Activity
} from "lucide-react";

// ── CCNA Tabs ────────────────────────────────────────────────
const tabs = [
  { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H networking deep-dives' },
  { id: 'hands-on', label: 'Hands-On Labs', icon: FlaskConical, description: 'Interactive networking labs' },
  { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
];

// ── CCNA Theme ───────────────────────────────────────────────
const CCNA_THEME = {
  accentColor: 'text-cyan-400',
  accentBg: 'bg-cyan-500/10',
  accentBorder: 'border-cyan-500/30',
  courseLabel: 'CCNA',
  interviewStages: ['Panel Round', 'Team Lead', 'Network Manager', 'CTO', 'HR Round'],
};

const CCNAModuleDetail = () => {
  const { id } = useParams();
  const moduleId = Number(id);
  const [started, setStarted] = useState(false);
  const [activeTab, setActiveTab] = useState('knowledge');

  const module = useMemo(() => ccnaModules.find((m) => m.id === moduleId), [moduleId]);
  const moduleIndex = useMemo(() => ccnaModules.findIndex((m) => m.id === moduleId), [moduleId]);
  const prevModule = moduleIndex > 0 ? ccnaModules[moduleIndex - 1] : null;
  const nextModule = moduleIndex < ccnaModules.length - 1 ? ccnaModules[moduleIndex + 1] : null;

  if (!module) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold mb-4">CCNA Module Not Found</h1>
          <Link to="/curriculum?course=ccna">
            <Button variant="outline">Back to CCNA Curriculum</Button>
          </Link>
        </div>
      </div>
    );
  }

  const stageData = ccnaStageInfo[module.stage];

  const overviewData: ModuleOverviewData = {
    moduleNumber: module.id,
    title: module.title,
    subtitle: module.subtitle,
    description: module.description,
    duration: module.duration,
    labCount: module.labs,
    icon: Network,
    outcomes: module.outcomes,
    tools: module.tools,
    labFlow: module.labFlow,
    topics: module.topics,
    stageName: stageData.name,
    prevModule: prevModule ? { number: prevModule.id, title: prevModule.title } : undefined,
    nextModule: nextModule ? { number: nextModule.id, title: nextModule.title } : undefined,
    ...CCNA_THEME,
  };

  // ── Overview (pre-start) ──
  if (!started) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1">
          <ModuleOverview data={overviewData} onStart={() => setStarted(true)} />
        </main>
        <Footer />
      </div>
    );
  }

  // ── Tabbed Content (post-start) ──
  const renderContent = () => {
    switch (activeTab) {
      case 'knowledge':
        return (
          <CourseConceptExplorer
            moduleId={module.id}
            topics={module.topics}
            courseCode="ccna"
            socRelevance={module.socRelevance}
            enterpriseScenario={module.enterpriseScenario}
          />
        );
      case 'hands-on':
        return <ConnectedLabFlow moduleId={module.id} />;
      case 'interview':
        return <SOCModuleInterviewTab moduleNumber={module.id} moduleTitle={module.title} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Header Bar */}
        <div className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
          <div className="max-w-[1400px] mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                  <Network className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-cyan-400 tracking-widest">CCNA — MODULE {module.id}</span>
                    <span className="text-[10px] text-muted-foreground px-2 py-0.5 rounded bg-secondary/30 flex items-center gap-1">
                      <Activity className="w-3 h-3" />{stageData.name}
                    </span>
                  </div>
                  <h1 className="text-lg font-bold mt-0.5">{module.title}</h1>
                </div>
              </div>
              <Link to="/curriculum?course=ccna" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-cyan-400 transition-colors px-3 py-2 rounded-lg hover:bg-cyan-500/5 border border-transparent hover:border-cyan-500/20">
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Curriculum
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-border/30 bg-secondary/5">
          <div className="max-w-[1400px] mx-auto px-4">
            <div className="flex items-center gap-1 overflow-x-auto py-2">
              {tabs.map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                    className={cn('flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap',
                      isActive ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30')}>
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-[1400px] mx-auto px-4 py-6">
          <div className="mb-4">
            <h2 className="text-sm font-semibold flex items-center gap-2">
              {React.createElement(tabs.find(t => t.id === activeTab)!.icon, { className: 'w-4 h-4 text-cyan-400' })}
              {tabs.find(t => t.id === activeTab)!.label}
            </h2>
            <p className="text-xs text-muted-foreground">{tabs.find(t => t.id === activeTab)!.description}</p>
          </div>
          {renderContent()}
          <ModuleNavButtons moduleNumber={module.id} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CCNAModuleDetail;
