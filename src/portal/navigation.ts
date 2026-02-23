// ============================================================================
// PORTAL NAVIGATION — Role-Specific Menus with Icons
// ============================================================================

import {
  LayoutDashboard, BookOpen, GraduationCap, Ticket, ArrowUpRight,
  FlaskConical, Radio, Shield, Search, FileText, Scale, Terminal,
  Layers,
  type LucideIcon,
} from 'lucide-react';
import type { SOCRole } from './types';

export interface PortalNavItem {
  label: string;
  path: string;
  description: string;
  icon: LucideIcon;
}

export const PORTAL_NAV: Record<SOCRole, PortalNavItem[]> = {
  soc_l1: [
    { label: 'Dashboard', path: '/portal/l1', description: 'Role overview', icon: LayoutDashboard },
    { label: 'Runbooks', path: '/portal/l1/kb', description: 'Step-by-step guidance', icon: BookOpen },
    { label: 'Modules', path: '/portal/l1/modules', description: 'Training content', icon: GraduationCap },
    { label: 'Tickets', path: '/portal/l1/tickets', description: 'Ticket queue & triage', icon: Ticket },
    { label: 'Escalation', path: '/portal/l1/escalation', description: 'Escalation decisions', icon: ArrowUpRight },
    { label: 'Reviews', path: '/portal/l1/reviews', description: 'Post-incident analysis', icon: FileText },
    { label: 'Governance', path: '/portal/l1/governance', description: 'Compliance awareness', icon: Scale },
    { label: 'Labs', path: '/portal/l1/labs', description: 'Hands-on exercises', icon: FlaskConical },
    { label: 'Tools', path: '/portal/l1/tools', description: 'Tool architecture', icon: Layers },
    { label: 'Alert Ops', path: '/portal/l1/ops', description: 'Alert queue console', icon: Radio },
    { label: 'CyberOPS', path: '/cyberops', description: 'Command Center', icon: Shield },
  ],
  soc_l2: [
    { label: 'Dashboard', path: '/portal/l2', description: 'Role overview', icon: LayoutDashboard },
    { label: 'Correlation', path: '/portal/l2/kb', description: 'Pattern recognition', icon: Search },
    { label: 'Modules', path: '/portal/l2/modules', description: 'Training content', icon: GraduationCap },
    { label: 'Cases', path: '/portal/l2/cases', description: 'Case management', icon: Ticket },
    { label: 'Reviews', path: '/portal/l2/reviews', description: 'Post-incident analysis', icon: FileText },
    { label: 'Governance', path: '/portal/l2/governance', description: 'Compliance tracking', icon: Scale },
    { label: 'Labs', path: '/portal/l2/labs', description: 'Hands-on exercises', icon: FlaskConical },
    { label: 'Tools', path: '/portal/l2/tools', description: 'Tool architecture', icon: Layers },
    { label: 'Investigation', path: '/portal/l2/ops', description: 'Investigation console', icon: Terminal },
    { label: 'CyberOPS', path: '/cyberops', description: 'Command Center', icon: Shield },
  ],
  soc_l3: [
    { label: 'Dashboard', path: '/portal/l3', description: 'SOC effectiveness', icon: LayoutDashboard },
    { label: 'Risk Analysis', path: '/portal/l3/kb', description: 'Risk & coverage gaps', icon: Search },
    { label: 'Modules', path: '/portal/l3/modules', description: 'Training content', icon: GraduationCap },
    { label: 'Reviews', path: '/portal/l3/reviews', description: 'Post-incident analysis', icon: FileText },
    { label: 'Governance', path: '/portal/l3/governance', description: 'Compliance tracking', icon: Scale },
    { label: 'Labs', path: '/portal/l3/labs', description: 'Hands-on exercises', icon: FlaskConical },
    { label: 'GRC Tools', path: '/portal/l3/tools', description: 'GRC architecture', icon: Layers },
    { label: 'Command', path: '/portal/l3/ops', description: 'SOC health & SLAs', icon: Radio },
    { label: 'CyberOPS', path: '/cyberops', description: 'Command Center', icon: Shield },
  ],
};
