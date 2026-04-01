import { useMemo, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { KnowledgeBase5W1H } from "@/simulation/soc-training/components/KnowledgeBase5W1H";
import { ModuleOverview, type ModuleOverviewData } from "@/components/modules/ModuleOverview";
import { ConnectedLabFlow } from "@/simulation/labs/components/ConnectedLabFlow";
import { ModuleNavButtons } from "@/components/modules/ModuleNavButtons";
import { linuxModules, linuxStageInfo } from "@/data/linuxModules";
import { LINUX_KB_TOPICS } from "@/data/kbLinuxModules";
import { useAuth } from "@/hooks/useAuth";
import { useRBAC } from "@/hooks/useRBAC";
import { useLearningSession } from "@/hooks/useLearningSession";
import { cn } from "@/lib/utils";
import {
  BookOpen, FlaskConical, Terminal, Shield, Lock, Network,
  Activity, ChevronLeft, ChevronRight, Home,
  type LucideIcon
} from "lucide-react";

const moduleIcons: Record<number, LucideIcon> = {
  501: Terminal, 502: Lock, 503: Shield, 504: Activity,
  505: Network, 506: BookOpen, 507: Shield, 508: Terminal,
  509: Lock, 510: Activity,
};

const tabs = [
  { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
  { id: 'hands-on', label: 'Hands-On Labs', icon: FlaskConical, description: 'Connected learning journey' },
];

const LinuxModuleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const moduleId = Number(id);
  const { user } = useAuth();
  const { isAdmin, canAccessModule: rbacCanAccess } = useRBAC();

  const [started, setStarted] = useState(false);
  const [activeTab, setActiveTab] = useState('knowledge');

  const module = useMemo(() => linuxModules.find((m) => m.id === moduleId), [moduleId]);
  const canAccessModule = isAdmin || rbacCanAccess(moduleId);

  useLearningSession({ courseCode: "linux", moduleId, sessionType: "module" });

  if (!module || moduleId < 501 || moduleId > 510) {
    return <Navigate to="/curriculum?course=linux" replace />;
  }

  const stageData = linuxStageInfo[module.stage];
  const Icon = moduleIcons[moduleId] || Terminal;
  const kbTopics = LINUX_KB_TOPICS[moduleId];

  const prevMod = moduleId > 501 ? linuxModules.find(m => m.id === moduleId - 1) : undefined;
  const nextMod = moduleId < 510 ? linuxModules.find(m => m.id === moduleId + 1) : undefined;

  const overviewData: ModuleOverviewData = {
    moduleNumber: moduleId,
    title: module.title,
    subtitle: module.subtitle,
    description: module.description,
    duration: module.duration,
    labCount: module.labs,
    icon: Icon,
    outcomes: module.outcomes,
    tools: module.tools,
    labFlow: module.labFlow,
    topics: module.topics,
    stageName: stageData.name,
    prevModule: prevMod ? { number: prevMod.id, title: prevMod.title } : undefined,
    nextModule: nextMod ? { number: nextMod.id, title: nextMod.title } : undefined,
  };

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

  const activeTabMeta = tabs.find(t => t.id === activeTab);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Module Header Bar */}
        <div className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
          <div className="max-w-[1400px] mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/30">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-primary tracking-widest">LINUX SECURITY — MODULE {moduleId}</span>
                    <span className="text-[10px] text-muted-foreground px-2 py-0.5 rounded bg-secondary/30 flex items-center gap-1">
                      <Activity className="w-3 h-3" />{stageData.name.toUpperCase()}
                    </span>
                  </div>
                  <h1 className="text-lg font-bold mt-0.5">{module.title}</h1>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link to="/curriculum?course=linux" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-primary/5 border border-border/30 hover:border-primary/20">
                  <Home className="w-3.5 h-3.5" />
                  <span>Curriculum</span>
                </Link>
                {prevMod && (
                  <Link to={`/linux/modules/${prevMod.id}`} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-primary/5 border border-border/30 hover:border-primary/20">
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Module {prevMod.id}</span>
                  </Link>
                )}
                {nextMod && (
                  <Link to={`/linux/modules/${nextMod.id}`} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-primary/5 border border-border/30 hover:border-primary/20">
                    <span className="hidden sm:inline">Module {nextMod.id}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-border/30 bg-secondary/5">
          <div className="max-w-[1400px] mx-auto px-4">
            <div className="flex items-center gap-1 overflow-x-auto py-2">
              {tabs.map(tab => {
                const TabIcon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap',
                      isActive
                        ? 'bg-primary/10 text-primary border border-primary/30'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30'
                    )}
                  >
                    <TabIcon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-[1400px] mx-auto px-4 py-6">
          <div className="min-h-[60vh]">
            {activeTab === 'knowledge' && kbTopics && (
              <KnowledgeBase5W1H topics={kbTopics} />
            )}
            {activeTab === 'knowledge' && !kbTopics && (
              <div className="flex items-center justify-center min-h-[40vh] text-muted-foreground text-sm">
                <p>Knowledge Base content for this module is being developed.</p>
              </div>
            )}
            {activeTab === 'hands-on' && (
              <ConnectedLabFlow moduleId={moduleId} />
            )}
          </div>
          <ModuleNavButtons moduleNumber={moduleId} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LinuxModuleDetail;
