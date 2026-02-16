import { IDAMUser, AccessReview, idamUsers, accessReviews } from './idamData';
import { CloudResource, SecurityGroup, cloudResources, securityGroups } from './cloudVmData';

// --- Privileged Account Anomalies ---
export interface PrivilegedAnomaly {
  id: string;
  accountId: string;
  accountName: string;
  anomalyType: 'unusual_hours' | 'geo_anomaly' | 'privilege_escalation' | 'excessive_access' | 'dormant_reactivation' | 'credential_sharing';
  description: string;
  detectedAt: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'investigating' | 'resolved' | 'false_positive';
  siemCorrelation?: string;
  soarPlaybook?: string;
}

export interface DormantAccount {
  id: string;
  username: string;
  displayName: string;
  department: string;
  lastLogin: string;
  daysDormant: number;
  privileged: boolean;
  groups: string[];
  recommendation: 'disable' | 'review' | 'archive' | 'delete';
  riskLevel: 'low' | 'medium' | 'high';
}

export interface CloudMisconfiguration {
  id: string;
  resourceId: string;
  resourceName: string;
  resourceType: string;
  region: string;
  finding: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  framework: string;
  status: 'open' | 'remediated' | 'accepted_risk' | 'in_progress';
  detectedAt: string;
  siemAlert?: boolean;
}

export interface PolicyDriftAlert {
  id: string;
  policyName: string;
  domain: 'identity' | 'cloud' | 'access';
  expectedState: string;
  currentState: string;
  driftDetectedAt: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  affectedResources: number;
  autoRemediation: boolean;
}

export interface RiskHeatmapCell {
  domain: string;
  category: string;
  riskScore: number;
  openFindings: number;
  trend: 'improving' | 'stable' | 'degrading';
}

// --- Data ---

export const privilegedAnomalies: PrivilegedAnomaly[] = [
  { id: 'PA-001', accountId: 'U-002', accountName: 'svc_backup', anomalyType: 'unusual_hours', description: 'Service account authenticated at 03:12 UTC — outside maintenance window', detectedAt: '2026-02-16T03:12:00Z', severity: 'high', status: 'open', siemCorrelation: 'SIEM-ALT-034', soarPlaybook: 'PB-003' },
  { id: 'PA-002', accountId: 'U-005', accountName: 'a.kumar', anomalyType: 'geo_anomaly', description: 'Login from São Paulo while VPN session active in Mumbai — impossible travel', detectedAt: '2026-02-16T08:19:00Z', severity: 'critical', status: 'investigating', siemCorrelation: 'SIEM-ALT-078' },
  { id: 'PA-003', accountId: 'U-005', accountName: 'a.kumar', anomalyType: 'privilege_escalation', description: 'Changed S3 bucket ACL to public-read on production customer data bucket', detectedAt: '2026-02-16T08:18:00Z', severity: 'critical', status: 'open', siemCorrelation: 'SIEM-ALT-079', soarPlaybook: 'PB-004' },
  { id: 'PA-004', accountId: 'U-003', accountName: 'admin.jones', anomalyType: 'excessive_access', description: 'Queried all AD users and running services across 4 endpoints in 5 minutes', detectedAt: '2026-02-16T08:05:00Z', severity: 'medium', status: 'resolved' },
  { id: 'PA-005', accountId: 'U-008', accountName: 'ceo.kumar', anomalyType: 'credential_sharing', description: 'CEO credentials used from two distinct devices simultaneously', detectedAt: '2026-02-15T17:45:00Z', severity: 'high', status: 'investigating', siemCorrelation: 'SIEM-ALT-065' },
  { id: 'PA-006', accountId: 'U-002', accountName: 'svc_backup', anomalyType: 'dormant_reactivation', description: 'Account re-enabled after 14-day lockout without change request', detectedAt: '2026-02-16T08:12:30Z', severity: 'high', status: 'open', siemCorrelation: 'SIEM-ALT-080' },
];

export const dormantAccounts: DormantAccount[] = [
  { id: 'DA-001', username: 'ex.employee1', displayName: 'Priya Nair (Terminated)', department: 'Finance', lastLogin: '2025-10-15T14:00:00Z', daysDormant: 124, privileged: false, groups: ['Finance-Users', 'VPN-Users'], recommendation: 'delete', riskLevel: 'high' },
  { id: 'DA-002', username: 'contractor.web', displayName: 'Web Contractor (Expired)', department: 'Engineering', lastLogin: '2025-11-20T09:00:00Z', daysDormant: 88, privileged: true, groups: ['Engineering', 'Cloud-Admins'], recommendation: 'disable', riskLevel: 'high' },
  { id: 'DA-003', username: 'temp.audit', displayName: 'Audit Temp Account', department: 'Compliance', lastLogin: '2025-12-31T18:00:00Z', daysDormant: 47, privileged: false, groups: ['Audit-Viewers'], recommendation: 'archive', riskLevel: 'medium' },
  { id: 'DA-004', username: 'svc_legacy_app', displayName: 'Legacy App Service', department: 'IT', lastLogin: '2025-09-01T00:00:00Z', daysDormant: 168, privileged: true, groups: ['Service-Accounts', 'DB-Access'], recommendation: 'delete', riskLevel: 'high' },
  { id: 'DA-005', username: 'intern.2025q2', displayName: 'Q2 Intern Pool', department: 'HR', lastLogin: '2025-12-15T12:00:00Z', daysDormant: 63, privileged: false, groups: ['Interns'], recommendation: 'review', riskLevel: 'low' },
  { id: 'DA-006', username: 'test.staging', displayName: 'Staging Test User', department: 'Engineering', lastLogin: '2026-01-05T08:00:00Z', daysDormant: 42, privileged: false, groups: ['Dev-Test'], recommendation: 'review', riskLevel: 'low' },
];

export const cloudMisconfigurations: CloudMisconfiguration[] = [
  { id: 'CM-001', resourceId: 'CR-001', resourceName: 'prod-customer-data', resourceType: 'S3 Bucket', region: 'ap-south-1', finding: 'Bucket ACL set to public-read — PII exposure risk', severity: 'critical', framework: 'PCI DSS 3.4 / DPDP Act', status: 'open', detectedAt: '2026-02-16T08:18:00Z', siemAlert: true },
  { id: 'CM-002', resourceId: 'CR-006', resourceName: 'sg-web-public', resourceType: 'Security Group', region: 'ap-south-1', finding: 'SSH (port 22) open to 0.0.0.0/0', severity: 'high', framework: 'CIS Benchmark 5.2', status: 'open', detectedAt: '2026-02-15T14:00:00Z', siemAlert: true },
  { id: 'CM-003', resourceId: 'CR-005', resourceName: 'dev-intern-role', resourceType: 'IAM Role', region: 'global', finding: 'Overprivileged IAM role with S3 full access for intern', severity: 'high', framework: 'AWS Well-Architected', status: 'open', detectedAt: '2026-02-14T09:00:00Z' },
  { id: 'CM-004', resourceId: 'CR-003', resourceName: 'rds-primary', resourceType: 'RDS Instance', region: 'ap-south-1', finding: 'Encryption at rest disabled on production database', severity: 'high', framework: 'PCI DSS 3.4', status: 'in_progress', detectedAt: '2026-02-13T11:00:00Z' },
  { id: 'CM-005', resourceId: 'CR-004', resourceName: 'auth-lambda', resourceType: 'Lambda Function', region: 'ap-south-1', finding: 'Function has unrestricted VPC egress', severity: 'medium', framework: 'NIST CSF PR.AC', status: 'open', detectedAt: '2026-02-12T16:00:00Z' },
  { id: 'CM-006', resourceId: 'CR-007', resourceName: 'vpc-production', resourceType: 'VPC', region: 'ap-south-1', finding: 'Flow logs disabled — no visibility into network traffic', severity: 'medium', framework: 'ISO 27001 A.12.4', status: 'accepted_risk', detectedAt: '2026-02-10T08:00:00Z' },
  { id: 'CM-007', resourceId: 'CR-002', resourceName: 'web-app-prod', resourceType: 'EC2 Instance', region: 'ap-south-1', finding: 'IMDSv1 enabled — SSRF risk', severity: 'medium', framework: 'CIS Benchmark 5.6', status: 'remediated', detectedAt: '2026-02-08T10:00:00Z' },
];

export const policyDriftAlerts: PolicyDriftAlert[] = [
  { id: 'PD-001', policyName: 'MFA Enforcement', domain: 'identity', expectedState: 'All privileged accounts require hardware MFA', currentState: '2 privileged accounts missing MFA (svc_backup, dev-intern)', driftDetectedAt: '2026-02-16T06:00:00Z', severity: 'critical', affectedResources: 2, autoRemediation: false },
  { id: 'PD-002', policyName: 'Password Rotation', domain: 'identity', expectedState: 'Service accounts rotate every 90 days', currentState: 'svc_backup password age: 180 days', driftDetectedAt: '2026-02-16T06:00:00Z', severity: 'high', affectedResources: 1, autoRemediation: true },
  { id: 'PD-003', policyName: 'Cloud Public Access', domain: 'cloud', expectedState: 'No S3 buckets with public ACLs', currentState: 'prod-customer-data has public-read ACL', driftDetectedAt: '2026-02-16T08:18:00Z', severity: 'critical', affectedResources: 1, autoRemediation: true },
  { id: 'PD-004', policyName: 'SSH Bastion Only', domain: 'cloud', expectedState: 'SSH access restricted to bastion subnet', currentState: 'sg-web-public allows SSH from 0.0.0.0/0', driftDetectedAt: '2026-02-15T14:00:00Z', severity: 'high', affectedResources: 1, autoRemediation: false },
  { id: 'PD-005', policyName: 'Dormant Account Cleanup', domain: 'access', expectedState: 'Accounts inactive >90 days auto-disabled', currentState: '4 dormant accounts active beyond threshold', driftDetectedAt: '2026-02-16T06:00:00Z', severity: 'high', affectedResources: 4, autoRemediation: false },
  { id: 'PD-006', policyName: 'Least Privilege IAM', domain: 'cloud', expectedState: 'No wildcard IAM policies in production', currentState: 'dev-intern-role has S3:* on all resources', driftDetectedAt: '2026-02-14T09:00:00Z', severity: 'high', affectedResources: 1, autoRemediation: false },
];

export const riskHeatmap: RiskHeatmapCell[] = [
  { domain: 'Identity', category: 'MFA Coverage', riskScore: 72, openFindings: 2, trend: 'degrading' },
  { domain: 'Identity', category: 'Privileged Accounts', riskScore: 45, openFindings: 4, trend: 'degrading' },
  { domain: 'Identity', category: 'Dormant Accounts', riskScore: 58, openFindings: 4, trend: 'stable' },
  { domain: 'Identity', category: 'Access Reviews', riskScore: 35, openFindings: 4, trend: 'stable' },
  { domain: 'Cloud', category: 'Public Exposure', riskScore: 88, openFindings: 2, trend: 'degrading' },
  { domain: 'Cloud', category: 'IAM Policies', riskScore: 62, openFindings: 2, trend: 'stable' },
  { domain: 'Cloud', category: 'Encryption', riskScore: 55, openFindings: 1, trend: 'improving' },
  { domain: 'Cloud', category: 'Network Security', riskScore: 48, openFindings: 2, trend: 'stable' },
  { domain: 'Access', category: 'Credential Vault', riskScore: 40, openFindings: 1, trend: 'improving' },
  { domain: 'Access', category: 'Session Monitoring', riskScore: 25, openFindings: 0, trend: 'improving' },
  { domain: 'Access', category: 'Policy Compliance', riskScore: 65, openFindings: 6, trend: 'degrading' },
];
