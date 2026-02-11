// SHADOWXLAB - Enterprise Top Bar
// Live metrics strip across the top of the digital twin

import React from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { cn } from '@/lib/utils';
import { Activity, AlertTriangle, Shield, Brain } from 'lucide-react';

export const EnterpriseTopBar: React.FC = () => {
  const { state } = useEnterprise();
  const { metrics, decisionsLog } = state;

  const activeIncidents = state.nocEvents.filter(e => e.severity === 'critical').length +
    state.iamEvents.filter(e => e.isAnomalous).length;
  const criticalCount = state.nocEvents.filter(e => e.severity === 'critical').length;

  return (
    <div className="h-8 flex items-center gap-6 px-4 bg-card/80 border-b border-border/50 text-[11px] font-mono overflow-x-auto flex-shrink-0">
      <div className="flex items-center gap-1.5">
        <span className="font-bold text-primary">LIVE</span>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      </div>

      <div className="h-3 w-px bg-border/50" />

      <div className="flex items-center gap-1.5 text-muted-foreground">
        <Activity className="w-3 h-3 text-primary" />
        Active Incidents: <span className={cn('font-semibold', activeIncidents > 0 ? 'text-destructive' : 'text-foreground')}>{activeIncidents}</span>
      </div>

      {criticalCount > 0 && (
        <>
          <div className="h-3 w-px bg-border/50" />
          <div className="flex items-center gap-1.5">
            <AlertTriangle className="w-3 h-3 text-destructive" />
            <span className="text-destructive font-semibold">Critical: {criticalCount}</span>
          </div>
        </>
      )}

      <div className="h-3 w-px bg-border/50" />
      <div className="flex items-center gap-1.5 text-muted-foreground">
        <Shield className="w-3 h-3" />
        Risk Score: <span className={cn('font-semibold', metrics.riskScore > 60 ? 'text-destructive' : metrics.riskScore > 35 ? 'text-amber-400' : 'text-emerald-400')}>{metrics.riskScore}%</span>
      </div>

      <div className="h-3 w-px bg-border/50" />
      <div className="text-muted-foreground">
        Reputation: <span className={cn('font-semibold', metrics.reputationScore < 70 ? 'text-amber-400' : 'text-primary')}>{metrics.reputationScore}%</span>
      </div>

      <div className="h-3 w-px bg-border/50" />
      <div className="text-muted-foreground">
        <Brain className="w-3 h-3 inline mr-1" />
        Skill Level: <span className="font-semibold text-foreground">L1</span>
      </div>

      <div className="h-3 w-px bg-border/50" />
      <div className="text-muted-foreground">
        Decisions Made: <span className="font-semibold text-foreground">{decisionsLog.length}</span>
      </div>

      <div className="ml-auto text-muted-foreground text-[10px]">
        SHADOWXLAB® Enterprise Digital Twin — All systems monitored
      </div>
    </div>
  );
};
