// SHADOWXLAB - Enterprise Dashboard View with tiered explanations

import React from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { EnterpriseOpsHub } from '../panels/EnterpriseOpsHub';
import { TieredTooltip } from '@/components/ui/TieredTooltip';
import { TIERED_METRIC_EXPLANATIONS } from '@/data/tieredExplanations';
import { cn } from '@/lib/utils';
import {
  Shield, Activity, TrendingUp, DollarSign, Scale,
  Heart, Cpu, FileCheck, AlertTriangle, Users
} from 'lucide-react';

const formatINR = (v: number) => {
  if (v >= 10000000) return `₹${(v / 10000000).toFixed(1)}Cr`;
  if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`;
  if (v >= 1000) return `₹${(v / 1000).toFixed(0)}K`;
  return `₹${v}`;
};

export const DashboardView: React.FC = () => {
  const { metrics, state, roleVisibility } = useEnterprise();

  // Role-based metric visibility
  const visibleTypes = new Set(roleVisibility?.visibleDataTypes || []);
  const isExecutive = ['ciso', 'ceo', 'board_member'].includes(state.activeRole);
  const showFinancial = isExecutive || visibleTypes.has('financial_summary') || visibleTypes.has('transactions') || visibleTypes.has('budgets');
  const showCompliance = isExecutive || visibleTypes.has('compliance') || visibleTypes.has('regulatory_status') || visibleTypes.has('aggregated_risk');
  const showHR = isExecutive || visibleTypes.has('employee_records') || visibleTypes.has('pii');
  const showTechnical = isExecutive || visibleTypes.has('siem_alerts') || visibleTypes.has('aggregated_risk') || visibleTypes.has('tickets');

  const allMetricCards = [
    { label: 'Risk Score', value: metrics.riskScore, icon: AlertTriangle, suffix: '%', bad: metrics.riskScore > 60, invert: true, visible: true },
    { label: 'Business Impact', value: metrics.businessImpact, icon: TrendingUp, suffix: '%', bad: metrics.businessImpact > 40, invert: true, visible: isExecutive || showTechnical },
    { label: 'Financial Exposure', value: formatINR(metrics.financialImpact), icon: DollarSign, bad: metrics.financialImpact > 100000, visible: showFinancial },
    { label: 'Legal Exposure', value: metrics.legalExposure, icon: Scale, suffix: '%', bad: metrics.legalExposure > 50, invert: true, visible: isExecutive || showCompliance },
    { label: 'Reputation', value: metrics.reputationScore, icon: Heart, suffix: '%', bad: metrics.reputationScore < 70, visible: isExecutive || visibleTypes.has('reputation') || visibleTypes.has('business_impact') },
    { label: 'Employee Morale', value: metrics.employeeMorale, icon: Users, suffix: '%', bad: metrics.employeeMorale < 60, visible: showHR },
    { label: 'System Stability', value: metrics.systemStability, icon: Cpu, suffix: '%', bad: metrics.systemStability < 80, visible: showTechnical },
    { label: 'Compliance', value: metrics.complianceStatus, icon: FileCheck, suffix: '%', bad: metrics.complianceStatus < 70, visible: showCompliance },
  ];

  const metricCards = allMetricCards.filter(m => m.visible);

  return (
    <div className="p-6 overflow-y-auto h-full space-y-6">
      <div>
        <h1 className="text-xl font-bold mb-1">Enterprise Dashboard</h1>
        <p className="text-xs text-muted-foreground">
          {state.companyName} — {state.sector} | Real-time cross-department impact metrics
        </p>
      </div>

      {/* Metric cards with tiered tooltips */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {metricCards.map((m, i) => {
          const Icon = m.icon;
          const tieredExplanation = TIERED_METRIC_EXPLANATIONS[m.label];

          const card = (
            <div
              className={cn(
                'p-4 rounded-xl border cursor-default',
                m.bad ? 'border-destructive/30 bg-destructive/5' : 'border-border/50 bg-card/50'
              )}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className={cn('w-4 h-4', m.bad ? 'text-destructive' : 'text-primary')} />
                <span className="text-xs text-muted-foreground">{m.label}</span>
              </div>
              <div className={cn('text-2xl font-mono font-bold', m.bad ? 'text-destructive' : 'text-foreground')}>
                {m.value}{m.suffix || ''}
              </div>
            </div>
          );

          if (tieredExplanation) {
            return (
              <TieredTooltip key={i} explanations={tieredExplanation}>
                {card}
              </TieredTooltip>
            );
          }

          return <React.Fragment key={i}>{card}</React.Fragment>;
        })}
      </div>

      {/* Ops Hub */}
      <EnterpriseOpsHub />
    </div>
  );
};
