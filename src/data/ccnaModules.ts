// ================================================================
// SHADOWXLAB - CCNA Enterprise Networking Course
// Enterprise-grade networking curriculum with SOC integration
// ================================================================

export type CCNAStage = 'fundamentals' | 'routing_switching' | 'enterprise' | 'operations';

export interface CCNAModule {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  stage: CCNAStage;
  duration: string;
  labs: number;
  topics: string[];
  tools: string[];
  outcomes: string[];
  labFlow: { step: string; description: string }[];
  socRelevance: string;
  enterpriseScenario: string;
}

export const ccnaStageInfo: Record<CCNAStage, { 
  name: string; 
  color: string; 
  icon: string; 
  description: string 
}> = {
  fundamentals: {
    name: 'Network Fundamentals',
    color: 'stage-ccna-fundamentals',
    icon: '🔵',
    description: 'OSI model, IP addressing, protocols, and network building blocks'
  },
  routing_switching: {
    name: 'Routing & Switching',
    color: 'stage-ccna-routing',
    icon: '🟢',
    description: 'VLANs, routing protocols, STP, inter-VLAN routing'
  },
  enterprise: {
    name: 'Enterprise Infrastructure',
    color: 'stage-ccna-enterprise',
    icon: '🟠',
    description: 'WAN, wireless, network security, QoS, and automation'
  },
  operations: {
    name: 'Network Operations',
    color: 'stage-ccna-operations',
    icon: '🔴',
    description: 'Troubleshooting, monitoring, and SOC integration'
  }
};

export const ccnaModules: CCNAModule[] = [
  // ========================================
  // STAGE 1: NETWORK FUNDAMENTALS (Modules 1-4)
  // ========================================
  {
    id: 101, // CCNA modules use 100+ IDs to distinguish from SOC
    title: "Network Architecture & OSI Model",
    subtitle: "How Networks Actually Work",
    description: "Understand the foundation of all network communication. Learn the OSI model not as theory, but as a troubleshooting framework used daily in enterprise environments.",
    stage: 'fundamentals',
    duration: "6 hours",
    labs: 4,
    topics: [
      "Enterprise network architecture overview",
      "OSI model as a troubleshooting tool",
      "TCP/IP protocol suite",
      "Encapsulation and de-encapsulation",
      "Network device types and their roles",
      "Physical vs logical topology"
    ],
    tools: ["Topology Visualizer", "Packet Encapsulation Simulator", "OSI Layer Inspector"],
    outcomes: [
      "Explain how data flows through network layers",
      "Use OSI model to isolate network problems",
      "Identify network device functions in enterprise environments",
      "Read and interpret network topology diagrams"
    ],
    labFlow: [
      { step: "Enterprise Tour", description: "Visual walkthrough of a real enterprise network" },
      { step: "OSI Deep Dive", description: "Interactive layer-by-layer packet analysis" },
      { step: "Device Roles", description: "Identify router, switch, firewall, and load balancer functions" },
      { step: "Topology Mapping", description: "Create logical topology from physical layout" }
    ],
    socRelevance: "SOC analysts trace attack paths through network layers. Understanding OSI helps identify where traffic was blocked or allowed.",
    enterpriseScenario: "Application team reports connectivity issues. Use OSI model to systematically isolate whether problem is physical, data link, network, or application layer."
  },
  {
    id: 102,
    title: "IP Addressing & Subnetting",
    subtitle: "The Language of Networks",
    description: "Master IPv4 and IPv6 addressing, subnetting, and CIDR notation. Learn to design address schemes for enterprise networks and understand why proper addressing is critical for security segmentation.",
    stage: 'fundamentals',
    duration: "7 hours",
    labs: 5,
    topics: [
      "IPv4 addressing fundamentals",
      "Subnet masks and CIDR notation",
      "Subnetting for enterprise networks",
      "IPv6 addressing basics",
      "Private vs public addressing",
      "NAT and its security implications"
    ],
    tools: ["Subnet Calculator", "Address Space Visualizer", "NAT Flow Simulator"],
    outcomes: [
      "Calculate subnets and address ranges quickly",
      "Design address schemes for network segmentation",
      "Understand NAT and its impact on security investigations",
      "Read and interpret IP addresses in security logs"
    ],
    labFlow: [
      { step: "Binary Foundation", description: "Convert between decimal and binary IP addresses" },
      { step: "Subnet Mastery", description: "Calculate network, broadcast, and host ranges" },
      { step: "Enterprise Design", description: "Create addressing scheme for multi-site organization" },
      { step: "NAT Tracing", description: "Trace traffic through NAT to find real source IPs" },
      { step: "Security Segmentation", description: "Design subnets to isolate sensitive systems" }
    ],
    socRelevance: "Every security log contains IP addresses. Understanding subnetting helps identify if traffic is internal, external, or crossing security zones.",
    enterpriseScenario: "SIEM shows suspicious traffic from 10.50.25.100. Determine which department/VLAN this belongs to and whether it should communicate with the destination."
  },
  {
    id: 103,
    title: "Network Protocols Deep Dive",
    subtitle: "Understanding Traffic Behavior",
    description: "Learn TCP, UDP, ICMP, ARP, and DNS from an operational perspective. Understand normal protocol behavior so you can recognize when something is wrong.",
    stage: 'fundamentals',
    duration: "6 hours",
    labs: 4,
    topics: [
      "TCP connection establishment and teardown",
      "UDP characteristics and use cases",
      "ICMP functions and abuse",
      "ARP and its security implications",
      "DNS resolution and common attacks",
      "DHCP operation and rogue detection"
    ],
    tools: ["Protocol Analyzer", "TCP State Machine Visualizer", "DNS Query Tracer"],
    outcomes: [
      "Explain TCP three-way handshake and why it matters for security",
      "Identify normal vs abnormal protocol behavior",
      "Recognize ARP spoofing and DNS attacks",
      "Troubleshoot connectivity using protocol knowledge"
    ],
    labFlow: [
      { step: "TCP Handshake", description: "Visualize connection establishment and identify failures" },
      { step: "Protocol Comparison", description: "Compare TCP vs UDP behavior in different scenarios" },
      { step: "ARP Investigation", description: "Detect ARP spoofing in network captures" },
      { step: "DNS Deep Dive", description: "Trace DNS resolution and identify malicious queries" }
    ],
    socRelevance: "Attack detection requires understanding normal protocol behavior. TCP flags, DNS queries, and ARP patterns are key indicators in security monitoring.",
    enterpriseScenario: "Network team reports intermittent connectivity. Users randomly lose connection to servers. Use ARP knowledge to identify a rogue device poisoning the network."
  },
  {
    id: 104,
    title: "Ethernet & Switching Fundamentals",
    subtitle: "The Foundation of Enterprise LANs",
    description: "Understand how Ethernet switches forward traffic, MAC address learning, and the critical role of Layer 2 in enterprise networks.",
    stage: 'fundamentals',
    duration: "5 hours",
    labs: 4,
    topics: [
      "Ethernet frame structure",
      "MAC address format and OUI lookup",
      "Switch forwarding decisions",
      "CAM table operation",
      "Collision and broadcast domains",
      "Full-duplex vs half-duplex"
    ],
    tools: ["Switch MAC Table Viewer", "Frame Analyzer", "OUI Lookup Tool"],
    outcomes: [
      "Explain how switches learn and forward based on MAC addresses",
      "Use OUI lookup to identify device manufacturers",
      "Understand broadcast domain impact on network performance",
      "Troubleshoot Layer 2 connectivity issues"
    ],
    labFlow: [
      { step: "Frame Anatomy", description: "Break down Ethernet frame structure" },
      { step: "MAC Learning", description: "Watch switch build its MAC address table" },
      { step: "OUI Investigation", description: "Identify unknown devices by MAC address vendor" },
      { step: "Broadcast Impact", description: "Measure broadcast traffic impact on network" }
    ],
    socRelevance: "MAC addresses appear in network logs and can identify devices. OUI lookup helps identify unknown or rogue devices on the network.",
    enterpriseScenario: "Security camera network is experiencing high latency. Broadcast storm from a misconfigured device is affecting the VLAN. Identify and isolate the source."
  },
  
  // ========================================
  // STAGE 2: ROUTING & SWITCHING (Modules 5-8)
  // ========================================
  {
    id: 105,
    title: "VLANs & Network Segmentation",
    subtitle: "Dividing Networks for Security",
    description: "Master VLAN configuration and understand why network segmentation is a fundamental security control. Learn trunk links, 802.1Q, and native VLANs.",
    stage: 'routing_switching',
    duration: "7 hours",
    labs: 5,
    topics: [
      "VLAN concepts and benefits",
      "Access ports vs trunk ports",
      "802.1Q tagging",
      "Native VLAN security",
      "VLAN design best practices",
      "DTP and VTP fundamentals"
    ],
    tools: ["VLAN Topology Simulator", "Trunk Analyzer", "Segmentation Mapper"],
    outcomes: [
      "Design VLAN structures for security segmentation",
      "Configure and verify trunk links",
      "Identify VLAN hopping attack vectors",
      "Troubleshoot inter-VLAN communication issues"
    ],
    labFlow: [
      { step: "Segmentation Design", description: "Create VLAN scheme for enterprise departments" },
      { step: "Trunk Configuration", description: "Set up trunk links between switches" },
      { step: "Native VLAN Security", description: "Understand and mitigate native VLAN risks" },
      { step: "Hopping Prevention", description: "Implement controls against VLAN hopping attacks" },
      { step: "Troubleshooting", description: "Diagnose VLAN misconfiguration issues" }
    ],
    socRelevance: "VLANs are the first line of network segmentation. Attacks often involve VLAN hopping or lateral movement across segments.",
    enterpriseScenario: "After a phishing compromise, malware is spreading to other departments. Design VLAN segmentation to contain the threat and prevent future lateral movement."
  },
  {
    id: 106,
    title: "Inter-VLAN Routing",
    subtitle: "Connecting Segmented Networks",
    description: "Learn how traffic flows between VLANs using router-on-a-stick and Layer 3 switches. Understand the routing decisions that enable or block cross-VLAN communication.",
    stage: 'routing_switching',
    duration: "6 hours",
    labs: 4,
    topics: [
      "Router-on-a-stick configuration",
      "Layer 3 switch routing",
      "Subinterfaces and SVI",
      "Inter-VLAN ACLs",
      "Default gateway design",
      "Routing table inspection"
    ],
    tools: ["L3 Switch Simulator", "Routing Table Visualizer", "ACL Tester"],
    outcomes: [
      "Configure inter-VLAN routing using multiple methods",
      "Apply ACLs to control traffic between VLANs",
      "Troubleshoot routing issues between segments",
      "Verify traffic flow through routing infrastructure"
    ],
    labFlow: [
      { step: "Router-on-a-Stick", description: "Configure classic inter-VLAN routing" },
      { step: "L3 Switch SVIs", description: "Set up routing on a multilayer switch" },
      { step: "ACL Filtering", description: "Control what traffic can cross VLANs" },
      { step: "Flow Verification", description: "Trace packets through the routing path" }
    ],
    socRelevance: "Firewall logs show traffic crossing VLANs. Understanding how inter-VLAN routing works helps interpret these flows and identify anomalies.",
    enterpriseScenario: "Finance VLAN users can't reach the file server in the Data VLAN. Troubleshoot the inter-VLAN routing configuration to restore access."
  },
  {
    id: 107,
    title: "Spanning Tree Protocol",
    subtitle: "Preventing Network Loops",
    description: "Understand STP, RSTP, and loop prevention. Learn why redundant links can cause disasters and how spanning tree protects enterprise networks.",
    stage: 'routing_switching',
    duration: "6 hours",
    labs: 4,
    topics: [
      "Broadcast storms and their impact",
      "STP operation and port states",
      "Root bridge election",
      "RSTP improvements",
      "STP attack vectors",
      "Best practices for STP design"
    ],
    tools: ["STP Topology Simulator", "Root Bridge Analyzer", "Storm Visualizer"],
    outcomes: [
      "Explain how STP prevents network loops",
      "Predict STP topology based on configuration",
      "Identify and mitigate STP security risks",
      "Troubleshoot STP convergence issues"
    ],
    labFlow: [
      { step: "Loop Disaster", description: "Experience a broadcast storm in simulation" },
      { step: "STP Election", description: "Watch root bridge election process" },
      { step: "Port States", description: "Understand blocking, listening, learning, forwarding" },
      { step: "Attack Simulation", description: "See how STP attacks can disrupt networks" }
    ],
    socRelevance: "Network outages can mask attacks. Understanding STP helps determine if an outage is accidental or potentially malicious.",
    enterpriseScenario: "The entire floor loses network connectivity. Switches show high CPU. A new switch was added without proper configuration, causing a broadcast storm."
  },
  {
    id: 108,
    title: "Static & Dynamic Routing",
    subtitle: "How Routers Find Paths",
    description: "Learn routing fundamentals including static routes, default routes, and introduction to dynamic routing protocols. Understand how routing decisions affect security.",
    stage: 'routing_switching',
    duration: "7 hours",
    labs: 5,
    topics: [
      "Routing table components",
      "Static route configuration",
      "Default routes and gateway of last resort",
      "Introduction to OSPF",
      "Routing protocol security",
      "Route summarization basics"
    ],
    tools: ["Routing Table Analyzer", "Path Visualizer", "OSPF Neighbor Monitor"],
    outcomes: [
      "Configure and verify static routes",
      "Understand dynamic routing protocol operation",
      "Identify routing table entries and their sources",
      "Troubleshoot routing issues systematically"
    ],
    labFlow: [
      { step: "Static Routing", description: "Configure routes manually between networks" },
      { step: "Default Routes", description: "Set up gateway of last resort" },
      { step: "OSPF Basics", description: "Configure OSPF and verify neighbor relationships" },
      { step: "Route Verification", description: "Trace packet paths through routing infrastructure" },
      { step: "Failure Scenarios", description: "Troubleshoot routing after link failures" }
    ],
    socRelevance: "Routing attacks can redirect traffic for interception. Understanding routing helps identify route poisoning or hijacking attempts.",
    enterpriseScenario: "Branch office suddenly loses connectivity to headquarters. ISP link is up but traffic is going to wrong destination. Investigate routing table manipulation."
  },
  
  // ========================================
  // STAGE 3: ENTERPRISE INFRASTRUCTURE (Modules 9-12)
  // ========================================
  {
    id: 109,
    title: "Network Security Fundamentals",
    subtitle: "Protecting the Network Layer",
    description: "Learn ACLs, port security, DHCP snooping, and other network security controls. Understand how network devices contribute to defense in depth.",
    stage: 'enterprise',
    duration: "8 hours",
    labs: 6,
    topics: [
      "Standard and extended ACLs",
      "Port security configuration",
      "DHCP snooping and DAI",
      "802.1X authentication",
      "Network access control concepts",
      "Security zone design"
    ],
    tools: ["ACL Builder", "Port Security Monitor", "802.1X Simulator"],
    outcomes: [
      "Design and implement ACLs for traffic filtering",
      "Configure port security to prevent unauthorized access",
      "Implement DHCP snooping and dynamic ARP inspection",
      "Understand 802.1X authentication flow"
    ],
    labFlow: [
      { step: "ACL Design", description: "Create ACLs based on security requirements" },
      { step: "Port Security", description: "Lock down switch ports to authorized MACs" },
      { step: "DHCP Protection", description: "Prevent rogue DHCP servers" },
      { step: "DAI Configuration", description: "Stop ARP spoofing attacks" },
      { step: "802.1X Setup", description: "Implement network access authentication" },
      { step: "Defense Testing", description: "Verify controls stop common attacks" }
    ],
    socRelevance: "These controls generate security logs that SOC analysts review. Understanding them helps interpret ACL deny logs and port security violations.",
    enterpriseScenario: "Unauthorized laptop connected to conference room port. Implement port security and 802.1X to prevent future unauthorized connections."
  },
  {
    id: 110,
    title: "WAN Technologies",
    subtitle: "Connecting Enterprise Sites",
    description: "Understand how enterprise sites connect via WAN technologies. Learn MPLS, VPN, and internet connectivity options and their security implications.",
    stage: 'enterprise',
    duration: "6 hours",
    labs: 4,
    topics: [
      "WAN technology comparison",
      "MPLS fundamentals",
      "Site-to-site VPN concepts",
      "Internet connectivity options",
      "SD-WAN introduction",
      "WAN redundancy design"
    ],
    tools: ["WAN Topology Designer", "VPN Tunnel Visualizer", "Latency Simulator"],
    outcomes: [
      "Compare WAN technology options for different needs",
      "Understand VPN tunnel establishment",
      "Design redundant WAN connectivity",
      "Troubleshoot WAN connectivity issues"
    ],
    labFlow: [
      { step: "WAN Overview", description: "Compare MPLS, internet, and SD-WAN options" },
      { step: "VPN Establishment", description: "Watch IPsec tunnel negotiation" },
      { step: "Redundancy Design", description: "Create failover WAN architecture" },
      { step: "Failover Testing", description: "Verify automatic failover works correctly" }
    ],
    socRelevance: "VPN logs show remote site connections. WAN issues can indicate attacks or be used to mask them. Understanding WAN helps interpret connection patterns.",
    enterpriseScenario: "Branch office VPN tunnel keeps dropping. Users report intermittent connectivity. Investigate whether this is a technical issue or potential attack."
  },
  {
    id: 111,
    title: "Wireless Networks",
    subtitle: "Securing the Air",
    description: "Learn enterprise wireless architecture, security protocols, and common attack vectors. Understand why wireless is a critical attack surface.",
    stage: 'enterprise',
    duration: "6 hours",
    labs: 4,
    topics: [
      "802.11 standards and frequencies",
      "WPA2/WPA3 security",
      "Enterprise wireless architecture",
      "Wireless controller concepts",
      "Rogue AP detection",
      "Wireless attack vectors"
    ],
    tools: ["Wireless Coverage Mapper", "Channel Analyzer", "Rogue AP Detector"],
    outcomes: [
      "Explain enterprise wireless security architecture",
      "Identify rogue access points",
      "Understand wireless attack methods",
      "Troubleshoot wireless connectivity issues"
    ],
    labFlow: [
      { step: "Wireless Standards", description: "Compare 802.11 a/b/g/n/ac/ax capabilities" },
      { step: "Security Protocols", description: "Understand WPA2/WPA3 authentication" },
      { step: "Enterprise Design", description: "Review controller-based wireless architecture" },
      { step: "Rogue Detection", description: "Identify unauthorized access points" }
    ],
    socRelevance: "Wireless is a common entry point for attacks. SOC monitors for rogue APs, deauthentication attacks, and unauthorized wireless connections.",
    enterpriseScenario: "Security team detects unknown SSID in the building. Investigate whether it's a rogue AP set up for credential theft."
  },
  {
    id: 112,
    title: "Network Automation & APIs",
    subtitle: "Modern Network Operations",
    description: "Introduction to network programmability, REST APIs, and automation concepts. Understand how modern networks are managed and monitored at scale.",
    stage: 'enterprise',
    duration: "5 hours",
    labs: 3,
    topics: [
      "Why network automation matters",
      "REST API fundamentals",
      "JSON and data formats",
      "Configuration management concepts",
      "Network monitoring APIs",
      "Automation security considerations"
    ],
    tools: ["API Explorer", "JSON Formatter", "Config Diff Tool"],
    outcomes: [
      "Understand network automation benefits and use cases",
      "Read and interpret JSON data from network devices",
      "Use REST APIs to query network information",
      "Recognize automation security risks"
    ],
    labFlow: [
      { step: "API Introduction", description: "Make first API call to network device" },
      { step: "JSON Parsing", description: "Extract useful data from API responses" },
      { step: "Monitoring Query", description: "Use APIs to check device status" }
    ],
    socRelevance: "SOC tools use APIs to collect network data. Understanding APIs helps when integrating network devices with SIEM and automation platforms.",
    enterpriseScenario: "Security team needs to automate firewall rule checks. Learn to query firewall API to verify rule compliance across multiple devices."
  },
  
  // ========================================
  // STAGE 4: NETWORK OPERATIONS (Modules 13-15)
  // ========================================
  {
    id: 113,
    title: "Network Troubleshooting",
    subtitle: "Systematic Problem Solving",
    description: "Master systematic troubleshooting methodologies. Learn to isolate problems using OSI model, gather evidence, and resolve issues efficiently.",
    stage: 'operations',
    duration: "8 hours",
    labs: 6,
    topics: [
      "Troubleshooting methodology",
      "OSI-based isolation",
      "Command-line diagnostic tools",
      "Log analysis for networking",
      "Common failure patterns",
      "Documentation and handover"
    ],
    tools: ["Troubleshooting Workbench", "Network Diagnostic CLI", "Log Correlator"],
    outcomes: [
      "Apply systematic troubleshooting methodology",
      "Use CLI tools to gather diagnostic information",
      "Isolate problems to specific network layers",
      "Document findings for escalation or resolution"
    ],
    labFlow: [
      { step: "Methodology", description: "Learn structured troubleshooting approach" },
      { step: "Layer 1-2 Issues", description: "Diagnose physical and data link problems" },
      { step: "Layer 3-4 Issues", description: "Troubleshoot routing and transport issues" },
      { step: "Application Issues", description: "Isolate application-level connectivity problems" },
      { step: "Complex Scenarios", description: "Multi-layer troubleshooting challenges" },
      { step: "Documentation", description: "Create troubleshooting reports" }
    ],
    socRelevance: "SOC often investigates connectivity issues that could be attacks or legitimate problems. Troubleshooting skills help differentiate between the two.",
    enterpriseScenario: "Critical business application experiences intermittent failures. Multiple teams blame each other. Use systematic approach to identify root cause."
  },
  {
    id: 114,
    title: "Network Monitoring & Visibility",
    subtitle: "Seeing Everything on the Network",
    description: "Learn network monitoring concepts, SNMP, NetFlow, and visibility tools. Understand how network telemetry feeds security operations.",
    stage: 'operations',
    duration: "7 hours",
    labs: 5,
    topics: [
      "Network monitoring architecture",
      "SNMP fundamentals",
      "NetFlow and traffic analysis",
      "Syslog for network devices",
      "Network visualization tools",
      "Baseline and anomaly detection"
    ],
    tools: ["SNMP Browser", "NetFlow Analyzer", "Network Dashboard Builder"],
    outcomes: [
      "Configure SNMP for device monitoring",
      "Analyze NetFlow data to understand traffic patterns",
      "Set up syslog collection from network devices",
      "Create baselines to detect anomalies"
    ],
    labFlow: [
      { step: "SNMP Setup", description: "Configure SNMP v3 securely" },
      { step: "NetFlow Analysis", description: "Examine traffic flows and identify patterns" },
      { step: "Syslog Collection", description: "Centralize network device logs" },
      { step: "Dashboard Creation", description: "Build network visibility dashboard" },
      { step: "Anomaly Detection", description: "Identify deviations from baseline" }
    ],
    socRelevance: "Network telemetry is critical for SOC operations. NetFlow reveals attack patterns, SNMP shows device health, and syslog provides event details.",
    enterpriseScenario: "Unusual traffic spike detected at 3 AM. Use NetFlow to identify source, destination, and volume. Determine if it's a backup job or data exfiltration."
  },
  {
    id: 115,
    title: "SOC-Network Integration Capstone",
    subtitle: "Where Networking Meets Security",
    description: "Apply all CCNA knowledge in SOC context. Investigate network-based attacks, correlate network evidence, and respond to security incidents using network skills.",
    stage: 'operations',
    duration: "10 hours",
    labs: 6,
    topics: [
      "Network forensics fundamentals",
      "Attack traffic patterns",
      "Firewall and IDS log analysis",
      "Incident response from network perspective",
      "Network containment techniques",
      "Post-incident network hardening"
    ],
    tools: ["SOC Network Console", "Traffic Forensics Tool", "Containment Simulator"],
    outcomes: [
      "Identify attack signatures in network traffic",
      "Correlate network logs with security events",
      "Execute network-based containment actions",
      "Recommend network hardening measures"
    ],
    labFlow: [
      { step: "Attack Identification", description: "Recognize network attack patterns" },
      { step: "Evidence Collection", description: "Gather network forensic evidence" },
      { step: "Correlation", description: "Link network events to security incidents" },
      { step: "Containment", description: "Isolate compromised systems via network" },
      { step: "Remediation", description: "Implement network-level fixes" },
      { step: "Capstone Scenario", description: "Full incident response from network perspective" }
    ],
    socRelevance: "This module directly integrates CCNA skills with SOC operations. Every concept applies to real security scenarios.",
    enterpriseScenario: "Full capstone: Investigate a multi-stage attack from initial network reconnaissance through lateral movement to data exfiltration. Use all CCNA skills to detect, contain, and remediate."
  }
];

export const getCCNAModulesByStage = (stage: CCNAStage): CCNAModule[] => 
  ccnaModules.filter(m => m.stage === stage);

export const getCCNAModuleById = (id: number): CCNAModule | undefined =>
  ccnaModules.find(m => m.id === id);

// Calculate totals
export const ccnaCourseStats = {
  totalModules: ccnaModules.length,
  totalLabs: ccnaModules.reduce((acc, m) => acc + m.labs, 0),
  totalHours: ccnaModules.reduce((acc, m) => acc + parseInt(m.duration), 0)
};
