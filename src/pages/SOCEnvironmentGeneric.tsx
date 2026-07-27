import React, { useState, useMemo } from 'react';
import { useParams, Navigate, Link, useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { KnowledgeBase5W1H } from '@/simulation/soc-training/components/KnowledgeBase5W1H';

import { ModuleOverview, type ModuleOverviewData } from '@/components/modules/ModuleOverview';
import { ModuleInvestigationLab } from '@/simulation/soc-training/components/ModuleInvestigationLab';
import { MODULE_TABS } from '@/simulation/soc-training/components/ModuleSimulatorTabs';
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
  Scale, Flame, Clock, Award, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Home,
  FlaskConical, CheckCircle2,
  type LucideIcon
} from 'lucide-react';
import { SOCModuleInterviewTab } from '@/simulation/soc-training/components/SOCModuleInterviewTab';
import { getLabsByModule } from '@/simulation/labs/labDefinitions';
import { LabEngine } from '@/simulation/labs/LabEngine';
import type { LabDefinition } from '@/simulation/labs/LabEngine';
import { ConnectedLabFlow } from '@/simulation/labs/components/ConnectedLabFlow';
import { ModuleNavButtons } from '@/components/modules/ModuleNavButtons';
import { usePersistentModuleWorkspace } from '@/hooks/usePersistentModuleWorkspace';

// Lazy-load existing simulators
import { SIEMSimulator } from '@/simulation/cyberops/components/SIEMSimulator';
import { EDRSimulator } from '@/simulation/cyberops/components/EDRSimulator';
import { SOARSimulator } from '@/simulation/cyberops/components/SOARSimulator';
import { FirewallSimulator } from '@/simulation/cyberops/components/FirewallSimulator';
import { GRCDashboardSimulator } from '@/simulation/cyberops/components/GRCDashboardSimulator';
import { IDSIPSSimulator } from '@/simulation/cyberops/components/IDSIPSSimulator';
import { TicketingSimulator } from '@/simulation/cyberops/components/TicketingSimulator';
import { ThreatIntelFeed } from '@/simulation/cyberops/components/ThreatIntelFeed';
import { NetworkAnalyzerSimulator } from '@/simulation/cyberops/components/NetworkAnalyzerSimulator';
import { VulnScannerSimulator } from '@/simulation/cyberops/components/VulnScannerSimulator';

const moduleIcons: Record<number, LucideIcon> = {
  7: Monitor, 8: Network, 9: Database, 10: Shield, 11: Target, 12: Crosshair,
  13: Search, 14: AlertTriangle, 15: Activity, 16: Scale, 17: Flame, 18: Clock, 19: Award,
};

const moduleKBTopics: Record<number, typeof MODULE7_KB_TOPICS> = {
  7: MODULE7_KB_TOPICS, 8: MODULE8_KB_TOPICS, 9: MODULE9_KB_TOPICS,
  10: MODULE10_KB_TOPICS, 11: MODULE11_KB_TOPICS, 12: MODULE12_KB_TOPICS,
  13: MODULE13_KB_TOPICS, 14: MODULE14_KB_TOPICS, 15: MODULE15_KB_TOPICS,
  16: MODULE16_KB_TOPICS, 17: MODULE17_KB_TOPICS, 18: MODULE18_KB_TOPICS, 19: MODULE19_KB_TOPICS,
};

/** Map simulator tab IDs to CyberOPS simulator components */
const renderSimulator = (tabId: string, moduleId: number): React.ReactNode => {
  switch (tabId) {
    case 'endpoint-sim': return <EDRSimulator />;
    case 'network-sim': return <NetworkAnalyzerSimulator />;
    case 'siem-sim': return <SIEMSimulator />;
    case 'governance-sim': return <TicketingSimulator />;
    case 'triage-sim': return <SIEMSimulator />;
    case 'edr-sim': return <EDRSimulator />;
    case 'ti-sim': return <ThreatIntelFeed />;
    case 'ir-sim': return <SOARSimulator />;
    case 'soar-sim': return <SOARSimulator />;
    case 'grc-sim': return <GRCDashboardSimulator />;
    case 'multi-sim': return <SIEMSimulator />;
    case 'shift-sim': return <TicketingSimulator />;
    case 'assessment-sim': return <VulnScannerSimulator />;
    default: return null;
  }
};

const SOCEnvironmentGeneric: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const moduleId = parseInt(id || '0', 10);
  const mod = useMemo(() => modules.find(m => m.id === moduleId), [moduleId]);
  const moduleLabs = useMemo(() => getLabsByModule(moduleId), [moduleId]);

  const { started, setStarted, activeTab, setActiveTab } = usePersistentModuleWorkspace(moduleId);
  const [activeLab, setActiveLab] = useState<LabDefinition | null>(null);

  if (!mod || moduleId < 7 || moduleId > 19) {
    return <Navigate to="/curriculum" replace />;
  }

  const Icon = moduleIcons[moduleId] || BookOpen;
  const stage = stageInfo[mod.stage];
  const kbTopics = moduleKBTopics[moduleId];
  const tabs = MODULE_TABS[moduleId] || [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ];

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
                    <span className="text-[10px] font-bold text-primary tracking-widest">SOC L1 — MODULE {moduleId}</span>
                    <span className="text-[10px] text-muted-foreground px-2 py-0.5 rounded bg-secondary/30 flex items-center gap-1">
                      <Activity className="w-3 h-3" />{stage.name.toUpperCase()}
                    </span>
                  </div>
                  <h1 className="text-lg font-bold mt-0.5">{mod.title}</h1>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link to="/curriculum" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-primary/5 border border-border/30 hover:border-primary/20">
                  <Home className="w-3.5 h-3.5" />
                  <span>Curriculum</span>
                </Link>
                {prevMod && (
                  <Link to={prevMod.id <= 6 ? `/soc-environment/module-${prevMod.id}` : `/soc-environment/module/${prevMod.id}`} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-primary/5 border border-border/30 hover:border-primary/20">
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Module {prevMod.id}</span>
                  </Link>
                )}
                {nextMod && (
                  <Link to={nextMod.id <= 6 ? `/soc-environment/module-${nextMod.id}` : `/soc-environment/module/${nextMod.id}`} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-primary/5 border border-border/30 hover:border-primary/20">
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
          {activeTabMeta && activeTab !== 'knowledge' && activeTab !== 'mentor' && activeTab !== 'investigation' && (
            <div className="mb-4">
              <h2 className="text-sm font-semibold flex items-center gap-2">
                {React.createElement(activeTabMeta.icon, { className: 'w-4 h-4 text-primary' })}
                {activeTabMeta.label}
              </h2>
              <p className="text-xs text-muted-foreground">{activeTabMeta.description}</p>
            </div>
          )}

          <div className="min-h-[60vh]">
            {activeTab === 'knowledge' && kbTopics && (
              <KnowledgeBase5W1H topics={kbTopics} />
            )}
            {activeTab === 'investigation' && (
              <ModuleInvestigationLab moduleId={moduleId} />
            )}
            {activeTab === 'interview' && (
              <SOCModuleInterviewTab moduleNumber={moduleId} moduleTitle={mod.title} />
            )}
            {activeTab === 'hands-on' && (
              <ConnectedLabFlow moduleId={moduleId} />
            )}
            {activeTab === 'mentor' && (
              <div className="flex items-center justify-center min-h-[40vh] text-muted-foreground text-sm">
                <p>Click the <strong>AI SOC Mentor</strong> button in the bottom-right corner to chat with your mentor.</p>
              </div>
            )}
            {/* Simulator tabs */}
            {activeTab !== 'knowledge' && activeTab !== 'mentor' && activeTab !== 'investigation' && activeTab !== 'interview' && activeTab !== 'hands-on' && (
              renderSimulator(activeTab, moduleId)
            )}
          </div>
          <ModuleNavButtons moduleNumber={moduleId} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SOCEnvironmentGeneric;
