import React, { useState, useMemo } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { KnowledgeBase5W1H } from '@/simulation/soc-training/components/KnowledgeBase5W1H';
import { SOCMentorPanel } from '@/components/mentor/SOCMentorPanel';
import { ModuleOverview, type ModuleOverviewData } from '@/components/modules/ModuleOverview';
import { modules, stageInfo } from '@/data/modules';
import { cn } from '@/lib/utils';
import {
  MODULE7_KB_TOPICS, MODULE8_KB_TOPICS, MODULE9_KB_TOPICS,
  MODULE10_KB_TOPICS, MODULE11_KB_TOPICS, MODULE12_KB_TOPICS,
  MODULE13_KB_TOPICS, MODULE14_KB_TOPICS, MODULE15_KB_TOPICS,
} from '@/data/kbModules7to15';
import {
  MODULE16_KB_TOPICS, MODULE17_KB_TOPICS, MODULE18_KB_TOPICS, MODULE19_KB_TOPICS,
} from '@/data/kbModules16to19';
import {
  BookOpen, Monitor, Network, Database, Shield, Users,
  AlertTriangle, Search, Activity, FileText, Target, Crosshair,
  Scale, Flame, Clock, Award, ArrowLeft,
  type LucideIcon
} from 'lucide-react';

const moduleIcons: Record<number, LucideIcon> = {
  7: Monitor,
  8: Network,
  9: Database,
  10: Shield,
  11: Target,
  12: Crosshair,
  13: Search,
  14: AlertTriangle,
  15: Activity,
  16: Scale,
  17: Flame,
  18: Clock,
  19: Award,
};

const moduleKBTopics: Record<number, typeof MODULE7_KB_TOPICS> = {
  7: MODULE7_KB_TOPICS,
  8: MODULE8_KB_TOPICS,
  9: MODULE9_KB_TOPICS,
  10: MODULE10_KB_TOPICS,
  11: MODULE11_KB_TOPICS,
  12: MODULE12_KB_TOPICS,
  13: MODULE13_KB_TOPICS,
  14: MODULE14_KB_TOPICS,
  15: MODULE15_KB_TOPICS,
  16: MODULE16_KB_TOPICS,
  17: MODULE17_KB_TOPICS,
  18: MODULE18_KB_TOPICS,
  19: MODULE19_KB_TOPICS,
};

const SOCEnvironmentGeneric: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const moduleId = parseInt(id || '0', 10);

  const mod = useMemo(() => modules.find(m => m.id === moduleId), [moduleId]);

  const [started, setStarted] = useState(false);
  const [activeTab, setActiveTab] = useState('knowledge');

  if (!mod || moduleId < 7 || moduleId > 19) {
    return <Navigate to="/curriculum" replace />;
  }

  const Icon = moduleIcons[moduleId] || BookOpen;
  const stage = stageInfo[mod.stage];
  const kbTopics = moduleKBTopics[moduleId];

  const prevMod = moduleId > 1 ? modules.find(m => m.id === moduleId - 1) : undefined;
  const nextMod = modules.find(m => m.id === moduleId + 1);

  const overviewData: ModuleOverviewData = {
    moduleNumber: moduleId,
    title: mod.title,
    subtitle: mod.subtitle,
    description: mod.description,
    duration: mod.duration,
    labCount: mod.labs,
    icon: Icon,
    outcomes: mod.outcomes,
    tools: mod.tools,
    labFlow: mod.labFlow,
    topics: mod.topics,
    stageName: stage.name,
    prevModule: prevMod ? { number: prevMod.id, title: prevMod.title } : undefined,
    nextModule: nextMod ? { number: nextMod.id, title: nextMod.title } : undefined,
  };

  const tabs = [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ];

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

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-6">
        {/* Module Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-primary tracking-widest uppercase">
                    Module {moduleId}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full border border-border/50 bg-secondary/30 text-muted-foreground">
                    {stage.name}
                  </span>
                </div>
                <h1 className="text-xl font-bold">{mod.title}</h1>
              </div>
            </div>
            <Link to="/curriculum" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-primary/5 border border-transparent hover:border-primary/20">
              <ArrowLeft className="w-3.5 h-3.5" />Back to Curriculum
            </Link>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 p-1.5 rounded-xl bg-card/50 border border-border/40 mb-6 overflow-x-auto">
          {tabs.map(tab => {
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap',
                  activeTab === tab.id
                    ? 'bg-primary/10 text-primary border border-primary/20'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30'
                )}
              >
                <TabIcon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="min-h-[60vh]">
          {activeTab === 'knowledge' && kbTopics && (
            <KnowledgeBase5W1H topics={kbTopics} />
          )}
          {activeTab === 'mentor' && (
            <SOCMentorPanel />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SOCEnvironmentGeneric;
