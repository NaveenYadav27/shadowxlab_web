// ================================================================
// SHADOWXLAB - CCNA Lab Definitions
// Enterprise-grade networking labs with visual topology focus
// All labs are SOC-integrated with network telemetry visibility
// ================================================================

import { LabDefinition } from './LabEngine';

// ================================================================
// MODULE 101: Network Architecture & OSI Model Labs
// ================================================================

export const ccnaLab_OSI_Troubleshooting: LabDefinition = {
  id: 'lab-ccna-101-001',
  title: 'OSI Model as a Troubleshooting Tool',
  description: 'Use the OSI model systematically to isolate network problems. Start from Layer 1 and work up to find where connectivity breaks.',
  moduleId: 101,
  difficulty: 'beginner',
  duration: 25,
  objectives: [
    'Apply OSI model for systematic troubleshooting',
    'Identify which layer is causing connectivity issues',
    'Use appropriate diagnostic tools for each layer',
    'Document findings using OSI terminology'
  ],
  prerequisites: [],
  passingScore: 70,
  tags: ['ccna', 'osi', 'troubleshooting', 'fundamentals'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'The OSI Model in Practice',
      instruction: 'The OSI model isn\'t just theory—it\'s your troubleshooting roadmap. When users report "the network is down," you systematically check each layer: Physical (cables, lights), Data Link (MAC, switches), Network (IP, routing), Transport (ports, protocols), and Application (services).',
      learningOutcome: 'Understand OSI as a practical troubleshooting framework',
      terminalOutput: [
        '[NETWORK] User reports: "Cannot access email server"',
        '[NETWORK] Your mission: Identify which OSI layer is failing',
        '[NETWORK] Always start at Layer 1 and work up'
      ]
    },
    {
      id: 1,
      phase: 'tool_intro',
      title: 'Your Diagnostic Toolkit',
      instruction: 'Each OSI layer has specific diagnostic tools:\n\n• Layer 1: Check LEDs, cable connections, link lights\n• Layer 2: show mac address-table, ARP checks\n• Layer 3: ping, traceroute, show ip route\n• Layer 4: telnet/nc to test port connectivity\n• Layer 7: Application-specific tests',
      learningOutcome: 'Know which tools test which layer',
      terminalOutput: [
        '[TOOLS] Layer 1: Physical inspection, cable tester',
        '[TOOLS] Layer 2: show mac address-table, show arp',
        '[TOOLS] Layer 3: ping, traceroute, show ip route',
        '[TOOLS] Layer 4: telnet <ip> <port>, netstat',
        '[TOOLS] Layer 7: curl, application logs'
      ]
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Scenario: Email Server Unreachable',
      instruction: 'A user on Workstation-A (10.1.10.50) cannot reach the email server (10.2.20.100). You\'re at the user\'s desk. The network port LED is blinking green. What does this tell you about Layer 1?',
      validation: {
        type: 'select',
        options: [
          { id: 'l1_ok', label: 'Layer 1 is OK - physical connectivity exists', isCorrect: true },
          { id: 'l1_bad', label: 'Layer 1 is failing - LED should be solid', isCorrect: false },
          { id: 'need_more', label: 'Cannot determine - need cable tester', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Blinking green LED indicates link is up and traffic is flowing. Layer 1 appears functional. Move to Layer 2.',
          incorrect: 'Blinking green LED typically indicates active link and traffic. This suggests Layer 1 is working.'
        }
      },
      learningOutcome: 'Interpret physical layer indicators',
      terminalOutput: [
        '[CHECK] Port LED: Blinking green',
        '[CHECK] Link status: UP',
        '[CHECK] Layer 1: PASS - Physical connectivity confirmed'
      ]
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Layer 2 Check: ARP and MAC',
      instruction: 'You run "arp -a" on the workstation. The output shows:\n\n10.1.10.1    00:1a:2b:3c:4d:5e    dynamic\n10.1.10.50   (local)\n\nThe default gateway (10.1.10.1) has a valid ARP entry. What does this indicate?',
      validation: {
        type: 'select',
        options: [
          { id: 'l2_ok', label: 'Layer 2 is OK - can reach default gateway at MAC level', isCorrect: true },
          { id: 'l2_partial', label: 'Layer 2 is partial - need to see email server MAC', isCorrect: false },
          { id: 'l2_bad', label: 'Layer 2 is failing - wrong MAC address', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! ARP entry for the gateway means Layer 2 to the first hop is working. Traffic can reach the router. Move to Layer 3.',
          incorrect: 'Having a valid ARP entry for the gateway means the workstation can communicate at Layer 2 with the router.'
        }
      },
      learningOutcome: 'Use ARP to verify Layer 2 connectivity',
      terminalOutput: [
        '[ARP] Gateway 10.1.10.1 resolved to MAC 00:1a:2b:3c:4d:5e',
        '[CHECK] Layer 2: PASS - MAC-level communication working'
      ]
    },
    {
      id: 4,
      phase: 'hands_on',
      title: 'Layer 3 Check: Ping and Route',
      instruction: 'You ping the email server:\n\n> ping 10.2.20.100\nRequest timed out.\n\nYou ping the default gateway:\n\n> ping 10.1.10.1\nReply from 10.1.10.1: time=1ms\n\nThe gateway responds but the server doesn\'t. Where is the problem most likely?',
      validation: {
        type: 'select',
        options: [
          { id: 'routing', label: 'Routing issue - traffic not reaching or returning from 10.2.20.0 network', isCorrect: true },
          { id: 'server_down', label: 'Server is completely down', isCorrect: false },
          { id: 'firewall', label: 'Firewall blocking all traffic', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Gateway responds, but remote network doesn\'t. This points to routing or inter-network communication. Could be missing route, ACL, or issue in the 10.2.20.0 network.',
          incorrect: 'Since gateway responds, local network is fine. The issue is reaching the remote 10.2.20.0 network - a Layer 3 routing issue.'
        }
      },
      learningOutcome: 'Isolate Layer 3 routing issues',
      terminalOutput: [
        '[PING] 10.1.10.1 (gateway): SUCCESS',
        '[PING] 10.2.20.100 (email server): TIMEOUT',
        '[CHECK] Layer 3: ISSUE - Cannot reach remote network'
      ]
    },
    {
      id: 5,
      phase: 'hands_on',
      title: 'Traceroute Analysis',
      instruction: 'You run traceroute:\n\n1  10.1.10.1    1ms   (gateway)\n2  10.1.1.1     2ms   (core router)\n3  * * *             (no response)\n4  * * *\n\nTraffic reaches the core router (hop 2) then stops. What\'s your conclusion?',
      validation: {
        type: 'select',
        options: [
          { id: 'hop3', label: 'Problem is between core router and the next hop toward 10.2.20.0', isCorrect: true },
          { id: 'icmp_blocked', label: 'ICMP is blocked everywhere after hop 2', isCorrect: false },
          { id: 'destination_down', label: 'Email server is down', isCorrect: false }
        ],
        feedback: {
          correct: 'Excellent! Traceroute stops at hop 2, meaning the issue is in the path from the core router to the destination network. Check routing on core router for 10.2.20.0/24.',
          incorrect: 'The traceroute shows successful hops 1-2, then failures. The problem is in the routing path, not the destination.'
        }
      },
      learningOutcome: 'Use traceroute to pinpoint routing failures',
      consequence: {
        correct: { 
          message: 'Root cause identified: Routing issue on core router',
          terminalOutput: ['[ANALYSIS] Layer 3 failure isolated between core router and destination network']
        },
        incorrect: { 
          message: 'Troubleshooting delayed - review traceroute interpretation',
          riskScoreChange: 5
        }
      }
    },
    {
      id: 6,
      phase: 'interpret',
      title: 'Document and Escalate',
      instruction: 'You\'ve isolated the problem to Layer 3 - specifically routing on the core router. Select all information that should be included in your escalation to the network team:',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'affected_user', label: 'User IP and location: 10.1.10.50, Bldg A', isCorrect: true },
          { id: 'destination', label: 'Destination that fails: 10.2.20.100 (email server)', isCorrect: true },
          { id: 'traceroute', label: 'Traceroute output showing failure at hop 3', isCorrect: true },
          { id: 'gateway_ok', label: 'Gateway ping successful (10.1.10.1)', isCorrect: true },
          { id: 'user_lunch', label: 'User\'s lunch schedule', isCorrect: false }
        ],
        feedback: {
          correct: 'Perfect documentation! You\'ve provided all the Layer 1-3 evidence the network team needs.',
          partial: 'Include more diagnostic evidence for a complete escalation.',
          incorrect: 'Focus on network-relevant information: IPs, traceroute, what works vs. what fails.'
        }
      },
      learningOutcome: 'Document troubleshooting findings professionally'
    },
    {
      id: 7,
      phase: 'takeaway',
      title: 'Lab Complete - OSI Troubleshooting Mastery',
      instruction: 'You successfully used the OSI model to isolate a routing problem:\n\n✓ Layer 1: Link LED confirmed physical connectivity\n✓ Layer 2: ARP resolved gateway MAC successfully\n✓ Layer 3: Ping/traceroute isolated routing failure\n✓ Escalation: Documented all findings for network team\n\nThis systematic approach works for any network problem.',
      learningOutcome: 'Internalize OSI-based troubleshooting methodology',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: OSI Troubleshooting Tool',
        '[LAB] ==========================================',
        '[LAB] You isolated problem to: Layer 3 (Routing)',
        '[LAB] Methodology: Bottom-up OSI analysis',
        '[LAB] Key tools used: ping, traceroute, arp',
        '[LAB] ==========================================',
        '[LAB] Achievement: Network Detective 🔍'
      ]
    }
  ]
};

// ================================================================
// MODULE 102: IP Addressing & Subnetting Labs
// ================================================================

export const ccnaLab_SubnetDesign: LabDefinition = {
  id: 'lab-ccna-102-001',
  title: 'Enterprise Subnet Design',
  description: 'Design an IP addressing scheme for a multi-department enterprise. Balance address efficiency with security segmentation requirements.',
  moduleId: 102,
  difficulty: 'intermediate',
  duration: 35,
  objectives: [
    'Calculate subnets for specific host requirements',
    'Design addressing schemes for security segmentation',
    'Understand CIDR notation and subnet masks',
    'Allocate addresses for future growth'
  ],
  prerequisites: ['Module 101'],
  passingScore: 75,
  tags: ['ccna', 'subnetting', 'addressing', 'design'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'Subnetting in the Real World',
      instruction: 'Enterprise networks use subnetting for two critical reasons:\n\n1. EFFICIENCY: Don\'t waste IP addresses\n2. SECURITY: Separate departments/functions into isolated networks\n\nYou\'ll design subnets for a company with 4 departments and strict segmentation requirements.',
      learningOutcome: 'Understand why subnetting matters for security',
      terminalOutput: [
        '[SCENARIO] Company: TechCorp Industries',
        '[SCENARIO] Allocated block: 10.50.0.0/16',
        '[SCENARIO] Departments: Finance(120), Engineering(250), HR(45), Executive(15)',
        '[SCENARIO] Requirement: Each department must be isolated'
      ]
    },
    {
      id: 1,
      phase: 'hands_on',
      title: 'Calculate Engineering Subnet',
      instruction: 'Engineering needs 250 hosts. You must choose a subnet that:\n• Provides at least 250 usable host addresses\n• Doesn\'t waste too many addresses\n• Uses CIDR notation\n\nRemember: Usable hosts = 2^(32-prefix) - 2\n\nWhich subnet mask provides the best fit?',
      validation: {
        type: 'select',
        options: [
          { id: 'slash24', label: '/24 (254 usable hosts)', isCorrect: true },
          { id: 'slash23', label: '/23 (510 usable hosts)', isCorrect: false },
          { id: 'slash25', label: '/25 (126 usable hosts)', isCorrect: false },
          { id: 'slash22', label: '/22 (1022 usable hosts)', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! /24 gives 254 usable hosts - just enough for 250 with minimal waste. /23 would work but wastes 260 addresses.',
          incorrect: 'Calculate: 2^(32-prefix) - 2 = usable hosts. You need at least 250 usable addresses.'
        }
      },
      learningOutcome: 'Calculate appropriate subnet sizes',
      terminalOutput: [
        '[CALC] /24 = 256 total, 254 usable hosts ✓',
        '[CALC] Engineering requirement: 250 hosts',
        '[CALC] Subnet efficiency: 250/254 = 98.4%'
      ]
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Calculate Remaining Subnets',
      instruction: 'Now calculate subnets for the remaining departments:\n\n• Finance: 120 hosts needed\n• HR: 45 hosts needed\n• Executive: 15 hosts needed\n\nWhich combination provides the best fit for all three?',
      validation: {
        type: 'select',
        options: [
          { id: 'correct', label: 'Finance /25 (126), HR /26 (62), Executive /27 (30)', isCorrect: true },
          { id: 'wasteful', label: 'Finance /24 (254), HR /24 (254), Executive /24 (254)', isCorrect: false },
          { id: 'tight', label: 'Finance /26 (62), HR /27 (30), Executive /28 (14)', isCorrect: false },
          { id: 'mixed', label: 'Finance /25 (126), HR /27 (30), Executive /28 (14)', isCorrect: false }
        ],
        feedback: {
          correct: 'Perfect! /25 gives 126 hosts for Finance (120 needed), /26 gives 62 for HR (45 needed), /27 gives 30 for Executive (15 needed). All fit with room for growth.',
          incorrect: 'Each subnet must have MORE usable addresses than required. Calculate: 2^(32-prefix) - 2 ≥ required hosts.'
        }
      },
      learningOutcome: 'Design efficient subnet allocation'
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Assign Network Addresses',
      instruction: 'Given the block 10.50.0.0/16, assign non-overlapping subnets:\n\n• Engineering: 10.50.1.0/24 (assigned)\n\nWhat should be the network address for Finance /25?',
      validation: {
        type: 'select',
        options: [
          { id: 'correct', label: '10.50.2.0/25', isCorrect: true },
          { id: 'overlap', label: '10.50.1.0/25', isCorrect: false },
          { id: 'wrong_mask', label: '10.50.2.0/24', isCorrect: false },
          { id: 'random', label: '10.50.100.0/25', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! 10.50.2.0/25 starts a new /24 block with no overlap. This gives Finance 10.50.2.0-127.',
          incorrect: 'Subnets must not overlap. Start Finance at a new /24 boundary to avoid conflicts with Engineering.'
        }
      },
      learningOutcome: 'Allocate non-overlapping network ranges',
      terminalOutput: [
        '[DESIGN] Engineering: 10.50.1.0/24  (10.50.1.1 - 10.50.1.254)',
        '[DESIGN] Finance:     10.50.2.0/25  (10.50.2.1 - 10.50.2.126)',
        '[DESIGN] HR:          10.50.2.128/26 (10.50.2.129 - 10.50.2.190)',
        '[DESIGN] Executive:   10.50.2.192/27 (10.50.2.193 - 10.50.2.222)'
      ]
    },
    {
      id: 4,
      phase: 'interpret',
      title: 'Security Implications',
      instruction: 'Your subnet design enables security segmentation. If a malware outbreak hits Engineering (10.50.1.0/24), what network controls can contain it?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'acl', label: 'ACL blocking traffic FROM 10.50.1.0/24 to other subnets', isCorrect: true },
          { id: 'vlan', label: 'VLAN assignment keeps Engineering traffic isolated', isCorrect: true },
          { id: 'firewall', label: 'Firewall rules between zones based on subnets', isCorrect: true },
          { id: 'nothing', label: 'Subnetting alone prevents all lateral movement', isCorrect: false }
        ],
        feedback: {
          correct: 'Excellent! Subnets + VLANs + ACLs/firewalls create defense in depth. Subnetting alone doesn\'t stop traffic—you need enforcement.',
          partial: 'Subnets enable segmentation, but controls (ACLs, firewalls) must enforce it.',
          incorrect: 'Subnets alone don\'t block traffic. You need ACLs or firewalls to enforce segmentation.'
        }
      },
      learningOutcome: 'Connect addressing design to security controls'
    },
    {
      id: 5,
      phase: 'takeaway',
      title: 'Lab Complete - Subnet Design Mastery',
      instruction: 'You designed an enterprise addressing scheme:\n\n✓ Calculated appropriate subnet sizes for host requirements\n✓ Allocated non-overlapping network ranges\n✓ Left room for growth without address waste\n✓ Understood how subnets enable security segmentation\n\nThis addressing scheme is now ready for VLAN and firewall implementation.',
      learningOutcome: 'Design production-ready subnet schemes',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: Enterprise Subnet Design',
        '[LAB] ==========================================',
        '[LAB] Designed: 4 subnets for 430 total hosts',
        '[LAB] Efficiency: 87% address utilization',
        '[LAB] Security: Full department isolation ready',
        '[LAB] ==========================================',
        '[LAB] Achievement: Network Architect 🏗️'
      ]
    }
  ]
};

// ================================================================
// MODULE 105: VLANs & Network Segmentation Labs
// ================================================================

export const ccnaLab_VLANHopping: LabDefinition = {
  id: 'lab-ccna-105-001',
  title: 'VLAN Hopping Attack Prevention',
  description: 'Understand how VLAN hopping attacks work and implement controls to prevent them. Learn why native VLAN security matters.',
  moduleId: 105,
  difficulty: 'intermediate',
  duration: 40,
  objectives: [
    'Understand VLAN hopping attack vectors',
    'Configure trunk ports securely',
    'Implement native VLAN security',
    'Verify VLAN isolation effectiveness'
  ],
  prerequisites: ['Module 104'],
  passingScore: 80,
  tags: ['ccna', 'vlan', 'security', 'attack-prevention'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'Why VLAN Hopping Matters',
      instruction: 'VLANs provide Layer 2 segmentation—but they can be bypassed. VLAN hopping attacks allow an attacker on one VLAN to send traffic to another VLAN without going through a router or firewall.\n\nTwo main methods:\n1. Switch spoofing (pretend to be a trunk)\n2. Double tagging (exploit native VLAN)',
      learningOutcome: 'Understand VLAN hopping attack vectors',
      terminalOutput: [
        '[THREAT] VLAN hopping bypasses L2 segmentation',
        '[THREAT] Method 1: Switch spoofing - attacker negotiates trunk',
        '[THREAT] Method 2: Double tagging - exploit native VLAN',
        '[THREAT] Impact: Access to sensitive VLANs without routing'
      ]
    },
    {
      id: 1,
      phase: 'demo',
      title: 'Watch: Double Tagging Attack',
      instruction: 'Observe how double tagging works:\n\n1. Attacker on VLAN 10 (native VLAN) sends frame with two 802.1Q tags\n2. First tag = VLAN 10 (native), Second tag = VLAN 20 (target)\n3. Switch 1 removes outer tag (native VLAN—no tag needed)\n4. Switch 2 sees inner tag (VLAN 20) and forwards to VLAN 20\n5. Traffic reaches VLAN 20 without routing!',
      learningOutcome: 'Visualize double tagging attack flow',
      terminalOutput: [
        '[ATTACK] Frame: [VLAN 10 tag][VLAN 20 tag][payload]',
        '[ATTACK] Switch 1: Strips outer tag (native VLAN)',
        '[ATTACK] Trunk: Frame now has only VLAN 20 tag',
        '[ATTACK] Switch 2: Forwards to VLAN 20',
        '[ATTACK] Result: VLAN boundary bypassed!'
      ]
    },
    {
      id: 2,
      phase: 'hands_on',
      title: 'Identify Vulnerable Configuration',
      instruction: 'Review this switch port configuration:\n\ninterface GigabitEthernet0/1\n  switchport mode dynamic desirable\n  switchport access vlan 10\n\nWhat makes this configuration vulnerable to switch spoofing?',
      validation: {
        type: 'select',
        options: [
          { id: 'dynamic', label: '"dynamic desirable" allows automatic trunk negotiation with any device', isCorrect: true },
          { id: 'vlan10', label: 'VLAN 10 is the problem—should use higher number', isCorrect: false },
          { id: 'no_trunk', label: 'Port should be configured as trunk instead', isCorrect: false },
          { id: 'secure', label: 'This configuration is actually secure', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! "dynamic desirable" means the switch will actively try to form a trunk. An attacker can send DTP frames to become a trunk and access all VLANs.',
          incorrect: 'Dynamic modes (auto, desirable) negotiate trunk status via DTP. Attackers can exploit this.'
        }
      },
      learningOutcome: 'Identify dangerous DTP configurations',
      terminalOutput: [
        '[VULN] dynamic desirable = will try to trunk with any device',
        '[VULN] Attacker can send DTP to become trunk port',
        '[VULN] Once trunked: Access to ALL VLANs'
      ]
    },
    {
      id: 3,
      phase: 'hands_on',
      title: 'Secure the Access Port',
      instruction: 'Which commands properly secure an access port against switch spoofing?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'mode_access', label: 'switchport mode access', isCorrect: true },
          { id: 'noneg', label: 'switchport nonegotiate', isCorrect: true },
          { id: 'native', label: 'switchport trunk native vlan 999', isCorrect: false },
          { id: 'portsec', label: 'switchport port-security', isCorrect: false }
        ],
        feedback: {
          correct: 'Perfect! "mode access" forces access mode, "nonegotiate" disables DTP. Together they prevent switch spoofing.',
          partial: 'You need both "mode access" AND "nonegotiate" for full protection.',
          incorrect: '"mode access" + "nonegotiate" disable trunk negotiation entirely.'
        }
      },
      learningOutcome: 'Configure access ports securely',
      terminalOutput: [
        '[SECURE] switchport mode access - Forces access mode',
        '[SECURE] switchport nonegotiate - Disables DTP',
        '[SECURE] Switch spoofing now BLOCKED'
      ]
    },
    {
      id: 4,
      phase: 'hands_on',
      title: 'Native VLAN Security',
      instruction: 'To prevent double tagging attacks, what native VLAN configuration is recommended?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'unused', label: 'Set native VLAN to an unused VLAN (e.g., VLAN 999)', isCorrect: true },
          { id: 'not_user', label: 'Native VLAN should not be used for user traffic', isCorrect: true },
          { id: 'tag_native', label: 'Enable "vlan dot1q tag native" to tag native VLAN', isCorrect: true },
          { id: 'vlan1', label: 'Keep native VLAN as VLAN 1—it\'s the default for a reason', isCorrect: false }
        ],
        feedback: {
          correct: 'Excellent! All three controls mitigate double tagging: unused native VLAN, no user traffic on native, and tagging native VLAN frames.',
          partial: 'Multiple controls together provide defense in depth against double tagging.',
          incorrect: 'VLAN 1 as native is dangerous—it\'s well-known and often carries user traffic.'
        }
      },
      learningOutcome: 'Implement native VLAN security',
      consequence: {
        correct: { 
          message: 'VLAN hopping mitigations implemented!',
          terminalOutput: ['[SECURE] Native VLAN set to unused VLAN 999', '[SECURE] Native tagging enabled', '[SECURE] Double tagging now BLOCKED']
        },
        incorrect: { 
          message: 'Review native VLAN security best practices',
          riskScoreChange: 10
        }
      }
    },
    {
      id: 5,
      phase: 'interpret',
      title: 'SOC Visibility',
      instruction: 'If VLAN hopping is attempted in a secured environment, what would the SOC see?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'dtp_logs', label: 'Rejected DTP negotiation attempts in switch logs', isCorrect: true },
          { id: 'port_sec', label: 'Port security violations if MAC filtering is enabled', isCorrect: true },
          { id: 'ids', label: 'IDS alerts for DTP or 802.1Q anomalies', isCorrect: true },
          { id: 'nothing', label: 'Nothing—VLAN hopping is invisible to security tools', isCorrect: false }
        ],
        feedback: {
          correct: 'Correct! Secured infrastructure generates logs on blocked attempts. SOC can correlate switch logs, port security events, and IDS alerts.',
          incorrect: 'Properly configured switches log DTP rejections and security violations. These are visible to SOC.'
        }
      },
      learningOutcome: 'Understand VLAN security monitoring'
    },
    {
      id: 6,
      phase: 'takeaway',
      title: 'Lab Complete - VLAN Security Mastery',
      instruction: 'You secured VLANs against hopping attacks:\n\n✓ Understood switch spoofing and double tagging vectors\n✓ Disabled DTP on access ports\n✓ Secured native VLAN configuration\n✓ Enabled visibility for SOC monitoring\n\nThese controls are essential for any enterprise network.',
      learningOutcome: 'Implement VLAN security hardening',
      terminalOutput: [
        '[LAB] ==========================================',
        '[LAB] Lab Complete: VLAN Hopping Prevention',
        '[LAB] ==========================================',
        '[LAB] Switch spoofing: MITIGATED',
        '[LAB] Double tagging: MITIGATED',
        '[LAB] SOC visibility: ENABLED',
        '[LAB] ==========================================',
        '[LAB] Achievement: VLAN Guardian 🛡️'
      ]
    }
  ]
};

// Import additional foundation labs
import { ccnaFoundationLabs } from './ccnaFoundationLabs';
// Import extended labs
import { allCCNAExtendedLabs } from './ccnaLabsExtended';

// ================================================================
// Export all CCNA labs
// ================================================================

export const allCCNALabs: LabDefinition[] = [
  ccnaLab_OSI_Troubleshooting,
  ccnaLab_SubnetDesign,
  ccnaLab_VLANHopping,
  ...ccnaFoundationLabs,
  ...allCCNAExtendedLabs
];

// Get CCNA labs by module
export const getCCNALabsByModule = (moduleId: number): LabDefinition[] =>
  allCCNALabs.filter(lab => lab.moduleId === moduleId);

// Get CCNA lab by ID
export const getCCNALabById = (labId: string): LabDefinition | undefined =>
  allCCNALabs.find(lab => lab.id === labId);
