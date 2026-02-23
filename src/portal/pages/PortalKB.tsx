// Portal KB — Elite role-specific Knowledge Base
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { modules } from '@/data/modules';
import { PORTAL_CONFIGS, type SOCRole, type RoleModuleContent } from '../types';
import { ALL_L1_CONTENT } from '../content/l1Content';
import { ALL_L2_CONTENT } from '../content/l2Content';
import { ALL_L3_CONTENT } from '../content/l3Content';

function getContentForRole(role: SOCRole): RoleModuleContent[] {
  switch (role) {
    case 'soc_l1': return ALL_L1_CONTENT;
    case 'soc_l2': return ALL_L2_CONTENT;
    case 'soc_l3': return ALL_L3_CONTENT;
  }
}

const TABS = [
  { key: 'what', label: 'WHAT' },
  { key: 'why', label: 'WHY' },
  { key: 'who', label: 'WHO' },
  { key: 'when', label: 'WHEN' },
  { key: 'where', label: 'WHERE' },
  { key: 'how', label: 'HOW' },
] as const;

interface Props { role: SOCRole; }

export const PortalKB = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const content = getContentForRole(role);
  const [selectedModuleId, setSelectedModuleId] = useState(1);
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<string>('what');

  const moduleContent = content.find(c => c.moduleId === selectedModuleId);
  const topic = moduleContent?.topics[selectedTopicIdx];

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full lg:w-72 shrink-0 space-y-4">
          <div className="rounded-lg border border-border/30 bg-card/30 p-4">
            <h2 className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground mb-3">
              {config.tier} — Knowledge Base
            </h2>
            <select
              value={selectedModuleId}
              onChange={(e) => { setSelectedModuleId(Number(e.target.value)); setSelectedTopicIdx(0); }}
              className="w-full rounded-md bg-background border border-border/40 px-3 py-2 text-xs text-foreground focus:border-primary/40 focus:outline-none transition-colors"
            >
              {modules.map(m => (
                <option key={m.id} value={m.id}>M{m.id}: {m.title}</option>
              ))}
            </select>
          </div>

          {moduleContent && (
            <div className="rounded-lg border border-border/30 bg-card/30 p-3 space-y-0.5">
              <p className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-widest mb-2 px-2">Topics</p>
              {moduleContent.topics.map((t, idx) => (
                <button key={idx} onClick={() => setSelectedTopicIdx(idx)}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-md text-xs transition-all duration-150',
                    idx === selectedTopicIdx
                      ? 'text-foreground bg-muted/50 font-medium'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/20'
                  )}
                  style={idx === selectedTopicIdx ? { borderLeft: `2px solid hsl(${config.accentHue})` } : { borderLeft: '2px solid transparent' }}
                >
                  {t.topic}
                </button>
              ))}
            </div>
          )}

          {moduleContent && (
            <div className="rounded-lg border border-border/20 bg-card/20 p-3">
              <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1">Role Focus</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{moduleContent.roleFocus}</p>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-4">
          {topic ? (
            <>
              <div className="rounded-lg border border-border/30 bg-card/30 p-5">
                <h2 className="text-base font-bold text-foreground tracking-tight mb-2">{topic.topic}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{topic.guidance}</p>
              </div>

              {/* Tabs */}
              <div className="flex gap-0.5 border-b border-border/20 pb-px">
                {TABS.map(tab => (
                  <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                    className={cn(
                      'px-3 py-1.5 text-[10px] font-mono font-bold uppercase tracking-wider transition-all duration-150',
                      activeTab === tab.key
                        ? 'text-foreground'
                        : 'text-muted-foreground/50 hover:text-muted-foreground'
                    )}
                    style={activeTab === tab.key ? { borderBottom: `2px solid hsl(${config.accentHue})` } : undefined}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="rounded-lg border border-border/30 bg-card/30 p-5">
                <p className="text-sm text-foreground leading-relaxed">
                  {topic[activeTab as keyof typeof topic] as string}
                </p>
              </div>

              {/* Key Actions */}
              <div className="rounded-lg border border-border/30 bg-card/30 p-5">
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400/80 mb-3">Key Actions</h3>
                <ul className="space-y-1.5">
                  {topic.keyActions.map((a, i) => (
                    <li key={i} className="text-xs text-foreground/90 flex items-start gap-2.5">
                      <span className="text-emerald-500/60 mt-0.5 font-mono text-[10px]">▸</span> {a}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Boundaries */}
              <div className="rounded-lg border border-border/30 bg-card/30 p-5">
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-destructive/70 mb-3">Boundaries</h3>
                <ul className="space-y-1.5">
                  {topic.boundaries.map((b, i) => (
                    <li key={i} className="text-xs text-foreground/90 flex items-start gap-2.5">
                      <span className="text-destructive/50 mt-0.5 font-mono text-[10px]">✕</span> {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Escalation */}
              <div className="rounded-lg border border-border/30 bg-card/30 p-5">
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400/70 mb-2">Escalation</h3>
                <p className="text-xs text-foreground/90 leading-relaxed">{topic.escalation}</p>
              </div>

              {/* Tools */}
              <div className="flex flex-wrap gap-1.5">
                {topic.tools.map((t, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-md bg-muted/20 text-[10px] text-muted-foreground/70 border border-border/20 font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-lg border border-border/30 bg-card/30 p-8 text-center">
              <p className="text-sm text-muted-foreground">Select a module and topic to view content.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
