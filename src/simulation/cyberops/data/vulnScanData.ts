// SHADOWXLAB - Vulnerability Management Data
// Realistic scan results, CVEs, CVSS scoring for Apex Global Holdings infrastructure

export interface VulnScanResult {
  id: string;
  cveId: string;
  title: string;
  description: string;
  cvssScore: number;
  cvssVector: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  status: 'open' | 'remediated' | 'accepted_risk' | 'false_positive' | 'in_progress';
  affectedAsset: string;
  assetType: 'server' | 'workstation' | 'network_device' | 'application' | 'cloud_resource' | 'container';
  operatingSystem: string;
  port?: number;
  service?: string;
  discoveredAt: string;
  lastSeen: string;
  exploitAvailable: boolean;
  patchAvailable: boolean;
  mitreTechnique?: string;
  mitreTactic?: string;
  remediationSteps: string[];
  businessImpact: string;
  department: string;
  region: string;
  roleTier: 'L1' | 'L2' | 'L3' | 'CISO';
}

export interface VulnScanProfile {
  id: string;
  name: string;
  type: 'full' | 'quick' | 'compliance' | 'web_app' | 'cloud';
  targets: string;
  lastRun: string;
  duration: string;
  totalFindings: number;
  criticalCount: number;
  highCount: number;
  mediumCount: number;
  lowCount: number;
  status: 'completed' | 'running' | 'scheduled' | 'failed';
  schedule: string;
}

export interface AssetRiskProfile {
  assetId: string;
  hostname: string;
  ip: string;
  riskScore: number;
  vulnCount: number;
  criticalVulns: number;
  department: string;
  lastScanned: string;
  complianceStatus: 'compliant' | 'non_compliant' | 'partial';
}

// --- Scan Profiles ---
export const scanProfiles: VulnScanProfile[] = [
  { id: 'scan-full-infra', name: 'Full Infrastructure Scan', type: 'full', targets: '10.0.0.0/8, 172.16.0.0/12', lastRun: '2024-01-15 02:00', duration: '4h 32m', totalFindings: 847, criticalCount: 12, highCount: 45, mediumCount: 289, lowCount: 501, status: 'completed', schedule: 'Weekly — Sunday 02:00 IST' },
  { id: 'scan-web-apps', name: 'Web Application Scan', type: 'web_app', targets: 'portal.apexglobal.com, api.apexglobal.com', lastRun: '2024-01-14 18:00', duration: '1h 15m', totalFindings: 34, criticalCount: 3, highCount: 8, mediumCount: 15, lowCount: 8, status: 'completed', schedule: 'Daily — 18:00 IST' },
  { id: 'scan-cloud-aws', name: 'Cloud Posture Assessment', type: 'cloud', targets: 'AWS ap-south-1, Azure East Asia', lastRun: '2024-01-15 06:00', duration: '45m', totalFindings: 56, criticalCount: 2, highCount: 11, mediumCount: 28, lowCount: 15, status: 'completed', schedule: 'Daily — 06:00 IST' },
  { id: 'scan-compliance', name: 'PCI-DSS Compliance Scan', type: 'compliance', targets: 'PCI Zone — 172.16.50.0/24', lastRun: '2024-01-14 22:00', duration: '2h 10m', totalFindings: 18, criticalCount: 1, highCount: 4, mediumCount: 9, lowCount: 4, status: 'completed', schedule: 'Bi-Weekly — Saturday 22:00 IST' },
  { id: 'scan-quick', name: 'DMZ Quick Scan', type: 'quick', targets: '203.0.113.0/24', lastRun: '2024-01-15 08:00', duration: '12m', totalFindings: 7, criticalCount: 0, highCount: 2, mediumCount: 3, lowCount: 2, status: 'running', schedule: 'Every 6 hours' },
];

// --- Vulnerability Findings ---
export const vulnFindings: VulnScanResult[] = [
  // Critical
  {
    id: 'vuln-001', cveId: 'CVE-2024-21762', title: 'FortiOS Out-of-Bound Write — Remote Code Execution',
    description: 'A critical out-of-bound write vulnerability in FortiOS SSL VPN allows unauthenticated remote code execution. Actively exploited in the wild by APT groups.',
    cvssScore: 9.8, cvssVector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H', severity: 'critical',
    status: 'open', affectedAsset: 'FW-PERIMETER-01', assetType: 'network_device', operatingSystem: 'FortiOS 7.2.3',
    port: 443, service: 'SSL VPN', discoveredAt: '2024-01-15 02:34', lastSeen: '2024-01-15 08:00',
    exploitAvailable: true, patchAvailable: true, mitreTechnique: 'T1190', mitreTactic: 'Initial Access',
    remediationSteps: ['Upgrade FortiOS to 7.2.7 or later immediately', 'Disable SSL VPN if not critical', 'Monitor VPN logs for exploitation indicators', 'Notify CERT-In within 6 hours if exploited'],
    businessImpact: 'Complete perimeter compromise — attacker gains network-level access to all internal zones', department: 'Network Operations', region: 'APAC', roleTier: 'L3',
  },
  {
    id: 'vuln-002', cveId: 'CVE-2023-44228', title: 'Apache Struts RCE — File Upload Path Traversal',
    description: 'Critical path traversal in Apache Struts file upload allows remote code execution on web application servers processing customer transactions.',
    cvssScore: 9.6, cvssVector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H', severity: 'critical',
    status: 'in_progress', affectedAsset: 'SRV-WEB-01', assetType: 'server', operatingSystem: 'RHEL 8.6',
    port: 8443, service: 'Apache Struts 6.1.2', discoveredAt: '2024-01-14 18:22', lastSeen: '2024-01-15 08:00',
    exploitAvailable: true, patchAvailable: true, mitreTechnique: 'T1190', mitreTactic: 'Initial Access',
    remediationSteps: ['Apply Struts 6.3.0.1 patch to SRV-WEB-01', 'Deploy WAF rule to block path traversal payloads', 'Review web server access logs for exploitation attempts', 'Coordinate with Dev team for deployment window'],
    businessImpact: 'Customer-facing transaction server — compromise exposes PII and financial records under DPDP Act', department: 'Application Services', region: 'APAC', roleTier: 'L2',
  },
  {
    id: 'vuln-003', cveId: 'CVE-2024-3400', title: 'PAN-OS GlobalProtect Command Injection',
    description: 'Unauthenticated command injection in Palo Alto Networks PAN-OS GlobalProtect gateway. Active exploitation confirmed by CISA.',
    cvssScore: 10.0, cvssVector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H', severity: 'critical',
    status: 'open', affectedAsset: 'FW-BRANCH-UAE', assetType: 'network_device', operatingSystem: 'PAN-OS 11.0.2-h1',
    port: 443, service: 'GlobalProtect', discoveredAt: '2024-01-15 06:15', lastSeen: '2024-01-15 08:00',
    exploitAvailable: true, patchAvailable: true, mitreTechnique: 'T1190', mitreTactic: 'Initial Access',
    remediationSteps: ['Apply PAN-OS hotfix immediately', 'Enable Threat Prevention signature 95187', 'Audit GlobalProtect session logs for anomalous connections', 'Engage Palo Alto TAC for IOC sweep'],
    businessImpact: 'UAE branch gateway — full network pivot possible into EMEA financial operations', department: 'Network Security', region: 'EMEA', roleTier: 'L3',
  },
  // High
  {
    id: 'vuln-004', cveId: 'CVE-2024-0012', title: 'Windows Print Spooler Elevation of Privilege',
    description: 'Local privilege escalation via Print Spooler service on domain-joined workstations. Allows standard user to gain SYSTEM.',
    cvssScore: 7.8, cvssVector: 'CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H', severity: 'high',
    status: 'open', affectedAsset: 'WKS-FIN-03', assetType: 'workstation', operatingSystem: 'Windows 11 23H2',
    service: 'Print Spooler', discoveredAt: '2024-01-15 02:45', lastSeen: '2024-01-15 08:00',
    exploitAvailable: true, patchAvailable: true, mitreTechnique: 'T1068', mitreTactic: 'Privilege Escalation',
    remediationSteps: ['Deploy KB5034441 via WSUS', 'Disable Print Spooler on workstations not requiring printing', 'Monitor for PrintNightmare-style exploitation via EDR'],
    businessImpact: 'Finance workstation — privilege escalation enables credential theft and lateral movement', department: 'Finance', region: 'APAC', roleTier: 'L1',
  },
  {
    id: 'vuln-005', cveId: 'CVE-2023-46747', title: 'F5 BIG-IP Configuration Utility Authentication Bypass',
    description: 'Authentication bypass on F5 BIG-IP configuration utility allows unauthenticated access to management plane.',
    cvssScore: 8.1, cvssVector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N', severity: 'high',
    status: 'remediated', affectedAsset: 'LB-PROD-01', assetType: 'network_device', operatingSystem: 'BIG-IP 17.1.0',
    port: 443, service: 'Configuration Utility', discoveredAt: '2024-01-10 14:00', lastSeen: '2024-01-10 14:00',
    exploitAvailable: true, patchAvailable: true, mitreTechnique: 'T1190', mitreTactic: 'Initial Access',
    remediationSteps: ['Patched to BIG-IP 17.1.1 on 2024-01-11', 'Management interface restricted to jump host only', 'Audit logs reviewed — no exploitation detected'],
    businessImpact: 'Load balancer for production services — management compromise could redirect all traffic', department: 'Infrastructure', region: 'APAC', roleTier: 'L2',
  },
  {
    id: 'vuln-006', cveId: 'CVE-2024-23897', title: 'Jenkins CLI Arbitrary File Read',
    description: 'Unauthenticated file read via Jenkins CLI allows extraction of build secrets, SSH keys, and deployment credentials.',
    cvssScore: 7.5, cvssVector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N', severity: 'high',
    status: 'open', affectedAsset: 'SRV-CI-01', assetType: 'server', operatingSystem: 'Ubuntu 22.04',
    port: 8080, service: 'Jenkins 2.426.2', discoveredAt: '2024-01-14 06:00', lastSeen: '2024-01-15 08:00',
    exploitAvailable: true, patchAvailable: true, mitreTechnique: 'T1552', mitreTactic: 'Credential Access',
    remediationSteps: ['Upgrade Jenkins to 2.442 LTS', 'Rotate all credentials stored in Jenkins credential store', 'Restrict CLI access via firewall rules', 'Audit build logs for credential extraction'],
    businessImpact: 'CI/CD pipeline server — secret extraction compromises entire deployment chain', department: 'DevOps', region: 'APAC', roleTier: 'L2',
  },
  {
    id: 'vuln-007', cveId: 'CVE-2023-42793', title: 'JetBrains TeamCity Authentication Bypass',
    description: 'Critical authentication bypass in TeamCity on-premise allows admin account creation. Active ransomware group exploitation.',
    cvssScore: 8.8, cvssVector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H', severity: 'high',
    status: 'accepted_risk', affectedAsset: 'SRV-BUILD-02', assetType: 'server', operatingSystem: 'Windows Server 2022',
    port: 8111, service: 'TeamCity 2023.05.4', discoveredAt: '2023-12-01 10:00', lastSeen: '2024-01-15 08:00',
    exploitAvailable: true, patchAvailable: true, mitreTechnique: 'T1190', mitreTactic: 'Initial Access',
    remediationSteps: ['Risk accepted: migration to cloud CI/CD planned for Q2', 'Network segmentation applied — accessible only from DevOps VLAN', 'Enhanced monitoring via EDR and SIEM correlation rule'],
    businessImpact: 'Build server — supply chain compromise potential. Risk accepted with compensating controls.', department: 'DevOps', region: 'APAC', roleTier: 'L3',
  },
  // Medium
  {
    id: 'vuln-008', cveId: 'CVE-2024-0056', title: 'Microsoft SQL Server TLS Downgrade',
    description: 'TLS certificate validation bypass in SQL Server client allows man-in-the-middle attacks on database connections.',
    cvssScore: 6.5, cvssVector: 'CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:L/A:N', severity: 'medium',
    status: 'open', affectedAsset: 'DB-FIN-PRIMARY', assetType: 'server', operatingSystem: 'Windows Server 2019',
    port: 1433, service: 'SQL Server 2019', discoveredAt: '2024-01-15 02:50', lastSeen: '2024-01-15 08:00',
    exploitAvailable: false, patchAvailable: true, mitreTechnique: 'T1557', mitreTactic: 'Collection',
    remediationSteps: ['Apply January 2024 CU for SQL Server 2019', 'Enforce TLS 1.3 for all database connections', 'Verify certificate pinning on application connection strings'],
    businessImpact: 'Financial database — MitM could intercept transaction data in transit', department: 'Database Administration', region: 'APAC', roleTier: 'L1',
  },
  {
    id: 'vuln-009', cveId: 'CVE-2023-48795', title: 'OpenSSH Terrapin Attack — Prefix Truncation',
    description: 'SSH protocol vulnerability allows prefix truncation of encrypted packets, downgrading connection security.',
    cvssScore: 5.9, cvssVector: 'CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:H/A:N', severity: 'medium',
    status: 'open', affectedAsset: 'SRV-JUMP-01', assetType: 'server', operatingSystem: 'Ubuntu 22.04',
    port: 22, service: 'OpenSSH 9.3', discoveredAt: '2024-01-15 02:55', lastSeen: '2024-01-15 08:00',
    exploitAvailable: false, patchAvailable: true, mitreTechnique: 'T1557', mitreTactic: 'Credential Access',
    remediationSteps: ['Upgrade OpenSSH to 9.6 or later', 'Disable vulnerable ciphers (chacha20-poly1305)', 'Add strict key exchange extension support'],
    businessImpact: 'Jump server — central access point for all administrative SSH sessions', department: 'Infrastructure', region: 'APAC', roleTier: 'L1',
  },
  {
    id: 'vuln-010', cveId: 'CVE-2024-20698', title: 'Windows Kernel Elevation of Privilege',
    description: 'Local kernel vulnerability allows unprivileged process to escalate to SYSTEM on domain controllers.',
    cvssScore: 7.0, cvssVector: 'CVSS:3.1/AV:L/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:H', severity: 'medium',
    status: 'in_progress', affectedAsset: 'DC-PRIMARY', assetType: 'server', operatingSystem: 'Windows Server 2022',
    service: 'Windows Kernel', discoveredAt: '2024-01-15 02:40', lastSeen: '2024-01-15 08:00',
    exploitAvailable: false, patchAvailable: true, mitreTechnique: 'T1068', mitreTactic: 'Privilege Escalation',
    remediationSteps: ['Schedule KB5034439 deployment during maintenance window', 'Monitor DC for unusual process creation events', 'Verify Credential Guard is enabled'],
    businessImpact: 'Primary domain controller — kernel exploit enables full domain compromise', department: 'Identity & Access', region: 'APAC', roleTier: 'L2',
  },
  // Low / Info
  {
    id: 'vuln-011', cveId: 'CVE-2023-5678', title: 'OpenSSL Certificate Length Verification',
    description: 'Processing malformed certificate chains may cause excessive resource consumption.',
    cvssScore: 3.7, cvssVector: 'CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:N/A:L', severity: 'low',
    status: 'open', affectedAsset: 'SRV-PROXY-02', assetType: 'server', operatingSystem: 'CentOS 8',
    port: 443, service: 'OpenSSL 3.0.10', discoveredAt: '2024-01-15 03:00', lastSeen: '2024-01-15 08:00',
    exploitAvailable: false, patchAvailable: true, mitreTechnique: 'T1499', mitreTactic: 'Impact',
    remediationSteps: ['Update OpenSSL to 3.0.13 in next maintenance cycle', 'Low priority — no confidentiality or integrity impact'],
    businessImpact: 'Reverse proxy — DoS potential only, low organizational risk', department: 'Infrastructure', region: 'APAC', roleTier: 'L1',
  },
  {
    id: 'vuln-012', cveId: 'N/A', title: 'SMBv1 Protocol Enabled',
    description: 'Legacy SMBv1 protocol detected on file server. Known attack vector for EternalBlue and WannaCry.',
    cvssScore: 5.5, cvssVector: 'CVSS:3.1/AV:A/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:L', severity: 'medium',
    status: 'open', affectedAsset: 'SRV-FILE-LEGACY', assetType: 'server', operatingSystem: 'Windows Server 2012 R2',
    port: 445, service: 'SMBv1', discoveredAt: '2024-01-15 03:05', lastSeen: '2024-01-15 08:00',
    exploitAvailable: true, patchAvailable: false, mitreTechnique: 'T1210', mitreTactic: 'Lateral Movement',
    remediationSteps: ['Disable SMBv1 via PowerShell: Set-SmbServerConfiguration -EnableSMB1Protocol $false', 'Plan migration off Windows Server 2012 R2 (EOL)', 'Network segment legacy file server to isolated VLAN'],
    businessImpact: 'Legacy file server — lateral movement vector if any workstation is compromised', department: 'IT Operations', region: 'APAC', roleTier: 'L1',
  },
];

// --- Asset Risk Profiles ---
export const assetRiskProfiles: AssetRiskProfile[] = [
  { assetId: 'a-001', hostname: 'FW-PERIMETER-01', ip: '10.0.0.1', riskScore: 98, vulnCount: 3, criticalVulns: 1, department: 'Network Operations', lastScanned: '2024-01-15 08:00', complianceStatus: 'non_compliant' },
  { assetId: 'a-002', hostname: 'SRV-WEB-01', ip: '10.10.20.5', riskScore: 92, vulnCount: 5, criticalVulns: 1, department: 'Application Services', lastScanned: '2024-01-15 08:00', complianceStatus: 'non_compliant' },
  { assetId: 'a-003', hostname: 'DC-PRIMARY', ip: '10.0.1.10', riskScore: 78, vulnCount: 2, criticalVulns: 0, department: 'Identity & Access', lastScanned: '2024-01-15 08:00', complianceStatus: 'partial' },
  { assetId: 'a-004', hostname: 'SRV-CI-01', ip: '10.10.30.15', riskScore: 74, vulnCount: 2, criticalVulns: 0, department: 'DevOps', lastScanned: '2024-01-15 08:00', complianceStatus: 'non_compliant' },
  { assetId: 'a-005', hostname: 'DB-FIN-PRIMARY', ip: '10.10.50.10', riskScore: 65, vulnCount: 1, criticalVulns: 0, department: 'Database Administration', lastScanned: '2024-01-15 08:00', complianceStatus: 'partial' },
  { assetId: 'a-006', hostname: 'FW-BRANCH-UAE', ip: '172.16.1.1', riskScore: 100, vulnCount: 1, criticalVulns: 1, department: 'Network Security', lastScanned: '2024-01-15 08:00', complianceStatus: 'non_compliant' },
  { assetId: 'a-007', hostname: 'SRV-FILE-LEGACY', ip: '10.10.40.20', riskScore: 55, vulnCount: 1, criticalVulns: 0, department: 'IT Operations', lastScanned: '2024-01-15 08:00', complianceStatus: 'non_compliant' },
  { assetId: 'a-008', hostname: 'LB-PROD-01', ip: '10.0.2.5', riskScore: 10, vulnCount: 0, criticalVulns: 0, department: 'Infrastructure', lastScanned: '2024-01-15 08:00', complianceStatus: 'compliant' },
];

// --- CVSS Severity Helpers ---
export const getCvssSeverityColor = (score: number): string => {
  if (score >= 9.0) return 'text-destructive';
  if (score >= 7.0) return 'text-amber-400';
  if (score >= 4.0) return 'text-yellow-500';
  return 'text-muted-foreground';
};

export const getCvssSeverityBg = (score: number): string => {
  if (score >= 9.0) return 'bg-destructive/10 border-destructive/30';
  if (score >= 7.0) return 'bg-amber-500/10 border-amber-500/30';
  if (score >= 4.0) return 'bg-yellow-500/10 border-yellow-500/30';
  return 'bg-muted/30 border-border/30';
};
