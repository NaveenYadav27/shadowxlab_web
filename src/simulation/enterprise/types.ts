// SHADOWXLAB - Enterprise Digital Operating System Types
// Unified state model for all departments: SOC, ITSM, NOC, HR, Finance, IAM, Cloud, GRC, Executive

// ============================================================================
// CROSS-SYSTEM IMPACT METRICS (Every action updates these)
// ============================================================================
export interface EnterpriseImpactMetrics {
  riskScore: number;              // 0-100: Overall enterprise risk
  businessImpact: number;         // 0-100: Revenue/operations disruption
  financialImpact: number;        // Currency amount at risk (INR)
  legalExposure: number;          // 0-100: Regulatory/legal risk
  reputationScore: number;        // 0-100: Brand/public perception (100=good)
  employeeMorale: number;         // 0-100: Workforce confidence (100=good)
  systemStability: number;        // 0-100: Infrastructure health (100=good)
  complianceStatus: number;       // 0-100: Regulatory adherence (100=good)
}

// ============================================================================
// DEPARTMENT TYPES
// ============================================================================

// --- NOC ---
export interface NOCAsset {
  id: string;
  hostname: string;
  type: 'router' | 'switch' | 'firewall' | 'load_balancer' | 'server' | 'cloud_instance';
  zone: 'dmz' | 'internal' | 'cloud' | 'edge';
  status: 'healthy' | 'degraded' | 'down' | 'maintenance';
  uptimePercent: number;
  lastIncident: Date | null;
  dependentServices: string[];
}

export interface NOCEvent {
  id: string;
  timestamp: Date;
  type: 'outage' | 'degradation' | 'maintenance' | 'ddos' | 'config_change' | 'capacity_warning';
  assetId: string;
  description: string;
  severity: 'info' | 'warning' | 'critical';
  affectedUsers: number;
  estimatedRecovery: Date | null;
  linkedSOCAlertId?: string;
  linkedITSMTicketId?: string;
}

// --- HR ---
export interface HREmployee {
  id: string;
  name: string;
  department: string;
  role: string;
  status: 'active' | 'onboarding' | 'offboarding' | 'terminated' | 'suspended' | 'on_leave';
  hireDate: Date;
  terminationDate?: Date;
  accessLevel: 'standard' | 'elevated' | 'admin' | 'executive';
  riskFlags: string[];
  linkedIAMUserId: string;
  piiDataAccess: boolean;
  lastReview: Date | null;
}

export interface HRAction {
  id: string;
  timestamp: Date;
  type: 'onboard' | 'offboard' | 'promote' | 'demote' | 'transfer' | 'terminate' | 'suspend' | 'access_request';
  employeeId: string;
  requestedBy: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed' | 'delayed';
  iamImpact: string;
  riskNote?: string;
}

// --- Finance ---
export interface FinancialTransaction {
  id: string;
  timestamp: Date;
  type: 'wire_transfer' | 'invoice_payment' | 'vendor_payment' | 'payroll' | 'insurance_claim' | 'refund';
  amount: number;
  currency: string;
  fromAccount: string;
  toAccount: string;
  approvedBy: string | null;
  status: 'pending' | 'approved' | 'rejected' | 'completed' | 'flagged' | 'reversed';
  isFraudulent: boolean;
  fraudIndicators?: string[];
  linkedITSMTicketId?: string;
}

export interface BudgetItem {
  department: string;
  allocated: number;
  spent: number;
  securityBudget: number;
  insurancePremium: number;
}

// --- IAM / PAM ---
export interface IAMAccount {
  id: string;
  username: string;
  displayName: string;
  department: string;
  privilegeLevel: 'standard' | 'elevated' | 'admin' | 'service_account' | 'emergency';
  status: 'active' | 'locked' | 'dormant' | 'disabled' | 'compromised';
  mfaEnabled: boolean;
  lastLogin: Date | null;
  failedAttempts: number;
  riskScore: number;
  groups: string[];
  linkedHREmployeeId: string;
  accessReviewDue: Date | null;
  emergencyAccessActive: boolean;
}

export interface IAMEvent {
  id: string;
  timestamp: Date;
  type: 'login' | 'logout' | 'mfa_fail' | 'privilege_escalation' | 'access_request' | 'account_lockout' | 'dormant_reactivation' | 'emergency_access';
  accountId: string;
  sourceIP: string;
  isAnomalous: boolean;
  riskScore: number;
  linkedSOCAlertId?: string;
}

// --- Cloud & DevOps ---
export interface CloudResource {
  id: string;
  provider: 'aws' | 'azure' | 'gcp';
  type: 'compute' | 'storage' | 'database' | 'container' | 'function' | 'network';
  name: string;
  region: string;
  status: 'running' | 'stopped' | 'misconfigured' | 'exposed' | 'compromised';
  publiclyAccessible: boolean;
  encryptionEnabled: boolean;
  lastScan: Date;
  vulnerabilities: number;
  costPerDay: number;
}

export interface DevOpsEvent {
  id: string;
  timestamp: Date;
  type: 'deployment' | 'rollback' | 'pipeline_fail' | 'key_leak' | 'config_change' | 'container_vuln';
  resourceId: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  approvedBy: string | null;
  securityReviewed: boolean;
  linkedITSMTicketId?: string;
}

// --- GRC ---
export interface ComplianceControl {
  id: string;
  framework: 'nist_csf' | 'iso_27001' | 'pci_dss' | 'soc2' | 'gdpr' | 'dpdp' | 'dora' | 'cis' | 'mitre' | 'cert_in';
  controlId: string;
  title: string;
  status: 'compliant' | 'non_compliant' | 'partial' | 'not_assessed' | 'exception';
  lastAssessed: Date;
  evidence: string[];
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  owner: string;
  linkedIncidentIds: string[];
}

export interface AuditFinding {
  id: string;
  timestamp: Date;
  type: 'observation' | 'minor' | 'major' | 'critical';
  title: string;
  description: string;
  framework: string;
  controlId: string;
  status: 'open' | 'remediation' | 'closed' | 'accepted_risk';
  dueDate: Date;
  owner: string;
}

// --- Executive ---
export interface ExecutivePressure {
  id: string;
  timestamp: Date;
  type: 'board_question' | 'media_inquiry' | 'regulator_notice' | 'shareholder_complaint' | 'insurance_negotiation' | 'vendor_blame' | 'employee_panic' | 'social_media';
  from: string;
  subject: string;
  message: string;
  urgency: 'normal' | 'urgent' | 'critical';
  deadline?: Date;
  requiresResponse: boolean;
  isRead: boolean;
  affectedMetric: keyof EnterpriseImpactMetrics;
}

// ============================================================================
// ROLE-BASED PERSPECTIVE
// ============================================================================
export type EnterpriseRole =
  | 'security_guard'
  | 'service_desk'
  | 'soc_analyst_l1'
  | 'soc_analyst_l2'
  | 'incident_responder'
  | 'soc_manager'
  | 'hr_manager'
  | 'finance_controller'
  | 'devops_engineer'
  | 'cloud_admin'
  | 'iam_admin'
  | 'noc_engineer'
  | 'grc_officer'
  | 'ciso'
  | 'ceo'
  | 'board_member';

export interface RoleVisibility {
  role: EnterpriseRole;
  label: string;
  departments: string[];
  visibleDataTypes: string[];
  hiddenDataTypes: string[];
  pressureSources: string[];
  kpis: string[];
  conflictingKpis?: string[];
}

export const ROLE_VISIBILITY: RoleVisibility[] = [
  {
    role: 'security_guard',
    label: 'Security Guard',
    departments: ['physical_security'],
    visibleDataTypes: ['badge_access', 'visitor_logs', 'cctv_alerts'],
    hiddenDataTypes: ['siem_alerts', 'finance', 'cloud', 'iam_details'],
    pressureSources: ['facility_manager'],
    kpis: ['physical_access_incidents']
  },
  {
    role: 'service_desk',
    label: 'Service Desk Agent',
    departments: ['itsm'],
    visibleDataTypes: ['tickets', 'basic_alerts', 'user_requests'],
    hiddenDataTypes: ['threat_intel', 'finance', 'executive_comms', 'full_siem'],
    pressureSources: ['sla_timers', 'user_complaints', 'manager'],
    kpis: ['ticket_resolution_time', 'first_call_resolution'],
    conflictingKpis: ['speed_vs_accuracy']
  },
  {
    role: 'soc_analyst_l1',
    label: 'SOC Analyst L1',
    departments: ['soc'],
    visibleDataTypes: ['siem_alerts', 'edr_alerts', 'network_logs', 'basic_iam'],
    hiddenDataTypes: ['finance', 'hr_pii', 'executive_decisions', 'budget'],
    pressureSources: ['sla_timers', 'manager_messages', 'alert_queue'],
    kpis: ['mttr', 'false_positive_rate', 'alerts_triaged'],
    conflictingKpis: ['speed_vs_thoroughness']
  },
  {
    role: 'hr_manager',
    label: 'HR Manager',
    departments: ['hr'],
    visibleDataTypes: ['employee_records', 'onboarding', 'offboarding', 'pii'],
    hiddenDataTypes: ['siem_alerts', 'network_logs', 'cloud_config', 'finance_wire'],
    pressureSources: ['legal_deadlines', 'employee_complaints', 'management'],
    kpis: ['onboarding_time', 'offboarding_compliance'],
    conflictingKpis: ['speed_vs_security_review']
  },
  {
    role: 'finance_controller',
    label: 'Finance Controller',
    departments: ['finance'],
    visibleDataTypes: ['transactions', 'invoices', 'budgets', 'vendor_payments'],
    hiddenDataTypes: ['siem_alerts', 'network_logs', 'cloud_config', 'hr_pii'],
    pressureSources: ['audit_deadlines', 'payment_urgency', 'vendor_pressure'],
    kpis: ['payment_accuracy', 'fraud_detection_rate'],
    conflictingKpis: ['payment_speed_vs_verification']
  },
  {
    role: 'ciso',
    label: 'Chief Information Security Officer',
    departments: ['soc', 'iam', 'grc', 'cloud', 'noc'],
    visibleDataTypes: ['aggregated_risk', 'incidents', 'compliance', 'budget', 'threat_landscape'],
    hiddenDataTypes: ['individual_ticket_details', 'hr_pii', 'raw_logs'],
    pressureSources: ['board', 'regulators', 'media', 'budget_constraints'],
    kpis: ['risk_score', 'compliance_score', 'incident_count', 'budget_efficiency'],
    conflictingKpis: ['security_investment_vs_business_velocity']
  },
  {
    role: 'ceo',
    label: 'Chief Executive Officer',
    departments: ['executive'],
    visibleDataTypes: ['business_impact', 'reputation', 'financial_summary', 'regulatory_status'],
    hiddenDataTypes: ['raw_logs', 'technical_alerts', 'individual_tickets', 'hr_pii'],
    pressureSources: ['board', 'media', 'shareholders', 'regulators', 'employees'],
    kpis: ['revenue_impact', 'reputation_score', 'market_confidence'],
    conflictingKpis: ['transparency_vs_damage_control']
  },
  {
    role: 'board_member',
    label: 'Board Member',
    departments: ['governance'],
    visibleDataTypes: ['executive_summary', 'financial_impact', 'regulatory_fines', 'reputation'],
    hiddenDataTypes: ['all_operational_details'],
    pressureSources: ['shareholders', 'regulators', 'media'],
    kpis: ['shareholder_value', 'regulatory_compliance', 'risk_appetite'],
    conflictingKpis: ['security_spend_vs_shareholder_returns']
  }
];

// ============================================================================
// CROSS-DEPARTMENT LINKAGES
// ============================================================================
export interface CrossDepartmentLink {
  id: string;
  timestamp: Date;
  sourceDepartment: string;
  sourceEntityId: string;
  targetDepartment: string;
  targetEntityId: string;
  linkType: 'escalation' | 'trigger' | 'dependency' | 'approval' | 'data_flow' | 'impact';
  description: string;
  isActive: boolean;
}

// ============================================================================
// CONSEQUENCE OUTCOME
// ============================================================================
export interface ConsequenceOutcome {
  id: string;
  triggeredBy: string;           // Decision ID
  timestamp: Date;
  description: string;
  metricDeltas: Partial<EnterpriseImpactMetrics>;
  affectedDepartments: string[];
  cascadeEffects: string[];      // IDs of secondary consequences
  isReversible: boolean;
}
