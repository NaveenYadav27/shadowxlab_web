export interface FirewallRule {
  id: string;
  name: string;
  action: 'allow' | 'deny' | 'drop' | 'log';
  direction: 'inbound' | 'outbound';
  protocol: 'TCP' | 'UDP' | 'ICMP' | 'ANY';
  sourceZone: string;
  destZone: string;
  sourceIP: string;
  destIP: string;
  port: string;
  enabled: boolean;
  hitCount: number;
  lastHit?: string;
  category: string;
}

export interface FirewallZone {
  id: string;
  name: string;
  type: 'internal' | 'external' | 'dmz' | 'management';
  interfaces: string[];
  subnets: string[];
}

export interface FirewallTrafficLog {
  id: string;
  timestamp: string;
  action: 'ALLOW' | 'DENY' | 'DROP';
  srcIP: string;
  dstIP: string;
  srcPort: number;
  dstPort: number;
  protocol: string;
  rule: string;
  bytes: number;
  zone: string;
}

export const firewallZones: FirewallZone[] = [
  { id: 'z1', name: 'TRUST', type: 'internal', interfaces: ['eth1', 'eth2'], subnets: ['10.0.1.0/24', '10.0.2.0/24', '10.0.3.0/24'] },
  { id: 'z2', name: 'UNTRUST', type: 'external', interfaces: ['eth0'], subnets: ['0.0.0.0/0'] },
  { id: 'z3', name: 'DMZ', type: 'dmz', interfaces: ['eth3'], subnets: ['172.16.0.0/24'] },
  { id: 'z4', name: 'MGMT', type: 'management', interfaces: ['eth4'], subnets: ['192.168.100.0/24'] },
];

export const firewallRules: FirewallRule[] = [
  { id: 'FW-001', name: 'Block Tor Exit Nodes', action: 'drop', direction: 'inbound', protocol: 'ANY', sourceZone: 'UNTRUST', destZone: 'TRUST', sourceIP: 'TOR_EXIT_LIST', destIP: 'any', port: 'any', enabled: true, hitCount: 1247, lastHit: '2026-02-16T08:12:33Z', category: 'Threat Prevention' },
  { id: 'FW-002', name: 'Allow HTTPS Outbound', action: 'allow', direction: 'outbound', protocol: 'TCP', sourceZone: 'TRUST', destZone: 'UNTRUST', sourceIP: '10.0.0.0/8', destIP: 'any', port: '443', enabled: true, hitCount: 458921, lastHit: '2026-02-16T08:20:00Z', category: 'Web Access' },
  { id: 'FW-003', name: 'Allow DNS', action: 'allow', direction: 'outbound', protocol: 'UDP', sourceZone: 'TRUST', destZone: 'UNTRUST', sourceIP: '10.0.0.0/8', destIP: '8.8.8.8,8.8.4.4', port: '53', enabled: true, hitCount: 892341, lastHit: '2026-02-16T08:20:00Z', category: 'DNS' },
  { id: 'FW-004', name: 'Block Known Malware C2', action: 'drop', direction: 'outbound', protocol: 'ANY', sourceZone: 'TRUST', destZone: 'UNTRUST', sourceIP: 'any', destIP: 'THREAT_INTEL_LIST', port: 'any', enabled: true, hitCount: 89, lastHit: '2026-02-16T08:14:05Z', category: 'Threat Prevention' },
  { id: 'FW-005', name: 'DMZ to DB Server', action: 'allow', direction: 'inbound', protocol: 'TCP', sourceZone: 'DMZ', destZone: 'TRUST', sourceIP: '172.16.0.10', destIP: '10.0.1.50', port: '5432', enabled: true, hitCount: 34521, lastHit: '2026-02-16T08:19:00Z', category: 'Application' },
  { id: 'FW-006', name: 'Block Internal SSH from Workstations', action: 'deny', direction: 'inbound', protocol: 'TCP', sourceZone: 'TRUST', destZone: 'TRUST', sourceIP: '10.0.2.0/24', destIP: '10.0.1.0/24', port: '22', enabled: true, hitCount: 156, lastHit: '2026-02-16T07:45:00Z', category: 'Segmentation' },
  { id: 'FW-007', name: 'Allow VPN', action: 'allow', direction: 'inbound', protocol: 'UDP', sourceZone: 'UNTRUST', destZone: 'TRUST', sourceIP: 'any', destIP: '10.0.1.1', port: '500,4500', enabled: true, hitCount: 2341, lastHit: '2026-02-16T08:19:00Z', category: 'Remote Access' },
  { id: 'FW-008', name: 'NAT: Web Server', action: 'allow', direction: 'inbound', protocol: 'TCP', sourceZone: 'UNTRUST', destZone: 'DMZ', sourceIP: 'any', destIP: '172.16.0.10', port: '443', enabled: true, hitCount: 127845, lastHit: '2026-02-16T08:20:00Z', category: 'NAT/PAT' },
  { id: 'FW-009', name: 'Block ICMP from External', action: 'drop', direction: 'inbound', protocol: 'ICMP', sourceZone: 'UNTRUST', destZone: 'ANY', sourceIP: 'any', destIP: 'any', port: 'any', enabled: true, hitCount: 56789, category: 'Reconnaissance Prevention' },
  { id: 'FW-010', name: 'Management Access', action: 'allow', direction: 'inbound', protocol: 'TCP', sourceZone: 'MGMT', destZone: 'ANY', sourceIP: '192.168.100.0/24', destIP: 'any', port: '22,443', enabled: true, hitCount: 890, category: 'Management' },
];

export const firewallTraffic: FirewallTrafficLog[] = [
  { id: 'FT-001', timestamp: '2026-02-16T08:12:33Z', action: 'DROP', srcIP: '203.0.113.45', dstIP: '10.0.1.50', srcPort: 54321, dstPort: 443, protocol: 'TCP', rule: 'FW-001', bytes: 0, zone: 'UNTRUST→TRUST' },
  { id: 'FT-002', timestamp: '2026-02-16T08:14:00Z', action: 'ALLOW', srcIP: '10.0.2.100', dstIP: '45.33.32.156', srcPort: 49152, dstPort: 443, protocol: 'TCP', rule: 'FW-002', bytes: 2516582, zone: 'TRUST→UNTRUST' },
  { id: 'FT-003', timestamp: '2026-02-16T08:14:22Z', action: 'ALLOW', srcIP: '10.0.2.100', dstIP: '8.8.8.8', srcPort: 51234, dstPort: 53, protocol: 'UDP', rule: 'FW-003', bytes: 128, zone: 'TRUST→UNTRUST' },
  { id: 'FT-004', timestamp: '2026-02-16T08:16:45Z', action: 'DROP', srcIP: '198.51.100.78', dstIP: '10.0.1.80', srcPort: 52341, dstPort: 443, protocol: 'TCP', rule: 'FW-008', bytes: 0, zone: 'UNTRUST→DMZ' },
  { id: 'FT-005', timestamp: '2026-02-16T08:18:00Z', action: 'ALLOW', srcIP: '172.16.0.10', dstIP: '10.0.1.50', srcPort: 45678, dstPort: 5432, protocol: 'TCP', rule: 'FW-005', bytes: 4096, zone: 'DMZ→TRUST' },
  { id: 'FT-006', timestamp: '2026-02-16T08:19:00Z', action: 'ALLOW', srcIP: '177.54.32.11', dstIP: '10.0.1.1', srcPort: 60000, dstPort: 500, protocol: 'UDP', rule: 'FW-007', bytes: 512, zone: 'UNTRUST→TRUST' },
  { id: 'FT-007', timestamp: '2026-02-16T08:15:30Z', action: 'DENY', srcIP: '10.0.2.55', dstIP: '10.0.1.50', srcPort: 33456, dstPort: 22, protocol: 'TCP', rule: 'FW-006', bytes: 0, zone: 'TRUST→TRUST' },
  { id: 'FT-008', timestamp: '2026-02-16T08:17:00Z', action: 'DROP', srcIP: '185.100.87.129', dstIP: '10.0.1.80', srcPort: 12345, dstPort: 0, protocol: 'ICMP', rule: 'FW-009', bytes: 0, zone: 'UNTRUST→DMZ' },
];
