// ================================================================
// SOC L1 – Module 4: Threats, Vulnerabilities & Risk
// Data: Risk register, controls, vulnerability findings
// ================================================================

export interface RiskEntry {
  id: string;
  title: string;
  category: 'threat' | 'vulnerability' | 'risk';
  severity: 'critical' | 'high' | 'medium' | 'low';
  likelihood: number; // 1-5
  impact: number; // 1-5
  riskScore: number;
  affectedAssets: string[];
  currentControls: string[];
  controlEffectiveness: 'effective' | 'partial' | 'ineffective' | 'none';
  status: 'open' | 'mitigated' | 'accepted' | 'transferred';
  description: string;
  recommendation: string;
}

export interface SecurityControl {
  id: string;
  name: string;
  framework: 'NIST CSF' | 'ISO 27001' | 'CIS Controls';
  category: 'preventive' | 'detective' | 'corrective' | 'deterrent';
  function: 'Identify' | 'Protect' | 'Detect' | 'Respond' | 'Recover';
  implemented: boolean;
  maturityLevel: 1 | 2 | 3 | 4 | 5;
  description: string;
  relatedAssets: string[];
  gaps: string[];
}

export interface VulnerabilityFinding {
  id: string;
  cve: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  cvssScore: number;
  affectedHost: string;
  affectedSoftware: string;
  discoveredDate: string;
  patchAvailable: boolean;
  exploitAvailable: boolean;
  description: string;
  remediation: string;
  status: 'open' | 'patched' | 'mitigated' | 'accepted';
}

export const RISK_REGISTER: RiskEntry[] = [
  {
    id: 'RSK-001', title: 'Unpatched Domain Controller', category: 'vulnerability', severity: 'critical',
    likelihood: 4, impact: 5, riskScore: 20,
    affectedAssets: ['DC-PRIMARY'], currentControls: ['Network segmentation', 'EDR monitoring'],
    controlEffectiveness: 'partial', status: 'open',
    description: 'Domain controller is 23 days overdue for critical security patches. Active Directory is the authentication backbone — compromise means full domain takeover.',
    recommendation: 'Emergency patch window within 48 hours. Implement compensating controls: enhanced monitoring, restrict admin access, enable credential guard.',
  },
  {
    id: 'RSK-002', title: 'Phishing Campaign Targeting Finance', category: 'threat', severity: 'high',
    likelihood: 5, impact: 4, riskScore: 20,
    affectedAssets: ['FIN-WS-07', 'FIN-WS-08', 'FIN-WS-09'], currentControls: ['Email gateway filtering', 'Security awareness training', 'MFA'],
    controlEffectiveness: 'partial', status: 'open',
    description: 'Threat intelligence reports an active phishing campaign targeting financial institutions. Finance team handles wire transfers and has access to sensitive financial data.',
    recommendation: 'Increase email filtering sensitivity. Send targeted awareness alert to Finance team. Verify MFA is enforced for all financial applications.',
  },
  {
    id: 'RSK-003', title: 'Guest Network Segmentation Bypass', category: 'vulnerability', severity: 'high',
    likelihood: 3, impact: 4, riskScore: 12,
    affectedAssets: ['GUEST-WS-01', 'Network Infrastructure'], currentControls: ['Firewall rules', 'VLAN isolation'],
    controlEffectiveness: 'effective', status: 'mitigated',
    description: 'Guest network devices were previously able to reach server VLAN. Firewall rule FW-003 now blocks this traffic. However, wireless controller misconfiguration could re-expose this path.',
    recommendation: 'Quarterly review of wireless controller ACLs. Automated testing of guest-to-server isolation.',
  },
  {
    id: 'RSK-004', title: 'Inactive EDR Agent on Mail Gateway', category: 'vulnerability', severity: 'high',
    likelihood: 3, impact: 5, riskScore: 15,
    affectedAssets: ['MAIL-GW-01'], currentControls: ['Network monitoring', 'Email filtering'],
    controlEffectiveness: 'partial', status: 'open',
    description: 'CrowdStrike Falcon agent on mail gateway is outdated (45 days behind). Mail servers are high-value targets — compromised email enables phishing, BEC, and data exfiltration.',
    recommendation: 'Immediate EDR agent update. Verify agent health monitoring alerts are properly configured.',
  },
  {
    id: 'RSK-005', title: 'Ransomware Impact on Production Database', category: 'risk', severity: 'critical',
    likelihood: 3, impact: 5, riskScore: 15,
    affectedAssets: ['DB-PROD-01'], currentControls: ['Backup system', 'Network segmentation', 'EDR', 'Access controls'],
    controlEffectiveness: 'effective', status: 'accepted',
    description: 'If ransomware encrypts the production database, all customer-facing services stop. Recovery requires database restore from backup (estimated 4-8 hours downtime). Financial impact: $50K-$200K per hour.',
    recommendation: 'Accepted risk with compensating controls. Quarterly backup restore testing. Immutable backup copies. Database activity monitoring.',
  },
  {
    id: 'RSK-006', title: 'Insider Threat — Privileged Access Abuse', category: 'threat', severity: 'medium',
    likelihood: 2, impact: 4, riskScore: 8,
    affectedAssets: ['All systems'], currentControls: ['PAM solution', 'Audit logging', 'Background checks'],
    controlEffectiveness: 'effective', status: 'mitigated',
    description: 'Employees with administrative access could abuse privileges for data theft or sabotage. Low likelihood due to controls but high impact if it occurs.',
    recommendation: 'Maintain PAM controls. Review admin access quarterly. Monitor for anomalous admin behavior patterns.',
  },
];

export const SECURITY_CONTROLS: SecurityControl[] = [
  { id: 'CTL-001', name: 'Asset Inventory Management', framework: 'CIS Controls', category: 'preventive', function: 'Identify', implemented: true, maturityLevel: 3, description: 'Maintain an accurate inventory of all enterprise assets', relatedAssets: ['All endpoints', 'Network devices'], gaps: ['IoT devices not fully inventoried', 'Shadow IT discovery incomplete'] },
  { id: 'CTL-002', name: 'Endpoint Detection & Response', framework: 'NIST CSF', category: 'detective', function: 'Detect', implemented: true, maturityLevel: 4, description: 'Deploy EDR sensors on all managed endpoints for behavioral detection', relatedAssets: ['All workstations', 'All servers'], gaps: ['MAIL-GW-01 agent outdated', 'GUEST-WS-01 has no agent'] },
  { id: 'CTL-003', name: 'Network Segmentation', framework: 'ISO 27001', category: 'preventive', function: 'Protect', implemented: true, maturityLevel: 3, description: 'Isolate network zones to limit lateral movement', relatedAssets: ['Firewalls', 'Switches', 'VLANs'], gaps: ['Wireless controller ACL review overdue'] },
  { id: 'CTL-004', name: 'Multi-Factor Authentication', framework: 'CIS Controls', category: 'preventive', function: 'Protect', implemented: true, maturityLevel: 4, description: 'Require MFA for all privileged access and remote connections', relatedAssets: ['Identity Provider', 'VPN', 'Cloud services'], gaps: ['Legacy applications may not support MFA'] },
  { id: 'CTL-005', name: 'Security Information & Event Management', framework: 'NIST CSF', category: 'detective', function: 'Detect', implemented: true, maturityLevel: 3, description: 'Centralized log collection, correlation, and alerting', relatedAssets: ['SIEM platform', 'All log sources'], gaps: ['Guest network logs not collected', 'Some cloud service logs missing'] },
  { id: 'CTL-006', name: 'Incident Response Plan', framework: 'NIST CSF', category: 'corrective', function: 'Respond', implemented: true, maturityLevel: 3, description: 'Documented IR procedures with defined roles and communication plans', relatedAssets: ['SOC team', 'Management'], gaps: ['Plan not tested in 6 months', 'Communication tree needs update'] },
  { id: 'CTL-007', name: 'Vulnerability Management', framework: 'CIS Controls', category: 'preventive', function: 'Identify', implemented: true, maturityLevel: 2, description: 'Regular vulnerability scanning and patch management', relatedAssets: ['All endpoints', 'Network devices'], gaps: ['Patch cycle exceeds 30-day SLA for some servers', 'No automated patching for Linux servers'] },
  { id: 'CTL-008', name: 'Backup & Recovery', framework: 'ISO 27001', category: 'corrective', function: 'Recover', implemented: true, maturityLevel: 3, description: 'Regular backups with tested restore procedures', relatedAssets: ['DB-PROD-01', 'File servers', 'Email'], gaps: ['Backup restore test last performed 4 months ago'] },
];

export const VULNERABILITY_FINDINGS: VulnerabilityFinding[] = [
  { id: 'VLN-001', cve: 'CVE-2025-21298', title: 'Windows OLE Remote Code Execution', severity: 'critical', cvssScore: 9.8, affectedHost: 'DC-PRIMARY', affectedSoftware: 'Windows Server 2022', discoveredDate: '2026-02-15', patchAvailable: true, exploitAvailable: true, description: 'Remote code execution via specially crafted OLE object in email or document. No user interaction required for exploitation via network.', remediation: 'Apply KB5034127 immediately. Restrict inbound SMB access as compensating control.', status: 'open' },
  { id: 'VLN-002', cve: 'CVE-2025-0282', title: 'Ivanti Connect Secure Buffer Overflow', severity: 'critical', cvssScore: 9.0, affectedHost: 'VPN-GW-01', affectedSoftware: 'Ivanti Connect Secure 22.7R2', discoveredDate: '2026-01-08', patchAvailable: true, exploitAvailable: true, description: 'Stack-based buffer overflow allows unauthenticated remote code execution on VPN gateway.', remediation: 'Upgrade to 22.7R2.5 or later. Run Integrity Checker Tool to verify no compromise occurred.', status: 'patched' },
  { id: 'VLN-003', cve: 'CVE-2024-3400', title: 'PAN-OS Command Injection', severity: 'critical', cvssScore: 10.0, affectedHost: 'FW-PERIMETER', affectedSoftware: 'PAN-OS 11.1.2', discoveredDate: '2026-02-20', patchAvailable: true, exploitAvailable: true, description: 'Unauthenticated command injection in GlobalProtect gateway. Actively exploited in the wild.', remediation: 'Apply PAN-OS hotfix immediately. Review GlobalProtect logs for exploitation indicators.', status: 'patched' },
  { id: 'VLN-004', cve: 'CVE-2025-23419', title: 'PostgreSQL Privilege Escalation', severity: 'high', cvssScore: 7.5, affectedHost: 'DB-PROD-01', affectedSoftware: 'PostgreSQL 16.1', discoveredDate: '2026-03-01', patchAvailable: true, exploitAvailable: false, description: 'Authenticated user can escalate privileges to superuser via crafted SQL function.', remediation: 'Upgrade to PostgreSQL 16.2. Review database user privileges for over-permissioned accounts.', status: 'open' },
  { id: 'VLN-005', cve: 'CVE-2024-49113', title: 'Windows LDAP Denial of Service', severity: 'high', cvssScore: 7.5, affectedHost: 'DC-PRIMARY', affectedSoftware: 'Windows Server 2022', discoveredDate: '2026-02-15', patchAvailable: true, exploitAvailable: false, description: 'LDAP service crash via malformed request. Could cause authentication outage across the enterprise.', remediation: 'Apply cumulative update. Monitor LDAP service availability.', status: 'open' },
  { id: 'VLN-006', cve: 'CVE-2025-21311', title: 'Exchange Server SSRF', severity: 'medium', cvssScore: 6.5, affectedHost: 'MAIL-GW-01', affectedSoftware: 'Exchange Server 2019 CU14', discoveredDate: '2026-01-30', patchAvailable: true, exploitAvailable: false, description: 'Server-side request forgery allows authenticated attacker to access internal resources through Exchange.', remediation: 'Apply Exchange CU15. Restrict Exchange server network access to required services only.', status: 'open' },
];

export const MODULE4_KB_TOPICS = [
  {
    title: 'Threats, Vulnerabilities & Risk — The CIA Foundation',
    what: 'Threats are potential attack sources (hackers, malware, insiders). Vulnerabilities are weaknesses in systems (unpatched software, misconfigurations). Risk is the probability and impact of a threat exploiting a vulnerability. The CIA triad (Confidentiality, Integrity, Availability) defines what we protect.',
    why: 'SOC analysts must think in risk terms, not just alerts. An alert on a low-risk, fully-controlled system has different priority than the same alert on an unpatched domain controller. Risk context drives triage decisions — without it, analysts waste time on low-impact alerts.',
    who: 'SOC analysts assess risk during triage. Risk managers maintain risk registers. Vulnerability teams identify and remediate weaknesses. Threat intelligence teams track adversary capabilities.',
    when: 'Risk assessment is continuous. SOC analysts evaluate risk context during every alert triage. Formal risk assessments occur quarterly. Vulnerability scans run weekly or continuously.',
    where: 'Risk exists across the entire enterprise: endpoints, network, applications, cloud, people. The risk register centralizes all identified risks. SIEM and vulnerability scanners feed risk data.',
    how: 'Identify assets → Identify threats to each asset → Identify vulnerabilities in each asset → Calculate risk (likelihood × impact) → Apply controls to reduce risk → Accept, mitigate, transfer, or avoid remaining risk.',
  },
  {
    title: 'Vulnerability Management & Prioritization',
    what: 'Vulnerability management is the continuous process of discovering, classifying, prioritizing, and remediating security weaknesses. Not all vulnerabilities are equal — prioritization considers CVSS score, exploit availability, asset criticality, and exposure.',
    why: 'Organizations have thousands of vulnerabilities. Patching everything simultaneously is impossible. SOC analysts must understand which vulnerabilities matter most — a critical CVE with a public exploit on an internet-facing server demands immediate action vs. a medium CVE on an isolated test system.',
    who: 'Vulnerability management teams run scans and coordinate patching. SOC analysts correlate vulnerability data with active threats. System administrators apply patches.',
    when: 'Vulnerability scans: weekly or continuous. Patch cycles: monthly (regular), immediate (critical). SOC analysts reference vulnerability data during incident investigation to understand exposure.',
    where: 'Vulnerability scanners assess all managed assets. Results are tracked in vulnerability management platforms and integrated into SIEM for correlation.',
    how: 'Scan assets → Prioritize by CVSS + exploit availability + asset criticality → Schedule remediation → Verify patches → Re-scan to confirm closure → Track metrics (mean time to remediate, open vulnerability count).',
  },
  {
    title: 'Security Controls & Framework Mapping',
    what: 'Security controls are safeguards (technical, administrative, physical) that reduce risk. Frameworks (NIST CSF, ISO 27001, CIS Controls) organize controls into categories. Each control maps to a security function: Identify, Protect, Detect, Respond, Recover.',
    why: 'Controls are the SOC\'s defensive toolkit. When an analyst investigates an alert, they must know: What controls should have prevented this? Did they fail? Why? Understanding control effectiveness helps analysts assess severity and recommend improvements.',
    who: 'Security architects design control frameworks. SOC analysts verify control effectiveness during investigations. GRC teams audit control compliance. Management approves control investments.',
    when: 'Controls operate continuously. Effectiveness is evaluated during incident post-mortems, compliance audits, and security assessments. SOC analysts assess controls during every investigation.',
    where: 'Controls exist at every layer: network (firewalls, IDS), endpoint (EDR, AV), identity (MFA, PAM), application (WAF, input validation), and process (IR plans, awareness training).',
    how: 'Map assets to threats → Identify required controls → Implement controls → Measure effectiveness → Identify gaps → Prioritize improvements based on risk reduction value.',
  },
  {
    title: 'Risk Register & SOC-Driven Risk Communication',
    what: 'A risk register is a centralized document tracking all identified risks, their likelihood, impact, controls, and status. SOC analysts contribute to the risk register by identifying new risks during investigations and validating existing risk assessments.',
    why: 'The risk register connects SOC operations to business decisions. When the SOC identifies that EDR is outdated on the mail gateway, that becomes a documented risk with business impact. Risk registers translate technical findings into language executives understand.',
    who: 'Risk managers own the risk register. SOC analysts identify and report new risks. CISOs present risk status to the board. Business units own the acceptance of residual risks.',
    when: 'Risk register is updated after every significant incident, vulnerability discovery, or control change. Formal reviews occur quarterly. SOC analysts reference it during triage for context.',
    where: 'The risk register is typically maintained in a GRC platform integrated with SIEM and vulnerability management data for automated updates.',
    how: 'Discover risk (via incident, scan, or assessment) → Document in register (title, severity, likelihood, impact, controls) → Assign owner → Define treatment (mitigate, accept, transfer, avoid) → Track remediation → Review periodically.',
  },
];
