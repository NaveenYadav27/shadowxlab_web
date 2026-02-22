// ============================================================================
// PORTAL TYPES — Role-Isolated SOC Platform
// ============================================================================

export type SOCRole = 'soc_l1' | 'soc_l2' | 'soc_l3';

export interface PortalConfig {
  role: SOCRole;
  label: string;
  shortLabel: string;
  basePath: string;
  color: string;
  bgColor: string;
  borderColor: string;
  icon: string;
  description: string;
}

export const PORTAL_CONFIGS: Record<SOCRole, PortalConfig> = {
  soc_l1: {
    role: 'soc_l1',
    label: 'SOC L1 — Triage Operator',
    shortLabel: 'L1 Operator',
    basePath: '/portal/l1',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
    icon: '🟢',
    description: 'Alert triage, ticket documentation, escalation execution',
  },
  soc_l2: {
    role: 'soc_l2',
    label: 'SOC L2 — Investigation Analyst',
    shortLabel: 'L2 Analyst',
    basePath: '/portal/l2',
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/30',
    icon: '🟡',
    description: 'Incident analysis, correlation, severity decisions',
  },
  soc_l3: {
    role: 'soc_l3',
    label: 'SOC L3 — SOC Leadership',
    shortLabel: 'L3 Leader',
    basePath: '/portal/l3',
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/30',
    icon: '🟠',
    description: 'SOC effectiveness, risk visibility, improvement levers',
  },
};

export interface PortalNavItem {
  label: string;
  path: string;
  icon: string;
  description: string;
}

export interface RoleTopicContent {
  topic: string;
  guidance: string;
  keyActions: string[];
  boundaries: string[];
  tools: string[];
  escalation: string;
  what: string;
  why: string;
  who: string;
  when: string;
  where: string;
  how: string;
}

export interface RoleModuleContent {
  moduleId: number;
  moduleTitle: string;
  roleFocus: string;
  topics: RoleTopicContent[];
}

export interface RoleLabDefinition {
  id: string;
  title: string;
  moduleId: number;
  objective: string;
  steps: string[];
  expectedOutcome: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number;
}
