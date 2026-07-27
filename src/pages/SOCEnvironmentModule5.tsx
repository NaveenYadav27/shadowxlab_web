import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AttackChainSimulator } from '@/simulation/soc-training/components/AttackChainSimulator';
import { KnowledgeBase5W1H } from '@/simulation/soc-training/components/KnowledgeBase5W1H';
import { ModuleInvestigationLab } from '@/simulation/soc-training/components/ModuleInvestigationLab';
import { ModuleOverview, type ModuleOverviewData } from '@/components/modules/ModuleOverview';
import { MODULE5_KB_TOPICS } from '@/simulation/soc-training/data/module5Data';
import { modules } from '@/data/modules';
import { cn } from '@/lib/utils';
import { Crosshair, BookOpen, Activity, ArrowLeft, Search, MessageSquare, FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SOCModuleInterviewTab } from '@/simulation/soc-training/components/SOCModuleInterviewTab';
import { ConnectedLabFlow } from '@/simulation/labs/components/ConnectedLabFlow';
import { ModuleNavButtons } from '@/components/modules/ModuleNavButtons';
import { usePersistentModuleWorkspace } from '@/hooks/usePersistentModuleWorkspace';

const mod = modules[4];

const overviewData: ModuleOverviewData = {
  moduleNumber: 5, title: mod.title, subtitle: mod.subtitle, description: mod.description,
  duration: mod.duration, labCount: mod.labs, icon: Crosshair, outcomes: mod.outcomes,
  tools: mod.tools, labFlow: mod.labFlow, topics: mod.topics,
  prevModule: { number: 4, title: modules[3].title },
  nextModule: { number: 6, title: modules[5].title },
};

const tabs = [
  { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
  { id: 'hands-on', label: 'Hands-On Labs', icon: FlaskConical, description: 'Connected learning journey' },
  { id: 'attack', label: 'Attack Chain Simulator', icon: Crosshair, description: 'Attack chain analysis' },
  { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Guided investigation scenarios' },
  { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
];

const SOCEnvironmentModule5: React.FC = () => {
  const { started, setStarted, activeTab, setActiveTab } = usePersistentModuleWorkspace(5);

  const renderContent = () => {
    switch (activeTab) {
      case 'knowledge': return <KnowledgeBase5W1H topics={MODULE5_KB_TOPICS} />;
      case 'hands-on': return <ConnectedLabFlow moduleId={5} />;
      case 'attack': return <AttackChainSimulator />;
      case 'investigation': return <ModuleInvestigationLab moduleId={5} />;
      case 'interview': return <SOCModuleInterviewTab moduleNumber={5} moduleTitle={mod.title} />;
      default: return null;
    }
  };

  if (!started) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1"><ModuleOverview data={overviewData} onStart={() => setStarted(true)} /></main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
          <div className="max-w-[1400px] mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/30"><Crosshair className="w-5 h-5 text-primary" /></div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-primary tracking-widest">SOC L1 — MODULE 5</span>
                    <span className="text-[10px] text-muted-foreground px-2 py-0.5 rounded bg-secondary/30 flex items-center gap-1"><Activity className="w-3 h-3" />LIVE ENVIRONMENT</span>
                  </div>
                  <h1 className="text-lg font-bold mt-0.5">{mod.title}</h1>
                </div>
              </div>
              <Link to="/curriculum" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-primary/5 border border-transparent hover:border-primary/20">
                <ArrowLeft className="w-3.5 h-3.5" />Back to Curriculum
              </Link>
            </div>
          </div>
        </div>
        <div className="border-b border-border/30 bg-secondary/5">
          <div className="max-w-[1400px] mx-auto px-4">
            <div className="flex items-center gap-1 overflow-x-auto py-2">
              {tabs.map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                    className={cn('flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap',
                      isActive ? 'bg-primary/10 text-primary border border-primary/30' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30')}>
                    <Icon className="w-4 h-4" /><span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto px-4 py-6">
          <div className="mb-4">
            <h2 className="text-sm font-semibold flex items-center gap-2">
              {React.createElement(tabs.find(t => t.id === activeTab)!.icon, { className: 'w-4 h-4 text-primary' })}
              {tabs.find(t => t.id === activeTab)!.label}
            </h2>
            <p className="text-xs text-muted-foreground">{tabs.find(t => t.id === activeTab)!.description}</p>
          </div>
          {renderContent()}
          <ModuleNavButtons moduleNumber={5} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SOCEnvironmentModule5;
