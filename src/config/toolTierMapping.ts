// ============================================================================
// TOOL-TIER MAPPING — Defines which analyst tier is required for each tool
// ============================================================================

import type { AnalystTier } from '@/hooks/useAnalystRole';

export interface ToolTierConfig {
  toolId: string;
  requiredTier: AnalystTier;
  tierLabel: string;
  tierShort: string;
  tierColor: string;  // tailwind text class
  tierBg: string;     // tailwind bg class
}

// Tool → minimum required tier
const TOOL_TIER_MAP: Record<string, AnalystTier> = {
  // L1 tools — basic triage
  'siem': 'soc_l1',
  'edr': 'soc_l1',
  'ticketing': 'soc_l1',
  'analyst-terminal': 'soc_l1',

  // L2 tools — investigation & containment
  'firewall': 'soc_l2',
  'ids-ips': 'soc_l2',
  'soar': 'soc_l2',
  'network-analyzer': 'soc_l2',
  'vuln-scanner': 'soc_l2',

  // L3 tools — advanced threat analysis
  'cloud-console': 'soc_l3',
  'idam': 'soc_l3',
  'pam': 'soc_l3',
  'vm-manager': 'soc_l3',
  'identity-cloud': 'soc_l3',
  'cicd': 'soc_l3',

  // GRC tools
  'grc-dashboard': 'grc_analyst',
  'governance-resilience': 'grc_analyst',
};

const TIER_HIERARCHY: AnalystTier[] = [
  'soc_l1',
  'soc_l2',
  'grc_analyst',
  'soc_l3',
  'threat_hunter',
  'incident_commander',
];

const TIER_META: Record<AnalystTier, { label: string; short: string; color: string; bg: string }> = {
  soc_l1: { label: 'SOC L1 — Triage Analyst', short: 'L1', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  soc_l2: { label: 'SOC L2 — Investigation', short: 'L2', color: 'text-amber-400', bg: 'bg-amber-500/10' },
  soc_l3: { label: 'SOC L3 — Advanced', short: 'L3', color: 'text-orange-400', bg: 'bg-orange-500/10' },
  grc_analyst: { label: 'GRC Analyst', short: 'GRC', color: 'text-violet-400', bg: 'bg-violet-500/10' },
  threat_hunter: { label: 'Threat Hunter', short: 'TH', color: 'text-rose-400', bg: 'bg-rose-500/10' },
  incident_commander: { label: 'Incident Commander', short: 'IC', color: 'text-red-400', bg: 'bg-red-500/10' },
};

export function getToolTierConfig(toolId: string): ToolTierConfig {
  const tier = TOOL_TIER_MAP[toolId] || 'soc_l1';
  const meta = TIER_META[tier];
  return {
    toolId,
    requiredTier: tier,
    tierLabel: meta.label,
    tierShort: meta.short,
    tierColor: meta.color,
    tierBg: meta.bg,
  };
}

export function canTierAccessTool(userTier: AnalystTier | null, toolId: string): boolean {
  if (!userTier) return false;
  // L3 and above = full portal access, no restrictions
  const userLevel = TIER_HIERARCHY.indexOf(userTier);
  if (userLevel >= TIER_HIERARCHY.indexOf('soc_l3')) return true;
  const required = TOOL_TIER_MAP[toolId] || 'soc_l1';
  const requiredLevel = TIER_HIERARCHY.indexOf(required);
  if (userLevel === -1 || requiredLevel === -1) return false;
  return userLevel >= requiredLevel;
}

export function getToolsByTier(): Record<string, { tier: AnalystTier; meta: typeof TIER_META[AnalystTier]; toolIds: string[] }> {
  const groups: Record<string, string[]> = {};
  for (const [toolId, tier] of Object.entries(TOOL_TIER_MAP)) {
    if (!groups[tier]) groups[tier] = [];
    groups[tier].push(toolId);
  }
  const result: Record<string, { tier: AnalystTier; meta: typeof TIER_META[AnalystTier]; toolIds: string[] }> = {};
  for (const [tier, toolIds] of Object.entries(groups)) {
    result[tier] = { tier: tier as AnalystTier, meta: TIER_META[tier as AnalystTier], toolIds };
  }
  return result;
}

export { TOOL_TIER_MAP, TIER_HIERARCHY, TIER_META };
