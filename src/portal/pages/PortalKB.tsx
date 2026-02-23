// Portal KB — Interactive Knowledge Base with clickable tools, search, and bookmarks
import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { modules } from '@/data/modules';
import { PORTAL_CONFIGS, type SOCRole, type RoleModuleContent } from '../types';
import { ALL_L1_CONTENT } from '../content/l1Content';
import { ALL_L2_CONTENT } from '../content/l2Content';
import { ALL_L3_CONTENT } from '../content/l3Content';
import { Search, Bookmark, BookmarkCheck, ChevronDown, ChevronRight, Shield, AlertTriangle, Wrench, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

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

const TOOL_DESCRIPTIONS: Record<string, string> = {
  'SIEM': 'Security Information & Event Management — centralized log aggregation and correlation engine. Used for detecting threats via rule-based and behavioral analytics.',
  'Sentinel': 'Microsoft Sentinel — cloud-native SIEM with AI-driven analytics, KQL query language, and built-in SOAR capabilities.',
  'EDR': 'Endpoint Detection & Response — monitors endpoint activity, detects malicious behavior, and provides response capabilities like isolation.',
  'CrowdStrike': 'CrowdStrike Falcon — leading EDR platform providing real-time endpoint visibility, threat detection, and automated response.',
  'Firewall': 'Network security device controlling traffic flow based on rules. Provides logging, NAT, VPN, and intrusion prevention.',
  'Palo Alto': 'Palo Alto Networks — next-gen firewall with application-level visibility, threat prevention, and URL filtering.',
  'SOAR': 'Security Orchestration, Automation & Response — automates playbook execution, enrichment, and incident response workflows.',
  'NDR': 'Network Detection & Response — analyzes network traffic patterns to detect threats that bypass endpoint and perimeter controls.',
  'Darktrace': 'Darktrace — AI-powered NDR using unsupervised machine learning to detect anomalies in network behavior.',
  'IDS/IPS': 'Intrusion Detection/Prevention System — inspects network traffic for known attack signatures and anomalies.',
  'Snort': 'Snort — open-source IDS/IPS with community-maintained signature rules for network intrusion detection.',
  'Suricata': 'Suricata — high-performance IDS/IPS/NSM engine with multi-threading and protocol detection.',
  'Wireshark': 'Wireshark — network protocol analyzer for deep packet inspection and traffic analysis.',
  'Splunk': 'Splunk — data analytics platform for SIEM, log management, and security operations.',
  'QRadar': 'IBM QRadar — enterprise SIEM with offense management, network flow analysis, and risk scoring.',
  'Defender': 'Microsoft Defender — integrated endpoint protection with antivirus, EDR, and attack surface reduction.',
  'PAM': 'Privileged Access Management — controls and monitors access to critical systems by privileged users.',
  'Entra ID': 'Microsoft Entra ID — identity and access management platform (formerly Azure AD).',
  'Ticketing': 'ITSM ticketing system for tracking incidents, requests, and changes through their lifecycle.',
  'ServiceNow': 'ServiceNow — enterprise ITSM platform for incident, problem, change, and asset management.',
  'Nessus': 'Nessus — vulnerability scanner for identifying security weaknesses in networks and systems.',
  'Qualys': 'Qualys — cloud-based vulnerability management and compliance scanning platform.',
  'OSINT': 'Open Source Intelligence — publicly available information used for threat research and investigation.',
  'VirusTotal': 'VirusTotal — file and URL analysis service aggregating multiple antivirus engines and intelligence feeds.',
};

interface Props { role: SOCRole; }

export const PortalKB = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const content = getContentForRole(role);
  const [selectedModuleId, setSelectedModuleId] = useState(content[0]?.moduleId ?? 1);
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<string>('what');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());
  const [expandedTool, setExpandedTool] = useState<string | null>(null);
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  const moduleContent = content.find(c => c.moduleId === selectedModuleId);
  const topic = moduleContent?.topics[selectedTopicIdx];

  const toggleBookmark = (key: string) => {
    setBookmarks(prev => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  const filteredModules = useMemo(() => {
    if (!searchQuery.trim()) return modules;
    const q = searchQuery.toLowerCase();
    return modules.filter(m => {
      const mc = content.find(c => c.moduleId === m.id);
      return m.title.toLowerCase().includes(q) ||
             mc?.topics.some(t => t.topic.toLowerCase().includes(q) || t.what.toLowerCase().includes(q));
    });
  }, [searchQuery, content]);

  const topicKey = `${selectedModuleId}-${selectedTopicIdx}`;
  const isBookmarked = bookmarks.has(topicKey);

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full lg:w-72 shrink-0 space-y-4">
          <div className="rounded-lg border border-border/30 bg-card/30 p-4">
            <h2 className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground mb-3">
              {config.tier} — Knowledge Base
            </h2>
            {/* Search */}
            <div className="relative mb-3">
              <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-muted-foreground/40" />
              <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search modules & topics..." className="w-full pl-8 pr-3 py-2 rounded-md bg-background border border-border/30 text-xs text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-border/60" />
            </div>
            {/* Bookmark Filter */}
            <button onClick={() => setShowBookmarksOnly(!showBookmarksOnly)} className={cn('w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-[10px] font-mono transition-colors mb-2', showBookmarksOnly ? 'bg-primary/10 text-primary border border-primary/20' : 'text-muted-foreground hover:text-foreground')}>
              <BookmarkCheck className="w-3 h-3" /> Bookmarked ({bookmarks.size})
            </button>
            <select
              value={selectedModuleId}
              onChange={(e) => { setSelectedModuleId(Number(e.target.value)); setSelectedTopicIdx(0); setActiveTab('what'); }}
              className="w-full rounded-md bg-background border border-border/40 px-3 py-2 text-xs text-foreground focus:border-primary/40 focus:outline-none transition-colors"
            >
              {filteredModules.map(m => (
                <option key={m.id} value={m.id}>M{m.id}: {m.title}</option>
              ))}
            </select>
          </div>

          {moduleContent && (
            <div className="rounded-lg border border-border/30 bg-card/30 p-3 space-y-0.5">
              <p className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-widest mb-2 px-2">Topics ({moduleContent.topics.length})</p>
              {moduleContent.topics.map((t, idx) => {
                const tKey = `${selectedModuleId}-${idx}`;
                if (showBookmarksOnly && !bookmarks.has(tKey)) return null;
                return (
                  <button key={idx} onClick={() => { setSelectedTopicIdx(idx); setActiveTab('what'); setExpandedTool(null); }}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-md text-xs transition-all duration-150 flex items-center gap-2',
                      idx === selectedTopicIdx
                        ? 'text-foreground bg-muted/50 font-medium'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/20'
                    )}
                    style={idx === selectedTopicIdx ? { borderLeft: `2px solid hsl(${config.accentHue})` } : { borderLeft: '2px solid transparent' }}
                  >
                    <span className="flex-1">{t.topic}</span>
                    {bookmarks.has(tKey) && <BookmarkCheck className="w-3 h-3 text-primary/60 flex-shrink-0" />}
                  </button>
                );
              })}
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
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-base font-bold text-foreground tracking-tight mb-2">{topic.topic}</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">{topic.guidance}</p>
                  </div>
                  <button onClick={() => toggleBookmark(topicKey)} className="p-1.5 rounded-md hover:bg-muted/20 transition-colors">
                    {isBookmarked ? <BookmarkCheck className="w-4 h-4 text-primary" /> : <Bookmark className="w-4 h-4 text-muted-foreground/40" />}
                  </button>
                </div>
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

              {/* Key Actions — Interactive checklist */}
              <div className="rounded-lg border border-border/30 bg-card/30 p-5">
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400/80 mb-3 flex items-center gap-2">
                  <Shield className="w-3 h-3" /> Key Actions
                </h3>
                <ul className="space-y-1.5">
                  {topic.keyActions.map((a, i) => (
                    <li key={i} className="text-xs text-foreground/90 flex items-start gap-2.5 px-2 py-1.5 rounded-md hover:bg-emerald-500/5 transition-colors cursor-default">
                      <span className="text-emerald-500/60 mt-0.5 font-mono text-[10px]">▸</span> {a}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Boundaries */}
              <div className="rounded-lg border border-border/30 bg-card/30 p-5">
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-destructive/70 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-3 h-3" /> Boundaries
                </h3>
                <ul className="space-y-1.5">
                  {topic.boundaries.map((b, i) => (
                    <li key={i} className="text-xs text-foreground/90 flex items-start gap-2.5 px-2 py-1.5 rounded-md hover:bg-destructive/5 transition-colors cursor-default">
                      <span className="text-destructive/50 mt-0.5 font-mono text-[10px]">✕</span> {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Escalation */}
              <div className="rounded-lg border border-border/30 bg-card/30 p-5">
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400/70 mb-2 flex items-center gap-2">
                  <ArrowUpRight className="w-3 h-3" /> Escalation
                </h3>
                <p className="text-xs text-foreground/90 leading-relaxed">{topic.escalation}</p>
              </div>

              {/* Tools — Interactive with descriptions */}
              <div className="rounded-lg border border-border/30 bg-card/30 p-5">
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground/70 mb-3 flex items-center gap-2">
                  <Wrench className="w-3 h-3" /> Tools Used in This Topic
                </h3>
                <div className="space-y-1.5">
                  {topic.tools.map((t, i) => {
                    const desc = TOOL_DESCRIPTIONS[t] || TOOL_DESCRIPTIONS[t.split(' ')[0]] || null;
                    return (
                      <div key={i} className="rounded-md border border-border/10">
                        <button onClick={() => setExpandedTool(expandedTool === t ? null : t)} className={cn('w-full text-left flex items-center justify-between px-3 py-2 rounded-md transition-colors', expandedTool === t ? 'bg-muted/20' : 'hover:bg-muted/10')}>
                          <span className="text-[11px] text-foreground/80 font-mono">{t}</span>
                          {desc && (expandedTool === t ? <ChevronDown className="w-3 h-3 text-muted-foreground/40" /> : <ChevronRight className="w-3 h-3 text-muted-foreground/40" />)}
                        </button>
                        {expandedTool === t && desc && (
                          <div className="px-3 pb-2.5 border-t border-border/10 pt-2">
                            <p className="text-[11px] text-muted-foreground/70 leading-relaxed">{desc}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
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