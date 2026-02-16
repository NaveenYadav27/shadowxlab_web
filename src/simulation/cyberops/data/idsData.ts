export interface IDSSignature {
  id: string;
  sid: number;
  name: string;
  category: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  action: 'alert' | 'drop' | 'pass';
  protocol: string;
  enabled: boolean;
  matchCount: number;
  lastMatch?: string;
  description: string;
  references: string[];
}

export interface IDSAlert {
  id: string;
  timestamp: string;
  signatureId: number;
  signatureName: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  srcIP: string;
  dstIP: string;
  srcPort: number;
  dstPort: number;
  protocol: string;
  payload?: string;
  action: 'alerted' | 'blocked';
  category: string;
}

export const idsSignatures: IDSSignature[] = [
  { id: 'SIG-001', sid: 2100498, name: 'SQL Injection Attempt', category: 'Web Application Attack', severity: 'critical', action: 'drop', protocol: 'HTTP', enabled: true, matchCount: 23, lastMatch: '2026-02-16T08:16:45Z', description: 'Detects common SQL injection patterns in HTTP requests', references: ['CVE-2024-1234'] },
  { id: 'SIG-002', sid: 2024897, name: 'Shellshock Exploit', category: 'Exploit', severity: 'critical', action: 'drop', protocol: 'HTTP', enabled: true, matchCount: 5, description: 'Detects Bash Shellshock exploitation attempts via CGI', references: ['CVE-2014-6271'] },
  { id: 'SIG-003', sid: 2019876, name: 'SSH Brute Force', category: 'Brute Force', severity: 'high', action: 'alert', protocol: 'TCP', enabled: true, matchCount: 156, lastMatch: '2026-02-16T08:10:00Z', description: 'Multiple SSH connection attempts from single source', references: [] },
  { id: 'SIG-004', sid: 2103456, name: 'DNS Tunneling', category: 'Exfiltration', severity: 'high', action: 'alert', protocol: 'DNS', enabled: true, matchCount: 3, description: 'Detects unusually long DNS queries indicative of tunneling', references: [] },
  { id: 'SIG-005', sid: 2200100, name: 'Mimikatz Activity', category: 'Credential Access', severity: 'critical', action: 'drop', protocol: 'SMB', enabled: true, matchCount: 0, description: 'Detects Mimikatz credential dumping network signatures', references: [] },
  { id: 'SIG-006', sid: 2200200, name: 'C2 Beacon Pattern', category: 'Command & Control', severity: 'high', action: 'alert', protocol: 'HTTPS', enabled: true, matchCount: 12, lastMatch: '2026-02-16T08:14:00Z', description: 'Detects periodic beaconing behavior to external hosts', references: [] },
  { id: 'SIG-007', sid: 2200300, name: 'Port Scan Detection', category: 'Reconnaissance', severity: 'medium', action: 'alert', protocol: 'TCP', enabled: true, matchCount: 89, lastMatch: '2026-02-16T08:05:00Z', description: 'Detects horizontal or vertical port scanning activity', references: [] },
  { id: 'SIG-008', sid: 2200400, name: 'ICMP Flood', category: 'DoS', severity: 'medium', action: 'drop', protocol: 'ICMP', enabled: true, matchCount: 2, description: 'Detects ICMP flood denial-of-service attempts', references: [] },
];

export const idsAlerts: IDSAlert[] = [
  { id: 'IDS-001', timestamp: '2026-02-16T08:16:45Z', signatureId: 2100498, signatureName: 'SQL Injection Attempt', severity: 'critical', srcIP: '198.51.100.78', dstIP: '10.0.1.80', srcPort: 52341, dstPort: 443, protocol: 'HTTPS', payload: "' OR 1=1; DROP TABLE users; --", action: 'blocked', category: 'Web Application Attack' },
  { id: 'IDS-002', timestamp: '2026-02-16T08:16:47Z', signatureId: 2100498, signatureName: 'SQL Injection Attempt', severity: 'critical', srcIP: '198.51.100.78', dstIP: '10.0.1.80', srcPort: 52342, dstPort: 443, protocol: 'HTTPS', payload: "UNION SELECT username,password FROM admin--", action: 'blocked', category: 'Web Application Attack' },
  { id: 'IDS-003', timestamp: '2026-02-16T08:14:00Z', signatureId: 2200100, signatureName: 'C2 Beacon Pattern', severity: 'high', srcIP: '10.0.2.100', dstIP: '45.33.32.156', srcPort: 49152, dstPort: 443, protocol: 'HTTPS', action: 'alerted', category: 'Command & Control' },
  { id: 'IDS-004', timestamp: '2026-02-16T08:10:00Z', signatureId: 2019876, signatureName: 'SSH Brute Force', severity: 'high', srcIP: '203.0.113.100', dstIP: '10.0.1.50', srcPort: 44567, dstPort: 22, protocol: 'TCP', action: 'alerted', category: 'Brute Force' },
  { id: 'IDS-005', timestamp: '2026-02-16T08:05:00Z', signatureId: 2200300, signatureName: 'Port Scan Detection', severity: 'medium', srcIP: '198.51.100.78', dstIP: '10.0.1.0/24', srcPort: 0, dstPort: 0, protocol: 'TCP', action: 'alerted', category: 'Reconnaissance' },
  { id: 'IDS-006', timestamp: '2026-02-16T08:17:00Z', signatureId: 2200400, signatureName: 'ICMP Flood', severity: 'medium', srcIP: '185.100.87.129', dstIP: '10.0.1.80', srcPort: 0, dstPort: 0, protocol: 'ICMP', action: 'blocked', category: 'DoS' },
];
