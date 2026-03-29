// SHADOWXLAB - CCNA Connected Lab Flow Configuration
// Maps CCNA labFlow steps to actual simulator components with 5W1H operational context
// Modules 101-115 following the Gold Standard SOC L1 format

import type { ModuleLabFlowConfig } from './connectedLabFlowConfig';

export const ccnaLabFlowConfigs: Record<number, ModuleLabFlowConfig> = {
  // ========================================
  // MODULE 101: Network Architecture & OSI Model
  // ========================================
  101: {
    moduleId: 101,
    moduleTitle: 'Network Architecture & OSI Model',
    narrative: 'You are a new network engineer joining Apex Global Holdings. Before configuring a single device, you must understand HOW enterprise networks are structured, WHY the OSI model is your primary troubleshooting framework, and WHERE each network device fits. These labs build your foundational network awareness.',
    steps: [
      {
        stepNumber: 1,
        title: 'Enterprise Network Tour',
        description: 'Visual walkthrough of a real enterprise network architecture',
        labId: 'lab-ccna-101-enterprise-tour',
        simulator: 'network-analyzer-sim',
        challenge: 'Using the Network Analyzer, identify all network zones: Core, Distribution, Access, and DMZ. For each zone, list the device types present and their primary function. How many hops separate the Access layer from the Core?',
        context5W1H: {
          what: 'Enterprise networks follow a hierarchical three-tier model: Access (user-facing ports), Distribution (policy enforcement, VLAN routing), and Core (high-speed backbone). The DMZ isolates public-facing services.',
          why: 'Every alert you investigate originates from a specific network zone. Understanding architecture lets you trace traffic paths and identify where security controls apply.',
          who: 'Network engineers design and maintain the architecture. SOC analysts reference it during investigations to understand traffic flow and attack paths.',
          when: 'Architecture knowledge is used during every network troubleshooting session, capacity planning exercise, and security investigation.',
          where: 'Network topology is documented in network diagrams, CMDB, and the Network Analyzer console. Physical and logical views may differ.',
          how: 'Start from the Access layer (user devices) → trace upward through Distribution (routing, ACLs) → to Core (backbone switching) → and outward to DMZ/WAN edge.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You understand the network layout. Now drill into the OSI model — the framework that explains HOW data moves through this architecture.',
        operationalOutcome: 'Identify any network zone from a device IP or hostname and explain its role in the enterprise.'
      },
      {
        stepNumber: 2,
        title: 'OSI Layer-by-Layer Analysis',
        description: 'Interactive packet analysis through each OSI layer',
        labId: 'lab-ccna-101-osi-deep-dive',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, select a captured packet and identify data at each OSI layer: Layer 2 (source/destination MAC), Layer 3 (source/destination IP), Layer 4 (port numbers, TCP flags). Which layer would you inspect first if a user reports "website not loading"?',
        context5W1H: {
          what: 'The OSI model breaks network communication into 7 layers. Each layer adds headers (encapsulation) that control how data is transmitted, routed, and delivered.',
          why: 'The OSI model is your troubleshooting GPS. Layer 1 issues (cable) look different from Layer 3 (routing) or Layer 7 (application). Wrong layer = wrong fix.',
          who: 'Network engineers use OSI daily for troubleshooting. SOC analysts use it to understand where in the stack an attack operates (e.g., ARP spoofing = Layer 2).',
          when: 'Every troubleshooting session starts with "which OSI layer is affected?" This mental model is applied constantly in network operations.',
          where: 'OSI analysis happens in packet captures (Wireshark), network analyzer tools, and during log correlation in the SIEM.',
          how: 'Start from Layer 1 (physical connectivity) → Layer 2 (MAC/switching) → Layer 3 (IP/routing) → Layer 4 (TCP/UDP) → Layer 7 (application). Eliminate layers systematically.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You can analyze packets layer-by-layer. Now identify what each DEVICE type does in this architecture.',
        operationalOutcome: 'Map any network issue to the correct OSI layer and explain which headers are relevant.'
      },
      {
        stepNumber: 3,
        title: 'Device Role Identification',
        description: 'Identify router, switch, firewall, and load balancer functions',
        labId: 'lab-ccna-101-device-roles',
        simulator: 'asset-inventory',
        challenge: 'Using the Asset Inventory, filter for all Network Infrastructure assets. Categorize each as: Router (Layer 3 forwarding), Switch (Layer 2 forwarding), Firewall (security policy enforcement), or Load Balancer (traffic distribution). Which devices operate at multiple OSI layers?',
        context5W1H: {
          what: 'Routers forward based on IP (L3), switches forward based on MAC (L2), firewalls filter based on rules (L3-L7), load balancers distribute traffic across servers.',
          why: 'Knowing device roles lets you predict traffic paths. If a firewall sits between two VLANs, all inter-VLAN traffic passes through it — critical for security log interpretation.',
          who: 'Network engineers configure devices. SOC analysts need to know which device logs to check based on where in the network path an event occurred.',
          when: 'During incident response, you trace traffic through devices. During design, you place devices to enforce security boundaries.',
          where: 'Device inventory is in the CMDB. Configuration is on the devices themselves. Logs flow to SIEM from each device type.',
          how: 'Identify device by hostname convention (e.g., RTR-, SW-, FW-) → Check CMDB for role → Understand which OSI layers it operates at → Know what logs it generates.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You know the devices. Now create a logical topology map from what you have learned.',
        operationalOutcome: 'Identify any network device type from its hostname, IP, or log format and explain its OSI layer function.'
      },
      {
        stepNumber: 4,
        title: 'Topology Mapping Exercise',
        description: 'Create logical topology from network data',
        labId: 'lab-ccna-101-topology-mapping',
        simulator: 'network-analyzer-sim',
        challenge: 'Using the Network Analyzer flow data, reconstruct the logical topology: Which router connects to the ISP? Which switches serve the server VLAN? Where does the firewall sit in the traffic path? Draw the path a packet takes from a user workstation to the public web server in the DMZ.',
        context5W1H: {
          what: 'Logical topology maps show how traffic flows through the network, regardless of physical cable paths. They reveal routing paths, security boundaries, and potential bottlenecks.',
          why: 'During an incident, you need to know "what did this traffic pass through?" Topology mapping reveals inspection points, potential pivot paths, and containment options.',
          who: 'Network architects create topologies. Operations teams maintain them. SOC uses them during incident response to plan containment.',
          when: 'Topology is referenced during design, troubleshooting, incident response, and compliance audits (to verify segmentation).',
          where: 'Topology documents live in network management tools, Visio diagrams, and can be reconstructed from routing tables and ARP caches.',
          how: 'Examine routing tables → trace ARP/MAC tables → map switch port connections → overlay with VLAN assignments → document traffic paths between zones.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You have mapped the enterprise network, understood the OSI model, identified device roles, and created topology. You are ready for Module 102: the IP addressing that makes this network function.',
        operationalOutcome: 'Reconstruct a logical network topology from analyzer data and trace any traffic path through the architecture.'
      }
    ]
  },

  // ========================================
  // MODULE 102: IP Addressing & Subnetting
  // ========================================
  102: {
    moduleId: 102,
    moduleTitle: 'IP Addressing & Subnetting',
    narrative: 'You know the network architecture (Module 101). Now master the addressing system that identifies every device — IP addresses, subnets, and NAT. Every security log contains IPs; your ability to interpret them determines investigation speed.',
    steps: [
      {
        stepNumber: 1,
        title: 'Binary & IP Foundation',
        description: 'Convert between decimal and binary IP addresses',
        labId: 'lab-ccna-102-binary',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, find 5 different source IPs. Convert each to binary. Identify the network portion vs host portion using the subnet mask. For 10.50.25.100/24, what is the network address, broadcast address, and usable host range?',
        context5W1H: {
          what: 'IPv4 addresses are 32-bit numbers displayed in dotted decimal. Subnet masks divide addresses into network (identifies the LAN) and host (identifies the device) portions.',
          why: 'Every firewall rule, ACL, and SIEM filter uses IP addressing. Subnetting errors cause misconfigurations that create security gaps or block legitimate traffic.',
          who: 'Network engineers design addressing schemes. Security analysts interpret addresses in logs. Firewall admins write rules using CIDR notation.',
          when: 'IP addressing knowledge is used when reading any network log, configuring any device, or investigating any network-related alert.',
          where: 'IP addresses appear in every network log: SIEM events, firewall logs, flow data, DNS queries, and authentication logs.',
          how: 'Convert octets to binary → Apply subnet mask → AND operation gives network address → Invert mask for broadcast → Count host bits for usable range.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You can convert and calculate IP addresses. Now apply this to enterprise subnet design.',
        operationalOutcome: 'Convert any IP address to binary and calculate network, broadcast, and host range from CIDR notation.'
      },
      {
        stepNumber: 2,
        title: 'Subnet Mastery',
        description: 'Calculate subnets for enterprise network design',
        labId: 'lab-ccna-102-subnetting',
        simulator: 'network-analyzer-sim',
        challenge: 'The enterprise needs 6 subnets: Management (30 hosts), Finance (60 hosts), Engineering (120 hosts), Guest WiFi (250 hosts), Server Farm (14 hosts), and IoT (500 hosts). Starting from 172.16.0.0/16, design an efficient addressing scheme using VLSM. Document each subnet with network address, mask, and usable range.',
        context5W1H: {
          what: 'Subnetting divides a large network into smaller segments. VLSM (Variable Length Subnet Masking) allocates addresses efficiently by using different mask lengths per subnet.',
          why: 'Proper subnetting enables security segmentation. Each department in its own subnet means firewalls can enforce inter-department access policies.',
          who: 'Network architects design the scheme. Security teams validate that subnetting supports segmentation requirements. Operations teams implement it.',
          when: 'During initial network design, office expansion, cloud migration, or after a security incident reveals insufficient segmentation.',
          where: 'Subnet plans are documented in IP Address Management (IPAM) tools and network design documents.',
          how: 'Sort requirements by size (largest first for VLSM) → Calculate required host bits → Assign subnets sequentially → Verify no overlap → Document gateway addresses.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You can design subnets. Now see how NAT translates these private addresses for internet access.',
        operationalOutcome: 'Design a complete VLSM addressing scheme for any enterprise with multiple departments.'
      },
      {
        stepNumber: 3,
        title: 'NAT Tracing',
        description: 'Trace traffic through NAT to identify real source IPs',
        labId: 'lab-ccna-102-nat',
        simulator: 'firewall-sim',
        challenge: 'In the Firewall Console, examine the NAT translation table. A security alert shows external IP 203.0.113.50 accessing a malicious site. Trace the NAT entry to find the REAL internal source IP. Which department does this IP belong to? What is the user doing?',
        context5W1H: {
          what: 'NAT (Network Address Translation) maps private internal IPs to public IPs for internet access. PAT (Port Address Translation) allows many internal hosts to share one public IP using unique port numbers.',
          why: 'Security logs from external sources show the NAT public IP, not the real user. Without NAT tracing, you cannot identify which internal host triggered an alert.',
          who: 'Firewall admins manage NAT rules. SOC analysts trace NAT during investigations. Network engineers design NAT architecture.',
          when: 'Every time an external security feed (threat intel, abuse report) references your public IP, you must trace through NAT to find the internal source.',
          where: 'NAT translation tables live on firewalls and routers. Historical NAT logs are stored in the SIEM for forensic investigations.',
          how: 'Get external IP + port from alert → Query firewall NAT table → Match to internal IP + port → Cross-reference with DHCP lease for hostname → Identify user/device.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You can trace through NAT. Now design security zones using subnetting.',
        operationalOutcome: 'Trace any external IP alert through NAT to identify the internal source device and user.'
      },
      {
        stepNumber: 4,
        title: 'Security Zone Design',
        description: 'Design subnets to isolate sensitive systems',
        labId: 'lab-ccna-102-segmentation',
        simulator: 'firewall-sim',
        challenge: 'Review the Firewall Console rules. The current flat network has all departments on 10.0.0.0/8. Design a segmented architecture: separate Finance (PCI-DSS scope), HR (PII data), Engineering, Guest WiFi, and DMZ into distinct subnets. Write 3 firewall rules that enforce least-privilege between zones.',
        context5W1H: {
          what: 'Security zones group systems by trust level and data sensitivity. Each zone gets its own subnet, enabling firewall rules to control inter-zone traffic.',
          why: 'A flat network means one compromised device can reach everything. Segmentation contains breaches and satisfies compliance requirements (PCI-DSS, HIPAA).',
          who: 'Security architects design zones. Network engineers implement subnets. Compliance auditors verify segmentation is effective.',
          when: 'During network redesign, compliance preparation, or after a lateral movement incident reveals insufficient segmentation.',
          where: 'Zone definitions are in the security architecture document. Implementation is on firewalls, routers, and switches.',
          how: 'Classify systems by sensitivity → Group into zones → Assign subnets → Define inter-zone policies (deny by default, allow specific flows) → Implement on firewalls.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You can design and secure IP addressing schemes. Module 103 explores the protocols that use these addresses to communicate.',
        operationalOutcome: 'Design a segmented network architecture with firewall rules that enforce least-privilege access between zones.'
      },
      {
        stepNumber: 5,
        title: 'Log-Based IP Investigation',
        description: 'Investigate a security event using IP addressing knowledge',
        labId: 'lab-ccna-102-investigation',
        simulator: 'siem-sim',
        challenge: 'The SIEM shows alerts for traffic from 10.50.25.0/24 to 10.10.5.0/24 on port 3389 (RDP). Determine: Which department is the source subnet? Which department is the destination? Should these subnets communicate via RDP? Is this lateral movement or legitimate admin access? Document your findings.',
        context5W1H: {
          what: 'Correlate IP addresses from security logs with your subnet design knowledge to determine if observed traffic is expected or anomalous.',
          why: 'This is the core skill that connects CCNA networking knowledge to SOC operations. Every alert interpretation starts with "who is talking to whom?"',
          who: 'SOC L1 analysts perform this analysis during triage. Network knowledge directly impacts investigation speed and accuracy.',
          when: 'Every security alert that contains IP addresses requires this subnet-to-department mapping for context.',
          where: 'SIEM dashboard, firewall logs, and network flow data all contain the IP addresses you need to interpret.',
          how: 'Extract source/dest IPs from alert → Map to subnets → Identify departments → Check if communication path is expected → Verify against firewall policy → Document decision.'
        },
        prerequisiteSteps: [1, 2, 3, 4],
        connectionNarrative: 'You have mastered IP addressing. You can read, calculate, trace, and investigate using IP knowledge. Module 103 goes deeper into the protocols.',
        operationalOutcome: 'Investigate any IP-based security alert by mapping addresses to network zones and determining if traffic is expected.'
      }
    ]
  },

  // ========================================
  // MODULE 103: Network Protocols Deep Dive
  // ========================================
  103: {
    moduleId: 103,
    moduleTitle: 'Network Protocols Deep Dive',
    narrative: 'You know addressing (Module 102). Now understand the PROTOCOLS that carry data — TCP, UDP, ICMP, ARP, DNS. Normal protocol behavior is your baseline; deviations are your detection signal.',
    steps: [
      {
        stepNumber: 1,
        title: 'TCP Handshake Analysis',
        description: 'Visualize TCP connection establishment and identify failures',
        labId: 'lab-ccna-103-tcp',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, find a complete TCP three-way handshake (SYN → SYN-ACK → ACK). Now find a failed connection (SYN with no SYN-ACK). What causes a SYN flood? How would you detect one in network traffic? Count the number of half-open connections from a single source.',
        context5W1H: {
          what: 'TCP uses a three-way handshake to establish reliable connections. SYN floods exploit this by sending thousands of SYNs without completing the handshake, exhausting server resources.',
          why: 'Understanding TCP states lets you detect SYN floods, port scans (SYN to many ports), and stealth scans (FIN, XMAS, NULL flags). These are among the most common network attacks.',
          who: 'Network engineers tune TCP parameters. SOC analysts detect TCP-based attacks. IDS/IPS systems alert on abnormal TCP patterns.',
          when: 'TCP analysis happens during DoS investigation, port scan detection, and any connectivity troubleshooting involving TCP services.',
          where: 'TCP state information is visible in packet captures, firewall connection tables, and IDS alerts.',
          how: 'Capture traffic → Filter for TCP flags → Identify normal handshakes vs anomalies → Count SYN-only packets per source → Alert if threshold exceeded.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You understand TCP reliability. Now compare it with UDP — the unreliable but fast protocol.',
        operationalOutcome: 'Identify normal TCP handshakes and detect SYN-based attacks in network captures.'
      },
      {
        stepNumber: 2,
        title: 'Protocol Behavior Comparison',
        description: 'Compare TCP vs UDP behavior in different scenarios',
        labId: 'lab-ccna-103-protocols',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, filter for UDP traffic. Identify DNS queries (port 53), DHCP (ports 67/68), and any streaming traffic. Now find ICMP traffic — locate a ping request/reply pair and a "Destination Unreachable" message. What does ICMP Type 3 Code 3 mean?',
        context5W1H: {
          what: 'UDP provides fast, connectionless communication for DNS, DHCP, VoIP, and streaming. ICMP provides network diagnostics (ping, traceroute) and error reporting.',
          why: 'Attackers abuse UDP for amplification attacks (DNS reflection). ICMP tunneling hides data in ping packets. Knowing normal helps detect abnormal.',
          who: 'Application developers choose TCP vs UDP. Network engineers troubleshoot using ICMP. SOC analysts monitor for protocol abuse.',
          when: 'Protocol analysis is needed during DDoS investigation, DNS exfiltration detection, and ICMP tunnel identification.',
          where: 'Protocol data appears in packet captures, NetFlow records, and IDS/IPS alerts.',
          how: 'Compare packet headers → Note presence/absence of sequence numbers (TCP vs UDP) → Check ICMP types for diagnostics → Monitor for unusual protocol usage.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You understand transport protocols. Now look at Layer 2 — ARP, the protocol that maps IPs to MACs.',
        operationalOutcome: 'Distinguish TCP, UDP, and ICMP traffic and identify protocol-specific attack patterns.'
      },
      {
        stepNumber: 3,
        title: 'ARP Investigation',
        description: 'Detect ARP spoofing in network captures',
        labId: 'lab-ccna-103-arp',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, examine the ARP table. Find a case where two different IPs map to the same MAC address — this indicates ARP spoofing. Which device is the attacker? Which device is being impersonated? What network traffic could the attacker intercept?',
        context5W1H: {
          what: 'ARP maps IP addresses to MAC addresses on local networks. ARP spoofing sends fake ARP replies to redirect traffic through an attacker\'s machine (man-in-the-middle).',
          why: 'ARP has no authentication — any device can claim any IP-to-MAC mapping. This makes ARP spoofing trivially easy and devastating for credential theft.',
          who: 'Attackers use ARP spoofing for credential theft. SOC monitors for ARP anomalies. Network engineers deploy DAI (Dynamic ARP Inspection) to prevent it.',
          when: 'ARP spoofing detection is continuous. Investigate when you see duplicate IP-MAC mappings, unexpected gateway MAC changes, or unusually high ARP traffic.',
          where: 'ARP tables are on every network device. ARP traffic is visible in packet captures. DAI logs appear on managed switches.',
          how: 'Compare ARP entries → Flag duplicate IPs with different MACs → Check if gateway MAC changed → Verify against known-good ARP table → Alert if spoofing detected.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You can detect Layer 2 attacks. Now investigate DNS — the most abused application-layer protocol.',
        operationalOutcome: 'Detect ARP spoofing by identifying anomalous IP-to-MAC mappings in network data.'
      },
      {
        stepNumber: 4,
        title: 'DNS Deep Dive',
        description: 'Trace DNS resolution and identify malicious queries',
        labId: 'lab-ccna-103-dns',
        simulator: 'siem-sim',
        challenge: 'In the SIEM, filter for DNS events. Find queries to suspicious domains (long random strings, recently registered domains). Identify a potential DNS tunneling attempt — look for DNS queries with unusually long subdomain labels (>50 characters). What data could be exfiltrated this way?',
        context5W1H: {
          what: 'DNS translates domain names to IP addresses. DNS tunneling encodes data in DNS queries to bypass firewalls. DGA (Domain Generation Algorithm) malware queries random-looking domains.',
          why: 'DNS is allowed through almost every firewall. Attackers exploit this trust to exfiltrate data and maintain C2 channels. DNS analysis catches what firewalls miss.',
          who: 'DNS infrastructure teams manage resolvers. SOC analysts monitor DNS for malicious activity. Threat hunters use DNS logs to find hidden C2 channels.',
          when: 'DNS monitoring is continuous. Investigate when you see high-volume queries to unusual domains, very long queries, or queries to newly-registered domains.',
          where: 'DNS logs in the SIEM, passive DNS databases, and DNS firewall (RPZ) block logs.',
          how: 'Analyze query patterns → Flag domains with high entropy names → Check domain age via WHOIS → Measure query volume per source → Detect tunneling by query length.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You now understand TCP, UDP, ICMP, ARP, and DNS at operational depth. Module 104 focuses on Ethernet switching — the Layer 2 foundation.',
        operationalOutcome: 'Identify DNS-based attacks including tunneling, DGA, and cache poisoning from SIEM log analysis.'
      }
    ]
  },

  // ========================================
  // MODULE 104: Ethernet & Switching Fundamentals
  // ========================================
  104: {
    moduleId: 104,
    moduleTitle: 'Ethernet & Switching Fundamentals',
    narrative: 'You understand protocols (Module 103). Now learn HOW switches forward traffic at Layer 2 — MAC learning, frame forwarding, and how attackers exploit switching to intercept data.',
    steps: [
      {
        stepNumber: 1,
        title: 'Frame Anatomy',
        description: 'Break down Ethernet frame structure',
        labId: 'lab-ccna-104-frame',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, select a captured frame and identify: destination MAC, source MAC, EtherType (0x0800=IPv4, 0x0806=ARP, 0x86DD=IPv6), payload, and FCS. What is the maximum frame size? What happens when a frame exceeds MTU?',
        context5W1H: {
          what: 'Ethernet frames are the Layer 2 containers that carry data across LANs. They contain source/destination MAC, type field, payload (46-1500 bytes), and error check (FCS).',
          why: 'Frame analysis reveals Layer 2 information invisible at higher layers — MAC addresses identify physical devices even when IPs are spoofed.',
          who: 'Network engineers troubleshoot at the frame level. SOC analysts use MAC addresses to identify rogue devices. Forensic investigators examine frame-level captures.',
          when: 'Frame analysis is needed for Layer 2 troubleshooting, rogue device detection, and forensic investigation of LAN-based attacks.',
          where: 'Frames are captured by packet analyzers with promiscuous-mode NICs. Frame data appears in full packet captures and switch port mirror sessions.',
          how: 'Capture traffic → Parse frame header → Extract MACs → Identify EtherType → Check payload length → Verify FCS for corruption.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You understand frame structure. Now see how switches use MAC addresses to make forwarding decisions.',
        operationalOutcome: 'Parse any Ethernet frame and extract Layer 2 addressing and type information.'
      },
      {
        stepNumber: 2,
        title: 'MAC Learning & Forwarding',
        description: 'Watch switch build its MAC address table dynamically',
        labId: 'lab-ccna-104-mac-learning',
        simulator: 'network-analyzer-sim',
        challenge: 'Examine the network flows to trace switch forwarding behavior. When a switch receives a frame with an unknown destination MAC, what does it do? How does a CAM table overflow attack work? If an attacker floods the switch with fake MACs, what forwarding behavior results?',
        context5W1H: {
          what: 'Switches learn source MACs from incoming frames and build a CAM (Content Addressable Memory) table mapping MACs to ports. Unknown destinations are flooded to all ports.',
          why: 'CAM table overflow attacks force switches to flood all traffic (like a hub), enabling an attacker to sniff all LAN traffic. Port security prevents this.',
          who: 'Network engineers configure switch security. Attackers exploit MAC learning. SOC analysts detect CAM overflow via unusual broadcast levels.',
          when: 'MAC table monitoring is continuous. Investigate when you see excessive broadcasts, unknown unicast flooding, or rapid MAC address changes on a port.',
          where: 'CAM tables are on every managed switch. MAC table entries are visible via CLI (show mac address-table) and SNMP polling.',
          how: 'Monitor CAM table size → Alert on rapid growth → Check for single port learning many MACs → Enable port security to limit MACs per port.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You understand switch forwarding. Now use MAC addresses to investigate unknown devices.',
        operationalOutcome: 'Explain switch forwarding logic and identify CAM table overflow attacks.'
      },
      {
        stepNumber: 3,
        title: 'OUI Device Investigation',
        description: 'Identify unknown devices by MAC address vendor lookup',
        labId: 'lab-ccna-104-oui',
        simulator: 'asset-inventory',
        challenge: 'In the Asset Inventory, find 3 devices with different MAC address prefixes (OUI). Look up each OUI to identify the manufacturer. Now find a device whose OUI doesn\'t match its expected type (e.g., a "printer" with a laptop vendor OUI). This could indicate a rogue device.',
        context5W1H: {
          what: 'The first 3 bytes (24 bits) of a MAC address form the OUI (Organizationally Unique Identifier), assigned to manufacturers by IEEE. OUI lookup reveals the device vendor.',
          why: 'If a "printer" has a Kali Linux MAC prefix, or an unknown OUI appears on your network, it could be a rogue device. OUI is your first forensic clue for unknown devices.',
          who: 'SOC analysts use OUI lookup during rogue device investigations. Network admins verify device types during audits.',
          when: 'During rogue device detection, asset audits, and any investigation where a physical device must be identified from network data.',
          where: 'OUI databases are maintained by IEEE. Tools like Wireshark include OUI lookup. Enterprise NAC systems use OUI for device profiling.',
          how: 'Extract MAC from logs → Parse first 3 bytes as OUI → Query OUI database → Compare vendor against expected device type → Flag mismatches for investigation.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You can identify devices by MAC. Now examine the impact of broadcast domains on network performance.',
        operationalOutcome: 'Identify any device manufacturer from its MAC address and detect rogue devices via OUI mismatch.'
      },
      {
        stepNumber: 4,
        title: 'Broadcast Impact Analysis',
        description: 'Measure broadcast traffic and understand domain boundaries',
        labId: 'lab-ccna-104-broadcast',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, filter for broadcast traffic (destination FF:FF:FF:FF:FF:FF). Calculate the percentage of total traffic that is broadcast. What protocols generate the most broadcasts? How would splitting this network into 4 VLANs reduce broadcast traffic in each segment?',
        context5W1H: {
          what: 'Broadcast domains define which devices receive broadcast frames. Every device in the domain must process every broadcast. Routers and VLANs create broadcast domain boundaries.',
          why: 'Excessive broadcasts consume bandwidth and CPU. In security, broadcast storms can mask attacks, and large broadcast domains increase the blast radius of ARP attacks.',
          who: 'Network engineers design broadcast domains via VLANs. SOC detects broadcast storms as potential DoS. Performance teams monitor broadcast percentages.',
          when: 'Monitor continuously. Investigate when broadcast percentage exceeds 5% of traffic, or when sudden broadcast spikes correlate with performance degradation.',
          where: 'Broadcast traffic is visible in packet captures, switch port statistics, and network monitoring dashboards.',
          how: 'Measure broadcast percentage → Compare to baseline → Investigate spikes → Determine if VLANs can reduce scope → Implement segmentation to limit broadcast domains.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You now understand Ethernet switching, MAC learning, OUI investigation, and broadcast domains. Module 105 introduces VLANs — the primary tool for network segmentation.',
        operationalOutcome: 'Analyze broadcast traffic patterns and recommend VLAN segmentation to reduce broadcast domain size.'
      }
    ]
  },

  // ========================================
  // MODULE 105: VLANs & Network Segmentation
  // ========================================
  105: {
    moduleId: 105,
    moduleTitle: 'VLANs & Network Segmentation',
    narrative: 'You understand switching (Module 104). Now learn VLANs — the primary network segmentation tool. VLANs divide networks for security, performance, and management. Misconfigured VLANs are one of the most common security gaps.',
    steps: [
      {
        stepNumber: 1,
        title: 'VLAN Segmentation Design',
        description: 'Create VLAN scheme for enterprise departments',
        labId: 'lab-ccna-105-vlan-design',
        simulator: 'network-analyzer-sim',
        challenge: 'Design a VLAN scheme for Apex Global: VLAN 10 (Management), VLAN 20 (Finance/PCI), VLAN 30 (Engineering), VLAN 40 (HR/PII), VLAN 50 (Guest WiFi), VLAN 100 (Server Farm). Map each to a subnet. Which VLANs should NEVER communicate directly? Which VLAN needs the strictest isolation?',
        context5W1H: {
          what: 'VLANs (Virtual LANs) logically segment a physical switch into separate broadcast domains. Each VLAN acts as an independent network requiring a router to communicate between VLANs.',
          why: 'Without VLANs, all devices share one broadcast domain. An attacker on the Guest WiFi could ARP spoof the Finance server. VLANs create security boundaries.',
          who: 'Network architects design VLAN schemes. Security architects validate segmentation. Compliance auditors verify PCI/HIPAA zone isolation.',
          when: 'VLAN design happens during network architecture, office expansion, and compliance remediation. VLAN assignments change when departments move or security requirements change.',
          where: 'VLAN configuration lives on managed switches. VLAN-to-subnet mapping is in the IPAM. Inter-VLAN policies are on firewalls/routers.',
          how: 'Identify departments → Assign VLAN IDs → Map to subnets → Define inter-VLAN policies (deny-by-default) → Configure access ports → Set up trunk links between switches.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'Your VLAN scheme is designed. Now configure the trunk links that carry multiple VLANs between switches.',
        operationalOutcome: 'Design a complete VLAN segmentation scheme aligned with security requirements and compliance standards.'
      },
      {
        stepNumber: 2,
        title: 'Trunk Configuration',
        description: 'Set up trunk links between switches with 802.1Q',
        labId: 'lab-ccna-105-trunk',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, identify trunk links (frames with 802.1Q tags). Which VLANs are allowed on each trunk? Find a frame with VLAN tag 20 (Finance) on a trunk. What does the 802.1Q header contain? What happens if the native VLAN is misconfigured between two trunk ports?',
        context5W1H: {
          what: '802.1Q inserts a 4-byte tag into Ethernet frames identifying the VLAN. Trunk ports carry traffic for multiple VLANs. Native VLAN traffic is sent untagged.',
          why: 'Trunk misconfiguration is a major security risk. If native VLANs don\'t match, traffic can "leak" between VLANs — this is the basis of VLAN hopping attacks.',
          who: 'Network engineers configure trunks. Security auditors verify trunk configurations. Attackers exploit misconfigured trunks for VLAN hopping.',
          when: 'Trunk configuration during switch deployment. Audit during security assessments. Investigate when unexpected inter-VLAN traffic is detected.',
          where: 'Trunk configuration is on switch interfaces. 802.1Q tags are visible in packet captures between switches.',
          how: 'Configure trunk mode → Specify allowed VLANs (never allow all) → Set native VLAN to unused VLAN → Verify with show interface trunk → Test VLAN isolation.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'Trunks are configured. Now secure the native VLAN — the most commonly exploited VLAN misconfiguration.',
        operationalOutcome: 'Configure and verify trunk links with proper 802.1Q settings and restricted VLAN lists.'
      },
      {
        stepNumber: 3,
        title: 'Native VLAN & Hopping Prevention',
        description: 'Understand and mitigate native VLAN and VLAN hopping risks',
        labId: 'lab-ccna-105-security',
        simulator: 'firewall-sim',
        challenge: 'In the Firewall Console, examine the traffic logs. Find any traffic that crossed VLAN boundaries without going through the firewall — this indicates a VLAN hopping vulnerability. What is "double tagging"? How does setting the native VLAN to an unused VLAN (e.g., VLAN 999) prevent this attack?',
        context5W1H: {
          what: 'VLAN hopping attacks bypass inter-VLAN security by exploiting trunk misconfigurations. Switch spoofing and double-tagging are two methods attackers use.',
          why: 'VLAN hopping defeats the purpose of segmentation. An attacker on Guest WiFi reaching Finance VLAN means your segmentation is security theater.',
          who: 'Penetration testers test for VLAN hopping. Network engineers implement mitigations. SOC monitors for unexpected cross-VLAN traffic.',
          when: 'Assess during security audits. Monitor continuously for unexpected VLAN transitions. Investigate any traffic between "isolated" VLANs.',
          where: 'Attack evidence appears in switch port statistics (DTP frames), firewall logs (unexpected inter-VLAN traffic), and packet captures.',
          how: 'Disable DTP on all access ports → Set native VLAN to unused VLAN → Enable VLAN access lists → Restrict trunk allowed VLANs → Monitor for VLAN anomalies.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'VLANs are secured. Now practice troubleshooting VLAN misconfigurations.',
        operationalOutcome: 'Identify VLAN hopping vulnerabilities and implement mitigation controls.'
      },
      {
        stepNumber: 4,
        title: 'VLAN Troubleshooting',
        description: 'Diagnose VLAN misconfiguration issues',
        labId: 'lab-ccna-105-troubleshoot',
        simulator: 'network-analyzer-sim',
        challenge: 'A Finance user (VLAN 20) reports they cannot reach the file server (VLAN 100). Troubleshoot: Is the user port in the correct VLAN? Is the trunk carrying VLAN 20? Is the inter-VLAN routing configured? Check the Network Analyzer flows to trace where the traffic stops.',
        context5W1H: {
          what: 'VLAN troubleshooting involves verifying port assignments, trunk configurations, inter-VLAN routing, and ACL/firewall rules that control cross-VLAN traffic.',
          why: 'VLAN misconfigurations are common and can either break connectivity (user impact) or create security holes (unwanted access). Both require fast resolution.',
          who: 'L1 network support identifies symptoms. L2 engineers troubleshoot configuration. SOC investigates if the "misconfiguration" might be intentional tampering.',
          when: 'When users report "network down" after changes, during post-change verification, or when security monitoring detects unexpected VLAN membership.',
          where: 'Switch port configurations, trunk allowed lists, router subinterfaces, and firewall inter-VLAN rules.',
          how: 'Verify port VLAN assignment → Check trunk allowed VLANs → Verify inter-VLAN routing → Check ACLs/firewall rules → Test end-to-end connectivity.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You have mastered VLANs. Now explore how traffic routes between these VLANs in Module 106.',
        operationalOutcome: 'Systematically troubleshoot VLAN connectivity issues and identify the root cause at the correct layer.'
      },
      {
        stepNumber: 5,
        title: 'Segmentation Validation',
        description: 'Verify VLAN isolation meets security requirements',
        labId: 'lab-ccna-105-validation',
        simulator: 'siem-sim',
        challenge: 'In the SIEM, search for any traffic from Guest WiFi (VLAN 50) to Finance (VLAN 20) or Server Farm (VLAN 100). If found, your segmentation has failed. Also verify: Can Management VLAN (10) reach all other VLANs? Can Engineering (30) reach Server Farm but NOT Finance? Document all policy violations.',
        context5W1H: {
          what: 'Segmentation validation confirms that VLAN boundaries actually block unauthorized traffic. It verifies that firewall rules and ACLs enforce the intended security policy.',
          why: 'VLANs without proper routing controls provide only cosmetic separation. Validation proves your segmentation actually works against real traffic.',
          who: 'Security engineers validate segmentation. Compliance auditors require evidence. Penetration testers attempt to bypass controls.',
          when: 'After initial VLAN deployment, after any network change, during compliance audits, and as part of regular security assessments.',
          where: 'Validation evidence is in SIEM logs, firewall logs, and test results documented in compliance reports.',
          how: 'Generate test traffic between VLANs → Check SIEM for policy violations → Verify firewall deny logs match expectations → Document results → Remediate gaps.'
        },
        prerequisiteSteps: [1, 2, 3, 4],
        connectionNarrative: 'VLANs are designed, configured, secured, and validated. You are ready for inter-VLAN routing in Module 106.',
        operationalOutcome: 'Validate VLAN segmentation by verifying that unauthorized inter-VLAN traffic is blocked and documenting compliance evidence.'
      }
    ]
  },

  // ========================================
  // MODULE 106: Inter-VLAN Routing
  // ========================================
  106: {
    moduleId: 106,
    moduleTitle: 'Inter-VLAN Routing',
    narrative: 'VLANs are isolated (Module 105). Now learn how to SELECTIVELY connect them — inter-VLAN routing enables controlled communication while maintaining security boundaries.',
    steps: [
      {
        stepNumber: 1,
        title: 'Router-on-a-Stick Setup',
        description: 'Configure classic inter-VLAN routing via router subinterfaces',
        labId: 'lab-ccna-106-roas',
        simulator: 'network-analyzer-sim',
        challenge: 'Trace packets in the Network Analyzer between VLAN 20 (Finance) and VLAN 100 (Server Farm). Identify the router subinterfaces handling each VLAN. How many times does the packet cross the trunk link? What is the performance bottleneck of router-on-a-stick?',
        context5W1H: {
          what: 'Router-on-a-stick uses a single physical router interface with multiple subinterfaces (one per VLAN) connected via a trunk to handle inter-VLAN routing.',
          why: 'It is the simplest inter-VLAN routing method but creates a bandwidth bottleneck since all inter-VLAN traffic shares one physical link.',
          who: 'Small-to-medium network engineers configure this. Architects evaluate if the bandwidth is sufficient. SOC monitors inter-VLAN traffic patterns.',
          when: 'Used in smaller networks or labs. Enterprise networks typically upgrade to L3 switches for inter-VLAN routing.',
          where: 'Configuration is on the router (subinterfaces) and switch (trunk port). Traffic is visible crossing the trunk link twice.',
          how: 'Create subinterface per VLAN → Assign IP as default gateway → Configure trunk on switch → Verify routing table → Test inter-VLAN connectivity.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You understand the basic method. Now learn the enterprise approach — Layer 3 switch SVIs.',
        operationalOutcome: 'Explain router-on-a-stick architecture and identify its performance limitations.'
      },
      {
        stepNumber: 2,
        title: 'Layer 3 Switch SVIs',
        description: 'Set up routing on a multilayer switch with SVIs',
        labId: 'lab-ccna-106-l3-switch',
        simulator: 'network-analyzer-sim',
        challenge: 'Compare traffic flow between router-on-a-stick and L3 switch SVIs in the Network Analyzer. With SVIs, does inter-VLAN traffic leave the switch? What are the performance advantages? Identify the SVI IP addresses that serve as default gateways for each VLAN.',
        context5W1H: {
          what: 'L3 switches use SVIs (Switch Virtual Interfaces) — virtual interfaces assigned to VLANs that enable routing at wire speed without external router dependency.',
          why: 'SVIs route at hardware speed (ASICs), eliminating the trunk bottleneck. Enterprise networks use L3 switches as the standard inter-VLAN routing method.',
          who: 'Enterprise network engineers design L3 switch deployments. Each SVI IP becomes the default gateway for its VLAN.',
          when: 'Standard in all modern enterprise deployments. L3 switches handle both switching and routing in the distribution layer.',
          where: 'SVI configuration is on the L3 switch. Routing tables show connected routes for each SVI.',
          how: 'Enable IP routing → Create VLAN interfaces → Assign IPs → Verify with show ip interface brief → Test inter-VLAN pings → Verify routing table.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'Routing is configured. Now control WHICH traffic can cross VLANs using ACLs.',
        operationalOutcome: 'Configure and verify L3 switch SVIs and explain their advantages over router-on-a-stick.'
      },
      {
        stepNumber: 3,
        title: 'Inter-VLAN ACL Filtering',
        description: 'Control what traffic can cross VLAN boundaries',
        labId: 'lab-ccna-106-acl',
        simulator: 'firewall-sim',
        challenge: 'In the Firewall Console, review the inter-VLAN rules. Write 3 ACL rules: 1) Allow Finance (VLAN 20) to reach the Database Server on port 1433 only. 2) Block Guest WiFi (VLAN 50) from ALL internal VLANs. 3) Allow Engineering (VLAN 30) to reach the Server Farm on HTTP/HTTPS only. Verify with log entries.',
        context5W1H: {
          what: 'ACLs (Access Control Lists) on router/L3 switch interfaces or firewalls filter inter-VLAN traffic based on source, destination, protocol, and port.',
          why: 'Routing between VLANs without ACLs defeats segmentation. ACLs enforce least-privilege — only specifically permitted traffic crosses VLAN boundaries.',
          who: 'Security engineers design ACL policies. Network engineers implement them. SOC monitors ACL deny logs for attack attempts.',
          when: 'ACLs are configured during initial deployment and updated whenever security requirements change. ACL deny logs are monitored continuously.',
          where: 'ACLs are applied on L3 switch SVIs, router subinterfaces, or centralized firewalls. Logs flow to SIEM.',
          how: 'Define security policy → Translate to ACL rules → Apply in correct direction (in/out) → Test permitted traffic → Verify denied traffic → Monitor logs.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'ACLs are in place. Now verify the complete traffic flow end-to-end.',
        operationalOutcome: 'Design and implement inter-VLAN ACLs that enforce least-privilege access between network segments.'
      },
      {
        stepNumber: 4,
        title: 'End-to-End Flow Verification',
        description: 'Trace packets through the complete routing path',
        labId: 'lab-ccna-106-verify',
        simulator: 'siem-sim',
        challenge: 'In the SIEM, trace a complete transaction: A Finance user (VLAN 20) accesses the web application (VLAN 100, port 443). Document each hop: user device → access switch → L3 switch/router → server switch → server. At which point is the ACL evaluated? Where would you place a firewall for deeper inspection?',
        context5W1H: {
          what: 'End-to-end flow verification traces a packet through every device it touches, confirming that routing, switching, ACLs, and firewall rules all work together correctly.',
          why: 'A misconfigured ACL at one hop can silently break connectivity. Verification ensures the entire path works and no security gaps exist.',
          who: 'Network engineers verify during change management. SOC uses flow tracing during incident investigations to understand attack paths.',
          when: 'After every network change, during troubleshooting, and as part of incident response to map attacker lateral movement.',
          where: 'Flow data is in the SIEM (correlated logs), packet captures, and network analyzer flow records.',
          how: 'Start from source → Document each L2/L3 decision → Note ACL evaluations → Map firewall inspections → Verify destination receives traffic → Document complete path.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You can route between VLANs with security controls. Module 107 covers Spanning Tree — preventing loops in this switched infrastructure.',
        operationalOutcome: 'Trace any packet through the complete inter-VLAN routing path and identify security inspection points.'
      }
    ]
  },

  // ========================================
  // MODULE 107: Spanning Tree Protocol
  // ========================================
  107: {
    moduleId: 107,
    moduleTitle: 'Spanning Tree Protocol',
    narrative: 'Redundant links are essential for availability but create loops that can crash a network in seconds. STP prevents this — but attackers can manipulate STP to become the root bridge and intercept all traffic.',
    steps: [
      {
        stepNumber: 1,
        title: 'Broadcast Storm Experience',
        description: 'Experience the devastating impact of a Layer 2 loop',
        labId: 'lab-ccna-107-storm',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, examine a scenario with redundant links and no STP. How quickly does broadcast traffic consume all bandwidth? What is the CPU impact on end devices? Calculate how many broadcast copies exist after 5 loop iterations if each switch has 3 ports.',
        context5W1H: {
          what: 'Layer 2 loops cause broadcast storms — frames loop indefinitely, multiplying exponentially. Without STP, a single loop can bring down an entire network in seconds.',
          why: 'Broadcast storms are one of the fastest ways to take down a network. They can mask attacks, cause data loss, and create complete network outages.',
          who: 'Network engineers prevent loops via STP. SOC distinguishes between accidental storms and deliberate attacks. Operations teams respond to outages.',
          when: 'Storms occur when redundant links are added without STP, when someone connects two switch ports with a cable, or during STP attacks.',
          where: 'Storms are visible in switch CPU utilization, port traffic counters, and network monitoring dashboards showing 100% utilization.',
          how: 'Detect via high CPU alerts → Identify looping ports → Disable the loop source → Enable STP → Verify convergence → Implement loop protection.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You\'ve seen the disaster. Now learn how STP prevents it through root bridge election.',
        operationalOutcome: 'Explain the mechanics and impact of a broadcast storm and calculate frame multiplication.'
      },
      {
        stepNumber: 2,
        title: 'Root Bridge Election',
        description: 'Watch and understand the STP root bridge election process',
        labId: 'lab-ccna-107-election',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, examine STP BPDUs. Identify the current root bridge by its Bridge ID (priority + MAC). Which switch has the lowest Bridge ID? If you could change the priority of any switch, which one SHOULD be root bridge for optimal traffic flow? Why?',
        context5W1H: {
          what: 'STP elects one root bridge per VLAN using Bridge ID (priority + MAC). All other switches calculate the best path to root and block redundant paths to prevent loops.',
          why: 'The root bridge determines all traffic paths. If an attacker becomes root bridge, they can redirect all traffic through their device — a man-in-the-middle attack.',
          who: 'Network engineers set root bridge priorities intentionally. Attackers manipulate BPDUs to become root. SOC monitors for unexpected root bridge changes.',
          when: 'Election occurs at startup and whenever a switch with lower Bridge ID joins. Root bridge changes should be rare in stable networks — investigate unexpected changes.',
          where: 'STP information is in BPDU frames, switch STP status outputs, and network management platform topology views.',
          how: 'Set desired root bridge priority to 0 or 4096 → Verify with show spanning-tree → Monitor for unauthorized BPDUs → Enable BPDU Guard on access ports.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You understand elections. Now see how port states prevent loops while allowing convergence.',
        operationalOutcome: 'Predict which switch will be elected root bridge and explain why root bridge placement matters for security.'
      },
      {
        stepNumber: 3,
        title: 'Port States & RSTP',
        description: 'Understand STP port roles and rapid convergence',
        labId: 'lab-ccna-107-portstates',
        simulator: 'network-analyzer-sim',
        challenge: 'Map the STP port roles in the current topology: Root Port, Designated Port, and Blocked Port. For each blocked port, explain why STP chose to block it. How does RSTP improve convergence time from ~50 seconds (STP) to <1 second? What happens to traffic during STP convergence?',
        context5W1H: {
          what: 'STP assigns port roles: Root (best path to root bridge), Designated (best path for segment), Blocked (redundant, prevents loop). RSTP adds Alternate and Backup roles for faster failover.',
          why: 'Classic STP takes 30-50 seconds to converge — unacceptable for modern networks. RSTP reduces this to milliseconds. Understanding states helps troubleshoot connectivity delays.',
          who: 'Network engineers configure RSTP. Operations teams monitor convergence. SOC investigates prolonged convergence as potential attack indicator.',
          when: 'Port state changes occur during link failures, new device additions, and topology changes. RSTP handles these faster than classic STP.',
          where: 'Port states are visible on switch interfaces. RSTP status is in switch STP output and SNMP trap notifications.',
          how: 'Check show spanning-tree → Identify port roles → Verify root path cost → Enable RSTP (rapid-pvst+) → Test convergence time → Document topology.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You understand STP operation. Now see how attackers can manipulate it.',
        operationalOutcome: 'Map all STP port roles in a topology and explain RSTP convergence improvements.'
      },
      {
        stepNumber: 4,
        title: 'STP Attack Detection',
        description: 'Detect and prevent STP-based network attacks',
        labId: 'lab-ccna-107-attack',
        simulator: 'ids-ips-sim',
        challenge: 'In the IDS/IPS Console, look for STP-related alerts. Find evidence of a rogue device sending BPDUs with priority 0 (attempting to become root bridge). Which port is the attacker connected to? What would happen if this device became root bridge? How does BPDU Guard prevent this?',
        context5W1H: {
          what: 'STP attacks involve sending crafted BPDUs to manipulate topology. Root bridge takeover redirects all traffic. BPDU Guard and Root Guard are protective controls.',
          why: 'An attacker who becomes root bridge controls ALL network traffic paths — enabling mass eavesdropping, MitM attacks, and potential denial of service.',
          who: 'Attackers on the local network send crafted BPDUs. Network engineers deploy BPDU Guard on access ports. SOC monitors for unauthorized BPDU sources.',
          when: 'STP attacks require local network access. Monitor continuously for unexpected BPDUs on access ports (user-facing ports should never send BPDUs).',
          where: 'Attack evidence appears in IDS alerts for unexpected BPDUs, switch logs showing root bridge changes, and STP topology change notifications.',
          how: 'Enable BPDU Guard on all access ports → Enable Root Guard on designated ports → Monitor STP topology change counters → Alert on unexpected root changes → Investigate immediately.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'STP is secured. Module 108 moves to Layer 3 — routing protocols that determine how traffic flows between networks.',
        operationalOutcome: 'Detect STP manipulation attacks and implement BPDU Guard and Root Guard as preventive controls.'
      }
    ]
  },

  // ========================================
  // MODULE 108: Static & Dynamic Routing
  // ========================================
  108: {
    moduleId: 108,
    moduleTitle: 'Static & Dynamic Routing',
    narrative: 'Switching operates within LANs (Module 107). Routing connects LANs to each other and to the internet. Understanding routing is essential for tracing attack paths and investigating suspicious traffic between network segments.',
    steps: [
      {
        stepNumber: 1,
        title: 'Routing Table Analysis',
        description: 'Read and interpret routing tables',
        labId: 'lab-ccna-108-routing-table',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, examine the routing table of the core router. Identify: directly connected routes (C), static routes (S), and OSPF routes (O). For each route, note the next-hop IP and exit interface. Which route handles traffic to the internet (0.0.0.0/0)?',
        context5W1H: {
          what: 'Routing tables contain all known destination networks with next-hop addresses, metrics, and source codes (Connected, Static, OSPF, etc.).',
          why: 'Routing tables determine where traffic goes. Route poisoning can redirect traffic to attacker-controlled devices. Understanding routing tables is critical for forensic path reconstruction.',
          who: 'Network engineers configure routes. SOC analysts check routing during suspicious traffic investigations. Attackers target routing for traffic redirection.',
          when: 'Route analysis during troubleshooting, post-incident investigation, and regular audits to verify no unauthorized route changes.',
          where: 'Routing tables are on every L3 device (routers, L3 switches, firewalls). Route changes should be logged to SIEM.',
          how: 'show ip route → Identify route sources → Verify next-hops → Check for unexpected routes → Compare to documented baseline → Alert on changes.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You can read routing tables. Now configure static routes for controlled path management.',
        operationalOutcome: 'Read any routing table entry and explain the destination, next-hop, and route source.'
      },
      {
        stepNumber: 2,
        title: 'Static Route Configuration',
        description: 'Configure and verify static routes between networks',
        labId: 'lab-ccna-108-static',
        simulator: 'network-analyzer-sim',
        challenge: 'The branch office subnet (192.168.50.0/24) needs a static route through the WAN link (next-hop 10.1.1.2). What happens if this static route is missing? Configure a default route (0.0.0.0/0) pointing to the ISP router. Why is the default route called "gateway of last resort"?',
        context5W1H: {
          what: 'Static routes are manually configured paths. Default routes (0.0.0.0/0) match any destination not in the routing table — the "catch-all" for internet-bound traffic.',
          why: 'Static routes provide predictable, secure paths but don\'t adapt to failures. Default routes are essential for internet connectivity. Both are common in small/medium networks.',
          who: 'Network engineers configure static routes. Security teams verify that routes enforce traffic path requirements. SOC checks for unauthorized static routes.',
          when: 'Static routes are configured during deployment, WAN link provisioning, and when specific traffic paths are required for security or compliance.',
          where: 'Static route configuration is on routers and L3 switches. Routes are verified via show ip route static.',
          how: 'Identify destination network → Determine next-hop or exit interface → Configure static route → Verify with show ip route → Test connectivity → Document.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'Static routes are set. Now learn OSPF — the dynamic protocol that adapts to network changes automatically.',
        operationalOutcome: 'Configure static routes and default routes, and explain when each is appropriate versus dynamic routing.'
      },
      {
        stepNumber: 3,
        title: 'OSPF Fundamentals',
        description: 'Configure OSPF and verify neighbor relationships',
        labId: 'lab-ccna-108-ospf',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, find OSPF Hello packets (protocol 89). How often are they sent? What happens if Hellos stop? Identify the OSPF neighbor state (FULL = healthy). If a neighbor is stuck in INIT or 2WAY state, what could be wrong? What information does the LSDB contain?',
        context5W1H: {
          what: 'OSPF is a link-state routing protocol. Routers exchange LSAs (Link State Advertisements) to build a complete topology map (LSDB) and calculate shortest paths using Dijkstra\'s algorithm.',
          why: 'OSPF automatically adapts to link failures — critical for enterprise resilience. But OSPF neighbor manipulation is an attack vector that can crash routing infrastructure.',
          who: 'Network engineers design OSPF areas and tune timers. SOC monitors for OSPF anomalies. Attackers can inject false LSAs if authentication is missing.',
          when: 'OSPF runs continuously. Monitor neighbor state changes (Up/Down events), unexpected LSA floods, and routing table changes that don\'t match known topology changes.',
          where: 'OSPF operates between routers. Hello packets are multicast (224.0.0.5/6). Neighbor states and LSDB are on each OSPF-speaking router.',
          how: 'Enable OSPF → Advertise networks → Verify neighbors (show ip ospf neighbor) → Check LSDB → Enable authentication → Monitor for unauthorized neighbors.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'OSPF is running. Now test what happens when links fail — routing resilience.',
        operationalOutcome: 'Verify OSPF neighbor relationships and identify common OSPF state issues.'
      },
      {
        stepNumber: 4,
        title: 'Route Verification & Path Tracing',
        description: 'Trace packet paths through routing infrastructure',
        labId: 'lab-ccna-108-verify',
        simulator: 'network-analyzer-sim',
        challenge: 'Trace the path from a user workstation (10.20.30.50) to the external web server. List every router hop with its IP. Now simulate: what happens if the primary WAN link fails? Does OSPF reconverge? How long does it take? What traffic is lost during convergence?',
        context5W1H: {
          what: 'Path tracing follows a packet through every routing decision point. Combined with OSPF convergence testing, it validates network resilience.',
          why: 'During incidents, you need to know the exact path traffic took. During outages, you need to verify OSPF reconvergence. Path knowledge enables effective troubleshooting.',
          who: 'Network operations traces paths during troubleshooting. SOC traces paths during attack investigation to identify pivot points.',
          when: 'During troubleshooting, post-change verification, resilience testing, and incident response path reconstruction.',
          where: 'Path data is reconstructed from routing tables, traceroute output, and network flow records.',
          how: 'Traceroute from source to destination → Record each hop → Compare to expected path → Simulate link failure → Verify OSPF reconvergence → Measure convergence time.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You understand routing. Now verify routing resilience under failure conditions.',
        operationalOutcome: 'Trace complete routing paths and verify OSPF reconvergence under link failure conditions.'
      },
      {
        stepNumber: 5,
        title: 'Routing Security Investigation',
        description: 'Investigate routing anomalies and potential attacks',
        labId: 'lab-ccna-108-security',
        simulator: 'siem-sim',
        challenge: 'In the SIEM, search for routing events. Find any OSPF neighbor state changes in the last 24 hours. Is there an unexpected OSPF neighbor? Look for route changes that redirect traffic through an unknown next-hop. What could cause a legitimate route change vs a routing attack?',
        context5W1H: {
          what: 'Routing attacks include OSPF neighbor spoofing, LSA injection, route poisoning, and BGP hijacking. These redirect traffic for interception or black-holing.',
          why: 'A successful routing attack is devastating — all traffic for a destination goes to the attacker. These attacks are hard to detect without baseline routing knowledge.',
          who: 'Advanced attackers target routing infrastructure. Network security teams deploy OSPF authentication. SOC monitors routing event logs.',
          when: 'Monitor routing events continuously. Investigate any unexpected neighbor appearance, route change, or traffic path deviation.',
          where: 'Routing attack evidence appears in SIEM routing event logs, OSPF neighbor tables, and routing table change history.',
          how: 'Baseline normal OSPF neighbors → Alert on new neighbors → Verify route changes against change management → Enable OSPF MD5 authentication → Block unauthorized routing peers.'
        },
        prerequisiteSteps: [1, 2, 3, 4],
        connectionNarrative: 'You have mastered routing fundamentals. Module 109 covers network security controls — ACLs, port security, and 802.1X.',
        operationalOutcome: 'Investigate routing anomalies in SIEM logs and distinguish between legitimate changes and potential attacks.'
      }
    ]
  },

  // ========================================
  // MODULE 109: Network Security Fundamentals
  // ========================================
  109: {
    moduleId: 109,
    moduleTitle: 'Network Security Fundamentals',
    narrative: 'You can route and switch (Modules 105-108). Now SECURE this infrastructure. ACLs filter traffic, port security locks down access, and 802.1X authenticates devices before granting network access.',
    steps: [
      {
        stepNumber: 1,
        title: 'ACL Design & Implementation',
        description: 'Create ACLs based on enterprise security requirements',
        labId: 'lab-ccna-109-acl',
        simulator: 'firewall-sim',
        challenge: 'In the Firewall Console, design ACLs for these requirements: 1) Block all inbound traffic from known malicious IP ranges. 2) Allow Finance to access the database on port 1433 only from their subnet. 3) Deny everything else (implicit deny). How many ACE entries does your ACL have? Which order matters?',
        context5W1H: {
          what: 'ACLs are ordered rule sets that permit or deny traffic based on source/destination IP, protocol, and port. Standard ACLs filter on source only; Extended ACLs filter on all fields.',
          why: 'ACLs are the primary network-layer security control. They enforce least-privilege access, block known threats, and create the policy foundation for zero-trust networking.',
          who: 'Security engineers design ACL policies. Network engineers implement them. SOC reviews ACL deny logs for attack indicators.',
          when: 'ACLs are configured during deployment and updated when security requirements change. ACL deny logs are monitored continuously by the SOC.',
          where: 'ACLs are applied on router/switch interfaces (inbound or outbound), firewall rules, and cloud security groups.',
          how: 'Define security requirements → Write rules (most specific first) → Apply to correct interface/direction → Test permitted traffic works → Verify denied traffic is blocked → Monitor logs.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'ACLs filter traffic. Now lock down physical switch ports with port security.',
        operationalOutcome: 'Design, implement, and verify ACLs that enforce enterprise security policy.'
      },
      {
        stepNumber: 2,
        title: 'Port Security Configuration',
        description: 'Lock down switch ports to authorized MAC addresses',
        labId: 'lab-ccna-109-port-security',
        simulator: 'network-analyzer-sim',
        challenge: 'Examine the Network Analyzer for MAC addresses seen on each switch port. Identify any port with more than one MAC address — this could indicate a hub, unauthorized device, or MAC spoofing. How would you configure port security to allow only 1 MAC per port and shutdown on violation?',
        context5W1H: {
          what: 'Port security limits the number of MAC addresses on a switch port. Violations (too many MACs or unauthorized MACs) can trigger shutdown, restrict, or protect actions.',
          why: 'Without port security, anyone can plug into a network jack. Port security prevents rogue devices, limits MAC flooding attacks, and enforces physical access control.',
          who: 'Network engineers configure port security. Physical security teams manage jack access. SOC responds to port security violations.',
          when: 'Port security is configured during switch deployment. Violations trigger immediate alerts for investigation.',
          where: 'Port security configuration is on individual switch ports. Violation logs are on the switch and forwarded to SIEM.',
          how: 'Enable port security → Set maximum MACs (usually 1-2) → Configure sticky MACs for learning → Set violation action (shutdown) → Monitor violation logs.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'Ports are secured. Now protect DHCP infrastructure from rogue servers.',
        operationalOutcome: 'Configure port security to prevent unauthorized device connections and MAC flooding.'
      },
      {
        stepNumber: 3,
        title: 'DHCP Snooping & DAI',
        description: 'Prevent rogue DHCP servers and ARP spoofing',
        labId: 'lab-ccna-109-dhcp-dai',
        simulator: 'ids-ips-sim',
        challenge: 'In the IDS/IPS Console, find alerts for rogue DHCP offers. A device on port Fa0/15 is offering DHCP leases with a fake gateway, redirecting all user traffic. How does DHCP snooping identify this as rogue? How does DAI use the DHCP snooping binding table to prevent ARP spoofing?',
        context5W1H: {
          what: 'DHCP snooping validates DHCP messages. Only trusted ports (uplinks) can send DHCP offers. DAI (Dynamic ARP Inspection) uses the snooping table to verify ARP validity.',
          why: 'Rogue DHCP gives attackers default gateway status — all traffic routes through them. DAI prevents ARP spoofing that achieves the same MitM result. Together they secure L2.',
          who: 'Network engineers deploy snooping and DAI. Attackers deploy rogue DHCP and ARP spoofing. SOC monitors for violations.',
          when: 'DHCP snooping and DAI should be enabled on all access switches. Violations indicate active attacks requiring immediate response.',
          where: 'Configuration is on managed switches. DHCP snooping binding table maps IP-MAC-port. Violations appear in switch logs and IDS alerts.',
          how: 'Enable DHCP snooping globally → Trust uplink ports only → Enable DAI on VLANs → Verify binding table → Monitor violation logs → Investigate immediately.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'L2 attacks are blocked. Now implement network access authentication with 802.1X.',
        operationalOutcome: 'Deploy DHCP snooping and DAI to prevent rogue DHCP and ARP spoofing attacks.'
      },
      {
        stepNumber: 4,
        title: '802.1X Network Access Control',
        description: 'Implement authentication-based network access',
        labId: 'lab-ccna-109-dot1x',
        simulator: 'network-analyzer-sim',
        challenge: 'Examine 802.1X authentication flows in the Network Analyzer: EAP Request → EAP Response → RADIUS Access-Accept. What happens to a device that fails authentication? Which VLAN does it land in? How does 802.1X handle guest devices that cannot authenticate?',
        context5W1H: {
          what: '802.1X provides port-based network access control. Devices must authenticate via RADIUS before getting network access. Failed devices go to a quarantine/guest VLAN.',
          why: '802.1X ensures only authorized, identified devices connect. This enables device-level auditing, automated VLAN assignment, and zero-trust network access.',
          who: 'Security architects design NAC policies. Network engineers implement 802.1X. Identity teams manage RADIUS. SOC monitors authentication failures.',
          when: '802.1X runs on every port connection. Failed authentications are investigated. Policy changes occur during onboarding/offboarding.',
          where: '802.1X operates between the client (supplicant), switch (authenticator), and RADIUS server. Auth logs are critical security data.',
          how: 'Configure RADIUS on switches → Enable 802.1X on ports → Define auth-fail VLAN → Configure dynamic VLAN assignment → Test → Monitor auth failures.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'Network access is authenticated. Now validate all controls together.',
        operationalOutcome: 'Explain the 802.1X authentication flow and configure port-based NAC with dynamic VLAN assignment.'
      },
      {
        stepNumber: 5,
        title: 'Defense Validation',
        description: 'Verify all security controls stop common network attacks',
        labId: 'lab-ccna-109-validation',
        simulator: 'siem-sim',
        challenge: 'In the SIEM, verify your defense layers are working: 1) Find ACL deny logs — are malicious IPs being blocked? 2) Find port security violations — any unauthorized MACs? 3) Find DHCP snooping drops — any rogue DHCP attempts? 4) Find 802.1X failures — any unauthorized devices? Create a security posture report.',
        context5W1H: {
          what: 'Defense validation verifies that all configured security controls (ACLs, port security, DHCP snooping, DAI, 802.1X) are actively blocking attacks and logging events.',
          why: 'Configured controls that don\'t work provide false confidence. Validation proves your security posture is real, not theoretical.',
          who: 'Security engineers validate controls. Compliance auditors require evidence. SOC confirms controls generate actionable logs.',
          when: 'After deployment, after changes, during audits, and regularly as part of security operations.',
          where: 'Validation evidence is in SIEM (deny/violation logs), switch logs, and compliance dashboards.',
          how: 'Check each control category → Verify logs are being generated → Confirm deny actions work → Test bypass attempts → Document results → Remediate gaps.'
        },
        prerequisiteSteps: [1, 2, 3, 4],
        connectionNarrative: 'All network security controls are deployed and validated. Module 110 expands to WAN technologies connecting enterprise sites.',
        operationalOutcome: 'Validate the complete network security stack and produce a security posture assessment.'
      },
      {
        stepNumber: 6,
        title: 'Security Zone Architecture',
        description: 'Design comprehensive security zones using all learned controls',
        labId: 'lab-ccna-109-zones',
        simulator: 'firewall-sim',
        challenge: 'Using the Firewall Console, review the current security zone design. Create a comprehensive zone model: Untrusted (Internet), DMZ (public servers), Trusted Internal (segmented by department), Management (network devices). For each zone boundary, specify which controls apply: ACLs, firewall rules, 802.1X, or all three.',
        context5W1H: {
          what: 'Security zones group network segments by trust level. Each zone boundary has specific controls (ACLs, firewalls, IDS) enforcing the transition between trust levels.',
          why: 'Zone-based architecture implements defense-in-depth. Multiple control layers at each boundary ensure no single failure compromises the entire network.',
          who: 'Security architects design zones. Network engineers implement boundaries. Compliance requires documented zone separation (PCI-DSS, ISO 27001).',
          when: 'During network architecture design, compliance preparation, and security maturity improvements.',
          where: 'Zone definitions are in security architecture documents. Implementation spans firewalls, switches, routers, and NAC systems.',
          how: 'Define trust levels → Map network segments to zones → Specify controls per boundary → Implement → Validate inter-zone policies → Document for compliance.'
        },
        prerequisiteSteps: [1, 2, 3, 4, 5],
        connectionNarrative: 'Your security architecture is complete. Module 110 covers WAN — connecting all these secured sites together.',
        operationalOutcome: 'Design a multi-zone security architecture with layered controls at every trust boundary.'
      }
    ]
  },

  // ========================================
  // MODULE 110: WAN Technologies
  // ========================================
  110: {
    moduleId: 110,
    moduleTitle: 'WAN Technologies',
    narrative: 'Your LANs are secured (Module 109). Now connect enterprise sites over WANs — MPLS, VPN, and SD-WAN. Every branch connection is an attack surface that must be protected and monitored.',
    steps: [
      {
        stepNumber: 1,
        title: 'WAN Architecture Overview',
        description: 'Compare MPLS, internet VPN, and SD-WAN options',
        labId: 'lab-ccna-110-wan-overview',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, identify WAN traffic flows between headquarters and branch offices. Compare latency, jitter, and bandwidth for MPLS vs internet paths. Which path would you use for VoIP? Which for bulk file transfers? What is the cost-security tradeoff?',
        context5W1H: {
          what: 'WAN technologies connect geographically distributed sites. MPLS provides guaranteed performance, internet VPNs are cost-effective, and SD-WAN combines both with intelligent path selection.',
          why: 'WAN choice impacts security posture. MPLS traffic stays on the provider network (more secure but expensive). Internet VPNs traverse the public internet (cheaper but requires encryption).',
          who: 'Network architects choose WAN technology. Procurement negotiates provider contracts. SOC monitors WAN links for anomalies.',
          when: 'WAN decisions during site deployment, contract renewals, and digital transformation initiatives. Monitoring is continuous.',
          where: 'WAN links connect between premises equipment (CPE routers) across provider networks or the internet.',
          how: 'Assess bandwidth/latency requirements → Compare MPLS, VPN, SD-WAN costs → Evaluate security requirements → Design redundancy → Implement → Monitor performance.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You understand WAN options. Now see how VPN tunnels protect traffic over the internet.',
        operationalOutcome: 'Compare WAN technologies and recommend the appropriate solution for different enterprise requirements.'
      },
      {
        stepNumber: 2,
        title: 'VPN Tunnel Analysis',
        description: 'Watch IPsec tunnel negotiation and understand encryption',
        labId: 'lab-ccna-110-vpn',
        simulator: 'firewall-sim',
        challenge: 'In the Firewall Console, examine the VPN tunnel status. Identify the Phase 1 (IKE) and Phase 2 (IPsec) parameters. What encryption algorithm is used? What is the Diffie-Hellman group? How can you tell if a tunnel is down? What traffic flows through the tunnel vs going directly to the internet?',
        context5W1H: {
          what: 'IPsec VPNs create encrypted tunnels between sites. IKE Phase 1 authenticates peers, Phase 2 negotiates encryption parameters. Traffic matching the crypto ACL is encrypted.',
          why: 'VPNs protect sensitive traffic over untrusted networks. VPN failures can silently send unencrypted traffic. Monitoring tunnel status is critical for data protection.',
          who: 'Network engineers configure VPN tunnels. Security teams audit encryption parameters. SOC monitors tunnel status and VPN authentication logs.',
          when: 'VPN monitoring is continuous. Investigate tunnel flaps, authentication failures, and any unencrypted traffic on WAN links.',
          where: 'VPN configuration is on edge firewalls/routers. Tunnel status and logs are visible on both endpoints and in the SIEM.',
          how: 'Check tunnel status → Verify encryption parameters → Monitor IKE logs for auth failures → Alert on tunnel down → Verify crypto ACL covers required traffic.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'VPN tunnels are understood. Now design redundant WAN connectivity.',
        operationalOutcome: 'Analyze VPN tunnel parameters and monitor tunnel health for security compliance.'
      },
      {
        stepNumber: 3,
        title: 'WAN Redundancy Design',
        description: 'Create failover WAN architecture with automatic redundancy',
        labId: 'lab-ccna-110-redundancy',
        simulator: 'network-analyzer-sim',
        challenge: 'Design a dual-WAN architecture for the branch office: Primary MPLS (10 Mbps) and backup Internet VPN (50 Mbps). What routing protocol feature detects primary failure? How long until traffic fails over? What happens to active VPN sessions during failover?',
        context5W1H: {
          what: 'WAN redundancy uses multiple links with automatic failover. IP SLA monitors reachability, floating static routes or dynamic routing enables path switching.',
          why: 'A single WAN link failure isolates an entire site. Redundancy ensures business continuity. Failover testing validates that backup paths actually work.',
          who: 'Network architects design redundancy. Engineers implement and test. Operations monitors failover events. SOC verifies security controls apply on backup paths.',
          when: 'Redundancy is designed during WAN deployment. Failover testing happens quarterly. Failover events require post-incident review.',
          where: 'Redundancy is implemented on edge routers/firewalls. Failover events are logged to SIEM. Performance monitoring tracks both paths.',
          how: 'Configure primary and backup links → Set up IP SLA monitoring → Configure floating static routes or dynamic routing → Test failover → Verify security controls on backup → Document.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'Redundancy is designed. Now test the failover scenario end-to-end.',
        operationalOutcome: 'Design dual-WAN redundancy with automatic failover and verify backup path security.'
      },
      {
        stepNumber: 4,
        title: 'WAN Security Investigation',
        description: 'Investigate suspicious WAN activity and VPN anomalies',
        labId: 'lab-ccna-110-investigation',
        simulator: 'siem-sim',
        challenge: 'In the SIEM, search for WAN-related events. Find: 1) Any VPN tunnel down/up flaps in the last 24 hours — could indicate attack or instability. 2) Any traffic on the WAN link that is NOT encrypted (bypassing VPN). 3) Any VPN authentication failures from unknown IPs. Document your security assessment.',
        context5W1H: {
          what: 'WAN security investigation examines VPN tunnel stability, encryption compliance, and authentication integrity across all site connections.',
          why: 'VPN tunnel manipulation can expose sensitive traffic. Unencrypted WAN traffic is a data breach. Failed VPN authentications could indicate brute-force attempts.',
          who: 'SOC L1 monitors WAN events. L2 investigates tunnel anomalies. Network security responds to VPN authentication attacks.',
          when: 'Continuous monitoring of VPN status, tunnel flaps, and authentication logs. Investigate any anomaly immediately.',
          where: 'WAN events in SIEM, VPN logs on firewalls, and network flow records on WAN interfaces.',
          how: 'Monitor tunnel status → Check for unencrypted WAN traffic → Review VPN auth logs → Correlate with change management → Alert on anomalies → Document findings.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'WAN connectivity is secured and monitored. Module 111 covers wireless — the most accessible attack surface.',
        operationalOutcome: 'Investigate WAN security events and identify VPN tunnel anomalies, unencrypted traffic, and authentication attacks.'
      }
    ]
  },

  // ========================================
  // MODULE 111: Wireless Networks
  // ========================================
  111: {
    moduleId: 111,
    moduleTitle: 'Wireless Networks',
    narrative: 'WAN connects sites (Module 110). Now secure the wireless infrastructure within each site. Wireless is the most accessible attack surface — anyone within radio range is a potential attacker.',
    steps: [
      {
        stepNumber: 1,
        title: 'Wireless Standards & Security',
        description: 'Compare wireless standards and security protocols',
        labId: 'lab-ccna-111-standards',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, identify all wireless-related traffic. Compare WPA2-Personal (PSK) vs WPA2-Enterprise (802.1X). Why is PSK dangerous for enterprise use? What does the 4-way handshake accomplish? How does WPA3 improve security over WPA2?',
        context5W1H: {
          what: '802.11 standards define wireless capabilities (a/b/g/n/ac/ax). WPA2/WPA3 provide encryption. Enterprise mode uses 802.1X with RADIUS for per-user authentication.',
          why: 'WPA2-PSK means one shared password for everyone — if one person leaks it, the entire wireless is compromised. Enterprise mode gives unique credentials per user.',
          who: 'Wireless engineers design and deploy. Security teams audit configurations. SOC monitors for wireless attacks. Users connect daily.',
          when: 'Wireless security configuration during deployment. Regular audits of encryption standards. Continuous monitoring for wireless threats.',
          where: 'Wireless infrastructure spans access points, controllers, and RADIUS servers. Traffic is visible via wireless packet captures.',
          how: 'Deploy WPA2/3-Enterprise → Configure RADIUS integration → Disable WPA2-PSK → Set strong cipher suites → Monitor authentication logs → Audit regularly.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You understand wireless security. Now see how enterprise wireless architecture provides central management.',
        operationalOutcome: 'Compare wireless security standards and explain why enterprise mode is mandatory for corporate networks.'
      },
      {
        stepNumber: 2,
        title: 'Enterprise Wireless Architecture',
        description: 'Review controller-based wireless architecture',
        labId: 'lab-ccna-111-enterprise',
        simulator: 'asset-inventory',
        challenge: 'In the Asset Inventory, find all wireless infrastructure: access points, wireless controllers, and RADIUS servers. How many APs serve the headquarters? Which controller manages them? What is the management VLAN for AP control traffic? Why should management traffic be on a separate VLAN?',
        context5W1H: {
          what: 'Enterprise wireless uses centralized controllers that manage APs, enforce policies, and coordinate roaming. APs become thin/lightweight with intelligence on the controller.',
          why: 'Centralized management enables consistent security policies across all APs, coordinated RF management, and single-point monitoring — essential for security operations.',
          who: 'Wireless engineers manage controllers. IT provisions AP locations. SOC monitors wireless events from the controller. Facility teams handle physical AP placement.',
          when: 'Architecture design during office build-out. AP additions during expansion. Controller upgrades during maintenance windows.',
          where: 'Controllers are in the server room/DC. APs are physically distributed across floors. Management traffic uses dedicated VLANs.',
          how: 'Deploy controller → Configure SSID policies → Register APs → Assign VLANs → Configure RF settings → Enable monitoring → Test coverage.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'Architecture is understood. Now hunt for rogue access points — the #1 wireless threat.',
        operationalOutcome: 'Map enterprise wireless infrastructure and explain the controller-based architecture model.'
      },
      {
        stepNumber: 3,
        title: 'Rogue AP Detection',
        description: 'Identify unauthorized access points on the network',
        labId: 'lab-ccna-111-rogue',
        simulator: 'ids-ips-sim',
        challenge: 'In the IDS/IPS Console, search for wireless alerts. Find any rogue AP detections. What SSID is the rogue broadcasting? Does it match your corporate SSID (evil twin)? What MAC address OUI identifies the device manufacturer? Is it on the wired network (check switch port MACs)?',
        context5W1H: {
          what: 'Rogue APs are unauthorized wireless access points connected to the enterprise network. Evil twins clone legitimate SSIDs to capture user credentials.',
          why: 'A rogue AP bypasses all network security — no ACLs, no firewall, no 802.1X. An evil twin actively steals credentials. Both are immediate security incidents.',
          who: 'Attackers deploy rogue APs for credential theft. Employees may set up unauthorized APs for convenience. SOC and security teams detect and respond.',
          when: 'Rogue AP scanning should be continuous. Investigate immediately when detected. Physical security team locates the device.',
          where: 'Rogue APs appear in wireless IDS alerts, controller rogue detection lists, and potentially in switch port MAC tables.',
          how: 'Monitor wireless spectrum → Alert on unknown SSIDs → Check if rogue is wired (switch MAC correlation) → Locate physically → Remove → Investigate intent.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You can detect rogue APs. Now investigate wireless attack vectors.',
        operationalOutcome: 'Detect rogue APs and evil twin attacks using wireless IDS and wired network correlation.'
      },
      {
        stepNumber: 4,
        title: 'Wireless Attack Investigation',
        description: 'Investigate wireless-based security incidents',
        labId: 'lab-ccna-111-attack',
        simulator: 'siem-sim',
        challenge: 'In the SIEM, search for wireless events. Find: 1) Deauthentication flood attempts (many deauth frames from one source). 2) Multiple failed WPA2-Enterprise authentications from the same MAC. 3) Any client connecting to an unexpected SSID. Document the attack timeline and recommend countermeasures.',
        context5W1H: {
          what: 'Wireless attacks include deauth floods (DoS), evil twin credential capture, WPA cracking, and KARMA attacks against client probe requests.',
          why: 'Wireless attacks require no physical access — just proximity. They can capture credentials, intercept traffic, and provide unauthorized network access.',
          who: 'Attackers within radio range. SOC monitors wireless logs. Incident response teams investigate wireless incidents.',
          when: 'Wireless attacks can happen anytime. Monitor continuously. Investigate deauth floods immediately (they precede evil twin attacks).',
          where: 'Wireless attack evidence appears in controller logs, wireless IDS alerts, SIEM wireless event category, and packet captures.',
          how: 'Correlate wireless IDS alerts → Check deauth frame counts → Identify attacking MACs → Cross-reference with rogue AP data → Document timeline → Deploy countermeasures.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'Wireless security is comprehensive. Module 112 introduces network automation — managing all these controls at scale.',
        operationalOutcome: 'Investigate wireless attacks from SIEM logs and recommend targeted countermeasures.'
      }
    ]
  },

  // ========================================
  // MODULE 112: Network Automation & APIs
  // ========================================
  112: {
    moduleId: 112,
    moduleTitle: 'Network Automation & APIs',
    narrative: 'You can manually configure and secure networks (Modules 101-111). Now learn to do it at SCALE using APIs and automation. Modern SOC operations rely heavily on API-driven data collection and automated response.',
    steps: [
      {
        stepNumber: 1,
        title: 'REST API Introduction',
        description: 'Make your first API call to a network device',
        labId: 'lab-ccna-112-api-intro',
        simulator: 'network-analyzer-sim',
        challenge: 'Examine the Network Analyzer data format. Identify which fields are returned as JSON objects vs arrays. For a typical device status API response, parse: hostname, IP address, interface status (up/down), and error counters. What HTTP method retrieves data? What method changes configuration?',
        context5W1H: {
          what: 'REST APIs provide programmatic access to network device data and configuration. GET retrieves, POST creates, PUT/PATCH updates, DELETE removes.',
          why: 'Manual CLI management doesn\'t scale. APIs enable automated monitoring, configuration compliance checks, and orchestrated incident response across hundreds of devices.',
          who: 'Network automation engineers build scripts. SOC uses API-collected data for investigation. Security teams automate compliance checking.',
          when: 'APIs are used for real-time monitoring, scheduled compliance checks, and automated incident response actions.',
          where: 'APIs run on network devices, controllers, and management platforms. Responses are consumed by scripts, SIEM, and automation platforms.',
          how: 'Authenticate to API → Send GET request → Parse JSON response → Extract relevant fields → Process data → Take action or alert.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You can read API data. Now parse JSON to extract actionable information.',
        operationalOutcome: 'Understand REST API methods and parse JSON responses from network device APIs.'
      },
      {
        stepNumber: 2,
        title: 'JSON Data Parsing',
        description: 'Extract useful data from API responses',
        labId: 'lab-ccna-112-json',
        simulator: 'network-analyzer-sim',
        challenge: 'Given a network device API response with nested JSON (interfaces → each interface → status, speed, errors), extract: all interfaces in "down" state, any interface with CRC errors > 0, and total bandwidth utilization. How would you automate this to run every 5 minutes?',
        context5W1H: {
          what: 'JSON (JavaScript Object Notation) is the standard data format for APIs. It uses key-value pairs, nested objects, and arrays to structure device data.',
          why: 'Parsing JSON lets you automate data extraction that would take hours manually. You can check 1000 interfaces for errors in seconds instead of CLIing into each device.',
          who: 'Automation engineers write parsers. SOC consumes parsed data in dashboards. Security teams use parsed config data for compliance.',
          when: 'JSON parsing happens in every API interaction — monitoring scripts, compliance tools, and SIEM integrations all parse API responses.',
          where: 'JSON data flows between network devices, management platforms, SIEM, and automation scripts.',
          how: 'Receive JSON response → Parse with JSON library → Navigate nested structure → Extract target fields → Compare to thresholds → Alert or log.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You can parse API data. Now use APIs for operational monitoring.',
        operationalOutcome: 'Parse complex nested JSON from network APIs to extract operational and security-relevant data.'
      },
      {
        stepNumber: 3,
        title: 'Automated Network Monitoring',
        description: 'Use APIs to automate device health and security checks',
        labId: 'lab-ccna-112-monitoring',
        simulator: 'siem-sim',
        challenge: 'In the SIEM, examine how automated monitoring data is collected. Identify 3 types of automated checks visible in the logs: interface status polling, configuration change detection, and security policy compliance. How does automation reduce MTTD (Mean Time to Detect) compared to manual checking?',
        context5W1H: {
          what: 'Automated monitoring uses APIs and SNMP to continuously check device health, configuration compliance, and security policy adherence without human intervention.',
          why: 'Manual monitoring cannot keep pace with dynamic networks. Automation detects changes in minutes instead of days, dramatically reducing MTTD for security events.',
          who: 'Automation engineers build monitoring scripts. SOC receives automated alerts. NOC monitors infrastructure health dashboards.',
          when: 'Automated checks run continuously — every 1-5 minutes for critical devices, every 15-60 minutes for standard monitoring.',
          where: 'Monitoring data flows from devices → collection systems → SIEM/dashboards → alerting → SOC investigation.',
          how: 'Define monitoring targets → Schedule API polling → Parse responses → Compare to baselines → Generate alerts on deviations → Forward to SIEM.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You understand network automation. This concludes the Enterprise Infrastructure stage. Module 113 begins Network Operations — applying all skills to real troubleshooting.',
        operationalOutcome: 'Explain how automated API-based monitoring improves detection time and demonstrate correlation with SIEM events.'
      }
    ]
  },

  // ========================================
  // MODULE 113: Network Troubleshooting
  // ========================================
  113: {
    moduleId: 113,
    moduleTitle: 'Network Troubleshooting',
    narrative: 'You have the knowledge (Modules 101-112). Now APPLY it. Systematic troubleshooting separates professionals from guessers. Every SOC investigation is fundamentally a troubleshooting exercise.',
    steps: [
      {
        stepNumber: 1,
        title: 'Methodology & Layer 1-2 Issues',
        description: 'Apply structured troubleshooting for physical and data link problems',
        labId: 'lab-ccna-113-methodology',
        simulator: 'network-analyzer-sim',
        challenge: 'A user reports "network is down." Use the OSI troubleshooting methodology: Start at Layer 1 — check physical link status in the Network Analyzer. Then Layer 2 — verify MAC learning and VLAN assignment. Document each step and what you checked. What was the root cause?',
        context5W1H: {
          what: 'Structured troubleshooting follows a methodology: identify the problem, gather information, analyze, test hypothesis, implement fix, verify, document.',
          why: 'Random troubleshooting wastes time and can make problems worse. A structured approach ensures you find the real root cause, not just mask symptoms.',
          who: 'L1 support identifies symptoms. L2 engineers systematically troubleshoot. SOC applies the same methodology to security investigations.',
          when: 'Every time a problem is reported or an anomaly is detected. The methodology is the same whether it\'s a network issue or a security incident.',
          where: 'Troubleshooting spans physical infrastructure, switch/router configurations, and monitoring tools.',
          how: 'Define problem → Gather info (show commands, logs) → Analyze (which layer?) → Hypothesis → Test → Fix → Verify → Document.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You can troubleshoot Layer 1-2. Now tackle Layer 3-4 issues.',
        operationalOutcome: 'Apply structured OSI-based troubleshooting methodology to diagnose physical and data link issues.'
      },
      {
        stepNumber: 2,
        title: 'Layer 3-4 Troubleshooting',
        description: 'Diagnose routing and transport layer issues',
        labId: 'lab-ccna-113-l3-l4',
        simulator: 'network-analyzer-sim',
        challenge: 'Users in VLAN 20 can ping the default gateway but cannot reach servers in VLAN 100. Troubleshoot Layer 3: Check routing table for VLAN 100 route. Check ACLs for deny rules. Verify inter-VLAN routing configuration. Then check Layer 4: Is the server listening on the correct port? Document your findings.',
        context5W1H: {
          what: 'Layer 3 issues involve routing, ACLs, and IP addressing. Layer 4 issues involve port reachability, TCP/UDP connectivity, and firewall state table problems.',
          why: 'Most "application down" issues are actually Layer 3-4 problems — wrong routes, blocking ACLs, or firewall rules. Quick diagnosis saves hours.',
          who: 'Network engineers handle L3 routing issues. Firewall admins troubleshoot L4 rules. SOC investigates whether "connectivity issues" mask security events.',
          when: 'When users report application connectivity issues, when monitoring detects routing changes, or when security events involve blocked connections.',
          where: 'Routing tables, ACL configurations, firewall rule sets, and connection state tables.',
          how: 'Verify IP connectivity (ping) → Check routing (traceroute) → Examine ACLs → Verify firewall rules → Test port connectivity → Correlate with logs.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You can troubleshoot L3-4. Now handle complex multi-layer scenarios.',
        operationalOutcome: 'Diagnose Layer 3 routing issues and Layer 4 port/firewall problems systematically.'
      },
      {
        stepNumber: 3,
        title: 'Complex Multi-Layer Scenario',
        description: 'Troubleshoot issues spanning multiple network layers',
        labId: 'lab-ccna-113-complex',
        simulator: 'siem-sim',
        challenge: 'The SIEM shows intermittent connectivity alerts for the Finance web application. Users report random timeouts. In the SIEM, correlate: server health logs, firewall connection logs, and network flow data. Is this a network issue (MTU mismatch?), server issue (resource exhaustion?), or security issue (DDoS?)?',
        context5W1H: {
          what: 'Complex issues span multiple layers simultaneously. MTU mismatches cause intermittent failures. Resource exhaustion mimics network issues. DDoS looks like server failure.',
          why: 'Real-world problems rarely isolate to one layer. The ability to correlate across layers — using SIEM data from multiple sources — is what separates junior from senior analysts.',
          who: 'Senior network engineers and SOC L2 analysts handle complex issues. They require input from server teams, network teams, and security teams.',
          when: 'When simple troubleshooting doesn\'t find the cause, when symptoms are intermittent, or when multiple systems are affected simultaneously.',
          where: 'Evidence is spread across SIEM logs, server metrics, network monitoring, and firewall logs. Correlation is key.',
          how: 'Gather data from ALL sources → Timeline correlation → Eliminate layers systematically → Test remaining hypotheses → Fix → Verify across all affected systems.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You can troubleshoot complex issues. Now document findings for handover.',
        operationalOutcome: 'Correlate multi-source SIEM data to diagnose complex cross-layer network issues.'
      },
      {
        stepNumber: 4,
        title: 'Documentation & Escalation',
        description: 'Create professional troubleshooting reports',
        labId: 'lab-ccna-113-documentation',
        simulator: 'ticketing-sim',
        challenge: 'Using the Ticketing System, create a comprehensive troubleshooting report for the issue you diagnosed. Include: Problem statement, timeline of investigation, evidence gathered (log entries, test results), root cause analysis, fix implemented, verification steps, and recommendations to prevent recurrence.',
        context5W1H: {
          what: 'Troubleshooting documentation captures the entire investigation process: problem, evidence, analysis, fix, and verification in a structured format.',
          why: 'Documentation enables knowledge transfer, prevents repeated investigations, satisfies compliance requirements, and builds the team\'s troubleshooting knowledge base.',
          who: 'Engineers document their investigations. Managers review for quality. SOC uses documentation for incident reports. Compliance auditors review for evidence.',
          when: 'Documentation happens during and immediately after troubleshooting. Never leave documentation for "later" — details are lost.',
          where: 'Documentation goes in the ticketing system, knowledge base, and for security incidents, the incident report database.',
          how: 'Document as you go → Structure with standard template → Include evidence (screenshots, logs) → Peer review → Store in knowledge base → Reference in future cases.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You can troubleshoot and document systematically. Module 114 covers network monitoring — proactive visibility.',
        operationalOutcome: 'Create professional troubleshooting documentation that enables knowledge transfer and satisfies compliance.'
      },
      {
        stepNumber: 5,
        title: 'Troubleshooting Under Pressure',
        description: 'Diagnose network issues with time constraints',
        labId: 'lab-ccna-113-pressure',
        simulator: 'network-analyzer-sim',
        challenge: 'CRITICAL: The CEO\'s video conference drops in 10 minutes. The Executive VLAN (10) shows intermittent packet loss. You have 5 steps to diagnose: 1) Check link status. 2) Check VLAN assignment. 3) Check for broadcast storms. 4) Check QoS configuration. 5) Check for duplex mismatch. Document each step and your time spent.',
        context5W1H: {
          what: 'Time-critical troubleshooting requires rapid, prioritized diagnosis. Not every step can be performed — you must choose the most likely causes first.',
          why: 'In production environments, you don\'t have unlimited time. Business-critical issues demand fast resolution. The structured approach must be adapted for urgency.',
          who: 'On-call engineers handle critical issues. SOC handles security-related urgent events. Management escalates business-critical problems.',
          when: 'During production outages, executive escalations, and business-critical failures. Time pressure is real and constant.',
          where: 'Same tools as normal troubleshooting, but with focus on rapid data collection and elimination of unlikely causes.',
          how: 'Assess impact → Prioritize likely causes → Check highest-probability causes first → Fix if found → If not, escalate with gathered data → Document after resolution.'
        },
        prerequisiteSteps: [1, 2, 3, 4],
        connectionNarrative: 'You can troubleshoot under pressure. Now build proactive monitoring to prevent these crises in Module 114.',
        operationalOutcome: 'Diagnose network issues under time pressure using a prioritized troubleshooting approach.'
      },
      {
        stepNumber: 6,
        title: 'Security vs Network Issue Differentiation',
        description: 'Determine if a network issue is an attack or legitimate problem',
        labId: 'lab-ccna-113-security-diff',
        simulator: 'siem-sim',
        challenge: 'In the SIEM, examine 3 recent "network down" incidents. For each, determine: Was it a legitimate network issue (hardware failure, misconfiguration) or a security event (DoS attack, STP manipulation, ARP poisoning)? What evidence differentiates an attack from an accident? Document your security assessment for each.',
        context5W1H: {
          what: 'Network issues and security attacks often have identical symptoms — connectivity loss, performance degradation, service outage. Differentiation requires evidence analysis.',
          why: 'Treating an attack as a network issue means no incident response. Treating a misconfiguration as an attack wastes security resources. Accurate classification is critical.',
          who: 'SOC L1 performs initial classification. Network engineers provide technical context. SOC L2 investigates potential security events.',
          when: 'Every network issue should be evaluated for security implications. "Network down" could be the first indicator of an active attack.',
          where: 'Differentiation evidence is in SIEM logs, IDS alerts, switch logs, and correlation with known attack patterns.',
          how: 'Assess symptoms → Check for attack indicators (unusual traffic patterns, known attack signatures) → Correlate with IDS alerts → Check change management → Classify → Respond appropriately.'
        },
        prerequisiteSteps: [1, 2, 3, 4, 5],
        connectionNarrative: 'You can distinguish network issues from security events. Module 114 provides the monitoring tools for proactive detection.',
        operationalOutcome: 'Differentiate between legitimate network issues and security attacks using evidence-based analysis.'
      }
    ]
  },

  // ========================================
  // MODULE 114: Network Monitoring & Visibility
  // ========================================
  114: {
    moduleId: 114,
    moduleTitle: 'Network Monitoring & Visibility',
    narrative: 'Troubleshooting is reactive (Module 113). Monitoring is PROACTIVE. SNMP, NetFlow, and syslog give you visibility into everything happening on the network — before users report problems and before attackers succeed.',
    steps: [
      {
        stepNumber: 1,
        title: 'SNMP Configuration & Monitoring',
        description: 'Configure SNMP v3 and monitor device health',
        labId: 'lab-ccna-114-snmp',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, identify SNMP traffic. Find SNMP v2c community strings in the traffic — why is this a security risk? Compare to SNMP v3 with authentication and encryption. What OIDs would you monitor for: CPU utilization, interface status, and memory usage?',
        context5W1H: {
          what: 'SNMP polls network devices for health metrics (CPU, memory, interface status, errors). SNMPv3 adds authentication and encryption. MIBs define available data points (OIDs).',
          why: 'SNMPv1/v2c sends community strings in cleartext — anyone on the network can capture the read/write string and reconfigure devices. SNMPv3 is mandatory for security.',
          who: 'Network monitoring teams configure SNMP. Security audits check for v1/v2c usage. SOC correlates device health with security events.',
          when: 'SNMP polling runs every 1-5 minutes for critical devices. SNMP traps fire immediately on events. v1/v2c should be disabled immediately.',
          where: 'SNMP agents run on network devices. SNMP managers collect data. MIB data feeds monitoring dashboards and alerting.',
          how: 'Configure SNMPv3 with authentication (SHA) and encryption (AES) → Define polling targets → Set trap destinations → Monitor OIDs → Alert on thresholds.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'SNMP shows device health. Now examine NetFlow for traffic visibility.',
        operationalOutcome: 'Configure secure SNMPv3 monitoring and explain why v1/v2c is a critical security risk.'
      },
      {
        stepNumber: 2,
        title: 'NetFlow Traffic Analysis',
        description: 'Analyze network flows to understand traffic patterns',
        labId: 'lab-ccna-114-netflow',
        simulator: 'network-analyzer-sim',
        challenge: 'In the Network Analyzer, examine flow data. Identify the top 5 traffic flows by volume. Which source-destination pairs generate the most traffic? Find any flows to unusual destination ports (not 80, 443, 53, 22). Flag any flow to an external IP on port 4444 (common reverse shell) or high-numbered ports.',
        context5W1H: {
          what: 'NetFlow records metadata about every network conversation: source/dest IP, ports, protocol, bytes, packets, timestamps. It reveals WHO is talking to WHOM.',
          why: 'NetFlow detects data exfiltration (large outbound flows), C2 communication (regular small flows to external IPs), and lateral movement (internal-to-internal unusual flows).',
          who: 'Network engineers use NetFlow for capacity planning. SOC uses it for threat detection. Forensic investigators use historical flows for investigation.',
          when: 'NetFlow collection is continuous. Analysis happens during investigations, hunting, and anomaly detection. Historical flows enable forensic timeline reconstruction.',
          where: 'NetFlow is exported from routers/switches to collectors. Flow data is stored in dedicated databases and visualized in analysis tools.',
          how: 'Enable NetFlow export on interfaces → Configure collector → Analyze flow patterns → Baseline normal → Alert on deviations → Investigate anomalies.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'NetFlow reveals traffic patterns. Now centralize device logs with syslog.',
        operationalOutcome: 'Analyze NetFlow data to identify normal traffic baselines and detect anomalous flows.'
      },
      {
        stepNumber: 3,
        title: 'Syslog Centralization',
        description: 'Centralize network device logs for visibility',
        labId: 'lab-ccna-114-syslog',
        simulator: 'siem-sim',
        challenge: 'In the SIEM, filter for network device syslog messages. Identify severity levels: Emergency (0) through Debug (7). Find all severity 0-3 messages (Critical+). Which devices are generating the most warnings? Are there any configuration change logs? Who changed what, and when?',
        context5W1H: {
          what: 'Syslog centralizes logs from all network devices into a single collection point. Messages include timestamp, severity, facility, and description.',
          why: 'Decentralized logs are useless during incidents — you can\'t SSH into 100 switches during an attack. Centralized syslog enables correlation, alerting, and forensics.',
          who: 'Network engineers configure syslog on devices. SIEM engineers set up collection. SOC analysts search and correlate syslog data.',
          when: 'Syslog collection is continuous. Every device event generates a syslog message. Critical messages trigger immediate alerts.',
          where: 'Syslog flows from network devices → syslog server/SIEM. TLS encryption should protect syslog in transit.',
          how: 'Configure syslog on all devices → Set severity filter (Warning+) → Point to SIEM → Verify receipt → Create correlation rules → Monitor dashboard.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'Logs are centralized. Now build dashboards for operational visibility.',
        operationalOutcome: 'Centralize network device logs and analyze syslog severity levels for security-relevant events.'
      },
      {
        stepNumber: 4,
        title: 'Baseline & Anomaly Detection',
        description: 'Establish baselines and detect deviations',
        labId: 'lab-ccna-114-anomaly',
        simulator: 'siem-sim',
        challenge: 'In the SIEM, establish a traffic baseline: What is normal bandwidth utilization per hour? What are the top 10 destination ports? How many DNS queries per hour is typical? Now find deviations: Any hour with 200%+ normal traffic? Any new destination port not in the top 10? Any DNS query spike? Document anomalies.',
        context5W1H: {
          what: 'Baselining measures normal network behavior over time. Anomaly detection alerts when current behavior deviates significantly from the baseline.',
          why: 'Without a baseline, everything is either normal or abnormal depending on intuition. With a baseline, deviations are mathematically identified and prioritized.',
          who: 'SOC analysts establish and tune baselines. Security engineers configure anomaly detection rules. Threat hunters use baselines to find subtle deviations.',
          when: 'Baselines are established over 2-4 weeks of normal operation. Anomaly detection runs continuously against the baseline.',
          where: 'Baseline data is in monitoring tools and SIEM. Anomaly alerts fire in the SOC dashboard.',
          how: 'Collect data for baseline period → Calculate normal ranges → Set thresholds (2-3 standard deviations) → Enable alerting → Tune false positives → Hunt for subtle anomalies.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You can establish baselines and detect anomalies. Now build a comprehensive monitoring dashboard.',
        operationalOutcome: 'Establish network traffic baselines and configure anomaly detection for security-relevant deviations.'
      },
      {
        stepNumber: 5,
        title: 'Network Visibility Dashboard',
        description: 'Build comprehensive network monitoring dashboard',
        labId: 'lab-ccna-114-dashboard',
        simulator: 'siem-sim',
        challenge: 'Design a network visibility dashboard using SIEM data. Include these panels: 1) Top talkers (by bytes). 2) Interface error rates. 3) Device availability (SNMP). 4) Unusual port usage. 5) DNS query patterns. 6) OSPF neighbor status. Which panel would detect data exfiltration? Which would detect a DDoS?',
        context5W1H: {
          what: 'Network visibility dashboards combine SNMP health data, NetFlow traffic patterns, syslog events, and security alerts into a single operational view.',
          why: 'A well-designed dashboard enables proactive detection. You see problems before users report them and attacks before they succeed.',
          who: 'SOC teams use dashboards for continuous monitoring. NOC uses them for infrastructure health. Management uses summary dashboards for status.',
          when: 'Dashboards are monitored continuously during SOC shifts. Alerts from dashboard rules are investigated immediately.',
          where: 'Dashboards run in the SIEM, network management platform, or dedicated monitoring tools.',
          how: 'Identify key metrics → Create visualizations → Set alert thresholds → Arrange for quick scanning → Tune over time → Review effectiveness regularly.'
        },
        prerequisiteSteps: [1, 2, 3, 4],
        connectionNarrative: 'Your monitoring infrastructure is complete. Module 115 is the capstone — integrating all CCNA knowledge with SOC operations.',
        operationalOutcome: 'Design and explain a comprehensive network monitoring dashboard that enables both operational and security visibility.'
      }
    ]
  },

  // ========================================
  // MODULE 115: SOC-Network Integration Capstone
  // ========================================
  115: {
    moduleId: 115,
    moduleTitle: 'SOC-Network Integration Capstone',
    narrative: 'This is where everything comes together. You are a SOC analyst with deep CCNA networking knowledge. A multi-stage network attack is unfolding. Use EVERY skill from Modules 101-114 to detect, investigate, contain, and remediate.',
    steps: [
      {
        stepNumber: 1,
        title: 'Attack Pattern Recognition',
        description: 'Identify network attack signatures in traffic data',
        labId: 'lab-ccna-115-attack-recognition',
        simulator: 'siem-sim',
        challenge: 'The SIEM shows a spike in alerts. Identify these attack patterns: 1) Port scan (SYN to sequential ports from one source). 2) ARP spoofing (duplicate IP-MAC mappings). 3) DNS exfiltration (long subdomain queries). 4) Lateral movement (RDP between workstations). Classify each by severity and OSI layer.',
        context5W1H: {
          what: 'Network attack patterns have distinct traffic signatures. Port scans show sequential port connections, ARP attacks show MAC conflicts, DNS exfil shows abnormal query lengths.',
          why: 'Pattern recognition is the core skill of SOC network analysis. Your CCNA knowledge lets you see attacks that analysts without networking background miss.',
          who: 'SOC L1 detects patterns and escalates. L2 performs deep analysis. L3 handles containment. All benefit from strong networking fundamentals.',
          when: 'Attack detection is continuous. Pattern recognition happens during every alert triage and threat hunting session.',
          where: 'Attack evidence appears in SIEM alerts, network flow data, IDS alerts, and firewall logs.',
          how: 'Review alerts → Classify by attack type → Map to OSI layer → Assess severity → Correlate across sources → Escalate or investigate.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You\'ve identified the attacks. Now collect network forensic evidence.',
        operationalOutcome: 'Identify and classify network attack patterns by type, OSI layer, and severity from SIEM data.'
      },
      {
        stepNumber: 2,
        title: 'Network Forensic Evidence Collection',
        description: 'Gather comprehensive network evidence for investigation',
        labId: 'lab-ccna-115-evidence',
        simulator: 'network-analyzer-sim',
        challenge: 'Collect evidence for the ongoing attack: 1) Capture the attacker\'s source IP and MAC (OUI lookup for device type). 2) Map all destination IPs they contacted (lateral movement map). 3) Document protocols used (ports, services). 4) Timeline the attack (first seen to last activity). 5) Calculate data volume transferred.',
        context5W1H: {
          what: 'Network forensics collects traffic evidence: packet captures, flow records, ARP tables, routing tables, firewall logs, and DNS logs to reconstruct attack timeline.',
          why: 'Evidence supports incident classification, containment decisions, regulatory reporting, and potential legal action. Without evidence, you cannot prove what happened.',
          who: 'SOC analysts collect initial evidence. Forensic teams perform deep analysis. Legal and compliance teams use evidence for regulatory reporting.',
          when: 'Evidence collection starts immediately upon attack detection. Time-sensitive — some evidence (ARP tables, connection states) is ephemeral.',
          where: 'Evidence sources: packet captures, NetFlow records, SIEM logs, switch CAM tables, router ARP caches, firewall session tables.',
          how: 'Identify evidence sources → Collect time-sensitive data first → Preserve packet captures → Export relevant logs → Document chain of custody → Secure evidence.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'Evidence is collected. Now correlate network events with security incidents.',
        operationalOutcome: 'Collect and preserve network forensic evidence following proper procedures.'
      },
      {
        stepNumber: 3,
        title: 'Cross-Source Correlation',
        description: 'Link network events to security incidents across all data sources',
        labId: 'lab-ccna-115-correlation',
        simulator: 'siem-sim',
        challenge: 'Correlate the attack across sources: 1) SIEM alert (initial detection). 2) Network flows (lateral movement path). 3) Firewall logs (blocked vs allowed connections). 4) IDS alerts (attack signatures matched). 5) EDR data (what the attacker did on compromised hosts). Build the complete attack timeline from initial access to current state.',
        context5W1H: {
          what: 'Cross-source correlation links events from different systems (SIEM, EDR, firewall, IDS, NetFlow) to build a complete picture of an attack.',
          why: 'No single data source tells the whole story. Correlation reveals the attack chain: how the attacker got in, what they moved to, and what they accessed.',
          who: 'SOC L2/L3 analysts perform correlation. This requires knowledge of all data sources and how they relate — your CCNA + SOC training.',
          when: 'During every significant security incident. Correlation is what elevates a single alert into a documented attack narrative.',
          where: 'SIEM is the primary correlation platform. Analysts also manually correlate across EDR, network tools, and log sources.',
          how: 'Start with first alert → Find same source in other data sources → Build timeline → Map lateral movement → Identify all compromised systems → Document attack chain.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'The attack is understood. Now contain it using network-level controls.',
        operationalOutcome: 'Correlate events across SIEM, EDR, firewall, and network flow data to build a complete attack narrative.'
      },
      {
        stepNumber: 4,
        title: 'Network-Based Containment',
        description: 'Isolate compromised systems using network controls',
        labId: 'lab-ccna-115-containment',
        simulator: 'firewall-sim',
        challenge: 'Using the Firewall Console, implement containment: 1) Block the attacker\'s source IP at the perimeter firewall. 2) Isolate the compromised workstation\'s VLAN (move to quarantine VLAN). 3) Block lateral movement ports (RDP, SMB) between user VLANs. 4) Preserve evidence by logging (not dropping) certain traffic. Verify containment effectiveness.',
        context5W1H: {
          what: 'Network containment uses firewalls, ACLs, VLAN changes, and port disabling to isolate compromised systems while preserving forensic evidence.',
          why: 'Containment stops attack progression. Without it, the attacker continues lateral movement, data exfiltration, and potentially achieves their objective.',
          who: 'SOC L2/L3 decides containment actions. Network engineers implement emergency changes. SOC L1 monitors for containment bypass attempts.',
          when: 'Immediately after confirming an active attack. Speed is critical — every minute of delay allows further compromise.',
          where: 'Containment is implemented on firewalls (ACLs), switches (VLAN changes, port shutdown), and IDS/IPS (blocking rules).',
          how: 'Identify containment points → Implement firewall blocks → Move device to quarantine VLAN → Block lateral movement paths → Verify isolation → Monitor for bypass.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'Attack is contained. Now remediate and harden the network.',
        operationalOutcome: 'Execute network-based containment using firewalls, VLANs, and ACLs to stop active attacks.'
      },
      {
        stepNumber: 5,
        title: 'Remediation & Hardening',
        description: 'Implement network-level fixes and prevent recurrence',
        labId: 'lab-ccna-115-remediation',
        simulator: 'firewall-sim',
        challenge: 'The attack exploited: missing port security, no DHCP snooping, and overly permissive ACLs. Implement hardening: 1) Enable port security on all access ports. 2) Deploy DHCP snooping and DAI. 3) Tighten ACLs to deny-by-default. 4) Enable BPDU Guard. 5) Add OSPF authentication. Document before/after security posture.',
        context5W1H: {
          what: 'Post-incident remediation fixes the vulnerabilities the attacker exploited. Hardening applies defense-in-depth controls to prevent similar attacks.',
          why: 'Without remediation, the same attack vector remains open. Hardening raises the bar for future attackers.',
          who: 'Security engineers define hardening requirements. Network engineers implement changes. SOC verifies controls are effective.',
          when: 'After containment stabilizes. Hardening is implemented during the remediation phase and verified before closing the incident.',
          where: 'Hardening spans switches (port security, STP protection), routers (OSPF auth, ACLs), and firewalls (rule tightening).',
          how: 'Review attack vector → Identify missing controls → Implement hardening → Test security controls → Verify with penetration test → Document changes → Close incident.'
        },
        prerequisiteSteps: [1, 2, 3, 4],
        connectionNarrative: 'Hardening is complete. Final step: the capstone incident report.',
        operationalOutcome: 'Implement network hardening measures that address the specific vulnerabilities exploited in the attack.'
      },
      {
        stepNumber: 6,
        title: 'Capstone Incident Report',
        description: 'Full incident response from network perspective',
        labId: 'lab-ccna-115-capstone',
        simulator: 'ticketing-sim',
        challenge: 'Create a comprehensive incident report in the Ticketing System: 1) Executive summary. 2) Attack timeline (first detection to containment). 3) Technical analysis (OSI layers involved, protocols abused). 4) Network evidence collected. 5) Containment actions taken. 6) Remediation implemented. 7) Recommendations for prevention. This is your CCNA capstone — demonstrate mastery.',
        context5W1H: {
          what: 'The capstone incident report documents the complete incident lifecycle from a network perspective, demonstrating CCNA knowledge applied to security operations.',
          why: 'This report proves you can apply networking knowledge to real security operations. It is the culmination of all 15 modules of CCNA training.',
          who: 'You as SOC analyst with CCNA expertise. This report is reviewed by SOC Manager, CISO, and potentially regulators.',
          when: 'After incident closure. Report due within 48 hours of containment for regulatory compliance.',
          where: 'Report is filed in the ticketing system, incident database, and compliance reporting platform.',
          how: 'Compile all evidence → Structure with standard template → Write technical analysis → Include lessons learned → Recommend improvements → Submit for review.'
        },
        prerequisiteSteps: [1, 2, 3, 4, 5],
        connectionNarrative: 'Congratulations. You have completed the CCNA curriculum with full SOC integration. You can now apply networking expertise to security operations.',
        operationalOutcome: 'Produce a professional incident report that demonstrates CCNA networking knowledge applied to SOC security operations.'
      }
    ]
  }
};
