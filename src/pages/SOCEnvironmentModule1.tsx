import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnterpriseAssetInventory } from '@/simulation/soc-training/components/EnterpriseAssetInventory';
import { BusinessImpactConsole } from '@/simulation/soc-training/components/BusinessImpactConsole';
import { SOCRoleSimulator } from '@/simulation/soc-training/components/SOCRoleSimulator';
import { DataClassificationEngine } from '@/simulation/soc-training/components/DataClassificationEngine';
import { KnowledgeBase5W1H } from '@/simulation/soc-training/components/KnowledgeBase5W1H';
import { SOCInvestigationLab } from '@/simulation/soc-training/components/SOCInvestigationLab';

import { ModuleOverview, type ModuleOverviewData } from '@/components/modules/ModuleOverview';
import { modules } from '@/data/modules';
import { cn } from '@/lib/utils';
import { Shield, Server, AlertTriangle, Users, Lock, BookOpen, Search, Activity, ArrowLeft, MessageSquare, FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SOCModuleInterviewTab } from '@/simulation/soc-training/components/SOCModuleInterviewTab';
import { getLabsForModule } from '@/simulation/labs/allModuleLabs';
import { LabEngine } from '@/simulation/labs/LabEngine';
import type { LabDefinition } from '@/simulation/labs/LabEngine';
import { getLabOperationalContext } from '@/simulation/labs/labCyberOPSMapping';

const REQUIRED_LAB_PHASES: Array<LabDefinition['steps'][number]['phase']> = [
  'concept',
  'tool_intro',
  'guided',
  'demo',
  'hands_on',
  'interpret',
  'takeaway',
];

const mod = modules[0]; // Module 1

const overviewData: ModuleOverviewData = {
  moduleNumber: 1,
  title: mod.title,
  subtitle: mod.subtitle,
  description: mod.description,
  duration: mod.duration,
  labCount: mod.labs,
  icon: Shield,
  outcomes: mod.outcomes,
  tools: mod.tools,
  labFlow: mod.labFlow,
  topics: mod.topics,
  nextModule: { number: 2, title: modules[1].title },
};

const tabs = [
  { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
  { id: 'hands-on', label: 'Hands-On Labs', icon: FlaskConical, description: 'Interactive IRP & scenario labs' },
  { id: 'assets', label: 'Asset Inventory', icon: Server, description: 'Enterprise infrastructure explorer' },
  { id: 'impact', label: 'Business Impact', icon: AlertTriangle, description: 'Incident consequence analysis' },
  { id: 'roles', label: 'SOC Roles', icon: Users, description: 'Team structure & workflow' },
  { id: 'classification', label: 'Data Classification', icon: Lock, description: 'Interactive classification engine' },
  { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'First SOC investigation' },
  { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
];

const SOCEnvironmentModule1: React.FC = () => {
  const [started, setStarted] = useState(false);
  const [activeTab, setActiveTab] = useState('knowledge');
  const [activeLab, setActiveLab] = useState<LabDefinition | null>(null);

  const moduleLabs = getLabsForModule(1);
  const guidelineLabs = moduleLabs.filter((lab) =>
    REQUIRED_LAB_PHASES.every((phase) => lab.steps.some((step) => step.phase === phase))
  );
  const visibleLabs = (guidelineLabs.length > 0 ? guidelineLabs : moduleLabs)
    .slice()
    .sort((a, b) => Number(b.id.includes('irp')) - Number(a.id.includes('irp')));
  const hiddenLabsCount = moduleLabs.length - visibleLabs.length;

  const renderContent = () => {
    switch (activeTab) {
      case 'knowledge': return <KnowledgeBase5W1H />;
      case 'hands-on':
        if (activeLab) {
          return <LabEngine lab={activeLab} onComplete={() => setActiveLab(null)} onExit={() => setActiveLab(null)} />;
        }

        return (
          <div className="space-y-4">
            {hiddenLabsCount > 0 && (
              <div className="rounded-lg border border-border/60 bg-card/40 px-4 py-3 text-xs text-muted-foreground">
                Showing guideline-aligned labs ({visibleLabs.length}/{moduleLabs.length}). Legacy labs are hidden until fully upgraded to the complete 7-phase flow.
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleLabs.map((lab) => {
                const context = getLabOperationalContext(lab.moduleId);

                return (
                  <button
                    key={lab.id}
                    onClick={() => setActiveLab(lab)}
                    className="text-left p-5 rounded-xl border border-border/50 bg-card/50 hover:bg-primary/5 hover:border-primary/30 transition-all group"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <FlaskConical className="w-4 h-4 text-primary" />
                      <span className="text-[10px] font-bold text-primary tracking-widest uppercase">{lab.difficulty} • {lab.duration} min</span>
                    </div>
                    <h3 className="text-sm font-semibold group-hover:text-primary transition-colors mb-1">{lab.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">{lab.description}</p>
                    <p className="mt-2 text-[11px] text-muted-foreground">
                      Primary Console: <span className="text-foreground">{context.primaryConsole}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1">
                      {lab.tags?.slice(0, 4).map(tag => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary/50 text-muted-foreground">{tag}</span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      case 'assets': return <EnterpriseAssetInventory />;
      case 'impact': return <BusinessImpactConsole />;
      case 'roles': return <SOCRoleSimulator />;
      case 'classification': return <DataClassificationEngine />;
      case 'investigation': return <SOCInvestigationLab />;
      case 'interview': return <SOCModuleInterviewTab moduleNumber={1} moduleTitle={mod.title} />;
      default: return null;
    }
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

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Header Bar */}
        <div className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
          <div className="max-w-[1400px] mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/30">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-primary tracking-widest">SOC L1 — MODULE 1</span>
                    <span className="text-[10px] text-muted-foreground px-2 py-0.5 rounded bg-secondary/30 flex items-center gap-1">
                      <Activity className="w-3 h-3" />LIVE ENVIRONMENT
                    </span>
                  </div>
                  <h1 className="text-lg font-bold mt-0.5">{mod.title}</h1>
                </div>
              </div>
              <Link to="/curriculum" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-primary/5 border border-transparent hover:border-primary/20">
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
                  <button key={tab.id} onClick={() => { setActiveTab(tab.id); if (tab.id !== 'hands-on') setActiveLab(null); }}
                    className={cn('flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap',
                      isActive ? 'bg-primary/10 text-primary border border-primary/30' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30')}>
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
              {React.createElement(tabs.find(t => t.id === activeTab)!.icon, { className: 'w-4 h-4 text-primary' })}
              {tabs.find(t => t.id === activeTab)!.label}
            </h2>
            <p className="text-xs text-muted-foreground">{tabs.find(t => t.id === activeTab)!.description}</p>
          </div>
          {renderContent()}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SOCEnvironmentModule1;
