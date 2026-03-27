// Lab → CyberOPS Console Mapping & 5W1H Context Generator
// Maps every lab to its enterprise operational context

import { cyberopsAlignmentMap } from '@/data/cyberopsAlignment';
import { getRequiredTierForModule, canTierAccessModule } from '@/config/roleTierMapping';
import type { AnalystTier } from '@/hooks/useAnalystRole';

export type RoleLevel = 'soc_l1' | 'soc_l2' | 'soc_l3' | 'grc_analyst';

export interface LabOperationalContext {
  primaryConsole: string;
  primaryConsolePath?: string;
  secondaryConsole?: string;
  secondaryConsolePath?: string;
  affectedMetric: string;
  businessSensitivity: 'Low' | 'Medium' | 'High' | 'Critical';
  roleContext: RoleLevel;
  roleLabel: string;
  restrictedActions?: string[];
}

export interface FiveW1HPrompt {
  who: string[];
  what: string[];
  when: string[];
  where: string[];
  why: string[];
  how: string[];
}

// Destructive actions that require the Action Gate
export const GATED_ACTIONS = [
  'Isolate Host',
  'Trigger SOAR Playbook',
  'Block IP',
  'Escalate Incident',
  'Modify Firewall Rule',
  'Quarantine File',
  'Disable User Account',
  'Revoke Access Token',
];

const ROLE_LABELS: Record<RoleLevel, string> = {
  soc_l1: 'SOC L1 — Triage Only',
  soc_l2: 'SOC L2 — Investigation & Containment',
  soc_l3: 'SOC L3 — Advanced Analysis',
  grc_analyst: 'GRC Analyst — Policy Mapping',
};

// Module-based role assignment — now uses centralized tier mapping
function getRoleForModule(moduleId: number): RoleLevel {
  const tierConfig = getRequiredTierForModule(moduleId);
  if (!tierConfig) return 'soc_l1';
  
  switch (tierConfig.tier) {
    case 'soc_l1': return 'soc_l1';
    case 'soc_l2': return 'soc_l2';
    case 'soc_l3': return 'soc_l3';
    case 'incident_commander': return 'soc_l3';
    default: return 'soc_l2';
  }
}

// Business sensitivity by module tier
function getSensitivity(moduleId: number): 'Low' | 'Medium' | 'High' | 'Critical' {
  if (moduleId <= 9) return 'Medium';
  if (moduleId <= 15) return 'High';
  return 'Critical';
}

function getConsolePath(consoleName?: string): string | undefined {
  if (!consoleName) return undefined;

  const key = consoleName.toLowerCase();

  if (key.includes('grc')) return '/tool-explorer';
  if (key.includes('risk posture')) return '/enterprise-ops';
  if (key.includes('adversary') || key.includes('kill chain')) return '/cyberops';

  if (
    key.includes('command center') ||
    key.includes('siem') ||
    key.includes('edr') ||
    key.includes('soar') ||
    key.includes('intrusion') ||
    key.includes('forensics') ||
    key.includes('network')
  ) {
    return '/soc-tools';
  }

  return '/soc-tools';
}

/**
 * Generate the operational context for any lab based on its module alignment
 */
export function getLabOperationalContext(moduleId: number): LabOperationalContext {
  const alignment = cyberopsAlignmentMap[moduleId];
  const role = getRoleForModule(moduleId);

  if (!alignment) {
    return {
      primaryConsole: 'Enterprise Security Command Center',
      primaryConsolePath: '/soc-tools',
      affectedMetric: 'Stability Score',
      businessSensitivity: 'Medium',
      roleContext: 'soc_l1',
      roleLabel: ROLE_LABELS.soc_l1,
    };
  }

  return {
    primaryConsole: alignment.consoles[0] || 'Command Center',
    primaryConsolePath: getConsolePath(alignment.consoles[0]),
    secondaryConsole: alignment.consoles[1],
    secondaryConsolePath: getConsolePath(alignment.consoles[1]),
    affectedMetric: alignment.metricImpact.map(m => m.metric).join(' & '),
    businessSensitivity: getSensitivity(moduleId),
    roleContext: role,
    roleLabel: ROLE_LABELS[role],
    restrictedActions: role === 'soc_l1'
      ? ['Isolate Host', 'Modify Firewall Rule', 'Disable User Account']
      : role === 'grc_analyst'
      ? ['Isolate Host', 'Block IP', 'Trigger SOAR Playbook']
      : undefined,
  };
}

/**
 * Generate contextual 5W1H prompts based on module alignment
 */
export function generate5W1HPrompts(moduleId: number): FiveW1HPrompt {
  const alignment = cyberopsAlignmentMap[moduleId];

  const base: FiveW1HPrompt = {
    who: [
      'Who is affected by this activity? (User, Department, System Owner)',
      'Who should handle this level of incident at this tier?',
    ],
    what: [
      'What is happening technically?',
      'What type of threat or event is this?',
      'What assets are involved?',
    ],
    when: [
      'When did this activity start?',
      'Is it ongoing or historical?',
      'Is timing critical to SLA compliance?',
    ],
    where: [
      'Where is the activity occurring? (Endpoint, Network, Cloud)',
      'Which segment or zone is affected?',
    ],
    why: [
      'Why might this have occurred?',
      'What attack vector is likely?',
      'Why does this matter to business continuity?',
    ],
    how: [
      'How should this be investigated?',
      'How should containment be approached?',
      'How could incorrect action worsen the situation?',
    ],
  };

  // Enrich based on SOC function
  if (alignment) {
    if (alignment.socFunction.includes('Endpoint')) {
      base.where.push('Which host is involved? (Check EDR for hostname and user)');
      base.how.push('How will host isolation affect dependent services?');
    }
    if (alignment.socFunction.includes('Network')) {
      base.where.push('What is the source/destination IP and port?');
      base.how.push('How does blocking this traffic affect legitimate operations?');
    }
    if (alignment.socFunction.includes('GRC') || alignment.socFunction.includes('Governance')) {
      base.why.push('Which compliance framework controls are relevant?');
      base.how.push('How should this be documented for audit readiness?');
    }
    if (alignment.socFunction.includes('Campaign') || alignment.socFunction.includes('Threat')) {
      base.what.push('What MITRE ATT&CK technique is being observed?');
      base.why.push('What stage of the kill chain does this represent?');
    }
  }

  return base;
}

/**
 * Action Gate questions for destructive operations
 */
export const ACTION_GATE_QUESTIONS = [
  'What is the potential business impact of this action?',
  'Could this disrupt production systems or user access?',
  'Is escalation required before execution?',
  'Is evidence preserved before taking this action?',
];
