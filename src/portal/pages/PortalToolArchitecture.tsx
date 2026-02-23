// ============================================================================
// PORTAL TOOL ARCHITECTURE — Role-specific tool-module alignment view
// L1/L2: Security operations tools mapped to modules
// L3: GRC & governance tools mapped to strategic modules
// ============================================================================

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { modules } from '@/data/modules';
import { cyberopsTools, categoryLabels } from '@/simulation/cyberops/data/toolRegistry';
import {
  Shield, Search, Network, Server, Bug, Users, Terminal, Workflow,
  AlertTriangle, Flame, GitBranch, ChevronRight, Layers, Monitor,
  Lock, Eye, Radio, Scale, BarChart3, ArrowRight, Zap, Target,
  type LucideIcon,
} from 'lucide-react';

interface Props { role: SOCRole; }

// ─── Icon map for tool IDs ───
const TOOL_ICONS: Record<string, LucideIcon> = {
  'siem': Search, 'edr': Shield, 'soar': Workflow, 'firewall': Flame,
  'ids-ips': AlertTriangle, 'network-analyzer': Network, 'identity-cloud': Users,
  'vm-manager': Server, 'cicd': GitBranch, 'vuln-scanner': Bug,
  'analyst-terminal': Terminal, 'governance-resilience': Scale,
};

// ─── Role-specific tool sets ───
const ROLE_TOOL_IDS: Record<SOCRole, string[]> = {
  soc_l1: ['siem', 'edr', 'analyst-terminal'],
  soc_l2: ['siem', 'edr', 'soar', 'firewall', 'ids-ips', 'network-analyzer', 'vuln-scanner', 'analyst-terminal'],
  soc_l3: ['governance-resilience', 'vuln-scanner', 'identity-cloud', 'vm-manager', 'cicd', 'siem'],
};

// ─── Module-to-tool mapping per role ───
const ROLE_MODULE_TOOLS: Record<SOCRole, Record<number, { tools: string[]; focus: string }>> = {
  soc_l1: {
    1: { tools: ['siem'], focus: 'Alert queue navigation, log searching, severity identification' },
    2: { tools: ['siem'], focus: 'Authentication log analysis, brute force pattern detection' },
    3: { tools: ['edr'], focus: 'Process tree inspection, endpoint risk scoring' },
    4: { tools: ['siem'], focus: 'SLA-driven triage, alert prioritization under pressure' },
    5: { tools: ['edr', 'siem'], focus: 'Phishing kill chain correlation across SIEM + EDR' },
    6: { tools: ['siem'], focus: 'Evidence extraction, log parsing, chain of custody' },
    7: { tools: ['edr', 'siem'], focus: 'Ransomware indicator detection, rapid escalation' },
    8: { tools: ['siem', 'edr', 'analyst-terminal'], focus: 'Full shift operations, handover protocol' },
  },
  soc_l2: {
    1: { tools: ['siem', 'edr', 'network-analyzer'], focus: 'Multi-source correlation, timeline reconstruction' },
    2: { tools: ['firewall', 'ids-ips'], focus: 'Firewall rule analysis, containment actions' },
    3: { tools: ['soar'], focus: 'Playbook automation, orchestration workflow design' },
    4: { tools: ['network-analyzer', 'siem'], focus: 'Deep packet analysis, lateral movement detection' },
    5: { tools: ['edr', 'siem', 'firewall'], focus: 'Full incident containment, multi-tool coordination' },
    6: { tools: ['vuln-scanner', 'siem'], focus: 'Vulnerability-to-alert correlation, risk prioritization' },
    7: { tools: ['siem', 'edr', 'soar', 'network-analyzer'], focus: 'Complex investigation with SOAR automation' },
    8: { tools: ['siem', 'edr', 'soar', 'firewall'], focus: 'Advanced incident response, coordinated containment' },
  },
  soc_l3: {
    13: { tools: ['governance-resilience', 'vuln-scanner'], focus: 'Risk register management, control effectiveness' },
    14: { tools: ['governance-resilience', 'identity-cloud'], focus: 'Compliance coverage tracking, identity governance' },
    15: { tools: ['governance-resilience', 'siem'], focus: 'SLA enforcement, MTTD/MTTR optimization' },
    16: { tools: ['governance-resilience', 'vm-manager'], focus: 'Operational resilience testing, DR validation' },
    17: { tools: ['governance-resilience', 'cicd'], focus: 'DevSecOps governance, pipeline security controls' },
    18: { tools: ['governance-resilience', 'vuln-scanner', 'siem'], focus: 'Adversary campaign analysis, strategic detection gaps' },
    19: { tools: ['governance-resilience', 'identity-cloud', 'siem'], focus: 'Maturity scoring, executive reporting, continuous improvement' },
  },
};

// ─── Accent style helper ───
const accentStyle = (hue: string, opacity = 1) => ({ color: `hsl(${hue} / ${opacity})` });
const accentBg = (hue: string, opacity = 0.08) => ({ background: `hsl(${hue} / ${opacity})` });

// ─── Category colors ───
const CAT_COLORS: Record<string, string> = {
  security_ops: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
  network_infra: 'text-blue-400 border-blue-500/20 bg-blue-500/5',
  identity_access: 'text-violet-400 border-violet-500/20 bg-violet-500/5',
  devops_cloud: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5',
  vuln_risk: 'text-orange-400 border-orange-500/20 bg-orange-500/5',
  governance_resilience: 'text-amber-400 border-amber-500/20 bg-amber-500/5',
};

export const PortalToolArchitecture = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'tools' | 'modules'>('tools');

  const roleToolIds = ROLE_TOOL_IDS[role];
  const roleTools = cyberopsTools.filter(t => roleToolIds.includes(t.id));
  const moduleToolMap = ROLE_MODULE_TOOLS[role];

  // Group role tools by category
  const groupedTools: Record<string, typeof roleTools> = {};
  roleTools.forEach(t => {
    if (!groupedTools[t.category]) groupedTools[t.category] = [];
    groupedTools[t.category].push(t);
  });

  // Get modules that have tool mappings for this role
  const roleModules = modules.filter(m => moduleToolMap[m.id]);

  // Find which modules use a selected tool
  const modulesForTool = selectedTool
    ? Object.entries(moduleToolMap).filter(([, v]) => v.tools.includes(selectedTool)).map(([id]) => modules.find(m => m.id === Number(id))!).filter(Boolean)
    : [];

  const roleLabel = role === 'soc_l3' ? 'GRC & Strategic Governance' : role === 'soc_l2' ? 'Investigation & Containment' : 'Triage Operations';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Layers className="w-5 h-5" style={accentStyle(config.accentHue)} />
            Tool Architecture
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">{roleLabel} — {config.tier} tool-module alignment</p>
        </div>
        <div className="flex rounded-lg border border-border/30 overflow-hidden">
          <button
            onClick={() => setViewMode('tools')}
            className={cn('px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors',
              viewMode === 'tools' ? 'bg-muted/60 text-foreground' : 'text-muted-foreground hover:text-foreground')}
          >
            By Tool
          </button>
          <button
            onClick={() => setViewMode('modules')}
            className={cn('px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors border-l border-border/30',
              viewMode === 'modules' ? 'bg-muted/60 text-foreground' : 'text-muted-foreground hover:text-foreground')}
          >
            By Module
          </button>
        </div>
      </div>

      {/* ─── TOOLS VIEW ─── */}
      {viewMode === 'tools' && (
        <div className="space-y-5">
          {/* Tool Categories */}
          {Object.entries(groupedTools).map(([cat, tools]) => {
            const catInfo = categoryLabels[cat];
            return (
              <div key={cat} className="space-y-2">
                <div className="flex items-center gap-2 mb-1">
                  <div className={cn('w-2 h-2 rounded-full', CAT_COLORS[cat]?.split(' ')[0]?.replace('text-', 'bg-') || 'bg-muted')} />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">{catInfo?.label || cat}</h3>
                  <span className="text-[9px] text-muted-foreground/50 ml-1">{catInfo?.description}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                  {tools.map(tool => {
                    const Icon = TOOL_ICONS[tool.id] || Monitor;
                    const isSelected = selectedTool === tool.id;
                    const linkedModules = Object.entries(moduleToolMap)
                      .filter(([, v]) => v.tools.includes(tool.id))
                      .map(([id]) => modules.find(m => m.id === Number(id)))
                      .filter(Boolean);

                    return (
                      <button
                        key={tool.id}
                        onClick={() => setSelectedTool(isSelected ? null : tool.id)}
                        className={cn(
                          'rounded-lg border p-3 text-left transition-all',
                          isSelected
                            ? 'border-border/60 bg-card/60 ring-1'
                            : 'border-border/20 bg-card/20 hover:border-border/40',
                          CAT_COLORS[cat]
                        )}
                        style={isSelected ? { borderColor: `hsl(${config.accentHue} / 0.4)` } : undefined}
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="text-xs font-bold text-foreground">{tool.name}</span>
                          <span className="ml-auto text-[9px] font-mono text-muted-foreground/40">{linkedModules.length} modules</span>
                        </div>
                        <p className="text-[10px] text-muted-foreground leading-relaxed line-clamp-2">{tool.description}</p>
                        {isSelected && linkedModules.length > 0 && (
                          <div className="mt-2 pt-2 border-t border-border/20 space-y-1">
                            {linkedModules.map(m => m && (
                              <div key={m.id} className="flex items-center gap-2 text-[10px]">
                                <span className="font-mono font-bold text-foreground/60 w-6">M{m.id}</span>
                                <span className="text-foreground/80 truncate flex-1">{m.title}</span>
                                <ChevronRight className="w-3 h-3 text-muted-foreground/30" />
                              </div>
                            ))}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Selected Tool Detail */}
          {selectedTool && modulesForTool.length > 0 && (
            <div className="rounded-lg border border-border/30 bg-card/30 p-4">
              <h3 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                <Target className="w-3.5 h-3.5" style={accentStyle(config.accentHue)} />
                Module Alignment — {cyberopsTools.find(t => t.id === selectedTool)?.name}
              </h3>
              <div className="space-y-2">
                {modulesForTool.map(m => {
                  const mapping = moduleToolMap[m.id];
                  return (
                    <div key={m.id} className="flex items-start gap-3 p-3 rounded-md bg-muted/5 border border-border/10">
                      <div className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold font-mono"
                        style={{ ...accentBg(config.accentHue, 0.12), ...accentStyle(config.accentHue) }}>
                        {m.id}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-foreground">{m.title}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{mapping.focus}</p>
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {mapping.tools.map(tid => {
                            const TIcon = TOOL_ICONS[tid] || Monitor;
                            return (
                              <span key={tid} className={cn('inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-mono border',
                                tid === selectedTool ? 'text-foreground bg-muted/40 border-border/40' : 'text-muted-foreground/60 border-border/10')}>
                                <TIcon className="w-2.5 h-2.5" /> {tid}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ─── MODULES VIEW ─── */}
      {viewMode === 'modules' && (
        <div className="space-y-2">
          {roleModules.map(m => {
            const mapping = moduleToolMap[m.id];
            const isExpanded = selectedTool === `m-${m.id}`;
            return (
              <button
                key={m.id}
                onClick={() => setSelectedTool(isExpanded ? null : `m-${m.id}`)}
                className={cn(
                  'w-full rounded-lg border p-4 text-left transition-all',
                  isExpanded ? 'border-border/60 bg-card/60' : 'border-border/20 bg-card/20 hover:border-border/40'
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold font-mono"
                    style={{ ...accentBg(config.accentHue, 0.12), ...accentStyle(config.accentHue) }}>
                    {m.id}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground">{m.title}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5 truncate">{m.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {mapping.tools.map(tid => {
                      const TIcon = TOOL_ICONS[tid] || Monitor;
                      return <TIcon key={tid} className="w-3.5 h-3.5 text-muted-foreground/50" />;
                    })}
                  </div>
                </div>
                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-border/20">
                    <p className="text-[10px] text-muted-foreground mb-2">{mapping.focus}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {mapping.tools.map(tid => {
                        const tool = cyberopsTools.find(t => t.id === tid);
                        const TIcon = TOOL_ICONS[tid] || Monitor;
                        return (
                          <div key={tid} className="flex items-start gap-2 p-2 rounded-md bg-muted/5 border border-border/10">
                            <TIcon className="w-4 h-4 shrink-0 mt-0.5" style={accentStyle(config.accentHue, 0.7)} />
                            <div>
                              <p className="text-[11px] font-semibold text-foreground">{tool?.name || tid}</p>
                              <p className="text-[9px] text-muted-foreground leading-relaxed">{tool?.description || ''}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <Link
                      to={`${PORTAL_CONFIGS[role].basePath}/labs`}
                      className="inline-flex items-center gap-1 mt-2 text-[10px] font-medium hover:underline"
                      style={accentStyle(config.accentHue)}
                    >
                      <Zap className="w-3 h-3" /> Open Labs for Module {m.id} <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Architecture Overview */}
      <div className="rounded-lg border border-border/20 bg-card/20 p-4">
        <h3 className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-3">
          {role === 'soc_l3' ? 'GRC Architecture' : 'Security Operations Architecture'}
        </h3>
        <div className="flex items-center justify-center gap-1 flex-wrap">
          {roleToolIds.map((tid, i) => {
            const tool = cyberopsTools.find(t => t.id === tid);
            const Icon = TOOL_ICONS[tid] || Monitor;
            return (
              <div key={tid} className="flex items-center gap-1">
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-border/20 bg-muted/5">
                  <Icon className="w-3.5 h-3.5" style={accentStyle(config.accentHue, 0.7)} />
                  <span className="text-[10px] font-medium text-foreground/80">{tool?.name || tid}</span>
                </div>
                {i < roleToolIds.length - 1 && <ArrowRight className="w-3 h-3 text-muted-foreground/20" />}
              </div>
            );
          })}
        </div>
        <p className="text-[9px] text-center text-muted-foreground/40 mt-2 font-mono">
          {roleToolIds.length} tools · {Object.keys(moduleToolMap).length} modules · {config.tier}
        </p>
      </div>
    </div>
  );
};
