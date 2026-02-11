// SHADOWXLAB - Enterprise Context Provider
// React context wrapping the Enterprise State Engine

import React, { createContext, useContext, useReducer, useCallback, useRef, useEffect } from 'react';
import {
  EnterpriseState,
  EnterpriseEvent,
  enterpriseReducer,
  createInitialEnterpriseState,
} from './EnterpriseStateEngine';
import {
  EnterpriseImpactMetrics,
  EnterpriseRole,
  RoleVisibility,
  ROLE_VISIBILITY,
  CrossDepartmentLink,
  ConsequenceOutcome,
} from './types';
import { startLiveInjection } from './LiveEventInjector';

// ============================================================================
// Context shape
// ============================================================================
interface EnterpriseContextValue {
  state: EnterpriseState;
  dispatch: (event: EnterpriseEvent) => void;

  // Convenience selectors
  metrics: EnterpriseImpactMetrics;
  activeRole: EnterpriseRole;
  roleVisibility: RoleVisibility | undefined;

  // Department scoped accessors
  getVisibleData: () => Record<string, unknown>;

  // Actions
  switchRole: (role: EnterpriseRole) => void;
  logDecision: (decision: Omit<EnterpriseState['decisionsLog'][0], 'id' | 'timestamp'>) => void;
  createLink: (link: Omit<CrossDepartmentLink, 'id' | 'timestamp'>) => void;
  logConsequence: (consequence: Omit<ConsequenceOutcome, 'id' | 'timestamp'>) => void;
}

const EnterpriseContext = createContext<EnterpriseContextValue | null>(null);

// ============================================================================
// Provider
// ============================================================================
export const EnterpriseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(enterpriseReducer, undefined, createInitialEnterpriseState);
  const idCounter = useRef(0);
  const nextId = () => `ENT-${Date.now().toString(36)}-${++idCounter.current}`;

  // Tick timer
  useEffect(() => {
    if (state.isPaused) return;
    const interval = setInterval(() => {
      dispatch({ type: 'TICK', payload: { currentTime: new Date() } });
    }, 1000 / state.simulationSpeed);
    return () => clearInterval(interval);
  }, [state.isPaused, state.simulationSpeed]);

  // Live event injection — auto-push NOC/IAM/Finance/HR/DevOps/Executive events
  useEffect(() => {
    if (state.isPaused) return;
    const cleanup = startLiveInjection(dispatch, state.simulationSpeed);
    return cleanup;
  }, [state.isPaused, state.simulationSpeed]);

  const roleVisibility = ROLE_VISIBILITY.find(r => r.role === state.activeRole);

  const switchRole = useCallback((role: EnterpriseRole) => {
    dispatch({ type: 'SWITCH_ROLE', payload: role });
  }, []);

  const logDecision = useCallback(
    (d: Omit<EnterpriseState['decisionsLog'][0], 'id' | 'timestamp'>) => {
      dispatch({
        type: 'LOG_DECISION',
        payload: { ...d, id: nextId(), timestamp: new Date() },
      });
    },
    []
  );

  const createLink = useCallback(
    (link: Omit<CrossDepartmentLink, 'id' | 'timestamp'>) => {
      dispatch({
        type: 'CREATE_LINK',
        payload: { ...link, id: nextId(), timestamp: new Date() },
      });
    },
    []
  );

  const logConsequence = useCallback(
    (c: Omit<ConsequenceOutcome, 'id' | 'timestamp'>) => {
      dispatch({
        type: 'LOG_CONSEQUENCE',
        payload: { ...c, id: nextId(), timestamp: new Date() },
      });
    },
    []
  );

  // Role-filtered data (limits visibility per role)
  const getVisibleData = useCallback(() => {
    if (!roleVisibility) return {};
    const visible: Record<string, unknown> = {};
    const types = new Set(roleVisibility.visibleDataTypes);

    if (types.has('siem_alerts') || types.has('aggregated_risk')) visible.metrics = state.metrics;
    if (types.has('tickets') || types.has('all_operational_details') === false) visible.nocEvents = state.nocEvents;
    if (types.has('employee_records') || types.has('onboarding') || types.has('pii')) visible.employees = state.employees;
    if (types.has('transactions') || types.has('invoices') || types.has('financial_summary')) visible.transactions = state.transactions;
    if (types.has('basic_iam') || types.has('aggregated_risk')) visible.iamAccounts = state.iamAccounts;
    if (types.has('compliance') || types.has('regulatory_status')) visible.controls = state.controls;
    if (types.has('business_impact') || types.has('executive_summary')) {
      visible.metrics = state.metrics;
      visible.consequences = state.consequences;
    }

    return visible;
  }, [state, roleVisibility]);

  const value: EnterpriseContextValue = {
    state,
    dispatch,
    metrics: state.metrics,
    activeRole: state.activeRole,
    roleVisibility,
    getVisibleData,
    switchRole,
    logDecision,
    createLink,
    logConsequence,
  };

  return (
    <EnterpriseContext.Provider value={value}>
      {children}
    </EnterpriseContext.Provider>
  );
};

// ============================================================================
// Hook
// ============================================================================
export const useEnterprise = (): EnterpriseContextValue => {
  const ctx = useContext(EnterpriseContext);
  if (!ctx) throw new Error('useEnterprise must be used within EnterpriseProvider');
  return ctx;
};
