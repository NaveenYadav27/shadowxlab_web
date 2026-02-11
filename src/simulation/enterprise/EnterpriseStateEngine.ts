// SHADOWXLAB - Enterprise State Engine
// Single source of truth for all cross-department simulation state

import {
  EnterpriseImpactMetrics,
  NOCAsset,
  NOCEvent,
  HREmployee,
  HRAction,
  FinancialTransaction,
  BudgetItem,
  IAMAccount,
  IAMEvent,
  CloudResource,
  DevOpsEvent,
  ComplianceControl,
  AuditFinding,
  ExecutivePressure,
  EnterpriseRole,
  CrossDepartmentLink,
  ConsequenceOutcome,
} from './types';

// ============================================================================
// ENTERPRISE STATE
// ============================================================================
export interface EnterpriseState {
  // --- Global ---
  companyName: string;
  sector: string;
  currentTime: Date;
  simulationSpeed: number;
  isPaused: boolean;
  activeRole: EnterpriseRole;

  // --- Impact Metrics (shared scoreboard) ---
  metrics: EnterpriseImpactMetrics;

  // --- NOC ---
  nocAssets: NOCAsset[];
  nocEvents: NOCEvent[];

  // --- HR ---
  employees: HREmployee[];
  hrActions: HRAction[];

  // --- Finance ---
  transactions: FinancialTransaction[];
  budgets: BudgetItem[];

  // --- IAM ---
  iamAccounts: IAMAccount[];
  iamEvents: IAMEvent[];

  // --- Cloud / DevOps ---
  cloudResources: CloudResource[];
  devOpsEvents: DevOpsEvent[];

  // --- GRC ---
  controls: ComplianceControl[];
  auditFindings: AuditFinding[];

  // --- Executive / Pressure ---
  pressures: ExecutivePressure[];

  // --- Cross-department ---
  links: CrossDepartmentLink[];
  consequences: ConsequenceOutcome[];

  // --- Decision log ---
  decisionsLog: {
    id: string;
    timestamp: Date;
    role: EnterpriseRole;
    action: string;
    department: string;
    entityId: string;
    outcome: 'correct' | 'incorrect' | 'partial' | 'pending';
    metricImpact: Partial<EnterpriseImpactMetrics>;
  }[];
}

// ============================================================================
// EVENTS (everything that can mutate state)
// ============================================================================
export type EnterpriseEvent =
  // Time
  | { type: 'TICK'; payload: { currentTime: Date } }
  | { type: 'SET_SPEED'; payload: number }
  | { type: 'TOGGLE_PAUSE' }

  // Role
  | { type: 'SWITCH_ROLE'; payload: EnterpriseRole }

  // NOC
  | { type: 'NOC_EVENT'; payload: NOCEvent }
  | { type: 'NOC_ASSET_STATUS'; payload: { assetId: string; status: NOCAsset['status'] } }

  // HR
  | { type: 'HR_ACTION'; payload: HRAction }
  | { type: 'HR_EMPLOYEE_STATUS'; payload: { employeeId: string; status: HREmployee['status'] } }

  // Finance
  | { type: 'FINANCE_TRANSACTION'; payload: FinancialTransaction }
  | { type: 'FINANCE_FLAG'; payload: { transactionId: string; fraudIndicators: string[] } }

  // IAM
  | { type: 'IAM_EVENT'; payload: IAMEvent }
  | { type: 'IAM_ACCOUNT_STATUS'; payload: { accountId: string; status: IAMAccount['status'] } }

  // Cloud
  | { type: 'DEVOPS_EVENT'; payload: DevOpsEvent }
  | { type: 'CLOUD_RESOURCE_STATUS'; payload: { resourceId: string; status: CloudResource['status'] } }

  // GRC
  | { type: 'CONTROL_UPDATE'; payload: { controlId: string; status: ComplianceControl['status'] } }
  | { type: 'AUDIT_FINDING'; payload: AuditFinding }

  // Executive
  | { type: 'PRESSURE_EVENT'; payload: ExecutivePressure }
  | { type: 'READ_PRESSURE'; payload: string }

  // Cross-department
  | { type: 'CREATE_LINK'; payload: CrossDepartmentLink }
  | { type: 'LOG_CONSEQUENCE'; payload: ConsequenceOutcome }

  // Metrics
  | { type: 'UPDATE_METRICS'; payload: Partial<EnterpriseImpactMetrics> }

  // Decision
  | { type: 'LOG_DECISION'; payload: EnterpriseState['decisionsLog'][0] }

  // Reset
  | { type: 'RESET_SIMULATION' };

// ============================================================================
// IMPACT PROPAGATION
// ============================================================================

/** Given a metric delta, compute cascading effects on other metrics */
const propagateImpact = (
  current: EnterpriseImpactMetrics,
  delta: Partial<EnterpriseImpactMetrics>
): EnterpriseImpactMetrics => {
  const next = { ...current };

  // Apply direct deltas
  for (const [key, value] of Object.entries(delta)) {
    const k = key as keyof EnterpriseImpactMetrics;
    if (typeof value === 'number') {
      next[k] = Math.max(0, Math.min(100, (next[k] as number) + value));
    }
  }

  // Financial impact is unclamped (INR)
  if (delta.financialImpact !== undefined) {
    next.financialImpact = Math.max(0, current.financialImpact + delta.financialImpact);
  }

  // Cross-metric cascades
  // High risk → reputation drops
  if (next.riskScore > 80 && current.riskScore <= 80) {
    next.reputationScore = Math.max(0, next.reputationScore - 5);
  }
  // System instability → business impact rises
  if (next.systemStability < 50 && current.systemStability >= 50) {
    next.businessImpact = Math.min(100, next.businessImpact + 10);
  }
  // Low compliance → legal exposure rises
  if (next.complianceStatus < 60 && current.complianceStatus >= 60) {
    next.legalExposure = Math.min(100, next.legalExposure + 15);
  }
  // High legal exposure → reputation drops
  if (next.legalExposure > 70) {
    next.reputationScore = Math.max(0, next.reputationScore - 2);
  }
  // Low morale → risk increases (insider threat)
  if (next.employeeMorale < 40) {
    next.riskScore = Math.min(100, next.riskScore + 3);
  }

  return next;
};

// ============================================================================
// REDUCER
// ============================================================================
export const enterpriseReducer = (
  state: EnterpriseState,
  event: EnterpriseEvent
): EnterpriseState => {
  switch (event.type) {
    // --- Time ---
    case 'TICK':
      return { ...state, currentTime: event.payload.currentTime };
    case 'SET_SPEED':
      return { ...state, simulationSpeed: event.payload };
    case 'TOGGLE_PAUSE':
      return { ...state, isPaused: !state.isPaused };

    // --- Role ---
    case 'SWITCH_ROLE':
      return { ...state, activeRole: event.payload };

    // --- NOC ---
    case 'NOC_EVENT':
      return {
        ...state,
        nocEvents: [event.payload, ...state.nocEvents].slice(0, 200),
        metrics: propagateImpact(state.metrics, {
          systemStability: event.payload.severity === 'critical' ? -15 : event.payload.severity === 'warning' ? -5 : 0,
          businessImpact: event.payload.affectedUsers > 100 ? 10 : 0,
        }),
      };
    case 'NOC_ASSET_STATUS':
      return {
        ...state,
        nocAssets: state.nocAssets.map(a =>
          a.id === event.payload.assetId ? { ...a, status: event.payload.status } : a
        ),
      };

    // --- HR ---
    case 'HR_ACTION': {
      const action = event.payload;
      let metricDelta: Partial<EnterpriseImpactMetrics> = {};
      if (action.type === 'offboard' && action.status === 'delayed') {
        metricDelta = { riskScore: 8, legalExposure: 5 }; // Delayed offboarding = IAM risk
      }
      if (action.type === 'terminate') {
        metricDelta = { employeeMorale: -3 };
      }
      return {
        ...state,
        hrActions: [action, ...state.hrActions].slice(0, 200),
        metrics: propagateImpact(state.metrics, metricDelta),
      };
    }
    case 'HR_EMPLOYEE_STATUS':
      return {
        ...state,
        employees: state.employees.map(e =>
          e.id === event.payload.employeeId ? { ...e, status: event.payload.status } : e
        ),
      };

    // --- Finance ---
    case 'FINANCE_TRANSACTION': {
      const tx = event.payload;
      let metricDelta: Partial<EnterpriseImpactMetrics> = {};
      if (tx.isFraudulent && tx.status === 'completed') {
        metricDelta = { financialImpact: tx.amount, riskScore: 12, reputationScore: -8 };
      }
      return {
        ...state,
        transactions: [tx, ...state.transactions].slice(0, 200),
        metrics: propagateImpact(state.metrics, metricDelta),
      };
    }
    case 'FINANCE_FLAG':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === event.payload.transactionId
            ? { ...t, status: 'flagged' as const, fraudIndicators: event.payload.fraudIndicators }
            : t
        ),
      };

    // --- IAM ---
    case 'IAM_EVENT': {
      const evt = event.payload;
      let metricDelta: Partial<EnterpriseImpactMetrics> = {};
      if (evt.isAnomalous) {
        metricDelta = { riskScore: evt.riskScore > 70 ? 5 : 2 };
      }
      if (evt.type === 'emergency_access') {
        metricDelta = { ...metricDelta, legalExposure: 3, complianceStatus: -2 };
      }
      return {
        ...state,
        iamEvents: [evt, ...state.iamEvents].slice(0, 200),
        metrics: propagateImpact(state.metrics, metricDelta),
      };
    }
    case 'IAM_ACCOUNT_STATUS':
      return {
        ...state,
        iamAccounts: state.iamAccounts.map(a =>
          a.id === event.payload.accountId ? { ...a, status: event.payload.status } : a
        ),
      };

    // --- Cloud / DevOps ---
    case 'DEVOPS_EVENT': {
      const devEvt = event.payload;
      let metricDelta: Partial<EnterpriseImpactMetrics> = {};
      if (devEvt.type === 'key_leak') {
        metricDelta = { riskScore: 20, legalExposure: 10, reputationScore: -10 };
      }
      if (devEvt.type === 'container_vuln' && devEvt.severity === 'critical') {
        metricDelta = { riskScore: 8, systemStability: -5 };
      }
      if (!devEvt.securityReviewed) {
        metricDelta = { ...metricDelta, complianceStatus: -3 };
      }
      return {
        ...state,
        devOpsEvents: [devEvt, ...state.devOpsEvents].slice(0, 200),
        metrics: propagateImpact(state.metrics, metricDelta),
      };
    }
    case 'CLOUD_RESOURCE_STATUS':
      return {
        ...state,
        cloudResources: state.cloudResources.map(r =>
          r.id === event.payload.resourceId ? { ...r, status: event.payload.status } : r
        ),
      };

    // --- GRC ---
    case 'CONTROL_UPDATE': {
      const metricDelta: Partial<EnterpriseImpactMetrics> =
        event.payload.status === 'non_compliant' ? { complianceStatus: -5, legalExposure: 5 } : {};
      return {
        ...state,
        controls: state.controls.map(c =>
          c.id === event.payload.controlId ? { ...c, status: event.payload.status } : c
        ),
        metrics: propagateImpact(state.metrics, metricDelta),
      };
    }
    case 'AUDIT_FINDING':
      return {
        ...state,
        auditFindings: [event.payload, ...state.auditFindings].slice(0, 100),
        metrics: propagateImpact(state.metrics, {
          complianceStatus: event.payload.type === 'critical' ? -10 : event.payload.type === 'major' ? -5 : -2,
        }),
      };

    // --- Executive ---
    case 'PRESSURE_EVENT':
      return {
        ...state,
        pressures: [event.payload, ...state.pressures].slice(0, 50),
      };
    case 'READ_PRESSURE':
      return {
        ...state,
        pressures: state.pressures.map(p =>
          p.id === event.payload ? { ...p, isRead: true } : p
        ),
      };

    // --- Cross-department ---
    case 'CREATE_LINK':
      return { ...state, links: [event.payload, ...state.links].slice(0, 500) };
    case 'LOG_CONSEQUENCE':
      return {
        ...state,
        consequences: [event.payload, ...state.consequences],
        metrics: propagateImpact(state.metrics, event.payload.metricDeltas),
      };

    // --- Metrics ---
    case 'UPDATE_METRICS':
      return { ...state, metrics: propagateImpact(state.metrics, event.payload) };

    // --- Decision ---
    case 'LOG_DECISION':
      return {
        ...state,
        decisionsLog: [...state.decisionsLog, event.payload],
        metrics: propagateImpact(state.metrics, event.payload.metricImpact),
      };

    // --- Reset ---
    case 'RESET_SIMULATION':
      return createInitialEnterpriseState();

    default:
      return state;
  }
};

// ============================================================================
// INITIAL STATE FACTORY
// ============================================================================
export const createInitialEnterpriseState = (): EnterpriseState => {
  const now = new Date();

  return {
    companyName: 'TechSecure Solutions Pvt Ltd',
    sector: 'Financial Technology',
    currentTime: now,
    simulationSpeed: 1,
    isPaused: false,
    activeRole: 'soc_analyst_l1',

    metrics: {
      riskScore: 42,
      businessImpact: 15,
      financialImpact: 0,
      legalExposure: 20,
      reputationScore: 85,
      employeeMorale: 78,
      systemStability: 92,
      complianceStatus: 87,
    },

    nocAssets: [
      { id: 'NOC-FW01', hostname: 'FW-PERIMETER-01', type: 'firewall', zone: 'dmz', status: 'healthy', uptimePercent: 99.97, lastIncident: null, dependentServices: ['web-portal', 'api-gateway'] },
      { id: 'NOC-SW01', hostname: 'CORE-SWITCH-01', type: 'switch', zone: 'internal', status: 'healthy', uptimePercent: 99.99, lastIncident: null, dependentServices: ['all-internal'] },
      { id: 'NOC-LB01', hostname: 'LB-PROD-01', type: 'load_balancer', zone: 'dmz', status: 'healthy', uptimePercent: 99.95, lastIncident: null, dependentServices: ['customer-portal'] },
      { id: 'NOC-RTR01', hostname: 'EDGE-ROUTER-01', type: 'router', zone: 'edge', status: 'healthy', uptimePercent: 99.98, lastIncident: null, dependentServices: ['internet-connectivity'] },
    ],
    nocEvents: [],

    employees: [
      { id: 'EMP-001', name: 'John Doe', department: 'Finance', role: 'Financial Analyst', status: 'active', hireDate: new Date('2022-03-15'), accessLevel: 'standard', riskFlags: [], linkedIAMUserId: 'IAM-001', piiDataAccess: false, lastReview: new Date('2025-12-01') },
      { id: 'EMP-002', name: 'Priya Sharma', department: 'Executive', role: 'CFO', status: 'active', hireDate: new Date('2019-01-10'), accessLevel: 'executive', riskFlags: [], linkedIAMUserId: 'IAM-003', piiDataAccess: true, lastReview: new Date('2025-11-15') },
      { id: 'EMP-003', name: 'Vikram Singh', department: 'Engineering', role: 'DevOps Lead', status: 'active', hireDate: new Date('2021-06-01'), accessLevel: 'elevated', riskFlags: [], linkedIAMUserId: 'IAM-006', piiDataAccess: false, lastReview: new Date('2025-10-20') },
      { id: 'EMP-004', name: 'Neha Gupta', department: 'HR', role: 'HR Manager', status: 'active', hireDate: new Date('2020-09-01'), accessLevel: 'elevated', riskFlags: [], linkedIAMUserId: 'IAM-007', piiDataAccess: true, lastReview: new Date('2025-11-30') },
      { id: 'EMP-005', name: 'Arjun Contractor', department: 'External', role: 'Contractor', status: 'offboarding', hireDate: new Date('2025-01-15'), terminationDate: new Date(), accessLevel: 'standard', riskFlags: ['offboarding_delayed'], linkedIAMUserId: 'IAM-005', piiDataAccess: false, lastReview: null },
    ],
    hrActions: [],

    transactions: [],
    budgets: [
      { department: 'IT Security', allocated: 4500000, spent: 3200000, securityBudget: 4500000, insurancePremium: 1200000 },
      { department: 'Engineering', allocated: 12000000, spent: 9800000, securityBudget: 500000, insurancePremium: 0 },
      { department: 'Finance', allocated: 3000000, spent: 2100000, securityBudget: 200000, insurancePremium: 800000 },
    ],

    iamAccounts: [
      { id: 'IAM-001', username: 'john.doe', displayName: 'John Doe', department: 'Finance', privilegeLevel: 'standard', status: 'active', mfaEnabled: true, lastLogin: now, failedAttempts: 3, riskScore: 45, groups: ['Finance Users', 'VPN Users'], linkedHREmployeeId: 'EMP-001', accessReviewDue: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000), emergencyAccessActive: false },
      { id: 'IAM-002', username: 'admin.kumar', displayName: 'Rajesh Kumar', department: 'IT', privilegeLevel: 'admin', status: 'active', mfaEnabled: true, lastLogin: now, failedAttempts: 0, riskScore: 20, groups: ['Domain Admins', 'IT Staff'], linkedHREmployeeId: 'EMP-006', accessReviewDue: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000), emergencyAccessActive: false },
      { id: 'IAM-003', username: 'priya.sharma', displayName: 'Priya Sharma', department: 'Executive', privilegeLevel: 'elevated', status: 'active', mfaEnabled: true, lastLogin: now, failedAttempts: 0, riskScore: 15, groups: ['Executives', 'Finance Approvers'], linkedHREmployeeId: 'EMP-002', accessReviewDue: null, emergencyAccessActive: false },
      { id: 'IAM-004', username: 'svc_backup', displayName: 'Backup Service', department: 'IT', privilegeLevel: 'service_account', status: 'active', mfaEnabled: false, lastLogin: now, failedAttempts: 0, riskScore: 85, groups: ['Backup Operators', 'Domain Admins'], linkedHREmployeeId: '', accessReviewDue: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000), emergencyAccessActive: false },
      { id: 'IAM-005', username: 'guest_contractor', displayName: 'Arjun Contractor', department: 'External', privilegeLevel: 'standard', status: 'active', mfaEnabled: false, lastLogin: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000), failedAttempts: 10, riskScore: 90, groups: ['Contractors'], linkedHREmployeeId: 'EMP-005', accessReviewDue: new Date(now.getTime() - 15 * 24 * 60 * 60 * 1000), emergencyAccessActive: false },
    ],
    iamEvents: [],

    cloudResources: [
      { id: 'CLD-001', provider: 'aws', type: 'storage', name: 'prod-data-bucket', region: 'ap-south-1', status: 'running', publiclyAccessible: false, encryptionEnabled: true, lastScan: now, vulnerabilities: 0, costPerDay: 450 },
      { id: 'CLD-002', provider: 'aws', type: 'compute', name: 'api-server-cluster', region: 'ap-south-1', status: 'running', publiclyAccessible: true, encryptionEnabled: true, lastScan: now, vulnerabilities: 2, costPerDay: 3200 },
      { id: 'CLD-003', provider: 'azure', type: 'database', name: 'customer-db-prod', region: 'centralindia', status: 'running', publiclyAccessible: false, encryptionEnabled: true, lastScan: now, vulnerabilities: 0, costPerDay: 1800 },
      { id: 'CLD-004', provider: 'aws', type: 'storage', name: 'dev-logs-bucket', region: 'ap-south-1', status: 'misconfigured', publiclyAccessible: true, encryptionEnabled: false, lastScan: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000), vulnerabilities: 1, costPerDay: 50 },
    ],
    devOpsEvents: [],

    controls: [
      { id: 'CTL-001', framework: 'iso_27001', controlId: 'A.9.2.3', title: 'Management of privileged access rights', status: 'partial', lastAssessed: now, evidence: [], riskLevel: 'high', owner: 'IAM Admin', linkedIncidentIds: [] },
      { id: 'CTL-002', framework: 'pci_dss', controlId: '8.3.1', title: 'MFA for administrative access', status: 'compliant', lastAssessed: now, evidence: ['mfa-audit-report.pdf'], riskLevel: 'low', owner: 'IAM Admin', linkedIncidentIds: [] },
      { id: 'CTL-003', framework: 'dpdp', controlId: 'DPDP-S4', title: 'Data breach notification within 72 hours', status: 'compliant', lastAssessed: now, evidence: [], riskLevel: 'medium', owner: 'DPO', linkedIncidentIds: [] },
      { id: 'CTL-004', framework: 'cert_in', controlId: 'CERT-IN-2022-DIR', title: 'Incident reporting within 6 hours', status: 'compliant', lastAssessed: now, evidence: [], riskLevel: 'high', owner: 'SOC Manager', linkedIncidentIds: [] },
      { id: 'CTL-005', framework: 'nist_csf', controlId: 'PR.AC-1', title: 'Identities and credentials managed', status: 'partial', lastAssessed: now, evidence: [], riskLevel: 'medium', owner: 'IAM Admin', linkedIncidentIds: [] },
    ],
    auditFindings: [],

    pressures: [
      {
        id: 'PRESS-001', timestamp: now, type: 'regulator_notice', from: 'CERT-In', subject: 'Quarterly Compliance Review',
        message: 'Your organization is scheduled for compliance verification. Ensure all incident reports for the last quarter are accessible.',
        urgency: 'urgent', deadline: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000), requiresResponse: true, isRead: false,
        affectedMetric: 'complianceStatus',
      },
    ],

    links: [],
    consequences: [],
    decisionsLog: [],
  };
};
