import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EndpointExplorer } from '@/simulation/soc-training/components/EndpointExplorer';
import { KnowledgeBase5W1H } from '@/simulation/soc-training/components/KnowledgeBase5W1H';
import { SOCMentorPanel } from '@/components/mentor/SOCMentorPanel';
import { MODULE2_KB_TOPICS } from '@/simulation/soc-training/data/module2Data';
import { cn } from '@/lib/utils';
import { Monitor, BookOpen, Activity } from 'lucide-react';

const tabs = [
  { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen },
  { id: 'endpoints', label: 'Endpoint Explorer', icon: Monitor },
];

const SOCEnvironmentModule2: React.FC = () => {
  const [activeTab, setActiveTab] = useState('knowledge');
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
          <div className="max-w-[1400px] mx-auto px-4 py-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 border border-primary/30"><Monitor className="w-5 h-5 text-primary" /></div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-primary tracking-widest">SOC L1 — MODULE 2</span>
                  <span className="text-[10px] text-muted-foreground px-2 py-0.5 rounded bg-secondary/30 flex items-center gap-1"><Activity className="w-3 h-3" />LIVE ENVIRONMENT</span>
                </div>
                <h1 className="text-lg font-bold mt-0.5">Infrastructure & Endpoint Awareness</h1>
              </div>
            </div>
          </div>
        </div>
        <div className="border-b border-border/30 bg-secondary/5">
          <div className="max-w-[1400px] mx-auto px-4">
            <div className="flex items-center gap-1 overflow-x-auto py-2">
              {tabs.map(tab => { const Icon = tab.icon; return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={cn('flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap', activeTab === tab.id ? 'bg-primary/10 text-primary border border-primary/30' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30')}>
                  <Icon className="w-4 h-4" /><span>{tab.label}</span>
                </button>
              ); })}
            </div>
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto px-4 py-6">
          {activeTab === 'knowledge' ? <KnowledgeBase5W1H topics={MODULE2_KB_TOPICS} /> : <EndpointExplorer />}
        </div>
      </main>
      <Footer />
      <SOCMentorPanel activeTab={activeTab} />
    </div>
  );
};
export default SOCEnvironmentModule2;
