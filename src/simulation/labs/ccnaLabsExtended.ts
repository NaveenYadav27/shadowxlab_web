// ================================================================
// SHADOWXLAB - CCNA Extended Lab Definitions
// Real hands-on labs for modules 103, 104, 106-115
// Every lab follows 7-phase flow with validation & consequences
// ================================================================

import { LabDefinition } from './LabEngine';

// ================================================================
// MODULE 103: Network Protocols Deep Dive
// ================================================================

export const ccnaLab_TCPHandshake: LabDefinition = {
  id: 'lab-ccna-103-001',
  title: 'TCP Three-Way Handshake Analysis',
  description: 'Analyze TCP connection establishment and identify normal vs abnormal handshake behavior. Detect SYN flood patterns used in DoS attacks.',
  moduleId: 103,
  difficulty: 'beginner',
  duration: 30,
  objectives: [
    'Trace TCP three-way handshake step by step',
    'Identify SYN flood attack patterns',
    'Distinguish normal from abnormal TCP behavior',
    'Interpret TCP flags in packet captures'
  ],
  prerequisites: ['Module 101'],
  passingScore: 70,
  tags: ['ccna', 'tcp', 'protocols', 'handshake', 'security'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'TCP Connection Lifecycle',
      instruction: 'Every reliable network connection starts with a handshake. TCP uses a three-way handshake to establish a connection:\n\n1. Client → Server: SYN (I want to connect)\n2. Server → Client: SYN-ACK (OK, acknowledged)\n3. Client → Server: ACK (Confirmed, let\'s talk)\n\nThis happens BEFORE any data is exchanged. If any step fails, the connection doesn\'t establish.',
      learningOutcome: 'Understand why TCP handshake exists and its three steps',
      terminalOutput: [
        '[TCP] Connection lifecycle:',
        '[TCP] SYN ──────→ (Client initiates)',
        '[TCP] ←── SYN-ACK (Server responds)',
        '[TCP] ACK ──────→ (Connection established)',
        '[TCP] DATA ←────→ (Communication begins)',
        '[TCP] FIN ──────→ (Connection teardown)'
      ]
    },
    {
      id: 1,
      phase: 'tool_intro',
      title: 'Packet Capture Analysis',
      instruction: 'Network engineers and SOC analysts use packet captures to see exactly what\'s happening on the wire. Key TCP flags:\n\n• SYN: Synchronize sequence numbers\n• ACK: Acknowledge received data\n• FIN: Finish (close connection)\n• RST: Reset (abort connection)\n• PSH: Push data immediately\n\nEach flag tells you what stage the connection is in.',
      learningOutcome: 'Know the meaning of each TCP flag',
      terminalOutput: [
        '[PCAP] Loading capture: enterprise_traffic.pcap',
        '[PCAP] Filter: tcp.flags',
        '[PCAP] Packets captured: 15,420',
        '[PCAP] Unique connections: 892'
      ]
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Identify Normal Handshake',
      instruction: 'Review this packet sequence:\n\nPacket 1: 10.1.10.50 → 10.2.20.80 [SYN] Seq=0\nPacket 2: 10.2.20.80 → 10.1.10.50 [SYN,ACK] Seq=0 Ack=1\nPacket 3: 10.1.10.50 → 10.2.20.80 [ACK] Seq=1 Ack=1\nPacket 4: 10.1.10.50 → 10.2.20.80 [PSH,ACK] "GET /index.html"\n\nWhat does this sequence represent?',
      validation: {
        type: 'select',
        options: [
          { id: 'normal', label: 'Normal TCP handshake followed by HTTP request', isCorrect: true },
          { id: 'attack', label: 'SYN flood attack', isCorrect: false },
          { id: 'scan', label: 'Port scan', isCorrect: false },
          { id: 'incomplete', label: 'Incomplete connection', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! SYN → SYN-ACK → ACK is a completed handshake. Packet 4 shows data transfer beginning with an HTTP GET request.',
          incorrect: 'Look at the flags: SYN, then SYN-ACK, then ACK — that\'s a complete handshake. Then PSH,ACK with data.'
        }
      },
      learningOutcome: 'Recognize normal TCP handshake in captures',
      terminalOutput: [
        '[ANALYSIS] Handshake: COMPLETE',
        '[ANALYSIS] Connection: 10.1.10.50:49521 → 10.2.20.80:80',
        '[ANALYSIS] Protocol: HTTP',
        '[ANALYSIS] Status: Normal traffic'
      ]
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Detect SYN Flood Attack',
      instruction: 'Now review this suspicious traffic:\n\nPacket 1: 192.168.1.100 → 10.2.20.80 [SYN] Seq=0\nPacket 2: 10.2.20.80 → 192.168.1.100 [SYN,ACK] Seq=0 Ack=1\n(No ACK response)\nPacket 3: 192.168.1.101 → 10.2.20.80 [SYN] Seq=0\nPacket 4: 10.2.20.80 → 192.168.1.101 [SYN,ACK] Seq=0 Ack=1\n(No ACK response)\n... 500 more similar patterns\n\nThe server keeps sending SYN-ACKs but never receives the final ACK. What is happening?',
      validation: {
        type: 'select',
        options: [
          { id: 'synflood', label: 'SYN flood attack — half-open connections exhausting server resources', isCorrect: true },
          { id: 'slow_clients', label: 'Slow clients with high latency', isCorrect: false },
          { id: 'firewall_block', label: 'Firewall blocking return traffic', isCorrect: false },
          { id: 'normal_busy', label: 'Normal busy server behavior', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! SYN flood: attacker sends many SYN packets from spoofed IPs. Server allocates resources for each half-open connection. Eventually: server runs out of connection table space and stops accepting legitimate connections.',
          incorrect: 'Hundreds of SYN packets with no completing ACK, from sequential IPs — this is a SYN flood denial-of-service attack.'
        }
      },
      learningOutcome: 'Detect SYN flood attacks from packet patterns',
      consequence: {
        correct: { 
          message: 'Attack pattern identified!',
          terminalOutput: ['[ALERT] SYN Flood detected targeting 10.2.20.80:80', '[ALERT] Source: Multiple spoofed IPs (192.168.1.x)', '[ALERT] Half-open connections: 500+ (threshold: 100)']
        },
        incorrect: { 
          message: 'Missed attack — server becoming unresponsive',
          riskScoreChange: 15
        }
      }
    },
    {
      id: 4,
      phase: 'hands_on',
      title: 'RST vs FIN — Connection Termination',
      instruction: 'Two ways to end a TCP connection:\n\n• FIN: Graceful close (4-way handshake)\n• RST: Abrupt reset (immediate termination)\n\nYou see this in logs:\n10.1.10.50 → 10.2.20.80 [SYN]\n10.2.20.80 → 10.1.10.50 [RST,ACK]\n\nWhat does this mean?',
      validation: {
        type: 'select',
        options: [
          { id: 'port_closed', label: 'Port 80 is closed on the server — connection refused', isCorrect: true },
          { id: 'firewall', label: 'Firewall reset the connection', isCorrect: false },
          { id: 'crash', label: 'Server crashed', isCorrect: false },
          { id: 'normal', label: 'Normal connection closure', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! RST-ACK in response to SYN means the port is closed or the service isn\'t running. This is also what port scanners see — RST = closed port.',
          incorrect: 'RST immediately after SYN means "I\'m not listening on that port." No handshake occurs.'
        }
      },
      learningOutcome: 'Interpret TCP reset behavior'
    },
    {
      id: 5,
      phase: 'interpret',
      title: 'SOC Relevance — TCP in Security Monitoring',
      instruction: 'As a SOC analyst reviewing firewall/IDS logs, which TCP patterns should trigger alerts?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'synflood', label: 'High volume of SYN without completing handshakes', isCorrect: true },
          { id: 'rst_scan', label: 'Sequential RST responses across port range (port scan)', isCorrect: true },
          { id: 'unusual_flags', label: 'Unusual flag combinations like SYN+FIN (evasion technique)', isCorrect: true },
          { id: 'normal_web', label: 'Normal SYN-ACK-DATA on port 443', isCorrect: false }
        ],
        feedback: {
          correct: 'Excellent! All three are attack indicators: SYN floods, port scans, and flag manipulation. Normal HTTPS traffic is expected.',
          partial: 'There are more suspicious patterns to watch for in TCP traffic.',
          incorrect: 'Normal web traffic on 443 is expected. Focus on anomalous patterns.'
        }
      },
      learningOutcome: 'Connect TCP knowledge to security monitoring'
    },
    {
      id: 6,
      phase: 'takeaway',
      title: 'Lab Complete — TCP Protocol Mastery',
      instruction: 'You now understand TCP at the wire level:\n\n✓ Three-way handshake: SYN → SYN-ACK → ACK\n✓ SYN flood detection: incomplete handshakes at scale\n✓ RST vs FIN: abrupt vs graceful termination\n✓ Flag analysis for security monitoring\n\nEvery network connection you analyze starts with this handshake.',
      learningOutcome: 'Internalize TCP connection behavior for troubleshooting and security',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: TCP Handshake Analysis',
        '[LAB] ==========================================',
        '[LAB] Handshake patterns: MASTERED',
        '[LAB] Attack detection: SYN flood identified',
        '[LAB] Flag interpretation: RST, FIN, SYN analyzed',
        '[LAB] ==========================================',
        '[LAB] Achievement: Protocol Detective 🔍'
      ]
    }
  ]
};

// ================================================================
// MODULE 104: Ethernet & Switching Fundamentals
// ================================================================

export const ccnaLab_MACTableInvestigation: LabDefinition = {
  id: 'lab-ccna-104-001',
  title: 'Switch MAC Address Table Investigation',
  description: 'Investigate a rogue device on the enterprise network using MAC address tables and OUI lookups. A real-world troubleshooting scenario.',
  moduleId: 104,
  difficulty: 'beginner',
  duration: 30,
  objectives: [
    'Read and interpret switch MAC address tables',
    'Use OUI lookup to identify device manufacturers',
    'Trace unknown devices to physical switch ports',
    'Identify unauthorized devices on the network'
  ],
  prerequisites: ['Module 103'],
  passingScore: 70,
  tags: ['ccna', 'switching', 'mac', 'security', 'troubleshooting'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'How Switches Learn MAC Addresses',
      instruction: 'A switch learns which devices are connected to which ports by examining the SOURCE MAC address of incoming frames. It stores these in the MAC address table (also called CAM table).\n\nWhen a frame arrives:\n1. Switch reads source MAC\n2. Records: MAC → Port mapping\n3. Checks destination MAC in table\n4. If found: forward to that port (unicast)\n5. If not found: flood to all ports (unknown unicast)',
      learningOutcome: 'Understand MAC address learning process',
      terminalOutput: [
        '[SWITCH] SW-FLOOR2# show mac address-table',
        '[SWITCH] Mac Address Table',
        '[SWITCH] -------------------------------------------',
        '[SWITCH] Vlan  Mac Address     Type    Ports',
        '[SWITCH] ----  -----------     ------  -----',
        '[SWITCH]  10   00:1a:2b:3c:4d:01 DYNAMIC Gi0/1',
        '[SWITCH]  10   00:1a:2b:3c:4d:02 DYNAMIC Gi0/2',
        '[SWITCH]  10   aa:bb:cc:dd:ee:ff DYNAMIC Gi0/15',
        '[SWITCH] Total Mac Addresses: 3'
      ]
    },
    {
      id: 1,
      phase: 'tool_intro',
      title: 'OUI Lookup — Who Made This Device?',
      instruction: 'The first 3 bytes (6 hex digits) of a MAC address identify the manufacturer — this is the OUI (Organizationally Unique Identifier).\n\n• 00:1A:2B → Cisco Systems\n• 3C:22:FB → Apple Inc.\n• AA:BB:CC → Unknown/Locally Administered\n\nLocally administered addresses (bit 1 of byte 1 = 1) are often used by VMs, containers, or attackers spoofing MACs.',
      learningOutcome: 'Use OUI to identify device manufacturers',
      terminalOutput: [
        '[OUI] MAC: 00:1a:2b:3c:4d:01 → Cisco Systems (expected)',
        '[OUI] MAC: 00:1a:2b:3c:4d:02 → Cisco Systems (expected)',
        '[OUI] MAC: aa:bb:cc:dd:ee:ff → UNKNOWN (locally administered)',
        '[OUI] ⚠️ Locally administered MAC detected on Gi0/15'
      ]
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Investigate the Unknown Device',
      instruction: 'Security reports an unknown device on the network. The MAC address table shows:\n\nVlan 10  aa:bb:cc:dd:ee:ff  DYNAMIC  Gi0/15\n\nOUI lookup returns "locally administered." The IP associated is 10.1.10.200. ARP table shows this IP appeared 15 minutes ago.\n\nWhat does "locally administered MAC" typically indicate?',
      validation: {
        type: 'select',
        options: [
          { id: 'vm_or_spoof', label: 'Virtual machine, container, or MAC spoofing — not a standard hardware device', isCorrect: true },
          { id: 'cisco', label: 'A Cisco device with custom configuration', isCorrect: false },
          { id: 'printer', label: 'A network printer', isCorrect: false },
          { id: 'normal', label: 'Normal employee workstation', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Locally administered MACs are set by software, not burned in by manufacturers. Common with VMs, but also used by attackers to avoid device fingerprinting.',
          incorrect: 'Standard network devices use manufacturer-assigned (globally unique) MACs. Locally administered MACs are software-defined.'
        }
      },
      learningOutcome: 'Interpret MAC address types for security investigation',
      terminalOutput: [
        '[INVESTIGATION] Device on Gi0/15:',
        '[INVESTIGATION] MAC: aa:bb:cc:dd:ee:ff (locally administered)',
        '[INVESTIGATION] IP: 10.1.10.200 (not in DHCP lease table)',
        '[INVESTIGATION] First seen: 15 minutes ago',
        '[INVESTIGATION] STATUS: SUSPICIOUS'
      ]
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Trace to Physical Location',
      instruction: 'The device is on switch port Gi0/15. You check the switch:\n\nSW-FLOOR2# show interfaces Gi0/15\n  Description: CONFERENCE-ROOM-B\n  Status: connected\n  Speed: 1000Mbps\n\nThe device is in Conference Room B. No meetings are scheduled. What action should you take?',
      validation: {
        type: 'select',
        options: [
          { id: 'disable_port', label: 'Administratively disable Gi0/15 and alert security', isCorrect: true },
          { id: 'wait', label: 'Wait and monitor for more activity', isCorrect: false },
          { id: 'ping', label: 'Ping the device to see if it responds', isCorrect: false },
          { id: 'ignore', label: 'Conference rooms often have temporary devices', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Unknown device with locally administered MAC in an empty conference room = potential rogue device. Disable the port, preserve evidence, notify security team.',
          incorrect: 'An unknown device with a spoofed MAC in an unoccupied room is a security incident. Act immediately.'
        }
      },
      learningOutcome: 'Take appropriate action on unauthorized network devices',
      consequence: {
        correct: { 
          message: 'Port disabled — rogue device contained',
          terminalOutput: ['[ACTION] interface Gi0/15', '[ACTION] shutdown', '[ACTION] Port disabled — device isolated', '[SECURITY] Incident ticket created: INC-NET-0042']
        },
        incorrect: { 
          message: 'Rogue device still active on network',
          riskScoreChange: 15
        }
      }
    },
    {
      id: 4,
      phase: 'interpret',
      title: 'Document the Findings',
      instruction: 'What information should be included in your incident report?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'mac', label: 'MAC address: aa:bb:cc:dd:ee:ff (locally administered)', isCorrect: true },
          { id: 'port', label: 'Switch port: SW-FLOOR2 Gi0/15 (Conference Room B)', isCorrect: true },
          { id: 'ip', label: 'IP address: 10.1.10.200 (not in DHCP)', isCorrect: true },
          { id: 'time', label: 'First seen timestamp and duration', isCorrect: true },
          { id: 'weather', label: 'Weather conditions at time of discovery', isCorrect: false }
        ],
        feedback: {
          correct: 'Perfect documentation! MAC, port, IP, and timing give security team everything needed for investigation.',
          partial: 'Include all network-relevant details for a complete report.',
          incorrect: 'Focus on network forensic details: MAC, port, IP, timestamps.'
        }
      },
      learningOutcome: 'Document network security findings professionally'
    },
    {
      id: 5,
      phase: 'takeaway',
      title: 'Lab Complete — MAC Table Investigation',
      instruction: 'You investigated and contained a rogue device:\n\n✓ Read MAC address table to find unknown devices\n✓ Used OUI lookup to identify locally administered MAC\n✓ Traced device to physical switch port and location\n✓ Disabled port and documented findings\n\nMAC address investigation is fundamental to network security operations.',
      learningOutcome: 'Complete a rogue device investigation using switch forensics',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: MAC Table Investigation',
        '[LAB] ==========================================',
        '[LAB] Rogue device: IDENTIFIED and CONTAINED',
        '[LAB] Method: MAC table + OUI + physical trace',
        '[LAB] Response time: Within SLA',
        '[LAB] ==========================================',
        '[LAB] Achievement: Network Investigator 🔎'
      ]
    }
  ]
};

// ================================================================
// MODULE 106: Inter-VLAN Routing
// ================================================================

export const ccnaLab_InterVLANRouting: LabDefinition = {
  id: 'lab-ccna-106-001',
  title: 'Inter-VLAN Routing Troubleshooting',
  description: 'Finance department can\'t reach the file server. Troubleshoot the inter-VLAN routing configuration on a Layer 3 switch to restore connectivity.',
  moduleId: 106,
  difficulty: 'intermediate',
  duration: 35,
  objectives: [
    'Diagnose inter-VLAN routing failures',
    'Verify SVI configuration on L3 switches',
    'Check routing table for proper entries',
    'Restore cross-VLAN communication'
  ],
  prerequisites: ['Module 105'],
  passingScore: 75,
  tags: ['ccna', 'routing', 'vlan', 'troubleshooting', 'l3-switch'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'Inter-VLAN Routing Methods',
      instruction: 'Traffic between VLANs needs routing — switches alone only forward within a VLAN. Three methods:\n\n1. Router-on-a-Stick: Router with subinterfaces on a trunk link\n2. Layer 3 Switch with SVIs: Switch Virtual Interfaces act as gateways\n3. Dedicated router interfaces: One physical port per VLAN\n\nModern enterprises primarily use L3 switches with SVIs.',
      learningOutcome: 'Understand inter-VLAN routing architectures',
      terminalOutput: [
        '[NETWORK] Enterprise topology:',
        '[NETWORK] VLAN 10 (Finance): 10.1.10.0/24 → SVI 10',
        '[NETWORK] VLAN 20 (Data):    10.1.20.0/24 → SVI 20',
        '[NETWORK] VLAN 30 (IT):      10.1.30.0/24 → SVI 30',
        '[NETWORK] L3 Switch: Core-SW1 (ip routing enabled)'
      ]
    },
    {
      id: 1,
      phase: 'tool_intro',
      title: 'Diagnostic Commands',
      instruction: 'Key commands for troubleshooting inter-VLAN routing:\n\n• show ip interface brief — Check SVI status (up/up?)\n• show ip route — Verify routing table entries\n• show vlan brief — Confirm VLAN exists and ports assigned\n• ping — Test connectivity between VLANs\n• show interfaces trunk — Verify trunk links',
      learningOutcome: 'Know the diagnostic commands for L3 switch troubleshooting',
      terminalOutput: [
        '[COMMANDS] show ip interface brief',
        '[COMMANDS] show ip route',
        '[COMMANDS] show vlan brief',
        '[COMMANDS] ping <destination>',
        '[COMMANDS] show interfaces trunk'
      ]
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Ticket: Finance Can\'t Reach File Server',
      instruction: 'Helpdesk ticket: "Finance team (VLAN 10) cannot access the file server (VLAN 20, IP 10.1.20.100). IT team (VLAN 30) can access it fine."\n\nYou check the L3 switch:\n\nCore-SW1# show ip interface brief\nInterface      IP-Address    Status    Protocol\nVlan10         10.1.10.1     up        up\nVlan20         10.1.20.1     up        down\nVlan30         10.1.30.1     up        up\n\nWhat is the problem?',
      validation: {
        type: 'select',
        options: [
          { id: 'svi_down', label: 'SVI for VLAN 20 shows "protocol down" — no active ports in VLAN 20', isCorrect: true },
          { id: 'ip_wrong', label: 'Wrong IP address on VLAN 20 SVI', isCorrect: false },
          { id: 'routing_off', label: 'IP routing is disabled', isCorrect: false },
          { id: 'acl', label: 'ACL blocking traffic', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! "up/down" means the SVI exists but has no active ports in that VLAN. Either no ports are assigned to VLAN 20, or all VLAN 20 ports are down.',
          incorrect: 'Look at the Status/Protocol columns. VLAN 20 shows "up/down" — the SVI is configured but has no active layer 2 ports.'
        }
      },
      learningOutcome: 'Interpret SVI status for troubleshooting',
      terminalOutput: [
        '[DIAG] VLAN 10 SVI: up/up ✓',
        '[DIAG] VLAN 20 SVI: up/down ✗ ← NO ACTIVE PORTS',
        '[DIAG] VLAN 30 SVI: up/up ✓'
      ]
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Check VLAN Port Assignment',
      instruction: 'You run:\n\nCore-SW1# show vlan brief\nVLAN  Name       Status   Ports\n10    Finance    active   Gi0/1-5\n20    Data       active   (none)\n30    IT         active   Gi0/11-15\n\nVLAN 20 exists but has NO ports assigned. The file server is physically connected to Gi0/8. What command fixes this?',
      validation: {
        type: 'select',
        options: [
          { id: 'assign_port', label: 'interface Gi0/8 → switchport access vlan 20', isCorrect: true },
          { id: 'create_vlan', label: 'vlan 20 → name Data', isCorrect: false },
          { id: 'trunk', label: 'interface Gi0/8 → switchport mode trunk', isCorrect: false },
          { id: 'svi', label: 'interface vlan 20 → no shutdown', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! The port Gi0/8 needs to be assigned to VLAN 20. Once assigned, the SVI will come "up/up" and routing to VLAN 20 will work.',
          incorrect: 'The VLAN exists and the SVI is configured. The missing piece is port assignment — Gi0/8 must be in VLAN 20.'
        }
      },
      learningOutcome: 'Fix VLAN port assignment issues',
      consequence: {
        correct: { 
          message: 'Port assigned — SVI comes up!',
          terminalOutput: [
            '[FIX] Core-SW1(config-if)# switchport access vlan 20',
            '[FIX] VLAN 20: Gi0/8 now active',
            '[FIX] SVI Vlan20: up/up ✓',
            '[FIX] Routing to 10.1.20.0/24 now operational'
          ]
        },
        incorrect: { 
          message: 'Finance still can\'t reach file server',
          riskScoreChange: 10
        }
      }
    },
    {
      id: 4,
      phase: 'hands_on',
      title: 'Verify Connectivity',
      instruction: 'After the fix, you verify:\n\nCore-SW1# ping 10.1.20.100\n!!!!!  ← Success\n\nFinance-PC# ping 10.1.20.100\n.....  ← Still failing!\n\nThe switch can reach the file server, but Finance PCs can\'t. What should you check on the Finance PCs?',
      validation: {
        type: 'select',
        options: [
          { id: 'gateway', label: 'Default gateway — Finance PCs may not have 10.1.10.1 as gateway', isCorrect: true },
          { id: 'dns', label: 'DNS settings', isCorrect: false },
          { id: 'cable', label: 'Physical cable connection', isCorrect: false },
          { id: 'firewall', label: 'Windows firewall on the PC', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! If the switch can reach the server but PCs can\'t, the PCs likely don\'t have the correct default gateway (10.1.10.1). Without a gateway, they can\'t route to other subnets.',
          incorrect: 'The switch reaches the server fine. PCs need a default gateway to send traffic to other VLANs.'
        }
      },
      learningOutcome: 'Identify client-side routing issues'
    },
    {
      id: 5,
      phase: 'interpret',
      title: 'Root Cause Summary',
      instruction: 'Document the complete root cause:\n\n1. File server port (Gi0/8) was not assigned to VLAN 20\n2. SVI for VLAN 20 was down (no active ports)\n3. L3 switch had no route to 10.1.20.0/24\n4. Finance PCs needed correct default gateway\n\nLesson: Inter-VLAN routing requires ALL components working — VLANs, ports, SVIs, and client gateways.',
      learningOutcome: 'Understand the full stack of inter-VLAN routing requirements',
      terminalOutput: [
        '[RESOLVED] Root cause: Missing VLAN port assignment',
        '[RESOLVED] Impact: Finance → Data VLAN communication restored',
        '[RESOLVED] Prevention: VLAN port audit checklist added',
        '[RESOLVED] Ticket: CLOSED'
      ]
    },
    {
      id: 6,
      phase: 'takeaway',
      title: 'Lab Complete — Inter-VLAN Routing',
      instruction: 'You restored cross-VLAN communication:\n\n✓ Identified SVI down condition from show commands\n✓ Found missing VLAN port assignment\n✓ Applied fix and verified at switch level\n✓ Identified client gateway requirement\n\nInter-VLAN routing troubleshooting follows: Check SVIs → Check VLANs → Check ports → Check clients.',
      learningOutcome: 'Systematically troubleshoot inter-VLAN routing',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: Inter-VLAN Routing Fix',
        '[LAB] ==========================================',
        '[LAB] Problem: Finance → Data VLAN unreachable',
        '[LAB] Root cause: Port not in VLAN 20',
        '[LAB] Resolution: Port assignment + gateway check',
        '[LAB] ==========================================',
        '[LAB] Achievement: VLAN Routing Expert 🔧'
      ]
    }
  ]
};

// ================================================================
// MODULE 107: Spanning Tree Protocol
// ================================================================

export const ccnaLab_BroadcastStorm: LabDefinition = {
  id: 'lab-ccna-107-001',
  title: 'Broadcast Storm Recovery',
  description: 'The entire floor loses connectivity. Switches show 100% CPU. Diagnose a broadcast storm caused by a new switch added without STP configuration.',
  moduleId: 107,
  difficulty: 'intermediate',
  duration: 35,
  objectives: [
    'Identify broadcast storm symptoms',
    'Understand STP root bridge election',
    'Recover from a loop condition',
    'Implement STP best practices'
  ],
  prerequisites: ['Module 104'],
  passingScore: 75,
  tags: ['ccna', 'stp', 'loop', 'troubleshooting', 'broadcast-storm'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'Why Loops Are Catastrophic',
      instruction: 'In switched networks, redundant links provide fault tolerance. But without STP, they create LOOPS. A single broadcast frame enters a loop and multiplies exponentially:\n\n• Frame enters Switch A, floods to Switch B\n• Switch B floods back to Switch A\n• Each switch floods to all ports\n• Within seconds: millions of copies consuming all bandwidth\n• Result: NETWORK MELTDOWN',
      learningOutcome: 'Understand the catastrophic impact of Layer 2 loops',
      terminalOutput: [
        '[ALERT] ============ NETWORK EMERGENCY ============',
        '[ALERT] Multiple switch CPU: 100%',
        '[ALERT] Broadcast traffic: 98% of bandwidth',
        '[ALERT] User reports: No connectivity on Floor 2',
        '[ALERT] Duration: Started 3 minutes ago',
        '[ALERT] ==========================================='
      ]
    },
    {
      id: 1,
      phase: 'hands_on',
      title: 'Identify the Symptoms',
      instruction: 'You check Switch SW-FLOOR2:\n\nSW-FLOOR2# show processes cpu\n  CPU utilization: 99% (5sec), 98% (1min)\n\nSW-FLOOR2# show interfaces counters\n  Gi0/24: Input broadcasts: 4,582,201 (last 60 sec)\n\nSW-FLOOR2# show spanning-tree\n  VLAN0010: Forwarding on ALL ports\n\nWhat do these outputs indicate?',
      validation: {
        type: 'select',
        options: [
          { id: 'loop', label: 'Broadcast storm — STP is not blocking redundant paths, creating a loop', isCorrect: true },
          { id: 'attack', label: 'DDoS attack flooding the network', isCorrect: false },
          { id: 'malware', label: 'Malware generating broadcast traffic', isCorrect: false },
          { id: 'normal', label: 'Normal high-traffic period', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! 4.5M broadcasts in 60 seconds with all ports forwarding = loop. STP should be blocking redundant paths to prevent this.',
          incorrect: '4.5 million broadcasts per minute with CPU at 99% and ALL STP ports forwarding = classic broadcast storm from a loop.'
        }
      },
      learningOutcome: 'Diagnose broadcast storms from switch outputs',
      consequence: {
        correct: { 
          message: 'Loop identified!',
          terminalOutput: ['[DIAG] Broadcast storm confirmed', '[DIAG] Cause: STP not blocking redundant links']
        },
        incorrect: { 
          message: 'Delayed diagnosis — network still down',
          riskScoreChange: 10
        }
      }
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Find the Rogue Switch',
      instruction: 'You discover a new switch (SW-NEW) was added by an intern and connected to two other switches without STP configuration.\n\nSW-NEW has bridge priority 4096 (very low).\nSW-CORE has bridge priority 32768 (default).\n\nWhat happened to the STP topology?',
      validation: {
        type: 'select',
        options: [
          { id: 'new_root', label: 'SW-NEW became root bridge due to lowest priority — broke the planned topology', isCorrect: true },
          { id: 'no_stp', label: 'SW-NEW has no STP — just forwards everything', isCorrect: false },
          { id: 'core_root', label: 'SW-CORE remains root — no impact', isCorrect: false },
          { id: 'both_root', label: 'Both claim to be root — conflict', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Lower bridge priority = becomes root bridge. SW-NEW (4096) beats SW-CORE (32768). The entire spanning tree recalculated around the wrong switch, likely creating forwarding loops.',
          incorrect: 'In STP, the switch with the LOWEST bridge priority becomes root bridge. 4096 < 32768.'
        }
      },
      learningOutcome: 'Understand root bridge election impact'
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Emergency Recovery',
      instruction: 'The network is melting. What is the fastest way to stop the broadcast storm RIGHT NOW?',
      validation: {
        type: 'select',
        options: [
          { id: 'disconnect', label: 'Physically disconnect one of SW-NEW\'s uplinks to break the loop', isCorrect: true },
          { id: 'reboot', label: 'Reboot all switches simultaneously', isCorrect: false },
          { id: 'priority', label: 'Change SW-CORE priority to 0', isCorrect: false },
          { id: 'wait', label: 'Wait for STP to reconverge', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! In an emergency, physical disconnection is fastest. Break the loop immediately, then fix the configuration properly. Speed matters — every second costs productivity.',
          incorrect: 'In a broadcast storm, you need immediate relief. Configuration changes take time to converge. Physical action is fastest.'
        }
      },
      learningOutcome: 'Execute emergency loop recovery',
      consequence: {
        correct: { 
          message: 'Loop broken — network recovering',
          terminalOutput: [
            '[RECOVERY] Uplink cable disconnected from SW-NEW',
            '[RECOVERY] Broadcast traffic dropping...',
            '[RECOVERY] CPU: 45%... 12%... 3%',
            '[RECOVERY] Network connectivity: RESTORED'
          ]
        },
        incorrect: { 
          message: 'Network still in storm — extending downtime',
          riskScoreChange: 15
        }
      }
    },
    {
      id: 4,
      phase: 'hands_on',
      title: 'Implement Prevention',
      instruction: 'After recovery, what STP features should be configured to prevent this from happening again?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'root_guard', label: 'Root Guard on all access/distribution ports (prevents unauthorized root bridges)', isCorrect: true },
          { id: 'bpdu_guard', label: 'BPDU Guard on access ports (shuts port if switch is connected)', isCorrect: true },
          { id: 'portfast', label: 'PortFast on end-user access ports (skip STP learning delay)', isCorrect: true },
          { id: 'disable_stp', label: 'Disable STP entirely for better performance', isCorrect: false }
        ],
        feedback: {
          correct: 'Perfect! Root Guard prevents rogue root bridges, BPDU Guard protects access ports, and PortFast ensures quick end-device connectivity. Never disable STP.',
          partial: 'Multiple protections create defense in depth against STP issues.',
          incorrect: 'Disabling STP would make the problem WORSE. You need STP protections.'
        }
      },
      learningOutcome: 'Implement STP security best practices'
    },
    {
      id: 5,
      phase: 'interpret',
      title: 'SOC Visibility',
      instruction: 'How would the SOC detect this type of network event?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'snmp', label: 'SNMP traps for high CPU and interface errors', isCorrect: true },
          { id: 'syslog', label: 'Syslog messages for STP topology changes', isCorrect: true },
          { id: 'netflow', label: 'NetFlow showing abnormal broadcast volumes', isCorrect: true },
          { id: 'invisible', label: 'SOC cannot see Layer 2 events', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Network monitoring through SNMP, syslog, and flow analysis all detect broadcast storms. SOC should correlate these for rapid identification.',
          partial: 'Multiple monitoring sources detect Layer 2 issues.',
          incorrect: 'Modern SOCs absolutely monitor Layer 2 through SNMP, syslog, and flow analysis.'
        }
      },
      learningOutcome: 'Connect STP events to security monitoring'
    },
    {
      id: 6,
      phase: 'takeaway',
      title: 'Lab Complete — Broadcast Storm Recovery',
      instruction: 'You recovered from a broadcast storm:\n\n✓ Identified loop symptoms from switch diagnostics\n✓ Found rogue switch with wrong bridge priority\n✓ Emergency recovery: physical disconnect\n✓ Prevention: Root Guard + BPDU Guard + PortFast\n\nSTP problems cause REAL outages. Prevention is critical.',
      learningOutcome: 'Handle STP emergencies and implement prevention',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: Broadcast Storm Recovery',
        '[LAB] ==========================================',
        '[LAB] Downtime: 8 minutes (before your intervention)',
        '[LAB] Root cause: Unauthorized switch, wrong priority',
        '[LAB] Prevention: STP guards implemented',
        '[LAB] ==========================================',
        '[LAB] Achievement: Storm Chaser ⚡'
      ]
    }
  ]
};

// ================================================================
// MODULE 108: Static & Dynamic Routing
// ================================================================

export const ccnaLab_OSPFNeighbor: LabDefinition = {
  id: 'lab-ccna-108-001',
  title: 'OSPF Neighbor Troubleshooting',
  description: 'Branch office lost connectivity after a router upgrade. OSPF neighbors won\'t form. Systematically identify and fix OSPF adjacency issues.',
  moduleId: 108,
  difficulty: 'intermediate',
  duration: 40,
  objectives: [
    'Verify OSPF neighbor relationships',
    'Identify common OSPF adjacency failures',
    'Fix OSPF configuration mismatches',
    'Verify routing table after OSPF convergence'
  ],
  prerequisites: ['Module 106'],
  passingScore: 75,
  tags: ['ccna', 'ospf', 'routing', 'troubleshooting'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'OSPF Neighbor Formation',
      instruction: 'OSPF routers must become neighbors before exchanging routes. For adjacency to form, these MUST match:\n\n• Area ID\n• Hello/Dead timers\n• Authentication (if configured)\n• Subnet mask (on shared network)\n• Stub area flags\n\nIf ANY of these mismatch, neighbors won\'t form and routes won\'t be learned.',
      learningOutcome: 'Understand OSPF adjacency requirements',
      terminalOutput: [
        '[OSPF] Adjacency requirements:',
        '[OSPF] ✓ Area ID must match',
        '[OSPF] ✓ Hello/Dead timers must match',
        '[OSPF] ✓ Authentication must match',
        '[OSPF] ✓ Subnet mask must match',
        '[OSPF] ✓ Stub flag must match'
      ]
    },
    {
      id: 1,
      phase: 'hands_on',
      title: 'Diagnose: No OSPF Neighbors',
      instruction: 'Branch router after upgrade:\n\nBR-RTR# show ip ospf neighbor\n(empty — no neighbors)\n\nBR-RTR# show ip ospf interface Gi0/0\n  Internet Address 10.0.0.2/30, Area 1\n  Timer intervals: Hello 10, Dead 40\n  Neighbor Count: 0\n\nHQ-RTR# show ip ospf interface Gi0/0\n  Internet Address 10.0.0.1/30, Area 0\n  Timer intervals: Hello 10, Dead 40\n  Neighbor Count: 0\n\nWhat is preventing OSPF adjacency?',
      validation: {
        type: 'select',
        options: [
          { id: 'area_mismatch', label: 'Area ID mismatch — Branch is Area 1, HQ is Area 0', isCorrect: true },
          { id: 'timer_issue', label: 'Hello/Dead timer mismatch', isCorrect: false },
          { id: 'subnet_issue', label: 'Subnet mask mismatch', isCorrect: false },
          { id: 'link_down', label: 'Physical link is down', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Branch is in Area 1, HQ is in Area 0. OSPF requires matching area IDs on the shared link. The branch was likely reconfigured during the upgrade.',
          incorrect: 'Compare the outputs carefully. Timers match (10/40), subnet matches (/30). What differs?'
        }
      },
      learningOutcome: 'Identify OSPF area mismatches',
      terminalOutput: [
        '[DIAG] HQ:     Area 0  Hello 10  Dead 40',
        '[DIAG] Branch:  Area 1  Hello 10  Dead 40',
        '[DIAG] MISMATCH: Area ID ← ROOT CAUSE'
      ]
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Apply the Fix',
      instruction: 'Change Branch router to Area 0:\n\nBR-RTR(config)# router ospf 1\nBR-RTR(config-router)# no network 10.0.0.0 0.0.0.3 area 1\nBR-RTR(config-router)# network 10.0.0.0 0.0.0.3 area 0\n\nAfter applying, what do you expect to see?',
      validation: {
        type: 'select',
        options: [
          { id: 'adjacency', label: 'OSPF adjacency forms → routes learned → connectivity restored', isCorrect: true },
          { id: 'partial', label: 'Partial routes only — area 0 is too large', isCorrect: false },
          { id: 'reboot', label: 'Router needs reboot for OSPF changes', isCorrect: false },
          { id: 'nothing', label: 'No change — need to clear OSPF process', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Once area IDs match, OSPF will form adjacency automatically. Hellos will be acknowledged, databases synchronized, and routes will appear in the routing table.',
          incorrect: 'OSPF is dynamic — once the config matches, adjacency forms automatically without reboot.'
        }
      },
      learningOutcome: 'Fix OSPF configuration and verify convergence',
      consequence: {
        correct: { 
          message: 'OSPF adjacency established!',
          terminalOutput: [
            '[OSPF] %OSPF-5-ADJCHG: Neighbor 10.0.0.1 FULL',
            '[OSPF] Routes learned: 5 new routes from HQ',
            '[OSPF] Branch connectivity: RESTORED'
          ]
        },
        incorrect: { 
          message: 'Branch still isolated — review OSPF operation',
          riskScoreChange: 10
        }
      }
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Verify Routing Table',
      instruction: 'After OSPF converges:\n\nBR-RTR# show ip route ospf\n  O  10.1.10.0/24 [110/2] via 10.0.0.1, Gi0/0\n  O  10.1.20.0/24 [110/2] via 10.0.0.1, Gi0/0\n  O  10.1.30.0/24 [110/3] via 10.0.0.1, Gi0/0\n\nWhat does [110/2] mean?',
      validation: {
        type: 'select',
        options: [
          { id: 'ad_metric', label: '110 = OSPF Administrative Distance, 2 = OSPF metric (cost)', isCorrect: true },
          { id: 'hop_count', label: '110 hops, 2 second delay', isCorrect: false },
          { id: 'priority', label: 'Route priority 110 out of 200', isCorrect: false },
          { id: 'version', label: 'OSPF version and area number', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Administrative Distance (110 for OSPF) determines route preference when multiple protocols know the same route. Metric (cost) determines best path within OSPF.',
          incorrect: '110 is OSPF\'s Administrative Distance — how trustworthy the route is. 2 is the OSPF cost metric.'
        }
      },
      learningOutcome: 'Interpret routing table entries correctly'
    },
    {
      id: 4,
      phase: 'interpret',
      title: 'Prevention Strategy',
      instruction: 'To prevent OSPF issues during future upgrades, what practices should be documented?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'backup', label: 'Backup running config before any upgrade', isCorrect: true },
          { id: 'verify', label: 'Verify OSPF neighbors after every change', isCorrect: true },
          { id: 'change_mgmt', label: 'Follow change management process', isCorrect: true },
          { id: 'disable', label: 'Disable OSPF during upgrades', isCorrect: false }
        ],
        feedback: {
          correct: 'Excellent! Config backup, post-change verification, and change management prevent these issues.',
          partial: 'Multiple safeguards protect against configuration loss during upgrades.',
          incorrect: 'Disabling OSPF during upgrades would cause unnecessary outages.'
        }
      },
      learningOutcome: 'Establish OSPF maintenance best practices'
    },
    {
      id: 5,
      phase: 'takeaway',
      title: 'Lab Complete — OSPF Troubleshooting',
      instruction: 'You restored branch connectivity:\n\n✓ Identified OSPF adjacency failure from neighbor table\n✓ Found area ID mismatch as root cause\n✓ Applied configuration fix\n✓ Verified routes learned after convergence\n\nOSPF troubleshooting checklist: Neighbors → Interfaces → Areas → Timers → Authentication.',
      learningOutcome: 'Systematically troubleshoot OSPF adjacency issues',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: OSPF Troubleshooting',
        '[LAB] ==========================================',
        '[LAB] Root cause: Area ID mismatch after upgrade',
        '[LAB] Resolution: Area corrected, adjacency formed',
        '[LAB] Routes learned: 5 from HQ',
        '[LAB] ==========================================',
        '[LAB] Achievement: Routing Wizard 🧙‍♂️'
      ]
    }
  ]
};

// ================================================================
// MODULE 109: Network Security Fundamentals
// ================================================================

export const ccnaLab_ACLDesign: LabDefinition = {
  id: 'lab-ccna-109-001',
  title: 'ACL Design and Implementation',
  description: 'Design and apply Access Control Lists to enforce security policies. Block unauthorized access while allowing legitimate business traffic.',
  moduleId: 109,
  difficulty: 'intermediate',
  duration: 40,
  objectives: [
    'Design ACLs based on security requirements',
    'Apply ACLs to correct interfaces and directions',
    'Test ACL behavior with traffic scenarios',
    'Troubleshoot ACL deny/permit issues'
  ],
  prerequisites: ['Module 108'],
  passingScore: 75,
  tags: ['ccna', 'acl', 'security', 'firewall', 'access-control'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'ACLs — The Network Gatekeeper',
      instruction: 'Access Control Lists (ACLs) are rules on routers/L3 switches that permit or deny traffic based on:\n\n• Source/destination IP address\n• Protocol (TCP, UDP, ICMP)\n• Port numbers\n• Direction (inbound/outbound)\n\nACLs are processed TOP-DOWN. First match wins. Implicit deny at bottom blocks anything not explicitly permitted.',
      learningOutcome: 'Understand ACL processing logic',
      terminalOutput: [
        '[ACL] Processing order: TOP → DOWN',
        '[ACL] First match wins — order matters!',
        '[ACL] Implicit "deny any any" at end',
        '[ACL] Applied per-interface, per-direction'
      ]
    },
    {
      id: 1,
      phase: 'hands_on',
      title: 'Security Requirement',
      instruction: 'Security policy:\n\n"Guest VLAN (10.1.50.0/24) should ONLY access the internet. Guests must NOT reach internal servers (10.1.10.0/24, 10.1.20.0/24, 10.1.30.0/24)."\n\nWhich ACL approach is correct?',
      validation: {
        type: 'select',
        options: [
          { id: 'deny_internal', label: 'Deny guest → internal networks, then permit guest → any (internet)', isCorrect: true },
          { id: 'permit_only', label: 'Only permit guest → internet IP ranges', isCorrect: false },
          { id: 'deny_all', label: 'Deny all traffic from guest VLAN', isCorrect: false },
          { id: 'permit_all', label: 'Permit all and rely on server firewalls', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Deny specific internal ranges first, then permit everything else (which will be internet-bound traffic). Order matters because first match wins.',
          incorrect: 'Think about the implicit deny. You need explicit permits for what\'s allowed, and denies must come before broader permits.'
        }
      },
      learningOutcome: 'Translate security policies into ACL logic'
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Write the ACL',
      instruction: 'Which extended ACL correctly implements the guest policy?\n\nOption A:\naccess-list 110 deny ip 10.1.50.0 0.0.0.255 10.1.10.0 0.0.0.255\naccess-list 110 deny ip 10.1.50.0 0.0.0.255 10.1.20.0 0.0.0.255\naccess-list 110 deny ip 10.1.50.0 0.0.0.255 10.1.30.0 0.0.0.255\naccess-list 110 permit ip 10.1.50.0 0.0.0.255 any\n\nOption B:\naccess-list 110 permit ip 10.1.50.0 0.0.0.255 any\naccess-list 110 deny ip 10.1.50.0 0.0.0.255 10.1.10.0 0.0.0.255',
      validation: {
        type: 'select',
        options: [
          { id: 'option_a', label: 'Option A — Denies internal first, then permits internet', isCorrect: true },
          { id: 'option_b', label: 'Option B — Permits everything first', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Option A denies internal destinations first, then permits everything else. Option B would match "permit any" first and never reach the deny rules.',
          incorrect: 'Remember: FIRST MATCH WINS. In Option B, "permit any" matches all traffic before the deny rules are checked.'
        }
      },
      learningOutcome: 'Write correctly ordered ACLs',
      consequence: {
        correct: { 
          message: 'ACL correctly structured',
          terminalOutput: ['[ACL] Rule 1: DENY Guest → Finance', '[ACL] Rule 2: DENY Guest → Data', '[ACL] Rule 3: DENY Guest → IT', '[ACL] Rule 4: PERMIT Guest → Any (internet)']
        },
        incorrect: { 
          message: 'ACL order error — guests can reach internal servers!',
          riskScoreChange: 20
        }
      }
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Apply ACL to Interface',
      instruction: 'Where should ACL 110 be applied?\n\nThe Guest VLAN traffic enters the L3 switch through SVI VLAN 50.\n\nShould it be applied INBOUND or OUTBOUND on the interface?',
      validation: {
        type: 'select',
        options: [
          { id: 'inbound', label: 'INBOUND on SVI VLAN 50 — filter traffic as it enters from guest VLAN', isCorrect: true },
          { id: 'outbound', label: 'OUTBOUND on SVI VLAN 50', isCorrect: false },
          { id: 'inbound_server', label: 'INBOUND on server VLAN SVIs', isCorrect: false },
          { id: 'both', label: 'Both inbound and outbound', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Apply closest to the SOURCE. Inbound on SVI 50 filters guest traffic before it\'s routed anywhere, saving processing on other interfaces.',
          incorrect: 'Best practice: Apply ACLs as close to the source as possible. Extended ACLs with source+destination should go inbound on the source interface.'
        }
      },
      learningOutcome: 'Apply ACLs to correct interface and direction'
    },
    {
      id: 4,
      phase: 'interpret',
      title: 'Verify ACL Operation',
      instruction: 'After applying the ACL, you test:\n\nGuest-PC# ping 10.1.10.100 (Finance server)\nReply: Destination unreachable ← BLOCKED ✓\n\nGuest-PC# ping 8.8.8.8 (Google DNS)\nReply from 8.8.8.8: time=12ms ← ALLOWED ✓\n\nThe ACL is working correctly. What log entry would the SOC see?',
      learningOutcome: 'Connect ACL enforcement to security monitoring',
      terminalOutput: [
        '[SOC] ACL 110 DENY: src=10.1.50.25 dst=10.1.10.100 proto=ICMP',
        '[SOC] ACL 110 DENY: src=10.1.50.25 dst=10.1.20.80 proto=TCP/445',
        '[SOC] ACL 110 PERMIT: src=10.1.50.25 dst=8.8.8.8 proto=ICMP',
        '[SOC] 3 ACL deny events from Guest VLAN in last hour'
      ]
    },
    {
      id: 5,
      phase: 'takeaway',
      title: 'Lab Complete — ACL Design',
      instruction: 'You designed and implemented network access control:\n\n✓ Translated security policy into ACL rules\n✓ Ordered rules correctly (deny specific, then permit general)\n✓ Applied ACL to correct interface and direction\n✓ Verified operation and SOC visibility\n\nACLs are your first layer of network-level access control.',
      learningOutcome: 'Design, implement, and verify network ACLs',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: ACL Design & Implementation',
        '[LAB] ==========================================',
        '[LAB] Policy: Guest isolation from internal networks',
        '[LAB] ACL: Correctly ordered deny/permit rules',
        '[LAB] Verification: Block and allow tested',
        '[LAB] ==========================================',
        '[LAB] Achievement: Access Controller 🔒'
      ]
    }
  ]
};

// ================================================================
// MODULE 110: WAN Technologies
// ================================================================

export const ccnaLab_VPNTunnel: LabDefinition = {
  id: 'lab-ccna-110-001',
  title: 'Site-to-Site VPN Verification',
  description: 'The branch office VPN tunnel went down after ISP maintenance. Verify and restore the site-to-site VPN connection.',
  moduleId: 110,
  difficulty: 'intermediate',
  duration: 30,
  objectives: [
    'Verify VPN tunnel status',
    'Identify common VPN failure causes',
    'Restore site-to-site connectivity',
    'Understand VPN security implications'
  ],
  prerequisites: ['Module 108'],
  passingScore: 70,
  tags: ['ccna', 'vpn', 'wan', 'ipsec', 'troubleshooting'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'Site-to-Site VPN Architecture',
      instruction: 'Site-to-site VPNs create encrypted tunnels between locations over the public internet:\n\n• Phase 1 (IKE): Authenticates peers and establishes secure management channel\n• Phase 2 (IPsec): Creates encrypted data tunnel using negotiated parameters\n\nBoth phases must succeed for traffic to flow. If either fails, no connectivity.',
      learningOutcome: 'Understand VPN tunnel establishment phases',
      terminalOutput: [
        '[VPN] Site-to-Site Architecture:',
        '[VPN] HQ (203.0.113.1) ←──encrypted──→ Branch (198.51.100.1)',
        '[VPN] Phase 1 (IKE): Authentication + key exchange',
        '[VPN] Phase 2 (IPsec): Data encryption tunnel',
        '[VPN] Status: Branch reports NO CONNECTIVITY'
      ]
    },
    {
      id: 1,
      phase: 'hands_on',
      title: 'Check VPN Tunnel Status',
      instruction: 'You check the HQ router:\n\nHQ-RTR# show crypto isakmp sa\n  dst           src           state\n  198.51.100.1  203.0.113.1   MM_NO_STATE\n\nHQ-RTR# show crypto ipsec sa\n  (no active tunnels)\n\n"MM_NO_STATE" means IKE Phase 1 never completed. What should you check first?',
      validation: {
        type: 'select',
        options: [
          { id: 'reachability', label: 'Can the HQ router reach the Branch public IP? (basic connectivity)', isCorrect: true },
          { id: 'phase2', label: 'Check Phase 2 parameters', isCorrect: false },
          { id: 'traffic', label: 'Generate interesting traffic', isCorrect: false },
          { id: 'rekey', label: 'Force rekey of the tunnel', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! MM_NO_STATE means Phase 1 can\'t even start. First verify basic IP reachability — can the routers reach each other\'s public IPs?',
          incorrect: 'Phase 1 hasn\'t started (MM_NO_STATE). Before checking crypto parameters, verify basic connectivity between the peers.'
        }
      },
      learningOutcome: 'Interpret VPN status outputs'
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Diagnose the Failure',
      instruction: 'HQ-RTR# ping 198.51.100.1\n!!!!!  ← Success\n\nBasic connectivity works. But IKE still fails. ISP mentioned they "upgraded the CPE" at the branch. The branch router now has a NEW public IP: 198.51.100.5.\n\nBut HQ\'s crypto map still points to 198.51.100.1. What needs to change?',
      validation: {
        type: 'select',
        options: [
          { id: 'peer_ip', label: 'Update the crypto peer address on HQ to 198.51.100.5', isCorrect: true },
          { id: 'psk', label: 'Change the pre-shared key', isCorrect: false },
          { id: 'acl', label: 'Update the crypto ACL', isCorrect: false },
          { id: 'isp', label: 'Call the ISP to revert', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! The peer IP changed during ISP maintenance. HQ is trying to connect to the old IP. Update the crypto map peer address to the new IP.',
          incorrect: 'The ISP changed the branch public IP. HQ\'s VPN configuration still references the old IP address.'
        }
      },
      learningOutcome: 'Identify VPN configuration mismatches after changes',
      consequence: {
        correct: { 
          message: 'Peer IP updated — tunnel establishing...',
          terminalOutput: [
            '[VPN] Peer updated: 198.51.100.1 → 198.51.100.5',
            '[VPN] IKE Phase 1: MM_KEY_EXCH... QM_IDLE ✓',
            '[VPN] IPsec SA: ACTIVE ✓',
            '[VPN] Branch connectivity: RESTORED'
          ]
        },
        incorrect: { 
          message: 'VPN still down — branch remains isolated',
          riskScoreChange: 10
        }
      }
    },
    {
      id: 3,
      phase: 'interpret',
      title: 'Security Implications',
      instruction: 'The VPN was down for 4 hours before being noticed. During that time, branch users:\n\n• Couldn\'t access HQ file servers\n• Email worked (cloud-based Microsoft 365)\n• Some users used personal hotspots for "urgent" file transfers\n\nWhat is the biggest security concern?',
      validation: {
        type: 'select',
        options: [
          { id: 'shadow_it', label: 'Users transferring corporate files over personal hotspots — unencrypted, unmonitored shadow IT', isCorrect: true },
          { id: 'email', label: 'Email continuing to work — data exposure', isCorrect: false },
          { id: 'downtime', label: 'The 4-hour productivity loss', isCorrect: false },
          { id: 'vpn_itself', label: 'The VPN being down itself', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Personal hotspots bypass all corporate security controls — no firewall, no DLP, no monitoring. Corporate data was potentially exposed on uncontrolled networks.',
          incorrect: 'The biggest risk is users circumventing security controls by using personal networks for corporate data.'
        }
      },
      learningOutcome: 'Assess security impact of VPN outages'
    },
    {
      id: 4,
      phase: 'takeaway',
      title: 'Lab Complete — VPN Troubleshooting',
      instruction: 'You restored a site-to-site VPN:\n\n✓ Interpreted IKE/IPsec status outputs\n✓ Verified basic connectivity between peers\n✓ Identified peer IP change as root cause\n✓ Assessed shadow IT security risk\n\nVPN outages have both connectivity AND security implications.',
      learningOutcome: 'Troubleshoot VPN failures and assess security impact',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: VPN Tunnel Recovery',
        '[LAB] ==========================================',
        '[LAB] Root cause: Peer IP changed during ISP work',
        '[LAB] Resolution: Updated crypto map peer address',
        '[LAB] Security finding: Shadow IT during outage',
        '[LAB] ==========================================',
        '[LAB] Achievement: Tunnel Engineer 🔐'
      ]
    }
  ]
};

// ================================================================
// MODULES 111-115: Remaining Labs
// ================================================================

export const ccnaLab_WirelessSecurity: LabDefinition = {
  id: 'lab-ccna-111-001',
  title: 'Wireless Network Security Assessment',
  description: 'Assess enterprise wireless security. Identify rogue APs, verify WPA3 deployment, and implement wireless segmentation.',
  moduleId: 111,
  difficulty: 'intermediate',
  duration: 30,
  objectives: ['Identify wireless security threats', 'Verify WPA3 deployment', 'Detect rogue access points', 'Implement wireless segmentation'],
  prerequisites: ['Module 109'],
  passingScore: 70,
  tags: ['ccna', 'wireless', 'security', 'wpa3'],
  steps: [
    { id: 0, phase: 'concept', title: 'Enterprise Wireless Threats', instruction: 'Enterprise wireless networks face unique threats:\n\n• Rogue APs: Unauthorized access points on corporate network\n• Evil Twins: Attacker APs mimicking legitimate SSIDs\n• WPA2 vulnerabilities: KRACK and dictionary attacks\n• Wireless eavesdropping: Packet capture in RF range\n\nWireless security is about controlling who connects and how traffic is encrypted.', learningOutcome: 'Understand wireless threat landscape', terminalOutput: ['[WIRELESS] Enterprise SSID scan results:', '[WIRELESS] Corp-WiFi (WPA3-Enterprise) — LEGITIMATE', '[WIRELESS] Corp-WiFi (WPA2-PSK) — ⚠️ SUSPICIOUS', '[WIRELESS] Guest-WiFi (Open) — LEGITIMATE (isolated)', '[WIRELESS] FreeWiFi (Open) — ⚠️ ROGUE DETECTED'] },
    { id: 1, phase: 'hands_on', title: 'Detect the Rogue AP', instruction: 'Your wireless IDS reports:\n\nSSID: "Corp-WiFi"\nBSSID: aa:bb:cc:11:22:33\nSecurity: WPA2-PSK\nChannel: 6\nSignal: -45 dBm (STRONG)\n\nYour legitimate Corp-WiFi uses WPA3-Enterprise with known BSSIDs starting with 00:1a:2b. Is this AP legitimate?', validation: { type: 'select', options: [{ id: 'rogue', label: 'ROGUE — Wrong BSSID prefix, wrong security type (WPA2-PSK vs WPA3-Enterprise)', isCorrect: true }, { id: 'legit', label: 'Legitimate — same SSID name', isCorrect: false }, { id: 'maybe', label: 'Could be a newly deployed AP', isCorrect: false }], feedback: { correct: 'Correct! Wrong BSSID vendor (aa:bb:cc vs 00:1a:2b) AND wrong security type (PSK vs Enterprise). This is a rogue or evil twin AP.', incorrect: 'SSID alone doesn\'t prove legitimacy. Check BSSID vendor and security type.' } }, learningOutcome: 'Identify rogue access points from WIDS data', consequence: { correct: { message: 'Rogue AP identified!', terminalOutput: ['[WIDS] Rogue AP alert: Corp-WiFi (aa:bb:cc:11:22:33)', '[WIDS] Action: Containment initiated'] }, incorrect: { message: 'Rogue AP continues operating', riskScoreChange: 15 } } },
    { id: 2, phase: 'hands_on', title: 'Locate the Rogue AP', instruction: 'Signal strength is -45 dBm (very strong), suggesting the rogue AP is physically close. It\'s on Channel 6. Your legitimate APs on Channel 6 are in Building A, Floor 2.\n\nUsing signal triangulation from 3 nearby legitimate APs, the rogue signal is strongest near Conference Room C.\n\nWhat action should you take?', validation: { type: 'select', options: [{ id: 'physical', label: 'Send security team to Conference Room C to physically locate and remove the device', isCorrect: true }, { id: 'wireless_contain', label: 'Use wireless containment only (deauth frames)', isCorrect: false }, { id: 'block_channel', label: 'Block Channel 6 entirely', isCorrect: false }], feedback: { correct: 'Correct! Physical removal is the definitive solution. Wireless containment is temporary. Document the device for forensic analysis.', incorrect: 'Wireless containment can be evaded. Physical removal is required.' } }, learningOutcome: 'Execute rogue AP containment procedures' },
    { id: 3, phase: 'interpret', title: 'Assess Risk', instruction: 'While the rogue AP was active, 3 employees connected to it (thinking it was Corp-WiFi). Their credentials may be compromised.\n\nWhat actions are needed?', validation: { type: 'multi_select', options: [{ id: 'reset', label: 'Force password reset for affected users', isCorrect: true }, { id: 'mfa', label: 'Verify MFA is enabled for their accounts', isCorrect: true }, { id: 'logs', label: 'Check sign-in logs for suspicious activity from those accounts', isCorrect: true }, { id: 'nothing', label: 'No action needed — WPA3 prevents credential theft', isCorrect: false }], feedback: { correct: 'Excellent! Password reset + MFA verification + log review covers the credential exposure risk.', partial: 'All three actions are needed for a complete response.', incorrect: 'Credentials entered into a rogue AP are captured by the attacker regardless of WPA version.' } }, learningOutcome: 'Assess and respond to wireless credential exposure' },
    { id: 4, phase: 'takeaway', title: 'Lab Complete — Wireless Security', instruction: 'You detected and removed a rogue AP:\n\n✓ Identified rogue AP using BSSID and security mismatch\n✓ Located device using signal triangulation\n✓ Contained threat through physical removal\n✓ Assessed credential exposure risk\n\nWireless security requires continuous monitoring — rogues appear regularly.', learningOutcome: 'Complete wireless security assessment workflow', terminalOutput: ['[LAB] ==========================================', '[LAB] Lab Complete: Wireless Security Assessment', '[LAB] ==========================================', '[LAB] Rogue AP: IDENTIFIED and REMOVED', '[LAB] Affected users: Password reset initiated', '[LAB] Prevention: WIDS alerting confirmed', '[LAB] ==========================================', '[LAB] Achievement: Wireless Guardian 📡'] }
  ]
};

export const ccnaLab_QoSPriority: LabDefinition = {
  id: 'lab-ccna-112-001',
  title: 'QoS Traffic Prioritization',
  description: 'Configure QoS to prioritize voice and video traffic during network congestion. Understand how QoS prevents call quality degradation.',
  moduleId: 112,
  difficulty: 'intermediate',
  duration: 30,
  objectives: ['Understand QoS marking and queuing', 'Classify traffic by business priority', 'Configure basic QoS policies', 'Verify QoS behavior under congestion'],
  prerequisites: ['Module 110'],
  passingScore: 70,
  tags: ['ccna', 'qos', 'traffic-management', 'voice'],
  steps: [
    { id: 0, phase: 'concept', title: 'Why QoS Matters', instruction: 'Without QoS, all traffic is treated equally. During congestion:\n\n• Voice calls get choppy (needs < 150ms delay)\n• Video freezes (needs consistent bandwidth)\n• File transfers slow down (tolerates delay)\n\nQoS ensures critical traffic gets priority during congestion. Three key mechanisms:\n1. Classification: Identify traffic types\n2. Marking: Tag packets with priority (DSCP)\n3. Queuing: Serve high-priority queues first', learningOutcome: 'Understand QoS necessity and mechanisms', terminalOutput: ['[QoS] Network utilization: 95% (congested)', '[QoS] Voice quality: DEGRADED (jitter: 85ms)', '[QoS] Video quality: BUFFERING', '[QoS] Email/Web: SLOW but functional', '[QoS] QoS not configured — all traffic equal'] },
    { id: 1, phase: 'hands_on', title: 'Classify Traffic', instruction: 'Match each traffic type to its correct QoS priority:\n\n• Voice (RTP): Real-time, delay-sensitive\n• Video conferencing: Near-real-time\n• Business applications (ERP): Important but tolerant\n• Web browsing: Best effort\n\nWhich DSCP marking should voice traffic receive?', validation: { type: 'select', options: [{ id: 'ef', label: 'DSCP EF (Expedited Forwarding, 46) — highest priority, minimal delay', isCorrect: true }, { id: 'af41', label: 'DSCP AF41 — assured forwarding', isCorrect: false }, { id: 'cs1', label: 'DSCP CS1 — scavenger class', isCorrect: false }, { id: 'default', label: 'DSCP 0 — default best effort', isCorrect: false }], feedback: { correct: 'Correct! DSCP EF (46) is reserved for voice — it gets absolute priority with minimal queuing delay.', incorrect: 'Voice requires the highest QoS treatment. DSCP EF (Expedited Forwarding) is the standard for voice.' } }, learningOutcome: 'Match traffic types to DSCP markings' },
    { id: 2, phase: 'hands_on', title: 'Verify QoS Impact', instruction: 'After applying QoS:\n\nBefore QoS (congested): Voice jitter = 85ms, MOS = 2.1\nAfter QoS (congested):  Voice jitter = 12ms, MOS = 4.3\n\nMOS (Mean Opinion Score): 1=bad, 5=excellent. 4.0+ is acceptable.\n\nWhat does this tell you about QoS effectiveness?', validation: { type: 'select', options: [{ id: 'effective', label: 'QoS is working — voice quality improved from unacceptable to excellent despite congestion', isCorrect: true }, { id: 'partial', label: 'QoS helped but needs more tuning', isCorrect: false }, { id: 'no_change', label: 'No meaningful improvement', isCorrect: false }], feedback: { correct: 'Correct! Jitter dropped from 85ms to 12ms and MOS jumped from 2.1 to 4.3. Voice calls are now clear even during congestion.', incorrect: 'MOS went from 2.1 (bad) to 4.3 (good). Jitter dropped 86%. QoS is working effectively.' } }, learningOutcome: 'Measure QoS effectiveness using metrics' },
    { id: 3, phase: 'interpret', title: 'Business Impact', instruction: 'The CEO no longer experiences dropped calls during monthly all-hands meetings. The IT team can quantify: "QoS reduced voice complaints by 94% while maintaining network utilization at 95%."\n\nThis is how network engineering creates measurable business value.', learningOutcome: 'Connect QoS to business outcomes', terminalOutput: ['[QoS] ==========================================', '[QoS] QoS Implementation Results:', '[QoS] Voice complaints: -94%', '[QoS] Video quality: Consistent 1080p', '[QoS] Business apps: No degradation', '[QoS] Network utilization: 95% (unchanged)', '[QoS] =========================================='] },
    { id: 4, phase: 'takeaway', title: 'Lab Complete — QoS Prioritization', instruction: 'You implemented traffic prioritization:\n\n✓ Classified traffic by business priority\n✓ Applied DSCP markings (EF for voice)\n✓ Verified quality improvement with metrics\n✓ Connected technical changes to business value\n\nQoS is critical in enterprise networks where voice/video coexist with data.', learningOutcome: 'Implement and verify QoS policies', terminalOutput: ['[LAB] ==========================================', '[LAB] Lab Complete: QoS Traffic Prioritization', '[LAB] ==========================================', '[LAB] Voice MOS: 2.1 → 4.3 (improved)', '[LAB] Jitter: 85ms → 12ms (reduced)', '[LAB] Business impact: 94% fewer complaints', '[LAB] ==========================================', '[LAB] Achievement: Traffic Commander 📊'] }
  ]
};

export const ccnaLab_NetworkAutomation: LabDefinition = {
  id: 'lab-ccna-113-001',
  title: 'Network Configuration Automation',
  description: 'Use API-driven automation to configure multiple switches simultaneously. Understand how network programmability replaces manual CLI work.',
  moduleId: 113,
  difficulty: 'advanced',
  duration: 35,
  objectives: ['Understand network automation concepts', 'Read REST API responses from network devices', 'Compare manual vs automated configuration', 'Identify automation use cases'],
  prerequisites: ['Module 109'],
  passingScore: 70,
  tags: ['ccna', 'automation', 'api', 'programmability'],
  steps: [
    { id: 0, phase: 'concept', title: 'Why Automate Networks?', instruction: 'Manual CLI configuration doesn\'t scale:\n\n• 50 switches need same VLAN change = 50 SSH sessions\n• Human error rate: ~3% per manual change\n• Audit trail: Who changed what? When?\n• Speed: Hours for manual, seconds for automated\n\nNetwork automation uses APIs to make consistent, auditable, rapid changes.', learningOutcome: 'Understand the business case for network automation', terminalOutput: ['[AUTOMATION] Manual approach: 50 switches × 5 min each = 4+ hours', '[AUTOMATION] Automated approach: 50 switches × 0.1 sec each = 5 seconds', '[AUTOMATION] Error rate: Manual 3% vs Automated 0%', '[AUTOMATION] Audit: Automated = full change log'] },
    { id: 1, phase: 'hands_on', title: 'Read API Response', instruction: 'A REST API call to a switch returns:\n\n{\n  "hostname": "SW-FLOOR3",\n  "interfaces": [\n    {"name": "Gi0/1", "status": "up", "vlan": 10},\n    {"name": "Gi0/2", "status": "down", "vlan": 20},\n    {"name": "Gi0/3", "status": "up", "vlan": 10}\n  ]\n}\n\nWhich interface needs attention?', validation: { type: 'select', options: [{ id: 'gi02', label: 'Gi0/2 — status "down" in VLAN 20, may need investigation', isCorrect: true }, { id: 'gi01', label: 'Gi0/1 — wrong VLAN', isCorrect: false }, { id: 'all_ok', label: 'All interfaces look normal', isCorrect: false }], feedback: { correct: 'Correct! Gi0/2 is down — could be a disconnected device, cable issue, or administratively shut down. Automated monitoring flags this instantly.', incorrect: 'Check the status field. One interface shows "down" which may indicate an issue.' } }, learningOutcome: 'Interpret structured API data from network devices' },
    { id: 2, phase: 'hands_on', title: 'Automation Use Case', instruction: 'Security requires that all access ports have:\n1. switchport mode access\n2. switchport nonegotiate\n3. spanning-tree portfast\n4. spanning-tree bpduguard enable\n\nYou have 200 access ports across 25 switches. What\'s the best approach?', validation: { type: 'select', options: [{ id: 'template', label: 'Create a configuration template and push via automation to all 25 switches simultaneously', isCorrect: true }, { id: 'manual', label: 'SSH into each switch and configure manually', isCorrect: false }, { id: 'partial', label: 'Automate half, manual for the rest', isCorrect: false }], feedback: { correct: 'Correct! A template ensures consistency across all 200 ports. Automation pushes it in seconds with zero typos and full audit logging.', incorrect: 'Manual configuration of 200 ports across 25 switches guarantees errors and inconsistency.' } }, learningOutcome: 'Identify when automation provides clear advantage' },
    { id: 3, phase: 'interpret', title: 'Automation in SOC Context', instruction: 'Network automation matters for SOC because:\n\n• Automated compliance checks verify every switch is hardened\n• API queries can inventory all VLANs, ACLs, and port states instantly\n• Incident response can isolate ports programmatically\n• Change detection alerts SOC when configs change unexpectedly\n\nAutomation makes networks both more manageable AND more secure.', learningOutcome: 'Connect network automation to security operations', terminalOutput: ['[SOC] Automated compliance scan: 25 switches', '[SOC] Results: 23 compliant, 2 non-compliant', '[SOC] Non-compliant: SW-FLOOR1 (missing BPDU guard)', '[SOC] Non-compliant: SW-FLOOR5 (DTP enabled on access ports)', '[SOC] Auto-remediation: Templates applied'] },
    { id: 4, phase: 'takeaway', title: 'Lab Complete — Network Automation', instruction: 'You explored network automation:\n\n✓ Understood manual vs automated trade-offs\n✓ Read structured API data from network devices\n✓ Identified automation use cases for security hardening\n✓ Connected automation to SOC visibility\n\nModern network engineers use automation daily — it\'s not optional.', learningOutcome: 'Apply automation thinking to network operations', terminalOutput: ['[LAB] ==========================================', '[LAB] Lab Complete: Network Automation', '[LAB] ==========================================', '[LAB] Automation ROI: 4 hours → 5 seconds', '[LAB] Error reduction: 3% → 0%', '[LAB] SOC benefit: Real-time compliance visibility', '[LAB] ==========================================', '[LAB] Achievement: Network Programmer 💻'] }
  ]
};

export const ccnaLab_NetworkMonitoring: LabDefinition = {
  id: 'lab-ccna-114-001',
  title: 'Network Monitoring & SNMP',
  description: 'Set up network monitoring using SNMP, syslog, and NetFlow. Create a real-time network health dashboard.',
  moduleId: 114,
  difficulty: 'intermediate',
  duration: 30,
  objectives: ['Understand SNMP architecture', 'Interpret syslog severity levels', 'Read NetFlow data for traffic analysis', 'Build network monitoring strategy'],
  prerequisites: ['Module 113'],
  passingScore: 70,
  tags: ['ccna', 'monitoring', 'snmp', 'syslog', 'netflow'],
  steps: [
    { id: 0, phase: 'concept', title: 'Three Pillars of Network Monitoring', instruction: 'Enterprise networks use three complementary monitoring methods:\n\n1. SNMP: Polls device health (CPU, memory, interface stats)\n2. Syslog: Receives event messages from devices\n3. NetFlow: Analyzes traffic patterns and volumes\n\nTogether, they provide complete network visibility — essential for both network ops and SOC.', learningOutcome: 'Understand the three monitoring pillars', terminalOutput: ['[MONITOR] SNMP: Device health and performance', '[MONITOR] Syslog: Events and state changes', '[MONITOR] NetFlow: Traffic analysis and anomaly detection', '[MONITOR] Combined: Complete network visibility'] },
    { id: 1, phase: 'hands_on', title: 'Interpret Syslog Messages', instruction: 'Review these syslog messages:\n\n%LINK-3-UPDOWN: Interface Gi0/1, changed state to down\n%SYS-5-CONFIG_I: Configured from console\n%OSPF-4-ADJCHG: Neighbor 10.0.0.1 DOWN\n\nSeverity levels: 0=Emergency, 3=Error, 4=Warning, 5=Notice, 7=Debug\n\nWhich message is most critical?', validation: { type: 'select', options: [{ id: 'link', label: 'LINK-3-UPDOWN (severity 3/Error) — interface down affects connectivity', isCorrect: true }, { id: 'config', label: 'SYS-5-CONFIG_I (severity 5/Notice) — config change', isCorrect: false }, { id: 'ospf', label: 'OSPF-4-ADJCHG (severity 4/Warning) — routing change', isCorrect: false }], feedback: { correct: 'Correct! Severity 3 (Error) is highest priority here. Interface going down directly impacts users and may cause the OSPF neighbor loss too.', incorrect: 'Check the severity numbers. Lower number = higher priority. 3 is more critical than 4 or 5.' } }, learningOutcome: 'Prioritize syslog messages by severity' },
    { id: 2, phase: 'hands_on', title: 'Analyze NetFlow Data', instruction: 'NetFlow shows top talkers for the last hour:\n\n1. 10.1.10.15 → 185.220.101.45 : 2.3 GB (HTTPS)\n2. 10.1.20.100 → 10.1.30.50 : 800 MB (SMB)\n3. 10.1.10.22 → 8.8.8.8 : 150 MB (DNS)\n\n10.1.10.15 normally generates < 100 MB/hour. 2.3 GB to an external IP is unusual.\n\nWhat should you investigate?', validation: { type: 'select', options: [{ id: 'exfil', label: '10.1.10.15 — 2300% increase in traffic to external IP suggests data exfiltration', isCorrect: true }, { id: 'smb', label: '10.1.20.100 — large SMB transfer', isCorrect: false }, { id: 'dns', label: '10.1.10.22 — excessive DNS queries', isCorrect: false }], feedback: { correct: 'Correct! A 2300% increase in outbound traffic to an external IP is a classic data exfiltration indicator. Escalate to SOC immediately.', incorrect: 'Compare baseline to current. 2.3 GB when the baseline is <100 MB is a massive anomaly pointing to data exfiltration.' } }, learningOutcome: 'Detect anomalies using NetFlow baseline comparison', consequence: { correct: { message: 'Potential data exfiltration detected!', terminalOutput: ['[ALERT] Data exfiltration indicator: 10.1.10.15', '[ALERT] Volume: 2.3 GB to external IP 185.220.101.45', '[ALERT] Baseline: < 100 MB/hour', '[ALERT] Escalated to SOC'] }, incorrect: { message: 'Exfiltration continues undetected', riskScoreChange: 20 } } },
    { id: 3, phase: 'interpret', title: 'Build Monitoring Strategy', instruction: 'A complete monitoring strategy combines all three:\n\n• SNMP: Alert when CPU > 80%, interface errors > threshold\n• Syslog: Forward severity 0-4 to SIEM, 5-7 to log archive\n• NetFlow: Baseline traffic patterns, alert on deviations\n\nAll three feed into the SIEM where SOC analysts correlate events.', learningOutcome: 'Design an integrated network monitoring strategy', terminalOutput: ['[STRATEGY] SNMP → SIEM: Device health alerts', '[STRATEGY] Syslog → SIEM: Event correlation', '[STRATEGY] NetFlow → SIEM: Traffic anomaly detection', '[STRATEGY] Result: Complete network visibility'] },
    { id: 4, phase: 'takeaway', title: 'Lab Complete — Network Monitoring', instruction: 'You built a monitoring strategy:\n\n✓ SNMP for device health\n✓ Syslog for events with severity prioritization\n✓ NetFlow for traffic analysis and anomaly detection\n✓ All feeding into SIEM for SOC correlation\n\nNetwork monitoring is the eyes and ears of both network ops and security.', learningOutcome: 'Implement comprehensive network monitoring', terminalOutput: ['[LAB] ==========================================', '[LAB] Lab Complete: Network Monitoring', '[LAB] ==========================================', '[LAB] SNMP: Device health visibility ✓', '[LAB] Syslog: Event prioritization ✓', '[LAB] NetFlow: Anomaly detected (exfiltration)', '[LAB] ==========================================', '[LAB] Achievement: Network Observer 👁️'] }
  ]
};

export const ccnaLab_NetworkTroubleshooting: LabDefinition = {
  id: 'lab-ccna-115-001',
  title: 'Full-Stack Network Troubleshooting',
  description: 'A critical application is down. Use everything you\'ve learned — OSI model, routing, switching, ACLs, and monitoring — to find and fix the problem.',
  moduleId: 115,
  difficulty: 'advanced',
  duration: 45,
  objectives: [
    'Apply systematic troubleshooting methodology',
    'Use multiple diagnostic tools simultaneously',
    'Identify root cause across network layers',
    'Restore service and document findings'
  ],
  prerequisites: ['All previous CCNA modules'],
  passingScore: 80,
  tags: ['ccna', 'troubleshooting', 'capstone', 'full-stack'],
  steps: [
    { id: 0, phase: 'concept', title: 'The Troubleshooting Methodology', instruction: 'Enterprise troubleshooting follows a structured approach:\n\n1. DEFINE the problem (what exactly is failing?)\n2. GATHER information (logs, outputs, user reports)\n3. ANALYZE (which layer/device is responsible?)\n4. IMPLEMENT solution (fix the root cause)\n5. VERIFY (confirm service restored)\n6. DOCUMENT (prevent recurrence)\n\nYou\'ll use this methodology on a multi-layer failure.', learningOutcome: 'Apply structured troubleshooting methodology', terminalOutput: ['[INCIDENT] Priority: P1 CRITICAL', '[INCIDENT] Report: "ERP application unreachable for all users"', '[INCIDENT] Impact: Finance, HR, Operations — ALL affected', '[INCIDENT] Duration: Started 12 minutes ago', '[INCIDENT] Your mission: Find and fix the root cause'] },
    { id: 1, phase: 'hands_on', title: 'Gather Information', instruction: 'You check multiple sources:\n\n• Users: "We get timeout errors accessing erp.corp.local"\n• DNS: erp.corp.local resolves to 10.1.20.50 ✓\n• Ping from your PC to 10.1.20.50: Request timed out ✗\n• Ping from your PC to 10.1.20.1 (VLAN 20 gateway): Reply ✓\n• Switch SW-DATA: Interface Gi0/5 (ERP server port): UP/UP\n\nWhere is the problem?', validation: { type: 'select', options: [{ id: 'server_or_acl', label: 'Problem is between VLAN 20 gateway and the ERP server — gateway reachable but server isn\'t', isCorrect: true }, { id: 'dns', label: 'DNS resolution issue', isCorrect: false }, { id: 'routing', label: 'Inter-VLAN routing broken', isCorrect: false }, { id: 'switch', label: 'Switch port down', isCorrect: false }], feedback: { correct: 'Correct! Gateway (10.1.20.1) responds but server (10.1.20.50) doesn\'t. Same VLAN. Switch port is up. Problem is between the switch port and the server — could be ACL, server firewall, or server issue.', incorrect: 'DNS works, routing works (gateway reachable), switch port is up. Narrow it down further.' } }, learningOutcome: 'Systematically narrow down the failure point' },
    { id: 2, phase: 'hands_on', title: 'Check for ACL Changes', instruction: 'You check the switch for recent changes:\n\nSW-DATA# show logging | include ACL\n  12:03:15: %SYS-5-CONFIG_I: ACL 120 modified by admin-intern\n\nSW-DATA# show access-lists 120\n  10 deny ip any host 10.1.20.50\n  20 permit ip any any\n\nRule 10 denies ALL traffic to the ERP server! An intern applied this ACL 12 minutes ago. What action do you take?', validation: { type: 'select', options: [{ id: 'remove_rule', label: 'Remove the deny rule: "no access-list 120 deny ip any host 10.1.20.50"', isCorrect: true }, { id: 'remove_acl', label: 'Remove entire ACL 120', isCorrect: false }, { id: 'contact_intern', label: 'Contact the intern first', isCorrect: false }, { id: 'reboot', label: 'Reboot the switch', isCorrect: false }], feedback: { correct: 'Correct! Remove the specific deny rule. Don\'t remove the entire ACL — rule 20 (permit any) may be needed. Fix the issue first, investigate the intern\'s actions after.', incorrect: 'A P1 outage requires immediate fix. Remove the specific deny rule that blocks ERP traffic. Investigation comes after service restoration.' } }, learningOutcome: 'Identify and fix ACL-caused outages', consequence: { correct: { message: 'ACL fixed — ERP accessible!', terminalOutput: ['[FIX] ACL rule removed: deny ip any host 10.1.20.50', '[VERIFY] Ping 10.1.20.50: SUCCESS', '[VERIFY] ERP application: ACCESSIBLE', '[INCIDENT] Service restored in 15 minutes'] }, incorrect: { message: 'ERP still down — outage extends', riskScoreChange: 15 } } },
    { id: 3, phase: 'hands_on', title: 'Verify and Escalate', instruction: 'Service restored. Now you need to:\n\n1. Verify all users can access ERP\n2. Determine why the intern had access to modify ACLs\n3. Recommend preventive controls\n\nWhat change management failure occurred?', validation: { type: 'select', options: [{ id: 'no_approval', label: 'ACL change was made without change management approval or CAB review', isCorrect: true }, { id: 'no_testing', label: 'No testing environment available', isCorrect: false }, { id: 'no_training', label: 'Intern wasn\'t trained on ACLs', isCorrect: false }], feedback: { correct: 'Correct! Production network changes must go through change management. An intern should not have unsupervised write access to production switch configurations.', incorrect: 'The core issue is governance — production changes without approval. Change management exists to prevent exactly this.' } }, learningOutcome: 'Connect technical failures to process failures' },
    { id: 4, phase: 'interpret', title: 'Post-Incident Actions', instruction: 'Document recommendations:\n\n1. Restrict production CLI access (RBAC)\n2. Require change tickets for ACL modifications\n3. Implement ACL change notifications to SOC\n4. Create ACL review process before applying\n\nThis incident was caused by process failure, not technology failure.', learningOutcome: 'Create actionable post-incident recommendations', terminalOutput: ['[POST-INCIDENT] Root cause: Unauthorized ACL change', '[POST-INCIDENT] Impact: 15 minutes P1 outage', '[POST-INCIDENT] Financial impact: ~₹1.2 Lakh (productivity)', '[POST-INCIDENT] Recommendations: 4 action items filed'] },
    { id: 5, phase: 'takeaway', title: 'Lab Complete — Full-Stack Troubleshooting', instruction: 'You resolved a P1 outage using the complete CCNA skillset:\n\n✓ Systematic OSI-based diagnosis\n✓ Identified ACL as root cause from logs\n✓ Fixed configuration and verified service\n✓ Connected technical fix to process improvement\n\nThis is what network engineering looks like in production.', learningOutcome: 'Apply full CCNA knowledge to production incidents', terminalOutput: ['[LAB] ==========================================', '[LAB] Lab Complete: Full-Stack Troubleshooting', '[LAB] ==========================================', '[LAB] Outage: P1 ERP down for 15 minutes', '[LAB] Root cause: Unauthorized ACL change', '[LAB] Resolution: Rule removed, process improved', '[LAB] ==========================================', '[LAB] Achievement: Network Engineer 🏆'] }
  ]
};

// ================================================================
// Export all extended CCNA labs
// ================================================================

export const allCCNAExtendedLabs: LabDefinition[] = [
  ccnaLab_TCPHandshake,
  ccnaLab_MACTableInvestigation,
  ccnaLab_InterVLANRouting,
  ccnaLab_BroadcastStorm,
  ccnaLab_OSPFNeighbor,
  ccnaLab_ACLDesign,
  ccnaLab_VPNTunnel,
  ccnaLab_WirelessSecurity,
  ccnaLab_QoSPriority,
  ccnaLab_NetworkAutomation,
  ccnaLab_NetworkMonitoring,
  ccnaLab_NetworkTroubleshooting
];
