// ============================================================================
// PORTAL TYPES — Role-Isolated SOC Platform
// ============================================================================

export type SOCRole = 'soc_l1' | 'soc_l2' | 'soc_l3';

export interface PortalConfig {
  role: SOCRole;
  label: string;
  shortLabel: string;
  basePath: string;
  accentHue: string;        // HSL accent for the role
  accentForeground: string;  // Text on accent
  description: string;
  tier: string;              // Tier designation e.g. "TIER 1"
}

export const PORTAL_CONFIGS: Record<SOCRole, PortalConfig> = {
  soc_l1: {
    role: 'soc_l1',
    label: 'Triage Operator',
    shortLabel: 'T1',
    basePath: '/portal/l1',
    accentHue: '200 90% 50%',       // Cyan-blue from logo's left blade
    accentForeground: '200 90% 82%',
    description: 'Alert triage · Ticket documentation · Escalation execution',
    tier: 'TIER 1',
  },
  soc_l2: {
    role: 'soc_l2',
    label: 'Investigation Analyst',
    shortLabel: 'T2',
    basePath: '/portal/l2',
    accentHue: '5 85% 55%',         // Crimson-red from logo's right blade
    accentForeground: '5 85% 78%',
    description: 'Incident analysis · Data correlation · Severity decisions',
    tier: 'TIER 2',
  },
  soc_l3: {
    role: 'soc_l3',
    label: 'SOC Leadership',
    shortLabel: 'T3',
    basePath: '/portal/l3',
    accentHue: '38 80% 55%',        // Gold from logo's tagline
    accentForeground: '38 80% 78%',
    description: 'SOC effectiveness · Risk visibility · Improvement levers',
    tier: 'TIER 3',
  },
};

export interface PortalNavItem {
  label: string;
  path: string;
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
  /** CyberOPS tools used in this lab */
  tools: string[];
  /** Environment context e.g. "Apex Global Holdings — SIEM Console" */
  environment: string;
  /** Scenario context describing the live situation */
  scenario: string;
}
