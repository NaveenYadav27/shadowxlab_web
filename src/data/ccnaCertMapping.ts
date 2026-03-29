// ================================================================
// CCNA & CompTIA Network+ Certification Exam Objective Mapping
// Maps each CCNA module to specific exam objectives + enterprise correlation
// ================================================================

export interface CertObjective {
  cert: 'CCNA 200-301' | 'CompTIA N+ N10-009';
  domain: string;
  objective: string;
  weight: string;
}

export interface EnterpriseCorrelation {
  department: string;
  system: string;
  impact: string;
  icon: string; // lucide icon key
}

export interface ModuleCertAlignment {
  certObjectives: CertObjective[];
  enterpriseCorrelations: EnterpriseCorrelation[];
  ccnaDomainFocus: string;
  comptiaDomainFocus: string;
  realJobTask: string;
  ciscoCommand?: string;
  enterpriseToolUsed: string;
}

export const ccnaCertMapping: Record<number, ModuleCertAlignment> = {
  101: {
    ccnaDomainFocus: '1.0 Network Fundamentals (20%)',
    comptiaDomainFocus: '1.0 Networking Concepts (24%)',
    realJobTask: 'Troubleshoot connectivity issues using OSI model layer isolation on production network',
    ciscoCommand: 'show interfaces, show ip interface brief, show cdp neighbors',
    enterpriseToolUsed: 'Cisco DNA Center, SolarWinds NPM, Wireshark',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.1 Explain the role and function of network components (routers, L2/L3 switches, next-gen firewalls, IPS, access points, controllers, endpoints, servers, PoE)', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.2 Describe characteristics of network topology architectures (two-tier, three-tier, spine-leaf, WAN, SOHO, on-premises, cloud)', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.3 Compare physical interface and cabling types (single-mode fiber, multimode fiber, copper, PoE)', weight: '20%' },
      { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.1 Explain concepts related to the Open Systems Interconnection (OSI) reference model — Layers 1-7, data encapsulation, PDUs', weight: '24%' },
      { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.2 Compare and contrast networking appliances, applications, and functions — routers, switches, firewalls, IDS/IPS, load balancers, proxy servers', weight: '24%' },
    ],
    enterpriseCorrelations: [
      { department: 'Network Operations Center (NOC)', system: 'Infrastructure Monitoring', impact: 'Network architects design topologies; NOC monitors device health using SNMP and syslog from every layer', icon: 'network' },
      { department: 'Security Operations Center (SOC)', system: 'SIEM / Log Aggregation', impact: 'SOC analysts trace attack paths through OSI layers — Layer 2 (MAC), Layer 3 (IP), Layer 7 (HTTP)', icon: 'shield' },
      { department: 'IT Infrastructure', system: 'CMDB / Asset Inventory', impact: 'Every network device is tracked in the CMDB with its role, firmware version, and location', icon: 'database' },
      { department: 'Facilities / Data Center', system: 'Physical Plant Management', impact: 'Cable types (fiber/copper) and PoE decisions directly affect physical infrastructure planning', icon: 'building' },
    ],
  },
  102: {
    ccnaDomainFocus: '1.0 Network Fundamentals (20%)',
    comptiaDomainFocus: '1.0 Networking Concepts (24%)',
    realJobTask: 'Design an IP addressing scheme for a new branch office with proper subnetting and security zone segmentation',
    ciscoCommand: 'show ip route, show ip interface brief, show ip nat translations',
    enterpriseToolUsed: 'IPAM (IP Address Management), InfoBlox, phpIPAM',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.6 Configure and verify IPv4 addressing and subnetting', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.7 Describe the need for private IPv4 addressing (RFC 1918)', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.8 Configure and verify IPv6 addressing and prefix', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.1 Configure and verify inside source NAT using static and pools', weight: '10%' },
      { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.4 Given a scenario, use appropriate IP addressing components — public vs. private, IPv4 vs. IPv6, CIDR, subnetting', weight: '24%' },
      { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.5 Given a scenario, install and apply appropriate addressing — DHCP, static, APIPA, EUI-64', weight: '24%' },
    ],
    enterpriseCorrelations: [
      { department: 'Network Engineering', system: 'IPAM (IP Address Management)', impact: 'Every IP allocation is tracked — subnetting errors cause overlapping ranges and routing black holes', icon: 'globe' },
      { department: 'SOC / Threat Intelligence', system: 'SIEM Log Correlation', impact: 'Analysts read source/destination IPs in every alert — must instantly know which subnet = which department', icon: 'shield' },
      { department: 'GRC / Compliance', system: 'Network Segmentation Audit', impact: 'Regulatory audits verify that PCI, HIPAA, and PII systems are properly segmented via subnetting', icon: 'file-text' },
      { department: 'Cloud / DevOps', system: 'VPC/VNET Design', impact: 'Cloud networks mirror on-prem subnetting — VPC CIDR blocks must not overlap with corporate ranges', icon: 'cloud' },
    ],
  },
  103: {
    ccnaDomainFocus: '1.0 Network Fundamentals (20%)',
    comptiaDomainFocus: '1.0 Networking Concepts (24%)',
    realJobTask: 'Analyze packet captures to determine if DNS queries or ARP behavior is normal or indicates an active attack',
    ciscoCommand: 'show ip arp, show ip dhcp binding, debug ip tcp transactions',
    enterpriseToolUsed: 'Wireshark, tcpdump, Zeek (Bro), DNS Analytics',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.5 Compare TCP to UDP — connection-oriented vs connectionless, reliability, port numbers', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.4 Identify interface and cable issues (collisions, errors, duplex mismatch, CRC)', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.3 Explain the role of DHCP and DNS within the network', weight: '10%' },
      { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.3 Summarize the types of cables and connectors — copper (Cat5e/6/6a/8), fiber (SC, LC, ST, MTP)', weight: '24%' },
      { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.6 Given a scenario, use appropriate protocols — TCP/UDP, ICMP, ARP, NDP, IGMP', weight: '24%' },
    ],
    enterpriseCorrelations: [
      { department: 'SOC / Incident Response', system: 'Network Detection & Response (NDR)', impact: 'Unusual TCP flags (SYN floods), DNS tunneling, and ARP spoofing are top-10 SOC alert categories', icon: 'shield' },
      { department: 'Network Engineering', system: 'Packet Capture Infrastructure', impact: 'Network taps and SPAN ports feed protocol analyzers — engineers must know normal vs abnormal behavior', icon: 'network' },
      { department: 'Application Team', system: 'Service Health Monitoring', impact: 'TCP retransmissions and DNS failures directly cause application timeouts that users report as "outages"', icon: 'activity' },
      { department: 'Threat Intelligence', system: 'IOC Correlation Platform', impact: 'Malicious IPs and domains from threat feeds are matched against DNS query logs and TCP connection logs', icon: 'search' },
    ],
  },
  104: {
    ccnaDomainFocus: '2.0 Network Access (20%)',
    comptiaDomainFocus: '2.0 Network Implementation (19%)',
    realJobTask: 'Investigate an unknown device on the network using MAC address OUI lookup and switch CAM table analysis',
    ciscoCommand: 'show mac address-table, show interfaces status, show spanning-tree',
    enterpriseToolUsed: 'Cisco Prime, ManageEngine OpManager, MAC OUI Database',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.1 Configure and verify VLANs (normal range) spanning multiple switches — access ports, default VLAN, InterVLAN connectivity', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.4 Configure and verify (Layer 2/Layer 3) EtherChannel (LACP)', weight: '20%' },
      { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.1 Given a scenario, install and configure networking hardware — switches, routers, APs, PoE', weight: '19%' },
      { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.3 Given a scenario, configure and deploy switching — VLANs, trunking, STP, port mirroring', weight: '19%' },
    ],
    enterpriseCorrelations: [
      { department: 'NOC / Network Ops', system: 'Switch Management Console', impact: 'CAM table overflows indicate MAC flooding attacks — NOC monitors table sizes as a health metric', icon: 'network' },
      { department: 'SOC / Threat Hunting', system: 'NAC (Network Access Control)', impact: 'Unknown MAC addresses trigger NAC alerts; OUI lookup identifies whether device is authorized vendor', icon: 'shield' },
      { department: 'Facilities Management', system: 'Physical Port Mapping', impact: 'Each switch port maps to a physical jack — unauthorized device connections are traced via port-to-location mapping', icon: 'map-pin' },
      { department: 'IT Asset Management', system: 'CMDB Device Registry', impact: 'Every endpoint must be registered — unregistered MACs on the CAM table indicate shadow IT or rogue devices', icon: 'database' },
    ],
  },
  105: {
    ccnaDomainFocus: '2.0 Network Access (20%)',
    comptiaDomainFocus: '2.0 Network Implementation (19%)',
    realJobTask: 'Design VLAN segmentation to isolate IoT devices, guest WiFi, and production servers into separate broadcast domains',
    ciscoCommand: 'show vlan brief, show interfaces trunk, show vtp status',
    enterpriseToolUsed: 'Cisco ISE, Aruba ClearPass, NetBox',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.1 Configure and verify VLANs spanning multiple switches — trunk ports, 802.1Q, native VLAN', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.2 Configure and verify interswitch connectivity — trunk ports, 802.1Q', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.6 Compare Cisco Wireless Architectures and AP modes', weight: '20%' },
      { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.3 Given a scenario, configure and deploy switching — VLAN assignment, trunking, port security', weight: '19%' },
    ],
    enterpriseCorrelations: [
      { department: 'Security Architecture', system: 'Zero Trust Segmentation', impact: 'VLANs enforce micro-segmentation — lateral movement between zones requires explicit routing and firewall rules', icon: 'lock' },
      { department: 'Compliance / GRC', system: 'PCI-DSS Network Segmentation', impact: 'PCI DSS Requirement 1.3 mandates cardholder data isolation — VLANs are the primary implementation mechanism', icon: 'file-text' },
      { department: 'IoT / OT Security', system: 'Industrial Control Networks', impact: 'OT/SCADA devices are isolated on dedicated VLANs — trunk misconfiguration can expose critical infrastructure', icon: 'cpu' },
      { department: 'SOC / Incident Response', system: 'Containment Playbook', impact: 'During active incidents, SOC can isolate compromised VLANs at the switch level to contain threats in seconds', icon: 'shield' },
    ],
  },
  106: {
    ccnaDomainFocus: '3.0 IP Connectivity (25%)',
    comptiaDomainFocus: '2.0 Network Implementation (19%)',
    realJobTask: 'Configure OSPF on a new branch router and verify neighbor adjacency with the headquarters core router',
    ciscoCommand: 'show ip route, show ip ospf neighbor, show ip ospf interface, show ip protocols',
    enterpriseToolUsed: 'Cisco SD-WAN vManage, LibreNMS, RANCID',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '3.0 IP Connectivity', objective: '3.1 Interpret the components of a routing table — routing protocol code, prefix, network mask, next hop, AD, metric, gateway of last resort', weight: '25%' },
      { cert: 'CCNA 200-301', domain: '3.0 IP Connectivity', objective: '3.2 Configure and verify single area OSPFv2 — neighbor adjacencies, point-to-point, broadcast, router ID, passive interface', weight: '25%' },
      { cert: 'CCNA 200-301', domain: '3.0 IP Connectivity', objective: '3.3 Describe the purpose, functions, and concepts of first hop redundancy protocol (FHRP)', weight: '25%' },
      { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.2 Given a scenario, configure and deploy routing technologies — OSPF, EIGRP, BGP, static, default route', weight: '19%' },
      { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.7 Compare and contrast dynamic routing concepts — distance vector vs link-state, AD, route aggregation', weight: '24%' },
    ],
    enterpriseCorrelations: [
      { department: 'Network Engineering', system: 'Routing Infrastructure', impact: 'OSPF is the backbone of enterprise routing — misconfigured areas cause routing loops and blackholes affecting all traffic', icon: 'network' },
      { department: 'SOC / Threat Detection', system: 'Route Hijack Detection', impact: 'BGP hijacking and OSPF LSA injection are advanced attacks — SOC monitors routing changes as security events', icon: 'shield' },
      { department: 'Business Continuity', system: 'FHRP Failover Systems', impact: 'HSRP/VRRP ensures default gateway redundancy — failure impacts every user on the subnet', icon: 'activity' },
      { department: 'WAN / Telecom', system: 'Multi-site Connectivity', impact: 'Routing protocol convergence time directly determines how long a site is unreachable during failures', icon: 'globe' },
    ],
  },
  107: {
    ccnaDomainFocus: '3.0 IP Connectivity (25%)',
    comptiaDomainFocus: '2.0 Network Implementation (19%)',
    realJobTask: 'Configure and verify spanning tree root bridge placement and troubleshoot a loop condition in production',
    ciscoCommand: 'show spanning-tree, show spanning-tree root, show spanning-tree blockedports',
    enterpriseToolUsed: 'Cisco DNA Center Assurance, NetBrain, STP Visualizer',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.5 Describe the need for and basic operations of Rapid PVST+ Spanning Tree Protocol — root port, root bridge, port states, PortFast', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '3.0 IP Connectivity', objective: '3.4 Configure and verify IPv4 and IPv6 static routing — default route, network route, host route, floating static', weight: '25%' },
      { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.3 Given a scenario, configure and deploy switching — STP, RSTP, loop prevention', weight: '19%' },
    ],
    enterpriseCorrelations: [
      { department: 'NOC / Availability', system: 'Network Uptime Monitoring', impact: 'Broadcast storms from STP failures can take down entire VLANs in seconds — NOC monitors STP topology changes', icon: 'activity' },
      { department: 'Change Management (ITSM)', system: 'Change Advisory Board', impact: 'Adding switches or links requires change approval — STP misconfig during changes is a top cause of outages', icon: 'clipboard' },
      { department: 'Disaster Recovery', system: 'Network Redundancy Validation', impact: 'STP ensures redundant paths exist but only one is active — DR tests verify failover works correctly', icon: 'refresh-cw' },
      { department: 'SOC', system: 'Anomaly Detection', impact: 'Unexpected STP topology changes (TCN) can indicate a rogue switch — SOC correlates with NAC alerts', icon: 'shield' },
    ],
  },
  108: {
    ccnaDomainFocus: '3.0 IP Connectivity (25%)',
    comptiaDomainFocus: '2.0 Network Implementation (19%)',
    realJobTask: 'Configure static routes for a DMZ network and verify OSPF neighbor relationships after a router replacement',
    ciscoCommand: 'show ip route ospf, show ip ospf database, show cdp neighbors detail, show lldp neighbors',
    enterpriseToolUsed: 'Cisco DNA Center, PRTG Network Monitor, Nagios',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.3 Configure and verify Layer 2 discovery protocols (Cisco Discovery Protocol and LLDP)', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '3.0 IP Connectivity', objective: '3.2 Configure and verify single area OSPFv2', weight: '25%' },
      { cert: 'CCNA 200-301', domain: '3.0 IP Connectivity', objective: '3.4 Configure and verify IPv4 and IPv6 static routing', weight: '25%' },
      { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.2 Given a scenario, configure and deploy routing technologies', weight: '19%' },
    ],
    enterpriseCorrelations: [
      { department: 'Network Operations', system: 'Discovery & Topology Mapping', impact: 'CDP/LLDP auto-discovers neighbors — essential for maintaining accurate network diagrams and CMDB records', icon: 'network' },
      { department: 'Security Architecture', system: 'DMZ Routing Design', impact: 'Static routes to DMZ enforce strict path control — dynamic routing in DMZ is a security anti-pattern', icon: 'shield' },
      { department: 'IT Audit', system: 'Configuration Compliance', impact: 'Auditors verify routing tables match approved network diagrams — unauthorized routes indicate misconfig or compromise', icon: 'file-text' },
      { department: 'Vendor Management', system: 'Hardware Lifecycle', impact: 'During router replacements, OSPF neighbor verification confirms the new device is correctly integrated', icon: 'refresh-cw' },
    ],
  },
  109: {
    ccnaDomainFocus: '5.0 Security Fundamentals (15%)',
    comptiaDomainFocus: '4.0 Network Security (20%)',
    realJobTask: 'Implement port security and 802.1X on access layer switches after a rogue device incident',
    ciscoCommand: 'show port-security, show ip dhcp snooping, show ip arp inspection, show dot1x all',
    enterpriseToolUsed: 'Cisco ISE, ForeScout CounterACT, Aruba ClearPass',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '5.0 Security Fundamentals', objective: '5.1 Define key security concepts (threats, vulnerabilities, exploits, and mitigation techniques)', weight: '15%' },
      { cert: 'CCNA 200-301', domain: '5.0 Security Fundamentals', objective: '5.3 Configure and verify device access control using local passwords', weight: '15%' },
      { cert: 'CCNA 200-301', domain: '5.0 Security Fundamentals', objective: '5.6 Configure and verify access control lists', weight: '15%' },
      { cert: 'CCNA 200-301', domain: '5.0 Security Fundamentals', objective: '5.7 Configure Layer 2 security features (DHCP snooping, dynamic ARP inspection, port security)', weight: '15%' },
      { cert: 'CompTIA N+ N10-009', domain: '4.0 Network Security', objective: '4.1 Explain common security concepts — CIA triad, zero trust, defense in depth, AAA, MFA', weight: '20%' },
      { cert: 'CompTIA N+ N10-009', domain: '4.0 Network Security', objective: '4.3 Given a scenario, apply network hardening techniques — port security, DHCP snooping, DAI, ACLs', weight: '20%' },
    ],
    enterpriseCorrelations: [
      { department: 'SOC / Incident Response', system: 'Endpoint Detection', impact: 'Port security violations generate SNMP traps to SOC — each violation is a potential unauthorized access attempt', icon: 'shield' },
      { department: 'Identity & Access (IAM)', system: '802.1X / NAC', impact: '802.1X integrates with Active Directory — devices must authenticate before receiving network access', icon: 'lock' },
      { department: 'Compliance / GRC', system: 'Access Control Audit', impact: 'ISO 27001 A.9 and NIST AC controls require documented network access controls — ACLs are evidence', icon: 'file-text' },
      { department: 'Risk Management', system: 'Threat Modeling', impact: 'DHCP snooping + DAI prevent MITM attacks at Layer 2 — these are controls mapped in risk assessments', icon: 'alert-triangle' },
    ],
  },
  110: {
    ccnaDomainFocus: '1.0 Network Fundamentals / 4.0 IP Services',
    comptiaDomainFocus: '1.0 Networking Concepts (24%)',
    realJobTask: 'Deploy SD-WAN to replace MPLS for a branch office while maintaining security policy enforcement',
    ciscoCommand: 'show ip interface brief, show crypto isakmp sa, show dmvpn, show sdwan control connections',
    enterpriseToolUsed: 'Cisco vManage, Palo Alto Prisma SD-WAN, Zscaler',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.2 Describe characteristics of network topology architectures — WAN, small office/home office', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.8 Configure network devices for remote access using SSH', weight: '10%' },
      { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.9 Describe wireless principles — non-overlapping Wi-Fi channels, SSID, RF, encryption', weight: '20%' },
      { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.8 Explain WAN technologies and their characteristics — MPLS, SD-WAN, DMVPN, Metro Ethernet', weight: '24%' },
      { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.4 Given a scenario, install and configure wireless technologies — 802.11ax, WPA3, channel planning', weight: '19%' },
    ],
    enterpriseCorrelations: [
      { department: 'WAN / Telecom', system: 'SD-WAN Orchestration', impact: 'MPLS costs $500-2000/site/month vs SD-WAN at $100-500 — migration is a major enterprise initiative', icon: 'globe' },
      { department: 'Security Architecture', system: 'VPN / Zero Trust Network', impact: 'Site-to-site VPNs replace MPLS privacy — encryption, authentication, and key management become critical', icon: 'lock' },
      { department: 'Business Continuity', system: 'WAN Redundancy', impact: 'Dual-ISP with SD-WAN provides sub-second failover — MPLS alone has SLA-dependent recovery times', icon: 'activity' },
      { department: 'Finance / Procurement', system: 'Telecom Cost Management', impact: 'WAN is typically 30-40% of network budget — SD-WAN migrations require ROI analysis and vendor evaluation', icon: 'dollar-sign' },
    ],
  },
  111: {
    ccnaDomainFocus: '1.0 Network Fundamentals / 5.0 Security',
    comptiaDomainFocus: '2.0 Network Implementation (19%)',
    realJobTask: 'Investigate rogue access point alerts and validate enterprise wireless security configuration',
    ciscoCommand: 'show wlan summary, show ap summary, show wireless client summary',
    enterpriseToolUsed: 'Cisco WLC, Ekahau, AirMagnet, Cisco DNA Spaces',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.6 Compare Cisco Wireless Architectures and AP modes — autonomous, lightweight, controller-based, cloud-managed', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.7 Describe physical infrastructure connections of WLAN components (AP, WLC, access/trunk ports, LAG)', weight: '20%' },
      { cert: 'CCNA 200-301', domain: '5.0 Security Fundamentals', objective: '5.9 Describe wireless security protocols (WPA, WPA2, WPA3)', weight: '15%' },
      { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.4 Given a scenario, install and configure wireless technologies — AP placement, antenna types, site survey', weight: '19%' },
      { cert: 'CompTIA N+ N10-009', domain: '4.0 Network Security', objective: '4.2 Given a scenario, apply common mitigation techniques — wireless security, rogue AP, deauth attacks', weight: '20%' },
    ],
    enterpriseCorrelations: [
      { department: 'SOC / Wireless Security', system: 'WIPS (Wireless IPS)', impact: 'Rogue APs and evil twin attacks are detected by wireless IPS — SOC investigates each alert for credential theft', icon: 'shield' },
      { department: 'Facilities / Real Estate', system: 'Site Survey & Coverage', impact: 'AP placement requires RF site surveys — poor coverage causes users to connect to nearby rogue networks', icon: 'map-pin' },
      { department: 'IAM / Identity', system: 'RADIUS / 802.1X-Enterprise', impact: 'Enterprise WPA2/WPA3-Enterprise uses RADIUS for per-user auth — ties wireless access to AD credentials', icon: 'lock' },
      { department: 'HR / Legal', system: 'Guest Network Compliance', impact: 'Guest WiFi must be isolated and logged — regulatory requirements mandate separation from corporate traffic', icon: 'users' },
    ],
  },
  112: {
    ccnaDomainFocus: '6.0 Automation and Programmability (10%)',
    comptiaDomainFocus: '3.0 Network Operations (17%)',
    realJobTask: 'Use REST APIs to query device inventory and automate configuration compliance checks across 200+ switches',
    ciscoCommand: 'show running-config | section snmp, show snmp, show logging',
    enterpriseToolUsed: 'Ansible, Python/Netmiko, Cisco DNA Center API, Terraform',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '6.0 Automation and Programmability', objective: '6.1 Explain how automation impacts network management', weight: '10%' },
      { cert: 'CCNA 200-301', domain: '6.0 Automation and Programmability', objective: '6.2 Compare traditional networks with controller-based networking', weight: '10%' },
      { cert: 'CCNA 200-301', domain: '6.0 Automation and Programmability', objective: '6.4 Compare traditional campus device management with Cisco DNA Center enabled device management', weight: '10%' },
      { cert: 'CCNA 200-301', domain: '6.0 Automation and Programmability', objective: '6.6 Recognize the capabilities of configuration management mechanisms (Puppet, Chef, Ansible)', weight: '10%' },
      { cert: 'CompTIA N+ N10-009', domain: '3.0 Network Operations', objective: '3.2 Compare and contrast network automation and orchestration — scripting, APIs, SDN, IaC', weight: '17%' },
    ],
    enterpriseCorrelations: [
      { department: 'NetDevOps / Automation', system: 'CI/CD for Network', impact: 'Config changes go through Git → review → automated deployment — manual CLI changes are prohibited in mature orgs', icon: 'code' },
      { department: 'SOC / SOAR', system: 'Automated Response', impact: 'SOAR playbooks call network APIs to isolate hosts, block IPs, and collect forensic data automatically', icon: 'shield' },
      { department: 'IT Audit / Compliance', system: 'Config Drift Detection', impact: 'Automated tools compare running configs against golden templates — drift is flagged as a compliance violation', icon: 'file-text' },
      { department: 'Capacity Planning', system: 'Network Analytics', impact: 'APIs provide real-time utilization data for capacity planning — manual monitoring cannot scale past 50 devices', icon: 'bar-chart' },
    ],
  },
  113: {
    ccnaDomainFocus: '4.0 IP Services (10%)',
    comptiaDomainFocus: '5.0 Network Troubleshooting (20%)',
    realJobTask: 'Systematically troubleshoot application timeout complaints using OSI-layer isolation and CLI diagnostics',
    ciscoCommand: 'ping, traceroute, show interfaces, show ip route, show logging, debug ip packet',
    enterpriseToolUsed: 'PingPlotter, SolarWinds NPM, ThousandEyes, Splunk',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.4 Explain the function of SNMP in network operations', weight: '10%' },
      { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.5 Describe the use of syslog features including facilities and severity levels', weight: '10%' },
      { cert: 'CompTIA N+ N10-009', domain: '5.0 Network Troubleshooting', objective: '5.1 Given a scenario, use the appropriate tool or protocol to solve networking issues — ping, tracert, nslookup, dig, netstat, tcpdump', weight: '20%' },
      { cert: 'CompTIA N+ N10-009', domain: '5.0 Network Troubleshooting', objective: '5.3 Given a scenario, troubleshoot common connectivity issues — incorrect gateway, duplicate IPs, DHCP exhaustion, DNS failure', weight: '20%' },
    ],
    enterpriseCorrelations: [
      { department: 'Help Desk / L1 Support', system: 'Ticketing (ServiceNow)', impact: 'Network troubleshooting is the #1 escalation category — L1 must isolate to correct team using OSI methodology', icon: 'headphones' },
      { department: 'SOC / Triage', system: 'Alert Investigation', impact: 'SOC L1 analysts use the same troubleshooting methodology to determine if alerts are true/false positives', icon: 'shield' },
      { department: 'Application Support', system: 'APM (App Performance)', impact: 'Network vs application issues must be differentiated — traceroute and latency measurements provide evidence', icon: 'activity' },
      { department: 'Management / SLA', system: 'SLA Reporting', impact: 'MTTR (Mean Time to Resolve) is tracked per incident — systematic methodology reduces resolution time by 40-60%', icon: 'clock' },
    ],
  },
  114: {
    ccnaDomainFocus: '4.0 IP Services (10%)',
    comptiaDomainFocus: '3.0 Network Operations (17%)',
    realJobTask: 'Configure SNMP v3, centralize syslog, and deploy NetFlow to create full network visibility for the SOC',
    ciscoCommand: 'show snmp, show logging, show ip flow export, show ip cache flow',
    enterpriseToolUsed: 'Nagios, Zabbix, Elastic Stack (ELK), Grafana, NetFlow Analyzer',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.4 Explain the function of SNMP in network operations', weight: '10%' },
      { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.5 Describe the use of syslog features including facilities and severity levels', weight: '10%' },
      { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.6 Configure and verify DHCP client and relay', weight: '10%' },
      { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.2 Configure and verify NTP operating in a client and server mode', weight: '10%' },
      { cert: 'CompTIA N+ N10-009', domain: '3.0 Network Operations', objective: '3.1 Given a scenario, use appropriate network monitoring tools — SNMP, NetFlow/sFlow/IPFIX, packet capture', weight: '17%' },
      { cert: 'CompTIA N+ N10-009', domain: '3.0 Network Operations', objective: '3.3 Explain disaster recovery (DR) concepts — RPO, RTO, MTBF, MTTR, site types', weight: '17%' },
    ],
    enterpriseCorrelations: [
      { department: 'SOC / SIEM', system: 'Log Aggregation Pipeline', impact: 'Syslog from network devices is the #1 data source for SIEM — without it, 60% of network attacks go undetected', icon: 'shield' },
      { department: 'NOC / Monitoring', system: 'Network Health Dashboard', impact: 'SNMP polls device health every 60 seconds — CPU, memory, interface errors, and uptime are continuously tracked', icon: 'activity' },
      { department: 'Threat Hunting', system: 'NetFlow Analytics', impact: 'NetFlow reveals traffic patterns — data exfiltration shows as unusual outbound flows to rare destinations', icon: 'search' },
      { department: 'Time Sync / Forensics', system: 'NTP Infrastructure', impact: 'NTP ensures all logs have synchronized timestamps — without it, incident timelines are unreliable and forensics fail', icon: 'clock' },
    ],
  },
  115: {
    ccnaDomainFocus: '5.0 Security Fundamentals (15%) + Capstone Integration',
    comptiaDomainFocus: '5.0 Network Troubleshooting (20%) + 4.0 Security (20%)',
    realJobTask: 'Lead network forensics during a security incident — correlate firewall, IDS, NetFlow, and syslog evidence',
    ciscoCommand: 'show access-lists, show ip nat translations, show policy-map interface, show class-map',
    enterpriseToolUsed: 'Splunk ES, IBM QRadar, CrowdStrike Falcon, Palo Alto Cortex XDR',
    certObjectives: [
      { cert: 'CCNA 200-301', domain: '5.0 Security Fundamentals', objective: '5.9 Describe wireless security protocols (WPA, WPA2, WPA3)', weight: '15%' },
      { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.7 Explain the forwarding per-hop behavior (PHB) for QoS — classification, marking, queuing', weight: '10%' },
      { cert: 'CCNA 200-301', domain: '5.0 Security Fundamentals', objective: '5.4 Describe security password policies elements (management, complexity, MFA)', weight: '15%' },
      { cert: 'CCNA 200-301', domain: '5.0 Security Fundamentals', objective: '5.10 Configure WLAN using WPA2 PSK using the GUI', weight: '15%' },
      { cert: 'CompTIA N+ N10-009', domain: '5.0 Network Troubleshooting', objective: '5.2 Given a scenario, troubleshoot common network service issues — DNS, DHCP, NTP, certificate issues', weight: '20%' },
      { cert: 'CompTIA N+ N10-009', domain: '4.0 Network Security', objective: '4.2 Given a scenario, apply common mitigation techniques — patching, firmware updates, ACL review, segmentation validation', weight: '20%' },
      { cert: 'CompTIA N+ N10-009', domain: '4.0 Network Security', objective: '4.5 Given a scenario, implement network device hardening — disabling unused ports, changing defaults, firmware updates', weight: '20%' },
    ],
    enterpriseCorrelations: [
      { department: 'SOC / Incident Response', system: 'SIEM + SOAR + XDR', impact: 'Capstone integration — network evidence is correlated with endpoint, identity, and cloud telemetry for full attack reconstruction', icon: 'shield' },
      { department: 'CISO / Executive', system: 'Incident Briefing', impact: 'Network forensics provide the timeline and scope of breach — executives need this for disclosure decisions', icon: 'briefcase' },
      { department: 'Legal / Compliance', system: 'Evidence Preservation', impact: 'Network captures and logs are legal evidence — chain of custody and integrity must be maintained', icon: 'file-text' },
      { department: 'Network Engineering', system: 'Post-Incident Hardening', impact: 'After every incident, network controls are reviewed and hardened — lessons learned drive architecture improvements', icon: 'wrench' },
    ],
  },
};

// Legacy-compatible function
export function getCertMapping(moduleId: number): CertObjective[] {
  return ccnaCertMapping[moduleId]?.certObjectives || [];
}

// New function for full alignment data
export function getModuleCertAlignment(moduleId: number): ModuleCertAlignment | undefined {
  return ccnaCertMapping[moduleId];
}
