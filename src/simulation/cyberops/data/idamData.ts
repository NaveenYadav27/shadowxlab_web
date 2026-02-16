export interface IDAMUser {
  id: string;
  username: string;
  displayName: string;
  email: string;
  department: string;
  role: string;
  status: 'active' | 'locked' | 'disabled' | 'suspended';
  mfaEnabled: boolean;
  mfaType?: string;
  lastLogin?: string;
  loginLocation?: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  groups: string[];
  privileged: boolean;
  passwordAge: number;
  failedAttempts: number;
}

export interface AccessReview {
  id: string;
  userId: string;
  userName: string;
  resource: string;
  permission: string;
  grantedDate: string;
  lastUsed?: string;
  reviewStatus: 'pending' | 'approved' | 'revoked' | 'expired';
  reviewer?: string;
  riskFlag: boolean;
  reason?: string;
}

export const idamUsers: IDAMUser[] = [
  { id: 'U-001', username: 'john.doe', displayName: 'John Doe', email: 'j.doe@company.com', department: 'Finance', role: 'Financial Analyst', status: 'active', mfaEnabled: true, mfaType: 'TOTP', lastLogin: '2026-02-16T08:13:00Z', loginLocation: 'Mumbai, IN', riskLevel: 'critical', groups: ['Finance-Users', 'VPN-Users'], privileged: false, passwordAge: 45, failedAttempts: 0 },
  { id: 'U-002', username: 'svc_backup', displayName: 'Backup Service Account', email: 'svc@company.com', department: 'IT', role: 'Service Account', status: 'locked', mfaEnabled: false, lastLogin: '2026-02-16T08:12:30Z', riskLevel: 'high', groups: ['Service-Accounts', 'Backup-Admins'], privileged: true, passwordAge: 180, failedAttempts: 5 },
  { id: 'U-003', username: 'admin.jones', displayName: 'Sarah Jones', email: 's.jones@company.com', department: 'IT', role: 'IT Administrator', status: 'active', mfaEnabled: true, mfaType: 'Hardware Key', lastLogin: '2026-02-16T08:15:00Z', loginLocation: 'Mumbai, IN', riskLevel: 'low', groups: ['IT-Admins', 'Domain-Admins', 'VPN-Users'], privileged: true, passwordAge: 12, failedAttempts: 0 },
  { id: 'U-004', username: 'm.patel', displayName: 'Meera Patel', email: 'm.patel@company.com', department: 'HR', role: 'HR Manager', status: 'active', mfaEnabled: true, mfaType: 'TOTP', lastLogin: '2026-02-16T08:17:00Z', loginLocation: 'Mumbai, IN', riskLevel: 'high', groups: ['HR-Users', 'PII-Access'], privileged: false, passwordAge: 30, failedAttempts: 0 },
  { id: 'U-005', username: 'a.kumar', displayName: 'Arun Kumar', email: 'a.kumar@company.com', department: 'Engineering', role: 'DevOps Engineer', status: 'active', mfaEnabled: true, mfaType: 'TOTP', lastLogin: '2026-02-16T08:19:00Z', loginLocation: 'São Paulo, BR', riskLevel: 'high', groups: ['Engineering', 'VPN-Users', 'Cloud-Admins'], privileged: true, passwordAge: 60, failedAttempts: 0 },
  { id: 'U-006', username: 'dev-intern', displayName: 'Rahul Dev', email: 'r.dev@company.com', department: 'Engineering', role: 'Intern', status: 'active', mfaEnabled: false, lastLogin: '2026-02-16T08:17:50Z', loginLocation: 'Mumbai, IN', riskLevel: 'high', groups: ['Engineering-Interns'], privileged: false, passwordAge: 5, failedAttempts: 0 },
  { id: 'U-007', username: 'r.sharma', displayName: 'Riya Sharma', email: 'r.sharma@company.com', department: 'Sales', role: 'Sales Executive', status: 'active', mfaEnabled: true, mfaType: 'SMS', lastLogin: '2026-02-16T08:10:00Z', loginLocation: 'Delhi, IN', riskLevel: 'low', groups: ['Sales-Users', 'CRM-Users'], privileged: false, passwordAge: 90, failedAttempts: 0 },
  { id: 'U-008', username: 'ceo.kumar', displayName: 'Vikram Kumar', email: 'v.kumar@company.com', department: 'Executive', role: 'CEO', status: 'active', mfaEnabled: true, mfaType: 'Hardware Key', lastLogin: '2026-02-15T18:00:00Z', loginLocation: 'Mumbai, IN', riskLevel: 'low', groups: ['Executive', 'Board-Access'], privileged: true, passwordAge: 20, failedAttempts: 0 },
];

export const accessReviews: AccessReview[] = [
  { id: 'AR-001', userId: 'U-002', userName: 'svc_backup', resource: 'Domain Admin Group', permission: 'Full Control', grantedDate: '2025-08-15', lastUsed: '2026-02-16T08:12:30Z', reviewStatus: 'pending', riskFlag: true, reason: 'Service account with domain admin privileges — excessive access' },
  { id: 'AR-002', userId: 'U-006', userName: 'dev-intern', resource: 'AWS IAM', permission: 'PutBucketAcl', grantedDate: '2026-01-20', lastUsed: '2026-02-16T08:18:00Z', reviewStatus: 'pending', riskFlag: true, reason: 'Intern with cloud storage write permissions' },
  { id: 'AR-003', userId: 'U-005', userName: 'a.kumar', resource: 'Production Kubernetes', permission: 'cluster-admin', grantedDate: '2025-11-01', lastUsed: '2026-02-15T14:00:00Z', reviewStatus: 'approved', reviewer: 'admin.jones', riskFlag: false },
  { id: 'AR-004', userId: 'U-004', userName: 'm.patel', resource: 'PII Database', permission: 'SELECT, UPDATE', grantedDate: '2025-06-01', lastUsed: '2026-02-16T08:16:00Z', reviewStatus: 'pending', riskFlag: true, reason: 'PII access without recent review' },
  { id: 'AR-005', userId: 'U-001', userName: 'john.doe', resource: 'Financial Reports Share', permission: 'Read/Write', grantedDate: '2025-03-01', lastUsed: '2026-02-16T08:13:00Z', reviewStatus: 'pending', riskFlag: true, reason: 'Compromised account still has financial data access' },
];
