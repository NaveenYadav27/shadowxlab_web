// Portal Modules — Role-Filtered Module Explorer (Grid Layout)
import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole, type RoleModuleContent } from '../types';
import { ALL_L1_CONTENT } from '../content/l1Content';
import { ALL_L2_CONTENT } from '../content/l2Content';
import { ALL_L3_CONTENT } from '../content/l3Content';
import { getTopicLabsForModule } from '../labs/topicLabs';
import { ChevronDown, ChevronRight, Shield, AlertTriangle, X, ArrowLeft, ArrowRight, LayoutGrid, Terminal, Clock, Beaker } from 'lucide-react';

interface Props { role: SOCRole; }

const CONTENT_MAP: Record<SOCRole, RoleModuleContent[]> = {
  soc_l1: ALL_L1_CONTENT,
  soc_l2: ALL_L2_CONTENT,
  soc_l3: ALL_L3_CONTENT,
};

const TAB_LABELS = ['WHAT', 'WHY', 'WHO', 'WHEN', 'WHERE', 'HOW'] as const;
type TabKey = 'what' | 'why' | 'who' | 'when' | 'where' | 'how';

export const PortalModules = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const content = CONTENT_MAP[role];
  const [openModuleId, setOpenModuleId] = useState<number | null>(null);
  const [selectedTopic, setSelectedTopic] = useState(0);
  const [activeTab, setActiveTab] = useState<TabKey>('what');

  const openModule = content.find(m => m.moduleId === openModuleId);
  const currentTopic = openModule?.topics[selectedTopic];

  const handleOpenModule = (id: number) => {
    setOpenModuleId(id);
    setSelectedTopic(0);
    setActiveTab('what');
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-4">
      {/* Header */}
      <div className="rounded-lg border border-border/30 bg-card/30 p-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold" style={{ borderColor: `hsl(${config.accentHue} / 0.3)`, backgroundColor: `hsl(${config.accentHue} / 0.08)`, color: `hsl(${config.accentForeground})` }}>{config.shortLabel}</div>
          <div>
            <h1 className="text-base font-bold text-foreground tracking-tight">{config.label} — Modules</h1>
            <p className="text-[11px] text-muted-foreground">{content.length} modules available. Click a module to explore.</p>
          </div>
        </div>
      </div>

      {/* Module Grid */}
      {!openModule && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {content.map(mod => (
            <button
              key={mod.moduleId}
              onClick={() => handleOpenModule(mod.moduleId)}
              className="text-left rounded-lg border border-border/20 bg-card/20 p-4 hover:border-border/50 hover:bg-card/40 transition-all group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-muted/20 text-muted-foreground">M{mod.moduleId}</span>
                <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/30 group-hover:text-muted-foreground transition-colors" />
              </div>
              <p className="text-xs font-semibold text-foreground tracking-tight mb-1">{mod.moduleTitle}</p>
              <p className="text-[10px] text-muted-foreground/60 line-clamp-2 leading-relaxed">{mod.roleFocus}</p>
              <div className="mt-3 flex items-center gap-1.5">
                <span className="text-[9px] font-mono text-muted-foreground/40">{mod.topics.length} topics</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Expanded Module View */}
      {openModule && (
        <div className="space-y-3">
          {/* Module Header with Navigation */}
          <div className="rounded-lg border border-border/30 bg-card/30 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h2 className="text-sm font-bold text-foreground">M{openModule.moduleId} — {openModule.moduleTitle}</h2>
                <p className="text-[11px] text-muted-foreground mt-0.5">{openModule.roleFocus}</p>
              </div>
              <button onClick={() => setOpenModuleId(null)} className="p-1.5 rounded-md hover:bg-muted/20 transition-colors text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>
            {/* Navigation Bar: Back / Dashboard / Next */}
            {(() => {
              const currentIndex = content.findIndex(m => m.moduleId === openModule.moduleId);
              const prevModule = currentIndex > 0 ? content[currentIndex - 1] : null;
              const nextModule = currentIndex < content.length - 1 ? content[currentIndex + 1] : null;
              return (
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => prevModule && handleOpenModule(prevModule.moduleId)}
                    disabled={!prevModule}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[10px] font-medium border border-border/20 hover:border-border/40 hover:bg-muted/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    <span className="hidden sm:inline">{prevModule ? `M${prevModule.moduleId}` : 'Prev'}</span>
                  </button>
                  <button
                    onClick={() => setOpenModuleId(null)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[10px] font-medium border border-border/20 hover:border-border/40 hover:bg-muted/10 transition-colors"
                    style={{ borderColor: `hsl(${config.accentHue} / 0.2)`, color: `hsl(${config.accentForeground})` }}
                  >
                    <LayoutGrid className="w-3 h-3" />
                    Module Dashboard
                  </button>
                  <button
                    onClick={() => nextModule && handleOpenModule(nextModule.moduleId)}
                    disabled={!nextModule}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[10px] font-medium border border-border/20 hover:border-border/40 hover:bg-muted/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <span className="hidden sm:inline">{nextModule ? `M${nextModule.moduleId}` : 'Next'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              );
            })()}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Topic List */}
            <div className="md:col-span-1 space-y-1 max-h-[65vh] overflow-y-auto rounded-lg border border-border/30 bg-card/30 p-3">
              <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5">Topics ({openModule.topics.length})</p>
              {openModule.topics.map((topic, i) => (
                <button key={i} onClick={() => { setSelectedTopic(i); setActiveTab('what'); }} className={cn('w-full text-left px-3 py-2 rounded-md border transition-all', selectedTopic === i ? 'border-border/50 bg-muted/20' : 'border-border/10 bg-muted/5 hover:border-border/30')}>
                  <p className="text-xs font-semibold text-foreground">{topic.topic}</p>
                </button>
              ))}
            </div>

            {/* Topic Detail */}
            <div className="md:col-span-2 max-h-[65vh] overflow-y-auto rounded-lg border border-border/30 bg-card/30 p-4">
              {currentTopic ? (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-foreground">{currentTopic.topic}</h3>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{currentTopic.guidance}</p>

                  <div className="flex gap-0.5 border-b border-border/20 pb-1">
                    {TAB_LABELS.map(tab => (
                      <button key={tab} onClick={() => setActiveTab(tab.toLowerCase() as TabKey)} className={cn('px-2.5 py-1 rounded-t text-[9px] font-mono font-bold uppercase tracking-wider transition-colors', activeTab === tab.toLowerCase() ? 'text-foreground bg-muted/40' : 'text-muted-foreground/50 hover:text-muted-foreground')}>{tab}</button>
                    ))}
                  </div>

                  <div className="p-3 rounded-md bg-muted/5 border border-border/10">
                    <p className="text-[11px] text-foreground/80 leading-relaxed">{currentTopic[activeTab]}</p>
                  </div>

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

                  {/* Topic Lab */}
                  {(() => {
                    const topicLabs = getTopicLabsForModule(openModule.moduleId, role);
                    const lab = topicLabs[selectedTopic];
                    if (!lab) return null;
                    const diffColors: Record<string, string> = {
                      beginner: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
                      intermediate: 'text-amber-400 border-amber-500/20 bg-amber-500/5',
                      advanced: 'text-red-400 border-red-500/20 bg-red-500/5',
                    };
                    return (
                      <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Beaker className="w-3.5 h-3.5 text-primary" />
                            <span className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider">Topic Lab</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={cn('px-1.5 py-0.5 rounded text-[8px] font-mono font-bold uppercase border', diffColors[lab.difficulty])}>{lab.difficulty}</span>
                            <span className="text-[9px] text-muted-foreground flex items-center gap-1"><Clock className="w-2.5 h-2.5" />{lab.duration}m</span>
                          </div>
                        </div>
                        <p className="text-xs font-semibold text-foreground">{lab.title}</p>
                        <p className="text-[10px] text-muted-foreground leading-relaxed">{lab.scenario}</p>
                        <div className="flex flex-wrap gap-1">
                          {lab.tools.map(t => (
                            <span key={t} className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold uppercase border border-border/20 bg-muted/10 text-muted-foreground">{t}</span>
                          ))}
                        </div>
                        <div className="space-y-0.5">
                          {lab.steps.map((step, i) => (
                            <div key={i} className="flex items-start gap-1.5 text-[10px] text-foreground/70">
                              <span className="text-primary font-mono mt-0.5">{i + 1}.</span>
                              <span>{step}</span>
                            </div>
                          ))}
                        </div>
                        <div className="pt-1 border-t border-primary/10">
                          <p className="text-[9px] font-mono text-primary/60 uppercase tracking-wider">Expected Outcome</p>
                          <p className="text-[10px] text-foreground/70">{lab.expectedOutcome}</p>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground/50">Select a topic</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
