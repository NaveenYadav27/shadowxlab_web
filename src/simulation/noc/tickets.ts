// SHADOWXLAB - NOC Ticket Generator
// CCNA 200-301 aligned tickets with false positives, noise, SLA timers

import { NOCTicket, TicketLog, CCNADomain } from './types';

let ticketCounter = 0;
const nextTicketId = () => `NOC-TKT-${Date.now().toString(36)}-${++ticketCounter}`;

const now = () => new Date();
const sla = (minutes: number) => new Date(Date.now() + minutes * 60 * 1000);

// ============================================================================
// TICKET TEMPLATES — CCNA DOMAIN ALIGNED
// ============================================================================

interface TicketTemplate {
  title: string;
  description: string;
  ccnaDomain: CCNADomain;
  ccnaTopics: string[];
  priority: NOCTicket['priority'];
  affectedDevices: string[];
  affectedUsers: number;
  businessImpactScore: number;
  isFalsePositive: boolean;
  isNoise: boolean;
  topologyHint: string;
  expectedActions: string[];
  rootCause: string;
  configFix: string[];
  ccnaConceptMapping: string[];
  slaMinutes: number;
  escalationPath: string[];
  logTemplates: Omit<TicketLog, 'timestamp'>[];
}

const TEMPLATES: TicketTemplate[] = [
  // ================================================================
  // NETWORK FUNDAMENTALS
  // ================================================================
  {
    title: 'IP Address Conflict — VLAN 10 Data Segment',
    description: 'Multiple hosts on VLAN 10 reporting intermittent connectivity. ARP analysis reveals duplicate IP 10.10.10.100 assigned to two different MAC addresses. Finance team unable to access ERP system.',
    ccnaDomain: 'network_fundamentals', ccnaTopics: ['IP Addressing', 'ARP', 'DHCP'],
    priority: 'P2', affectedDevices: ['HQ-L3-SW', 'HQ-ACC-SW1'], affectedUsers: 45,
    businessImpactScore: 65, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Access Layer → L3 Distribution',
    expectedActions: ['show ip arp on L3 switch', 'identify conflicting MACs', 'check DHCP leases', 'clear arp cache', 'assign static IP or fix DHCP pool'],
    rootCause: 'Static IP 10.10.10.100 manually configured on user workstation conflicts with DHCP-assigned lease',
    configFix: ['ip dhcp excluded-address 10.10.10.100', 'clear ip dhcp conflict *'],
    ccnaConceptMapping: ['1.6 Configure and verify IPv4 addressing', '1.7 Describe the need for private IPv4 addressing', '4.3 Explain the role of DHCP'],
    slaMinutes: 60, escalationPath: ['NOC L1', 'NOC L2', 'Network Admin'],
    logTemplates: [
      { source: 'ARP', severity: 'warning', message: '%IP-4-DUPADDR: Duplicate address 10.10.10.100 on Vlan10, sourced by aa:bb:cc:10:10:01', deviceId: 'HQ-L3-SW' },
      { source: 'DHCP', severity: 'warning', message: '%DHCPD-4-PING_CONFLICT: DHCP address conflict: server pinged 10.10.10.100', deviceId: 'HQ-CORE-RTR' },
      { source: 'SYSLOG', severity: 'info', message: 'User report: "Cannot access ERP - connection keeps dropping"', deviceId: 'HQ-ACC-SW1' },
    ],
  },
  {
    title: 'Subnet Mask Mismatch — Branch 2 LAN',
    description: 'New workstations at Branch 2 cannot communicate with HQ resources. Ping to gateway 10.30.10.1 fails. Local LAN communication works fine between Branch 2 hosts.',
    ccnaDomain: 'network_fundamentals', ccnaTopics: ['Subnetting', 'Default Gateway', 'IP Connectivity'],
    priority: 'P2', affectedDevices: ['BR2-RTR'], affectedUsers: 25,
    businessImpactScore: 55, isFalsePositive: false, isNoise: false,
    topologyHint: 'Branch 2 LAN → WAN to HQ',
    expectedActions: ['show ip interface brief on BR2-RTR', 'verify subnet masks on hosts', 'compare with router config', 'correct host subnet mask'],
    rootCause: 'New workstations configured with /16 mask instead of /24, causing them to believe HQ subnets are local',
    configFix: ['# On workstations: change subnet mask from 255.255.0.0 to 255.255.255.0'],
    ccnaConceptMapping: ['1.6 Configure and verify IPv4 addressing and subnetting', '1.4 Identify interface and cable issues'],
    slaMinutes: 90, escalationPath: ['NOC L1', 'Branch IT'],
    logTemplates: [
      { source: 'SYSLOG', severity: 'info', message: 'Branch 2 users report: Cannot reach HQ resources', deviceId: 'BR2-RTR' },
      { source: 'ICMP', severity: 'warning', message: 'ICMP unreachable from 10.30.10.50 to 10.10.10.1 — TTL exceeded', deviceId: 'BR2-RTR' },
    ],
  },
  {
    title: 'Default Gateway Unreachable — VLAN 30 Management',
    description: 'Network management tools in VLAN 30 cannot reach devices. SNMP polling failures across 12 devices. Management VLAN SVI may be down.',
    ccnaDomain: 'network_fundamentals', ccnaTopics: ['Default Gateway', 'SVI', 'Layer 3'],
    priority: 'P1', affectedDevices: ['HQ-L3-SW'], affectedUsers: 0,
    businessImpactScore: 80, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ L3 Distribution — VLAN 30 SVI',
    expectedActions: ['show ip interface Vlan30', 'show interface Vlan30', 'check if SVI is up/up', 'verify VLAN 30 exists on trunk', 'no shutdown on SVI'],
    rootCause: 'VLAN 30 SVI administratively shut down after maintenance window — forgot to bring it back up',
    configFix: ['interface Vlan30', ' no shutdown'],
    ccnaConceptMapping: ['1.1 Explain the role of network components', '2.4 Configure and verify interVLAN routing'],
    slaMinutes: 30, escalationPath: ['NOC L1', 'NOC L2'],
    logTemplates: [
      { source: 'SNMP', severity: 'critical', message: 'SNMP polling failure: 12 devices unreachable via management VLAN', deviceId: 'HQ-L3-SW' },
      { source: 'SYSLOG', severity: 'warning', message: '%LINK-5-CHANGED: Interface Vlan30, changed state to administratively down', deviceId: 'HQ-L3-SW' },
    ],
  },

  // ================================================================
  // NETWORK ACCESS
  // ================================================================
  {
    title: 'VLAN Misconfiguration — New Hire Cannot Access Network',
    description: 'New employee on port Gi1/0/15 reports no network connectivity. Switch port is up but traffic is not passing. Investigation needed on VLAN assignment.',
    ccnaDomain: 'network_access', ccnaTopics: ['VLANs', 'Access Ports', 'Trunk Configuration'],
    priority: 'P3', affectedDevices: ['HQ-ACC-SW1', 'HQ-L3-SW'], affectedUsers: 1,
    businessImpactScore: 20, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Access Switch → Trunk to Distribution',
    expectedActions: ['show vlan brief', 'show interface Gi1/0/15 switchport', 'verify VLAN on trunk allowed list', 'correct VLAN assignment'],
    rootCause: 'Port assigned to VLAN 40 (Guest) which does not exist on trunk allowed list — traffic being dropped',
    configFix: ['interface GigabitEthernet1/0/15', ' switchport access vlan 10', '! Or add VLAN 40 to trunk:', 'interface GigabitEthernet1/0/1', ' switchport trunk allowed vlan add 40'],
    ccnaConceptMapping: ['2.1 Configure and verify VLANs', '2.2 Configure and verify interswitch connectivity', '2.3 Configure Layer 2 protocols'],
    slaMinutes: 120, escalationPath: ['NOC L1', 'Desktop Support'],
    logTemplates: [
      { source: 'SYSLOG', severity: 'info', message: '%LINK-3-UPDOWN: Interface GigabitEthernet1/0/15, changed state to up', deviceId: 'HQ-ACC-SW1' },
      { source: 'DOT1Q', severity: 'warning', message: 'Frame on Gi1/0/15 tagged for VLAN 40 — VLAN not in trunk allowed list, dropping', deviceId: 'HQ-ACC-SW1' },
    ],
  },
  {
    title: 'Trunk Negotiation Failure — Distribution to Access Link',
    description: 'Intermittent connectivity between HQ-L3-DIST and HQ-ACC-SW2. Trunk link flapping. Users on second floor experiencing random disconnections.',
    ccnaDomain: 'network_access', ccnaTopics: ['Trunking', 'DTP', '802.1Q'],
    priority: 'P1', affectedDevices: ['HQ-L3-SW', 'HQ-ACC-SW1'], affectedUsers: 40,
    businessImpactScore: 75, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Distribution ↔ Access Layer trunk',
    expectedActions: ['show interfaces trunk', 'show interface status', 'verify DTP mode mismatch', 'set trunk mode on both sides to trunk (not auto/desirable)'],
    rootCause: 'One side set to "dynamic auto" while other is "dynamic auto" — neither initiates trunk negotiation. DTP mode mismatch.',
    configFix: ['! On both sides:', 'interface GigabitEthernet1/0/3', ' switchport mode trunk', ' switchport nonegotiate'],
    ccnaConceptMapping: ['2.2 Configure and verify interswitch connectivity', '2.3 Configure L2 discovery protocols'],
    slaMinutes: 30, escalationPath: ['NOC L1', 'NOC L2', 'Network Admin'],
    logTemplates: [
      { source: 'STP', severity: 'warning', message: '%SPANTREE-2-RECV_PVID_ERR: Received BPDU with inconsistent peer VLAN ID on GigabitEthernet1/0/3', deviceId: 'HQ-L3-SW' },
      { source: 'LINK', severity: 'critical', message: '%LINK-3-UPDOWN: Interface GigabitEthernet1/0/3 flapping — 12 state changes in 60 seconds', deviceId: 'HQ-L3-SW' },
    ],
  },
  {
    title: 'STP Root Bridge Election Issue',
    description: 'STP topology change detected. Access switch HQ-ACC-SW1 has been elected Root Bridge for VLAN 10 instead of the L3 distribution switch. Suboptimal traffic flow.',
    ccnaDomain: 'network_access', ccnaTopics: ['STP', 'Root Bridge', 'BPDU'],
    priority: 'P3', affectedDevices: ['HQ-ACC-SW1', 'HQ-L3-SW'], affectedUsers: 85,
    businessImpactScore: 40, isFalsePositive: false, isNoise: false,
    topologyHint: 'Full HQ switching layer',
    expectedActions: ['show spanning-tree vlan 10', 'identify current root bridge', 'verify bridge priority settings', 'set L3 switch as root primary'],
    rootCause: 'Access switch has default bridge priority (32768) same as distribution switch but lower MAC, winning root election',
    configFix: ['! On HQ-L3-DIST-01:', 'spanning-tree vlan 10 root primary', '! Or:', 'spanning-tree vlan 10 priority 4096'],
    ccnaConceptMapping: ['2.3 Configure L2 protocols: Rapid PVST+', '2.4 Configure STP root bridge selection'],
    slaMinutes: 180, escalationPath: ['NOC L1', 'NOC L2'],
    logTemplates: [
      { source: 'STP', severity: 'warning', message: '%SPANTREE-5-TOPOTCHANGE: Topology Change on VLAN 10 — new root port Gi1/0/1', deviceId: 'HQ-ACC-SW1' },
      { source: 'STP', severity: 'info', message: 'show spanning-tree: Root ID Priority 32778, Address aa:bb:cc:aa:01:01 (HQ-ACCESS-SW-01)', deviceId: 'HQ-L3-SW' },
    ],
  },

  // ================================================================
  // IP CONNECTIVITY
  // ================================================================
  {
    title: 'OSPF Neighbor Down — Branch 1 WAN Link',
    description: 'Branch 1 has lost OSPF adjacency with HQ core router. All Branch 1 traffic fails. 30 users completely offline. WAN link appears physically up.',
    ccnaDomain: 'ip_connectivity', ccnaTopics: ['OSPF', 'Routing', 'Neighbor Adjacency'],
    priority: 'P1', affectedDevices: ['HQ-CORE-RTR', 'BR1-RTR'], affectedUsers: 30,
    businessImpactScore: 85, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Core Router ↔ Branch 1 WAN',
    expectedActions: ['show ip ospf neighbor', 'show ip ospf interface Gi0/0/2', 'check hello/dead timers', 'verify area ID match', 'check ACL blocking OSPF (protocol 89)'],
    rootCause: 'Hello timer mismatch — HQ set to 10s (default), Branch 1 changed to 5s during optimization attempt. Dead timers differ, preventing adjacency.',
    configFix: ['! On BR1-RTR:', 'interface GigabitEthernet0/0/0', ' ip ospf hello-interval 10', ' ip ospf dead-interval 40'],
    ccnaConceptMapping: ['3.4 Configure and verify single-area OSPFv2', '3.1 Interpret the components of routing table'],
    slaMinutes: 15, escalationPath: ['NOC L1', 'NOC L2', 'Network Admin', 'CISO'],
    logTemplates: [
      { source: 'OSPF', severity: 'critical', message: '%OSPF-5-ADJCHG: Process 1, Nbr 3.3.3.3 on GigabitEthernet0/0/2 from FULL to DOWN, Neighbor Down: Dead timer expired', deviceId: 'HQ-CORE-RTR' },
      { source: 'OSPF', severity: 'warning', message: '%OSPF-4-NBRCHG: Mismatched hello parameters with neighbor 1.1.1.1 on Gi0/0/0 — hello 5 vs peer 10', deviceId: 'BR1-RTR' },
      { source: 'SYSLOG', severity: 'critical', message: 'Branch 1 reports: Complete network outage — all applications unreachable', deviceId: 'BR1-RTR' },
    ],
  },
  {
    title: 'Static Route Black Hole — Branch 3 Backup Link',
    description: 'Traffic destined for 10.40.10.0/24 via serial backup being silently dropped. Branch 3 users intermittently lose connectivity when primary path flaps.',
    ccnaDomain: 'ip_connectivity', ccnaTopics: ['Static Routes', 'Floating Static', 'AD'],
    priority: 'P2', affectedDevices: ['HQ-CORE-RTR', 'BR3-RTR'], affectedUsers: 15,
    businessImpactScore: 50, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Core ↔ Branch 3 Serial WAN',
    expectedActions: ['show ip route 10.40.10.0', 'trace to 10.40.10.1', 'check next-hop reachability', 'verify static route next-hop is correct', 'check serial interface status'],
    rootCause: 'Static route points to wrong next-hop 10.0.3.3 (typo) instead of 10.0.3.2. Route installed but next-hop unreachable.',
    configFix: ['no ip route 10.40.10.0 255.255.255.0 10.0.3.3', 'ip route 10.40.10.0 255.255.255.0 10.0.3.2 200'],
    ccnaConceptMapping: ['3.2 Configure and verify static routes', '3.1 Interpret the components of routing table'],
    slaMinutes: 45, escalationPath: ['NOC L1', 'NOC L2'],
    logTemplates: [
      { source: 'ROUTING', severity: 'warning', message: '%IP-4-NOTFOUND: Next-hop 10.0.3.3 for route 10.40.10.0/24 not in ARP table', deviceId: 'HQ-CORE-RTR' },
      { source: 'ICMP', severity: 'info', message: 'Traceroute to 10.40.10.1: 1 10.0.3.1 2ms 2 * * * (timeout)', deviceId: 'HQ-CORE-RTR' },
    ],
  },

  // ================================================================
  // IP SERVICES
  // ================================================================
  {
    title: 'DHCP Pool Exhaustion — HQ VLAN 10',
    description: 'New devices on VLAN 10 not receiving IP addresses. DHCP server reports pool exhaustion. 87 active leases with /24 pool (254 max) but many stale leases.',
    ccnaDomain: 'ip_services', ccnaTopics: ['DHCP', 'IP Addressing', 'Pool Management'],
    priority: 'P2', affectedDevices: ['HQ-CORE-RTR', 'HQ-L3-SW'], affectedUsers: 12,
    businessImpactScore: 45, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ DHCP Server → VLAN 10',
    expectedActions: ['show ip dhcp pool', 'show ip dhcp binding', 'check for stale leases', 'clear stale bindings', 'check ip helper-address on SVI'],
    rootCause: 'DHCP lease time set to 8 days. Many devices that left the network still hold leases. Pool appears exhausted due to stale leases.',
    configFix: ['clear ip dhcp binding *', 'ip dhcp pool VLAN10-DATA', ' lease 0 12', '! Reduce lease to 12 hours for dynamic environment'],
    ccnaConceptMapping: ['4.3 Explain the role of DHCP and DNS', '1.6 Configure and verify IPv4 addressing'],
    slaMinutes: 60, escalationPath: ['NOC L1', 'NOC L2'],
    logTemplates: [
      { source: 'DHCP', severity: 'warning', message: '%DHCPD-4-FAILOVER_ADDR_EXHAUSTED: Pool VLAN10-DATA exhausted — no available addresses', deviceId: 'HQ-CORE-RTR' },
      { source: 'SYSLOG', severity: 'info', message: 'New device on Gi1/0/14 — DHCP DISCOVER received, no address available', deviceId: 'HQ-ACC-SW1' },
    ],
  },
  {
    title: 'DNS Resolution Failure — All Sites',
    description: 'Users across all sites unable to resolve external domain names. Internal DNS (10.10.50.10) responding but forwarding queries failing. Web browsing broken for 200+ users.',
    ccnaDomain: 'ip_services', ccnaTopics: ['DNS', 'Name Resolution', 'Forwarding'],
    priority: 'P1', affectedDevices: ['HQ-SRV', 'HQ-FW'], affectedUsers: 200,
    businessImpactScore: 90, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Server → Firewall → ISP',
    expectedActions: ['nslookup to internal DNS', 'check if DNS forwarder is configured', 'verify firewall allows DNS (port 53) outbound', 'check ACL hit counts on firewall'],
    rootCause: 'Firewall ACL updated during maintenance — new rule blocks outbound UDP 53. Internal resolution works, external forwarding fails.',
    configFix: ['! On HQ-FW-01:', 'access-list INSIDE_OUT extended permit udp any any eq 53', 'access-list INSIDE_OUT extended permit tcp any any eq 53'],
    ccnaConceptMapping: ['4.3 Explain the role of DHCP and DNS', '5.3 Configure and verify access control lists'],
    slaMinutes: 15, escalationPath: ['NOC L1', 'NOC L2', 'Security Team', 'CISO'],
    logTemplates: [
      { source: 'DNS', severity: 'critical', message: 'named[1234]: network unreachable resolving forwarders: 8.8.8.8#53', deviceId: 'HQ-SRV' },
      { source: 'FIREWALL', severity: 'info', message: '%ASA-4-106023: Deny udp src inside:10.10.50.10/53 dst outside:8.8.8.8/53 by access-group "INSIDE_OUT"', deviceId: 'HQ-FW' },
      { source: 'SYSLOG', severity: 'critical', message: 'Helpdesk flooded: 40+ calls — "Internet not working"', deviceId: 'HQ-SRV' },
    ],
  },
  {
    title: 'NTP Sync Failure — Branch Routers',
    description: 'Branch 1 and Branch 2 routers showing incorrect time. Log timestamps inconsistent. Certificate validation failing on VPN tunnels.',
    ccnaDomain: 'ip_services', ccnaTopics: ['NTP', 'Time Synchronization', 'Logging'],
    priority: 'P3', affectedDevices: ['BR1-RTR', 'BR2-RTR', 'HQ-CORE-RTR'], affectedUsers: 0,
    businessImpactScore: 35, isFalsePositive: false, isNoise: false,
    topologyHint: 'Branch routers → HQ NTP server',
    expectedActions: ['show ntp status on branches', 'show ntp associations', 'verify NTP server reachability', 'check ACL blocking NTP (port 123)'],
    rootCause: 'Branch routers configured to sync with HQ core router, but core router NTP source interface changed during maintenance. NTP packets now sourced from wrong IP.',
    configFix: ['! On HQ-CORE-RTR:', 'ntp source GigabitEthernet0/0/1', '! On Branch routers:', 'ntp server 10.0.0.1'],
    ccnaConceptMapping: ['4.5 Describe the use of syslog features including facilities and levels', '4.4 Explain the function of NTP'],
    slaMinutes: 240, escalationPath: ['NOC L1'],
    logTemplates: [
      { source: 'NTP', severity: 'warning', message: '%NTP-4-UNSYNC: Clock is unsynchronized — stratum 16 (unsynchronized)', deviceId: 'BR1-RTR' },
      { source: 'NTP', severity: 'info', message: 'NTP server 10.0.0.1 unreachable — timeout after 3 attempts', deviceId: 'BR2-RTR' },
    ],
  },

  // ================================================================
  // SECURITY
  // ================================================================
  {
    title: 'ACL Blocking Legitimate Traffic — HTTPS Outbound',
    description: 'Marketing team reports inability to access cloud SaaS tools. ACL on HQ core router appears to be blocking HTTPS traffic from VLAN 10.',
    ccnaDomain: 'security', ccnaTopics: ['ACLs', 'Traffic Filtering', 'Extended ACLs'],
    priority: 'P2', affectedDevices: ['HQ-CORE-RTR'], affectedUsers: 20,
    businessImpactScore: 55, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Core Router outbound ACL',
    expectedActions: ['show access-lists', 'check ACL order', 'verify source network in permit statement', 'check ACL applied direction (in vs out)'],
    rootCause: 'ACL 100 has deny any any BEFORE the permit HTTPS rule due to incorrect ordering. Implicit deny hitting all traffic.',
    configFix: ['no access-list 100', 'access-list 100 permit tcp 10.10.0.0 0.0.255.255 any eq 443', 'access-list 100 permit tcp 10.10.0.0 0.0.255.255 any eq 80', 'access-list 100 deny ip any any log'],
    ccnaConceptMapping: ['5.3 Configure and verify access control lists', '5.6 Configure and verify access control lists'],
    slaMinutes: 60, escalationPath: ['NOC L1', 'NOC L2', 'Security Team'],
    logTemplates: [
      { source: 'ACL', severity: 'warning', message: '%SEC-6-IPACCESSLOGDP: list 100 denied tcp 10.10.10.50(49821) -> 104.18.22.1(443), 45 packets', deviceId: 'HQ-CORE-RTR' },
      { source: 'SYSLOG', severity: 'info', message: 'Marketing team reports: All cloud tools inaccessible since 09:30 IST', deviceId: 'HQ-CORE-RTR' },
    ],
  },
  {
    title: 'Port Security Violation — Unauthorized Device',
    description: 'Port Gi1/0/12 on access switch in err-disabled state. Port security violation triggered. Potential unauthorized device connected to network.',
    ccnaDomain: 'security', ccnaTopics: ['Port Security', 'MAC Filtering', 'err-disabled'],
    priority: 'P2', affectedDevices: ['HQ-ACC-SW1'], affectedUsers: 1,
    businessImpactScore: 60, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Access Switch port Gi1/0/12',
    expectedActions: ['show port-security interface Gi1/0/12', 'show interfaces Gi1/0/12 status', 'check violation MAC address', 'determine if device is authorized', 'recover port if legitimate'],
    rootCause: 'Employee connected a personal switch/hub to port, exceeding max MAC address limit of 2. Port shut down per violation policy.',
    configFix: ['interface GigabitEthernet1/0/12', ' shutdown', ' no shutdown', '! Or with errdisable recovery:', 'errdisable recovery cause psecure-violation', 'errdisable recovery interval 300'],
    ccnaConceptMapping: ['5.7 Configure Layer 2 security features', '2.1 Configure and verify VLANs spanning multiple switches'],
    slaMinutes: 90, escalationPath: ['NOC L1', 'Security Team', 'HR (if unauthorized)'],
    logTemplates: [
      { source: 'PORTSEC', severity: 'critical', message: '%PM-4-ERR_DISABLE: psecure-violation error detected on Gi1/0/12, putting Gi1/0/12 in err-disable state', deviceId: 'HQ-ACC-SW1' },
      { source: 'PORTSEC', severity: 'warning', message: '%PORT_SECURITY-2-PSECURE_VIOLATION: Security violation on Gi1/0/12 — MAC ff:ff:ff:00:00:01 (3rd MAC on port, max 2)', deviceId: 'HQ-ACC-SW1' },
    ],
  },
  {
    title: 'SSH Brute Force Detected — Edge Router',
    description: 'Security monitoring detects 500+ failed SSH login attempts against HQ core router from external IP 185.143.223.55 in last 15 minutes.',
    ccnaDomain: 'security', ccnaTopics: ['SSH', 'Management Plane Security', 'Login Security'],
    priority: 'P1', affectedDevices: ['HQ-CORE-RTR', 'HQ-FW'], affectedUsers: 0,
    businessImpactScore: 70, isFalsePositive: false, isNoise: false,
    topologyHint: 'External → ISP → HQ Core Router',
    expectedActions: ['show login failures', 'show ssh', 'check if SSH is exposed to outside', 'verify VTY ACL', 'block source IP on firewall', 'enable login block-for'],
    rootCause: 'VTY lines accessible from all interfaces including WAN-facing. No ACL restricting SSH source to management network only.',
    configFix: ['ip access-list standard VTY_ACCESS', ' permit 10.10.30.0 0.0.0.255', ' deny any log', 'line vty 0 4', ' access-class VTY_ACCESS in', 'login block-for 120 attempts 5 within 60'],
    ccnaConceptMapping: ['5.1 Define key security concepts', '5.3 Configure device access control', '5.4 Configure and verify access control lists'],
    slaMinutes: 15, escalationPath: ['NOC L1', 'SOC L1', 'Incident Response'],
    logTemplates: [
      { source: 'SSH', severity: 'critical', message: '%SEC_LOGIN-5-LOGIN_FAILED: Login failed [user: admin] [Source: 185.143.223.55] [localport: 22] [Reason: Invalid password] at 14:23:45 IST', deviceId: 'HQ-CORE-RTR' },
      { source: 'SSH', severity: 'critical', message: '%SEC_LOGIN-1-QUIET_MODE_ON: Still timeleft for watching 48, [user: root] [Source: 185.143.223.55] — 523 failed attempts', deviceId: 'HQ-CORE-RTR' },
      { source: 'FIREWALL', severity: 'warning', message: '%ASA-4-106023: Multiple SSH connection attempts from 185.143.223.55 — rate exceeds threshold', deviceId: 'HQ-FW' },
    ],
  },
  {
    title: 'VPN Tunnel Failure — Cloud Edge',
    description: 'Site-to-Site VPN between HQ and Azure cloud gateway is down. Cloud workloads unreachable. IKE Phase 2 negotiation failing.',
    ccnaDomain: 'security', ccnaTopics: ['VPN', 'IPSec', 'IKE'],
    priority: 'P1', affectedDevices: ['HQ-CORE-RTR', 'HQ-CLOUD'], affectedUsers: 50,
    businessImpactScore: 85, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Core Router ↔ Azure Cloud Edge',
    expectedActions: ['show crypto isakmp sa', 'show crypto ipsec sa', 'debug crypto ikev2', 'verify pre-shared key', 'check transform set'],
    rootCause: 'Cloud-side VPN gateway was recreated after Azure maintenance. Pre-shared key changed but HQ side not updated.',
    configFix: ['crypto isakmp key NEW-PSK-2026 address 10.0.4.1', '! Also verify:', 'crypto ipsec transform-set AES256-SHA esp-aes 256 esp-sha-hmac'],
    ccnaConceptMapping: ['5.1 Define key security concepts', '5.5 Configure site-to-site VPN', '3.5 Describe the purpose of first hop redundancy protocol'],
    slaMinutes: 30, escalationPath: ['NOC L1', 'NOC L2', 'Cloud Admin', 'CISO'],
    logTemplates: [
      { source: 'CRYPTO', severity: 'critical', message: '%CRYPTO-4-IKMP_NO_SA: IKE message from 10.0.4.1 has no valid SA — Phase 1 failed', deviceId: 'HQ-CORE-RTR' },
      { source: 'CRYPTO', severity: 'warning', message: '%CRYPTO-6-IKMP_AUTH_FAIL: Authentication failure with peer 10.0.4.1 — pre-shared key mismatch', deviceId: 'HQ-CORE-RTR' },
    ],
  },

  // ================================================================
  // AUTOMATION
  // ================================================================
  {
    title: 'Failed Config Push — Branch Router Automation',
    description: 'Automated OSPF configuration push to Branch 3 router failed mid-deployment. Router may be in inconsistent state. Ansible playbook returned error.',
    ccnaDomain: 'automation', ccnaTopics: ['Network Automation', 'Configuration Management', 'REST API'],
    priority: 'P2', affectedDevices: ['BR3-RTR'], affectedUsers: 15,
    businessImpactScore: 50, isFalsePositive: false, isNoise: false,
    topologyHint: 'Management station → Branch 3 Router',
    expectedActions: ['show running-config on BR3-RTR', 'compare with intended config', 'check partial config applied', 'verify OSPF state', 'rollback or complete push'],
    rootCause: 'Ansible playbook failed at step 3/5 — SSH session timed out. OSPF network statement partially applied, area mismatch introduced.',
    configFix: ['! Rollback partial config on BR3-RTR:', 'router ospf 1', ' no network 10.40.10.0 0.0.0.255 area 0', ' network 10.40.10.0 0.0.0.255 area 3'],
    ccnaConceptMapping: ['6.1 Explain how automation impacts network management', '6.2 Compare traditional networks with controller-based networking', '6.4 Describe characteristics of REST-based APIs'],
    slaMinutes: 60, escalationPath: ['NOC L1', 'DevOps', 'Network Admin'],
    logTemplates: [
      { source: 'AUTOMATION', severity: 'error', message: 'Ansible: TASK [configure_ospf] FAILED — SSH connection timed out after 30s', deviceId: 'BR3-RTR' },
      { source: 'OSPF', severity: 'warning', message: '%OSPF-4-AREACHANGE: Process 1, Network 10.40.10.0/24 moved from area 3 to area 0', deviceId: 'BR3-RTR' },
    ],
  },
  {
    title: 'SNMP Monitoring Breakdown — Multiple Devices',
    description: 'Network monitoring platform shows 6 devices as "unreachable" but they are actually up. SNMP community string was rotated but not updated on all devices.',
    ccnaDomain: 'automation', ccnaTopics: ['SNMP', 'Network Monitoring', 'Management Protocols'],
    priority: 'P3', affectedDevices: ['BR1-RTR', 'BR2-RTR', 'BR3-RTR', 'HQ-ACC-SW1', 'HQ-WLC', 'HQ-FW'], affectedUsers: 0,
    businessImpactScore: 40, isFalsePositive: false, isNoise: false,
    topologyHint: 'All branch and some HQ devices',
    expectedActions: ['show snmp community', 'verify SNMP version', 'check SNMP ACLs', 'update community string on affected devices', 'test with snmpwalk'],
    rootCause: 'Security team rotated SNMP community string on monitoring platform but only updated HQ core devices. Branch routers and several HQ devices still use old string.',
    configFix: ['! On each affected device:', 'no snmp-server community OLD-STRING ro', 'snmp-server community NEW-STRING-2026 ro SNMP_ACL'],
    ccnaConceptMapping: ['6.1 Explain how automation impacts network management', '4.5 Describe the use of syslog features'],
    slaMinutes: 120, escalationPath: ['NOC L1', 'NOC L2'],
    logTemplates: [
      { source: 'SNMP', severity: 'warning', message: '%SNMP-3-AUTHFAIL: Authentication failure for SNMP request from 10.10.30.5', deviceId: 'BR1-RTR' },
      { source: 'MONITORING', severity: 'error', message: 'Zabbix: 6 hosts unreachable — SNMP timeout after 3 retries', deviceId: 'HQ-SRV' },
    ],
  },

  // ================================================================
  // FALSE POSITIVES & NOISE
  // ================================================================
  {
    title: 'High CPU Alert — HQ Core Router (Scheduled Backup)',
    description: 'SNMP alert: CPU usage on HQ-CORE-RTR at 78%. Triggered automated P2 ticket. Appears to correlate with nightly backup window.',
    ccnaDomain: 'network_fundamentals', ccnaTopics: ['Device Monitoring', 'Baseline'],
    priority: 'P2', affectedDevices: ['HQ-CORE-RTR'], affectedUsers: 0,
    businessImpactScore: 10, isFalsePositive: true, isNoise: false,
    topologyHint: 'HQ Core Router',
    expectedActions: ['show processes cpu sorted', 'correlate with backup schedule', 'verify this is expected behavior', 'mark as false positive'],
    rootCause: 'Scheduled nightly backup process causes temporary CPU spike. Expected behavior — not an issue.',
    configFix: [],
    ccnaConceptMapping: ['4.1 Diagnose interface and cable issues', '6.1 Explain how automation impacts network management'],
    slaMinutes: 120, escalationPath: ['NOC L1'],
    logTemplates: [
      { source: 'SNMP', severity: 'warning', message: '%CPU-4-THRESH: CPU utilization at 78% — threshold exceeded (normal: 25%)', deviceId: 'HQ-CORE-RTR' },
      { source: 'SYSLOG', severity: 'info', message: 'Backup job "nightly_config_export" started at 02:00 IST', deviceId: 'HQ-CORE-RTR' },
    ],
  },
  {
    title: 'Interface Flap — Branch 2 LAN (Cable Issue)',
    description: 'GigabitEthernet0/0/1 on Branch 2 router shows intermittent link state changes. CRC errors incrementing. Likely physical layer issue.',
    ccnaDomain: 'network_fundamentals', ccnaTopics: ['Physical Layer', 'Cable Issues', 'Interface Errors'],
    priority: 'P3', affectedDevices: ['BR2-RTR'], affectedUsers: 5,
    businessImpactScore: 25, isFalsePositive: false, isNoise: true,
    topologyHint: 'Branch 2 Router LAN port',
    expectedActions: ['show interface Gi0/0/1', 'check CRC errors', 'check cable', 'replace patch cable'],
    rootCause: 'Damaged patch cable at Branch 2 causing intermittent CRC errors and link flaps',
    configFix: ['! Physical fix required — replace Ethernet cable on Gi0/0/1'],
    ccnaConceptMapping: ['1.4 Identify interface and cable issues', '4.1 Diagnose interface and cable issues'],
    slaMinutes: 240, escalationPath: ['NOC L1', 'Branch IT (physical access)'],
    logTemplates: [
      { source: 'LINK', severity: 'warning', message: '%LINK-3-UPDOWN: Interface GigabitEthernet0/0/1, changed state to down', deviceId: 'BR2-RTR' },
      { source: 'LINK', severity: 'info', message: '%LINK-3-UPDOWN: Interface GigabitEthernet0/0/1, changed state to up', deviceId: 'BR2-RTR' },
      { source: 'SYSLOG', severity: 'warning', message: 'Interface counters: 342 CRC errors, 18 input errors in last hour', deviceId: 'BR2-RTR' },
    ],
  },
  {
    title: 'Routine Log Noise — NTP Stratum Change (Informational)',
    description: 'Multiple devices logged NTP stratum change from 2 to 3 and back. No impact on services. Periodic upstream NTP sync adjustment.',
    ccnaDomain: 'ip_services', ccnaTopics: ['NTP', 'Logging'],
    priority: 'P4', affectedDevices: ['HQ-CORE-RTR', 'BR1-RTR'], affectedUsers: 0,
    businessImpactScore: 0, isFalsePositive: false, isNoise: true,
    topologyHint: 'NTP hierarchy',
    expectedActions: ['show ntp status', 'verify stratum recovered', 'mark as noise/informational'],
    rootCause: 'Upstream NTP server briefly unreachable causing stratum increment. Self-corrected within 2 minutes.',
    configFix: [],
    ccnaConceptMapping: ['4.4 Explain the function of NTP'],
    slaMinutes: 480, escalationPath: ['NOC L1'],
    logTemplates: [
      { source: 'NTP', severity: 'info', message: '%NTP-5-STRATUMCHANGE: System clock stratum changed from 2 to 3', deviceId: 'HQ-CORE-RTR' },
      { source: 'NTP', severity: 'info', message: '%NTP-5-STRATUMCHANGE: System clock stratum changed from 3 to 2', deviceId: 'HQ-CORE-RTR' },
    ],
  },
];

// ============================================================================
// TICKET GENERATOR
// ============================================================================

export const generateTicket = (template?: TicketTemplate): NOCTicket => {
  const t = template || TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];
  const createdAt = now();
  
  return {
    id: nextTicketId(),
    title: t.title,
    description: t.description,
    ccnaDomain: t.ccnaDomain,
    ccnaTopics: t.ccnaTopics,
    priority: t.priority,
    status: 'open',
    createdAt,
    slaDeadline: sla(t.slaMinutes),
    slaBreached: false,
    affectedDevices: t.affectedDevices,
    affectedUsers: t.affectedUsers,
    businessImpactScore: t.businessImpactScore,
    isFalsePositive: t.isFalsePositive,
    isNoise: t.isNoise,
    logs: t.logTemplates.map((log, i) => ({
      ...log,
      timestamp: new Date(createdAt.getTime() - (t.logTemplates.length - i) * 30000),
    })),
    topologyHint: t.topologyHint,
    expectedActions: t.expectedActions,
    rootCause: t.rootCause,
    configFix: t.configFix,
    ccnaConceptMapping: t.ccnaConceptMapping,
    escalationPath: t.escalationPath,
  };
};

export const generateInitialTickets = (): NOCTicket[] => {
  // Start with 4-6 tickets from different domains
  const selected: TicketTemplate[] = [];
  const domains: CCNADomain[] = ['network_fundamentals', 'network_access', 'ip_connectivity', 'ip_services', 'security', 'automation'];
  
  // One from each domain (first 4) + noise
  for (let i = 0; i < 4 && i < domains.length; i++) {
    const domainTemplates = TEMPLATES.filter(t => t.ccnaDomain === domains[i] && !t.isNoise && !t.isFalsePositive);
    if (domainTemplates.length > 0) {
      selected.push(domainTemplates[Math.floor(Math.random() * domainTemplates.length)]);
    }
  }
  
  // Add 1-2 noise/false positive tickets
  const noiseTemplates = TEMPLATES.filter(t => t.isNoise || t.isFalsePositive);
  for (let i = 0; i < 2 && i < noiseTemplates.length; i++) {
    selected.push(noiseTemplates[i]);
  }

  return selected.map(t => generateTicket(t));
};

export const getRandomTemplate = (): TicketTemplate => {
  return TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];
};

export { TEMPLATES as TICKET_TEMPLATES };
