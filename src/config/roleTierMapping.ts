// ============================================================================
// ROLE-TIER MODULE MAPPING — Centralized config for SOC + CyberOPS alignment
// ============================================================================
// Sequential tiers: Modules 1-6 = L1, 7-12 = L2, 13-16 = L3/IR, 17-19 = Manager/CISO
// Progressive unlock: students can only access modules at or below their assigned tier

import type { AnalystTier } from '@/hooks/useAnalystRole';

export interface RoleTierConfig {
  tier: AnalystTier;
  label: string;
  shortLabel: string;
  description: string;
  moduleRange: [number, number]; // inclusive
  color: string; // tailwind text color token
  bgColor: string; // tailwind bg color token
  borderColor: string; // tailwind border color token
  icon: string;
}

export const SOC_ROLE_TIERS: RoleTierConfig[] = [
  {
    tier: 'soc_l1',
    label: 'SOC L1 — Triage Analyst',
    shortLabel: 'L1',
    description: 'Asset identification, alert validation, evidence recognition, escalation decisions',
    moduleRange: [1, 6],
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
    icon: '🟢',
  },
  {
    tier: 'soc_l2',
    label: 'SOC L2 — Investigation & Containment',
    shortLabel: 'L2',
    description: 'Endpoint & network investigation, SIEM operations, triage mastery, containment execution',
    moduleRange: [7, 12],
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/30',
    icon: '🟡',
  },
  {
    tier: 'soc_l3',
    label: 'SOC L3 — Threat Analysis & Incident Response',
    shortLabel: 'L3 / IR',
    description: 'Threat intelligence, incident lifecycle, SOAR operations, compliance alignment',
    moduleRange: [13, 16],
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/30',
    icon: '🟠',
  },
  {
    tier: 'incident_commander',
    label: 'SOC Manager / CISO',
    shortLabel: 'Manager',
    description: 'Multi-incident coordination, shift execution, readiness benchmarking',
    moduleRange: [17, 19],
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
    icon: '🔴',
  },
];

// Tier unlock hierarchy — higher index = higher privilege
const TIER_HIERARCHY: AnalystTier[] = [
  'soc_l1',
  'soc_l2',
  'grc_analyst',
  'soc_l3',
  'threat_hunter',
  'incident_commander',
];

/**
 * Get the required tier for a given SOC module ID
 */
export function getRequiredTierForModule(moduleId: number): RoleTierConfig | undefined {
  return SOC_ROLE_TIERS.find(
    (t) => moduleId >= t.moduleRange[0] && moduleId <= t.moduleRange[1]
  );
}

/**
 * Check if an analyst tier can access a given module
 * Returns true if the user's tier is at or above the required tier
 */
export function canTierAccessModule(userTier: AnalystTier | null, moduleId: number): boolean {
  if (!userTier) return false;
  
  // L3 and above = full portal access, no restrictions
  const userLevel = TIER_HIERARCHY.indexOf(userTier);
  if (userLevel >= TIER_HIERARCHY.indexOf('soc_l3')) return true;
  
  const required = getRequiredTierForModule(moduleId);
  if (!required) return true; // Unknown module = allow
  
  const requiredLevel = TIER_HIERARCHY.indexOf(required.tier);
  
  if (userLevel === -1 || requiredLevel === -1) return false;
  return userLevel >= requiredLevel;
}

/**
 * Get modules grouped by role tier
 */
export function getModulesByRoleTier(moduleId: number): RoleTierConfig | undefined {
  return getRequiredTierForModule(moduleId);
}

/**
 * Get all tier configs
 */
export function getAllRoleTiers(): RoleTierConfig[] {
  return SOC_ROLE_TIERS;
}
