// ShadowXLab Enterprise Types

export type Environment = 'itsm' | 'grc' | 'vapt' | 'soc';

// ITSM Roles
export type ITSMRole = 
  | 'end_user'
  | 'it_support_l1'
  | 'it_support_l2'
  | 'change_manager'
  | 'service_owner'
  | 'soc_analyst'
  | 'grc_viewer';

// GRC Roles
export type GRCRole = 
  | 'grc_program_manager'
  | 'internal_auditor'
  | 'risk_owner'
  | 'compliance_officer'
  | 'privacy_officer'
  | 'vendor_risk_manager'
  | 'security_ops_liaison'
  | 'ciso';

export type UserRole = ITSMRole | GRCRole;

export interface User {
  id: string;
  name: string;
  email: string;
  department: string;
  role: UserRole;
  avatar?: string;
}

// ITSM Records
export interface Incident {
  id: string;
  number: string;
  shortDescription: string;
  description: string;
  state: 'new' | 'in_progress' | 'on_hold' | 'resolved' | 'closed';
  priority: 1 | 2 | 3 | 4 | 5;
  urgency: 'critical' | 'high' | 'medium' | 'low';
  impact: 'critical' | 'high' | 'medium' | 'low';
  assignedTo: string;
  assignmentGroup: string;
  caller: string;
  category: string;
  subcategory: string;
  configurationItem?: string;
  businessService?: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  slaBreached: boolean;
  slaDueAt?: string;
}

export interface ChangeRequest {
  id: string;
  number: string;
  shortDescription: string;
  description: string;
  type: 'standard' | 'normal' | 'emergency';
  state: 'draft' | 'assess' | 'authorize' | 'scheduled' | 'implement' | 'review' | 'closed';
  risk: 'high' | 'moderate' | 'low';
  impact: 'high' | 'medium' | 'low';
  requestedBy: string;
  assignedTo: string;
  assignmentGroup: string;
  startDate: string;
  endDate: string;
  configurationItems: string[];
  approvalStatus: 'pending' | 'approved' | 'rejected';
  cabRequired: boolean;
  backoutPlan?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ConfigurationItem {
  id: string;
  name: string;
  class: 'server' | 'application' | 'database' | 'network' | 'service';
  status: 'operational' | 'non_operational' | 'retired' | 'maintenance';
  businessService: string;
  supportGroup: string;
  owner: string;
  vendor?: string;
  environment: 'production' | 'staging' | 'development';
  criticality: 'critical' | 'high' | 'medium' | 'low';
  relationships: {
    dependsOn: string[];
    usedBy: string[];
  };
}

// GRC Records
export interface Risk {
  id: string;
  number: string;
  title: string;
  description: string;
  category: 'operational' | 'compliance' | 'security' | 'vendor' | 'strategic';
  status: 'identified' | 'assessed' | 'mitigating' | 'accepted' | 'closed';
  likelihood: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  riskScore: number;
  owner: string;
  treatment: 'mitigate' | 'accept' | 'transfer' | 'avoid';
  linkedIncidents: string[];
  linkedControls: string[];
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuditFinding {
  id: string;
  number: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'in_progress' | 'pending_validation' | 'closed';
  auditName: string;
  controlRef: string;
  owner: string;
  dueDate: string;
  evidenceRequired: boolean;
  evidenceProvided: boolean;
  remediationPlan?: string;
  regulatoryImpact: boolean;
  createdAt: string;
  updatedAt: string;
  closedAt?: string;
}

export interface ComplianceCase {
  id: string;
  number: string;
  title: string;
  description: string;
  framework: 'SOC2' | 'ISO27001' | 'GDPR' | 'PCI-DSS' | 'HIPAA';
  status: 'open' | 'investigating' | 'remediation' | 'closed';
  priority: 'critical' | 'high' | 'medium' | 'low';
  owner: string;
  regulatorNotified: boolean;
  slaAt: string;
  escalated: boolean;
  linkedRisks: string[];
  createdAt: string;
  updatedAt: string;
}

export interface VendorRisk {
  id: string;
  vendorName: string;
  riskTier: 'critical' | 'high' | 'medium' | 'low';
  status: 'active' | 'under_review' | 'remediation' | 'terminated';
  lastAssessment: string;
  nextAssessment: string;
  contractExpiry: string;
  dataClassification: 'confidential' | 'internal' | 'public';
  criticalService: boolean;
  owner: string;
  issues: number;
  createdAt: string;
}

// Vulnerability (VAPT)
export interface Vulnerability {
  id: string;
  cveId: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  assetId: string;
  asset: string;
  businessService: string;
  riskScore: number;
  status: 'open' | 'in_progress' | 'remediated' | 'closed';
  source: 'Qualys' | 'Nessus' | 'OpenVAS';
  assignedTo: string;
  slaDueAt?: string;
  slaBreached: boolean;
  linkedIncident?: string;
  linkedChangeRequest?: string;
  createdAt: string;
  updatedAt: string;
  remediatedAt?: string;
}

// Dashboard Metrics
export interface ITSMMetrics {
  openIncidents: number;
  criticalIncidents: number;
  slasAtRisk: number;
  pendingChanges: number;
  failedChanges: number;
  mttr: number; // Mean time to resolve in hours
}

export interface GRCMetrics {
  overallRiskScore: number;
  openFindings: number;
  criticalFindings: number;
  complianceScore: number;
  overdueItems: number;
  pendingApprovals: number;
  vendorAlerts: number;
}

// Context explanation for hover
export interface ContextHelp {
  what: string;
  why: string;
  consequence: string;
}
