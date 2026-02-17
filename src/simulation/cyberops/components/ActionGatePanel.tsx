// Action Gate Panel — role-based action limitation, justification input, and consequence feedback
// Prevents robotic clicking by requiring structured reasoning before destructive actions

import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import type { LiveAlert, AlertStage, AnalystTier, SOCAnalyst } from '../state/CyberOPSStateEngine';
import { useCyberOPSState } from '../state/CyberOPSStateEngine';
import {
  ShieldAlert, Lock, AlertTriangle, ArrowRight, CheckCircle2,
  TrendingDown, TrendingUp, Minus, Gauge, Clock, FileCheck,
  Users, Zap, X
} from 'lucide-react';

// --- Role-based action permissions ---
interface RoleAction {
  action: string;
  label: string;
  targetStage: AlertStage;
  requiredTier: AnalystTier;
  isDestructive: boolean;
  requiresJustification: boolean;
  requiresConfirmation?: AnalystTier; // needs confirmation from this tier
  description: string;
}

const ROLE_ACTIONS: RoleAction[] = [
  { action: 'triage', label: 'Triage & Classify', targetStage: 'triaged', requiredTier: 'L1', isDestructive: false, requiresJustification: false, description: 'Validate alert, assign severity, and prepare for investigation.' },
  { action: 'investigate', label: 'Begin Investigation', targetStage: 'investigating', requiredTier: 'L1', isDestructive: false, requiresJustification: false, description: 'Open investigation — correlate events across tools, identify scope.' },
  { action: 'isolate', label: 'Isolate Host', targetStage: 'containing', requiredTier: 'L2', isDestructive: true, requiresJustification: true, requiresConfirmation: 'L2', description: 'Remove endpoint from network. Disrupts user productivity. Requires business impact assessment.' },
  { action: 'block', label: 'Block at Firewall', targetStage: 'containing', requiredTier: 'L2', isDestructive: true, requiresJustification: true, description: 'Block source/destination IP at perimeter. May affect legitimate traffic.' },
  { action: 'soar_trigger', label: 'Trigger SOAR Playbook', targetStage: 'containing', requiredTier: 'L2', isDestructive: true, requiresJustification: true, description: 'Execute automated containment workflow. Actions are logged and auditable.' },
  { action: 'resolve', label: 'Mark Resolved', targetStage: 'resolved', requiredTier: 'L2', isDestructive: false, requiresJustification: true, description: 'Close active investigation. Requires documentation of findings and remediation steps.' },
  { action: 'correlation_rule', label: 'Adjust Correlation Rule', targetStage: 'investigating', requiredTier: 'L3', isDestructive: false, requiresJustification: true, description: 'Modify SIEM detection logic. Changes affect all future alerts of this type.' },
  { action: 'advanced_contain', label: 'Advanced Containment', targetStage: 'containing', requiredTier: 'L3', isDestructive: true, requiresJustification: true, description: 'Cross-system containment — IAM lockout, cloud resource isolation, DNS sinkhole.' },
  { action: 'grc_map', label: 'Map to GRC Control', targetStage: 'investigating', requiredTier: 'L3', isDestructive: false, requiresJustification: false, description: 'Link incident to compliance framework control for audit trail. Non-technical action.' },
];

// --- Consequence simulation ---
interface ConsequenceResult {
  stabilityDelta: number;
  slaDelta: number;
  riskDelta: number;
  message: string;
  isPremature: boolean;
}

const simulateConsequence = (alert: LiveAlert, action: RoleAction): ConsequenceResult => {
  const timeInStage = Date.now() - alert.createdAt;
  const isPremature = action.isDestructive && alert.stage === 'detected';
  
  if (isPremature) {
    return {
      stabilityDelta: -3,
      slaDelta: -2,
      riskDelta: 5,
      message: 'Premature containment without investigation increases complexity. Evidence may be lost. Investigation scope expanded.',
      isPremature: true,
    };
  }

  if (action.targetStage === 'resolved') {
    return {
      stabilityDelta: alert.severity === 'critical' ? 8 : alert.severity === 'high' ? 5 : 2,
      slaDelta: alert.slaBreach ? -5 : 3,
      riskDelta: -(alert.severity === 'critical' ? 10 : 5),
      message: `Incident resolved. ${alert.slaBreach ? 'SLA was breached — root cause analysis required.' : 'Within SLA window — operational discipline maintained.'}`,
      isPremature: false,
    };
  }

  if (action.isDestructive) {
    return {
      stabilityDelta: alert.severity === 'critical' ? 3 : 1,
      slaDelta: 1,
      riskDelta: -(alert.severity === 'critical' ? 5 : 3),
      message: 'Containment action executed. Affected systems isolated. Monitor for lateral indicators.',
      isPremature: false,
    };
  }

  return {
    stabilityDelta: 1,
    slaDelta: 0,
    riskDelta: -1,
    message: 'Investigation progressed. Continue correlation and evidence collection.',
    isPremature: false,
  };
};

// --- Workload warning ---
const getWorkloadWarning = (analyst: SOCAnalyst | undefined): string | null => {
  if (!analyst) return null;
  if (analyst.workload > 85) return 'High workload may increase triage error probability. Consider escalation, delegation, or cross-team collaboration.';
  if (analyst.workload > 70) return 'Elevated workload detected. Maintain focus on thorough investigation over speed.';
  return null;
};

interface ActionGatePanelProps {
  alert: LiveAlert;
  currentTier: AnalystTier;
  onActionComplete: (action: RoleAction, consequence: ConsequenceResult) => void;
}

export const ActionGatePanel = ({ alert, currentTier, onActionComplete }: ActionGatePanelProps) => {
  const { state } = useCyberOPSState();
  const [justification, setJustification] = useState('');
  const [selectedAction, setSelectedAction] = useState<RoleAction | null>(null);
  const [consequence, setConsequence] = useState<ConsequenceResult | null>(null);
  const [showConsequence, setShowConsequence] = useState(false);

  const currentAnalyst = state.analysts.find(a => a.name === alert.assignedTo);
  const workloadWarning = getWorkloadWarning(currentAnalyst);

  const tierRank: Record<AnalystTier, number> = { L1: 1, L2: 2, L3: 3 };

  const availableActions = useMemo(() => {
    return ROLE_ACTIONS.filter(a => {
      // Check tier permission
      if (tierRank[currentTier] < tierRank[a.requiredTier]) return false;
      // Check stage relevance
      if (alert.stage === 'resolved' || alert.stage === 'closed') return false;
      if (a.targetStage === 'triaged' && alert.stage !== 'detected') return false;
      if (a.targetStage === 'investigating' && alert.stage !== 'triaged' && a.action !== 'correlation_rule' && a.action !== 'grc_map') return false;
      if (a.targetStage === 'containing' && alert.stage !== 'investigating' && alert.stage !== 'triaged') return false;
      if (a.targetStage === 'resolved' && alert.stage !== 'containing') return false;
      return true;
    });
  }, [alert, currentTier]);

  const blockedActions = useMemo(() => {
    return ROLE_ACTIONS.filter(a => {
      if (tierRank[currentTier] >= tierRank[a.requiredTier]) return false;
      if (alert.stage === 'resolved' || alert.stage === 'closed') return false;
      return true;
    }).slice(0, 3);
  }, [alert, currentTier]);

  const handleExecute = () => {
    if (!selectedAction) return;
    if (selectedAction.requiresJustification && justification.trim().length < 20) return;

    const result = simulateConsequence(alert, selectedAction);
    setConsequence(result);
    setShowConsequence(true);
    onActionComplete(selectedAction, result);
  };

  const resetAction = () => {
    setSelectedAction(null);
    setJustification('');
    setConsequence(null);
    setShowConsequence(false);
  };

  return (
    <div className="space-y-3">
      {/* Workload Warning */}
      {workloadWarning && (
        <div className="flex items-start gap-2 px-3 py-2 rounded-lg border border-warning/30 bg-warning/5">
          <Users className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
          <p className="text-[10px] text-foreground/80 leading-relaxed">{workloadWarning}</p>
        </div>
      )}

      {/* Consequence Feedback */}
      {showConsequence && consequence && (
        <div className={cn(
          'px-3 py-2.5 rounded-lg border space-y-2',
          consequence.isPremature ? 'border-destructive/30 bg-destructive/5' : 'border-primary/30 bg-primary/5'
        )}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold flex items-center gap-1.5">
              <Zap className={cn('w-3.5 h-3.5', consequence.isPremature ? 'text-destructive' : 'text-primary')} />
              Action Impact
            </span>
            <button onClick={resetAction} className="text-muted-foreground hover:text-foreground">
              <X className="w-3 h-3" />
            </button>
          </div>
          <p className="text-[10px] text-foreground/80 leading-relaxed">{consequence.message}</p>
          <div className="grid grid-cols-3 gap-2">
            <MetricDelta label="Stability" value={consequence.stabilityDelta} icon={Gauge} />
            <MetricDelta label="SLA" value={consequence.slaDelta} icon={Clock} />
            <MetricDelta label="Risk" value={consequence.riskDelta} icon={AlertTriangle} invert />
          </div>
        </div>
      )}

      {/* Available Actions */}
      {!showConsequence && (
        <>
          <div className="space-y-1">
            <div className="text-[9px] text-muted-foreground font-semibold mb-1.5">Available Actions — {currentTier}</div>
            {availableActions.map(action => (
              <button
                key={action.action}
                onClick={() => setSelectedAction(selectedAction?.action === action.action ? null : action)}
                className={cn(
                  'w-full flex items-center gap-2 px-2.5 py-2 rounded-lg border text-left transition-all text-[10px]',
                  selectedAction?.action === action.action
                    ? 'border-primary/40 bg-primary/10 ring-1 ring-primary/20'
                    : action.isDestructive
                      ? 'border-warning/20 hover:border-warning/40 hover:bg-warning/5'
                      : 'border-border/30 hover:border-primary/30 hover:bg-secondary/10'
                )}
              >
                {action.isDestructive ? (
                  <ShieldAlert className="w-3.5 h-3.5 text-warning flex-shrink-0" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                )}
                <div className="flex-1">
                  <div className="font-semibold">{action.label}</div>
                  <div className="text-[9px] text-muted-foreground">{action.description}</div>
                </div>
                {action.requiresJustification && (
                  <span className="text-[8px] text-warning px-1.5 py-0.5 rounded bg-warning/10 flex-shrink-0">Justification required</span>
                )}
              </button>
            ))}
          </div>

          {/* Blocked Actions (role escalation required) */}
          {blockedActions.length > 0 && (
            <div className="space-y-1">
              <div className="text-[9px] text-muted-foreground font-semibold mb-1">Restricted — Role escalation required</div>
              {blockedActions.map(action => (
                <div
                  key={action.action}
                  className="flex items-center gap-2 px-2.5 py-2 rounded-lg border border-border/20 bg-secondary/5 opacity-60 text-[10px]"
                >
                  <Lock className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                  <div className="flex-1">
                    <div className="font-semibold text-muted-foreground">{action.label}</div>
                    <div className="text-[9px] text-muted-foreground/70">Requires {action.requiredTier} or higher</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Justification Input */}
          {selectedAction?.requiresJustification && (
            <div className="space-y-2 p-3 rounded-lg border border-primary/20 bg-card/80">
              <label className="text-[10px] font-semibold text-foreground block">
                Explain why this action is necessary and its business impact.
              </label>
              <textarea
                value={justification}
                onChange={(e) => setJustification(e.target.value)}
                placeholder="Provide operational reasoning. Minimum 1-2 sentences describing the necessity, expected outcome, and potential business disruption..."
                className="w-full px-3 py-2 rounded-md border border-border/50 bg-background text-xs leading-relaxed resize-none h-16 focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50"
              />
              {justification.length > 0 && justification.trim().length < 20 && (
                <p className="text-[9px] text-warning">Provide a more detailed justification (minimum 20 characters).</p>
              )}
            </div>
          )}

          {/* Execute Button */}
          {selectedAction && (
            <button
              onClick={handleExecute}
              disabled={selectedAction.requiresJustification && justification.trim().length < 20}
              className={cn(
                'w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md text-[11px] font-semibold transition-colors',
                selectedAction.requiresJustification && justification.trim().length < 20
                  ? 'bg-muted text-muted-foreground cursor-not-allowed'
                  : selectedAction.isDestructive
                    ? 'bg-warning/20 text-warning border border-warning/30 hover:bg-warning/30'
                    : 'bg-primary text-primary-foreground hover:bg-primary/90'
              )}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Execute: {selectedAction.label}
            </button>
          )}
        </>
      )}
    </div>
  );
};

// --- Metric delta display ---
const MetricDelta = ({ label, value, icon: Icon, invert }: { label: string; value: number; icon: typeof Gauge; invert?: boolean }) => {
  const isPositive = invert ? value < 0 : value > 0;
  const isNeutral = value === 0;
  return (
    <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-secondary/20">
      <Icon className={cn('w-3 h-3', isPositive ? 'text-success' : isNeutral ? 'text-muted-foreground' : 'text-destructive')} />
      <div>
        <div className="text-[8px] text-muted-foreground">{label}</div>
        <div className={cn('text-[10px] font-mono font-bold flex items-center gap-0.5',
          isPositive ? 'text-success' : isNeutral ? 'text-muted-foreground' : 'text-destructive'
        )}>
          {isPositive ? <TrendingUp className="w-2.5 h-2.5" /> : isNeutral ? <Minus className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
          {value > 0 ? '+' : ''}{value}
        </div>
      </div>
    </div>
  );
};
