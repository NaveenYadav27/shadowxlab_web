// SHADOWXLAB - Live Event Injector
// Periodically dispatches realistic NOC, IAM, Finance, HR events into the Enterprise State Engine

import { EnterpriseEvent } from './EnterpriseStateEngine';
import {
  NOCEvent,
  IAMEvent,
  FinancialTransaction,
  HRAction,
  DevOpsEvent,
  ExecutivePressure,
} from './types';

let eventCounter = 0;
const nextId = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${++eventCounter}`;

// ============================================================================
// NOC EVENTS
// ============================================================================
const NOC_TEMPLATES: Omit<NOCEvent, 'id' | 'timestamp'>[] = [
  { type: 'degradation', assetId: 'NOC-LB01', description: 'Load balancer response time elevated — p99 > 800ms', severity: 'warning', affectedUsers: 240, estimatedRecovery: null },
  { type: 'capacity_warning', assetId: 'NOC-SW01', description: 'Core switch bandwidth utilization at 87%', severity: 'warning', affectedUsers: 0, estimatedRecovery: null },
  { type: 'config_change', assetId: 'NOC-FW01', description: 'Firewall rule modification detected — outbound port 4443 opened', severity: 'info', affectedUsers: 0, estimatedRecovery: null, linkedSOCAlertId: 'SOC-FW-RULE-CHG' },
  { type: 'outage', assetId: 'NOC-RTR01', description: 'Edge router BGP session flap — ISP link unstable', severity: 'critical', affectedUsers: 1200, estimatedRecovery: null },
  { type: 'ddos', assetId: 'NOC-FW01', description: 'Volumetric DDoS pattern detected — 2.3 Gbps inbound', severity: 'critical', affectedUsers: 800, estimatedRecovery: null, linkedSOCAlertId: 'SOC-DDOS-01' },
  { type: 'maintenance', assetId: 'NOC-SW01', description: 'Scheduled firmware update on core switch', severity: 'info', affectedUsers: 0, estimatedRecovery: null },
  { type: 'degradation', assetId: 'NOC-LB01', description: 'SSL termination latency spike on customer portal', severity: 'warning', affectedUsers: 180, estimatedRecovery: null },
];

// ============================================================================
// IAM EVENTS
// ============================================================================
const IAM_TEMPLATES: Omit<IAMEvent, 'id' | 'timestamp'>[] = [
  { type: 'mfa_fail', accountId: 'IAM-001', sourceIP: '203.0.113.45', isAnomalous: true, riskScore: 65, linkedSOCAlertId: 'SOC-MFA-FAIL-01' },
  { type: 'login', accountId: 'IAM-004', sourceIP: '10.0.0.50', isAnomalous: true, riskScore: 80 },
  { type: 'privilege_escalation', accountId: 'IAM-005', sourceIP: '192.168.1.100', isAnomalous: true, riskScore: 92, linkedSOCAlertId: 'SOC-PRIVESC-01' },
  { type: 'account_lockout', accountId: 'IAM-001', sourceIP: '203.0.113.45', isAnomalous: false, riskScore: 40 },
  { type: 'dormant_reactivation', accountId: 'IAM-004', sourceIP: '10.0.0.51', isAnomalous: true, riskScore: 75 },
  { type: 'login', accountId: 'IAM-002', sourceIP: '10.0.0.1', isAnomalous: false, riskScore: 5 },
  { type: 'emergency_access', accountId: 'IAM-003', sourceIP: '10.0.0.20', isAnomalous: true, riskScore: 88 },
  { type: 'access_request', accountId: 'IAM-005', sourceIP: '192.168.1.100', isAnomalous: false, riskScore: 30 },
];

// ============================================================================
// FINANCE TRANSACTIONS
// ============================================================================
const FINANCE_TEMPLATES: Omit<FinancialTransaction, 'id' | 'timestamp'>[] = [
  { type: 'vendor_payment', amount: 245000, currency: 'INR', fromAccount: 'OPS-ACCT', toAccount: 'VENDOR-CloudHost', approvedBy: 'priya.sharma', status: 'completed', isFraudulent: false },
  { type: 'wire_transfer', amount: 890000, currency: 'INR', fromAccount: 'MAIN-ACCT', toAccount: 'UNKNOWN-ACCT-88', approvedBy: null, status: 'pending', isFraudulent: true, fraudIndicators: ['Unknown recipient', 'Unusual amount', 'Off-hours'] },
  { type: 'invoice_payment', amount: 67500, currency: 'INR', fromAccount: 'AP-ACCT', toAccount: 'VENDOR-SecTools', approvedBy: 'john.doe', status: 'completed', isFraudulent: false },
  { type: 'payroll', amount: 3200000, currency: 'INR', fromAccount: 'PAYROLL-ACCT', toAccount: 'EMPLOYEES', approvedBy: 'priya.sharma', status: 'completed', isFraudulent: false },
  { type: 'refund', amount: 125000, currency: 'INR', fromAccount: 'REFUND-ACCT', toAccount: 'CUSTOMER-9982', approvedBy: null, status: 'pending', isFraudulent: true, fraudIndicators: ['Duplicate refund request', 'Account mismatch'] },
  { type: 'insurance_claim', amount: 500000, currency: 'INR', fromAccount: 'INSURANCE-POOL', toAccount: 'MAIN-ACCT', approvedBy: 'priya.sharma', status: 'pending', isFraudulent: false },
];

// ============================================================================
// HR ACTIONS
// ============================================================================
const HR_TEMPLATES: Omit<HRAction, 'id' | 'timestamp'>[] = [
  { type: 'offboard', employeeId: 'EMP-005', requestedBy: 'neha.gupta', status: 'delayed', iamImpact: 'Access revocation pending — IAM-005 still active', riskNote: 'Contractor access not revoked after contract end' },
  { type: 'access_request', employeeId: 'EMP-003', requestedBy: 'vikram.singh', status: 'pending', iamImpact: 'Requesting admin access to production Kubernetes cluster' },
  { type: 'onboard', employeeId: 'EMP-NEW-01', requestedBy: 'neha.gupta', status: 'pending', iamImpact: 'New hire requires standard access + Finance group membership' },
  { type: 'suspend', employeeId: 'EMP-001', requestedBy: 'hr_security', status: 'pending', iamImpact: 'Immediate access suspension — investigation pending', riskNote: 'Unusual data download pattern detected' },
  { type: 'transfer', employeeId: 'EMP-003', requestedBy: 'neha.gupta', status: 'approved', iamImpact: 'Department change requires access recertification' },
];

// ============================================================================
// DEVOPS EVENTS
// ============================================================================
const DEVOPS_TEMPLATES: Omit<DevOpsEvent, 'id' | 'timestamp'>[] = [
  { type: 'deployment', resourceId: 'CLD-002', description: 'Production API deployment v2.4.1 — 3 containers updated', severity: 'low', approvedBy: 'vikram.singh', securityReviewed: true },
  { type: 'key_leak', resourceId: 'CLD-003', description: 'AWS access key detected in public GitHub commit', severity: 'critical', approvedBy: null, securityReviewed: false },
  { type: 'container_vuln', resourceId: 'CLD-004', description: 'Critical CVE-2025-31337 in base image — RCE vector', severity: 'critical', approvedBy: null, securityReviewed: false },
  { type: 'pipeline_fail', resourceId: 'CLD-002', description: 'CI/CD pipeline failure — SAST scan blocked deployment', severity: 'medium', approvedBy: null, securityReviewed: true },
  { type: 'config_change', resourceId: 'CLD-001', description: 'S3 bucket policy modified — public read access added', severity: 'high', approvedBy: null, securityReviewed: false },
];

// ============================================================================
// EXECUTIVE PRESSURES
// ============================================================================
const PRESSURE_TEMPLATES: Omit<ExecutivePressure, 'id' | 'timestamp'>[] = [
  { type: 'board_question', from: 'Board Chair', subject: 'Q3 Security Posture Report', message: 'The board needs the updated risk assessment before Friday. What is our current exposure?', urgency: 'urgent', requiresResponse: true, isRead: false, affectedMetric: 'riskScore' },
  { type: 'media_inquiry', from: 'TechCrunch Reporter', subject: 'Data Breach Rumors', message: 'We have received reports of a potential data breach at your organization. Can you confirm or deny?', urgency: 'critical', requiresResponse: true, isRead: false, affectedMetric: 'reputationScore' },
  { type: 'regulator_notice', from: 'CERT-In', subject: 'Incident Reporting Compliance', message: 'Reference case CERT-IN/2026/IR-4492. Please submit your 6-hour initial notification for the reported incident.', urgency: 'critical', deadline: new Date(Date.now() + 6 * 60 * 60 * 1000), requiresResponse: true, isRead: false, affectedMetric: 'legalExposure' },
  { type: 'employee_panic', from: 'Engineering Team Lead', subject: 'Team Concerns About Security', message: 'Several engineers are worried about the recent incidents. Morale is dropping. Can we get a company-wide update?', urgency: 'normal', requiresResponse: false, isRead: false, affectedMetric: 'employeeMorale' },
  { type: 'vendor_blame', from: 'CloudHost Inc.', subject: 'Service Degradation — Not Our Fault', message: 'Our analysis shows the performance issue originates from your application layer, not our infrastructure. Please investigate.', urgency: 'urgent', requiresResponse: true, isRead: false, affectedMetric: 'systemStability' },
];

// ============================================================================
// INJECTION SCHEDULER
// ============================================================================

type EventCategory = 'noc' | 'iam' | 'finance' | 'hr' | 'devops' | 'pressure';

interface InjectionSchedule {
  category: EventCategory;
  intervalMs: number;
  jitterMs: number;
  templates: any[];
}

const SCHEDULES: InjectionSchedule[] = [
  { category: 'noc', intervalMs: 8000, jitterMs: 4000, templates: NOC_TEMPLATES },
  { category: 'iam', intervalMs: 6000, jitterMs: 3000, templates: IAM_TEMPLATES },
  { category: 'finance', intervalMs: 12000, jitterMs: 5000, templates: FINANCE_TEMPLATES },
  { category: 'hr', intervalMs: 15000, jitterMs: 7000, templates: HR_TEMPLATES },
  { category: 'devops', intervalMs: 10000, jitterMs: 5000, templates: DEVOPS_TEMPLATES },
  { category: 'pressure', intervalMs: 25000, jitterMs: 10000, templates: PRESSURE_TEMPLATES },
];

/** Pick a random template and create a dispatchable EnterpriseEvent */
const createEvent = (category: EventCategory, templates: any[]): EnterpriseEvent | null => {
  const template = templates[Math.floor(Math.random() * templates.length)];
  const now = new Date();
  const id = nextId(category.toUpperCase());

  switch (category) {
    case 'noc':
      return { type: 'NOC_EVENT', payload: { ...template, id, timestamp: now } as NOCEvent };
    case 'iam':
      return { type: 'IAM_EVENT', payload: { ...template, id, timestamp: now } as IAMEvent };
    case 'finance':
      return { type: 'FINANCE_TRANSACTION', payload: { ...template, id, timestamp: now } as FinancialTransaction };
    case 'hr':
      return { type: 'HR_ACTION', payload: { ...template, id, timestamp: now } as HRAction };
    case 'devops':
      return { type: 'DEVOPS_EVENT', payload: { ...template, id, timestamp: now } as DevOpsEvent };
    case 'pressure':
      return { type: 'PRESSURE_EVENT', payload: { ...template, id, timestamp: now } as ExecutivePressure };
    default:
      return null;
  }
};

/**
 * Start live event injection. Returns a cleanup function.
 * @param dispatch - The EnterpriseState dispatch function
 * @param speedMultiplier - Simulation speed (intervals are divided by this)
 */
export const startLiveInjection = (
  dispatch: (event: EnterpriseEvent) => void,
  speedMultiplier: number = 1
): (() => void) => {
  const timers: NodeJS.Timeout[] = [];
  const usedIndices: Record<string, Set<number>> = {};

  SCHEDULES.forEach(schedule => {
    usedIndices[schedule.category] = new Set();

    const scheduleNext = () => {
      const jitter = Math.random() * schedule.jitterMs;
      const interval = (schedule.intervalMs + jitter) / Math.max(speedMultiplier, 0.5);

      const timer = setTimeout(() => {
        const event = createEvent(schedule.category, schedule.templates);
        if (event) dispatch(event);
        scheduleNext();
      }, interval);

      timers.push(timer);
    };

    // Stagger initial events
    const initialDelay = Math.random() * 3000 + 1000;
    const startTimer = setTimeout(scheduleNext, initialDelay);
    timers.push(startTimer);
  });

  return () => timers.forEach(t => clearTimeout(t));
};
