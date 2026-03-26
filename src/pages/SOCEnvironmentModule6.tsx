import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LogExplorerTimeline } from '@/simulation/soc-training/components/LogExplorerTimeline';
import { KnowledgeBase5W1H } from '@/simulation/soc-training/components/KnowledgeBase5W1H';
import { ModuleInvestigationLab } from '@/simulation/soc-training/components/ModuleInvestigationLab';

import { ModuleOverview, type ModuleOverviewData } from '@/components/modules/ModuleOverview';
import { MODULE6_KB_TOPICS } from '@/simulation/soc-training/data/module6Data';
import { modules } from '@/data/modules';
import { cn } from '@/lib/utils';
import { FileText, BookOpen, Activity, ArrowLeft, Search, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SOCModuleInterviewTab } from '@/simulation/soc-training/components/SOCModuleInterviewTab';

const mod = modules[5];

const overviewData: ModuleOverviewData = {
  moduleNumber: 6,
  title: mod.title,
  subtitle: mod.subtitle,
  description: mod.description,
  duration: mod.duration,
  labCount: mod.labs,
  icon: FileText,
  outcomes: mod.outcomes,
  tools: mod.tools,
  labFlow: mod.labFlow,
  topics: mod.topics,
  prevModule: { number: 5, title: modules[4].title },
  nextModule: { number: 7, title: modules[6].title },
};

const tabs = [
  { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen },
  { id: 'logs', label: 'Log Explorer & Timeline', icon: FileText },
  { id: 'investigation', label: 'Investigation Lab', icon: Search },
  { id: 'interview', label: 'Interview Prep', icon: MessageSquare },
];

const SOCEnvironmentModule6: React.FC = () => {
  const [started, setStarted] = useState(false);
  const [activeTab, setActiveTab] = useState('knowledge');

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
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/30"><FileText className="w-5 h-5 text-primary" /></div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-primary tracking-widest">SOC L1 — MODULE 6</span>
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
          {activeTab === 'knowledge' ? <KnowledgeBase5W1H topics={MODULE6_KB_TOPICS} /> : activeTab === 'investigation' ? <ModuleInvestigationLab moduleId={6} /> : activeTab === 'interview' ? <SOCModuleInterviewTab moduleNumber={6} moduleTitle={mod.title} /> : <LogExplorerTimeline />}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SOCEnvironmentModule6;
