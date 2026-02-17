// CyberOPS Unified State Engine
// Central state management for cross-tool alert lifecycle, SOC team, and live event injection

import React, { createContext, useContext, useReducer, useEffect, useCallback, useRef } from 'react';

// --- Alert Lifecycle ---
export type AlertStage = 'detected' | 'triaged' | 'investigating' | 'containing' | 'resolved' | 'closed';
export type AnalystTier = 'L1' | 'L2' | 'L3';

export interface LiveAlert {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  stage: AlertStage;
  source: string; // which tool detected it
  involvedTools: string[]; // cross-tool correlation
  assignedTo: string | null; // analyst name
  analystTier: AnalystTier | null;
  mitreTactic?: string;
  mitreId?: string;
  affectedAssets: string[];
  sourceIP?: string;
  destIP?: string;
  createdAt: number; // timestamp ms
  triagedAt?: number;
  investigatedAt?: number;
  containedAt?: number;
  resolvedAt?: number;
  slaDeadline: number; // timestamp ms
  slaBreach: boolean;
  actions: AlertAction[];
}

export interface AlertAction {
  id: string;
  timestamp: number;
  analyst: string;
  action: string;
  tool: string;
  result: string;
  impactDelta: { stability?: number; risk?: number; compliance?: number };
}

// --- SOC Team ---
export interface SOCAnalyst {
  id: string;
  name: string;
  tier: AnalystTier;
  status: 'active' | 'break' | 'escalating' | 'documenting';
  currentAlertId: string | null;
  workload: number; // 0-100
  shiftsCompleted: number;
  alertsHandled: number;
  avgResponseTime: number; // minutes
  specialization: string;
}

// --- Tool Status ---
export interface ToolStatus {
  id: string;
  name: string;
  category: string;
  activeAlerts: number;
  processingRate: number; // events/sec
  health: 'healthy' | 'degraded' | 'critical';
  lastEvent: string;
  lastEventTime: number;
}

// --- Global State ---
export interface CyberOPSState {
  alerts: LiveAlert[];
  analysts: SOCAnalyst[];
  tools: ToolStatus[];
  metrics: {
    stabilityScore: number;
    mttd: number; // minutes
    mttr: number; // minutes
    slaCompliance: number; // percentage
    alertsPerHour: number;
    falsePositiveRate: number;
    activeIncidents: number;
    resolvedToday: number;
  };
  eventLog: EventLogEntry[];
  tick: number;
  isPaused: boolean;
}

export interface EventLogEntry {
  id: string;
  timestamp: number;
  source: string;
  text: string;
  severity: 'info' | 'warning' | 'critical';
  tools: string[];
}

// --- Actions ---
type CyberOPSAction =
  | { type: 'TICK' }
  | { type: 'INJECT_ALERT'; payload: LiveAlert }
  | { type: 'ADVANCE_ALERT'; alertId: string; newStage: AlertStage; analyst: string; tool: string }
  | { type: 'ASSIGN_ALERT'; alertId: string; analystId: string }
  | { type: 'LOG_ACTION'; alertId: string; action: AlertAction }
  | { type: 'LOG_EVENT'; event: EventLogEntry }
  | { type: 'UPDATE_TOOL'; toolId: string; update: Partial<ToolStatus> }
  | { type: 'UPDATE_METRICS'; payload: Partial<CyberOPSState['metrics']> }
  | { type: 'TOGGLE_PAUSE' };

// --- Initial Data ---
const initialAnalysts: SOCAnalyst[] = [
  { id: 'a0', name: 'Naveen Yadav (CISO)', tier: 'L3', status: 'active', currentAlertId: null, workload: 20, shiftsCompleted: 480, alertsHandled: 8200, avgResponseTime: 8.5, specialization: 'Strategic Oversight & Incident Command' },
  { id: 'a1', name: 'Priya Sharma', tier: 'L1', status: 'active', currentAlertId: null, workload: 35, shiftsCompleted: 142, alertsHandled: 1847, avgResponseTime: 4.2, specialization: 'Triage & Log Analysis' },
  { id: 'a2', name: 'Ravi Patel', tier: 'L1', status: 'active', currentAlertId: null, workload: 52, shiftsCompleted: 98, alertsHandled: 1203, avgResponseTime: 5.8, specialization: 'Phishing & Email Security' },
  { id: 'a3', name: 'Ananya Reddy', tier: 'L2', status: 'active', currentAlertId: null, workload: 68, shiftsCompleted: 210, alertsHandled: 3421, avgResponseTime: 12.5, specialization: 'Incident Response & Forensics' },
  { id: 'a4', name: 'Vikram Singh', tier: 'L2', status: 'active', currentAlertId: null, workload: 45, shiftsCompleted: 176, alertsHandled: 2890, avgResponseTime: 15.3, specialization: 'Malware Analysis & EDR' },
  { id: 'a5', name: 'Deepak Kumar', tier: 'L3', status: 'active', currentAlertId: null, workload: 30, shiftsCompleted: 312, alertsHandled: 5102, avgResponseTime: 28.7, specialization: 'Threat Hunting & APT' },
  { id: 'a6', name: 'Meera Joshi', tier: 'L3', status: 'documenting', currentAlertId: null, workload: 55, shiftsCompleted: 287, alertsHandled: 4780, avgResponseTime: 22.1, specialization: 'GRC & Compliance' },
];

const initialTools: ToolStatus[] = [
  { id: 'siem', name: 'AGH-SIEM', category: 'security_ops', activeAlerts: 12, processingRate: 847, health: 'healthy', lastEvent: 'Correlation rule triggered: Tor brute force', lastEventTime: Date.now() - 120000 },
  { id: 'edr', name: 'AGH-EDR', category: 'security_ops', activeAlerts: 7, processingRate: 234, health: 'healthy', lastEvent: 'Ransomware signature detected on WKS-HR-07', lastEventTime: Date.now() - 45000 },
  { id: 'soar', name: 'AGH-SOAR', category: 'security_ops', activeAlerts: 3, processingRate: 12, health: 'healthy', lastEvent: 'Playbook: Isolate Endpoint — completed', lastEventTime: Date.now() - 180000 },
  { id: 'firewall', name: 'Perimeter Gateway', category: 'network_infra', activeAlerts: 5, processingRate: 15420, health: 'healthy', lastEvent: 'Blocked Tor exit node 203.0.113.45', lastEventTime: Date.now() - 60000 },
  { id: 'ids-ips', name: 'Intrusion Prevention', category: 'network_infra', activeAlerts: 4, processingRate: 3200, health: 'healthy', lastEvent: 'SQL injection attempt blocked', lastEventTime: Date.now() - 90000 },
  { id: 'network-analyzer', name: 'Network Forensics', category: 'network_infra', activeAlerts: 1, processingRate: 1800, health: 'healthy', lastEvent: 'Anomalous DNS tunneling pattern', lastEventTime: Date.now() - 240000 },
  { id: 'identity-cloud', name: 'Identity & Cloud', category: 'identity_access', activeAlerts: 6, processingRate: 89, health: 'degraded', lastEvent: 'Dormant admin account login detected', lastEventTime: Date.now() - 30000 },
  { id: 'vm-manager', name: 'Infra Manager', category: 'devops_cloud', activeAlerts: 2, processingRate: 45, health: 'healthy', lastEvent: 'VM snapshot completed: DC-PRIMARY', lastEventTime: Date.now() - 300000 },
  { id: 'governance-resilience', name: 'GRC Console', category: 'governance_resilience', activeAlerts: 3, processingRate: 5, health: 'healthy', lastEvent: 'SLA breach countdown: INC-2024-089', lastEventTime: Date.now() - 150000 },
];

// --- Alert Templates for injection ---
const alertTemplates: Omit<LiveAlert, 'id' | 'createdAt' | 'slaDeadline' | 'slaBreach' | 'actions' | 'stage' | 'assignedTo' | 'analystTier'>[] = [
  { title: 'Brute Force on Domain Controller', description: '500+ failed logon events from 10.0.3.78 targeting DC-PRIMARY', severity: 'critical', source: 'siem', involvedTools: ['siem', 'identity-cloud', 'edr'], mitreTactic: 'Credential Access', mitreId: 'T1110', affectedAssets: ['DC-PRIMARY'], sourceIP: '10.0.3.78', destIP: '10.0.1.5' },
  { title: 'Suspicious PowerShell Execution', description: 'Encoded PowerShell command with network callback on FIN-WS-07', severity: 'high', source: 'edr', involvedTools: ['edr', 'siem', 'soar'], mitreTactic: 'Execution', mitreId: 'T1059.001', affectedAssets: ['FIN-WS-07'], sourceIP: '10.0.5.107' },
  { title: 'Data Exfiltration Attempt', description: '2.4MB POST to external C2 domain update-service-cdn.xyz', severity: 'critical', source: 'firewall', involvedTools: ['firewall', 'siem', 'edr', 'soar'], mitreTactic: 'Exfiltration', mitreId: 'T1041', affectedAssets: ['MKT-WS-03'], sourceIP: '10.0.4.33', destIP: '198.51.100.200' },
  { title: 'Lateral Movement via SMB', description: 'Unusual SMB session from compromised endpoint to file server', severity: 'high', source: 'ids-ips', involvedTools: ['ids-ips', 'siem', 'edr', 'firewall'], mitreTactic: 'Lateral Movement', mitreId: 'T1021.002', affectedAssets: ['FS-SHARE-01', 'HR-WS-12'], sourceIP: '10.0.6.12', destIP: '10.0.1.20' },
  { title: 'Phishing Email Delivered', description: 'Malicious attachment bypassed email gateway — opened by 3 users', severity: 'medium', source: 'siem', involvedTools: ['siem', 'edr', 'soar'], mitreTactic: 'Initial Access', mitreId: 'T1566.001', affectedAssets: ['MAIL-GW-01'] },
  { title: 'Cloud IAM Policy Change', description: 'Production S3 bucket ACL changed to public-read by intern account', severity: 'critical', source: 'identity-cloud', involvedTools: ['identity-cloud', 'governance-resilience', 'siem'], mitreTactic: 'Defense Evasion', mitreId: 'T1562', affectedAssets: ['prod-customer-data'] },
  { title: 'Tor Exit Node Connection', description: 'Inbound connection from known Tor exit node to web server', severity: 'medium', source: 'firewall', involvedTools: ['firewall', 'siem', 'ids-ips'], mitreTactic: 'Initial Access', affectedAssets: ['SRV-WEB-01'], sourceIP: '203.0.113.45', destIP: '10.0.2.10' },
  { title: 'Dormant Admin Account Activated', description: 'Service account svc_legacy inactive 180+ days — logged in from unknown IP', severity: 'high', source: 'identity-cloud', involvedTools: ['identity-cloud', 'siem', 'edr'], mitreTactic: 'Persistence', mitreId: 'T1078', affectedAssets: ['AD-PRIMARY'], sourceIP: '172.16.99.5' },
  { title: 'Ransomware Signature Detected', description: 'File encryption behavior on WKS-HR-07 — 847 files modified in 90 seconds', severity: 'critical', source: 'edr', involvedTools: ['edr', 'soar', 'siem', 'firewall'], mitreTactic: 'Impact', mitreId: 'T1486', affectedAssets: ['WKS-HR-07'] },
  { title: 'SQL Injection Campaign', description: 'Repeated SQLi payloads targeting web application from single source', severity: 'medium', source: 'ids-ips', involvedTools: ['ids-ips', 'firewall', 'siem'], mitreTactic: 'Initial Access', mitreId: 'T1190', affectedAssets: ['SRV-WEB-01'], sourceIP: '198.51.100.78' },
  { title: 'Compliance Deadline Approaching', description: 'CERT-In 6-hour reporting deadline for confirmed breach — 2h remaining', severity: 'high', source: 'governance-resilience', involvedTools: ['governance-resilience', 'siem'], mitreTactic: 'Impact', affectedAssets: ['GRC-SYSTEM'] },
  { title: 'DNS Tunneling Detected', description: 'High-entropy DNS queries to suspicious domain from internal host', severity: 'high', source: 'network-analyzer', involvedTools: ['network-analyzer', 'siem', 'firewall'], mitreTactic: 'Command and Control', mitreId: 'T1071.004', affectedAssets: ['DEV-WS-15'], sourceIP: '10.0.7.15' },
];

let alertCounter = 0;
const generateAlertId = () => `ALR-${String(++alertCounter).padStart(5, '0')}`;
const generateEventId = () => `EVT-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

function createAlert(template: typeof alertTemplates[0]): LiveAlert {
  const now = Date.now();
  const slaMinutes = template.severity === 'critical' ? 15 : template.severity === 'high' ? 30 : 120;
  return {
    ...template,
    id: generateAlertId(),
    stage: 'detected',
    assignedTo: null,
    analystTier: null,
    createdAt: now,
    slaDeadline: now + slaMinutes * 60 * 1000,
    slaBreach: false,
    actions: [],
  };
}

// --- Reducer ---
function reducer(state: CyberOPSState, action: CyberOPSAction): CyberOPSState {
  switch (action.type) {
    case 'TICK': {
      const now = Date.now();
      // Check SLA breaches
      const alerts = state.alerts.map(a => ({
        ...a,
        slaBreach: a.stage !== 'resolved' && a.stage !== 'closed' && now > a.slaDeadline,
      }));
      // Auto-progress analyst work (simulate live activity)
      const analysts = state.analysts.map(a => ({
        ...a,
        workload: Math.min(100, Math.max(0, a.workload + (Math.random() > 0.7 ? (Math.random() > 0.5 ? 3 : -5) : 0))),
      }));
      // Update tool processing rates with jitter
      const tools = state.tools.map(t => ({
        ...t,
        processingRate: Math.max(1, t.processingRate + Math.round((Math.random() - 0.5) * t.processingRate * 0.1)),
      }));
      return { ...state, alerts, analysts, tools, tick: state.tick + 1 };
    }

    case 'INJECT_ALERT': {
      const alert = action.payload;
      // Auto-assign to least-loaded analyst of appropriate tier
      const tier: AnalystTier = alert.severity === 'critical' ? 'L2' : alert.severity === 'high' ? 'L2' : 'L1';
      const candidates = state.analysts.filter(a => a.tier === tier && a.status === 'active');
      const leastLoaded = candidates.sort((a, b) => a.workload - b.workload)[0];
      
      const assignedAlert: LiveAlert = leastLoaded ? {
        ...alert,
        stage: 'triaged',
        assignedTo: leastLoaded.name,
        analystTier: leastLoaded.tier,
        triagedAt: Date.now(),
      } : alert;

      const analysts = leastLoaded ? state.analysts.map(a =>
        a.id === leastLoaded.id ? { ...a, currentAlertId: alert.id, workload: Math.min(100, a.workload + 15), status: 'active' as const } : a
      ) : state.analysts;

      // Update tool active alerts
      const tools = state.tools.map(t =>
        alert.involvedTools.includes(t.id) ? { ...t, activeAlerts: t.activeAlerts + 1, lastEvent: alert.title, lastEventTime: Date.now() } : t
      );

      const event: EventLogEntry = {
        id: generateEventId(),
        timestamp: Date.now(),
        source: alert.source,
        text: `${alert.title} — ${alert.description}`,
        severity: alert.severity === 'critical' ? 'critical' : alert.severity === 'high' ? 'warning' : 'info',
        tools: alert.involvedTools,
      };

      return {
        ...state,
        alerts: [assignedAlert, ...state.alerts].slice(0, 50),
        analysts,
        tools,
        eventLog: [event, ...state.eventLog].slice(0, 100),
        metrics: {
          ...state.metrics,
          activeIncidents: state.metrics.activeIncidents + 1,
          alertsPerHour: state.metrics.alertsPerHour + 1,
        }
      };
    }

    case 'ADVANCE_ALERT': {
      const { alertId, newStage, analyst, tool } = action;
      const now = Date.now();
      const alerts = state.alerts.map(a => {
        if (a.id !== alertId) return a;
        const updates: Partial<LiveAlert> = { stage: newStage };
        if (newStage === 'investigating') updates.investigatedAt = now;
        if (newStage === 'containing') updates.containedAt = now;
        if (newStage === 'resolved') updates.resolvedAt = now;
        return { ...a, ...updates };
      });

      const tools = state.tools.map(t =>
        t.id === tool ? { ...t, lastEvent: `Alert ${alertId} → ${newStage}`, lastEventTime: now } : t
      );

      const event: EventLogEntry = {
        id: generateEventId(), timestamp: now, source: tool,
        text: `${analyst} advanced ${alertId} to ${newStage}`,
        severity: 'info', tools: [tool],
      };

      const resolvedDelta = newStage === 'resolved' ? 1 : 0;
      const activeDelta = newStage === 'resolved' || newStage === 'closed' ? -1 : 0;

      return {
        ...state, alerts, tools,
        eventLog: [event, ...state.eventLog].slice(0, 100),
        metrics: {
          ...state.metrics,
          resolvedToday: state.metrics.resolvedToday + resolvedDelta,
          activeIncidents: Math.max(0, state.metrics.activeIncidents + activeDelta),
        }
      };
    }

    case 'ASSIGN_ALERT': {
      const analyst = state.analysts.find(a => a.id === action.analystId);
      if (!analyst) return state;
      return {
        ...state,
        alerts: state.alerts.map(a => a.id === action.alertId ? { ...a, assignedTo: analyst.name, analystTier: analyst.tier, stage: a.stage === 'detected' ? 'triaged' : a.stage, triagedAt: a.triagedAt || Date.now() } : a),
        analysts: state.analysts.map(a => a.id === action.analystId ? { ...a, currentAlertId: action.alertId, workload: Math.min(100, a.workload + 10) } : a),
      };
    }

    case 'LOG_ACTION': {
      return {
        ...state,
        alerts: state.alerts.map(a => a.id === action.alertId ? { ...a, actions: [...a.actions, action.action] } : a),
      };
    }

    case 'LOG_EVENT':
      return { ...state, eventLog: [action.event, ...state.eventLog].slice(0, 100) };

    case 'UPDATE_TOOL':
      return { ...state, tools: state.tools.map(t => t.id === action.toolId ? { ...t, ...action.update } : t) };

    case 'UPDATE_METRICS':
      return { ...state, metrics: { ...state.metrics, ...action.payload } };

    case 'TOGGLE_PAUSE':
      return { ...state, isPaused: !state.isPaused };

    default:
      return state;
  }
}

const initialState: CyberOPSState = {
  alerts: [],
  analysts: initialAnalysts,
  tools: initialTools,
  metrics: {
    stabilityScore: 76,
    mttd: 14,
    mttr: 47,
    slaCompliance: 93,
    alertsPerHour: 8,
    falsePositiveRate: 18,
    activeIncidents: 5,
    resolvedToday: 12,
  },
  eventLog: [],
  tick: 0,
  isPaused: false,
};

// --- Context ---
const CyberOPSContext = createContext<{
  state: CyberOPSState;
  dispatch: React.Dispatch<CyberOPSAction>;
  advanceAlert: (alertId: string, newStage: AlertStage, analyst: string, tool: string) => void;
  assignAlert: (alertId: string, analystId: string) => void;
} | null>(null);

export const useCyberOPSState = () => {
  const ctx = useContext(CyberOPSContext);
  if (!ctx) throw new Error('useCyberOPSState must be used within CyberOPSStateProvider');
  return ctx;
};

export const CyberOPSStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const injectionRef = useRef<NodeJS.Timeout | null>(null);
  const tickRef = useRef<NodeJS.Timeout | null>(null);

  // Tick every 10s for SLA checks and jitter
  useEffect(() => {
    tickRef.current = setInterval(() => {
      if (!state.isPaused) dispatch({ type: 'TICK' });
    }, 10000);
    return () => { if (tickRef.current) clearInterval(tickRef.current); };
  }, [state.isPaused]);

  // Auto-inject alerts every 30-60 seconds
  useEffect(() => {
    const scheduleNext = () => {
      const delay = 30000 + Math.random() * 30000; // 30-60s
      injectionRef.current = setTimeout(() => {
        if (!state.isPaused) {
          const template = alertTemplates[Math.floor(Math.random() * alertTemplates.length)];
          dispatch({ type: 'INJECT_ALERT', payload: createAlert(template) });
        }
        scheduleNext();
      }, delay);
    };
    scheduleNext();
    // Seed initial alerts
    if (state.alerts.length === 0) {
      const seedCount = 5;
      for (let i = 0; i < seedCount; i++) {
        const template = alertTemplates[i % alertTemplates.length];
        setTimeout(() => dispatch({ type: 'INJECT_ALERT', payload: createAlert(template) }), i * 200);
      }
    }
    return () => { if (injectionRef.current) clearTimeout(injectionRef.current); };
  }, [state.isPaused]);

  // Auto-progress some alerts (simulate live analyst work)
  useEffect(() => {
    const interval = setInterval(() => {
      if (state.isPaused) return;
      const progCandidates = state.alerts.filter(a => a.stage !== 'resolved' && a.stage !== 'closed' && a.assignedTo);
      if (progCandidates.length > 0 && Math.random() > 0.6) {
        const alert = progCandidates[Math.floor(Math.random() * progCandidates.length)];
        const nextStage: Record<AlertStage, AlertStage> = {
          detected: 'triaged', triaged: 'investigating', investigating: 'containing', containing: 'resolved', resolved: 'closed', closed: 'closed'
        };
        const ns = nextStage[alert.stage];
        if (ns !== alert.stage) {
          dispatch({
            type: 'ADVANCE_ALERT',
            alertId: alert.id,
            newStage: ns,
            analyst: alert.assignedTo!,
            tool: alert.involvedTools[0],
          });
        }
      }
    }, 15000);
    return () => clearInterval(interval);
  }, [state.alerts, state.isPaused]);

  const advanceAlert = useCallback((alertId: string, newStage: AlertStage, analyst: string, tool: string) => {
    dispatch({ type: 'ADVANCE_ALERT', alertId, newStage, analyst, tool });
  }, []);

  const assignAlert = useCallback((alertId: string, analystId: string) => {
    dispatch({ type: 'ASSIGN_ALERT', alertId, analystId });
  }, []);

  return (
    <CyberOPSContext.Provider value={{ state, dispatch, advanceAlert, assignAlert }}>
      {children}
    </CyberOPSContext.Provider>
  );
};
