// ============================================================================
// PORTAL NAVIGATION — Role-Specific Menus (NO SHARED ITEMS)
// ============================================================================

import type { PortalNavItem, SOCRole } from './types';

export const PORTAL_NAV: Record<SOCRole, PortalNavItem[]> = {
  soc_l1: [
    { label: 'My Alerts', path: '/portal/l1', icon: '🔔', description: 'Active alert queue and triage workspace' },
    { label: 'How to Handle This', path: '/portal/l1/kb', icon: '📋', description: 'Step-by-step operational guidance per topic' },
    { label: 'Tickets', path: '/portal/l1/tickets', icon: '🎫', description: 'Document and track ticket actions' },
    { label: 'Escalation Help', path: '/portal/l1/escalation', icon: '⬆️', description: 'When and how to escalate correctly' },
    { label: 'Labs', path: '/portal/l1/labs', icon: '🧪', description: 'Execute alerts, document, escalate' },
    { label: 'Operations', path: '/portal/l1/ops', icon: '🖥️', description: 'Alert queue and ticket console' },
  ],
  soc_l2: [
    { label: 'Investigations', path: '/portal/l2', icon: '🔍', description: 'Active investigations and case management' },
    { label: 'Correlation', path: '/portal/l2/kb', icon: '🔗', description: 'Pattern recognition and data correlation guidance' },
    { label: 'Case Reviews', path: '/portal/l2/cases', icon: '📂', description: 'Review and validate investigation findings' },
    { label: 'Labs', path: '/portal/l2/labs', icon: '🧪', description: 'Analyze incidents, correlate data, decide severity' },
    { label: 'Operations', path: '/portal/l2/ops', icon: '🖥️', description: 'Investigation console and timeline analysis' },
  ],
  soc_l3: [
    { label: 'SOC Health', path: '/portal/l3', icon: '📊', description: 'SOC effectiveness metrics and trends' },
    { label: 'Risk Trends', path: '/portal/l3/kb', icon: '📈', description: 'Risk visibility and coverage gap analysis' },
    { label: 'Incident Reviews', path: '/portal/l3/reviews', icon: '📝', description: 'Post-incident analysis and improvement actions' },
    { label: 'Governance', path: '/portal/l3/governance', icon: '🏛️', description: 'Compliance alignment and audit readiness' },
    { label: 'Labs', path: '/portal/l3/labs', icon: '🧪', description: 'Review outcomes, identify gaps, improve controls' },
    { label: 'Operations', path: '/portal/l3/ops', icon: '🖥️', description: 'SOC health dashboards and SLA trends' },
  ],
};
