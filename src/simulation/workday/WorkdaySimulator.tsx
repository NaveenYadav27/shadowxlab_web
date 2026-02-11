// SHADOWXLAB - Workday Simulator UI
// Realistic enterprise workstation interface

import React, { useReducer, useEffect, useRef, useState, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { workdayReducer, createInitialWorkdayState, getEventsForTick } from './WorkdayEngine';
import { WorkdayScenario, WorkdayEmail, ITSMTicket, ApprovalRequest, DecisionPoint } from './types';
import { InboxPanel } from './components/InboxPanel';
import { TicketQueuePanel } from './components/TicketQueuePanel';
import { ApprovalPanel } from './components/ApprovalPanel';
import { DecisionModal } from './components/DecisionModal';
import { WorkdayStatusBar } from './components/WorkdayStatusBar';
import { Button } from '@/components/ui/button';
import { 
  Mail, Ticket, ClipboardCheck, LayoutDashboard, 
  Play, Pause, AlertTriangle, Shield, Clock, Bell,
  Flag, ArrowLeft
} from 'lucide-react';

interface WorkdaySimulatorProps {
  scenario: WorkdayScenario;
  onComplete?: (score: number) => void;
  onExit?: () => void;
}

export const WorkdaySimulator: React.FC<WorkdaySimulatorProps> = ({ scenario, onComplete, onExit }) => {
  const [state, dispatch] = useReducer(workdayReducer, createInitialWorkdayState());
  const injectedIdsRef = useRef<Set<string>>(new Set());
  const tickIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const [terminalLog, setTerminalLog] = useState<string[]>([
    '[WORKDAY] Enterprise simulation loading...',
    '[WORKDAY] TechSecure Solutions Pvt Ltd — Your Shift Begins',
    '[WORKDAY] Role: IT Operations / Security Support',
    '[WORKDAY] Inbox, tickets, and approvals will arrive naturally.',
    '[WORKDAY] Stay alert. Not everything is what it seems.'
  ]);
  const [isStarted, setIsStarted] = useState(false);
  const [showDebrief, setShowDebrief] = useState(false);

  // Scenario tick — inject events based on elapsed time
  useEffect(() => {
    if (!state.isRunning) return;

    tickIntervalRef.current = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, 1000);

    return () => {
      if (tickIntervalRef.current) clearInterval(tickIntervalRef.current);
    };
  }, [state.isRunning]);

  // Process events on each tick
  useEffect(() => {
    if (!state.isRunning) return;

    const newEvents = getEventsForTick(scenario, state.elapsedSeconds, injectedIdsRef.current);
    
    newEvents.forEach(event => {
      injectedIdsRef.current.add(event.id);
      dispatch({ type: 'INJECT_EVENT', payload: event });
      
      if (event.isAnomalous) {
        setTerminalLog(prev => [...prev, `[SYS] New ${event.type} received — ${event.description}`]);
      }
    });

    // Update scenario phase
    if (state.elapsedSeconds > 15 && state.elapsedSeconds <= 55 && state.scenarioPhase === 'normal_ops') {
      dispatch({ type: 'SET_PHASE', payload: 'anomaly_emerging' });
      setTerminalLog(prev => [...prev, '[WORKDAY] Normal operations continuing...']);
    }
    if (state.elapsedSeconds > 55 && state.elapsedSeconds <= 130 && state.scenarioPhase === 'anomaly_emerging') {
      dispatch({ type: 'SET_PHASE', payload: 'incident_active' });
    }

    // Auto-end after scenario duration
    if (state.elapsedSeconds >= scenario.duration * 60) {
      handleScenarioEnd();
    }
  }, [state.elapsedSeconds, state.isRunning]);

  const handleStart = useCallback(() => {
    setIsStarted(true);
    dispatch({ type: 'START' });
    setTerminalLog(prev => [...prev, 
      '[WORKDAY] ========================================',
      '[WORKDAY] Shift started. Check your inbox.',
      '[WORKDAY] ========================================'
    ]);
  }, []);

  const handleEmailAction = useCallback((emailId: string, action: 'open' | 'flag' | 'reply') => {
    dispatch({ type: 'READ_EMAIL', payload: emailId });
    dispatch({ type: 'SELECT_ITEM', payload: emailId });

    const email = state.emails.find(e => e.id === emailId);
    if (!email) return;

    if (action === 'flag') {
      dispatch({ type: 'FLAG_ANOMALY', payload: emailId });
      setTerminalLog(prev => [...prev, `[ACTION] Email flagged as suspicious: ${email.subject}`]);
      
      // Check if this triggers a decision point
      const dp = scenario.decisionPoints.find(
        d => d.triggerCondition === 'email_opened' && d.triggerValue === emailId
      );
      if (dp) {
        dispatch({ type: 'TRIGGER_DECISION', payload: dp });
      }
    }

    if (action === 'open' && email.isPhishing) {
      const dp = scenario.decisionPoints.find(
        d => d.triggerCondition === 'email_opened' && d.triggerValue === emailId
      );
      if (dp && !state.detectedAnomalies.includes(emailId)) {
        // Slight delay before showing decision
        setTimeout(() => {
          dispatch({ type: 'TRIGGER_DECISION', payload: dp });
        }, 2000);
      }
    }
  }, [state.emails, scenario.decisionPoints, state.detectedAnomalies]);

  const handleTicketAction = useCallback((ticketId: string, action: 'view' | 'escalate') => {
    dispatch({ type: 'SELECT_ITEM', payload: ticketId });

    if (action === 'escalate') {
      const ticket = state.tickets.find(t => t.id === ticketId);
      if (ticket?.isAnomalous) {
        dispatch({ type: 'FLAG_ANOMALY', payload: ticketId });
        setTerminalLog(prev => [...prev, `[ACTION] Ticket escalated: ${ticket.title}`]);
        
        const dp = scenario.decisionPoints.find(
          d => d.triggerCondition === 'ticket_escalated' && d.triggerValue === ticketId
        );
        if (dp) {
          dispatch({ type: 'TRIGGER_DECISION', payload: dp });
        }
      }
    }
  }, [state.tickets, scenario.decisionPoints]);

  const handleApprovalAction = useCallback((approvalId: string, action: 'approve' | 'reject' | 'investigate') => {
    dispatch({ type: 'SELECT_ITEM', payload: approvalId });

    const approval = state.approvals.find(a => a.id === approvalId);
    if (!approval) return;

    if (approval.isAnomalous) {
      const dp = scenario.decisionPoints.find(
        d => d.triggerCondition === 'approval_approved' && d.triggerValue === approvalId
      );
      if (dp) {
        dispatch({ type: 'TRIGGER_DECISION', payload: dp });
      }
    } else if (action === 'approve') {
      setTerminalLog(prev => [...prev, `[APPROVED] ${approval.title} — ₹${approval.amount?.toLocaleString('en-IN')}`]);
    }
  }, [state.approvals, scenario.decisionPoints]);

  const handleDecisionSubmit = useCallback((optionId: string) => {
    const dp = state.activeDecisionPoint;
    if (!dp) return;

    const option = dp.options.find(o => o.id === optionId);
    if (!option) return;

    dispatch({
      type: 'RESOLVE_DECISION',
      payload: {
        action: optionId,
        itemId: dp.triggerValue || dp.id,
        outcome: option.isCorrect ? 'correct' : 'incorrect'
      }
    });

    setTerminalLog(prev => [
      ...prev,
      `[DECISION] ${option.isCorrect ? '✓' : '✗'} ${option.label}`,
      `[OUTCOME] ${option.consequence}`,
      option.isCorrect ? '[SYSTEM] Good judgment.' : '[SYSTEM] This decision has consequences.'
    ]);

    if (option.isCorrect && dp.id === 'dp-email-action') {
      dispatch({ type: 'SET_PHASE', payload: 'resolution' });
    }
  }, [state.activeDecisionPoint]);

  const handleScenarioEnd = useCallback(() => {
    dispatch({ type: 'PAUSE' });
    setShowDebrief(true);

    const correctCount = state.decisionsLog.filter(d => d.outcome === 'correct').length;
    const totalDecisions = state.decisionsLog.length;
    const score = totalDecisions > 0 ? Math.round((correctCount / totalDecisions) * 100) : 0;

    setTerminalLog(prev => [
      ...prev,
      '[WORKDAY] ========================================',
      '[WORKDAY] SHIFT COMPLETE — DEBRIEF',
      '[WORKDAY] ========================================',
      `[SCORE] Decisions Made: ${totalDecisions}`,
      `[SCORE] Correct: ${correctCount}`,
      `[SCORE] Score: ${score}%`,
      `[SCORE] Anomalies Detected: ${state.detectedAnomalies.length}`,
      '[WORKDAY] ========================================'
    ]);

    onComplete?.(score);
  }, [state.decisionsLog, state.detectedAnomalies, onComplete]);

  const unreadEmails = state.emails.filter(e => !e.isRead).length;
  const pendingApprovals = state.approvals.filter(a => a.status === 'pending').length;
  const unreadNotifications = state.notifications.filter(n => !n.isRead).length;

  // Pre-start screen
  if (!isStarted) {
    return (
      <div className="border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-8 max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-display text-2xl font-bold mb-2">{scenario.title}</h2>
          <p className="text-muted-foreground mb-6">{scenario.description}</p>
          
          <div className="grid grid-cols-2 gap-4 mb-8 text-left">
            <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
              <div className="text-sm text-muted-foreground mb-1">Duration</div>
              <div className="font-mono font-semibold">{scenario.duration} minutes</div>
            </div>
            <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
              <div className="text-sm text-muted-foreground mb-1">Difficulty</div>
              <div className="font-mono font-semibold capitalize">{scenario.difficulty}</div>
            </div>
          </div>

          <div className="text-left mb-8">
            <h3 className="font-semibold mb-3">Objectives</h3>
            <ul className="space-y-2">
              {scenario.objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  {obj}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 mb-8 text-left">
            <p className="text-sm text-primary">
              This is a workday simulation. Emails, tickets, and approvals will arrive naturally. 
              Your job is to process them — and detect anything that doesn't belong.
            </p>
          </div>

          <div className="flex gap-3 justify-center">
            {onExit && (
              <Button variant="outline" onClick={onExit} className="border-border/50">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
            )}
            <Button onClick={handleStart} className="bg-primary hover:bg-primary/90 px-8">
              <Play className="w-4 h-4 mr-2" /> Begin Shift
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Debrief screen
  if (showDebrief) {
    const correctCount = state.decisionsLog.filter(d => d.outcome === 'correct').length;
    const totalDecisions = state.decisionsLog.length;
    const score = totalDecisions > 0 ? Math.round((correctCount / totalDecisions) * 100) : 0;

    return (
      <div className="border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-8 max-w-2xl mx-auto">
          <h2 className="font-display text-2xl font-bold mb-6 text-center">Shift Debrief</h2>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-4 rounded-lg bg-secondary/30 border border-border/50 text-center">
              <div className="text-2xl font-bold font-mono">{score}%</div>
              <div className="text-xs text-muted-foreground mt-1">Score</div>
            </div>
            <div className="p-4 rounded-lg bg-secondary/30 border border-border/50 text-center">
              <div className="text-2xl font-bold font-mono">{state.detectedAnomalies.length}</div>
              <div className="text-xs text-muted-foreground mt-1">Anomalies Found</div>
            </div>
            <div className="p-4 rounded-lg bg-secondary/30 border border-border/50 text-center">
              <div className="text-2xl font-bold font-mono">{Math.floor(state.elapsedSeconds / 60)}m</div>
              <div className="text-xs text-muted-foreground mt-1">Time Elapsed</div>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <h3 className="font-semibold">Decision Log</h3>
            {state.decisionsLog.map((d, i) => (
              <div key={i} className={cn(
                "p-3 rounded-lg border text-sm",
                d.outcome === 'correct' ? 'bg-green-500/5 border-green-500/20' : 'bg-red-500/5 border-red-500/20'
              )}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={d.outcome === 'correct' ? 'text-green-500' : 'text-red-500'}>
                    {d.outcome === 'correct' ? '✓' : '✗'}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    T+{Math.floor(d.timestamp / 60)}:{String(d.timestamp % 60).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-muted-foreground">{d.action}</p>
              </div>
            ))}
            {state.decisionsLog.length === 0 && (
              <p className="text-sm text-muted-foreground italic">No decisions were made during this shift.</p>
            )}
          </div>

          {/* Terminal log */}
          <div className="bg-background/80 rounded-lg border border-border/50 p-4 max-h-48 overflow-y-auto font-mono text-xs mb-8">
            {terminalLog.slice(-15).map((line, i) => (
              <div key={i} className={cn(
                "py-0.5",
                line.includes('[CRITICAL]') ? 'text-red-400' : 
                line.includes('[DECISION]') ? 'text-primary' : 
                line.includes('[SCORE]') ? 'text-green-400' : 'text-muted-foreground'
              )}>
                {line}
              </div>
            ))}
          </div>

          <div className="flex gap-3 justify-center">
            {onExit && (
              <Button variant="outline" onClick={onExit}>
                <ArrowLeft className="w-4 h-4 mr-2" /> Return to Module
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      {/* Status Bar */}
      <WorkdayStatusBar 
        elapsedSeconds={state.elapsedSeconds}
        isRunning={state.isRunning}
        phase={state.scenarioPhase}
        unreadEmails={unreadEmails}
        pendingApprovals={pendingApprovals}
        notifications={unreadNotifications}
        onPause={() => dispatch({ type: 'PAUSE' })}
        onEnd={handleScenarioEnd}
      />

      <div className="flex">
        {/* Left sidebar — navigation */}
        <div className="w-14 md:w-48 border-r border-border/50 bg-secondary/10 flex-shrink-0">
          {[
            { id: 'inbox' as const, icon: Mail, label: 'Inbox', badge: unreadEmails },
            { id: 'tickets' as const, icon: Ticket, label: 'Tickets', badge: state.tickets.filter(t => t.status === 'new').length },
            { id: 'approvals' as const, icon: ClipboardCheck, label: 'Approvals', badge: pendingApprovals },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => dispatch({ type: 'SELECT_VIEW', payload: item.id })}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 text-sm transition-colors border-l-2",
                state.selectedView === item.id 
                  ? "bg-primary/10 text-primary border-l-primary" 
                  : "text-muted-foreground hover:bg-secondary/30 border-l-transparent"
              )}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              <span className="hidden md:inline">{item.label}</span>
              {item.badge > 0 && (
                <span className="ml-auto text-xs bg-primary/20 text-primary px-1.5 py-0.5 rounded-full font-mono">
                  {item.badge}
                </span>
              )}
            </button>
          ))}

          {/* Notifications */}
          {state.notifications.length > 0 && (
            <div className="border-t border-border/50 mt-2 pt-2">
              <div className="px-3 py-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                  <Bell className="w-3 h-3" />
                  <span className="hidden md:inline">Alerts</span>
                </div>
                {state.notifications.slice(0, 3).map(n => (
                  <div 
                    key={n.id} 
                    className={cn(
                      "text-xs p-2 rounded mb-1 cursor-pointer",
                      !n.isRead ? "bg-warning/10 text-warning" : "text-muted-foreground"
                    )}
                    onClick={() => dispatch({ type: 'READ_NOTIFICATION', payload: n.id })}
                  >
                    <div className="font-medium truncate">{n.title}</div>
                    <div className="truncate hidden md:block">{n.message.substring(0, 60)}...</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main content */}
        <div className="flex-1 min-h-[500px]">
          {state.selectedView === 'inbox' && (
            <InboxPanel
              emails={state.emails}
              selectedId={state.selectedItemId}
              detectedAnomalies={state.detectedAnomalies}
              onEmailAction={handleEmailAction}
            />
          )}
          {state.selectedView === 'tickets' && (
            <TicketQueuePanel
              tickets={state.tickets}
              selectedId={state.selectedItemId}
              detectedAnomalies={state.detectedAnomalies}
              onTicketAction={handleTicketAction}
            />
          )}
          {state.selectedView === 'approvals' && (
            <ApprovalPanel
              approvals={state.approvals}
              selectedId={state.selectedItemId}
              detectedAnomalies={state.detectedAnomalies}
              onApprovalAction={handleApprovalAction}
            />
          )}
        </div>
      </div>

      {/* Terminal log strip */}
      <div className="border-t border-border/50 bg-background/50 px-4 py-2 max-h-24 overflow-y-auto">
        <div className="font-mono text-xs space-y-0.5">
          {terminalLog.slice(-5).map((line, i) => (
            <div key={i} className={cn(
              line.includes('[CRITICAL]') ? 'text-red-400' :
              line.includes('[ACTION]') ? 'text-primary' :
              line.includes('[DECISION]') ? 'text-yellow-400' :
              'text-muted-foreground'
            )}>
              {line}
            </div>
          ))}
        </div>
      </div>

      {/* Decision Modal */}
      {state.activeDecisionPoint && (
        <DecisionModal
          decisionPoint={state.activeDecisionPoint}
          onSubmit={handleDecisionSubmit}
        />
      )}
    </div>
  );
};
