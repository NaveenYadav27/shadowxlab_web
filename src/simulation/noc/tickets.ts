// SHADOWXLAB - NOC Ticket Generator
// 30 CCNA 200-301 module-aligned tickets (2 per module 101-115)
// Full framework mappings: NIST CSF, ISO 27001, MITRE ATT&CK, PCI DSS, DPDP Act

import { NOCTicket, TicketLog, CCNADomain, FrameworkMapping, InvestigationStep } from './types';

let ticketCounter = 0;
const nextTicketId = () => `NOC-TKT-${Date.now().toString(36)}-${++ticketCounter}`;

const now = () => new Date();
const sla = (minutes: number) => new Date(Date.now() + minutes * 60 * 1000);

// ============================================================================
// TICKET TEMPLATE WITH MODULE + FRAMEWORK ALIGNMENT
// ============================================================================

interface TicketTemplate {
  moduleId: number;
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
  frameworkMappings: FrameworkMapping;
  slaMinutes: number;
  escalationPath: string[];
  logTemplates: Omit<TicketLog, 'timestamp'>[];
}

// ============================================================================
// 30 TICKETS — 2 PER CCNA MODULE (101-115)
// ============================================================================

const TEMPLATES: TicketTemplate[] = [

  // ================================================================
  // MODULE 101: Network Architecture & OSI Model
  // ================================================================
  {
    moduleId: 101,
    title: 'Layer 1 Failure — HQ Server VLAN Uplink',
    description: 'HQ-INFRA-SRV-01 reports intermittent packet loss. Physical interface eth0 showing CRC errors and increasing input errors. Server VLAN 50 connectivity degraded. ERP and DNS services affected.',
    ccnaDomain: 'network_fundamentals', ccnaTopics: ['OSI Model', 'Physical Layer', 'Interface Errors', 'Encapsulation'],
    priority: 'P1', affectedDevices: ['HQ-SRV', 'HQ-L3-SW'], affectedUsers: 200,
    businessImpactScore: 90, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Server VLAN 50 → L3 Distribution uplink',
    expectedActions: ['show interface eth0 on server', 'show interface Gi1/0/21 on L3 switch', 'check CRC/input errors', 'verify cable and SFP module', 'test with known-good cable', 'check duplex mismatch'],
    rootCause: 'Damaged fiber patch cable between server and L3 switch causing Layer 1 CRC errors. Encapsulation errors cascade to higher layers causing intermittent application timeouts.',
    configFix: ['! Physical fix: Replace fiber patch cable on Gi1/0/21', '! Verify:', 'show interface GigabitEthernet1/0/21 | include CRC'],
    ccnaConceptMapping: ['1.1 Explain the role and function of network components', '1.3 Compare physical interface and cabling types', '1.4 Identify interface and cable issues'],
    frameworkMappings: {
      nistCSF: ['ID.AM-1 Physical devices inventoried', 'PR.MA-1 Maintenance performed on schedule'],
      iso27001: ['A.7.12 Cabling security', 'A.7.13 Equipment maintenance'],
      mitreAttack: [],
      pciDSS: ['R9 Restrict physical access to cardholder data'],
      dpdpAct: [],
    },
    slaMinutes: 15, escalationPath: ['NOC L1', 'NOC L2', 'DC Operations', 'CISO'],
    logTemplates: [
      { source: 'SYSLOG', severity: 'critical', message: '%LINK-3-UPDOWN: Interface GigabitEthernet1/0/21 — 342 CRC errors, 89 input errors in last 5 minutes', deviceId: 'HQ-L3-SW' },
      { source: 'SNMP', severity: 'error', message: 'ifInErrors rising on port Gi1/0/21 — threshold exceeded (>100/min)', deviceId: 'HQ-L3-SW' },
      { source: 'SYSLOG', severity: 'critical', message: 'ERP application timeout — database connection dropped 12 times in 10 minutes', deviceId: 'HQ-SRV' },
    ],
  },
  {
    moduleId: 101,
    title: 'Encapsulation Mismatch — ISP Handoff',
    description: 'ISP reports clean handoff but HQ-CORE-RTR shows protocol down on WAN interface. Physical layer up, data link down. Possible encapsulation or framing mismatch at the ISP demarcation point.',
    ccnaDomain: 'network_fundamentals', ccnaTopics: ['OSI Model', 'Data Link Layer', 'Encapsulation', 'WAN Protocols'],
    priority: 'P1', affectedDevices: ['HQ-CORE-RTR', 'ISP-RTR'], affectedUsers: 250,
    businessImpactScore: 95, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Core Router ↔ ISP Edge — WAN demarcation',
    expectedActions: ['show interface Gi0/0/0 — check line protocol', 'verify encapsulation type matches ISP', 'check Layer 2 keepalives', 'contact ISP NOC for encap verification', 'compare show controllers output'],
    rootCause: 'ISP changed encapsulation from PPP to HDLC during maintenance without notifying customer. Layer 1 up but Layer 2 protocol mismatch prevents frame exchange.',
    configFix: ['interface GigabitEthernet0/0/0', ' encapsulation ppp', '! Or match ISP:', ' encapsulation hdlc'],
    ccnaConceptMapping: ['1.1 Explain the role of network components', '1.2 Describe characteristics of network topology architectures', '1.5 Compare TCP and UDP'],
    frameworkMappings: {
      nistCSF: ['ID.AM-3 Organizational communication flows mapped', 'PR.DS-2 Data-in-transit protected'],
      iso27001: ['A.8.21 Security of network services', 'A.5.19 Supplier relationships'],
      mitreAttack: [],
      pciDSS: ['R1 Install and maintain network security controls'],
      dpdpAct: ['S17 Cross-border data transfer'],
    },
    slaMinutes: 15, escalationPath: ['NOC L1', 'NOC L2', 'ISP NOC', 'CTO'],
    logTemplates: [
      { source: 'LINK', severity: 'critical', message: '%LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/0/0, changed state to down', deviceId: 'HQ-CORE-RTR' },
      { source: 'SYSLOG', severity: 'warning', message: 'Keepalive failure on Gi0/0/0 — no valid frames received in 30 seconds', deviceId: 'HQ-CORE-RTR' },
      { source: 'SYSLOG', severity: 'critical', message: 'ALL external connectivity lost — 250 users without internet access', deviceId: 'HQ-CORE-RTR' },
    ],
  },

  // ================================================================
  // MODULE 102: IP Addressing & Subnetting
  // ================================================================
  {
    moduleId: 102,
    title: 'IP Address Conflict — VLAN 10 Data Segment',
    description: 'Multiple hosts on VLAN 10 reporting intermittent connectivity. ARP analysis reveals duplicate IP 10.10.10.100 assigned to two different MAC addresses. Finance team unable to access ERP system.',
    ccnaDomain: 'network_fundamentals', ccnaTopics: ['IP Addressing', 'ARP', 'DHCP', 'Subnetting'],
    priority: 'P2', affectedDevices: ['HQ-L3-SW', 'HQ-ACC-SW1'], affectedUsers: 45,
    businessImpactScore: 65, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Access Layer → L3 Distribution',
    expectedActions: ['show ip arp on L3 switch', 'identify conflicting MACs', 'check DHCP leases', 'clear arp cache', 'assign static IP or fix DHCP pool'],
    rootCause: 'Static IP 10.10.10.100 manually configured on user workstation conflicts with DHCP-assigned lease. Violates IP address management policy.',
    configFix: ['ip dhcp excluded-address 10.10.10.100', 'clear ip dhcp conflict *'],
    ccnaConceptMapping: ['1.6 Configure and verify IPv4 addressing', '1.7 Describe the need for private IPv4 addressing', '4.3 Explain the role of DHCP'],
    frameworkMappings: {
      nistCSF: ['ID.AM-1 Physical devices inventoried', 'PR.AC-1 Identities and credentials managed'],
      iso27001: ['A.8.9 Configuration management', 'A.8.1 User endpoint devices'],
      mitreAttack: ['TA0005 Defense Evasion — IP spoofing'],
      pciDSS: ['R1 Network security controls', 'R7 Restrict access by business need'],
      dpdpAct: [],
    },
    slaMinutes: 60, escalationPath: ['NOC L1', 'NOC L2', 'Network Admin'],
    logTemplates: [
      { source: 'ARP', severity: 'warning', message: '%IP-4-DUPADDR: Duplicate address 10.10.10.100 on Vlan10, sourced by aa:bb:cc:10:10:01', deviceId: 'HQ-L3-SW' },
      { source: 'DHCP', severity: 'warning', message: '%DHCPD-4-PING_CONFLICT: DHCP address conflict: server pinged 10.10.10.100', deviceId: 'HQ-CORE-RTR' },
      { source: 'SYSLOG', severity: 'info', message: 'User report: "Cannot access ERP - connection keeps dropping"', deviceId: 'HQ-ACC-SW1' },
    ],
  },
  {
    moduleId: 102,
    title: 'Subnet Mask Mismatch — Branch 2 LAN Isolation',
    description: 'New workstations at Branch 2 cannot communicate with HQ resources. Ping to gateway 10.30.10.1 fails. Local LAN communication works fine between Branch 2 hosts. Subnetting error suspected.',
    ccnaDomain: 'network_fundamentals', ccnaTopics: ['Subnetting', 'Default Gateway', 'IP Connectivity', 'CIDR'],
    priority: 'P2', affectedDevices: ['BR2-RTR'], affectedUsers: 25,
    businessImpactScore: 55, isFalsePositive: false, isNoise: false,
    topologyHint: 'Branch 2 LAN → WAN to HQ',
    expectedActions: ['show ip interface brief on BR2-RTR', 'verify subnet masks on hosts', 'compare with router config', 'correct host subnet mask', 'verify default gateway'],
    rootCause: 'New workstations configured with /16 mask instead of /24, causing them to believe HQ subnets (10.10.x.x) are local. ARP requests for HQ IPs never leave local segment.',
    configFix: ['# On workstations: change subnet mask from 255.255.0.0 to 255.255.255.0', '# Verify: ipconfig /all must show 255.255.255.0'],
    ccnaConceptMapping: ['1.6 Configure and verify IPv4 addressing and subnetting', '1.4 Identify interface and cable issues'],
    frameworkMappings: {
      nistCSF: ['ID.AM-2 Software platforms inventoried', 'PR.IP-1 Configuration baselines'],
      iso27001: ['A.8.9 Configuration management', 'A.8.1 User endpoint devices'],
      mitreAttack: [],
      pciDSS: ['R1 Network security controls'],
      dpdpAct: [],
    },
    slaMinutes: 90, escalationPath: ['NOC L1', 'Branch IT'],
    logTemplates: [
      { source: 'SYSLOG', severity: 'info', message: 'Branch 2 users report: Cannot reach HQ resources', deviceId: 'BR2-RTR' },
      { source: 'ICMP', severity: 'warning', message: 'ICMP unreachable from 10.30.10.50 to 10.10.10.1 — TTL exceeded', deviceId: 'BR2-RTR' },
    ],
  },

  // ================================================================
  // MODULE 103: Network Protocols Deep Dive
  // ================================================================
  {
    moduleId: 103,
    title: 'TCP Connection Timeout — ERP Application Failure',
    description: 'ERP application reports "Connection timed out" errors. TCP SYN packets reaching server but SYN-ACK never returns. Possible firewall state table or TCP window issue. 80 users affected.',
    ccnaDomain: 'network_fundamentals', ccnaTopics: ['TCP', 'Three-Way Handshake', 'Connection States', 'Protocol Analysis'],
    priority: 'P1', affectedDevices: ['HQ-FW', 'HQ-SRV'], affectedUsers: 80,
    businessImpactScore: 85, isFalsePositive: false, isNoise: false,
    topologyHint: 'Client → Firewall → Server VLAN 50',
    expectedActions: ['check firewall connection table', 'show conn count on ASA', 'verify TCP state on server', 'check for SYN flood', 'verify firewall embryonic connection limit'],
    rootCause: 'Firewall embryonic connection limit reached due to incomplete TCP handshakes from a slow client application. Legitimate SYN packets being dropped by firewall rate limiter.',
    configFix: ['! On HQ-FW-01:', 'class-map inspection_default', ' match default-inspection-traffic', 'policy-map global_policy', ' class inspection_default', '  set connection embryonic-conn-max 2000'],
    ccnaConceptMapping: ['1.5 Compare TCP and UDP', '1.5a Explain TCP connection establishment', '5.3 Configure and verify ACLs'],
    frameworkMappings: {
      nistCSF: ['DE.CM-1 Network monitoring', 'PR.PT-4 Communications protected'],
      iso27001: ['A.8.20 Network security', 'A.8.16 Monitoring activities'],
      mitreAttack: ['TA0040 Impact — Service disruption', 'T1499 Endpoint Denial of Service'],
      pciDSS: ['R1 Network security controls', 'R10 Log and monitor all access'],
      dpdpAct: [],
    },
    slaMinutes: 30, escalationPath: ['NOC L1', 'NOC L2', 'Application Team', 'Security Team'],
    logTemplates: [
      { source: 'FIREWALL', severity: 'critical', message: '%ASA-4-410001: Dropped TCP SYN from inside:10.10.10.50 to dmz:10.10.50.10 — embryonic limit 1000 exceeded', deviceId: 'HQ-FW' },
      { source: 'TCP', severity: 'error', message: 'ERP server: 342 incomplete TCP handshakes in last 5 minutes — SYN_RECEIVED state accumulating', deviceId: 'HQ-SRV' },
      { source: 'SYSLOG', severity: 'critical', message: 'Finance: "ERP completely unresponsive — end of quarter billing affected"', deviceId: 'HQ-SRV' },
    ],
  },
  {
    moduleId: 103,
    title: 'ARP Spoofing Detected — VLAN 10 Gateway Poisoning',
    description: 'Network monitoring detects ARP anomaly on VLAN 10. Two different MAC addresses responding to ARP requests for gateway 10.10.10.1. Possible MitM attack or misconfigured device.',
    ccnaDomain: 'network_fundamentals', ccnaTopics: ['ARP', 'ARP Spoofing', 'DAI', 'DHCP Snooping'],
    priority: 'P1', affectedDevices: ['HQ-L3-SW', 'HQ-ACC-SW1'], affectedUsers: 85,
    businessImpactScore: 80, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Access VLAN 10 — ARP table corruption',
    expectedActions: ['show ip arp vlan 10', 'identify rogue MAC', 'check DHCP snooping binding', 'show mac address-table', 'trace rogue MAC to switch port', 'enable DAI on VLAN 10'],
    rootCause: 'Employee installed a personal router on VLAN 10 that responds to ARP requests for the default gateway, redirecting traffic through the unauthorized device.',
    configFix: ['! On HQ-ACC-SW1:', 'ip dhcp snooping', 'ip dhcp snooping vlan 10', 'ip arp inspection vlan 10', '! Shut down rogue port:', 'interface GigabitEthernet1/0/14', ' shutdown'],
    ccnaConceptMapping: ['1.5 Compare TCP and UDP', '5.7 Configure Layer 2 security features', '2.1 Configure and verify VLANs'],
    frameworkMappings: {
      nistCSF: ['DE.AE-1 Baseline of network operations established', 'DE.CM-1 Network monitored for events'],
      iso27001: ['A.8.20 Network security', 'A.8.16 Monitoring activities', 'A.8.7 Protection against malware'],
      mitreAttack: ['TA0006 Credential Access', 'T1557 Adversary-in-the-Middle', 'TA0009 Collection'],
      pciDSS: ['R1 Network security controls', 'R11 Test security of systems and networks regularly'],
      dpdpAct: ['S8 Duties of Data Fiduciary — protect personal data in transit'],
    },
    slaMinutes: 15, escalationPath: ['NOC L1', 'SOC L1', 'Incident Response', 'CISO'],
    logTemplates: [
      { source: 'ARP', severity: 'critical', message: '%SW_DAI-4-DHCP_SNOOPING_DENY: 1 Invalid ARP — IP 10.10.10.1 MAC ff:ee:dd:cc:bb:01 on Gi1/0/14 VLAN 10', deviceId: 'HQ-ACC-SW1' },
      { source: 'SYSLOG', severity: 'warning', message: 'ARP table: Gateway 10.10.10.1 flapping between aa:bb:cc:10:00:02 and ff:ee:dd:cc:bb:01', deviceId: 'HQ-L3-SW' },
      { source: 'SECURITY', severity: 'critical', message: 'SOC Alert: Possible ARP spoofing/MitM detected — all VLAN 10 traffic may be intercepted', deviceId: 'HQ-ACC-SW1' },
    ],
  },

  // ================================================================
  // MODULE 104: Ethernet & Switching Fundamentals
  // ================================================================
  {
    moduleId: 104,
    title: 'MAC Address Table Overflow — CAM Table Exhaustion',
    description: 'HQ-ACC-SW1 showing abnormally high MAC address count. Switch forwarding becoming slow. Unknown unicast flooding detected affecting all ports on VLAN 10.',
    ccnaDomain: 'network_access', ccnaTopics: ['Ethernet', 'MAC Address Table', 'CAM Table', 'Switch Forwarding'],
    priority: 'P1', affectedDevices: ['HQ-ACC-SW1'], affectedUsers: 40,
    businessImpactScore: 75, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Access Switch — VLAN 10 all ports',
    expectedActions: ['show mac address-table count', 'show mac address-table vlan 10', 'identify source port with excessive MACs', 'check for MAC flooding attack tool', 'enable port security'],
    rootCause: 'Rogue device on port Gi1/0/14 running macof (MAC flooding tool). CAM table full, switch falls back to hub behavior — flooding all unicast to all ports.',
    configFix: ['interface GigabitEthernet1/0/14', ' shutdown', '! Preventive:', 'interface range GigabitEthernet1/0/10-20', ' switchport port-security', ' switchport port-security maximum 3', ' switchport port-security violation restrict'],
    ccnaConceptMapping: ['1.1 Explain the role of network components', '2.1 Configure and verify VLANs', '5.7 Configure Layer 2 security features'],
    frameworkMappings: {
      nistCSF: ['DE.AE-2 Analyzed events to understand attack targets', 'DE.CM-1 Network monitored'],
      iso27001: ['A.8.20 Network security', 'A.8.22 Segregation of networks'],
      mitreAttack: ['TA0009 Collection — T1040 Network Sniffing', 'TA0006 Credential Access'],
      pciDSS: ['R1 Network security controls', 'R11 Test security systems regularly'],
      dpdpAct: ['S8 Duties of Data Fiduciary'],
    },
    slaMinutes: 15, escalationPath: ['NOC L1', 'SOC L1', 'Incident Response'],
    logTemplates: [
      { source: 'SWITCH', severity: 'critical', message: '%SW_MATM-4-MACFLAP_NOTIF: MAC address aa:bb:cc:10:10:01 flapping between Gi1/0/10 and Gi1/0/14 on VLAN 10', deviceId: 'HQ-ACC-SW1' },
      { source: 'SYSLOG', severity: 'error', message: 'MAC address table: 8192/8192 entries used (100% — overflow)', deviceId: 'HQ-ACC-SW1' },
      { source: 'SECURITY', severity: 'critical', message: 'Unknown unicast flooding detected — all VLAN 10 traffic visible on all ports', deviceId: 'HQ-ACC-SW1' },
    ],
  },
  {
    moduleId: 104,
    title: 'Duplex Mismatch — Branch 1 LAN Degradation',
    description: 'Users at Branch 1 report extremely slow file transfers and frequent retransmissions. Interface counters show late collisions and FCS errors on router LAN port.',
    ccnaDomain: 'network_fundamentals', ccnaTopics: ['Ethernet', 'Duplex', 'Collision Domains', 'Frame Errors'],
    priority: 'P3', affectedDevices: ['BR1-RTR'], affectedUsers: 30,
    businessImpactScore: 40, isFalsePositive: false, isNoise: false,
    topologyHint: 'Branch 1 Router LAN interface',
    expectedActions: ['show interface Gi0/0/1', 'check duplex setting', 'check late collisions counter', 'check speed/duplex on connected switch', 'set both ends to full-duplex 1000'],
    rootCause: 'Router LAN port auto-negotiated to half-duplex while connected switch is forced to full-duplex. Late collisions and FCS errors result from duplex mismatch.',
    configFix: ['interface GigabitEthernet0/0/1', ' speed 1000', ' duplex full'],
    ccnaConceptMapping: ['1.3 Compare physical interface and cabling types', '1.4 Identify interface and cable issues'],
    frameworkMappings: {
      nistCSF: ['ID.AM-1 Physical devices inventoried', 'PR.MA-1 Maintenance performed'],
      iso27001: ['A.8.9 Configuration management', 'A.7.13 Equipment maintenance'],
      mitreAttack: [],
      pciDSS: ['R1 Network security controls'],
      dpdpAct: [],
    },
    slaMinutes: 120, escalationPath: ['NOC L1', 'Branch IT'],
    logTemplates: [
      { source: 'SYSLOG', severity: 'warning', message: 'Interface Gi0/0/1: 1,247 late collisions, 389 FCS errors in last hour', deviceId: 'BR1-RTR' },
      { source: 'SNMP', severity: 'warning', message: 'ifOutErrors on Gi0/0/1 incrementing at 12/sec — performance degraded', deviceId: 'BR1-RTR' },
    ],
  },

  // ================================================================
  // MODULE 105: VLANs & Network Segmentation
  // ================================================================
  {
    moduleId: 105,
    title: 'VLAN Misconfiguration — New Hire Cannot Access Network',
    description: 'New employee on port Gi1/0/15 reports no network connectivity. Switch port is up but traffic is not passing. Investigation needed on VLAN assignment vs trunk allowed list.',
    ccnaDomain: 'network_access', ccnaTopics: ['VLANs', 'Access Ports', 'Trunk Configuration', 'Segmentation'],
    priority: 'P3', affectedDevices: ['HQ-ACC-SW1', 'HQ-L3-SW'], affectedUsers: 1,
    businessImpactScore: 20, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Access Switch → Trunk to Distribution',
    expectedActions: ['show vlan brief', 'show interface Gi1/0/15 switchport', 'verify VLAN on trunk allowed list', 'correct VLAN assignment'],
    rootCause: 'Port assigned to VLAN 40 (Guest) which does not exist on trunk allowed list — traffic being dropped at trunk boundary.',
    configFix: ['interface GigabitEthernet1/0/15', ' switchport access vlan 10', '! Or add VLAN 40 to trunk:', 'interface GigabitEthernet1/0/1', ' switchport trunk allowed vlan add 40'],
    ccnaConceptMapping: ['2.1 Configure and verify VLANs', '2.2 Configure and verify interswitch connectivity', '2.3 Configure Layer 2 protocols'],
    frameworkMappings: {
      nistCSF: ['PR.AC-5 Network integrity protected', 'PR.IP-1 Configuration baselines'],
      iso27001: ['A.8.22 Segregation of networks', 'A.8.9 Configuration management'],
      mitreAttack: ['TA0008 Lateral Movement — network segmentation bypass'],
      pciDSS: ['R1 Network security controls', 'R7 Restrict access by business need'],
      dpdpAct: [],
    },
    slaMinutes: 120, escalationPath: ['NOC L1', 'Desktop Support'],
    logTemplates: [
      { source: 'SYSLOG', severity: 'info', message: '%LINK-3-UPDOWN: Interface GigabitEthernet1/0/15, changed state to up', deviceId: 'HQ-ACC-SW1' },
      { source: 'DOT1Q', severity: 'warning', message: 'Frame on Gi1/0/15 tagged for VLAN 40 — VLAN not in trunk allowed list, dropping', deviceId: 'HQ-ACC-SW1' },
    ],
  },
  {
    moduleId: 105,
    title: 'VLAN Hopping Attack — Native VLAN Exploit',
    description: 'IDS alert: Double-tagged 802.1Q frames detected on trunk port. Attacker attempting VLAN hopping via native VLAN misconfiguration. Traffic from VLAN 1 being injected into VLAN 50 (Servers).',
    ccnaDomain: 'network_access', ccnaTopics: ['VLANs', 'Native VLAN', '802.1Q', 'VLAN Hopping'],
    priority: 'P1', affectedDevices: ['HQ-ACC-SW1', 'HQ-L3-SW'], affectedUsers: 0,
    businessImpactScore: 90, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Access → Distribution trunk — native VLAN attack vector',
    expectedActions: ['show interfaces trunk', 'check native VLAN on both ends', 'verify if native VLAN is VLAN 1 (default — insecure)', 'change native VLAN to unused VLAN 999', 'tag native VLAN traffic'],
    rootCause: 'Native VLAN left as default VLAN 1. Attacker on access port sends double-tagged frames that traverse trunk and emerge on Server VLAN 50.',
    configFix: ['! On all trunks:', 'interface GigabitEthernet1/0/1', ' switchport trunk native vlan 999', '! Create unused VLAN:', 'vlan 999', ' name NATIVE_UNUSED', '! Enable native VLAN tagging:', 'vlan dot1q tag native'],
    ccnaConceptMapping: ['2.1 Configure and verify VLANs', '2.2 Configure interswitch connectivity', '5.7 Configure Layer 2 security features'],
    frameworkMappings: {
      nistCSF: ['DE.AE-1 Baseline established', 'DE.CM-1 Network monitored', 'RS.AN-1 Notifications investigated'],
      iso27001: ['A.8.22 Segregation of networks', 'A.8.20 Network security', 'A.5.24 Incident management'],
      mitreAttack: ['TA0008 Lateral Movement — T1599 Network Boundary Bridging', 'TA0005 Defense Evasion'],
      pciDSS: ['R1 Network security controls', 'R6 Develop and maintain secure systems', 'R11 Test security regularly'],
      dpdpAct: ['S8 Duties of Data Fiduciary — prevent unauthorized access to personal data'],
    },
    slaMinutes: 15, escalationPath: ['NOC L1', 'SOC L1', 'SOC L2', 'Incident Response', 'CISO'],
    logTemplates: [
      { source: 'IDS', severity: 'critical', message: 'ALERT: Double-tagged 802.1Q frames detected — outer tag VLAN 1, inner tag VLAN 50', deviceId: 'HQ-L3-SW' },
      { source: 'SECURITY', severity: 'critical', message: '%PM-4-ERR_DETECT: Possible VLAN hopping attack on trunk Gi1/0/1', deviceId: 'HQ-ACC-SW1' },
      { source: 'SYSLOG', severity: 'warning', message: 'Server VLAN 50: Unexpected ARP probe from unknown MAC on trunk port', deviceId: 'HQ-L3-SW' },
    ],
  },

  // ================================================================
  // MODULE 106: Inter-VLAN Routing
  // ================================================================
  {
    moduleId: 106,
    title: 'Default Gateway Unreachable — VLAN 30 Management',
    description: 'Network management tools in VLAN 30 cannot reach devices. SNMP polling failures across 12 devices. Management VLAN SVI appears down. All monitoring blind.',
    ccnaDomain: 'network_access', ccnaTopics: ['Inter-VLAN Routing', 'SVI', 'Default Gateway', 'L3 Switch'],
    priority: 'P1', affectedDevices: ['HQ-L3-SW'], affectedUsers: 0,
    businessImpactScore: 80, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ L3 Distribution — VLAN 30 SVI',
    expectedActions: ['show ip interface Vlan30', 'show interface Vlan30', 'check if SVI is up/up', 'verify VLAN 30 exists on trunk', 'no shutdown on SVI'],
    rootCause: 'VLAN 30 SVI administratively shut down after maintenance window — engineer forgot to bring it back up. All management traffic via this gateway is dead.',
    configFix: ['interface Vlan30', ' no shutdown'],
    ccnaConceptMapping: ['2.4 Configure and verify interVLAN routing', '1.1 Explain the role of network components'],
    frameworkMappings: {
      nistCSF: ['DE.CM-1 Network monitored', 'PR.MA-1 Maintenance performed', 'PR.IP-1 Baselines created'],
      iso27001: ['A.8.9 Configuration management', 'A.8.16 Monitoring activities', 'A.5.25 Assessment of information security events'],
      mitreAttack: ['TA0005 Defense Evasion — monitoring disruption'],
      pciDSS: ['R10 Log and monitor all access', 'R1 Network security controls'],
      dpdpAct: [],
    },
    slaMinutes: 30, escalationPath: ['NOC L1', 'NOC L2'],
    logTemplates: [
      { source: 'SNMP', severity: 'critical', message: 'SNMP polling failure: 12 devices unreachable via management VLAN', deviceId: 'HQ-L3-SW' },
      { source: 'SYSLOG', severity: 'warning', message: '%LINK-5-CHANGED: Interface Vlan30, changed state to administratively down', deviceId: 'HQ-L3-SW' },
    ],
  },
  {
    moduleId: 106,
    title: 'Inter-VLAN ACL Blocking Finance to Servers',
    description: 'Finance team (VLAN 10) cannot access file server on VLAN 50. Ping to 10.10.50.10 fails. Other VLANs can reach the server. Routing is functional — ACL suspected.',
    ccnaDomain: 'network_access', ccnaTopics: ['Inter-VLAN Routing', 'ACLs', 'L3 Switch', 'Traffic Filtering'],
    priority: 'P2', affectedDevices: ['HQ-L3-SW'], affectedUsers: 45,
    businessImpactScore: 60, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ L3 Switch — VLAN 10 SVI → VLAN 50 SVI',
    expectedActions: ['show ip route — verify both VLANs connected', 'show access-lists on Vlan10 SVI', 'check ACL direction (in/out)', 'check ACL ordering', 'verify ACL permit for VLAN 10 to 50'],
    rootCause: 'New ACL applied to SVI Vlan10 has implicit deny at end. ACL was meant to restrict VLAN 10 from internet but also blocks inter-VLAN traffic to Server VLAN.',
    configFix: ['ip access-list extended VLAN10_FILTER', ' permit ip 10.10.10.0 0.0.0.255 10.10.50.0 0.0.0.255', ' permit ip 10.10.10.0 0.0.0.255 10.10.20.0 0.0.0.255', ' deny ip 10.10.10.0 0.0.0.255 any log', ' permit ip any any'],
    ccnaConceptMapping: ['2.4 Configure and verify interVLAN routing', '5.3 Configure and verify access control lists'],
    frameworkMappings: {
      nistCSF: ['PR.AC-5 Network integrity protected', 'PR.PT-3 Access to systems controlled'],
      iso27001: ['A.8.20 Network security', 'A.8.3 Information access restriction'],
      mitreAttack: [],
      pciDSS: ['R1 Network security controls', 'R7 Restrict access by business need'],
      dpdpAct: [],
    },
    slaMinutes: 60, escalationPath: ['NOC L1', 'NOC L2', 'Security Team'],
    logTemplates: [
      { source: 'ACL', severity: 'warning', message: '%SEC-6-IPACCESSLOGDP: list VLAN10_FILTER denied ip 10.10.10.50 -> 10.10.50.10, 89 packets', deviceId: 'HQ-L3-SW' },
      { source: 'SYSLOG', severity: 'info', message: 'Finance team: "Cannot access file server since this morning"', deviceId: 'HQ-L3-SW' },
    ],
  },

  // ================================================================
  // MODULE 107: Spanning Tree Protocol
  // ================================================================
  {
    moduleId: 107,
    title: 'Broadcast Storm — Rogue Switch Causing STP Loop',
    description: 'Complete network outage on HQ floor 2. CPU on HQ-ACC-SW1 at 98%. Broadcast traffic flooding all VLAN 10 ports. STP topology change notifications flooding.',
    ccnaDomain: 'network_access', ccnaTopics: ['STP', 'Broadcast Storm', 'Loop Prevention', 'BPDU Guard'],
    priority: 'P1', affectedDevices: ['HQ-ACC-SW1', 'HQ-L3-SW'], affectedUsers: 85,
    businessImpactScore: 95, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Access Layer — full switching domain affected',
    expectedActions: ['show spanning-tree vlan 10', 'show processes cpu sorted', 'check for STP topology changes', 'identify port with excessive BPDUs', 'enable BPDU Guard and storm control'],
    rootCause: 'Employee connected personal unmanaged switch creating a physical loop on VLAN 10. STP disabled on unmanaged switch — broadcast storm collapses network.',
    configFix: ['! Immediate — shut rogue port:', 'interface GigabitEthernet1/0/14', ' shutdown', '! Preventive:', 'interface range GigabitEthernet1/0/10-20', ' spanning-tree portfast', ' spanning-tree bpduguard enable', ' storm-control broadcast level 10.00'],
    ccnaConceptMapping: ['2.3 Configure Layer 2 protocols — Rapid PVST+', '2.4 Configure STP root bridge selection', '5.7 Configure Layer 2 security features'],
    frameworkMappings: {
      nistCSF: ['DE.AE-2 Events analyzed for attack targets', 'RS.MI-1 Incidents contained', 'PR.AC-5 Network integrity'],
      iso27001: ['A.8.20 Network security', 'A.8.22 Segregation of networks', 'A.5.24 Incident management'],
      mitreAttack: ['TA0040 Impact — T1498 Network Denial of Service'],
      pciDSS: ['R1 Network security controls', 'R11 Test security of systems regularly'],
      dpdpAct: [],
    },
    slaMinutes: 15, escalationPath: ['NOC L1', 'NOC L2', 'Network Admin', 'CISO'],
    logTemplates: [
      { source: 'STP', severity: 'critical', message: '%SPANTREE-2-LOOPGUARD_BLOCK: Loop guard blocking port GigabitEthernet1/0/14 on VLAN 10', deviceId: 'HQ-ACC-SW1' },
      { source: 'SYSLOG', severity: 'critical', message: '%CPU-4-THRESH: CPU utilization at 98% — storm-control not configured', deviceId: 'HQ-ACC-SW1' },
      { source: 'STP', severity: 'warning', message: '%SPANTREE-5-TOPOTCHANGE: 47 topology changes in 60 seconds on VLAN 10', deviceId: 'HQ-ACC-SW1' },
    ],
  },
  {
    moduleId: 107,
    title: 'STP Root Bridge Election — Suboptimal Path',
    description: 'STP topology change detected. Access switch HQ-ACC-SW1 has been elected Root Bridge for VLAN 10 instead of the L3 distribution switch. All traffic taking suboptimal paths.',
    ccnaDomain: 'network_access', ccnaTopics: ['STP', 'Root Bridge', 'Bridge Priority', 'BPDU'],
    priority: 'P3', affectedDevices: ['HQ-ACC-SW1', 'HQ-L3-SW'], affectedUsers: 85,
    businessImpactScore: 40, isFalsePositive: false, isNoise: false,
    topologyHint: 'Full HQ switching layer',
    expectedActions: ['show spanning-tree vlan 10', 'identify current root bridge', 'verify bridge priority settings', 'set L3 switch as root primary'],
    rootCause: 'Access switch has default bridge priority (32768) same as distribution switch but lower MAC, winning root election. Suboptimal traffic flow increases latency.',
    configFix: ['! On HQ-L3-DIST-01:', 'spanning-tree vlan 10 root primary', '! Or:', 'spanning-tree vlan 10 priority 4096'],
    ccnaConceptMapping: ['2.3 Configure L2 protocols: Rapid PVST+', '2.4 Configure STP root bridge selection'],
    frameworkMappings: {
      nistCSF: ['PR.IP-1 Configuration baselines', 'ID.AM-1 Physical devices inventoried'],
      iso27001: ['A.8.9 Configuration management', 'A.8.20 Network security'],
      mitreAttack: [],
      pciDSS: ['R1 Network security controls'],
      dpdpAct: [],
    },
    slaMinutes: 180, escalationPath: ['NOC L1', 'NOC L2'],
    logTemplates: [
      { source: 'STP', severity: 'warning', message: '%SPANTREE-5-TOPOTCHANGE: Topology Change on VLAN 10 — new root port Gi1/0/1', deviceId: 'HQ-ACC-SW1' },
      { source: 'STP', severity: 'info', message: 'show spanning-tree: Root ID Priority 32778, Address aa:bb:cc:aa:01:01 (HQ-ACCESS-SW-01)', deviceId: 'HQ-L3-SW' },
    ],
  },

  // ================================================================
  // MODULE 108: Static & Dynamic Routing
  // ================================================================
  {
    moduleId: 108,
    title: 'OSPF Neighbor Down — Branch 1 WAN Link',
    description: 'Branch 1 has lost OSPF adjacency with HQ core router. All Branch 1 traffic fails. 30 users completely offline. WAN link appears physically up.',
    ccnaDomain: 'ip_connectivity', ccnaTopics: ['OSPF', 'Routing', 'Neighbor Adjacency', 'Hello/Dead Timers'],
    priority: 'P1', affectedDevices: ['HQ-CORE-RTR', 'BR1-RTR'], affectedUsers: 30,
    businessImpactScore: 85, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Core Router ↔ Branch 1 WAN',
    expectedActions: ['show ip ospf neighbor', 'show ip ospf interface Gi0/0/2', 'check hello/dead timers', 'verify area ID match', 'check ACL blocking OSPF (protocol 89)'],
    rootCause: 'Hello timer mismatch — HQ set to 10s (default), Branch 1 changed to 5s during optimization attempt. Dead timers differ, preventing adjacency.',
    configFix: ['! On BR1-RTR:', 'interface GigabitEthernet0/0/0', ' ip ospf hello-interval 10', ' ip ospf dead-interval 40'],
    ccnaConceptMapping: ['3.4 Configure and verify single-area OSPFv2', '3.1 Interpret the components of routing table'],
    frameworkMappings: {
      nistCSF: ['DE.CM-1 Network monitored', 'RS.MI-1 Incidents contained', 'PR.IP-1 Configuration baselines'],
      iso27001: ['A.8.9 Configuration management', 'A.8.21 Security of network services', 'A.5.24 Incident management'],
      mitreAttack: ['TA0040 Impact — service disruption'],
      pciDSS: ['R1 Network security controls', 'R10 Log and monitor access'],
      dpdpAct: ['S4 Data breach notification (72h) — if data inaccessible'],
    },
    slaMinutes: 15, escalationPath: ['NOC L1', 'NOC L2', 'Network Admin', 'CISO'],
    logTemplates: [
      { source: 'OSPF', severity: 'critical', message: '%OSPF-5-ADJCHG: Process 1, Nbr 3.3.3.3 on GigabitEthernet0/0/2 from FULL to DOWN, Neighbor Down: Dead timer expired', deviceId: 'HQ-CORE-RTR' },
      { source: 'OSPF', severity: 'warning', message: '%OSPF-4-NBRCHG: Mismatched hello parameters with neighbor 1.1.1.1 on Gi0/0/0 — hello 5 vs peer 10', deviceId: 'BR1-RTR' },
      { source: 'SYSLOG', severity: 'critical', message: 'Branch 1 reports: Complete network outage — all applications unreachable', deviceId: 'BR1-RTR' },
    ],
  },
  {
    moduleId: 108,
    title: 'Static Route Black Hole — Branch 3 Backup Link',
    description: 'Traffic destined for 10.40.10.0/24 via serial backup being silently dropped. Branch 3 users intermittently lose connectivity when primary path flaps.',
    ccnaDomain: 'ip_connectivity', ccnaTopics: ['Static Routes', 'Floating Static', 'Administrative Distance'],
    priority: 'P2', affectedDevices: ['HQ-CORE-RTR', 'BR3-RTR'], affectedUsers: 15,
    businessImpactScore: 50, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Core ↔ Branch 3 Serial WAN',
    expectedActions: ['show ip route 10.40.10.0', 'trace to 10.40.10.1', 'check next-hop reachability', 'verify static route next-hop is correct', 'check serial interface status'],
    rootCause: 'Static route points to wrong next-hop 10.0.3.3 (typo) instead of 10.0.3.2. Route installed but next-hop unreachable — traffic black-holed.',
    configFix: ['no ip route 10.40.10.0 255.255.255.0 10.0.3.3', 'ip route 10.40.10.0 255.255.255.0 10.0.3.2 200'],
    ccnaConceptMapping: ['3.2 Configure and verify static routes', '3.1 Interpret the components of routing table'],
    frameworkMappings: {
      nistCSF: ['PR.IP-1 Configuration baselines', 'DE.AE-3 Event data aggregated'],
      iso27001: ['A.8.9 Configuration management', 'A.8.21 Security of network services'],
      mitreAttack: [],
      pciDSS: ['R1 Network security controls'],
      dpdpAct: [],
    },
    slaMinutes: 45, escalationPath: ['NOC L1', 'NOC L2'],
    logTemplates: [
      { source: 'ROUTING', severity: 'warning', message: '%IP-4-NOTFOUND: Next-hop 10.0.3.3 for route 10.40.10.0/24 not in ARP table', deviceId: 'HQ-CORE-RTR' },
      { source: 'ICMP', severity: 'info', message: 'Traceroute to 10.40.10.1: 1 10.0.3.1 2ms 2 * * * (timeout)', deviceId: 'HQ-CORE-RTR' },
    ],
  },

  // ================================================================
  // MODULE 109: Network Security Fundamentals
  // ================================================================
  {
    moduleId: 109,
    title: 'Port Security Violation — Unauthorized Device',
    description: 'Port Gi1/0/12 on access switch in err-disabled state. Port security violation triggered. Potential unauthorized device connected to network.',
    ccnaDomain: 'security', ccnaTopics: ['Port Security', 'MAC Filtering', 'err-disabled', '802.1X'],
    priority: 'P2', affectedDevices: ['HQ-ACC-SW1'], affectedUsers: 1,
    businessImpactScore: 60, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Access Switch port Gi1/0/12',
    expectedActions: ['show port-security interface Gi1/0/12', 'show interfaces Gi1/0/12 status', 'check violation MAC address', 'determine if device is authorized', 'recover port if legitimate'],
    rootCause: 'Employee connected a personal switch/hub to port, exceeding max MAC address limit of 2. Port shut down per violation policy.',
    configFix: ['interface GigabitEthernet1/0/12', ' shutdown', ' no shutdown', '! Or with errdisable recovery:', 'errdisable recovery cause psecure-violation', 'errdisable recovery interval 300'],
    ccnaConceptMapping: ['5.7 Configure Layer 2 security features', '2.1 Configure and verify VLANs spanning multiple switches'],
    frameworkMappings: {
      nistCSF: ['PR.AC-1 Identities managed', 'PR.AC-7 Users authenticated', 'DE.CM-7 Unauthorized devices monitored'],
      iso27001: ['A.8.1 User endpoint devices', 'A.8.20 Network security', 'A.6.7 Remote working'],
      mitreAttack: ['TA0001 Initial Access — unauthorized physical access', 'TA0008 Lateral Movement'],
      pciDSS: ['R1 Network security controls', 'R9 Restrict physical access', 'R12 Organizational policies'],
      dpdpAct: ['S8 Duties of Data Fiduciary'],
    },
    slaMinutes: 90, escalationPath: ['NOC L1', 'Security Team', 'HR (if unauthorized)'],
    logTemplates: [
      { source: 'PORTSEC', severity: 'critical', message: '%PM-4-ERR_DISABLE: psecure-violation error detected on Gi1/0/12, putting Gi1/0/12 in err-disable state', deviceId: 'HQ-ACC-SW1' },
      { source: 'PORTSEC', severity: 'warning', message: '%PORT_SECURITY-2-PSECURE_VIOLATION: Security violation on Gi1/0/12 — MAC ff:ff:ff:00:00:01 (3rd MAC on port, max 2)', deviceId: 'HQ-ACC-SW1' },
    ],
  },
  {
    moduleId: 109,
    title: 'SSH Brute Force Detected — Edge Router',
    description: 'Security monitoring detects 500+ failed SSH login attempts against HQ core router from external IP 185.143.223.55 in last 15 minutes. Active attack.',
    ccnaDomain: 'security', ccnaTopics: ['SSH', 'Management Plane Security', 'Login Security', 'VTY ACLs'],
    priority: 'P1', affectedDevices: ['HQ-CORE-RTR', 'HQ-FW'], affectedUsers: 0,
    businessImpactScore: 70, isFalsePositive: false, isNoise: false,
    topologyHint: 'External → ISP → HQ Core Router',
    expectedActions: ['show login failures', 'show ssh', 'check if SSH is exposed to outside', 'verify VTY ACL', 'block source IP on firewall', 'enable login block-for'],
    rootCause: 'VTY lines accessible from all interfaces including WAN-facing. No ACL restricting SSH source to management network only.',
    configFix: ['ip access-list standard VTY_ACCESS', ' permit 10.10.30.0 0.0.0.255', ' deny any log', 'line vty 0 4', ' access-class VTY_ACCESS in', 'login block-for 120 attempts 5 within 60'],
    ccnaConceptMapping: ['5.1 Define key security concepts', '5.3 Configure device access control', '5.4 Configure and verify access control lists'],
    frameworkMappings: {
      nistCSF: ['DE.CM-1 Network monitored', 'DE.AE-2 Events analyzed', 'RS.AN-1 Notifications investigated', 'PR.AC-4 Access permissions managed'],
      iso27001: ['A.8.5 Secure authentication', 'A.8.20 Network security', 'A.5.24 Incident management planning'],
      mitreAttack: ['TA0006 Credential Access — T1110 Brute Force', 'TA0001 Initial Access'],
      pciDSS: ['R1 Network security controls', 'R2 Apply secure configurations', 'R8 Identify users and authenticate', 'R10 Log and monitor all access'],
      dpdpAct: ['S4 Data breach notification — credential compromise attempt'],
    },
    slaMinutes: 15, escalationPath: ['NOC L1', 'SOC L1', 'Incident Response'],
    logTemplates: [
      { source: 'SSH', severity: 'critical', message: '%SEC_LOGIN-5-LOGIN_FAILED: Login failed [user: admin] [Source: 185.143.223.55] [localport: 22] [Reason: Invalid password] at 14:23:45 IST', deviceId: 'HQ-CORE-RTR' },
      { source: 'SSH', severity: 'critical', message: '%SEC_LOGIN-1-QUIET_MODE_ON: Still timeleft for watching 48, [user: root] [Source: 185.143.223.55] — 523 failed attempts', deviceId: 'HQ-CORE-RTR' },
      { source: 'FIREWALL', severity: 'warning', message: '%ASA-4-106023: Multiple SSH connection attempts from 185.143.223.55 — rate exceeds threshold', deviceId: 'HQ-FW' },
    ],
  },

  // ================================================================
  // MODULE 110: WAN Technologies
  // ================================================================
  {
    moduleId: 110,
    title: 'VPN Tunnel Failure — Cloud Edge S2S',
    description: 'Site-to-Site VPN between HQ and Azure cloud gateway is down. Cloud workloads unreachable. IKE Phase 2 negotiation failing. 50 users without cloud access.',
    ccnaDomain: 'security', ccnaTopics: ['VPN', 'IPSec', 'IKE', 'WAN Technologies'],
    priority: 'P1', affectedDevices: ['HQ-CORE-RTR', 'HQ-CLOUD'], affectedUsers: 50,
    businessImpactScore: 85, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Core Router ↔ Azure Cloud Edge',
    expectedActions: ['show crypto isakmp sa', 'show crypto ipsec sa', 'debug crypto ikev2', 'verify pre-shared key', 'check transform set'],
    rootCause: 'Cloud-side VPN gateway recreated after Azure maintenance. Pre-shared key changed but HQ side not updated. IKE Phase 1 auth failure.',
    configFix: ['crypto isakmp key NEW-PSK-2026 address 10.0.4.1', '! Also verify:', 'crypto ipsec transform-set AES256-SHA esp-aes 256 esp-sha-hmac'],
    ccnaConceptMapping: ['5.1 Define key security concepts', '5.5 Configure site-to-site VPN', '3.5 Describe first hop redundancy protocol'],
    frameworkMappings: {
      nistCSF: ['PR.DS-2 Data-in-transit protected', 'PR.AC-5 Network integrity', 'RS.MI-1 Incidents contained'],
      iso27001: ['A.8.24 Use of cryptography', 'A.8.21 Security of network services', 'A.5.19 Supplier relationships'],
      mitreAttack: ['TA0040 Impact — service disruption'],
      pciDSS: ['R4 Protect cardholder data with strong cryptography during transmission', 'R1 Network security controls'],
      dpdpAct: ['S17 Cross-border data transfer', 'S8 Duties of Data Fiduciary — encryption'],
    },
    slaMinutes: 30, escalationPath: ['NOC L1', 'NOC L2', 'Cloud Admin', 'CISO'],
    logTemplates: [
      { source: 'CRYPTO', severity: 'critical', message: '%CRYPTO-4-IKMP_NO_SA: IKE message from 10.0.4.1 has no valid SA — Phase 1 failed', deviceId: 'HQ-CORE-RTR' },
      { source: 'CRYPTO', severity: 'warning', message: '%CRYPTO-6-IKMP_AUTH_FAIL: Authentication failure with peer 10.0.4.1 — pre-shared key mismatch', deviceId: 'HQ-CORE-RTR' },
    ],
  },
  {
    moduleId: 110,
    title: 'WAN Link Failover Not Working — Branch 3 Serial Backup',
    description: 'Branch 3 primary WAN link went down but traffic did not failover to serial backup. Floating static route should have activated. Branch 3 completely isolated.',
    ccnaDomain: 'ip_connectivity', ccnaTopics: ['WAN', 'Failover', 'Floating Static Routes', 'Administrative Distance'],
    priority: 'P1', affectedDevices: ['HQ-CORE-RTR', 'BR3-RTR'], affectedUsers: 15,
    businessImpactScore: 70, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ → Branch 3 primary + serial backup paths',
    expectedActions: ['show ip route', 'verify floating static route exists', 'check AD values', 'verify serial interface status', 'ensure primary route withdrawn when link down'],
    rootCause: 'Floating static route configured with AD 200 but primary OSPF route not withdrawing because physical interface stays up (carrier provided keepalive). Need IP SLA tracking.',
    configFix: ['! Add IP SLA to detect remote end unreachable:', 'ip sla 1', ' icmp-echo 10.0.1.2', ' frequency 10', 'ip sla schedule 1 life forever start-time now', 'track 1 ip sla 1 reachability', 'ip route 10.40.10.0 255.255.255.0 10.0.3.2 200 track 1'],
    ccnaConceptMapping: ['3.2 Configure and verify static routes including floating static', '3.1 Interpret routing table', '4.7 Describe wireless principles'],
    frameworkMappings: {
      nistCSF: ['PR.IP-9 Response and recovery plans tested', 'ID.BE-5 Resilience requirements'],
      iso27001: ['A.8.14 Redundancy of information processing facilities', 'A.5.30 ICT readiness for business continuity'],
      mitreAttack: [],
      pciDSS: ['R1 Network security controls'],
      dpdpAct: [],
    },
    slaMinutes: 30, escalationPath: ['NOC L1', 'NOC L2', 'Network Admin'],
    logTemplates: [
      { source: 'ROUTING', severity: 'critical', message: 'Branch 3 unreachable — OSPF route active but no data passing. Serial backup not activated.', deviceId: 'HQ-CORE-RTR' },
      { source: 'SYSLOG', severity: 'warning', message: 'Interface Se0/1/0 is up/up but remote peer not responding to ICMP', deviceId: 'HQ-CORE-RTR' },
    ],
  },

  // ================================================================
  // MODULE 111: Wireless Networks
  // ================================================================
  {
    moduleId: 111,
    title: 'Rogue AP Detected — Corporate Building Floor 3',
    description: 'Wireless IDS detects unauthorized SSID "CORP-FREE-WIFI" broadcasting on floor 3. MAC address does not match any registered AP. Possible evil twin attack for credential theft.',
    ccnaDomain: 'security', ccnaTopics: ['Wireless', 'Rogue AP', 'Evil Twin', 'Wireless Security'],
    priority: 'P1', affectedDevices: ['HQ-WLC'], affectedUsers: 0,
    businessImpactScore: 85, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Wireless Controller — floor 3 RF zone',
    expectedActions: ['check WLC rogue AP report', 'identify rogue MAC and location', 'classify as malicious/contained', 'locate device physically', 'shut down rogue', 'alert security team'],
    rootCause: 'Employee set up personal hotspot mimicking corporate SSID. WPA2 credentials at risk if users connect to fake AP instead of legitimate infrastructure.',
    configFix: ['! On HQ-WLC-01:', '! Enable rogue AP containment:', 'config rogue ap classify malicious notify all', 'config rogue ap rldp enable', '! Physical: Remove unauthorized device'],
    ccnaConceptMapping: ['1.11 Describe wireless principles', '5.1 Define key security concepts', '5.7 Configure L2 security features'],
    frameworkMappings: {
      nistCSF: ['DE.CM-7 Monitoring for unauthorized devices', 'DE.AE-1 Baseline established', 'RS.AN-1 Notifications investigated'],
      iso27001: ['A.8.20 Network security', 'A.7.1 Physical security perimeters', 'A.8.1 User endpoint devices'],
      mitreAttack: ['TA0001 Initial Access — T1557 Adversary-in-the-Middle', 'TA0006 Credential Access — T1556 Modify Authentication Process'],
      pciDSS: ['R1 Network security controls', 'R11 Test security regularly', 'R12 Organizational security policies'],
      dpdpAct: ['S8 Duties of Data Fiduciary — protect personal data'],
    },
    slaMinutes: 30, escalationPath: ['NOC L1', 'SOC L1', 'Physical Security', 'HR'],
    logTemplates: [
      { source: 'WIRELESS', severity: 'critical', message: 'Rogue AP detected: SSID "CORP-FREE-WIFI", MAC ee:ff:00:11:22:33, Channel 6, RSSI -45dBm (close proximity)', deviceId: 'HQ-WLC' },
      { source: 'IDS', severity: 'critical', message: 'Wireless IDS: Potential evil twin — SSID matches corporate naming pattern but unknown BSSID', deviceId: 'HQ-WLC' },
      { source: 'SYSLOG', severity: 'warning', message: '3 client devices attempted to associate with rogue AP in last 10 minutes', deviceId: 'HQ-WLC' },
    ],
  },
  {
    moduleId: 111,
    title: 'Wireless Deauthentication Attack — Conference Room',
    description: 'Conference room Wi-Fi users repeatedly disconnected during board meeting. WLC logs show burst of deauthentication frames. Wireless DoS attack suspected.',
    ccnaDomain: 'security', ccnaTopics: ['Wireless', '802.11 Security', 'Deauth Attack', 'WPA3'],
    priority: 'P2', affectedDevices: ['HQ-WLC'], affectedUsers: 15,
    businessImpactScore: 65, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Wireless Controller — conference room AP',
    expectedActions: ['check WLC deauth frame counters', 'identify source MAC of deauth frames', 'enable management frame protection (802.11w)', 'consider WPA3 migration', 'locate attacker device'],
    rootCause: 'External actor using aircrack-ng to send spoofed deauthentication frames to conference room AP. 802.11w (MFP) not enabled, so management frames are unprotected.',
    configFix: ['! On HQ-WLC-01:', 'config wlan security pmf required 1', '! Enable 802.11w Management Frame Protection', '! Consider migration to WPA3-Enterprise for MFP by default'],
    ccnaConceptMapping: ['1.11 Describe wireless principles', '5.1 Define key security concepts', '1.11a Compare wireless standards'],
    frameworkMappings: {
      nistCSF: ['DE.CM-1 Network monitored', 'RS.MI-1 Incidents contained', 'PR.DS-2 Data-in-transit protected'],
      iso27001: ['A.8.20 Network security', 'A.5.24 Incident management planning'],
      mitreAttack: ['TA0040 Impact — T1498 Network Denial of Service', 'TA0042 Resource Development'],
      pciDSS: ['R1 Network security controls', 'R11 Test security systems regularly'],
      dpdpAct: [],
    },
    slaMinutes: 60, escalationPath: ['NOC L1', 'SOC L1', 'Physical Security'],
    logTemplates: [
      { source: 'WIRELESS', severity: 'critical', message: 'WLC: 847 deauthentication frames received for AP-CONF-ROOM-01 in 60 seconds — DoS threshold exceeded', deviceId: 'HQ-WLC' },
      { source: 'SYSLOG', severity: 'warning', message: 'Client disassociation storm: 12 clients forcefully disconnected from CORP-SECURE', deviceId: 'HQ-WLC' },
    ],
  },

  // ================================================================
  // MODULE 112: Network Automation & APIs
  // ================================================================
  {
    moduleId: 112,
    title: 'Failed Config Push — Ansible Partial Deployment',
    description: 'Automated OSPF configuration push to Branch 3 router failed mid-deployment. Router may be in inconsistent state. Ansible playbook returned SSH timeout error at step 3/5.',
    ccnaDomain: 'automation', ccnaTopics: ['Network Automation', 'Configuration Management', 'REST API', 'Ansible'],
    priority: 'P2', affectedDevices: ['BR3-RTR'], affectedUsers: 15,
    businessImpactScore: 50, isFalsePositive: false, isNoise: false,
    topologyHint: 'Management station → Branch 3 Router',
    expectedActions: ['show running-config on BR3-RTR', 'compare with intended config', 'check partial config applied', 'verify OSPF state', 'rollback or complete push'],
    rootCause: 'Ansible playbook failed at step 3/5 — SSH session timed out. OSPF network statement partially applied, area mismatch introduced.',
    configFix: ['! Rollback partial config on BR3-RTR:', 'router ospf 1', ' no network 10.40.10.0 0.0.0.255 area 0', ' network 10.40.10.0 0.0.0.255 area 3'],
    ccnaConceptMapping: ['6.1 Explain how automation impacts network management', '6.2 Compare traditional vs controller-based networking', '6.4 Describe REST-based APIs'],
    frameworkMappings: {
      nistCSF: ['PR.IP-1 Configuration baselines', 'PR.IP-3 Configuration change control', 'DE.CM-1 Network monitored'],
      iso27001: ['A.8.9 Configuration management', 'A.8.32 Change management', 'A.8.25 Secure development lifecycle'],
      mitreAttack: ['TA0002 Execution — automated config change'],
      pciDSS: ['R2 Apply secure configurations', 'R6 Develop and maintain secure systems'],
      dpdpAct: [],
    },
    slaMinutes: 60, escalationPath: ['NOC L1', 'DevOps', 'Network Admin'],
    logTemplates: [
      { source: 'AUTOMATION', severity: 'error', message: 'Ansible: TASK [configure_ospf] FAILED — SSH connection timed out after 30s', deviceId: 'BR3-RTR' },
      { source: 'OSPF', severity: 'warning', message: '%OSPF-4-AREACHANGE: Process 1, Network 10.40.10.0/24 moved from area 3 to area 0', deviceId: 'BR3-RTR' },
    ],
  },
  {
    moduleId: 112,
    title: 'REST API Authentication Failure — Monitoring Platform',
    description: 'Network monitoring platform lost API connectivity to 4 devices after token rotation. Dashboard showing stale data. Automated remediation scripts not executing.',
    ccnaDomain: 'automation', ccnaTopics: ['REST API', 'Authentication', 'JSON', 'API Tokens'],
    priority: 'P2', affectedDevices: ['HQ-CORE-RTR', 'BR1-RTR', 'BR2-RTR', 'HQ-L3-SW'], affectedUsers: 0,
    businessImpactScore: 45, isFalsePositive: false, isNoise: false,
    topologyHint: 'Management station API → all managed devices',
    expectedActions: ['check API response codes (401 Unauthorized)', 'verify API token expiration', 'rotate and update tokens', 'test with curl/Postman', 'verify RESTCONF/NETCONF configuration'],
    rootCause: 'API tokens rotated as part of quarterly security policy but monitoring platform configuration not updated with new tokens. All API calls returning 401.',
    configFix: ['! On each device:', 'restconf', 'ip http secure-server', 'ip http authentication local', '! Update monitoring platform with new API tokens', '! Test: curl -k https://10.0.0.1/restconf/data/native -u admin:newpassword'],
    ccnaConceptMapping: ['6.4 Describe characteristics of REST-based APIs', '6.3 Describe controller-based and software-defined architectures', '6.1 Explain how automation impacts network management'],
    frameworkMappings: {
      nistCSF: ['PR.AC-1 Identities and credentials managed', 'PR.AC-4 Access permissions managed', 'DE.CM-1 Network monitored'],
      iso27001: ['A.8.5 Secure authentication', 'A.8.9 Configuration management', 'A.5.17 Authentication information'],
      mitreAttack: [],
      pciDSS: ['R8 Identify users and authenticate', 'R2 Apply secure configurations'],
      dpdpAct: [],
    },
    slaMinutes: 120, escalationPath: ['NOC L1', 'DevOps'],
    logTemplates: [
      { source: 'API', severity: 'error', message: 'RESTCONF: 401 Unauthorized — GET /restconf/data/native from monitoring.internal.com', deviceId: 'HQ-CORE-RTR' },
      { source: 'MONITORING', severity: 'warning', message: 'Zabbix: 4 hosts returning API auth error — data stale for 45 minutes', deviceId: 'HQ-SRV' },
    ],
  },

  // ================================================================
  // MODULE 113: Network Troubleshooting
  // ================================================================
  {
    moduleId: 113,
    title: 'Multi-Layer Failure — Application "Works from Some PCs"',
    description: 'Critical CRM application works from some workstations but not others on the same VLAN. No pattern visible. Layer 1-4 all appear functional. Application team blames network.',
    ccnaDomain: 'ip_connectivity', ccnaTopics: ['Troubleshooting', 'OSI Model', 'Systematic Methodology', 'Layer Isolation'],
    priority: 'P2', affectedDevices: ['HQ-L3-SW', 'HQ-ACC-SW1', 'HQ-FW'], affectedUsers: 20,
    businessImpactScore: 55, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Access → Distribution → Firewall → Server',
    expectedActions: ['ping gateway from affected vs working PCs', 'compare IP config (subnet, DNS, gateway)', 'check MTU along path', 'verify TCP MSS on firewall', 'test with different application ports'],
    rootCause: 'Firewall TCP MSS clamping set to 1300 bytes. VPN traffic adds overhead. Some PCs send jumbo frames that get fragmented and dropped. PCs with standard 1500 MTU work fine.',
    configFix: ['! On HQ-FW-01:', 'sysopt connection tcpmss 1380', '! Or on router:', 'interface GigabitEthernet0/0/0', ' ip tcp adjust-mss 1380'],
    ccnaConceptMapping: ['1.5 Compare TCP and UDP', '1.4 Identify interface and cable issues', '3.3 Describe the role of DHCP in IP connectivity'],
    frameworkMappings: {
      nistCSF: ['DE.AE-3 Event data aggregated', 'PR.IP-1 Configuration baselines'],
      iso27001: ['A.8.9 Configuration management', 'A.8.10 Information deletion'],
      mitreAttack: [],
      pciDSS: ['R1 Network security controls'],
      dpdpAct: [],
    },
    slaMinutes: 90, escalationPath: ['NOC L1', 'NOC L2', 'Application Team'],
    logTemplates: [
      { source: 'FIREWALL', severity: 'warning', message: '%ASA-4-325002: Duplicate TCP SYN with different MSS from 10.10.10.42 — possible MTU issue', deviceId: 'HQ-FW' },
      { source: 'SYSLOG', severity: 'info', message: 'CRM team: "App works on my laptop but not on desktop in same room"', deviceId: 'HQ-SRV' },
    ],
  },
  {
    moduleId: 113,
    title: 'Intermittent Packet Loss — No Clear Pattern',
    description: 'Multiple users report "slowness" but monitoring shows no alerts. Intermittent 2-5% packet loss on HQ core router uplink. Not constant — occurs in 30-second bursts.',
    ccnaDomain: 'ip_connectivity', ccnaTopics: ['Troubleshooting', 'QoS', 'Buffer Overflow', 'Interface Queuing'],
    priority: 'P2', affectedDevices: ['HQ-CORE-RTR'], affectedUsers: 50,
    businessImpactScore: 45, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Core Router — ISP uplink',
    expectedActions: ['show interface Gi0/0/0 — check output drops', 'show buffers', 'show policy-map interface', 'check for microbursts', 'implement QoS queuing'],
    rootCause: 'No QoS configured. Backup job runs every 30 minutes, saturating uplink for 30 seconds. During saturation, tail-drop causes random packet loss for all users.',
    configFix: ['! Implement basic QoS:', 'class-map match-any CRITICAL', ' match protocol https', 'policy-map WAN-QOS', ' class CRITICAL', '  bandwidth percent 60', ' class class-default', '  fair-queue', 'interface GigabitEthernet0/0/0', ' service-policy output WAN-QOS'],
    ccnaConceptMapping: ['4.6 Describe the need for QoS mechanisms', '1.4 Identify interface issues', '4.1 Configure and verify inside source NAT'],
    frameworkMappings: {
      nistCSF: ['PR.PT-4 Communications and control networks protected', 'DE.AE-1 Baseline established'],
      iso27001: ['A.8.21 Security of network services', 'A.8.16 Monitoring activities'],
      mitreAttack: [],
      pciDSS: ['R1 Network security controls'],
      dpdpAct: [],
    },
    slaMinutes: 120, escalationPath: ['NOC L1', 'NOC L2'],
    logTemplates: [
      { source: 'SYSLOG', severity: 'warning', message: 'Interface Gi0/0/0: 1,432 output drops in last 5 minutes — queue overflow', deviceId: 'HQ-CORE-RTR' },
      { source: 'SNMP', severity: 'info', message: 'Bandwidth utilization on Gi0/0/0: 98% for 30s every 30m — correlates with backup schedule', deviceId: 'HQ-CORE-RTR' },
    ],
  },

  // ================================================================
  // MODULE 114: Network Monitoring & Visibility
  // ================================================================
  {
    moduleId: 114,
    title: 'SNMP Community String Rotation — Monitoring Blind',
    description: 'Network monitoring platform shows 6 devices as "unreachable" but they are actually up. SNMP community string was rotated but not updated on all devices.',
    ccnaDomain: 'automation', ccnaTopics: ['SNMP', 'Network Monitoring', 'Management Protocols', 'SNMPv3'],
    priority: 'P3', affectedDevices: ['BR1-RTR', 'BR2-RTR', 'BR3-RTR', 'HQ-ACC-SW1', 'HQ-WLC', 'HQ-FW'], affectedUsers: 0,
    businessImpactScore: 40, isFalsePositive: false, isNoise: false,
    topologyHint: 'All branch and some HQ devices',
    expectedActions: ['show snmp community', 'verify SNMP version', 'check SNMP ACLs', 'update community string on affected devices', 'test with snmpwalk'],
    rootCause: 'Security team rotated SNMP community string on monitoring platform but only updated HQ core devices. Branch routers and several HQ devices still use old string.',
    configFix: ['! On each affected device:', 'no snmp-server community OLD-STRING ro', 'snmp-server community NEW-STRING-2026 ro SNMP_ACL', '! Better: Migrate to SNMPv3:', 'snmp-server group NOC-GROUP v3 priv', 'snmp-server user nocadmin NOC-GROUP v3 auth sha NewPass priv aes 128 PrivPass'],
    ccnaConceptMapping: ['4.5 Describe the use of syslog features', '6.1 Explain how automation impacts network management'],
    frameworkMappings: {
      nistCSF: ['DE.CM-1 Network monitored', 'PR.AC-1 Identities managed', 'PR.IP-3 Configuration change control'],
      iso27001: ['A.8.5 Secure authentication', 'A.8.9 Configuration management', 'A.8.16 Monitoring activities'],
      mitreAttack: ['TA0006 Credential Access — SNMP community exposure'],
      pciDSS: ['R2 Apply secure configurations', 'R8 Identify and authenticate', 'R10 Log and monitor all access'],
      dpdpAct: [],
    },
    slaMinutes: 120, escalationPath: ['NOC L1', 'NOC L2'],
    logTemplates: [
      { source: 'SNMP', severity: 'warning', message: '%SNMP-3-AUTHFAIL: Authentication failure for SNMP request from 10.10.30.5', deviceId: 'BR1-RTR' },
      { source: 'MONITORING', severity: 'error', message: 'Zabbix: 6 hosts unreachable — SNMP timeout after 3 retries', deviceId: 'HQ-SRV' },
    ],
  },
  {
    moduleId: 114,
    title: 'NetFlow Anomaly — Unusual Data Exfiltration Pattern',
    description: 'NetFlow analysis reveals 2.3GB upload to external IP 45.33.32.100 from server 10.10.50.10 between 2:00-4:00 AM. Normal baseline is <100MB during off-hours. Possible data exfiltration.',
    ccnaDomain: 'automation', ccnaTopics: ['NetFlow', 'Traffic Analysis', 'Baseline', 'Anomaly Detection'],
    priority: 'P1', affectedDevices: ['HQ-CORE-RTR', 'HQ-FW', 'HQ-SRV'], affectedUsers: 0,
    businessImpactScore: 95, isFalsePositive: false, isNoise: false,
    topologyHint: 'Server VLAN 50 → Firewall → ISP → External',
    expectedActions: ['analyze NetFlow data for source/dest/protocol', 'check firewall connection log', 'identify process on server', 'correlate with user login logs', 'contain if malicious', 'preserve evidence'],
    rootCause: 'Compromised service account on HQ-INFRA-SRV-01 used to exfiltrate database dump to external C2 server via HTTPS. NetFlow baseline deviation detected the anomaly.',
    configFix: ['! Immediate containment:', 'access-list 150 deny ip host 10.10.50.10 host 45.33.32.100 log', 'interface GigabitEthernet0/0/0', ' ip access-group 150 out', '! Preserve NetFlow evidence for forensics'],
    ccnaConceptMapping: ['4.5 Describe the use of syslog features', '5.1 Define key security concepts', '6.1 Explain how automation impacts network management'],
    frameworkMappings: {
      nistCSF: ['DE.AE-1 Baseline established', 'DE.AE-2 Events analyzed', 'DE.CM-1 Network monitored', 'RS.AN-1 Notifications investigated'],
      iso27001: ['A.8.16 Monitoring activities', 'A.5.24 Incident management', 'A.5.25 Assessment of security events', 'A.5.28 Collection of evidence'],
      mitreAttack: ['TA0010 Exfiltration — T1048 Exfiltration Over Alternative Protocol', 'TA0011 Command and Control', 'TA0009 Collection'],
      pciDSS: ['R10 Log and monitor all access', 'R12 Organizational policies', 'R11 Test security regularly'],
      dpdpAct: ['S4 Data breach notification within 72 hours', 'S8 Duties of Data Fiduciary', 'S7 Rights of Data Principals'],
    },
    slaMinutes: 15, escalationPath: ['NOC L1', 'SOC L1', 'SOC L2', 'Incident Response', 'CISO', 'Legal/DPO'],
    logTemplates: [
      { source: 'NETFLOW', severity: 'critical', message: 'Anomaly: 10.10.50.10 → 45.33.32.100:443 — 2.3GB uploaded between 02:00-04:00 IST (baseline: <100MB)', deviceId: 'HQ-CORE-RTR' },
      { source: 'FIREWALL', severity: 'warning', message: '%ASA-6-302013: Built outbound TCP connection for 10.10.50.10/49821 to 45.33.32.100/443 — duration 2h', deviceId: 'HQ-FW' },
      { source: 'SYSLOG', severity: 'critical', message: 'SOC Alert: Off-hours data transfer exceeds 20x baseline — possible exfiltration. PRESERVE ALL LOGS.', deviceId: 'HQ-SRV' },
    ],
  },

  // ================================================================
  // MODULE 115: SOC-Network Integration Capstone
  // ================================================================
  {
    moduleId: 115,
    title: 'Multi-Stage Attack — Reconnaissance to Lateral Movement',
    description: 'SOC detects sequential attack chain: 1) External port scan at 01:00 IST, 2) SSH brute force on edge router at 01:30, 3) Successful login at 02:15, 4) Internal reconnaissance from compromised device at 02:30. Active incident.',
    ccnaDomain: 'security', ccnaTopics: ['Network Forensics', 'Attack Patterns', 'Incident Response', 'Containment'],
    priority: 'P1', affectedDevices: ['HQ-CORE-RTR', 'HQ-FW', 'HQ-L3-SW', 'ISP-RTR'], affectedUsers: 250,
    businessImpactScore: 100, isFalsePositive: false, isNoise: false,
    topologyHint: 'External → ISP → HQ Core → Internal network — full attack path',
    expectedActions: ['correlate all log sources', 'identify attacker IP', 'determine compromised accounts', 'map lateral movement path', 'contain at network boundary', 'preserve evidence', 'activate IR playbook'],
    rootCause: 'Attacker exploited exposed SSH on edge router (no VTY ACL). After brute-forcing admin account, pivoted internally to scan for vulnerable devices. Active APT-style intrusion.',
    configFix: ['! IMMEDIATE CONTAINMENT:', 'interface GigabitEthernet0/0/0', ' shutdown', '! Block attacker IP:', 'access-list 199 deny ip host 185.143.223.55 any log', '! Change all credentials:', 'username admin secret NEW-EMERGENCY-PASS', '! After forensics:', 'ip access-list standard VTY_ACCESS', ' permit 10.10.30.0 0.0.0.255', ' deny any log'],
    ccnaConceptMapping: ['5.1 Define key security concepts', '5.3 Configure device access control', '5.7 Configure L2 security features', '3.4 Configure OSPF', '1.5 Compare TCP and UDP'],
    frameworkMappings: {
      nistCSF: ['DE.AE-2 Events analyzed', 'DE.CM-1 Network monitored', 'RS.RP-1 Response plan executed', 'RS.MI-1 Incidents contained', 'RS.AN-1 Notifications investigated', 'RC.RP-1 Recovery plan executed'],
      iso27001: ['A.5.24 Incident management planning', 'A.5.25 Assessment of security events', 'A.5.26 Response to security incidents', 'A.5.28 Collection of evidence', 'A.8.20 Network security'],
      mitreAttack: ['TA0043 Reconnaissance — T1595 Active Scanning', 'TA0001 Initial Access — T1110 Brute Force', 'TA0006 Credential Access', 'TA0007 Discovery — T1046 Network Service Scanning', 'TA0008 Lateral Movement'],
      pciDSS: ['R1 Network security', 'R2 Secure configurations', 'R5 Protect against malware', 'R8 Authenticate access', 'R10 Log and monitor', 'R11 Test security', 'R12 Organizational policies'],
      dpdpAct: ['S4 Data breach notification within 72 hours', 'S8 Duties of Data Fiduciary', 'S7 Rights of Data Principals'],
    },
    slaMinutes: 15, escalationPath: ['NOC L1', 'SOC L1', 'SOC L2', 'Incident Response', 'CISO', 'Legal/DPO', 'CEO'],
    logTemplates: [
      { source: 'FIREWALL', severity: 'critical', message: '%ASA-2-106001: Port scan detected from 185.143.223.55 — 1,247 ports scanned in 120 seconds', deviceId: 'HQ-FW' },
      { source: 'SSH', severity: 'critical', message: '%SEC_LOGIN-5-LOGIN_SUCCESS: Login Success [user: admin] [Source: 185.143.223.55] after 523 failed attempts', deviceId: 'HQ-CORE-RTR' },
      { source: 'SYSLOG', severity: 'critical', message: 'OSPF: New SSH session from compromised router scanning 10.10.0.0/16 — internal recon detected', deviceId: 'HQ-L3-SW' },
      { source: 'SECURITY', severity: 'critical', message: 'SOC: ACTIVE INCIDENT — Multi-stage attack in progress. Attacker has network-level access. CONTAIN IMMEDIATELY.', deviceId: 'HQ-CORE-RTR' },
    ],
  },
  {
    moduleId: 115,
    title: 'Post-Incident Network Hardening Assessment',
    description: 'Following yesterday\'s security incident, CISO requests comprehensive network security audit. Multiple gaps identified: no VTY ACLs, SNMP v2c, no storm control, weak password policy. Remediation required.',
    ccnaDomain: 'security', ccnaTopics: ['Network Hardening', 'Security Audit', 'Best Practices', 'Defense in Depth'],
    priority: 'P2', affectedDevices: ['HQ-CORE-RTR', 'HQ-L3-SW', 'HQ-ACC-SW1', 'BR1-RTR', 'BR2-RTR', 'BR3-RTR', 'HQ-FW'], affectedUsers: 0,
    businessImpactScore: 80, isFalsePositive: false, isNoise: false,
    topologyHint: 'Enterprise-wide — all devices',
    expectedActions: ['audit VTY ACLs on all devices', 'check SNMP version and community strings', 'verify port security configuration', 'check STP guard features', 'verify password complexity', 'check SSH version', 'verify AAA configuration', 'document all findings'],
    rootCause: 'Systematic security hygiene gaps accumulated over time. No regular network security audit process. Post-incident review reveals 14 critical and 23 moderate findings.',
    configFix: ['! Apply to ALL devices:', 'service password-encryption', 'security passwords min-length 12', 'ip ssh version 2', 'no ip http server', 'banner motd #AUTHORIZED ACCESS ONLY#', 'login block-for 120 attempts 5 within 60', '! SNMPv3 migration:', 'no snmp-server community public', 'snmp-server group SEC-GROUP v3 priv', '! STP hardening:', 'spanning-tree portfast bpduguard default', 'spanning-tree loopguard default'],
    ccnaConceptMapping: ['5.1 Define key security concepts', '5.3 Configure device access control', '5.4 Configure and verify ACLs', '5.7 Configure L2 security', '2.3 Configure L2 protocols'],
    frameworkMappings: {
      nistCSF: ['PR.AC-4 Access permissions managed', 'PR.IP-1 Configuration baselines', 'PR.PT-3 Access controlled', 'RC.IM-1 Recovery plans incorporate lessons learned'],
      iso27001: ['A.5.35 Independent review of information security', 'A.5.36 Compliance with policies', 'A.8.9 Configuration management', 'A.8.20 Network security', 'A.5.27 Learning from security incidents'],
      mitreAttack: ['All tactics — defense hardening against full kill chain'],
      pciDSS: ['R1 Network security', 'R2 Secure configurations', 'R6 Secure systems', 'R8 Authentication', 'R10 Logging', 'R11 Testing', 'R12 Policies'],
      dpdpAct: ['S8 Duties of Data Fiduciary — reasonable security measures', 'S17 Cross-border data transfer controls'],
    },
    slaMinutes: 480, escalationPath: ['NOC L1', 'NOC L2', 'Security Team', 'CISO'],
    logTemplates: [
      { source: 'AUDIT', severity: 'warning', message: 'Security audit: 14 critical findings — VTY ACLs missing on 5/11 devices', deviceId: 'HQ-CORE-RTR' },
      { source: 'AUDIT', severity: 'warning', message: 'Security audit: SNMPv2c with default community "public" found on 3 devices', deviceId: 'BR1-RTR' },
      { source: 'AUDIT', severity: 'info', message: 'Security audit: Password minimum length not enforced — 4 devices allow <8 char passwords', deviceId: 'HQ-L3-SW' },
    ],
  },

  // ================================================================
  // FALSE POSITIVES & NOISE (not module-specific)
  // ================================================================
  {
    moduleId: 114,
    title: 'High CPU Alert — HQ Core Router (Scheduled Backup)',
    description: 'SNMP alert: CPU usage on HQ-CORE-RTR at 78%. Triggered automated P2 ticket. Appears to correlate with nightly backup window.',
    ccnaDomain: 'network_fundamentals', ccnaTopics: ['Device Monitoring', 'Baseline', 'False Positive Analysis'],
    priority: 'P2', affectedDevices: ['HQ-CORE-RTR'], affectedUsers: 0,
    businessImpactScore: 10, isFalsePositive: true, isNoise: false,
    topologyHint: 'HQ Core Router',
    expectedActions: ['show processes cpu sorted', 'correlate with backup schedule', 'verify this is expected behavior', 'mark as false positive', 'tune monitoring threshold'],
    rootCause: 'Scheduled nightly backup process causes temporary CPU spike. Expected behavior — not an issue. Monitoring threshold too sensitive.',
    configFix: [],
    ccnaConceptMapping: ['4.1 Diagnose interface and cable issues', '6.1 Explain how automation impacts network management'],
    frameworkMappings: {
      nistCSF: ['DE.AE-1 Baseline of network operations established'],
      iso27001: ['A.8.16 Monitoring activities'],
      mitreAttack: [],
      pciDSS: ['R10 Log and monitor all access'],
      dpdpAct: [],
    },
    slaMinutes: 120, escalationPath: ['NOC L1'],
    logTemplates: [
      { source: 'SNMP', severity: 'warning', message: '%CPU-4-THRESH: CPU utilization at 78% — threshold exceeded (normal: 25%)', deviceId: 'HQ-CORE-RTR' },
      { source: 'SYSLOG', severity: 'info', message: 'Backup job "nightly_config_export" started at 02:00 IST', deviceId: 'HQ-CORE-RTR' },
    ],
  },
  {
    moduleId: 113,
    title: 'Interface Flap — Branch 2 LAN (Cable Issue)',
    description: 'GigabitEthernet0/0/1 on Branch 2 router shows intermittent link state changes. CRC errors incrementing. Likely physical layer issue.',
    ccnaDomain: 'network_fundamentals', ccnaTopics: ['Physical Layer', 'Cable Issues', 'Interface Errors', 'Troubleshooting'],
    priority: 'P3', affectedDevices: ['BR2-RTR'], affectedUsers: 5,
    businessImpactScore: 25, isFalsePositive: false, isNoise: true,
    topologyHint: 'Branch 2 Router LAN port',
    expectedActions: ['show interface Gi0/0/1', 'check CRC errors', 'check cable', 'replace patch cable'],
    rootCause: 'Damaged patch cable at Branch 2 causing intermittent CRC errors and link flaps.',
    configFix: ['! Physical fix required — replace Ethernet cable on Gi0/0/1'],
    ccnaConceptMapping: ['1.4 Identify interface and cable issues', '4.1 Diagnose interface and cable issues'],
    frameworkMappings: {
      nistCSF: ['ID.AM-1 Physical devices inventoried', 'PR.MA-1 Maintenance performed'],
      iso27001: ['A.7.12 Cabling security', 'A.7.13 Equipment maintenance'],
      mitreAttack: [],
      pciDSS: ['R9 Restrict physical access'],
      dpdpAct: [],
    },
    slaMinutes: 240, escalationPath: ['NOC L1', 'Branch IT (physical access)'],
    logTemplates: [
      { source: 'LINK', severity: 'warning', message: '%LINK-3-UPDOWN: Interface GigabitEthernet0/0/1, changed state to down', deviceId: 'BR2-RTR' },
      { source: 'LINK', severity: 'info', message: '%LINK-3-UPDOWN: Interface GigabitEthernet0/0/1, changed state to up', deviceId: 'BR2-RTR' },
      { source: 'SYSLOG', severity: 'warning', message: 'Interface counters: 342 CRC errors, 18 input errors in last hour', deviceId: 'BR2-RTR' },
    ],
  },
  {
    moduleId: 114,
    title: 'Routine Log Noise — NTP Stratum Change (Informational)',
    description: 'Multiple devices logged NTP stratum change from 2 to 3 and back. No impact on services. Periodic upstream NTP sync adjustment.',
    ccnaDomain: 'ip_services', ccnaTopics: ['NTP', 'Logging', 'Noise Filtering'],
    priority: 'P4', affectedDevices: ['HQ-CORE-RTR', 'BR1-RTR'], affectedUsers: 0,
    businessImpactScore: 0, isFalsePositive: false, isNoise: true,
    topologyHint: 'NTP hierarchy',
    expectedActions: ['show ntp status', 'verify stratum recovered', 'mark as noise/informational'],
    rootCause: 'Upstream NTP server briefly unreachable causing stratum increment. Self-corrected within 2 minutes.',
    configFix: [],
    ccnaConceptMapping: ['4.4 Explain the function of NTP'],
    frameworkMappings: {
      nistCSF: ['DE.AE-1 Baseline established'],
      iso27001: ['A.8.16 Monitoring activities'],
      mitreAttack: [],
      pciDSS: ['R10 Log and monitor all access'],
      dpdpAct: [],
    },
    slaMinutes: 480, escalationPath: ['NOC L1'],
    logTemplates: [
      { source: 'NTP', severity: 'info', message: '%NTP-5-STRATUMCHANGE: System clock stratum changed from 2 to 3', deviceId: 'HQ-CORE-RTR' },
      { source: 'NTP', severity: 'info', message: '%NTP-5-STRATUMCHANGE: System clock stratum changed from 3 to 2', deviceId: 'HQ-CORE-RTR' },
    ],
  },

  // ================================================================
  // IP SERVICES — Additional module-specific tickets
  // ================================================================
  {
    moduleId: 103,
    title: 'DNS Resolution Failure — All Sites',
    description: 'Users across all sites unable to resolve external domain names. Internal DNS responding but forwarding queries failing. Web browsing broken for 200+ users.',
    ccnaDomain: 'ip_services', ccnaTopics: ['DNS', 'Name Resolution', 'Forwarding', 'Protocol Analysis'],
    priority: 'P1', affectedDevices: ['HQ-SRV', 'HQ-FW'], affectedUsers: 200,
    businessImpactScore: 90, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Server → Firewall → ISP',
    expectedActions: ['nslookup to internal DNS', 'check if DNS forwarder configured', 'verify firewall allows DNS (port 53) outbound', 'check ACL hit counts'],
    rootCause: 'Firewall ACL updated during maintenance — new rule blocks outbound UDP 53. Internal resolution works, external forwarding fails.',
    configFix: ['! On HQ-FW-01:', 'access-list INSIDE_OUT extended permit udp any any eq 53', 'access-list INSIDE_OUT extended permit tcp any any eq 53'],
    ccnaConceptMapping: ['4.3 Explain the role of DHCP and DNS', '5.3 Configure and verify access control lists'],
    frameworkMappings: {
      nistCSF: ['DE.CM-1 Network monitored', 'PR.IP-3 Configuration change control', 'RS.MI-1 Incidents contained'],
      iso27001: ['A.8.9 Configuration management', 'A.8.32 Change management', 'A.8.21 Security of network services'],
      mitreAttack: ['TA0040 Impact — service disruption from misconfiguration'],
      pciDSS: ['R1 Network security controls', 'R10 Log and monitor'],
      dpdpAct: [],
    },
    slaMinutes: 15, escalationPath: ['NOC L1', 'NOC L2', 'Security Team', 'CISO'],
    logTemplates: [
      { source: 'DNS', severity: 'critical', message: 'named[1234]: network unreachable resolving forwarders: 8.8.8.8#53', deviceId: 'HQ-SRV' },
      { source: 'FIREWALL', severity: 'info', message: '%ASA-4-106023: Deny udp src inside:10.10.50.10/53 dst outside:8.8.8.8/53 by access-group "INSIDE_OUT"', deviceId: 'HQ-FW' },
      { source: 'SYSLOG', severity: 'critical', message: 'Helpdesk flooded: 40+ calls — "Internet not working"', deviceId: 'HQ-SRV' },
    ],
  },
  {
    moduleId: 106,
    title: 'DHCP Pool Exhaustion — HQ VLAN 10',
    description: 'New devices on VLAN 10 not receiving IP addresses. DHCP pool exhaustion. 87 active leases with /24 pool but many stale leases blocking new assignments.',
    ccnaDomain: 'ip_services', ccnaTopics: ['DHCP', 'IP Addressing', 'Pool Management', 'Helper Address'],
    priority: 'P2', affectedDevices: ['HQ-CORE-RTR', 'HQ-L3-SW'], affectedUsers: 12,
    businessImpactScore: 45, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ DHCP Server → VLAN 10 via ip helper-address',
    expectedActions: ['show ip dhcp pool', 'show ip dhcp binding', 'check for stale leases', 'clear stale bindings', 'check ip helper-address on SVI'],
    rootCause: 'DHCP lease time set to 8 days. Many devices that left the network still hold leases. Pool appears exhausted due to stale leases.',
    configFix: ['clear ip dhcp binding *', 'ip dhcp pool VLAN10-DATA', ' lease 0 12', '! Reduce lease to 12 hours'],
    ccnaConceptMapping: ['4.3 Explain the role of DHCP and DNS', '1.6 Configure and verify IPv4 addressing'],
    frameworkMappings: {
      nistCSF: ['ID.AM-1 Physical devices inventoried', 'PR.IP-1 Configuration baselines'],
      iso27001: ['A.8.9 Configuration management', 'A.8.21 Security of network services'],
      mitreAttack: ['TA0040 Impact — resource exhaustion'],
      pciDSS: ['R1 Network security controls'],
      dpdpAct: [],
    },
    slaMinutes: 60, escalationPath: ['NOC L1', 'NOC L2'],
    logTemplates: [
      { source: 'DHCP', severity: 'warning', message: '%DHCPD-4-FAILOVER_ADDR_EXHAUSTED: Pool VLAN10-DATA exhausted — no available addresses', deviceId: 'HQ-CORE-RTR' },
      { source: 'SYSLOG', severity: 'info', message: 'New device on Gi1/0/14 — DHCP DISCOVER received, no address available', deviceId: 'HQ-ACC-SW1' },
    ],
  },
  {
    moduleId: 108,
    title: 'NTP Sync Failure — Branch Routers',
    description: 'Branch 1 and Branch 2 routers showing incorrect time. Log timestamps inconsistent. Certificate validation failing on VPN tunnels due to time skew.',
    ccnaDomain: 'ip_services', ccnaTopics: ['NTP', 'Time Synchronization', 'Logging', 'Certificate Validation'],
    priority: 'P3', affectedDevices: ['BR1-RTR', 'BR2-RTR', 'HQ-CORE-RTR'], affectedUsers: 0,
    businessImpactScore: 35, isFalsePositive: false, isNoise: false,
    topologyHint: 'Branch routers → HQ NTP server',
    expectedActions: ['show ntp status on branches', 'show ntp associations', 'verify NTP server reachability', 'check ACL blocking NTP (port 123)'],
    rootCause: 'Branch routers configured to sync with HQ core router, but core router NTP source interface changed during maintenance.',
    configFix: ['! On HQ-CORE-RTR:', 'ntp source GigabitEthernet0/0/1', '! On Branch routers:', 'ntp server 10.0.0.1'],
    ccnaConceptMapping: ['4.5 Describe syslog features', '4.4 Explain NTP function'],
    frameworkMappings: {
      nistCSF: ['PR.PT-1 Audit/log records', 'DE.AE-3 Event data aggregated'],
      iso27001: ['A.8.17 Clock synchronization', 'A.8.15 Logging'],
      mitreAttack: ['TA0005 Defense Evasion — timestamp manipulation'],
      pciDSS: ['R10 Log and monitor — accurate timestamps required'],
      dpdpAct: [],
    },
    slaMinutes: 240, escalationPath: ['NOC L1'],
    logTemplates: [
      { source: 'NTP', severity: 'warning', message: '%NTP-4-UNSYNC: Clock is unsynchronized — stratum 16 (unsynchronized)', deviceId: 'BR1-RTR' },
      { source: 'NTP', severity: 'info', message: 'NTP server 10.0.0.1 unreachable — timeout after 3 attempts', deviceId: 'BR2-RTR' },
    ],
  },
  {
    moduleId: 109,
    title: 'ACL Blocking Legitimate Traffic — HTTPS Outbound',
    description: 'Marketing team reports inability to access cloud SaaS tools. ACL on HQ core router blocking HTTPS from VLAN 10. 20 users affected.',
    ccnaDomain: 'security', ccnaTopics: ['ACLs', 'Traffic Filtering', 'Extended ACLs', 'ACL Order'],
    priority: 'P2', affectedDevices: ['HQ-CORE-RTR'], affectedUsers: 20,
    businessImpactScore: 55, isFalsePositive: false, isNoise: false,
    topologyHint: 'HQ Core Router outbound ACL',
    expectedActions: ['show access-lists', 'check ACL order', 'verify source network', 'check ACL direction (in vs out)'],
    rootCause: 'ACL 100 has deny any any BEFORE the permit HTTPS rule due to incorrect ordering. Implicit deny hitting all traffic.',
    configFix: ['no access-list 100', 'access-list 100 permit tcp 10.10.0.0 0.0.255.255 any eq 443', 'access-list 100 permit tcp 10.10.0.0 0.0.255.255 any eq 80', 'access-list 100 deny ip any any log'],
    ccnaConceptMapping: ['5.3 Configure and verify access control lists', '5.6 Configure and verify ACLs'],
    frameworkMappings: {
      nistCSF: ['PR.AC-5 Network integrity protected', 'PR.PT-3 Access to systems controlled'],
      iso27001: ['A.8.20 Network security', 'A.8.3 Information access restriction'],
      mitreAttack: [],
      pciDSS: ['R1 Network security controls', 'R7 Restrict access by business need'],
      dpdpAct: [],
    },
    slaMinutes: 60, escalationPath: ['NOC L1', 'NOC L2', 'Security Team'],
    logTemplates: [
      { source: 'ACL', severity: 'warning', message: '%SEC-6-IPACCESSLOGDP: list 100 denied tcp 10.10.10.50(49821) -> 104.18.22.1(443), 45 packets', deviceId: 'HQ-CORE-RTR' },
      { source: 'SYSLOG', severity: 'info', message: 'Marketing: "All cloud tools inaccessible since 09:30 IST"', deviceId: 'HQ-CORE-RTR' },
    ],
  },
];

// ============================================================================
// TICKET GENERATOR
// ============================================================================

// ============================================================================
// AUTO-GENERATE INVESTIGATION GUIDE FROM TEMPLATE DATA
// ============================================================================
const generateInvestigationGuide = (t: TicketTemplate): InvestigationStep[] => {
  const steps: InvestigationStep[] = [];

  // PHASE 1: OBSERVE — Read logs, identify scope
  steps.push({
    phase: 'observe',
    title: 'Read the Incident Logs',
    description: `Review all ${t.logTemplates.length} log entries for this ticket. Identify the severity pattern, which devices are generating alerts, and the timeline of events.`,
    lookFor: [
      `Severity distribution: ${t.logTemplates.filter(l => l.severity === 'critical').length} critical, ${t.logTemplates.filter(l => l.severity === 'error').length} error, ${t.logTemplates.filter(l => l.severity === 'warning').length} warning`,
      `Affected devices: ${t.affectedDevices.join(', ')}`,
      `Log sources: ${[...new Set(t.logTemplates.map(l => l.source))].join(', ')}`,
      `Business impact: ${t.businessImpactScore}/100 — ${t.affectedUsers} users affected`,
    ],
    interpretation: `This is a ${t.priority} ticket in the "${t.ccnaDomain.replace(/_/g, ' ')}" domain. The logs point to ${t.topologyHint}. Focus your investigation on ${t.affectedDevices[0] || 'the affected system'}.`,
    warningNote: t.isFalsePositive
      ? '⚠ Not all alerts are real incidents. Correlate across multiple sources before acting.'
      : t.isNoise
      ? '⚠ This may be background noise. Verify if it requires action or can be acknowledged.'
      : undefined,
  });

  // PHASE 2: HYPOTHESIZE — Form a theory
  steps.push({
    phase: 'hypothesize',
    title: 'Form Your Hypothesis',
    description: `Based on the symptoms — ${t.description.split('.')[0].toLowerCase()} — consider what could cause this behavior at the ${t.ccnaTopics[0] || 'network'} level.`,
    lookFor: [
      `Key CCNA topics involved: ${t.ccnaTopics.join(', ')}`,
      `Topology scope: ${t.topologyHint}`,
      ...t.ccnaConceptMapping.slice(0, 2),
    ],
    interpretation: `Consider: Is this a configuration issue, a hardware failure, a security event, or a protocol mismatch? The ${t.ccnaDomain.replace(/_/g, ' ')} domain narrows it to ${t.ccnaTopics.slice(0, 2).join(' and ')}.`,
    decisionPoint: `Before running any commands — what is your initial theory? A wrong hypothesis wastes SLA time.`,
  });

  // PHASE 3: VERIFY — Run CLI commands
  const cliCommands = t.expectedActions
    .filter(a => a.toLowerCase().includes('show') || a.toLowerCase().includes('check') || a.toLowerCase().includes('verify') || a.toLowerCase().includes('ping') || a.toLowerCase().includes('trace'))
    .map(action => {
      // Extract the CLI command if embedded in the action text
      const showMatch = action.match(/(show\s+[^\s][\w\s/|-]+)/i);
      const command = showMatch ? showMatch[1].trim() : action;
      const device = t.affectedDevices[0] || 'HQ-CORE-RTR';
      return {
        command,
        device,
        purpose: action,
        expectedOutput: `Look for anomalies related to: ${t.ccnaTopics[0] || 'network configuration'}`,
      };
    });

  steps.push({
    phase: 'verify',
    title: 'Verify with CLI Commands',
    description: `Connect to ${t.affectedDevices.join(' and ')} via the CLI Terminal (right panel). Run diagnostic commands to confirm or eliminate your hypothesis.`,
    cliCommands: cliCommands.length > 0 ? cliCommands : [{
      command: `show interface brief`,
      device: t.affectedDevices[0] || 'HQ-CORE-RTR',
      purpose: 'Check interface status on the affected device',
      expectedOutput: 'Look for down/err-disabled interfaces, error counters, or protocol mismatches',
    }],
    lookFor: t.expectedActions.slice(0, 4),
    interpretation: `Compare the CLI output against normal baselines. The root cause will be visible in the command output if you know what to look for.`,
    warningNote: 'Switch to the correct device in the CLI terminal dropdown before running commands. Running commands on the wrong device wastes time.',
  });

  // PHASE 4: ACT — Apply the fix
  steps.push({
    phase: 'act',
    title: 'Apply the Resolution',
    description: `Once you've confirmed the root cause, apply the appropriate fix. ${t.configFix.length > 0 ? 'Configuration commands are available for this ticket.' : 'Document your findings and the corrective action taken.'}`,
    cliCommands: t.configFix.filter(c => !c.startsWith('!')).length > 0 ? [{
      command: t.configFix.filter(c => !c.startsWith('!')).join('\n'),
      device: t.affectedDevices[0] || 'HQ-CORE-RTR',
      purpose: 'Apply the configuration fix',
      expectedOutput: 'Verify the fix by re-running the diagnostic commands from Step 3',
    }] : undefined,
    lookFor: [
      'Verify the fix resolved the symptom — re-run diagnostic commands',
      'Check that no new errors appeared as a side effect',
      'Confirm affected users can resume normal operations',
    ],
    interpretation: `After applying the fix, the ${t.logTemplates[0]?.source || 'system'} logs should stop generating alerts. If they persist, your diagnosis may be incomplete.`,
    decisionPoint: t.isFalsePositive
      ? 'Is this actually a false positive? If so, mark it as FP instead of resolving with a fix.'
      : 'Is the fix safe in production? Consider: What breaks if this is wrong?',
    warningNote: t.priority === 'P1'
      ? 'P1 Critical — Apply fixes carefully. A wrong change at this severity can cascade to other systems.'
      : undefined,
  });

  // PHASE 5: DOCUMENT — Write RCA
  steps.push({
    phase: 'document',
    title: 'Document & Close',
    description: `Write your resolution notes in the "Take Action" tab. Include: root cause, actions taken, verification steps, and lessons learned. Then click "Resolve Incident" to generate the RCA report.`,
    lookFor: [
      'Document the WHAT (symptoms), WHY (root cause), and HOW (fix applied)',
      'Map your findings to CCNA concepts for learning reinforcement',
      `Framework alignment: ${Object.entries(t.frameworkMappings).filter(([, v]) => v.length > 0).map(([k]) => k.toUpperCase()).join(', ')}`,
    ],
    interpretation: `A well-written RCA demonstrates professional competence. In a real NOC, this document goes to management, auditors, and the post-incident review board.`,
    decisionPoint: 'Before closing: Did you address the root cause or just the symptom? A symptom-fix means the incident will repeat.',
  });

  return steps;
};

export const generateTicket = (template?: TicketTemplate): NOCTicket => {
  const t = template || TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];
  const createdAt = now();
  
  return {
    id: nextTicketId(),
    moduleId: t.moduleId,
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
    frameworkMappings: t.frameworkMappings,
    investigationGuide: generateInvestigationGuide(t),
    escalationPath: t.escalationPath,
  };
};

export const generateInitialTickets = (): NOCTicket[] => {
  // Start with 5-7 tickets from different modules for variety
  const selected: TicketTemplate[] = [];
  const usedModules = new Set<number>();
  
  // Pick one ticket from 5 different modules
  const shuffled = [...TEMPLATES].filter(t => !t.isNoise && !t.isFalsePositive).sort(() => Math.random() - 0.5);
  for (const t of shuffled) {
    if (selected.length >= 5) break;
    if (!usedModules.has(t.moduleId)) {
      selected.push(t);
      usedModules.add(t.moduleId);
    }
  }
  
  // Add 1-2 noise/false positive tickets
  const noiseTemplates = TEMPLATES.filter(t => t.isNoise || t.isFalsePositive);
  for (let i = 0; i < 2 && i < noiseTemplates.length; i++) {
    selected.push(noiseTemplates[i]);
  }

  return selected.map(t => generateTicket(t));
};

/** Generate a ticket for a specific CCNA module */
export const generateModuleTicket = (moduleId: number): NOCTicket | null => {
  const moduleTemplates = TEMPLATES.filter(t => t.moduleId === moduleId && !t.isNoise && !t.isFalsePositive);
  if (moduleTemplates.length === 0) return null;
  return generateTicket(moduleTemplates[Math.floor(Math.random() * moduleTemplates.length)]);
};

/** Get all available module IDs that have tickets */
export const getAvailableModuleIds = (): number[] => {
  return [...new Set(TEMPLATES.map(t => t.moduleId))].sort();
};

export const getRandomTemplate = (): TicketTemplate => {
  return TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];
};

export { TEMPLATES as TICKET_TEMPLATES };
