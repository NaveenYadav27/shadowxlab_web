// Portal Modules — Role-Filtered Module Explorer
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole, type RoleModuleContent } from '../types';
import { L1_CONTENT } from '../content/l1Content';
import { ALL_L2_CONTENT } from '../content/l2Content';
import { ALL_L3_CONTENT } from '../content/l3Content';
import { ChevronDown, ChevronRight, BookOpen, Shield, AlertTriangle, Target } from 'lucide-react';

interface Props { role: SOCRole; }

const CONTENT_MAP: Record<SOCRole, RoleModuleContent[]> = {
  soc_l1: L1_CONTENT,
  soc_l2: ALL_L2_CONTENT,
  soc_l3: ALL_L3_CONTENT,
};

const TAB_LABELS = ['WHAT', 'WHY', 'WHO', 'WHEN', 'WHERE', 'HOW'] as const;
type TabKey = 'what' | 'why' | 'who' | 'when' | 'where' | 'how';

export const PortalModules = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const content = CONTENT_MAP[role];
  const [expandedModule, setExpandedModule] = useState<number | null>(content[0]?.moduleId ?? null);
  const [expandedTopic, setExpandedTopic] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState<TabKey>('what');

  const currentModule = content.find(m => m.moduleId === expandedModule);
  const currentTopic = currentModule?.topics[expandedTopic ?? 0];

  return (
    <div className="container mx-auto px-4 py-6 space-y-4">
      <div className="rounded-lg border border-border/30 bg-card/30 p-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold" style={{ borderColor: `hsl(${config.accentHue} / 0.3)`, backgroundColor: `hsl(${config.accentHue} / 0.08)`, color: `hsl(${config.accentForeground})` }}>{config.shortLabel}</div>
          <div>
            <h1 className="text-base font-bold text-foreground tracking-tight">{config.label} — Modules</h1>
            <p className="text-[11px] text-muted-foreground">Role-specific module content. {content.length} modules available.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Module List */}
        <div className="lg:col-span-1 space-y-1 max-h-[70vh] overflow-y-auto">
          {content.map(mod => (
            <button key={mod.moduleId} onClick={() => { setExpandedModule(mod.moduleId); setExpandedTopic(0); setActiveTab('what'); }} className={cn('w-full text-left px-3 py-2.5 rounded-lg border transition-all', expandedModule === mod.moduleId ? 'border-border/60 bg-card/60' : 'border-border/15 bg-card/10 hover:border-border/30')}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-muted-foreground/50">M{mod.moduleId}</span>
                <ChevronRight className={cn('w-3 h-3 text-muted-foreground/30 transition-transform', expandedModule === mod.moduleId && 'rotate-90')} />
              </div>
              <p className="text-xs font-semibold text-foreground tracking-tight mt-0.5">{mod.moduleTitle}</p>
              <p className="text-[10px] text-muted-foreground/60 mt-0.5 line-clamp-2">{mod.roleFocus}</p>
            </button>
          ))}
        </div>

      {/* Module Detail */}
        <div className="lg:col-span-3">
          {currentModule ? (
            <div className="space-y-3">
              <div className="rounded-lg border border-border/30 bg-card/30 p-4">
                <h2 className="text-sm font-bold text-foreground">M{currentModule.moduleId} — {currentModule.moduleTitle}</h2>
                <p className="text-[11px] text-muted-foreground mt-0.5">{currentModule.roleFocus}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* Topic List */}
                <div className="md:col-span-1 space-y-1 max-h-[65vh] overflow-y-auto rounded-lg border border-border/30 bg-card/30 p-3">
                  <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5">Topics ({currentModule.topics.length})</p>
                  {currentModule.topics.map((topic, i) => (
                    <button key={i} onClick={() => { setExpandedTopic(i); setActiveTab('what'); }} className={cn('w-full text-left px-3 py-2 rounded-md border transition-all', expandedTopic === i ? 'border-border/50 bg-muted/20' : 'border-border/10 bg-muted/5 hover:border-border/30')}>
                      <p className="text-xs font-semibold text-foreground">{topic.topic}</p>
                    </button>
                  ))}
                </div>

                {/* Topic Detail with 5W1H Tabs */}
                <div className="md:col-span-2 max-h-[65vh] overflow-y-auto rounded-lg border border-border/30 bg-card/30 p-4">
                  {currentTopic ? (
                    <div className="space-y-3">
                      <h3 className="text-xs font-bold text-foreground">{currentTopic.topic}</h3>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">{currentTopic.guidance}</p>

                      {/* 5W1H Tabs */}
                      <div className="flex gap-0.5 border-b border-border/20 pb-1">
                        {TAB_LABELS.map(tab => (
                          <button key={tab} onClick={() => setActiveTab(tab.toLowerCase() as TabKey)} className={cn('px-2.5 py-1 rounded-t text-[9px] font-mono font-bold uppercase tracking-wider transition-colors', activeTab === tab.toLowerCase() ? 'text-foreground bg-muted/40' : 'text-muted-foreground/50 hover:text-muted-foreground')}>{tab}</button>
                        ))}
                      </div>

                      <div className="p-3 rounded-md bg-muted/5 border border-border/10">
                        <p className="text-[11px] text-foreground/80 leading-relaxed">{currentTopic[activeTab]}</p>
                      </div>

                      {/* Key Actions & Boundaries */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                        <div>
                          <p className="text-[9px] font-mono text-emerald-400/60 uppercase tracking-widest mb-1.5">Key Actions</p>
                          {currentTopic.keyActions.map((action, i) => (
                            <div key={i} className="flex items-center gap-2 px-2 py-1 text-[10px] text-emerald-300/80">
                              <Shield className="w-2.5 h-2.5 flex-shrink-0" /> {action}
                            </div>
                          ))}
                        </div>
                        <div>
                          <p className="text-[9px] font-mono text-destructive/60 uppercase tracking-widest mb-1.5">Boundaries</p>
                          {currentTopic.boundaries.map((b, i) => (
                            <div key={i} className="flex items-center gap-2 px-2 py-1 text-[10px] text-destructive/70">
                              <AlertTriangle className="w-2.5 h-2.5 flex-shrink-0" /> {b}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tools & Escalation */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                        <div className="p-2.5 rounded-md bg-muted/5 border border-border/10">
                          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1">Tools</p>
                          <div className="flex flex-wrap gap-1">
                            {currentTopic.tools.map((tool, i) => (
                              <span key={i} className="px-2 py-0.5 rounded bg-muted/15 text-[10px] text-foreground/70 border border-border/10 font-mono">{tool}</span>
                            ))}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-md bg-orange-500/5 border border-orange-500/10">
                          <p className="text-[9px] font-mono text-orange-400/60 uppercase tracking-widest mb-1">Escalation</p>
                          <p className="text-[10px] text-orange-300/70">{currentTopic.escalation}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground/50">Select a topic</p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-border/20 bg-card/10 p-8 flex items-center justify-center">
              <p className="text-xs text-muted-foreground/50">Select a module to view content</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
