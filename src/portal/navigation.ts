// ============================================================================
// PORTAL NAVIGATION — Role-Specific Menus (NO SHARED ITEMS)
// ============================================================================

import type { PortalNavItem, SOCRole } from './types';

export const PORTAL_NAV: Record<SOCRole, PortalNavItem[]> = {
  soc_l1: [
    { label: 'Alerts', path: '/portal/l1', description: 'Active alert queue and triage workspace' },
    { label: 'Runbooks', path: '/portal/l1/kb', description: 'Step-by-step operational guidance per topic' },
    { label: 'Tickets', path: '/portal/l1/tickets', description: 'Document and track ticket actions' },
    { label: 'Escalation', path: '/portal/l1/escalation', description: 'When and how to escalate correctly' },
    { label: 'Labs', path: '/portal/l1/labs', description: 'Execute alerts, document, escalate' },
    { label: 'Operations', path: '/portal/l1/ops', description: 'Alert queue and ticket console' },
  ],
  soc_l2: [
    { label: 'Investigations', path: '/portal/l2', description: 'Active investigations and case management' },
    { label: 'Correlation', path: '/portal/l2/kb', description: 'Pattern recognition and data correlation' },
    { label: 'Case Reviews', path: '/portal/l2/cases', description: 'Review and validate investigation findings' },
    { label: 'Labs', path: '/portal/l2/labs', description: 'Analyze incidents, correlate data' },
    { label: 'Operations', path: '/portal/l2/ops', description: 'Investigation console and timeline' },
  ],
  soc_l3: [
    { label: 'SOC Health', path: '/portal/l3', description: 'SOC effectiveness metrics and trends' },
    { label: 'Risk Analysis', path: '/portal/l3/kb', description: 'Risk visibility and coverage gap analysis' },
    { label: 'Incident Reviews', path: '/portal/l3/reviews', description: 'Post-incident analysis and improvement' },
    { label: 'Governance', path: '/portal/l3/governance', description: 'Compliance alignment and audit readiness' },
    { label: 'Labs', path: '/portal/l3/labs', description: 'Review outcomes, identify gaps' },
    { label: 'Operations', path: '/portal/l3/ops', description: 'SOC health dashboards and SLA trends' },
  ],
};
