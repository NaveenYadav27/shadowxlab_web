// ================================================================
// SHADOWXLAB - CCNA Foundation Labs (Modules 101-106)
// Additional hands-on labs for Network Fundamentals & Routing/Switching
// All labs follow 7-phase flow with validation & consequences
// ================================================================

import { LabDefinition } from './LabEngine';

// ================================================================
// MODULE 101: Network Architecture & OSI Model — Lab 2
// ================================================================

export const ccnaLab_PacketEncapsulation: LabDefinition = {
  id: 'lab-ccna-101-002',
  title: 'Packet Encapsulation & De-Encapsulation',
  description: 'Trace how data transforms as it passes through each OSI layer. Observe headers being added and stripped as a web request travels from workstation to server.',
  moduleId: 101,
  difficulty: 'beginner',
  duration: 25,
  objectives: [
    'Trace data encapsulation through all OSI layers',
    'Identify headers added at each layer',
    'Understand PDU naming at each layer',
    'Interpret captured frames showing encapsulation'
  ],
  prerequisites: [],
  passingScore: 70,
  tags: ['ccna', 'osi', 'encapsulation', 'fundamentals'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'Data Transformation Through Layers',
      instruction: 'When you click "Send" on an email, your data doesn\'t just fly across the wire. It gets wrapped in headers at each layer:\n\n• Application → Data\n• Transport → Segment (TCP header + data)\n• Network → Packet (IP header + segment)\n• Data Link → Frame (MAC header + packet + FCS)\n• Physical → Bits on the wire\n\nEach header contains information that layer needs to do its job.',
      learningOutcome: 'Understand why encapsulation exists',
      terminalOutput: [
        '[ENCAP] Layer 7: Application data created',
        '[ENCAP] Layer 4: TCP segment = TCP Header + Data',
        '[ENCAP] Layer 3: IP packet = IP Header + TCP Segment',
        '[ENCAP] Layer 2: Ethernet frame = MAC Header + IP Packet + FCS',
        '[ENCAP] Layer 1: Electrical/optical signals on medium'
      ]
    },
    {
      id: 1,
      phase: 'tool_intro',
      title: 'Reading Packet Captures',
      instruction: 'In a packet capture, you see encapsulation in reverse — the outermost header is shown first:\n\n• Ethernet II (Layer 2): Src MAC, Dst MAC, EtherType\n• IPv4 (Layer 3): Src IP, Dst IP, TTL, Protocol\n• TCP (Layer 4): Src Port, Dst Port, Flags, Seq/Ack\n• HTTP (Layer 7): GET /page HTTP/1.1\n\nThis is exactly what SOC analysts see in Wireshark daily.',
      learningOutcome: 'Read encapsulated packet structure',
      terminalOutput: [
        '[PCAP] Frame 1: 342 bytes captured',
        '[PCAP] └─ Ethernet II: 00:1a:2b:3c:4d:5e → ff:ee:dd:cc:bb:aa',
        '[PCAP]   └─ IPv4: 10.1.10.50 → 10.2.20.80',
        '[PCAP]     └─ TCP: 49521 → 80 [SYN]',
        '[PCAP]       └─ (No payload - handshake)'
      ]
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Identify the PDU',
      instruction: 'A device receives the following from the wire:\n\nDst MAC: ff:ee:dd:cc:bb:aa\nSrc MAC: 00:1a:2b:3c:4d:5e\nEtherType: 0x0800\nPayload: [IP header + TCP segment + HTTP data]\nFCS: Valid\n\nWhat is this unit of data called at this point?',
      validation: {
        type: 'select',
        options: [
          { id: 'frame', label: 'Frame — it includes MAC addresses and FCS (Layer 2 PDU)', isCorrect: true },
          { id: 'packet', label: 'Packet — it has an IP header', isCorrect: false },
          { id: 'segment', label: 'Segment — it contains TCP data', isCorrect: false },
          { id: 'data', label: 'Data — it\'s just application information', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! With MAC headers and FCS, this is a Layer 2 Frame. The switch processes it at this level before the router strips the frame to reveal the packet.',
          incorrect: 'The outermost headers determine the PDU name. MAC addresses + FCS = Frame (Layer 2).'
        }
      },
      learningOutcome: 'Name PDUs at each layer correctly',
      terminalOutput: [
        '[ANALYSIS] Headers present: Ethernet + IP + TCP + HTTP',
        '[ANALYSIS] Outermost: Ethernet (Layer 2)',
        '[ANALYSIS] PDU classification: FRAME'
      ]
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'De-Encapsulation at the Router',
      instruction: 'A router receives a frame on interface Gi0/0 (10.1.10.0/24 network). The frame\'s destination MAC matches the router\'s MAC. The IP destination is 10.2.20.80.\n\nWhat does the router do?',
      validation: {
        type: 'select',
        options: [
          { id: 'strip_reframe', label: 'Strip the frame header, check the IP destination, look up route, create NEW frame with new MACs, forward', isCorrect: true },
          { id: 'forward_frame', label: 'Forward the original frame unchanged to the next hop', isCorrect: false },
          { id: 'drop', label: 'Drop the frame — destination IP is on a different subnet', isCorrect: false },
          { id: 'broadcast', label: 'Broadcast the frame to all interfaces', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Routers de-encapsulate to Layer 3 (packet), make routing decisions based on IP, then re-encapsulate in a NEW frame with appropriate next-hop MAC addresses. The IP header stays the same.',
          incorrect: 'Routers operate at Layer 3. They strip the Layer 2 frame, examine the IP destination, and re-encapsulate with new Layer 2 headers for the next hop.'
        }
      },
      learningOutcome: 'Understand router de-encapsulation and re-encapsulation',
      terminalOutput: [
        '[ROUTER] Received frame on Gi0/0',
        '[ROUTER] De-encapsulate → Extract IP packet',
        '[ROUTER] Routing lookup: 10.2.20.80 → via Gi0/1',
        '[ROUTER] Re-encapsulate → New frame with next-hop MAC',
        '[ROUTER] Forward out Gi0/1'
      ]
    },
    {
      id: 4,
      phase: 'hands_on',
      title: 'What Changes, What Stays?',
      instruction: 'As a packet travels from Workstation-A through Router-1, Router-2, to Server-B, which fields change at each hop?',
      validation: {
        type: 'select',
        options: [
          { id: 'mac_ttl', label: 'Source/Destination MAC change at each hop; Source/Destination IP stay the same; TTL decrements', isCorrect: true },
          { id: 'all_change', label: 'Everything changes at each hop', isCorrect: false },
          { id: 'nothing_changes', label: 'Nothing changes — the frame is forwarded intact', isCorrect: false },
          { id: 'ip_changes', label: 'Source/Destination IP change at each hop', isCorrect: false }
        ],
        feedback: {
          correct: 'Excellent! MAC addresses are hop-by-hop (Layer 2), IP addresses are end-to-end (Layer 3), and TTL decrements at each router. This is fundamental to understanding routing.',
          incorrect: 'Remember: Layer 2 (MAC) = local delivery. Layer 3 (IP) = end-to-end delivery. MACs change at each hop, IPs remain constant.'
        }
      },
      learningOutcome: 'Distinguish hop-by-hop vs end-to-end addressing',
      consequence: {
        correct: {
          message: 'Encapsulation mastered — you understand the router forwarding model',
          terminalOutput: ['[SUCCESS] MAC = hop-by-hop, IP = end-to-end, TTL decrements']
        },
        incorrect: {
          message: 'Review the difference between Layer 2 and Layer 3 addressing',
          riskScoreChange: 5
        }
      }
    },
    {
      id: 5,
      phase: 'interpret',
      title: 'SOC Relevance: Why Encapsulation Matters',
      instruction: 'You\'re analyzing a security incident. The SIEM shows an alert: "Suspicious HTTP POST to external IP." You pull the packet capture. Which layer tells you WHAT was sent, and which layer tells you WHERE it went?',
      validation: {
        type: 'select',
        options: [
          { id: 'correct', label: 'Layer 7 (HTTP) shows WHAT was sent; Layer 3 (IP) shows WHERE it went', isCorrect: true },
          { id: 'reversed', label: 'Layer 3 shows WHAT; Layer 7 shows WHERE', isCorrect: false },
          { id: 'layer2', label: 'Layer 2 (MAC) shows both', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! As a SOC analyst, you correlate Layer 3 (source/destination IP) with Layer 7 (payload content) to understand both the target and the intent of suspicious traffic.',
          incorrect: 'IP addresses (Layer 3) identify source and destination. Application data (Layer 7) reveals intent and content.'
        }
      },
      learningOutcome: 'Apply encapsulation knowledge to security analysis'
    },
    {
      id: 6,
      phase: 'takeaway',
      title: 'Lab Complete - Encapsulation Mastery',
      instruction: 'You now understand how data transforms as it crosses the network:\n\n✓ Data gets wrapped in headers at each layer (encapsulation)\n✓ Each device processes only the layers it needs\n✓ MACs change hop-by-hop, IPs stay end-to-end\n✓ Routers de-encapsulate to L3, make decisions, re-encapsulate\n✓ SOC analysts use all layers to investigate incidents',
      learningOutcome: 'Internalize encapsulation as a network fundamental',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: Packet Encapsulation',
        '[LAB] ==========================================',
        '[LAB] PDU hierarchy: Data → Segment → Packet → Frame → Bits',
        '[LAB] Key insight: MAC = local, IP = end-to-end',
        '[LAB] ==========================================',
        '[LAB] Achievement: Protocol Analyst 📦'
      ]
    }
  ]
};

// ================================================================
// MODULE 101: Network Architecture & OSI Model — Lab 3
// ================================================================

export const ccnaLab_DeviceRoles: LabDefinition = {
  id: 'lab-ccna-101-003',
  title: 'Enterprise Network Device Identification',
  description: 'Identify and differentiate routers, switches, firewalls, load balancers, and wireless controllers in a real enterprise topology. Understand why each device exists and what happens when it fails.',
  moduleId: 101,
  difficulty: 'beginner',
  duration: 20,
  objectives: [
    'Identify network device types by function',
    'Understand failure impact of each device type',
    'Map device roles to OSI layers',
    'Read a network topology diagram'
  ],
  prerequisites: [],
  passingScore: 70,
  tags: ['ccna', 'devices', 'topology', 'fundamentals'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'The Enterprise Network Stack',
      instruction: 'Every enterprise network has these critical device types:\n\n• Switch: Connects devices on the same network (Layer 2)\n• Router: Connects different networks (Layer 3)\n• Firewall: Controls traffic between zones (Layer 3-7)\n• Load Balancer: Distributes traffic across servers (Layer 4-7)\n• Wireless Controller: Manages access points centrally\n• Core/Distribution/Access: Three-tier architecture layers',
      learningOutcome: 'Know the purpose of each network device type',
      terminalOutput: [
        '[TOPOLOGY] Enterprise Network: TechCorp Industries',
        '[TOPOLOGY] Internet ─── Firewall ─── Core Router',
        '[TOPOLOGY] Core Router ─── Distribution Switches',
        '[TOPOLOGY] Distribution ─── Access Switches ─── Endpoints',
        '[TOPOLOGY] Load Balancer ─── Server Farm',
        '[TOPOLOGY] WLC ─── Access Points ─── Wireless Clients'
      ]
    },
    {
      id: 1,
      phase: 'hands_on',
      title: 'Device Failure Impact Analysis',
      instruction: 'The access layer switch in Building A fails completely. 120 employees lose connectivity. Which statement is correct about the impact?',
      validation: {
        type: 'select',
        options: [
          { id: 'local', label: 'Only Building A users are affected — other buildings continue normally because access switches serve local segments', isCorrect: true },
          { id: 'all', label: 'Entire company goes down — all traffic flows through every switch', isCorrect: false },
          { id: 'none', label: 'No impact — traffic automatically reroutes through wireless', isCorrect: false },
          { id: 'internet', label: 'Internet access fails for everyone', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Access layer switches serve local user groups. The hierarchical design (Core → Distribution → Access) means a single access switch failure is isolated to its connected users.',
          incorrect: 'In three-tier architecture, access switches serve specific user groups. Their failure is localized, not network-wide.'
        }
      },
      learningOutcome: 'Assess blast radius of device failures',
      terminalOutput: [
        '[FAILURE] Access Switch Bldg-A: DOWN',
        '[IMPACT] Affected: 120 endpoints in Building A',
        '[IMPACT] Unaffected: Buildings B, C, D, Server Farm',
        '[IMPACT] Blast radius: LOCAL (access layer)'
      ]
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Core Router Failure',
      instruction: 'Now the core router fails. Unlike the access switch scenario, what is the impact?',
      validation: {
        type: 'select',
        options: [
          { id: 'widespread', label: 'All inter-VLAN traffic and WAN connectivity stops — the core router connects all network segments', isCorrect: true },
          { id: 'local', label: 'Only directly connected devices are affected', isCorrect: false },
          { id: 'redundant', label: 'No impact — enterprise networks always have redundant cores', isCorrect: false },
          { id: 'internet_only', label: 'Only internet access is lost', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! The core router is the central routing point. Without it, VLANs can\'t communicate, branch offices disconnect, and most services fail. This is why enterprises use redundant core pairs.',
          incorrect: 'The core router is the backbone — it connects all segments. Its failure has the widest blast radius.'
        }
      },
      learningOutcome: 'Understand critical single points of failure',
      terminalOutput: [
        '[FAILURE] Core Router: DOWN',
        '[IMPACT] Inter-VLAN routing: FAILED',
        '[IMPACT] WAN connectivity: FAILED',
        '[IMPACT] Server access from user VLANs: FAILED',
        '[IMPACT] Blast radius: NETWORK-WIDE'
      ]
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Map Device to OSI Layer',
      instruction: 'Match these devices to their primary operating layer:\n\nA switch floods frames based on MAC addresses. A router forwards packets based on IP addresses. A firewall inspects traffic from Layer 3 through Layer 7.\n\nAt which layer does a Layer 2 switch make forwarding decisions?',
      validation: {
        type: 'select',
        options: [
          { id: 'l2', label: 'Layer 2 (Data Link) — uses MAC address table for forwarding', isCorrect: true },
          { id: 'l3', label: 'Layer 3 (Network) — uses IP addresses', isCorrect: false },
          { id: 'l1', label: 'Layer 1 (Physical) — just repeats signals', isCorrect: false },
          { id: 'l7', label: 'Layer 7 (Application) — inspects content', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Layer 2 switches learn MAC addresses and forward frames based on their MAC address table. They don\'t look at IP addresses unless they\'re Layer 3 switches.',
          incorrect: 'Basic switches operate at Layer 2 — they use MAC addresses for forwarding decisions.'
        }
      },
      learningOutcome: 'Map network devices to their OSI layer'
    },
    {
      id: 4,
      phase: 'takeaway',
      title: 'Lab Complete - Device Roles Mastery',
      instruction: 'You can now identify every device in an enterprise network:\n\n✓ Switches (L2) connect local devices using MAC addresses\n✓ Routers (L3) connect networks using IP addresses\n✓ Firewalls (L3-7) enforce security policies\n✓ Load Balancers distribute server traffic\n✓ Three-tier architecture isolates failure blast radius',
      learningOutcome: 'Confidently identify enterprise network components',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: Device Identification',
        '[LAB] ==========================================',
        '[LAB] Devices mapped: Switch, Router, Firewall, LB, WLC',
        '[LAB] Key insight: Failure blast radius depends on hierarchy',
        '[LAB] ==========================================',
        '[LAB] Achievement: Infrastructure Analyst 🖧'
      ]
    }
  ]
};

// ================================================================
// MODULE 102: IP Addressing & Subnetting — Lab 2
// ================================================================

export const ccnaLab_SubnetTroubleshooting: LabDefinition = {
  id: 'lab-ccna-102-002',
  title: 'Subnet Troubleshooting & Misconfiguration Detection',
  description: 'A new employee can\'t access anything. Diagnose subnet misconfiguration issues that cause connectivity failures. Learn to spot wrong masks, wrong gateways, and overlapping subnets.',
  moduleId: 102,
  difficulty: 'intermediate',
  duration: 30,
  objectives: [
    'Identify subnet misconfiguration errors',
    'Diagnose wrong subnet mask symptoms',
    'Detect overlapping subnet conflicts',
    'Fix addressing issues methodically'
  ],
  prerequisites: ['Module 101'],
  passingScore: 75,
  tags: ['ccna', 'subnetting', 'troubleshooting', 'addressing'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'When Subnets Go Wrong',
      instruction: 'IP addressing errors are among the most common network issues. Common mistakes:\n\n• Wrong subnet mask — device thinks it\'s on a different network\n• Wrong default gateway — traffic can\'t leave the subnet\n• IP conflict — two devices with the same address\n• Overlapping subnets — two networks claim the same addresses\n\nEach creates different symptoms.',
      learningOutcome: 'Recognize categories of addressing errors',
      terminalOutput: [
        '[TICKET] Priority: HIGH',
        '[TICKET] User: Sarah (Finance, Desk F-12)',
        '[TICKET] Report: "Can\'t access anything on the network"',
        '[TICKET] New hire — laptop configured today by IT contractor'
      ]
    },
    {
      id: 1,
      phase: 'hands_on',
      title: 'Examine the Configuration',
      instruction: 'You check Sarah\'s laptop:\n\nIP Address: 10.50.2.45\nSubnet Mask: 255.255.255.0 (/24)\nDefault Gateway: 10.50.2.1\nDNS: 10.50.0.10\n\nThe Finance VLAN uses 10.50.2.0/25 (mask 255.255.255.128). What\'s wrong?',
      validation: {
        type: 'select',
        options: [
          { id: 'mask', label: 'Wrong subnet mask — laptop has /24 but network is /25. Gateway 10.50.2.1 is in range, but the device will try to reach .128-.255 addresses locally instead of routing them', isCorrect: true },
          { id: 'ip', label: 'Wrong IP address — 10.50.2.45 is not in the Finance subnet', isCorrect: false },
          { id: 'gw', label: 'Wrong gateway — should be on a different subnet', isCorrect: false },
          { id: 'fine', label: 'Configuration looks correct', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! With /24, the laptop thinks addresses 10.50.2.1-254 are ALL local. But the real subnet is /25 (10.50.2.0-127). Devices in 10.50.2.128-254 (like servers on a different subnet) will fail because the laptop tries to ARP for them directly instead of sending to the gateway.',
          incorrect: '10.50.2.45 IS in the /25 range (0-127), and the gateway IS correct. The mask is the issue — /24 vs /25 changes what the device considers "local."'
        }
      },
      learningOutcome: 'Detect subnet mask mismatches',
      terminalOutput: [
        '[DIAG] Configured: 10.50.2.45/24 (range .0-.255)',
        '[DIAG] Expected:   10.50.2.45/25 (range .0-.127)',
        '[DIAG] Mismatch: Device thinks .128-.255 is local',
        '[DIAG] Impact: Cannot route to hosts outside /25'
      ]
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Predict the Symptom',
      instruction: 'With the wrong mask (/24 instead of /25), Sarah tries to ping 10.50.2.200 (a server on VLAN 30, subnet 10.50.2.128/25). What happens?',
      validation: {
        type: 'select',
        options: [
          { id: 'arp_fail', label: 'Laptop sends ARP for 10.50.2.200 instead of sending to gateway — ARP times out, ping fails', isCorrect: true },
          { id: 'normal', label: 'Ping works normally — the IPs are close enough', isCorrect: false },
          { id: 'gateway_drops', label: 'Gateway receives and drops the traffic', isCorrect: false },
          { id: 'icmp_unreachable', label: 'Laptop gets ICMP Destination Unreachable', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! The /24 mask makes the laptop think 10.50.2.200 is on the same subnet. It ARPs directly instead of sending to the gateway. Since the server is on a different VLAN, the ARP never reaches it.',
          incorrect: 'When a device thinks the destination is local (same subnet), it ARPs directly. With the wrong mask, the ARP goes to the wrong network.'
        }
      },
      learningOutcome: 'Predict behavior from subnet misconfiguration',
      terminalOutput: [
        '[LAPTOP] Destination: 10.50.2.200',
        '[LAPTOP] Mask /24: 10.50.2.200 is LOCAL — sending ARP',
        '[LAPTOP] ARP: Who has 10.50.2.200? Tell 10.50.2.45',
        '[LAPTOP] ... (no response — server is on different VLAN)',
        '[LAPTOP] Ping: Request timed out'
      ]
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Apply the Fix',
      instruction: 'What is the correct fix for Sarah\'s laptop?',
      validation: {
        type: 'select',
        options: [
          { id: 'fix_mask', label: 'Change subnet mask to 255.255.255.128 (/25) — matches the actual network configuration', isCorrect: true },
          { id: 'fix_ip', label: 'Change IP to 10.50.2.200 to match the server\'s subnet', isCorrect: false },
          { id: 'fix_gw', label: 'Change gateway to 10.50.2.128', isCorrect: false },
          { id: 'fix_vlan', label: 'Move Sarah to the server\'s VLAN', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Changing to /25 (255.255.255.128) makes the laptop correctly identify which addresses are local (.0-.127) and which need routing via the gateway (.128+).',
          incorrect: 'The IP and gateway are correct for the Finance VLAN. Only the subnet mask needs to match the actual network — /25.'
        }
      },
      learningOutcome: 'Fix subnet misconfiguration methodically',
      consequence: {
        correct: {
          message: 'Fix applied — Sarah\'s connectivity restored in 3 minutes',
          terminalOutput: ['[RESOLVED] Subnet mask corrected: /24 → /25', '[RESOLVED] All pings successful']
        },
        incorrect: {
          message: 'Wrong fix applied — connectivity still broken',
          riskScoreChange: 10
        }
      }
    },
    {
      id: 4,
      phase: 'interpret',
      title: 'Root Cause Analysis',
      instruction: 'You fixed the immediate issue. What should you do to prevent this from happening to other new hires?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'dhcp', label: 'Enable DHCP for the Finance VLAN — eliminates manual configuration errors', isCorrect: true },
          { id: 'document', label: 'Update the IT contractor\'s onboarding checklist with correct subnet details', isCorrect: true },
          { id: 'template', label: 'Create a verified network config template for each VLAN', isCorrect: true },
          { id: 'nothing', label: 'No preventive action needed — it was a one-time mistake', isCorrect: false }
        ],
        feedback: {
          correct: 'Excellent! DHCP eliminates human error, documentation prevents knowledge gaps, and templates standardize configuration. Prevention beats repeated troubleshooting.',
          partial: 'Consider all prevention strategies — DHCP, documentation, and templates work together.',
          incorrect: 'A systemic fix prevents recurrence. One-time mistakes become patterns without prevention.'
        }
      },
      learningOutcome: 'Think beyond fix to prevention'
    },
    {
      id: 5,
      phase: 'takeaway',
      title: 'Lab Complete - Subnet Troubleshooting',
      instruction: 'You diagnosed and fixed a subnet misconfiguration:\n\n✓ Identified wrong subnet mask (/24 vs /25)\n✓ Predicted the symptom (ARP for unreachable host)\n✓ Applied the correct fix (matching mask to network)\n✓ Proposed systemic prevention (DHCP, documentation)\n\nSubnet misconfigs are a top-5 helpdesk issue. You can now diagnose them in minutes.',
      learningOutcome: 'Diagnose addressing issues confidently',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: Subnet Troubleshooting',
        '[LAB] ==========================================',
        '[LAB] Issue: Mask mismatch (/24 vs /25)',
        '[LAB] Fix time: 3 minutes',
        '[LAB] Prevention: DHCP + Documentation',
        '[LAB] ==========================================',
        '[LAB] Achievement: Subnet Doctor 🔧'
      ]
    }
  ]
};

// ================================================================
// MODULE 102: IP Addressing & Subnetting — Lab 3
// ================================================================

export const ccnaLab_IPv6Basics: LabDefinition = {
  id: 'lab-ccna-102-003',
  title: 'IPv6 Address Interpretation & Dual-Stack Basics',
  description: 'Read, shorten, and expand IPv6 addresses. Understand link-local vs global unicast and how dual-stack environments work in enterprise networks.',
  moduleId: 102,
  difficulty: 'beginner',
  duration: 25,
  objectives: [
    'Read and simplify IPv6 addresses',
    'Distinguish link-local from global unicast',
    'Understand dual-stack operation',
    'Identify IPv6 prefix and interface ID'
  ],
  prerequisites: ['Module 101'],
  passingScore: 70,
  tags: ['ccna', 'ipv6', 'addressing', 'dual-stack'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'Why IPv6 Exists',
      instruction: 'IPv4 addresses are 32 bits — roughly 4.3 billion addresses. We ran out. IPv6 uses 128 bits — 340 undecillion addresses.\n\nIPv6 format: 2001:0db8:0000:0001:0000:0000:0000:0a0b\n\nRules to simplify:\n1. Remove leading zeros: 0db8 → db8\n2. Replace consecutive zero groups with :: (once only)\n\nResult: 2001:db8:0:1::a0b',
      learningOutcome: 'Understand IPv6 necessity and notation',
      terminalOutput: [
        '[IPv6] Full:       2001:0db8:0000:0001:0000:0000:0000:0a0b',
        '[IPv6] Shortened:  2001:db8:0:1::a0b',
        '[IPv6] 128-bit addresses = virtually unlimited',
        '[IPv6] Enterprise adoption: Growing — dual-stack is standard'
      ]
    },
    {
      id: 1,
      phase: 'hands_on',
      title: 'Simplify an IPv6 Address',
      instruction: 'Simplify this IPv6 address:\n\n2001:0db8:0000:0000:0000:ff00:0042:8329\n\nApply both rules: remove leading zeros AND compress consecutive zero groups.',
      validation: {
        type: 'select',
        options: [
          { id: 'correct', label: '2001:db8::ff00:42:8329', isCorrect: true },
          { id: 'partial', label: '2001:db8:0:0:0:ff00:42:8329', isCorrect: false },
          { id: 'wrong_double', label: '2001:db8::ff00::8329', isCorrect: false },
          { id: 'no_change', label: '2001:0db8:0000:0000:0000:ff00:0042:8329', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Remove leading zeros (0db8→db8, 0042→42), then compress the longest run of zero groups with :: — only once per address.',
          incorrect: 'Remember: (1) Remove leading zeros, (2) Replace longest run of all-zero groups with :: — you can only use :: once.'
        }
      },
      learningOutcome: 'Apply IPv6 simplification rules'
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Link-Local vs Global Unicast',
      instruction: 'You run "ipconfig" and see two IPv6 addresses:\n\nAddress 1: fe80::1a2b:3c4d:5e6f:7890\nAddress 2: 2001:db8:acad:1::50\n\nWhich is the link-local address and what is it used for?',
      validation: {
        type: 'select',
        options: [
          { id: 'fe80', label: 'fe80:: is link-local — auto-configured, only valid on the local segment, used for neighbor discovery and routing protocol communication', isCorrect: true },
          { id: '2001', label: '2001:: is link-local — it starts with a lower number', isCorrect: false },
          { id: 'both', label: 'Both are link-local — all IPv6 addresses work locally', isCorrect: false },
          { id: 'neither', label: 'Neither is link-local — these are global addresses', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! fe80::/10 addresses are always link-local: auto-assigned, not routable, and essential for IPv6 neighbor discovery. 2001:db8:: is a global unicast address that can be routed across the internet.',
          incorrect: 'Link-local addresses always start with fe80::. They\'re automatically assigned and never leave the local network segment.'
        }
      },
      learningOutcome: 'Distinguish IPv6 address scopes'
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Dual-Stack in Enterprise',
      instruction: 'An enterprise server runs dual-stack (both IPv4 and IPv6). A client connects using IPv4 (10.1.10.50) while another uses IPv6 (2001:db8:acad:1::100). Both reach the same web application. What does dual-stack mean operationally?',
      validation: {
        type: 'select',
        options: [
          { id: 'both', label: 'The server runs both protocol stacks simultaneously — IPv4 and IPv6 clients connect independently without translation', isCorrect: true },
          { id: 'translate', label: 'The server translates IPv6 to IPv4 internally', isCorrect: false },
          { id: 'prefer', label: 'Only IPv6 works — IPv4 is deprecated', isCorrect: false },
          { id: 'separate', label: 'Two separate servers handle each protocol', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Dual-stack means both IPv4 and IPv6 run in parallel. This is the most common migration strategy — no translation needed, both protocols work natively.',
          incorrect: 'Dual-stack = both protocols active simultaneously. No translation or separate infrastructure required.'
        }
      },
      learningOutcome: 'Understand dual-stack deployment model'
    },
    {
      id: 4,
      phase: 'takeaway',
      title: 'Lab Complete - IPv6 Fundamentals',
      instruction: 'You now understand IPv6 addressing:\n\n✓ Simplify addresses using leading-zero and :: compression rules\n✓ fe80:: = link-local (local segment only)\n✓ 2001: = global unicast (routable)\n✓ Dual-stack runs IPv4 and IPv6 simultaneously\n✓ Enterprise migration is gradual, not instant',
      learningOutcome: 'Work with IPv6 addresses confidently',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: IPv6 Basics',
        '[LAB] ==========================================',
        '[LAB] Simplification: Mastered',
        '[LAB] Address scopes: Link-local vs Global',
        '[LAB] Deployment: Dual-stack understood',
        '[LAB] ==========================================',
        '[LAB] Achievement: IPv6 Ready 🌐'
      ]
    }
  ]
};

// ================================================================
// MODULE 103: Network Protocols — Lab 2
// ================================================================

export const ccnaLab_DNSResolution: LabDefinition = {
  id: 'lab-ccna-103-002',
  title: 'DNS Resolution Troubleshooting',
  description: 'Users report "website not loading." Investigate DNS resolution failures, distinguish them from network issues, and trace the full DNS lookup chain from cache to recursive resolver.',
  moduleId: 103,
  difficulty: 'beginner',
  duration: 30,
  objectives: [
    'Trace DNS resolution process step by step',
    'Distinguish DNS failures from network failures',
    'Use nslookup and dig for DNS troubleshooting',
    'Identify DNS cache poisoning indicators'
  ],
  prerequisites: ['Module 101'],
  passingScore: 70,
  tags: ['ccna', 'dns', 'protocols', 'troubleshooting'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'How DNS Actually Works',
      instruction: 'DNS translates names to IP addresses. The resolution chain:\n\n1. Local DNS cache (fastest — already known)\n2. OS hosts file (manual overrides)\n3. Configured DNS server (recursive resolver)\n4. Root servers → TLD servers → Authoritative servers\n\nIf any step fails, "the website is down" — even though the server is perfectly fine.',
      learningOutcome: 'Understand the DNS resolution chain',
      terminalOutput: [
        '[DNS] Query: mail.techcorp.com',
        '[DNS] Step 1: Check local cache... MISS',
        '[DNS] Step 2: Check hosts file... MISS',
        '[DNS] Step 3: Query DNS server 10.50.0.10...',
        '[DNS] Step 4: Recursive lookup → root → .com → techcorp.com',
        '[DNS] Answer: 10.2.20.100 (TTL: 3600s)'
      ]
    },
    {
      id: 1,
      phase: 'tool_intro',
      title: 'DNS Diagnostic Tools',
      instruction: 'Key tools for DNS troubleshooting:\n\n• nslookup <domain> — Quick lookup against default DNS\n• nslookup <domain> <server> — Query specific DNS server\n• dig <domain> — Detailed lookup with TTL and authority info\n• ipconfig /displaydns — Show local DNS cache (Windows)\n• ipconfig /flushdns — Clear local DNS cache',
      learningOutcome: 'Know which DNS tools to use when',
      terminalOutput: [
        '[TOOLS] nslookup: Quick DNS query',
        '[TOOLS] dig: Detailed DNS analysis',
        '[TOOLS] ipconfig /displaydns: Cache inspection',
        '[TOOLS] ipconfig /flushdns: Cache clear'
      ]
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Diagnose: Website Not Loading',
      instruction: 'User reports: "Can\'t access portal.techcorp.com"\n\nYou run these tests:\n\n> ping portal.techcorp.com\n"Ping request could not find host portal.techcorp.com"\n\n> ping 10.2.20.50\n"Reply from 10.2.20.50: time=2ms"\n\nWhat does this tell you?',
      validation: {
        type: 'select',
        options: [
          { id: 'dns', label: 'DNS resolution is failing — the server is reachable by IP but the name can\'t resolve', isCorrect: true },
          { id: 'server_down', label: 'The web server is down', isCorrect: false },
          { id: 'network', label: 'Network connectivity is broken', isCorrect: false },
          { id: 'firewall', label: 'Firewall is blocking HTTP traffic', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Ping by IP works but ping by name fails — classic DNS issue. The network is fine, the server is up, but name resolution is broken.',
          incorrect: 'If ping by IP succeeds, the network and server are fine. The failure is only when using the hostname — that\'s DNS.'
        }
      },
      learningOutcome: 'Differentiate DNS issues from network issues',
      terminalOutput: [
        '[DIAG] ping portal.techcorp.com: NAME RESOLUTION FAILED',
        '[DIAG] ping 10.2.20.50: SUCCESS (2ms)',
        '[DIAG] Conclusion: DNS failure, not network failure'
      ]
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Investigate DNS Server',
      instruction: 'You query the DNS server directly:\n\n> nslookup portal.techcorp.com 10.50.0.10\nServer: 10.50.0.10\n*** 10.50.0.10 can\'t find portal.techcorp.com: Server failed\n\n> nslookup google.com 10.50.0.10\nServer: 10.50.0.10\nAddress: 142.250.80.46\n\nWhat\'s the most likely cause?',
      validation: {
        type: 'select',
        options: [
          { id: 'zone', label: 'Internal DNS zone for techcorp.com is broken or missing — external lookups work fine', isCorrect: true },
          { id: 'dns_down', label: 'DNS server is completely down', isCorrect: false },
          { id: 'network', label: 'DNS server can\'t reach the internet', isCorrect: false },
          { id: 'cached', label: 'Stale cache entry on the client', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! The DNS server resolves external names (google.com) but fails on internal names (techcorp.com). The internal zone file or forwarding configuration is the issue.',
          incorrect: 'The DNS server responds to queries (not down) and resolves external names (has internet). Only internal names fail — zone issue.'
        }
      },
      learningOutcome: 'Isolate DNS zone vs server issues',
      consequence: {
        correct: {
          message: 'Root cause identified — escalate to DNS admin for zone repair',
          terminalOutput: ['[RESOLVED] Internal DNS zone for techcorp.com needs attention']
        },
        incorrect: {
          message: 'Investigation delayed — wrong path taken',
          riskScoreChange: 5
        }
      }
    },
    {
      id: 4,
      phase: 'interpret',
      title: 'SOC Perspective: DNS as Threat Vector',
      instruction: 'DNS is also a major attack vector. Which of these are real DNS-based threats?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'poisoning', label: 'DNS cache poisoning — redirect users to malicious servers', isCorrect: true },
          { id: 'tunneling', label: 'DNS tunneling — exfiltrate data encoded in DNS queries', isCorrect: true },
          { id: 'typosquat', label: 'Typosquatting — register similar domain names for phishing', isCorrect: true },
          { id: 'speed', label: 'DNS speed attacks — overwhelm users with fast responses', isCorrect: false }
        ],
        feedback: {
          correct: 'All correct! DNS poisoning, tunneling, and typosquatting are active threats SOC analysts monitor. DNS logs are critical security telemetry.',
          partial: 'DNS attacks include poisoning, tunneling, and typosquatting. All are real threats.',
          incorrect: 'DNS poisoning redirects traffic, tunneling exfiltrates data, typosquatting enables phishing — all real SOC concerns.'
        }
      },
      learningOutcome: 'Connect DNS knowledge to security monitoring'
    },
    {
      id: 5,
      phase: 'takeaway',
      title: 'Lab Complete - DNS Troubleshooting',
      instruction: 'You can now diagnose DNS issues like a network engineer:\n\n✓ Differentiate DNS failures from network failures\n✓ Use nslookup to query specific DNS servers\n✓ Isolate internal zone issues from server failures\n✓ Understand DNS as a security attack surface',
      learningOutcome: 'Troubleshoot DNS issues systematically',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: DNS Troubleshooting',
        '[LAB] ==========================================',
        '[LAB] Skill: Name resolution diagnosis',
        '[LAB] Tools: nslookup, dig, ipconfig',
        '[LAB] Security: DNS as threat vector',
        '[LAB] ==========================================',
        '[LAB] Achievement: DNS Detective 🔍'
      ]
    }
  ]
};

// ================================================================
// MODULE 104: Switching Fundamentals — Lab 2
// ================================================================

export const ccnaLab_PortSecurity: LabDefinition = {
  id: 'lab-ccna-104-002',
  title: 'Switch Port Security Configuration',
  description: 'An unauthorized device is detected on the network. Configure port security to restrict which MAC addresses can access each switch port and respond to violations.',
  moduleId: 104,
  difficulty: 'intermediate',
  duration: 30,
  objectives: [
    'Configure port security on access ports',
    'Set maximum MAC addresses per port',
    'Choose appropriate violation modes',
    'Respond to port security alerts'
  ],
  prerequisites: ['Module 103'],
  passingScore: 75,
  tags: ['ccna', 'switching', 'port-security', 'access-control'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'Why Port Security Matters',
      instruction: 'Without port security, anyone can plug a device into any switch port and access the network. Port security limits which MAC addresses can use a port:\n\n• Static: Manually specify allowed MACs\n• Sticky: Dynamically learn and save MACs\n• Maximum: Limit number of MACs per port\n\nViolation modes determine what happens when an unauthorized MAC is detected:\n• Protect: Drop unauthorized frames silently\n• Restrict: Drop + send SNMP alert\n• Shutdown: Disable the port entirely (most secure)',
      learningOutcome: 'Understand port security fundamentals',
      terminalOutput: [
        '[ALERT] NOC detected rogue device on port Gi0/15',
        '[ALERT] Unknown MAC: aa:bb:cc:dd:ee:ff',
        '[ALERT] Port Gi0/15 assigned to: Finance VLAN',
        '[ALERT] Risk: Unauthorized network access'
      ]
    },
    {
      id: 1,
      phase: 'hands_on',
      title: 'Analyze the Rogue Device',
      instruction: 'You check the MAC address table for port Gi0/15:\n\nshow mac address-table interface Gi0/15\nVLAN  MAC Address       Type     Port\n20    00:11:22:33:44:55 DYNAMIC  Gi0/15  (Sarah\'s laptop)\n20    aa:bb:cc:dd:ee:ff DYNAMIC  Gi0/15  (UNKNOWN)\n\nTwo MACs on one access port. What does this indicate?',
      validation: {
        type: 'select',
        options: [
          { id: 'hub_rogue', label: 'Someone connected an unauthorized device — possibly a personal hub/switch or rogue laptop — to the same port', isCorrect: true },
          { id: 'normal', label: 'Normal behavior — access ports can have multiple devices', isCorrect: false },
          { id: 'spoof', label: 'MAC spoofing attack in progress', isCorrect: false },
          { id: 'trunk', label: 'Port became a trunk automatically', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Two MACs on an access port typically means a small hub/switch was added (against policy) or someone plugged in an unauthorized device alongside the legitimate one.',
          incorrect: 'Access ports should have ONE device. Two MACs means an unauthorized device was connected — possibly via a small hub.'
        }
      },
      learningOutcome: 'Detect unauthorized devices via MAC table'
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Choose Violation Mode',
      instruction: 'You need to configure port security on Gi0/15. The security policy requires:\n\n1. Only Sarah\'s laptop (1 MAC) should be allowed\n2. Unauthorized devices must be blocked immediately\n3. Security team must be alerted\n\nWhich violation mode meets all three requirements?',
      validation: {
        type: 'select',
        options: [
          { id: 'restrict', label: 'Restrict — drops unauthorized frames AND sends SNMP/syslog alerts without disabling the port', isCorrect: true },
          { id: 'shutdown', label: 'Shutdown — disables the port completely, requiring manual recovery', isCorrect: false },
          { id: 'protect', label: 'Protect — drops frames but sends NO alert', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Restrict mode blocks unauthorized traffic AND generates alerts. Shutdown is too aggressive (locks out Sarah too). Protect doesn\'t alert the security team.',
          incorrect: 'Restrict = block + alert. Shutdown = block + disable port (too aggressive for this case). Protect = block silently (no visibility).'
        }
      },
      learningOutcome: 'Select appropriate port security violation mode'
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Apply the Configuration',
      instruction: 'Which configuration correctly secures port Gi0/15 for one device with restrict mode?\n\nOption A:\ninterface Gi0/15\n switchport port-security\n switchport port-security maximum 1\n switchport port-security violation restrict\n switchport port-security mac-address sticky\n\nOption B:\ninterface Gi0/15\n switchport port-security\n switchport port-security maximum 5\n switchport port-security violation protect',
      validation: {
        type: 'select',
        options: [
          { id: 'a', label: 'Option A — maximum 1 MAC, restrict mode with alert, sticky learning for the authorized device', isCorrect: true },
          { id: 'b', label: 'Option B — maximum 5 gives room for growth', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Option A: max 1 enforces single device, restrict generates alerts, and sticky automatically learns Sarah\'s MAC. Option B allows too many devices and uses protect (no alerts).',
          incorrect: 'Option A matches the security requirement: 1 device only, alerts on violations, automatic MAC learning.'
        }
      },
      learningOutcome: 'Configure port security correctly',
      consequence: {
        correct: {
          message: 'Port security configured — rogue device blocked, Sarah unaffected',
          terminalOutput: [
            '[CONFIG] Port security enabled on Gi0/15',
            '[CONFIG] Max MACs: 1, Violation: Restrict',
            '[CONFIG] Sticky MAC learned: 00:11:22:33:44:55 (Sarah)'
          ]
        },
        incorrect: {
          message: 'Misconfiguration — port too permissive or no alerting',
          riskScoreChange: 10
        }
      }
    },
    {
      id: 4,
      phase: 'interpret',
      title: 'Verify and Monitor',
      instruction: 'After applying port security, you run:\n\nshow port-security interface Gi0/15\nPort Security: Enabled\nViolation Mode: Restrict\nMax MAC Addresses: 1\nTotal MAC Addresses: 1\nSticky MAC Addresses: 1\nSecurity Violation Count: 3\n\nThe violation count is 3. What does this mean?',
      validation: {
        type: 'select',
        options: [
          { id: 'attempts', label: 'The rogue device attempted to send 3 frames after security was enabled — all were dropped and logged', isCorrect: true },
          { id: 'devices', label: '3 different unauthorized devices tried to connect', isCorrect: false },
          { id: 'errors', label: 'Port security has 3 configuration errors', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Each violation count increment represents an unauthorized frame that was dropped. The rogue device tried 3 times — all blocked. This data goes to SIEM for correlation.',
          incorrect: 'Violation count tracks dropped frames from unauthorized MACs, not unique devices or errors.'
        }
      },
      learningOutcome: 'Monitor port security effectiveness'
    },
    {
      id: 5,
      phase: 'takeaway',
      title: 'Lab Complete - Port Security',
      instruction: 'You secured a network against unauthorized access:\n\n✓ Detected rogue device via MAC address table\n✓ Chose appropriate violation mode (Restrict)\n✓ Configured maximum MACs and sticky learning\n✓ Verified security and monitored violations\n\nPort security is your first line of defense at the access layer.',
      learningOutcome: 'Implement port security in enterprise environments',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: Port Security',
        '[LAB] ==========================================',
        '[LAB] Threat: Rogue device blocked',
        '[LAB] Mode: Restrict (block + alert)',
        '[LAB] Violations caught: 3',
        '[LAB] ==========================================',
        '[LAB] Achievement: Access Guardian 🛡️'
      ]
    }
  ]
};

// ================================================================
// MODULE 105: VLANs & Network Segmentation — Lab 2
// ================================================================

export const ccnaLab_VLANDesign: LabDefinition = {
  id: 'lab-ccna-105-002',
  title: 'Enterprise VLAN Design & Implementation',
  description: 'Design a VLAN scheme for a multi-department enterprise. Assign VLANs, configure access ports, set up trunk links, and verify isolation between departments.',
  moduleId: 105,
  difficulty: 'intermediate',
  duration: 35,
  objectives: [
    'Design VLANs for department segmentation',
    'Configure access ports with correct VLAN assignments',
    'Set up trunk ports between switches',
    'Verify VLAN isolation and trunk operation'
  ],
  prerequisites: ['Module 104'],
  passingScore: 75,
  tags: ['ccna', 'vlan', 'design', 'segmentation', 'trunking'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'VLAN Segmentation Strategy',
      instruction: 'VLANs divide a physical switch into multiple logical networks. Enterprise VLAN design follows these principles:\n\n• Separate departments for security (Finance can\'t see Engineering traffic)\n• Separate functions (data, voice, management, guest)\n• Use numbered VLANs with a naming standard\n• VLAN 1 is the default — NEVER use it for production traffic\n• Management VLAN: Separate from user traffic for security',
      learningOutcome: 'Understand VLAN design principles',
      terminalOutput: [
        '[DESIGN] Enterprise VLAN Plan for TechCorp:',
        '[DESIGN] VLAN 10: Finance       (10.50.10.0/24)',
        '[DESIGN] VLAN 20: Engineering   (10.50.20.0/24)',
        '[DESIGN] VLAN 30: HR            (10.50.30.0/24)',
        '[DESIGN] VLAN 40: Management    (10.50.40.0/24)',
        '[DESIGN] VLAN 50: Voice         (10.50.50.0/24)',
        '[DESIGN] VLAN 99: Native trunk  (unused/empty)',
        '[DESIGN] VLAN 1: DEFAULT — disabled for security'
      ]
    },
    {
      id: 1,
      phase: 'hands_on',
      title: 'Assign Access Port to VLAN',
      instruction: 'A Finance user on port Gi0/5 needs to be on VLAN 10. Which configuration is correct AND secure?',
      validation: {
        type: 'select',
        options: [
          { id: 'correct', label: 'switchport mode access + switchport access vlan 10 + switchport nonegotiate', isCorrect: true },
          { id: 'no_mode', label: 'switchport access vlan 10 (without setting mode access)', isCorrect: false },
          { id: 'dynamic', label: 'switchport mode dynamic auto + switchport access vlan 10', isCorrect: false },
          { id: 'trunk', label: 'switchport mode trunk + switchport trunk allowed vlan 10', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! "mode access" forces the port to be an access port (no trunk negotiation). "nonegotiate" disables DTP, preventing VLAN hopping via switch spoofing.',
          incorrect: 'Always explicitly set "mode access" and add "nonegotiate" to prevent DTP-based attacks. Dynamic modes are security risks.'
        }
      },
      learningOutcome: 'Configure access ports securely',
      terminalOutput: [
        '[CONFIG] interface Gi0/5',
        '[CONFIG]  switchport mode access',
        '[CONFIG]  switchport access vlan 10',
        '[CONFIG]  switchport nonegotiate',
        '[CONFIG] Finance user assigned to VLAN 10 ✓'
      ]
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Configure Trunk Between Switches',
      instruction: 'Two switches need to carry all VLANs between them. Which trunk configuration follows security best practices?',
      validation: {
        type: 'select',
        options: [
          { id: 'secure', label: 'Mode trunk + allowed vlan 10,20,30,40,50 + native vlan 99 + nonegotiate — explicitly limits VLANs and uses unused native VLAN', isCorrect: true },
          { id: 'default', label: 'Mode trunk only — allows all VLANs automatically', isCorrect: false },
          { id: 'dynamic', label: 'Mode dynamic desirable — let switches negotiate', isCorrect: false },
          { id: 'all_vlans', label: 'Mode trunk + allowed vlan all — explicit is better', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Security best practices: explicitly list allowed VLANs (don\'t allow all), set native VLAN to unused VLAN 99 (prevents double-tagging), and disable DTP negotiation.',
          incorrect: 'Trunk security: always specify allowed VLANs explicitly, change native VLAN from default (1), and disable DTP.'
        }
      },
      learningOutcome: 'Configure trunks securely'
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Verify VLAN Isolation',
      instruction: 'After configuration, you test:\n\nFinance PC (VLAN 10, 10.50.10.20) pings Engineering PC (VLAN 20, 10.50.20.30):\nResult: Request timed out.\n\nFinance PC pings another Finance PC (VLAN 10, 10.50.10.25):\nResult: Reply from 10.50.10.25: time=1ms\n\nIs this correct behavior?',
      validation: {
        type: 'select',
        options: [
          { id: 'correct', label: 'Yes — VLANs are isolated. Cross-VLAN traffic requires a router (inter-VLAN routing). Same-VLAN traffic works as expected.', isCorrect: true },
          { id: 'broken', label: 'No — Finance should be able to reach Engineering', isCorrect: false },
          { id: 'partial', label: 'Partially — the ping should timeout for both', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! VLAN isolation is working perfectly. Same-VLAN = direct communication via switch. Cross-VLAN = requires Layer 3 device (router or L3 switch). This is the security benefit of VLANs.',
          incorrect: 'VLANs create separate broadcast domains. Traffic between VLANs MUST go through a router — this is by design for security.'
        }
      },
      learningOutcome: 'Verify VLAN segmentation effectiveness',
      consequence: {
        correct: {
          message: 'VLAN design verified — department isolation confirmed',
          terminalOutput: ['[VERIFY] VLAN isolation: CONFIRMED', '[VERIFY] Cross-VLAN routing: Requires L3 device']
        },
        incorrect: {
          message: 'Review VLAN isolation principles',
          riskScoreChange: 5
        }
      }
    },
    {
      id: 4,
      phase: 'takeaway',
      title: 'Lab Complete - VLAN Design',
      instruction: 'You designed and verified enterprise VLAN segmentation:\n\n✓ Created VLANs for departments, voice, and management\n✓ Configured access ports securely (mode access + nonegotiate)\n✓ Set up trunks with explicit VLAN lists and secure native VLAN\n✓ Verified isolation — cross-VLAN traffic blocked without routing',
      learningOutcome: 'Design and implement enterprise VLANs',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: VLAN Design & Implementation',
        '[LAB] ==========================================',
        '[LAB] VLANs created: 6 (data, voice, mgmt)',
        '[LAB] Security: DTP disabled, native VLAN 99',
        '[LAB] Isolation: Verified across departments',
        '[LAB] ==========================================',
        '[LAB] Achievement: Network Architect 🏗️'
      ]
    }
  ]
};

// ================================================================
// MODULE 106: Inter-VLAN Routing — Lab 2
// ================================================================

export const ccnaLab_RouterOnAStick: LabDefinition = {
  id: 'lab-ccna-106-002',
  title: 'Router-on-a-Stick Configuration',
  description: 'Configure router-on-a-stick inter-VLAN routing using subinterfaces. Enable Finance, Engineering, and HR VLANs to communicate through a single router interface while maintaining security policies.',
  moduleId: 106,
  difficulty: 'intermediate',
  duration: 35,
  objectives: [
    'Configure router subinterfaces for each VLAN',
    'Assign correct encapsulation and IP addresses',
    'Verify inter-VLAN routing works',
    'Understand when to use router-on-a-stick vs L3 switch'
  ],
  prerequisites: ['Module 105'],
  passingScore: 75,
  tags: ['ccna', 'routing', 'inter-vlan', 'subinterfaces'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'Router-on-a-Stick Architecture',
      instruction: 'VLANs isolate traffic — but departments need to communicate. Router-on-a-Stick uses ONE physical router interface with multiple subinterfaces:\n\n• Physical interface Gi0/0 connects to switch trunk port\n• Subinterface Gi0/0.10 handles VLAN 10 (Finance)\n• Subinterface Gi0/0.20 handles VLAN 20 (Engineering)\n• Each subinterface = default gateway for its VLAN\n\nTraffic between VLANs travels: PC → Switch → Trunk → Router → Trunk → Switch → PC',
      learningOutcome: 'Understand router-on-a-stick topology',
      terminalOutput: [
        '[TOPOLOGY] Switch Trunk Port ← 802.1Q → Router Gi0/0',
        '[TOPOLOGY]   ├── Gi0/0.10 = VLAN 10 gateway (10.50.10.1)',
        '[TOPOLOGY]   ├── Gi0/0.20 = VLAN 20 gateway (10.50.20.1)',
        '[TOPOLOGY]   └── Gi0/0.30 = VLAN 30 gateway (10.50.30.1)',
        '[TOPOLOGY] Each VLAN points to its subinterface as gateway'
      ]
    },
    {
      id: 1,
      phase: 'hands_on',
      title: 'Configure Subinterfaces',
      instruction: 'Which configuration correctly creates a subinterface for VLAN 10 on a Cisco router?\n\nOption A:\ninterface Gi0/0.10\n encapsulation dot1Q 10\n ip address 10.50.10.1 255.255.255.0\n\nOption B:\ninterface Gi0/0\n ip address 10.50.10.1 255.255.255.0\n switchport access vlan 10',
      validation: {
        type: 'select',
        options: [
          { id: 'a', label: 'Option A — subinterface (.10) with 802.1Q encapsulation matching VLAN ID', isCorrect: true },
          { id: 'b', label: 'Option B — assign IP directly to the physical interface', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Subinterface Gi0/0.10 with "encapsulation dot1Q 10" tells the router: "Frames tagged with VLAN 10 belong to this subinterface." The IP becomes the default gateway for VLAN 10.',
          incorrect: 'Routers don\'t use "switchport" commands. Subinterfaces with dot1Q encapsulation are required for router-on-a-stick.'
        }
      },
      learningOutcome: 'Configure router subinterfaces correctly',
      terminalOutput: [
        '[CONFIG] interface Gi0/0.10',
        '[CONFIG]  encapsulation dot1Q 10',
        '[CONFIG]  ip address 10.50.10.1 255.255.255.0',
        '[CONFIG] Subinterface UP — VLAN 10 gateway active'
      ]
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Troubleshoot Routing Failure',
      instruction: 'After configuration, Finance (VLAN 10) still can\'t reach Engineering (VLAN 20). You check:\n\nshow ip interface brief:\nGi0/0          unassigned  YES  up    up\nGi0/0.10       10.50.10.1  YES  up    up\nGi0/0.20       10.50.20.1  YES  up    up\n\nshow interfaces trunk (on switch):\nPort    Mode    VLANs Allowed\nGi0/1   trunk   10,20\n\nPings between VLANs fail. What\'s wrong?',
      validation: {
        type: 'select',
        options: [
          { id: 'gateway', label: 'Client devices don\'t have the correct default gateway configured — router subinterfaces are up but PCs may not point to them', isCorrect: true },
          { id: 'trunk_ok', label: 'Trunk configuration looks correct — the issue must be elsewhere', isCorrect: false },
          { id: 'encap', label: 'Wrong encapsulation on subinterfaces', isCorrect: false },
          { id: 'ip_wrong', label: 'IP addresses are on wrong subnets', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Router subinterfaces are up and trunk is carrying VLANs 10 and 20. The most common oversight: client PCs need their default gateway set to the subinterface IP (10.50.10.1 for VLAN 10, 10.50.20.1 for VLAN 20).',
          incorrect: 'When router and trunk are up but routing fails, check the client-side: are default gateways pointing to the correct subinterface IPs?'
        }
      },
      learningOutcome: 'Troubleshoot inter-VLAN routing end to end',
      consequence: {
        correct: {
          message: 'Gateway configured on clients — inter-VLAN routing working',
          terminalOutput: [
            '[FIX] Finance PC gateway: 10.50.10.1 ✓',
            '[FIX] Engineering PC gateway: 10.50.20.1 ✓',
            '[FIX] Cross-VLAN ping: SUCCESS'
          ]
        },
        incorrect: {
          message: 'Review the full traffic path: PC → gateway → router → destination',
          riskScoreChange: 5
        }
      }
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'When to Use L3 Switch Instead',
      instruction: 'Router-on-a-stick works for small networks but has a bottleneck: ALL inter-VLAN traffic goes through one link. For a campus with 2,000 users and 10 VLANs, what\'s the better solution?',
      validation: {
        type: 'select',
        options: [
          { id: 'l3switch', label: 'Layer 3 switch — routes between VLANs at wire speed using hardware (SVIs), no trunk bottleneck', isCorrect: true },
          { id: 'more_routers', label: 'Add more routers with multiple physical interfaces', isCorrect: false },
          { id: 'faster_trunk', label: 'Upgrade the trunk link to 10Gbps', isCorrect: false },
          { id: 'remove_vlans', label: 'Reduce the number of VLANs', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! L3 switches route between VLANs in hardware using SVI (Switch Virtual Interface) — wire-speed performance with no trunk bottleneck. This is the enterprise standard for inter-VLAN routing.',
          incorrect: 'L3 switches combine switching and routing in hardware. They handle inter-VLAN routing at wire speed — the standard for enterprise networks.'
        }
      },
      learningOutcome: 'Choose between routing architectures'
    },
    {
      id: 4,
      phase: 'takeaway',
      title: 'Lab Complete - Router-on-a-Stick',
      instruction: 'You configured inter-VLAN routing:\n\n✓ Created subinterfaces with dot1Q encapsulation\n✓ Assigned each subinterface as VLAN default gateway\n✓ Troubleshot the complete traffic path\n✓ Understood when to scale to L3 switching\n\nInter-VLAN routing is essential — VLANs without it create isolated islands.',
      learningOutcome: 'Implement inter-VLAN routing solutions',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: Router-on-a-Stick',
        '[LAB] ==========================================',
        '[LAB] Subinterfaces: 3 configured',
        '[LAB] Inter-VLAN routing: OPERATIONAL',
        '[LAB] Scale decision: L3 switch for enterprise',
        '[LAB] ==========================================',
        '[LAB] Achievement: Routing Engineer 🔀'
      ]
    }
  ]
};

// ================================================================
// EXPORTS - All CCNA Foundation Labs
// ================================================================

export const ccnaFoundationLabs = [
  // Module 101
  ccnaLab_PacketEncapsulation,
  ccnaLab_DeviceRoles,
  // Module 102
  ccnaLab_SubnetTroubleshooting,
  ccnaLab_IPv6Basics,
  // Module 103
  ccnaLab_DNSResolution,
  // Module 104
  ccnaLab_PortSecurity,
  // Module 105
  ccnaLab_VLANDesign,
  // Module 106
  ccnaLab_RouterOnAStick,
];

// Export per-module arrays for allModuleLabs registry
export const module101AdditionalLabs = [ccnaLab_PacketEncapsulation, ccnaLab_DeviceRoles];
export const module102AdditionalLabs = [ccnaLab_SubnetTroubleshooting, ccnaLab_IPv6Basics];
export const module103AdditionalLabs = [ccnaLab_DNSResolution];
export const module104AdditionalLabs = [ccnaLab_PortSecurity];
export const module105AdditionalLabs = [ccnaLab_VLANDesign];
export const module106AdditionalLabs = [ccnaLab_RouterOnAStick];
