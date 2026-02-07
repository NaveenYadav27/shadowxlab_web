// SHADOWXLAB Simulation State Management
import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { 
  generateAuthLogs, 
  generateNetworkLogs, 
  generateDNSLogs, 
  generateEndpointEvents,
  generateSIEMAlerts,
  generateDataAccessLogs,
  generateIdentityEvents,
  generateIncidents,
  generateComplianceRecords,
  AuthLog,
  NetworkLog,
  DNSLog,
  EndpointEvent,
  SIEMAlert,
  DataAccessLog,
  IdentityEvent,
  Incident,
  ComplianceRecord
} from '../data/logs';

// Types
export interface SOCMetrics {
  activeAlerts: number;
  criticalAlerts: number;
  highAlerts: number;
  mediumAlerts: number;
  lowAlerts: number;
  resolvedToday: number;
  averageMTTR: number; // in minutes
  slaCompliance: number; // percentage
  identityRiskScore: number;
  dataExposureLevel: 'low' | 'medium' | 'high' | 'critical';
  complianceScore: number; // percentage
  openIncidents: number;
}

export interface LabProgress {
  labId: string;
  currentStep: number;
  totalSteps: number;
  completedSteps: Set<number>;
  startTime: Date;
  decisions: LabDecision[];
  score: number;
  isComplete: boolean;
  timeSpent: number; // seconds
}

export interface LabDecision {
  stepId: number;
  decision: string;
  timestamp: Date;
  isCorrect: boolean;
  feedback?: string;
  impactOnMetrics?: Partial<SOCMetrics>;
}

export interface StudentProgress {
  completedModules: number[];
  completedLabs: string[];
  currentStreak: number;
  totalHoursSpent: number;
  averageScore: number;
  achievements: string[];
  lastActivity: Date;
}

export interface SimulationState {
  // Real-time data
  authLogs: AuthLog[];
  networkLogs: NetworkLog[];
  dnsLogs: DNSLog[];
  endpointEvents: EndpointEvent[];
  alerts: SIEMAlert[];
  dataAccessLogs: DataAccessLog[];
  identityEvents: IdentityEvent[];
  incidents: Incident[];
  complianceRecords: ComplianceRecord[];
  
  // Metrics
  metrics: SOCMetrics;
  
  // Time tracking
  currentTime: Date;
  simulationSpeed: number; // 1 = real-time, 2 = 2x, etc.
  isRunning: boolean;
  
  // Lab state
  activeLab: LabProgress | null;
  
  // Student progress
  studentProgress: StudentProgress;
  
  // Manager/pressure messages
  managerMessages: ManagerMessage[];
  legalNotices: LegalNotice[];
  
  // SLA timers
  slaTimers: SLATimer[];
}

export interface ManagerMessage {
  id: string;
  timestamp: Date;
  from: string;
  subject: string;
  message: string;
  priority: 'normal' | 'urgent' | 'critical';
  isRead: boolean;
  requiresResponse: boolean;
  responseDeadline?: Date;
}

export interface LegalNotice {
  id: string;
  timestamp: Date;
  type: 'cert_in' | 'dpdp' | 'internal_audit' | 'law_enforcement';
  title: string;
  description: string;
  deadline: Date;
  status: 'pending' | 'in_progress' | 'submitted' | 'overdue';
  requiredDocuments: string[];
  submittedDocuments: string[];
}

export interface SLATimer {
  alertId: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  deadline: Date;
  remainingMinutes: number;
  isBreached: boolean;
}

// Actions
type SimulationAction =
  | { type: 'TICK'; payload: { currentTime: Date } }
  | { type: 'ADD_ALERT'; payload: SIEMAlert }
  | { type: 'UPDATE_ALERT_STATUS'; payload: { alertId: string; status: SIEMAlert['status']; notes?: string } }
  | { type: 'ESCALATE_ALERT'; payload: { alertId: string; escalateTo: string } }
  | { type: 'UPDATE_METRICS'; payload: Partial<SOCMetrics> }
  | { type: 'START_LAB'; payload: { labId: string; totalSteps: number } }
  | { type: 'COMPLETE_LAB_STEP'; payload: { stepId: number; decision?: LabDecision } }
  | { type: 'END_LAB'; payload: { score: number } }
  | { type: 'ADD_MANAGER_MESSAGE'; payload: ManagerMessage }
  | { type: 'READ_MESSAGE'; payload: string }
  | { type: 'ADD_LEGAL_NOTICE'; payload: LegalNotice }
  | { type: 'UPDATE_LEGAL_NOTICE'; payload: { id: string; status: LegalNotice['status']; documents?: string[] } }
  | { type: 'UPDATE_SLA_TIMERS' }
  | { type: 'TOGGLE_SIMULATION'; payload?: boolean }
  | { type: 'SET_SIMULATION_SPEED'; payload: number }
  | { type: 'ADD_LOG_ENTRY'; payload: { type: 'auth' | 'network' | 'dns' | 'endpoint'; log: any } }
  | { type: 'CREATE_INCIDENT'; payload: Incident }
  | { type: 'UPDATE_INCIDENT'; payload: { id: string; updates: Partial<Incident> } }
  | { type: 'UPDATE_STUDENT_PROGRESS'; payload: Partial<StudentProgress> }
  | { type: 'REFRESH_DATA' };

// Initial state
const initialMetrics: SOCMetrics = {
  activeAlerts: 7,
  criticalAlerts: 2,
  highAlerts: 3,
  mediumAlerts: 1,
  lowAlerts: 1,
  resolvedToday: 47,
  averageMTTR: 23,
  slaCompliance: 98.2,
  identityRiskScore: 65,
  dataExposureLevel: 'medium',
  complianceScore: 87,
  openIncidents: 1
};

const initialStudentProgress: StudentProgress = {
  completedModules: [1, 2, 3],
  completedLabs: ['lab-1-1', 'lab-1-2', 'lab-2-1'],
  currentStreak: 12,
  totalHoursSpent: 23,
  averageScore: 91,
  achievements: ['first-alert', 'triage-master', 'week-streak'],
  lastActivity: new Date()
};

const createInitialState = (): SimulationState => ({
  authLogs: generateAuthLogs(),
  networkLogs: generateNetworkLogs(),
  dnsLogs: generateDNSLogs(),
  endpointEvents: generateEndpointEvents(),
  alerts: generateSIEMAlerts(),
  dataAccessLogs: generateDataAccessLogs(),
  identityEvents: generateIdentityEvents(),
  incidents: generateIncidents(),
  complianceRecords: generateComplianceRecords(),
  metrics: initialMetrics,
  currentTime: new Date(),
  simulationSpeed: 1,
  isRunning: true,
  activeLab: null,
  studentProgress: initialStudentProgress,
  managerMessages: [
    {
      id: 'MSG-001',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      from: 'SOC Manager - Rajesh Kumar',
      subject: 'URGENT: Critical Alert on WORKSTATION-015',
      message: 'We have a critical situation developing. I need you to prioritize the alerts coming from WORKSTATION-015. The CISO is asking for an update in 30 minutes. Please investigate and report back ASAP.',
      priority: 'critical',
      isRead: false,
      requiresResponse: true,
      responseDeadline: new Date(Date.now() + 25 * 60 * 1000)
    }
  ],
  legalNotices: [
    {
      id: 'LEGAL-001',
      timestamp: new Date(),
      type: 'cert_in',
      title: 'CERT-In Incident Reporting Required',
      description: 'A reportable cyber incident has been detected. As per CERT-In Directions 2022, this incident must be reported within 6 hours of detection.',
      deadline: new Date(Date.now() + 6 * 60 * 60 * 1000),
      status: 'pending',
      requiredDocuments: ['Incident Summary', 'Affected Systems', 'Timeline', 'Initial Findings'],
      submittedDocuments: []
    }
  ],
  slaTimers: []
});

// Reducer
const simulationReducer = (state: SimulationState, action: SimulationAction): SimulationState => {
  switch (action.type) {
    case 'TICK':
      return {
        ...state,
        currentTime: action.payload.currentTime
      };

    case 'ADD_ALERT':
      return {
        ...state,
        alerts: [action.payload, ...state.alerts],
        metrics: {
          ...state.metrics,
          activeAlerts: state.metrics.activeAlerts + 1,
          [action.payload.severity === 'critical' ? 'criticalAlerts' : 
           action.payload.severity === 'high' ? 'highAlerts' :
           action.payload.severity === 'medium' ? 'mediumAlerts' : 'lowAlerts']: 
           state.metrics[action.payload.severity === 'critical' ? 'criticalAlerts' : 
           action.payload.severity === 'high' ? 'highAlerts' :
           action.payload.severity === 'medium' ? 'mediumAlerts' : 'lowAlerts'] + 1
        }
      };

    case 'UPDATE_ALERT_STATUS': {
      const updatedAlerts = state.alerts.map(alert => 
        alert.id === action.payload.alertId 
          ? { 
              ...alert, 
              status: action.payload.status,
              triageNotes: action.payload.notes || alert.triageNotes
            }
          : alert
      );
      
      const resolvedCount = action.payload.status === 'resolved' || action.payload.status === 'false_positive' 
        ? 1 : 0;
      
      return {
        ...state,
        alerts: updatedAlerts,
        metrics: {
          ...state.metrics,
          activeAlerts: state.metrics.activeAlerts - resolvedCount,
          resolvedToday: state.metrics.resolvedToday + resolvedCount
        }
      };
    }

    case 'ESCALATE_ALERT': {
      const updatedAlerts = state.alerts.map(alert =>
        alert.id === action.payload.alertId
          ? { ...alert, status: 'escalated' as const, escalatedTo: action.payload.escalateTo }
          : alert
      );
      return {
        ...state,
        alerts: updatedAlerts
      };
    }

    case 'UPDATE_METRICS':
      return {
        ...state,
        metrics: {
          ...state.metrics,
          ...action.payload
        }
      };

    case 'START_LAB':
      return {
        ...state,
        activeLab: {
          labId: action.payload.labId,
          currentStep: 0,
          totalSteps: action.payload.totalSteps,
          completedSteps: new Set(),
          startTime: new Date(),
          decisions: [],
          score: 0,
          isComplete: false,
          timeSpent: 0
        }
      };

    case 'COMPLETE_LAB_STEP': {
      if (!state.activeLab) return state;
      
      const newCompletedSteps = new Set(state.activeLab.completedSteps);
      newCompletedSteps.add(action.payload.stepId);
      
      const decisions = action.payload.decision 
        ? [...state.activeLab.decisions, action.payload.decision]
        : state.activeLab.decisions;
      
      const correctDecisions = decisions.filter(d => d.isCorrect).length;
      const totalDecisions = decisions.length;
      const score = totalDecisions > 0 ? Math.round((correctDecisions / totalDecisions) * 100) : 0;
      
      return {
        ...state,
        activeLab: {
          ...state.activeLab,
          currentStep: action.payload.stepId + 1,
          completedSteps: newCompletedSteps,
          decisions,
          score,
          isComplete: newCompletedSteps.size === state.activeLab.totalSteps
        }
      };
    }

    case 'END_LAB': {
      if (!state.activeLab) return state;
      
      const timeSpent = Math.round((new Date().getTime() - state.activeLab.startTime.getTime()) / 1000);
      
      return {
        ...state,
        activeLab: {
          ...state.activeLab,
          score: action.payload.score,
          isComplete: true,
          timeSpent
        },
        studentProgress: {
          ...state.studentProgress,
          completedLabs: [...state.studentProgress.completedLabs, state.activeLab.labId],
          totalHoursSpent: state.studentProgress.totalHoursSpent + (timeSpent / 3600)
        }
      };
    }

    case 'ADD_MANAGER_MESSAGE':
      return {
        ...state,
        managerMessages: [action.payload, ...state.managerMessages]
      };

    case 'READ_MESSAGE':
      return {
        ...state,
        managerMessages: state.managerMessages.map(msg =>
          msg.id === action.payload ? { ...msg, isRead: true } : msg
        )
      };

    case 'ADD_LEGAL_NOTICE':
      return {
        ...state,
        legalNotices: [action.payload, ...state.legalNotices]
      };

    case 'UPDATE_LEGAL_NOTICE':
      return {
        ...state,
        legalNotices: state.legalNotices.map(notice =>
          notice.id === action.payload.id
            ? {
                ...notice,
                status: action.payload.status,
                submittedDocuments: action.payload.documents || notice.submittedDocuments
              }
            : notice
        )
      };

    case 'UPDATE_SLA_TIMERS': {
      const now = new Date();
      const slaTimers = state.alerts
        .filter(alert => alert.status === 'new' || alert.status === 'in_progress')
        .map(alert => ({
          alertId: alert.id,
          severity: alert.severity,
          deadline: alert.slaDeadline,
          remainingMinutes: Math.max(0, Math.round((alert.slaDeadline.getTime() - now.getTime()) / 60000)),
          isBreached: alert.slaDeadline.getTime() < now.getTime()
        }));
      
      const breachedCount = slaTimers.filter(t => t.isBreached).length;
      const totalTimers = slaTimers.length;
      const slaCompliance = totalTimers > 0 
        ? Math.round(((totalTimers - breachedCount) / totalTimers) * 100 * 10) / 10
        : 100;
      
      return {
        ...state,
        slaTimers,
        metrics: {
          ...state.metrics,
          slaCompliance
        }
      };
    }

    case 'TOGGLE_SIMULATION':
      return {
        ...state,
        isRunning: action.payload !== undefined ? action.payload : !state.isRunning
      };

    case 'SET_SIMULATION_SPEED':
      return {
        ...state,
        simulationSpeed: action.payload
      };

    case 'ADD_LOG_ENTRY': {
      const { type, log } = action.payload;
      switch (type) {
        case 'auth':
          return { ...state, authLogs: [log, ...state.authLogs].slice(0, 100) };
        case 'network':
          return { ...state, networkLogs: [log, ...state.networkLogs].slice(0, 100) };
        case 'dns':
          return { ...state, dnsLogs: [log, ...state.dnsLogs].slice(0, 100) };
        case 'endpoint':
          return { ...state, endpointEvents: [log, ...state.endpointEvents].slice(0, 100) };
        default:
          return state;
      }
    }

    case 'CREATE_INCIDENT':
      return {
        ...state,
        incidents: [action.payload, ...state.incidents],
        metrics: {
          ...state.metrics,
          openIncidents: state.metrics.openIncidents + 1
        }
      };

    case 'UPDATE_INCIDENT': {
      const updatedIncidents = state.incidents.map(incident =>
        incident.id === action.payload.id
          ? { ...incident, ...action.payload.updates }
          : incident
      );
      return {
        ...state,
        incidents: updatedIncidents
      };
    }

    case 'UPDATE_STUDENT_PROGRESS':
      return {
        ...state,
        studentProgress: {
          ...state.studentProgress,
          ...action.payload
        }
      };

    case 'REFRESH_DATA':
      return {
        ...state,
        authLogs: generateAuthLogs(),
        networkLogs: generateNetworkLogs(),
        dnsLogs: generateDNSLogs(),
        endpointEvents: generateEndpointEvents(),
        alerts: generateSIEMAlerts(),
        dataAccessLogs: generateDataAccessLogs(),
        identityEvents: generateIdentityEvents(),
        incidents: generateIncidents(),
        complianceRecords: generateComplianceRecords()
      };

    default:
      return state;
  }
};

// Context
interface SimulationContextValue {
  state: SimulationState;
  dispatch: React.Dispatch<SimulationAction>;
  // Helper actions
  triageAlert: (alertId: string, status: SIEMAlert['status'], notes?: string) => void;
  escalateAlert: (alertId: string, escalateTo: string) => void;
  startLab: (labId: string, totalSteps: number) => void;
  completeLabStep: (stepId: number, decision?: LabDecision) => void;
  endLab: (score: number) => void;
  acknowledgeMessage: (messageId: string) => void;
  submitComplianceDocument: (noticeId: string, document: string) => void;
}

const SimulationContext = createContext<SimulationContextValue | null>(null);

// Provider - Optimized for minimal compute usage
export const SimulationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(simulationReducer, null, createInitialState);

  // Optimized simulation tick - only runs when there's an active lab
  // This reduces CPU usage to near-zero when idle
  useEffect(() => {
    // Only tick when simulation is running AND there's an active lab
    // This prevents unnecessary compute when user is just browsing
    if (!state.isRunning || !state.activeLab) return;

    // Use a longer interval (5s instead of 1s) when no timed steps
    const hasTimedStep = state.activeLab && state.activeLab.currentStep >= 0;
    const tickInterval = hasTimedStep ? 1000 / state.simulationSpeed : 5000;

    const interval = setInterval(() => {
      dispatch({ type: 'TICK', payload: { currentTime: new Date() } });
      dispatch({ type: 'UPDATE_SLA_TIMERS' });
    }, tickInterval);

    return () => clearInterval(interval);
  }, [state.isRunning, state.simulationSpeed, state.activeLab]);

  // Helper functions
  const triageAlert = useCallback((alertId: string, status: SIEMAlert['status'], notes?: string) => {
    dispatch({ type: 'UPDATE_ALERT_STATUS', payload: { alertId, status, notes } });
  }, []);

  const escalateAlert = useCallback((alertId: string, escalateTo: string) => {
    dispatch({ type: 'ESCALATE_ALERT', payload: { alertId, escalateTo } });
  }, []);

  const startLab = useCallback((labId: string, totalSteps: number) => {
    dispatch({ type: 'START_LAB', payload: { labId, totalSteps } });
  }, []);

  const completeLabStep = useCallback((stepId: number, decision?: LabDecision) => {
    dispatch({ type: 'COMPLETE_LAB_STEP', payload: { stepId, decision } });
  }, []);

  const endLab = useCallback((score: number) => {
    dispatch({ type: 'END_LAB', payload: { score } });
  }, []);

  const acknowledgeMessage = useCallback((messageId: string) => {
    dispatch({ type: 'READ_MESSAGE', payload: messageId });
  }, []);

  const submitComplianceDocument = useCallback((noticeId: string, document: string) => {
    const notice = state.legalNotices.find(n => n.id === noticeId);
    if (notice) {
      const newDocs = [...notice.submittedDocuments, document];
      const allSubmitted = notice.requiredDocuments.every(req => newDocs.includes(req));
      dispatch({
        type: 'UPDATE_LEGAL_NOTICE',
        payload: {
          id: noticeId,
          status: allSubmitted ? 'submitted' : 'in_progress',
          documents: newDocs
        }
      });
    }
  }, [state.legalNotices]);

  const value: SimulationContextValue = {
    state,
    dispatch,
    triageAlert,
    escalateAlert,
    startLab,
    completeLabStep,
    endLab,
    acknowledgeMessage,
    submitComplianceDocument
  };

  return (
    <SimulationContext.Provider value={value}>
      {children}
    </SimulationContext.Provider>
  );
};

// Hook
export const useSimulation = () => {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
};

// Selector hooks for performance
export const useAlerts = () => {
  const { state } = useSimulation();
  return state.alerts;
};

export const useMetrics = () => {
  const { state } = useSimulation();
  return state.metrics;
};

export const useActiveLab = () => {
  const { state } = useSimulation();
  return state.activeLab;
};

export const useSLATimers = () => {
  const { state } = useSimulation();
  return state.slaTimers;
};

export const useComplianceStatus = () => {
  const { state } = useSimulation();
  return {
    records: state.complianceRecords,
    legalNotices: state.legalNotices,
    score: state.metrics.complianceScore
  };
};
