// Portal KB — Operational Runbooks (checklists, quick-reference procedures)
// DISTINCT from Modules (which is the topic explorer with 5W1H deep-dives)
import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole, type RoleModuleContent } from '../types';
import { ALL_L1_CONTENT } from '../content/l1Content';
import { ALL_L2_CONTENT } from '../content/l2Content';
import { ALL_L3_CONTENT } from '../content/l3Content';
import {
  Search, CheckSquare, Square, ChevronRight, Shield, AlertTriangle,
  ArrowUpRight, Wrench, Clock, BookOpen, Filter, RotateCcw
} from 'lucide-react';
import { Button } from '@/components/ui/button';

function getContentForRole(role: SOCRole): RoleModuleContent[] {
  switch (role) {
    case 'soc_l1': return ALL_L1_CONTENT;
    case 'soc_l2': return ALL_L2_CONTENT;
    case 'soc_l3': return ALL_L3_CONTENT;
  }
}

interface Props { role: SOCRole; }

type RunbookFilter = 'all' | 'incomplete' | 'complete';

export const PortalKB = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const content = getContentForRole(role);
  const [selectedModuleId, setSelectedModuleId] = useState(content[0]?.moduleId ?? 1);
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [checkedActions, setCheckedActions] = useState<Record<string, Set<number>>>({});
  const [filter, setFilter] = useState<RunbookFilter>('all');
  const [actionLog, setActionLog] = useState<string[]>([]);

  const moduleContent = content.find(c => c.moduleId === selectedModuleId);
  const topic = moduleContent?.topics[selectedTopicIdx];
  const topicKey = `${selectedModuleId}-${selectedTopicIdx}`;

  const toggleAction = (actionIdx: number) => {
    setCheckedActions(prev => {
      const next = { ...prev };
      const set = new Set(next[topicKey] || []);
      if (set.has(actionIdx)) {
        set.delete(actionIdx);
      } else {
        set.add(actionIdx);
        const action = topic?.keyActions[actionIdx];
        if (action) {
          setActionLog(prev => [`[${new Date().toLocaleTimeString()}] ✓ ${action}`, ...prev.slice(0, 19)]);
        }
      }
      next[topicKey] = set;
      return next;
    });
  };

  const resetChecklist = () => {
    setCheckedActions(prev => {
      const next = { ...prev };
      delete next[topicKey];
      return next;
    });
  };

  const checkedSet = checkedActions[topicKey] || new Set();
  const totalActions = topic?.keyActions.length ?? 0;
  const completedActions = checkedSet.size;
  const progress = totalActions > 0 ? (completedActions / totalActions) * 100 : 0;

  const filteredModules = useMemo(() => {
    const allModules = content;
    if (!searchQuery.trim() && filter === 'all') return allModules;
    const q = searchQuery.toLowerCase();
    return allModules.filter(m => {
      const matchesSearch = !q || m.moduleTitle.toLowerCase().includes(q) ||
        m.topics.some(t => t.topic.toLowerCase().includes(q));
      if (!matchesSearch) return false;
      if (filter === 'all') return true;
      const hasProgress = m.topics.some((_, tIdx) => {
        const key = `${m.moduleId}-${tIdx}`;
        return (checkedActions[key]?.size ?? 0) > 0;
      });
      const allComplete = m.topics.every((t, tIdx) => {
        const key = `${m.moduleId}-${tIdx}`;
        return (checkedActions[key]?.size ?? 0) >= t.keyActions.length;
      });
      return filter === 'complete' ? allComplete : !allComplete && hasProgress;
    });
  }, [searchQuery, content, filter, checkedActions]);

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="rounded-lg border border-border/30 bg-card/30 p-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold"
            style={{ borderColor: `hsl(${config.accentHue} / 0.3)`, backgroundColor: `hsl(${config.accentHue} / 0.08)`, color: `hsl(${config.accentForeground})` }}>
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-base font-bold text-foreground tracking-tight">
              {role === 'soc_l1' ? 'Runbooks' : role === 'soc_l2' ? 'Correlation Playbooks' : 'Risk Analysis Procedures'}
            </h1>
            <p className="text-[11px] text-muted-foreground">Step-by-step operational checklists. Track your progress through each procedure.</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        {/* Sidebar — Procedure List */}
        <div className="w-full lg:w-72 shrink-0 space-y-3">
          {/* Search & Filter */}
          <div className="rounded-lg border border-border/30 bg-card/30 p-3 space-y-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-muted-foreground/40" />
              <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search procedures..."
                className="w-full pl-8 pr-3 py-2 rounded-md bg-background border border-border/30 text-xs text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-border/60" />
            </div>
            <div className="flex gap-1">
              {(['all', 'incomplete', 'complete'] as const).map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className={cn('flex-1 px-2 py-1 rounded text-[9px] font-mono uppercase tracking-wider transition-colors',
                    filter === f ? 'bg-muted/40 text-foreground' : 'text-muted-foreground/50 hover:text-muted-foreground')}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Module Selector */}
          <div className="rounded-lg border border-border/30 bg-card/30 p-3">
            <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2 px-1">Procedure Groups</p>
            <div className="space-y-1 max-h-[30vh] overflow-y-auto">
              {filteredModules.map(mod => {
                const modComplete = mod.topics.every((t, tIdx) => {
                  const key = `${mod.moduleId}-${tIdx}`;
                  return (checkedActions[key]?.size ?? 0) >= t.keyActions.length;
                });
                const modStarted = mod.topics.some((_, tIdx) => {
                  const key = `${mod.moduleId}-${tIdx}`;
                  return (checkedActions[key]?.size ?? 0) > 0;
                });
                return (
                  <button key={mod.moduleId} onClick={() => { setSelectedModuleId(mod.moduleId); setSelectedTopicIdx(0); }}
                    className={cn('w-full text-left px-3 py-2 rounded-md text-xs transition-all flex items-center gap-2',
                      selectedModuleId === mod.moduleId ? 'bg-muted/30 text-foreground font-medium' : 'text-muted-foreground hover:text-foreground hover:bg-muted/10')}>
                    {modComplete ? <CheckSquare className="w-3 h-3 text-emerald-400 flex-shrink-0" /> :
                      modStarted ? <Square className="w-3 h-3 text-amber-400 flex-shrink-0" /> :
                        <Square className="w-3 h-3 text-muted-foreground/30 flex-shrink-0" />}
                    <span className="flex-1 truncate">{mod.moduleTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Procedure Steps (Topics) */}
          {moduleContent && (
            <div className="rounded-lg border border-border/30 bg-card/30 p-3 space-y-1">
              <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2 px-1">
                Procedures ({moduleContent.topics.length})
              </p>
              {moduleContent.topics.map((t, idx) => {
                const tKey = `${selectedModuleId}-${idx}`;
                const tChecked = checkedActions[tKey]?.size ?? 0;
                const tTotal = t.keyActions.length;
                const tDone = tChecked >= tTotal;
                return (
                  <button key={idx} onClick={() => setSelectedTopicIdx(idx)}
                    className={cn('w-full text-left px-3 py-2 rounded-md text-xs transition-all flex items-center gap-2',
                      idx === selectedTopicIdx ? 'bg-muted/30 text-foreground font-medium' : 'text-muted-foreground hover:text-foreground hover:bg-muted/10')}
                    style={idx === selectedTopicIdx ? { borderLeft: `2px solid hsl(${config.accentHue})` } : { borderLeft: '2px solid transparent' }}>
                    {tDone ? <CheckSquare className="w-3 h-3 text-emerald-400 flex-shrink-0" /> :
                      tChecked > 0 ? <Square className="w-3 h-3 text-amber-400 flex-shrink-0" /> :
                        <Square className="w-3 h-3 text-muted-foreground/30 flex-shrink-0" />}
                    <span className="flex-1 truncate">{t.topic}</span>
                    {tChecked > 0 && !tDone && (
                      <span className="text-[9px] font-mono text-amber-400/60">{tChecked}/{tTotal}</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Main — Runbook Checklist */}
        <div className="flex-1 space-y-3">
          {topic ? (
            <>
              {/* Procedure Header */}
              <div className="rounded-lg border border-border/30 bg-card/30 p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h2 className="text-sm font-bold text-foreground tracking-tight">{topic.topic}</h2>
                    <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">{topic.guidance}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="ghost" className="text-[10px] h-7 gap-1 text-muted-foreground" onClick={resetChecklist}>
                      <RotateCcw className="w-3 h-3" /> Reset
                    </Button>
                  </div>
                </div>
                {/* Progress Bar */}
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest">Progress</span>
                    <span className="text-[10px] font-mono text-foreground">{completedActions}/{totalActions}</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted/20 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${progress}%`, backgroundColor: progress === 100 ? 'hsl(142 70% 45%)' : `hsl(${config.accentHue})` }} />
                  </div>
                </div>
              </div>

              {/* Interactive Action Checklist */}
              <div className="rounded-lg border border-border/30 bg-card/30 p-4">
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400/80 mb-3 flex items-center gap-2">
                  <Shield className="w-3 h-3" /> Action Checklist
                </h3>
                <div className="space-y-1">
                  {topic.keyActions.map((action, i) => {
                    const checked = checkedSet.has(i);
                    return (
                      <button key={i} onClick={() => toggleAction(i)}
                        className={cn('w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-md border transition-all',
                          checked ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-border/10 bg-muted/5 hover:border-border/30 hover:bg-muted/10')}>
                        {checked ?
                          <CheckSquare className="w-4 h-4 text-emerald-400 flex-shrink-0" /> :
                          <Square className="w-4 h-4 text-muted-foreground/30 flex-shrink-0" />}
                        <span className={cn('text-xs', checked ? 'text-emerald-300/80 line-through' : 'text-foreground/90')}>{action}</span>
                      </button>
                    );
                  })}
                </div>
                {progress === 100 && (
                  <div className="mt-3 px-3 py-2 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-center">
                    <p className="text-[10px] font-mono text-emerald-400">✓ PROCEDURE COMPLETE</p>
                  </div>
                )}
              </div>

              {/* Boundaries & Escalation — side by side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-lg border border-destructive/10 bg-card/30 p-4">
                  <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-destructive/70 mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-3 h-3" /> Don't Do
                  </h3>
                  <ul className="space-y-1">
                    {topic.boundaries.map((b, i) => (
                      <li key={i} className="text-[11px] text-foreground/70 flex items-start gap-2 px-1 py-1">
                        <span className="text-destructive/50 mt-0.5 font-mono text-[10px]">✕</span> {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-amber-500/10 bg-card/30 p-4">
                  <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400/70 mb-2 flex items-center gap-2">
                    <ArrowUpRight className="w-3 h-3" /> Escalation Trigger
                  </h3>
                  <p className="text-[11px] text-foreground/70 leading-relaxed">{topic.escalation}</p>
                </div>
              </div>

              {/* Tools Quick Ref */}
              <div className="rounded-lg border border-border/20 bg-card/20 p-3">
                <h3 className="text-[9px] font-mono font-bold uppercase tracking-widest text-muted-foreground/50 mb-2 flex items-center gap-1">
                  <Wrench className="w-3 h-3" /> Tools
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {topic.tools.map((t, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-muted/15 text-[10px] text-foreground/60 border border-border/10 font-mono">{t}</span>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="rounded-lg border border-border/30 bg-card/30 p-8 text-center">
              <p className="text-sm text-muted-foreground">Select a procedure to begin.</p>
            </div>
          )}

          {/* Session Activity Log */}
          {actionLog.length > 0 && (
            <div className="rounded-lg border border-border/20 bg-card/20 p-3">
              <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5">Session Log</p>
              <div className="space-y-0.5 max-h-28 overflow-y-auto">
                {actionLog.map((log, i) => (
                  <p key={i} className="text-[10px] text-muted-foreground font-mono">{log}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
