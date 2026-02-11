// SHADOWXLAB - Enterprise Operations Hub
// Unified dashboard with role-filtered department panels and clickable drill-down

import React, { useState, useCallback, useMemo } from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { ROLE_VISIBILITY } from '../types';
import { NOCPanel } from './NOCPanel';
import { FinancePanel } from './FinancePanel';
import { HRPanel } from './HRPanel';
import { IAMPanel } from './IAMPanel';
import { CloudPanel } from './CloudPanel';
import { GRCPanel } from './GRCPanel';
import { ExecutivePanel } from './ExecutivePanel';
import { EntityDetailDrawer, EntityDetail } from './EntityDetailDrawer';
import { cn } from '@/lib/utils';
import {
  Wifi, DollarSign, Users, Key, Cloud, FileCheck, Briefcase,
  Shield, Activity, Eye
} from 'lucide-react';

interface DepartmentTab {
  id: string;
  label: string;
  icon: typeof Wifi;
  departments: string[];
  component: React.FC<{ onEntityClick: (e: EntityDetail) => void }>;
}

const ALL_TABS: DepartmentTab[] = [
  { id: 'noc', label: 'NOC', icon: Wifi, departments: ['noc', 'infrastructure'], component: NOCPanel },
  { id: 'iam', label: 'IAM', icon: Key, departments: ['iam', 'pam'], component: IAMPanel },
  { id: 'hr', label: 'HR', icon: Users, departments: ['hr'], component: HRPanel },
  { id: 'finance', label: 'Finance', icon: DollarSign, departments: ['finance'], component: FinancePanel },
  { id: 'cloud', label: 'Cloud/DevOps', icon: Cloud, departments: ['cloud', 'devops', 'engineering'], component: CloudPanel },
  { id: 'grc', label: 'GRC', icon: FileCheck, departments: ['grc', 'compliance', 'audit'], component: GRCPanel },
  { id: 'executive', label: 'Executive', icon: Briefcase, departments: ['executive', 'governance', 'board'], component: ExecutivePanel },
];

export const EnterpriseOpsHub: React.FC = () => {
  const { activeRole, roleVisibility } = useEnterprise();
  const [activeTab, setActiveTab] = useState('noc');
  const [drawerEntity, setDrawerEntity] = useState<EntityDetail | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Filter tabs based on role visibility
  const visibleTabs = useMemo(() => {
    if (!roleVisibility) return ALL_TABS;
    const roleDepts = new Set(roleVisibility.departments);

    // Executive roles see everything
    if (['ciso', 'ceo', 'board_member'].includes(activeRole)) return ALL_TABS;

    // SOC roles see NOC, IAM, GRC + their own
    if (['soc_analyst_l1', 'soc_analyst_l2', 'incident_responder', 'soc_manager'].includes(activeRole)) {
      return ALL_TABS.filter(t => ['noc', 'iam', 'grc'].includes(t.id) || t.departments.some(d => roleDepts.has(d)));
    }

    // Others see their department + limited cross-view
    return ALL_TABS.filter(t =>
      t.departments.some(d => roleDepts.has(d)) || t.id === 'executive'
    );
  }, [activeRole, roleVisibility]);

  // Ensure active tab is valid
  const currentTab = visibleTabs.find(t => t.id === activeTab) || visibleTabs[0];

  const handleEntityClick = useCallback((entity: EntityDetail) => {
    setDrawerEntity(entity);
    setDrawerOpen(true);
  }, []);

  const handleDrawerClose = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const ActiveComponent = currentTab?.component;

  return (
    <div className="border border-border/50 rounded-xl bg-card/30 backdrop-blur-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border/50 bg-secondary/10">
        <Shield className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">Enterprise Operations</h3>
        <div className="flex items-center gap-1.5 ml-auto text-xs text-muted-foreground">
          <Eye className="w-3 h-3" />
          <span>{roleVisibility?.label || activeRole}</span>
        </div>
      </div>

      {/* Department tabs */}
      <div className="flex items-center gap-1 px-3 py-2 border-b border-border/30 overflow-x-auto bg-secondary/5">
        {visibleTabs.map(tab => {
          const Icon = tab.icon;
          const isActive = currentTab?.id === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap',
                isActive
                  ? 'bg-primary/10 text-primary border border-primary/30'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Panel content */}
      <div className="p-4 max-h-[600px] overflow-y-auto">
        {ActiveComponent && <ActiveComponent onEntityClick={handleEntityClick} />}
      </div>

      {/* Entity detail drawer */}
      <EntityDetailDrawer
        entity={drawerEntity}
        open={drawerOpen}
        onClose={handleDrawerClose}
      />
    </div>
  );
};
