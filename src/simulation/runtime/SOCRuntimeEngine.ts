// SHADOWXLAB - SOC Runtime Engine
// Single source of truth for all simulation state

import { SIEMAlert, AuthLog, NetworkLog, Incident } from '../data/logs';

// Asset definitions for the simulated company
export interface Asset {
  id: string;
  hostname: string;
  type: 'workstation' | 'server' | 'network_device' | 'cloud_resource';
  department: string;
  owner: string;
  criticality: 'low' | 'medium' | 'high' | 'critical';
  ipAddress: string;
  lastSeen: Date;
  status: 'online' | 'offline' | 'compromised' | 'isolated';
  installedSoftware: string[];
  vulnerabilities: number;
}

// User identity for IAM simulation
export interface UserIdentity {
  id: string;
  username: string;
  displayName: string;
  department: string;
  role: string;
  privilegeLevel: 'standard' | 'elevated' | 'admin' | 'service_account';
  lastLogin: Date;
  failedLogins: number;
  riskScore: number;
  mfaEnabled: boolean;
  groups: string[];
  activeSession: boolean;
}

// Business pressure simulation
export interface BusinessPressure {
  type: 'manager_message' | 'ciso_request' | 'legal_deadline' | 'user_complaint' | 'audit_notice';
  from: string;
  subject: string;
  message: string;
  urgency: 'normal' | 'urgent' | 'critical';
  deadline?: Date;
  requiresResponse: boolean;
  isRead: boolean;
}

// Time engine for simulation
export interface TimeEngine {
  currentTime: Date;
  shiftStart: Date;
  shiftEnd: Date;
  simulationSpeed: number; // 1 = realtime, 2 = 2x, etc.
  isPaused: boolean;
  elapsedShiftMinutes: number;
}

// Complete SOC Runtime State
export interface SOCRuntimeState {
  // Company context
  companyName: string;
  companySector: string;
  
  // Time
  time: TimeEngine;
  
  // Assets
  assets: Asset[];
  
  // Identities
  identities: UserIdentity[];
  
  // Security events
  alerts: SIEMAlert[];
  incidents: Incident[];
  
  // Logs (live feeds)
  authLogs: AuthLog[];
  networkLogs: NetworkLog[];
  
  // Metrics
  activeAlertCount: number;
  openIncidentCount: number;
  slaCompliancePercent: number;
  identityRiskScore: number;
  dataExposureScore: number;
  complianceScore: number;
  
  // Pressure
  pressureMessages: BusinessPressure[];
  
  // Compliance deadlines
  complianceDeadlines: {
    certIn6Hour?: Date;
    dpdp72Hour?: Date;
    auditDue?: Date;
  };
  
  // Student progress
  decisionsLog: {
    timestamp: Date;
    action: string;
    alertId?: string;
    outcome: 'correct' | 'incorrect' | 'partial';
    impact: string;
  }[];
}

// Initialize runtime state for SHADOWXLAB virtual company
export const initializeSOCRuntime = (): SOCRuntimeState => {
  const now = new Date();
  const shiftStart = new Date(now);
  shiftStart.setHours(8, 0, 0, 0);
  const shiftEnd = new Date(now);
  shiftEnd.setHours(16, 0, 0, 0);

  return {
    companyName: 'TechSecure Solutions Pvt Ltd',
    companySector: 'Financial Technology',
    
    time: {
      currentTime: now,
      shiftStart,
      shiftEnd,
      simulationSpeed: 1,
      isPaused: false,
      elapsedShiftMinutes: Math.floor((now.getTime() - shiftStart.getTime()) / 60000)
    },
    
    assets: [
      { id: 'AST-001', hostname: 'WORKSTATION-015', type: 'workstation', department: 'Finance', owner: 'john.doe', criticality: 'medium', ipAddress: '10.0.1.22', lastSeen: now, status: 'compromised', installedSoftware: ['Windows 11', 'Office 365', 'Chrome'], vulnerabilities: 2 },
      { id: 'AST-002', hostname: 'SERVER-DC01', type: 'server', department: 'IT', owner: 'admin.kumar', criticality: 'critical', ipAddress: '10.0.2.10', lastSeen: now, status: 'online', installedSoftware: ['Windows Server 2022', 'AD DS', 'DNS'], vulnerabilities: 0 },
      { id: 'AST-003', hostname: 'SERVER-FILE01', type: 'server', department: 'IT', owner: 'admin.kumar', criticality: 'high', ipAddress: '10.0.2.50', lastSeen: now, status: 'online', installedSoftware: ['Windows Server 2022', 'File Services'], vulnerabilities: 1 },
      { id: 'AST-004', hostname: 'SERVER-WEB01', type: 'server', department: 'Engineering', owner: 'devops.team', criticality: 'high', ipAddress: '10.0.3.10', lastSeen: now, status: 'online', installedSoftware: ['Ubuntu 22.04', 'nginx', 'Docker'], vulnerabilities: 0 },
      { id: 'AST-005', hostname: 'LAPTOP-EXEC01', type: 'workstation', department: 'Executive', owner: 'priya.sharma', criticality: 'critical', ipAddress: '10.0.1.45', lastSeen: now, status: 'online', installedSoftware: ['Windows 11', 'Office 365'], vulnerabilities: 0 }
    ],
    
    identities: [
      { id: 'USR-001', username: 'john.doe', displayName: 'John Doe', department: 'Finance', role: 'Financial Analyst', privilegeLevel: 'standard', lastLogin: now, failedLogins: 3, riskScore: 75, mfaEnabled: true, groups: ['Finance Users', 'VPN Users'], activeSession: true },
      { id: 'USR-002', username: 'admin.kumar', displayName: 'Rajesh Kumar', department: 'IT', role: 'System Administrator', privilegeLevel: 'admin', lastLogin: now, failedLogins: 0, riskScore: 20, mfaEnabled: true, groups: ['Domain Admins', 'IT Staff'], activeSession: true },
      { id: 'USR-003', username: 'priya.sharma', displayName: 'Priya Sharma', department: 'Executive', role: 'CFO', privilegeLevel: 'elevated', lastLogin: now, failedLogins: 0, riskScore: 15, mfaEnabled: true, groups: ['Executives', 'Finance Approvers'], activeSession: false },
      { id: 'USR-004', username: 'svc_backup', displayName: 'Backup Service', department: 'IT', role: 'Service Account', privilegeLevel: 'service_account', lastLogin: now, failedLogins: 0, riskScore: 85, mfaEnabled: false, groups: ['Backup Operators', 'Domain Admins'], activeSession: true },
      { id: 'USR-005', username: 'guest_contractor', displayName: 'External Contractor', department: 'External', role: 'Contractor', privilegeLevel: 'standard', lastLogin: now, failedLogins: 10, riskScore: 90, mfaEnabled: false, groups: ['Contractors'], activeSession: false }
    ],
    
    alerts: [],
    incidents: [],
    authLogs: [],
    networkLogs: [],
    
    activeAlertCount: 7,
    openIncidentCount: 1,
    slaCompliancePercent: 98.2,
    identityRiskScore: 65,
    dataExposureScore: 45,
    complianceScore: 87,
    
    pressureMessages: [
      {
        type: 'manager_message',
        from: 'SOC Manager - Rajesh Kumar',
        subject: 'URGENT: Critical Alert on WORKSTATION-015',
        message: 'The CISO needs an update in 20 minutes. Please prioritize the PowerShell alert.',
        urgency: 'critical',
        deadline: new Date(now.getTime() + 20 * 60 * 1000),
        requiresResponse: true,
        isRead: false
      },
      {
        type: 'legal_deadline',
        from: 'Legal & Compliance',
        subject: 'CERT-In Reporting Deadline',
        message: 'Incident INC-2024-001 may be reportable. 6-hour clock has started.',
        urgency: 'urgent',
        deadline: new Date(now.getTime() + 6 * 60 * 60 * 1000),
        requiresResponse: true,
        isRead: false
      }
    ],
    
    complianceDeadlines: {
      certIn6Hour: new Date(now.getTime() + 6 * 60 * 60 * 1000)
    },
    
    decisionsLog: []
  };
};

// Event types that can mutate runtime state
export type RuntimeEvent = 
  | { type: 'TICK'; payload: { currentTime: Date } }
  | { type: 'NEW_ALERT'; payload: SIEMAlert }
  | { type: 'TRIAGE_ALERT'; payload: { alertId: string; decision: string; notes: string } }
  | { type: 'ESCALATE_ALERT'; payload: { alertId: string; escalateTo: string } }
  | { type: 'NEW_INCIDENT'; payload: Incident }
  | { type: 'UPDATE_INCIDENT'; payload: { incidentId: string; status: Incident['status'] } }
  | { type: 'IDENTITY_EVENT'; payload: { userId: string; event: string } }
  | { type: 'PRESSURE_MESSAGE'; payload: BusinessPressure }
  | { type: 'READ_MESSAGE'; payload: string }
  | { type: 'ASSET_STATUS_CHANGE'; payload: { assetId: string; status: Asset['status'] } }
  | { type: 'LOG_DECISION'; payload: { action: string; alertId?: string; outcome: 'correct' | 'incorrect' | 'partial'; impact: string } };

// Reducer for runtime state
export const runtimeReducer = (state: SOCRuntimeState, event: RuntimeEvent): SOCRuntimeState => {
  switch (event.type) {
    case 'TICK':
      return {
        ...state,
        time: {
          ...state.time,
          currentTime: event.payload.currentTime,
          elapsedShiftMinutes: Math.floor((event.payload.currentTime.getTime() - state.time.shiftStart.getTime()) / 60000)
        }
      };
      
    case 'NEW_ALERT':
      return {
        ...state,
        alerts: [event.payload, ...state.alerts],
        activeAlertCount: state.activeAlertCount + 1
      };
      
    case 'TRIAGE_ALERT':
      return {
        ...state,
        alerts: state.alerts.map(a => 
          a.id === event.payload.alertId 
            ? { ...a, status: 'resolved' as const, triageNotes: event.payload.notes }
            : a
        ),
        activeAlertCount: state.activeAlertCount - 1
      };
      
    case 'PRESSURE_MESSAGE':
      return {
        ...state,
        pressureMessages: [event.payload, ...state.pressureMessages]
      };
      
    case 'READ_MESSAGE':
      return {
        ...state,
        pressureMessages: state.pressureMessages.map(m =>
          m.subject === event.payload ? { ...m, isRead: true } : m
        )
      };
      
    case 'ASSET_STATUS_CHANGE':
      return {
        ...state,
        assets: state.assets.map(a =>
          a.id === event.payload.assetId ? { ...a, status: event.payload.status } : a
        )
      };
      
    case 'LOG_DECISION':
      return {
        ...state,
        decisionsLog: [
          ...state.decisionsLog,
          {
            timestamp: new Date(),
            action: event.payload.action,
            alertId: event.payload.alertId,
            outcome: event.payload.outcome,
            impact: event.payload.impact
          }
        ]
      };
      
    default:
      return state;
  }
};

// Generate new events over time (for simulation progression)
export const generateRuntimeEvents = (state: SOCRuntimeState): RuntimeEvent[] => {
  const events: RuntimeEvent[] = [];
  const now = new Date();
  
  // Random chance of new alert
  if (Math.random() < 0.1) { // 10% chance per tick
    const alertTypes = [
      { name: 'Unusual DNS Query Pattern', severity: 'low' as const },
      { name: 'Multiple Failed Login Attempts', severity: 'medium' as const },
      { name: 'Large Data Transfer Detected', severity: 'high' as const },
      { name: 'Suspicious PowerShell Activity', severity: 'critical' as const }
    ];
    const alertType = alertTypes[Math.floor(Math.random() * alertTypes.length)];
    
    events.push({
      type: 'NEW_ALERT',
      payload: {
        id: `ALERT-${Date.now()}`,
        timestamp: now,
        name: alertType.name,
        description: `Automated detection: ${alertType.name}`,
        severity: alertType.severity,
        source: 'SIEM',
        status: 'new',
        category: 'Detection',
        subcategory: 'Automated',
        mitreAttackIds: [],
        relatedAlerts: [],
        rawLogs: [],
        iocIndicators: [],
        slaDeadline: new Date(now.getTime() + (alertType.severity === 'critical' ? 15 : alertType.severity === 'high' ? 30 : 60) * 60 * 1000),
        timeToRespond: alertType.severity === 'critical' ? 15 : alertType.severity === 'high' ? 30 : 60
      }
    });
  }
  
  // Random chance of pressure message
  if (Math.random() < 0.05 && state.activeAlertCount > 3) { // 5% chance if queue is building
    events.push({
      type: 'PRESSURE_MESSAGE',
      payload: {
        type: 'manager_message',
        from: 'SOC Manager',
        subject: 'Alert Queue Building Up',
        message: 'I notice the alert queue is getting large. Please prioritize critical alerts.',
        urgency: 'urgent',
        requiresResponse: false,
        isRead: false
      }
    });
  }
  
  return events;
};
