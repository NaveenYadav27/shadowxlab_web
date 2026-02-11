// SHADOWXLAB - Workday Engine
// Manages real-time state for enterprise workday simulation

import { WorkdayState, WorkdayScenario, ScenarioEvent, DecisionPoint } from './types';

export const createInitialWorkdayState = (): WorkdayState => ({
  isRunning: false,
  elapsedSeconds: 0,
  emails: [],
  tickets: [],
  approvals: [],
  notifications: [],
  selectedView: 'inbox',
  selectedItemId: null,
  detectedAnomalies: [],
  missedAnomalies: [],
  decisionsLog: [],
  activeDecisionPoint: null,
  scenarioPhase: 'normal_ops'
});

export type WorkdayAction =
  | { type: 'START' }
  | { type: 'TICK' }
  | { type: 'PAUSE' }
  | { type: 'INJECT_EVENT'; payload: ScenarioEvent }
  | { type: 'SELECT_VIEW'; payload: WorkdayState['selectedView'] }
  | { type: 'SELECT_ITEM'; payload: string | null }
  | { type: 'READ_EMAIL'; payload: string }
  | { type: 'READ_NOTIFICATION'; payload: string }
  | { type: 'FLAG_ANOMALY'; payload: string }
  | { type: 'TRIGGER_DECISION'; payload: DecisionPoint }
  | { type: 'RESOLVE_DECISION'; payload: { action: string; itemId: string; outcome: 'correct' | 'incorrect' | 'partial' } }
  | { type: 'SET_PHASE'; payload: WorkdayState['scenarioPhase'] }
  | { type: 'RESET' };

export const workdayReducer = (state: WorkdayState, action: WorkdayAction): WorkdayState => {
  switch (action.type) {
    case 'START':
      return { ...state, isRunning: true };
    
    case 'TICK':
      return { ...state, elapsedSeconds: state.elapsedSeconds + 1 };
    
    case 'PAUSE':
      return { ...state, isRunning: !state.isRunning };
    
    case 'INJECT_EVENT': {
      const event = action.payload;
      switch (event.type) {
        case 'email':
          return { ...state, emails: [...state.emails, event.data as any] };
        case 'ticket':
          return { ...state, tickets: [...state.tickets, event.data as any] };
        case 'approval':
          return { ...state, approvals: [...state.approvals, event.data as any] };
        case 'notification':
          return { ...state, notifications: [event.data as any, ...state.notifications] };
        default:
          return state;
      }
    }
    
    case 'SELECT_VIEW':
      return { ...state, selectedView: action.payload, selectedItemId: null };
    
    case 'SELECT_ITEM':
      return { ...state, selectedItemId: action.payload };
    
    case 'READ_EMAIL':
      return {
        ...state,
        emails: state.emails.map(e => e.id === action.payload ? { ...e, isRead: true } : e)
      };
    
    case 'READ_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.map(n => n.id === action.payload ? { ...n, isRead: true } : n)
      };
    
    case 'FLAG_ANOMALY':
      return {
        ...state,
        detectedAnomalies: [...state.detectedAnomalies, action.payload]
      };
    
    case 'TRIGGER_DECISION':
      return { ...state, activeDecisionPoint: action.payload };
    
    case 'RESOLVE_DECISION':
      return {
        ...state,
        activeDecisionPoint: null,
        decisionsLog: [...state.decisionsLog, {
          timestamp: state.elapsedSeconds,
          action: action.payload.action,
          itemId: action.payload.itemId,
          outcome: action.payload.outcome
        }]
      };
    
    case 'SET_PHASE':
      return { ...state, scenarioPhase: action.payload };
    
    case 'RESET':
      return createInitialWorkdayState();
    
    default:
      return state;
  }
};

// Process scenario timeline — returns events that should fire at current time
export const getEventsForTick = (scenario: WorkdayScenario, elapsedSeconds: number, injectedIds: Set<string>): ScenarioEvent[] => {
  return scenario.timeline.filter(
    event => event.triggerTime <= elapsedSeconds && !injectedIds.has(event.id)
  );
};
