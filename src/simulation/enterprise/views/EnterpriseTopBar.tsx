// SHADOWXLAB - Enterprise Top Bar
// Live metrics strip across the top of the digital twin

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useEnterprise } from '../EnterpriseContext';
import { cn } from '@/lib/utils';
import { Activity, AlertTriangle, Shield, Brain, RotateCcw, Pause, Play, Home } from 'lucide-react';

export const EnterpriseTopBar: React.FC = () => {
  const { state, dispatch } = useEnterprise();
  const { metrics, decisionsLog } = state;
  const [confirmReset, setConfirmReset] = useState(false);

  const activeIncidents = state.nocEvents.filter(e => e.severity === 'critical').length +
    state.iamEvents.filter(e => e.isAnomalous).length;
  const criticalCount = state.nocEvents.filter(e => e.severity === 'critical').length;

  const handleReset = () => {
    if (confirmReset) {
      dispatch({ type: 'RESET_SIMULATION' });
      setConfirmReset(false);
    } else {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 3000);
    }
  };

  return (
    <div className="h-8 flex items-center gap-4 px-4 bg-card/80 border-b border-border/50 text-[11px] font-mono overflow-x-auto flex-shrink-0">
      <Link to="/" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors" title="Return to Home">
        <Home className="w-3.5 h-3.5" />
      </Link>

      <div className="h-3 w-px bg-border/50" />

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
        Decisions: <span className="font-semibold text-foreground">{decisionsLog.length}</span>
      </div>

      {/* Controls */}
      <div className="ml-auto flex items-center gap-2">
        <button
          onClick={() => dispatch({ type: 'TOGGLE_PAUSE' })}
          className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] border border-border/50 hover:bg-secondary/30 transition-colors"
          title={state.isPaused ? 'Resume simulation' : 'Pause simulation'}
        >
          {state.isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          {state.isPaused ? 'Resume' : 'Pause'}
        </button>

        <button
          onClick={handleReset}
          className={cn(
            'flex items-center gap-1 px-2 py-0.5 rounded text-[10px] border transition-colors',
            confirmReset
              ? 'border-destructive/50 bg-destructive/10 text-destructive hover:bg-destructive/20'
              : 'border-border/50 hover:bg-secondary/30'
          )}
          title="Reset simulation to initial state"
        >
          <RotateCcw className="w-3 h-3" />
          {confirmReset ? 'Confirm Reset?' : 'Reset'}
        </button>
      </div>
    </div>
  );
};
