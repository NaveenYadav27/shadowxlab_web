export interface PacketCapture {
  id: string;
  timestamp: string;
  srcIP: string;
  dstIP: string;
  srcPort: number;
  dstPort: number;
  protocol: string;
  length: number;
  flags?: string;
  info: string;
  isSuspicious: boolean;
}

export interface NetworkFlow {
  id: string;
  srcIP: string;
  dstIP: string;
  protocol: string;
  bytes: number;
  packets: number;
  duration: string;
  startTime: string;
  application: string;
  risk: 'none' | 'low' | 'medium' | 'high';
}

export const packetCaptures: PacketCapture[] = [
  { id: 'PKT-001', timestamp: '2026-02-16T08:12:33.001Z', srcIP: '203.0.113.45', dstIP: '10.0.1.50', srcPort: 54321, dstPort: 443, protocol: 'TCP', length: 74, flags: 'SYN', info: 'Connection attempt from Tor exit node', isSuspicious: true },
  { id: 'PKT-002', timestamp: '2026-02-16T08:12:33.002Z', srcIP: '10.0.1.50', dstIP: '203.0.113.45', srcPort: 443, dstPort: 54321, protocol: 'TCP', length: 54, flags: 'RST,ACK', info: 'Connection reset by firewall', isSuspicious: false },
  { id: 'PKT-003', timestamp: '2026-02-16T08:13:15.100Z', srcIP: '10.0.2.100', dstIP: '10.0.1.5', srcPort: 49152, dstPort: 445, protocol: 'SMB', length: 256, info: 'SMB2 Session Setup from finance workstation', isSuspicious: true },
  { id: 'PKT-004', timestamp: '2026-02-16T08:14:00.050Z', srcIP: '10.0.2.100', dstIP: '45.33.32.156', srcPort: 49153, dstPort: 443, protocol: 'TLS', length: 2516582, info: 'Large TLS payload to uncategorized domain', isSuspicious: true },
  { id: 'PKT-005', timestamp: '2026-02-16T08:14:22.200Z', srcIP: '10.0.2.100', dstIP: '8.8.8.8', srcPort: 51234, dstPort: 53, protocol: 'DNS', length: 128, info: 'A record query: update-service-cdn.xyz', isSuspicious: true },
  { id: 'PKT-006', timestamp: '2026-02-16T08:15:00.000Z', srcIP: '10.0.3.10', dstIP: '10.0.1.50', srcPort: 33456, dstPort: 22, protocol: 'SSH', length: 512, info: 'SSH key exchange - scheduled backup', isSuspicious: false },
  { id: 'PKT-007', timestamp: '2026-02-16T08:16:45.100Z', srcIP: '198.51.100.78', dstIP: '10.0.1.80', srcPort: 52341, dstPort: 443, protocol: 'HTTP', length: 1024, info: "GET /api/users?id=' OR 1=1--", isSuspicious: true },
  { id: 'PKT-008', timestamp: '2026-02-16T08:17:10.000Z', srcIP: '192.0.2.55', dstIP: '10.0.1.30', srcPort: 25, dstPort: 25, protocol: 'SMTP', length: 45678, info: 'Email with .xlsm attachment from legit-corp.biz', isSuspicious: true },
  { id: 'PKT-009', timestamp: '2026-02-16T08:18:30.000Z', srcIP: '10.0.2.55', dstIP: '10.0.2.55', srcPort: 0, dstPort: 0, protocol: 'FILE', length: 847000, info: 'Mass file I/O: 847 files renamed to .encrypted', isSuspicious: true },
  { id: 'PKT-010', timestamp: '2026-02-16T08:19:00.000Z', srcIP: '177.54.32.11', dstIP: '10.0.1.1', srcPort: 60000, dstPort: 500, protocol: 'IKEv2', length: 512, info: 'VPN session establishment from Brazil', isSuspicious: true },
];

export const networkFlows: NetworkFlow[] = [
  { id: 'NF-001', srcIP: '10.0.2.100', dstIP: '45.33.32.156', protocol: 'HTTPS', bytes: 2516582, packets: 1847, duration: '2m 15s', startTime: '2026-02-16T08:13:45Z', application: 'Unknown', risk: 'high' },
  { id: 'NF-002', srcIP: '10.0.1.22', dstIP: '10.0.1.5', protocol: 'Kerberos', bytes: 45678, packets: 120, duration: '30s', startTime: '2026-02-16T08:12:30Z', application: 'Active Directory', risk: 'medium' },
  { id: 'NF-003', srcIP: '172.16.0.10', dstIP: '10.0.1.50', protocol: 'PostgreSQL', bytes: 1234567, packets: 890, duration: '15m', startTime: '2026-02-16T08:05:00Z', application: 'Database', risk: 'none' },
  { id: 'NF-004', srcIP: '198.51.100.78', dstIP: '10.0.1.80', protocol: 'HTTPS', bytes: 89012, packets: 234, duration: '5m', startTime: '2026-02-16T08:12:00Z', application: 'Web Application', risk: 'high' },
  { id: 'NF-005', srcIP: '10.0.3.88', dstIP: '140.82.121.4', protocol: 'HTTPS', bytes: 567890, packets: 456, duration: '1h', startTime: '2026-02-16T07:20:00Z', application: 'GitHub', risk: 'none' },
  { id: 'NF-006', srcIP: '10.0.2.55', dstIP: '10.0.2.55', protocol: 'Local I/O', bytes: 847000000, packets: 0, duration: '45s', startTime: '2026-02-16T08:18:00Z', application: 'File System', risk: 'high' },
];
