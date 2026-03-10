// ================================================================
// SOC L1 – Module 3: Network Communication & Monitoring
// Data: Network flows, firewall rules, packet captures
// ================================================================

export interface NetworkFlow {
  id: string;
  timestamp: string;
  srcIP: string;
  srcPort: number;
  dstIP: string;
  dstPort: number;
  protocol: 'TCP' | 'UDP' | 'ICMP' | 'DNS';
  bytesTransferred: number;
  duration: number;
  action: 'allowed' | 'blocked' | 'flagged';
  srcHostname?: string;
  dstHostname?: string;
  application?: string;
  isSuspicious: boolean;
  suspiciousReason?: string;
  zone: 'internal' | 'dmz' | 'external';
}

export interface FirewallRule {
  id: string;
  name: string;
  priority: number;
  sourceZone: string;
  destZone: string;
  sourceIP: string;
  destIP: string;
  port: string;
  protocol: string;
  action: 'allow' | 'deny' | 'log';
  enabled: boolean;
  hitCount: number;
  description: string;
  riskNote?: string;
}

export interface NetworkSegment {
  id: string;
  name: string;
  vlanId: number;
  subnet: string;
  gateway: string;
  purpose: string;
  securityLevel: 'high' | 'medium' | 'low';
  connectedAssets: number;
  monitoringStatus: 'full' | 'partial' | 'none';
}

export const NETWORK_SEGMENTS: NetworkSegment[] = [
  { id: 'SEG-01', name: 'Server VLAN', vlanId: 10, subnet: '10.10.10.0/24', gateway: '10.10.10.1', purpose: 'Production servers (DC, DB, Mail)', securityLevel: 'high', connectedAssets: 8, monitoringStatus: 'full' },
  { id: 'SEG-02', name: 'Finance VLAN', vlanId: 20, subnet: '10.10.20.0/24', gateway: '10.10.20.1', purpose: 'Finance department workstations', securityLevel: 'high', connectedAssets: 15, monitoringStatus: 'full' },
  { id: 'SEG-03', name: 'HR VLAN', vlanId: 30, subnet: '10.10.30.0/24', gateway: '10.10.30.1', purpose: 'HR department endpoints', securityLevel: 'medium', connectedAssets: 10, monitoringStatus: 'full' },
  { id: 'SEG-04', name: 'Engineering VLAN', vlanId: 40, subnet: '10.10.40.0/24', gateway: '10.10.40.1', purpose: 'Development workstations', securityLevel: 'medium', connectedAssets: 25, monitoringStatus: 'partial' },
  { id: 'SEG-05', name: 'DMZ', vlanId: 50, subnet: '10.10.50.0/24', gateway: '10.10.50.1', purpose: 'Public-facing web servers', securityLevel: 'high', connectedAssets: 4, monitoringStatus: 'full' },
  { id: 'SEG-06', name: 'Guest Network', vlanId: 99, subnet: '10.10.99.0/24', gateway: '10.10.99.1', purpose: 'Guest and visitor Wi-Fi', securityLevel: 'low', connectedAssets: 12, monitoringStatus: 'none' },
  { id: 'SEG-07', name: 'Management VLAN', vlanId: 100, subnet: '10.10.100.0/24', gateway: '10.10.100.1', purpose: 'Network device management interfaces', securityLevel: 'high', connectedAssets: 6, monitoringStatus: 'full' },
];

export const NETWORK_FLOWS: NetworkFlow[] = [
  { id: 'NF-001', timestamp: '2026-03-10T08:15:22Z', srcIP: '10.10.20.107', srcPort: 49152, dstIP: '10.10.10.10', dstPort: 389, protocol: 'TCP', bytesTransferred: 2400, duration: 0.3, action: 'allowed', srcHostname: 'FIN-WS-07', dstHostname: 'DC-PRIMARY', application: 'LDAP', isSuspicious: false, zone: 'internal' },
  { id: 'NF-002', timestamp: '2026-03-10T08:15:45Z', srcIP: '10.10.40.112', srcPort: 52000, dstIP: '142.250.80.46', dstPort: 443, protocol: 'TCP', bytesTransferred: 45000, duration: 12.5, action: 'allowed', srcHostname: 'DEV-WS-12', application: 'HTTPS (Google)', isSuspicious: false, zone: 'external' },
  { id: 'NF-003', timestamp: '2026-03-10T08:16:01Z', srcIP: '10.10.50.11', srcPort: 443, dstIP: '203.0.113.45', dstPort: 49300, protocol: 'TCP', bytesTransferred: 890000, duration: 300, action: 'flagged', srcHostname: 'WEB-PROD-01', application: 'HTTPS outbound', isSuspicious: true, suspiciousReason: 'Web server initiating large outbound HTTPS transfer to unknown external IP — potential data exfiltration.', zone: 'external' },
  { id: 'NF-004', timestamp: '2026-03-10T08:16:30Z', srcIP: '10.10.20.107', srcPort: 49200, dstIP: '185.220.101.34', dstPort: 4444, protocol: 'TCP', bytesTransferred: 1200, duration: 60, action: 'flagged', srcHostname: 'FIN-WS-07', application: 'Unknown', isSuspicious: true, suspiciousReason: 'Finance workstation connecting to known Tor exit node on port 4444 — classic reverse shell indicator.', zone: 'external' },
  { id: 'NF-005', timestamp: '2026-03-10T08:17:00Z', srcIP: '10.10.10.10', srcPort: 88, dstIP: '10.10.20.107', dstPort: 49155, protocol: 'TCP', bytesTransferred: 800, duration: 0.1, action: 'allowed', srcHostname: 'DC-PRIMARY', dstHostname: 'FIN-WS-07', application: 'Kerberos', isSuspicious: false, zone: 'internal' },
  { id: 'NF-006', timestamp: '2026-03-10T08:18:15Z', srcIP: '10.10.99.101', srcPort: 55000, dstIP: '10.10.10.50', dstPort: 5432, protocol: 'TCP', bytesTransferred: 0, duration: 0, action: 'blocked', srcHostname: 'GUEST-WS-01', dstHostname: 'DB-PROD-01', application: 'PostgreSQL', isSuspicious: true, suspiciousReason: 'Guest network device attempting direct database connection to production DB — clear policy violation, possible insider threat.', zone: 'internal' },
  { id: 'NF-007', timestamp: '2026-03-10T08:19:00Z', srcIP: '10.10.30.103', srcPort: 49300, dstIP: '10.10.10.25', dstPort: 443, protocol: 'TCP', bytesTransferred: 15000, duration: 2.1, action: 'allowed', srcHostname: 'HR-LT-03', dstHostname: 'MAIL-GW-01', application: 'Outlook Web', isSuspicious: false, zone: 'internal' },
  { id: 'NF-008', timestamp: '2026-03-10T08:20:30Z', srcIP: '198.51.100.77', srcPort: 12345, dstIP: '10.10.50.11', dstPort: 22, protocol: 'TCP', bytesTransferred: 500, duration: 0.5, action: 'flagged', application: 'SSH', isSuspicious: true, suspiciousReason: 'External IP attempting SSH access to production web server — brute-force attempt from non-whitelisted source.', zone: 'external' },
  { id: 'NF-009', timestamp: '2026-03-10T08:21:00Z', srcIP: '10.10.20.107', srcPort: 137, dstIP: '10.10.20.255', dstPort: 137, protocol: 'UDP', bytesTransferred: 150, duration: 0, action: 'allowed', srcHostname: 'FIN-WS-07', application: 'NetBIOS', isSuspicious: false, zone: 'internal' },
  { id: 'NF-010', timestamp: '2026-03-10T08:22:00Z', srcIP: '10.10.40.112', srcPort: 53000, dstIP: '10.10.10.10', dstPort: 53, protocol: 'UDP', bytesTransferred: 250, duration: 0.05, action: 'allowed', srcHostname: 'DEV-WS-12', dstHostname: 'DC-PRIMARY', application: 'DNS', isSuspicious: false, zone: 'internal' },
];

export const FIREWALL_RULES: FirewallRule[] = [
  { id: 'FW-001', name: 'Allow Internal DNS', priority: 10, sourceZone: 'Internal', destZone: 'Server', sourceIP: '10.10.0.0/16', destIP: '10.10.10.10', port: '53', protocol: 'UDP/TCP', action: 'allow', enabled: true, hitCount: 45230, description: 'Allow all internal hosts to query DNS server' },
  { id: 'FW-002', name: 'Allow HTTPS Outbound', priority: 20, sourceZone: 'Internal', destZone: 'External', sourceIP: '10.10.0.0/16', destIP: 'any', port: '443', protocol: 'TCP', action: 'allow', enabled: true, hitCount: 128500, description: 'Allow outbound HTTPS from internal networks' },
  { id: 'FW-003', name: 'Block Guest to Server', priority: 5, sourceZone: 'Guest', destZone: 'Server', sourceIP: '10.10.99.0/24', destIP: '10.10.10.0/24', port: 'any', protocol: 'any', action: 'deny', enabled: true, hitCount: 342, description: 'Block all guest network access to server VLAN', riskNote: 'Critical rule — removing this would expose production servers to untrusted devices.' },
  { id: 'FW-004', name: 'Allow RDP from Management', priority: 30, sourceZone: 'Management', destZone: 'Internal', sourceIP: '10.10.100.0/24', destIP: '10.10.0.0/16', port: '3389', protocol: 'TCP', action: 'allow', enabled: true, hitCount: 890, description: 'Allow RDP from management VLAN only' },
  { id: 'FW-005', name: 'Allow Web DMZ Inbound', priority: 15, sourceZone: 'External', destZone: 'DMZ', sourceIP: 'any', destIP: '10.10.50.0/24', port: '80,443', protocol: 'TCP', action: 'allow', enabled: true, hitCount: 250000, description: 'Allow HTTP/HTTPS to DMZ web servers' },
  { id: 'FW-006', name: 'Block DMZ to Internal', priority: 3, sourceZone: 'DMZ', destZone: 'Internal', sourceIP: '10.10.50.0/24', destIP: '10.10.0.0/16', port: 'any', protocol: 'any', action: 'deny', enabled: true, hitCount: 1200, description: 'Prevent DMZ servers from accessing internal network', riskNote: 'Prevents compromised web servers from pivoting into internal network.' },
  { id: 'FW-007', name: 'Log All Denied Traffic', priority: 999, sourceZone: 'any', destZone: 'any', sourceIP: 'any', destIP: 'any', port: 'any', protocol: 'any', action: 'deny', enabled: true, hitCount: 15600, description: 'Default deny with logging — all unmatched traffic is blocked and logged' },
];

export const MODULE3_KB_TOPICS = [
  {
    title: 'Network Communication Fundamentals',
    what: 'Network communication is the exchange of data between devices using protocols (TCP/IP, UDP, DNS, HTTP/S). SOC analysts must understand the OSI model, IP addressing, ports, and protocol behavior to interpret network traffic and identify anomalies.',
    why: 'Every cyber attack traverses the network. Without understanding normal traffic patterns, an analyst cannot identify: C2 beaconing, data exfiltration, lateral movement, or unauthorized access attempts. Network literacy separates reactive from proactive analysts.',
    who: 'SOC L1 analysts monitor network flows and alerts. Network engineers manage infrastructure. Threat hunters proactively search for anomalous traffic patterns.',
    when: 'Continuously during SOC operations. Network monitoring is 24/7. Analysts review flows during alert triage, incident investigation, and proactive hunting.',
    where: 'Across all network segments: internal VLANs, DMZ, external perimeter. Monitored via SIEM, IDS/IPS, firewall logs, and network flow collectors.',
    how: 'Examine source/destination IPs and ports → Identify the protocol and application → Determine if the traffic is expected for that source → Check volume and duration anomalies → Cross-reference with threat intelligence for known malicious IPs.',
  },
  {
    title: 'Network Segmentation & Zone Architecture',
    what: 'Network segmentation divides a network into isolated zones (VLANs) with controlled access between them. Common zones: Server, DMZ, User, Guest, Management. Each zone has specific security policies and monitoring levels.',
    why: 'Segmentation limits blast radius. If an attacker compromises a guest workstation, proper segmentation prevents them from reaching production databases. Without segmentation, one compromised device can access everything.',
    who: 'Network architects design segmentation. Firewall administrators enforce zone policies. SOC analysts monitor inter-zone traffic for policy violations.',
    when: 'Segmentation is foundational — designed during network architecture and enforced continuously. SOC analysts evaluate segmentation during investigations to understand attack paths and containment options.',
    where: 'Implemented via VLANs on switches, enforced by firewalls, and monitored by IDS/IPS sensors deployed at zone boundaries.',
    how: 'Define zones by function and trust level → Create VLAN isolation → Configure firewall rules between zones → Deploy monitoring at zone boundaries → Review inter-zone traffic for violations.',
  },
  {
    title: 'Firewall Operations & Rule Analysis',
    what: 'Firewalls filter network traffic based on rules that specify source, destination, port, protocol, and action (allow/deny/log). Rules are processed in priority order. SOC analysts must read and understand firewall rules to assess security posture.',
    why: 'Misconfigured firewall rules are among the top causes of breaches. An overly permissive rule can expose critical servers. SOC analysts must verify that firewall rules align with security policy and identify rules that create unnecessary risk.',
    who: 'Firewall administrators create and maintain rules. SOC analysts review rules during investigations and assess whether traffic was properly filtered. Security auditors review rule sets for compliance.',
    when: 'During incident investigation (was malicious traffic blocked or allowed?), security assessments, change management reviews, and compliance audits.',
    where: 'Perimeter firewalls (external boundary), internal firewalls (between zones), host-based firewalls (on individual endpoints).',
    how: 'Read rules top-to-bottom (priority order) → Identify the most permissive rules → Check for "any-any" rules → Verify critical assets are properly restricted → Review hit counts to identify unused rules → Flag shadow rules (rules that never match because a higher-priority rule catches traffic first).',
  },
  {
    title: 'Traffic Analysis & Anomaly Detection',
    what: 'Traffic analysis examines network flow data (source, destination, volume, timing, protocol) to identify patterns that deviate from normal baselines. Anomalies include: unusual destinations, abnormal data volumes, unexpected protocols, or communication at odd times.',
    why: 'Attackers must communicate over the network — C2 channels, data exfiltration, lateral movement all generate traffic. By understanding normal baselines, analysts can detect: beaconing patterns (regular interval connections to external IPs), large outbound transfers (exfiltration), and internal scanning (reconnaissance).',
    who: 'SOC L1 analysts review flagged flows. Network detection tools (NDR) automate baseline comparison. Threat hunters actively search for anomalous patterns.',
    when: 'Continuously via automated detection. Manually during: alert triage, post-compromise analysis, and proactive threat hunting exercises.',
    where: 'Network flow data is collected at firewall egress points, switch mirror ports, and dedicated network sensors. Analyzed in SIEM and NDR platforms.',
    how: 'Establish baselines for each zone → Compare current traffic to baseline → Flag deviations (new destinations, volume spikes, protocol anomalies) → Investigate flagged flows → Correlate with endpoint and identity data.',
  },
];
