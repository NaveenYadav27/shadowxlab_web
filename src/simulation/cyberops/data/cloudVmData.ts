export interface VirtualMachine {
  id: string;
  name: string;
  os: string;
  status: 'running' | 'stopped' | 'suspended' | 'error';
  cpu: { cores: number; usage: number };
  memory: { total: number; used: number };
  disk: { total: number; used: number };
  ip: string;
  uptime: string;
  snapshots: number;
  node: string;
}

export interface CloudResource {
  id: string;
  name: string;
  type: 'ec2' | 's3' | 'rds' | 'lambda' | 'iam_role' | 'security_group' | 'vpc';
  region: string;
  status: 'active' | 'warning' | 'critical' | 'stopped';
  tags: Record<string, string>;
  monthlyCost: number;
  alerts: string[];
}

export interface SecurityGroup {
  id: string;
  name: string;
  vpcId: string;
  rules: { direction: 'inbound' | 'outbound'; protocol: string; port: string; source: string; description: string; risk: 'safe' | 'warning' | 'danger' }[];
}

export interface CICDPipeline {
  id: string;
  name: string;
  repo: string;
  branch: string;
  status: 'success' | 'failed' | 'running' | 'pending';
  lastRun: string;
  duration: string;
  stages: { name: string; status: 'success' | 'failed' | 'running' | 'pending' | 'skipped'; duration: string; logs?: string }[];
  securityFindings: number;
}

export const virtualMachines: VirtualMachine[] = [
  { id: 'VM-001', name: 'dc01.corp.local', os: 'Windows Server 2022', status: 'running', cpu: { cores: 4, usage: 35 }, memory: { total: 8192, used: 5120 }, disk: { total: 100, used: 45 }, ip: '10.0.1.5', uptime: '45d 12h', snapshots: 3, node: 'PVE-01' },
  { id: 'VM-002', name: 'web-app-01', os: 'Ubuntu 22.04', status: 'running', cpu: { cores: 2, usage: 78 }, memory: { total: 4096, used: 3584 }, disk: { total: 50, used: 32 }, ip: '172.16.0.10', uptime: '12d 8h', snapshots: 2, node: 'PVE-01' },
  { id: 'VM-003', name: 'db-primary', os: 'Ubuntu 22.04', status: 'running', cpu: { cores: 8, usage: 45 }, memory: { total: 16384, used: 12288 }, disk: { total: 500, used: 280 }, ip: '10.0.1.50', uptime: '90d 3h', snapshots: 5, node: 'PVE-02' },
  { id: 'VM-004', name: 'mail-server', os: 'Windows Server 2022', status: 'running', cpu: { cores: 4, usage: 22 }, memory: { total: 8192, used: 4096 }, disk: { total: 200, used: 120 }, ip: '10.0.1.30', uptime: '60d 1h', snapshots: 2, node: 'PVE-01' },
  { id: 'VM-005', name: 'siem-collector', os: 'CentOS 8', status: 'running', cpu: { cores: 4, usage: 65 }, memory: { total: 8192, used: 6144 }, disk: { total: 1000, used: 780 }, ip: '10.0.1.100', uptime: '30d 0h', snapshots: 1, node: 'PVE-02' },
  { id: 'VM-006', name: 'honeypot-01', os: 'Debian 12', status: 'running', cpu: { cores: 1, usage: 5 }, memory: { total: 1024, used: 256 }, disk: { total: 20, used: 8 }, ip: '172.16.0.50', uptime: '120d 6h', snapshots: 0, node: 'PVE-02' },
  { id: 'VM-007', name: 'dev-sandbox', os: 'Ubuntu 22.04', status: 'stopped', cpu: { cores: 2, usage: 0 }, memory: { total: 4096, used: 0 }, disk: { total: 50, used: 15 }, ip: '10.0.3.100', uptime: '0d', snapshots: 8, node: 'PVE-01' },
];

export const cloudResources: CloudResource[] = [
  { id: 'CR-001', name: 'prod-customer-data', type: 's3', region: 'ap-south-1', status: 'critical', tags: { env: 'prod', owner: 'data-team' }, monthlyCost: 45, alerts: ['Bucket ACL changed to public-read', 'Contains PII data'] },
  { id: 'CR-002', name: 'web-app-prod', type: 'ec2', region: 'ap-south-1', status: 'active', tags: { env: 'prod', service: 'web' }, monthlyCost: 120, alerts: [] },
  { id: 'CR-003', name: 'rds-primary', type: 'rds', region: 'ap-south-1', status: 'active', tags: { env: 'prod', engine: 'postgres' }, monthlyCost: 200, alerts: [] },
  { id: 'CR-004', name: 'auth-lambda', type: 'lambda', region: 'ap-south-1', status: 'active', tags: { env: 'prod', service: 'auth' }, monthlyCost: 15, alerts: [] },
  { id: 'CR-005', name: 'dev-intern-role', type: 'iam_role', region: 'global', status: 'warning', tags: { env: 'dev' }, monthlyCost: 0, alerts: ['Overprivileged: S3 full access'] },
  { id: 'CR-006', name: 'sg-web-public', type: 'security_group', region: 'ap-south-1', status: 'warning', tags: { env: 'prod' }, monthlyCost: 0, alerts: ['Port 22 open to 0.0.0.0/0'] },
  { id: 'CR-007', name: 'vpc-production', type: 'vpc', region: 'ap-south-1', status: 'active', tags: { env: 'prod' }, monthlyCost: 0, alerts: [] },
];

export const securityGroups: SecurityGroup[] = [
  { id: 'SG-001', name: 'sg-web-public', vpcId: 'vpc-production', rules: [
    { direction: 'inbound', protocol: 'TCP', port: '443', source: '0.0.0.0/0', description: 'HTTPS from anywhere', risk: 'safe' },
    { direction: 'inbound', protocol: 'TCP', port: '80', source: '0.0.0.0/0', description: 'HTTP from anywhere', risk: 'warning' },
    { direction: 'inbound', protocol: 'TCP', port: '22', source: '0.0.0.0/0', description: 'SSH from anywhere', risk: 'danger' },
    { direction: 'outbound', protocol: 'ALL', port: 'ALL', source: '0.0.0.0/0', description: 'All outbound', risk: 'safe' },
  ]},
  { id: 'SG-002', name: 'sg-database', vpcId: 'vpc-production', rules: [
    { direction: 'inbound', protocol: 'TCP', port: '5432', source: 'sg-web-public', description: 'PostgreSQL from web tier', risk: 'safe' },
    { direction: 'inbound', protocol: 'TCP', port: '22', source: '192.168.100.0/24', description: 'SSH from management', risk: 'safe' },
  ]},
];

export const cicdPipelines: CICDPipeline[] = [
  { id: 'PL-001', name: 'web-app-deploy', repo: 'company/web-app', branch: 'main', status: 'failed', lastRun: '2026-02-16T08:00:00Z', duration: '4m 32s', securityFindings: 3,
    stages: [
      { name: 'Build', status: 'success', duration: '1m 15s' },
      { name: 'Unit Tests', status: 'success', duration: '45s' },
      { name: 'SAST Scan', status: 'failed', duration: '1m 30s', logs: 'CRITICAL: SQL injection vulnerability in /api/users (CWE-89)\nHIGH: Hardcoded API key in config.js\nMEDIUM: Missing input validation in form handler' },
      { name: 'Container Build', status: 'skipped', duration: '0s' },
      { name: 'Deploy Staging', status: 'skipped', duration: '0s' },
      { name: 'Deploy Production', status: 'skipped', duration: '0s' },
    ]},
  { id: 'PL-002', name: 'api-service-deploy', repo: 'company/api-service', branch: 'main', status: 'success', lastRun: '2026-02-16T07:30:00Z', duration: '6m 10s', securityFindings: 0,
    stages: [
      { name: 'Build', status: 'success', duration: '2m' },
      { name: 'Unit Tests', status: 'success', duration: '1m' },
      { name: 'SAST Scan', status: 'success', duration: '1m 30s' },
      { name: 'Container Build', status: 'success', duration: '45s' },
      { name: 'Deploy Staging', status: 'success', duration: '30s' },
      { name: 'Deploy Production', status: 'success', duration: '25s' },
    ]},
  { id: 'PL-003', name: 'infra-terraform', repo: 'company/infrastructure', branch: 'main', status: 'running', lastRun: '2026-02-16T08:15:00Z', duration: '2m...', securityFindings: 1,
    stages: [
      { name: 'Terraform Plan', status: 'success', duration: '1m' },
      { name: 'Security Review', status: 'running', duration: '1m...' },
      { name: 'Terraform Apply', status: 'pending', duration: '0s' },
    ]},
];
