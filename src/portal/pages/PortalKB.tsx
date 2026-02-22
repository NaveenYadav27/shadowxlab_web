// Portal KB — Role-specific Knowledge Base viewer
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
  { key: 'what', label: 'WHAT', icon: '📌' },
  { key: 'why', label: 'WHY', icon: '💡' },
  { key: 'who', label: 'WHO', icon: '👤' },
  { key: 'when', label: 'WHEN', icon: '⏰' },
  { key: 'where', label: 'WHERE', icon: '📍' },
  { key: 'how', label: 'HOW', icon: '🔧' },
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
        {/* Left: Module & Topic Selection */}
        <div className="w-full lg:w-80 shrink-0 space-y-4">
          <div className={cn('rounded-xl border p-4', config.borderColor, config.bgColor)}>
            <h2 className={cn('text-sm font-bold mb-3', config.color)}>
              {config.icon} {config.shortLabel} Knowledge Base
            </h2>
            <select
              value={selectedModuleId}
              onChange={(e) => { setSelectedModuleId(Number(e.target.value)); setSelectedTopicIdx(0); }}
              className="w-full rounded-lg bg-background border border-border/50 px-3 py-2 text-xs text-foreground"
            >
              {modules.map(m => (
                <option key={m.id} value={m.id}>M{m.id}: {m.title}</option>
              ))}
            </select>
          </div>

          {moduleContent && (
            <div className="rounded-xl border border-border/50 bg-card p-3 space-y-1">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2">Topics</p>
              {moduleContent.topics.map((t, idx) => (
                <button key={idx} onClick={() => setSelectedTopicIdx(idx)}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-lg text-xs transition-colors',
                    idx === selectedTopicIdx
                      ? cn(config.bgColor, config.color, 'font-medium')
                      : 'text-muted-foreground hover:bg-muted/50'
                  )}>
                  {t.topic}
                </button>
              ))}
            </div>
          )}

          {moduleContent && (
            <div className="rounded-xl border border-border/30 bg-card/50 p-3">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Role Focus</p>
              <p className="text-xs text-foreground">{moduleContent.roleFocus}</p>
            </div>
          )}
        </div>

        {/* Right: Content */}
        <div className="flex-1 space-y-4">
          {topic ? (
            <>
              <div className="rounded-xl border border-border/50 bg-card p-5">
                <h2 className="text-lg font-bold text-foreground mb-2">{topic.topic}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{topic.guidance}</p>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 flex-wrap">
                {TABS.map(tab => (
                  <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
                      activeTab === tab.key
                        ? cn(config.bgColor, config.color)
                        : 'bg-muted/30 text-muted-foreground hover:bg-muted/50'
                    )}>
                    {tab.icon} {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="rounded-xl border border-border/50 bg-card p-5">
                <p className="text-sm text-foreground leading-relaxed">
                  {topic[activeTab as keyof typeof topic] as string}
                </p>
              </div>

              {/* Key Actions */}
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3">✅ Key Actions</h3>
                <ul className="space-y-1.5">
                  {topic.keyActions.map((a, i) => (
                    <li key={i} className="text-xs text-foreground flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">→</span> {a}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Boundaries */}
              <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5">
                <h3 className="text-xs font-bold text-red-400 uppercase tracking-wider mb-3">🚫 Boundaries</h3>
                <ul className="space-y-1.5">
                  {topic.boundaries.map((b, i) => (
                    <li key={i} className="text-xs text-foreground flex items-start gap-2">
                      <span className="text-red-400 mt-0.5">✗</span> {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Escalation */}
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
                <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">⬆️ Escalation</h3>
                <p className="text-xs text-foreground">{topic.escalation}</p>
              </div>

              {/* Tools */}
              <div className="flex flex-wrap gap-2">
                {topic.tools.map((t, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-full bg-muted/30 text-[10px] text-muted-foreground border border-border/30">
                    🖥️ {t}
                  </span>
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-border/50 bg-card p-8 text-center">
              <p className="text-muted-foreground">Select a module and topic to view content.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
