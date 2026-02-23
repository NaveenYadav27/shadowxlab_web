// ============================================================================
// PORTAL NAVIGATION — Role-Specific Menus (NO SHARED ITEMS)
// ============================================================================

import type { PortalNavItem, SOCRole } from './types';

export const PORTAL_NAV: Record<SOCRole, PortalNavItem[]> = {
  soc_l1: [
    { label: 'Dashboard', path: '/portal/l1', description: 'Role overview and navigation' },
    { label: 'Runbooks', path: '/portal/l1/kb', description: 'Step-by-step operational guidance per topic' },
    { label: 'Modules', path: '/portal/l1/modules', description: 'Role-filtered module content and topics' },
    { label: 'Tickets', path: '/portal/l1/tickets', description: 'Interactive ticket queue and triage actions' },
    { label: 'Escalation', path: '/portal/l1/escalation', description: 'Practice escalation decisions' },
    { label: 'Labs', path: '/portal/l1/labs', description: 'Execute alerts, document, escalate' },
    { label: 'Alert Ops', path: '/portal/l1/ops', description: 'Alert queue and ticket console' },
    { label: 'CyberOPS', path: '/cyberops', description: 'Enterprise Security Command Center' },
  ],
  soc_l2: [
    { label: 'Dashboard', path: '/portal/l2', description: 'Role overview and navigation' },
    { label: 'Correlation', path: '/portal/l2/kb', description: 'Pattern recognition and data correlation' },
    { label: 'Modules', path: '/portal/l2/modules', description: 'Role-filtered module content and topics' },
    { label: 'Cases', path: '/portal/l2/cases', description: 'Investigation case management and containment' },
    { label: 'Labs', path: '/portal/l2/labs', description: 'Analyze incidents, correlate data' },
    { label: 'Investigation Ops', path: '/portal/l2/ops', description: 'Investigation console and timeline' },
    { label: 'CyberOPS', path: '/cyberops', description: 'Enterprise Security Command Center' },
  ],
  soc_l3: [
    { label: 'Dashboard', path: '/portal/l3', description: 'SOC effectiveness overview' },
    { label: 'Risk Analysis', path: '/portal/l3/kb', description: 'Risk visibility and coverage gap analysis' },
    { label: 'Modules', path: '/portal/l3/modules', description: 'Role-filtered module content and topics' },
    { label: 'Reviews', path: '/portal/l3/reviews', description: 'Post-incident analysis and improvement tracking' },
    { label: 'Governance', path: '/portal/l3/governance', description: 'Compliance frameworks and regulatory tracking' },
    { label: 'Labs', path: '/portal/l3/labs', description: 'Review outcomes, identify gaps' },
    { label: 'Command Center', path: '/portal/l3/ops', description: 'SOC health dashboards and SLA trends' },
    { label: 'CyberOPS', path: '/cyberops', description: 'Enterprise Security Command Center' },
  ],
};
