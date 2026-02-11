// SHADOWXLAB - Enterprise Impact Metrics Bar
// Live dashboard strip showing cross-department impact metrics

import React from 'react';
import { useEnterprise } from './EnterpriseContext';
import { ROLE_VISIBILITY, EnterpriseRole } from './types';
import {
  Shield, TrendingUp, DollarSign, Scale, Heart, Cpu, FileCheck,
  AlertTriangle, ChevronDown
} from 'lucide-react';
import { cn } from '@/lib/utils';

const metricConfig = [
  { key: 'riskScore' as const, label: 'Risk', icon: AlertTriangle, invert: true },
  { key: 'businessImpact' as const, label: 'Biz Impact', icon: TrendingUp, invert: true },
  { key: 'financialImpact' as const, label: 'Financial', icon: DollarSign, invert: true, isCurrency: true },
  { key: 'legalExposure' as const, label: 'Legal', icon: Scale, invert: true },
  { key: 'reputationScore' as const, label: 'Reputation', icon: Heart, invert: false },
  { key: 'employeeMorale' as const, label: 'Morale', icon: Heart, invert: false },
  { key: 'systemStability' as const, label: 'Stability', icon: Cpu, invert: false },
  { key: 'complianceStatus' as const, label: 'Compliance', icon: FileCheck, invert: false },
];

const getColor = (value: number, invert: boolean): string => {
  const effective = invert ? value : 100 - value;
  if (effective > 70) return 'text-destructive';
  if (effective > 40) return 'text-amber-400';
  return 'text-emerald-400';
};

const formatCurrency = (v: number) => {
  if (v >= 10000000) return `₹${(v / 10000000).toFixed(1)}Cr`;
  if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`;
  if (v >= 1000) return `₹${(v / 1000).toFixed(0)}K`;
  return `₹${v}`;
};

export const EnterpriseImpactBar: React.FC = () => {
  const { metrics, activeRole, switchRole, roleVisibility } = useEnterprise();

  const selectableRoles = ROLE_VISIBILITY.filter(r =>
    ['soc_analyst_l1', 'service_desk', 'hr_manager', 'finance_controller', 'ciso', 'ceo', 'board_member'].includes(r.role)
  );

  return (
    <div className="w-full border-b border-border/50 bg-card/80 backdrop-blur-sm">
      {/* Metrics strip */}
      <div className="container mx-auto px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs">
        <div className="flex items-center gap-1.5 text-primary font-semibold flex-shrink-0">
          <Shield className="w-3.5 h-3.5" />
          LIVE
        </div>
        <div className="h-4 w-px bg-border/50" />
        {metricConfig.map(({ key, label, icon: Icon, invert, isCurrency }) => {
          const value = metrics[key];
          return (
            <div key={key} className="flex items-center gap-1.5 flex-shrink-0">
              <Icon className={cn('w-3 h-3', getColor(typeof value === 'number' ? value : 0, invert))} />
              <span className="text-muted-foreground">{label}:</span>
              <span className={cn('font-mono font-semibold', getColor(typeof value === 'number' ? value : 0, invert))}>
                {isCurrency ? formatCurrency(value) : value}
              </span>
            </div>
          );
        })}
        <div className="h-4 w-px bg-border/50 ml-auto" />
        {/* Role switcher */}
        <div className="relative flex-shrink-0">
          <select
            value={activeRole}
            onChange={(e) => switchRole(e.target.value as EnterpriseRole)}
            className="appearance-none bg-secondary/50 border border-border/50 rounded px-2 py-1 pr-6 text-xs font-medium text-foreground cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {selectableRoles.map(r => (
              <option key={r.role} value={r.role}>{r.label}</option>
            ))}
          </select>
          <ChevronDown className="w-3 h-3 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
        </div>
      </div>
    </div>
  );
};
