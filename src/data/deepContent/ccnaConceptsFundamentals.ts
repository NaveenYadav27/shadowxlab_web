// ================================================================
// CCNA Concept Definitions - Modules 104-108 (Fundamentals + Routing/Switching)
// Fills ALL missing topics for gold-standard Knowledge Base
// ================================================================

import type { ConceptDefinition } from "../conceptDefinitions";

export const ccnaConceptsFundamentals: Record<number, ConceptDefinition[]> = {
  // ═══ Module 104: Ethernet & Switching Fundamentals ═══
  104: [
    {
      topic: "MAC address format and OUI lookup",
      definition: "A MAC address is a 48-bit hardware identifier burned into every network interface, written as six hex pairs (e.g., 00:1A:2B:3C:4D:5E). The first three octets form the OUI (Organizationally Unique Identifier) assigned by IEEE to manufacturers. OUI lookup is a critical triage skill — it tells you whether an unknown device on your network is a Cisco switch, a VMware VM, a Raspberry Pi, or a potentially rogue device.",
      keyPoints: [
        "48-bit address: 24-bit OUI (vendor) + 24-bit device identifier",
        "Broadcast MAC: FF:FF:FF:FF:FF:FF — reaches all devices in broadcast domain",
        "Locally administered bit: Second bit of first octet indicates custom MAC",
        "VMware OUI: 00:0C:29, 00:50:56 — instantly identifies virtual machines",
        "OUI lookup is step 1 when unknown MAC appears in switch logs"
      ],
      fiveW1H: {
        what: "MAC addresses are Layer 2 hardware identifiers unique to each network interface. The OUI (first 3 bytes) identifies the manufacturer. Every frame on an Ethernet network carries source and destination MACs.",
        why: "When a switch port security alert fires with an unknown MAC, OUI lookup immediately tells you if it's a known vendor device or something suspicious. A VMware OUI on a production VLAN with no VMs is a red flag.",
        who: "Network engineers verify MAC tables. SOC analysts use OUI lookup during device identification. NOC teams track MAC-to-port mappings for asset management.",
        when: "During any Layer 2 investigation: port security violations, ARP anomalies, rogue device detection, or network access control enforcement.",
        where: "Switch CAM tables, ARP caches, DHCP lease tables, 802.1X authentication logs, NAC systems.",
        how: "Step 1: Extract MAC from alert/log. Step 2: Perform OUI lookup (IEEE database). Step 3: Cross-reference with asset inventory. Step 4: Verify port assignment matches expected device type."
      },
      visualExample: {
        type: 'diagram',
        title: 'MAC Address Structure',
        items: [
          "00:1A:2B : 3C:4D:5E",
          "├─ OUI ──┤├─ Device ─┤",
          "Vendor ID   Unique ID",
          "Common OUIs:",
          "00:0C:29 → VMware VM",
          "3C:22:FB → Apple",
          "00:50:56 → VMware ESXi",
          "B8:27:EB → Raspberry Pi"
        ]
      },
      realWorldExample: "Port security violation on Gi1/0/24 — unknown MAC 00:0C:29:AF:12:33. OUI lookup reveals VMware. No VMs should exist on this VLAN. Investigation reveals an employee running an unauthorized VM on their workstation, violating network policy.",
      whyItMatters: "OUI lookup takes 10 seconds and immediately narrows your investigation. Without it, you're guessing whether an unknown device is a printer, a rogue AP, or an attacker's machine.",
      frameworks: [{ name: "IEEE 802", reference: "MAC address allocation and OUI registration" }],
      domainIntegration: { soc: "OUI lookup during unknown device triage — VMware MACs on production VLANs = unauthorized VM", iam: "MAC-based NAC policies enforce device type restrictions per VLAN" },
      operationalContext: { shiftRelevance: "Every port security alert requires OUI verification as first step", analystAction: "Extract MAC → OUI lookup → cross-reference asset DB → verify or escalate", escalationTrigger: "Unknown OUI or unexpected device type on restricted VLAN" }
    },
    {
      topic: "Switch forwarding decisions",
      definition: "Switches make forwarding decisions based on destination MAC addresses. When a frame arrives, the switch checks its MAC address table (CAM table). If the destination MAC is known, the frame is forwarded only to that specific port (unicast). If unknown, the frame is flooded to all ports in the VLAN except the source port. This flooding behavior is what makes CAM table overflow attacks dangerous.",
      keyPoints: [
        "Known unicast: Forward to specific port from CAM table",
        "Unknown unicast: Flood to all ports in VLAN (security risk)",
        "Broadcast: Always flooded to all ports in VLAN",
        "Multicast: Flooded unless IGMP snooping is configured",
        "Store-and-forward vs cut-through: Error checking trade-offs"
      ],
      fiveW1H: {
        what: "Switch forwarding is the core Layer 2 decision process. The switch reads the destination MAC, looks it up in its CAM table, and either forwards to a specific port or floods to all ports. This happens in hardware at wire speed.",
        why: "Understanding forwarding behavior explains why CAM table overflow attacks work — if an attacker fills the table with fake MACs, the switch can't find real entries and floods all traffic, turning it into a hub where the attacker sees everything.",
        who: "Network engineers optimize forwarding with port security and IGMP snooping. SOC analysts recognize flooding as a potential attack indicator. NOC monitors switch CPU utilization during flooding events.",
        when: "Forwarding decisions happen on every frame. Flooding behavior is visible when unknown unicast counters spike in switch statistics — this indicates either a new device or an attack.",
        where: "Switch ASIC hardware, CAM/TCAM tables, per-VLAN forwarding databases. Monitored via 'show mac address-table count' and interface counters.",
        how: "Frame arrives → Read destination MAC → CAM table lookup → Hit: forward to mapped port / Miss: flood to all VLAN ports → Source MAC learning on ingress port."
      },
      visualExample: {
        type: 'flow',
        title: 'Switch Forwarding Decision Tree',
        items: ["Frame Arrives", "Read Dest MAC", "CAM Lookup", "Found? → Forward to Port", "Not Found? → Flood All VLAN Ports", "Always: Learn Source MAC on Ingress"]
      },
      realWorldExample: "Switch CPU spikes to 90%. 'show mac address-table count' shows 32,000 entries (table full). Unknown unicast flooding counters exploding. This is a CAM table overflow attack — the attacker is forcing the switch to flood all traffic so they can sniff it.",
      whyItMatters: "If you don't understand how switches forward traffic, you can't recognize when flooding behavior indicates an attack vs normal operation.",
      frameworks: [{ name: "IEEE 802.1D", reference: "MAC bridge forwarding and learning" }],
      domainIntegration: { soc: "Unknown unicast flooding can indicate MAC flooding attack — correlate with port security logs" },
      operationalContext: { shiftRelevance: "Unexplained switch CPU spikes may be L2 attacks, not just traffic volume", analystAction: "Check CAM table size and unknown unicast counters before assuming DDoS", escalationTrigger: "CAM table at capacity with rapid MAC address churn" }
    },
    {
      topic: "CAM table operation",
      definition: "The CAM (Content Addressable Memory) table is the switch's brain — it maps MAC addresses to physical ports. When a frame arrives, the source MAC is learned and associated with the ingress port. Entries age out after 300 seconds (default). The CAM table has a finite size (typically 8K-128K entries), and when it's full, the switch falls back to flooding — which is exactly what a MAC flooding attack exploits.",
      keyPoints: [
        "Dynamic learning: Source MAC + ingress port + VLAN stored automatically",
        "Aging timer: Default 300 seconds — entries removed if no traffic",
        "Static entries: Manually configured, never age out, highest priority",
        "Table overflow: When full, new MACs can't be learned → flooding begins",
        "Security: Port security limits MACs per port to prevent overflow attacks"
      ],
      fiveW1H: {
        what: "The CAM table is a hardware-accelerated lookup table in every switch that stores MAC-to-port mappings. It enables microsecond forwarding decisions. Without it, every frame would be flooded to every port.",
        why: "CAM table security is critical because an attacker who overflows it effectively turns your switch into a hub, gaining visibility into all traffic on the VLAN. Port security limits prevent this attack.",
        who: "Network engineers configure port security and monitor table utilization. SOC analysts investigate CAM table anomalies. Penetration testers use macof/macchanger to test defenses.",
        when: "CAM table issues surface when: new devices join the network, port security violations trigger, table utilization exceeds 80%, or during MAC flooding attacks.",
        where: "Every managed switch maintains CAM tables. Viewed via 'show mac address-table'. Secured via 'switchport port-security' commands.",
        how: "Step 1: Monitor table utilization regularly. Step 2: Set port-security max MAC limits. Step 3: Configure sticky MACs for known devices. Step 4: Alert on rapid MAC changes. Step 5: Investigate any table overflow events as potential attacks."
      },
      visualExample: {
        type: 'list',
        title: 'CAM Table Example',
        items: ["VLAN 10 | 00:1A:2B:3C:4D:5E | Gi1/0/1 | Dynamic | Age: 120s", "VLAN 10 | AA:BB:CC:DD:EE:FF | Gi1/0/5 | Dynamic | Age: 45s", "VLAN 20 | 00:50:56:12:34:56 | Gi1/0/12 | Static | Never", "--- Table Capacity: 8192 entries ---", "--- Current Usage: 156 entries (2%) ---"]
      },
      realWorldExample: "Monitoring shows CAM table jumped from 150 to 8,000 entries in 30 seconds on access switch SW-FL3-01. Port Gi1/0/24 is generating 95% of new MACs. All are random — this is a macof attack from that port. Port security was not enabled. Emergency action: shutdown the port.",
      whyItMatters: "The CAM table is a finite resource. Understanding its limits explains why port security is mandatory, not optional, in enterprise networks.",
      frameworks: [{ name: "CIS Controls", reference: "Network infrastructure security — port security" }],
      domainIntegration: { soc: "CAM table overflow = potential MitM attack. Correlate with IDS alerts for ARP anomalies" },
      operationalContext: { shiftRelevance: "Monitor CAM table utilization as part of L2 health checks", analystAction: "Alert on rapid MAC count increase → investigate source port → shutdown if malicious", escalationTrigger: "CAM table exceeding 80% capacity with non-organic growth" }
    },
    {
      topic: "Collision and broadcast domains",
      definition: "A collision domain is a network segment where simultaneous transmissions cause collisions (only relevant with hubs). A broadcast domain is a segment where broadcast frames are delivered to all devices — bounded by routers or VLANs. Understanding broadcast domains is essential because excessive broadcasts degrade performance and can be exploited for amplification attacks.",
      keyPoints: [
        "Each switch port = separate collision domain (unlike hubs)",
        "Each VLAN = separate broadcast domain",
        "Routers/L3 switches break broadcast domains",
        "Broadcast storms can crash entire VLANs",
        "Broadcast suppression limits broadcast percentage per port"
      ],
      fiveW1H: {
        what: "Collision domains define where frame collisions can occur (hub segments). Broadcast domains define how far broadcast frames travel — every device in the same VLAN receives every broadcast. Switches eliminate collision domains; VLANs/routers control broadcast domains.",
        why: "Large broadcast domains mean more noise, more CPU on every device, and larger attack surfaces. A broadcast storm in a flat network (no VLANs) takes down every device. Proper segmentation limits blast radius.",
        who: "Network architects design broadcast domain boundaries. NOC teams troubleshoot broadcast storms. SOC analysts recognize broadcast anomalies as potential indicators.",
        when: "Broadcast domain issues appear as: high CPU on switches/endpoints, slow network performance across an entire VLAN, or during broadcast storm events (STP failure, misconfigured device).",
        where: "Measured on switch interfaces via broadcast packet counters. Controlled via VLAN segmentation, broadcast storm control, and proper STP configuration.",
        how: "Design: Limit VLANs to ~250 hosts max. Configure storm control on access ports. Monitor broadcast percentages. Investigate any sudden spikes as potential storm or attack."
      },
      visualExample: {
        type: 'comparison',
        title: 'Collision vs Broadcast Domains',
        items: ["Hub: 1 collision domain, 1 broadcast domain for ALL ports", "Switch: 1 collision domain PER PORT, 1 broadcast domain per VLAN", "Router: Breaks BOTH collision and broadcast domains", "VLAN: Creates separate broadcast domains on same switch"]
      },
      realWorldExample: "Help desk flooded with 'network slow' complaints from Building A. All 500 users are in one flat VLAN. Investigation shows a misconfigured IP phone sending 10,000 broadcast packets/second. The entire VLAN is saturated. Solution: segment into per-floor VLANs with storm control.",
      whyItMatters: "Poor broadcast domain design is a ticking time bomb. One misbehaving device can take down thousands of users if everything is in one VLAN.",
      domainIntegration: { soc: "Broadcast storms can mask attack traffic — investigate the cause, not just the symptom" },
      operationalContext: { shiftRelevance: "Network-wide slowdowns often point to broadcast domain issues before security events", analystAction: "Check broadcast counters on affected switch ports before escalating as attack", escalationTrigger: "Broadcast traffic exceeding 20% of port bandwidth sustained for >60 seconds" }
    },
    {
      topic: "Full-duplex vs half-duplex",
      definition: "Full-duplex allows simultaneous send and receive on a link — modern switches operate this way by default. Half-duplex means only one direction at a time. Duplex mismatches cause severe performance degradation that mimics network attacks.",
      keyPoints: [
        "Full-duplex: Simultaneous send/receive, no collisions, modern default",
        "Half-duplex: One direction at a time, uses CSMA/CD",
        "Duplex mismatch: Late collisions, CRC errors, throughput collapse",
        "Auto-negotiation resolves speed/duplex automatically",
        "Legacy hubs force half-duplex; switches enable full-duplex"
      ],
      fiveW1H: {
        what: "Duplex mode defines whether a network interface can send and receive simultaneously. Full-duplex doubles effective bandwidth. A 1Gbps full-duplex link provides 1Gbps in each direction.",
        why: "Duplex mismatches are one of the most common causes of mysterious network degradation. Symptoms mimic DDoS — packet loss, retransmissions, slow apps — but the cause is misconfiguration.",
        who: "Network engineers configure duplex. NOC teams troubleshoot mismatches. SOC analysts encounter duplex-related complaints that look like security incidents.",
        when: "Check duplex when you see: late collisions incrementing, CRC errors, intermittent slowness with no security correlation, or after device replacements.",
        where: "Switch port interfaces, NIC settings, router Ethernet interfaces. Verified via 'show interface' showing duplex status and error counters.",
        how: "Check 'show interface' → Look for duplex field → Check late collision counters → Verify both ends match → Set both to auto or hard-code both to full."
      },
      visualExample: {
        type: 'comparison',
        title: 'Full-Duplex vs Half-Duplex',
        items: ["Full: ◀══▶ Simultaneous bidirectional, No collisions", "Half: ◀──▶ One direction at a time, CSMA/CD required", "Mismatch: Full ◀══▶ ──▶ Half = Performance collapse"]
      },
      realWorldExample: "Finance VLAN users report 30-second page loads after printer replacement. SOC suspects DNS tunneling. 'show interface gi0/15' reveals 12,847 late collisions. Printer NIC hard-coded to half-duplex, switch auto-negotiating to full. Fix: match settings. Resolved in 2 minutes.",
      whyItMatters: "Check L1/L2 before investigating performance complaints as security incidents. A duplex mismatch will waste your entire shift if you start with packet captures.",
      frameworks: [{ name: "IEEE 802.3", reference: "Ethernet duplex standards" }],
      domainIntegration: { soc: "Duplex mismatches mimic DDoS — always check L1/L2 before escalating" },
      operationalContext: { shiftRelevance: "Performance complaints that look like attacks may be duplex mismatches", analystAction: "Check interface error counters before treating slowness as a security event", escalationTrigger: "Clean counters but performance still degraded → investigate as potential security" }
    }
  ],

  // ═══ Module 105: VLANs & Network Segmentation ═══
  105: [
    {
      topic: "Access ports vs trunk ports",
      definition: "An access port belongs to a single VLAN and strips all tagging — end devices connect here. A trunk port carries multiple VLANs using 802.1Q tags between switches. Misconfiguring these is one of the most common network security errors — putting a trunk where an access port should be gives an attacker access to every VLAN.",
      keyPoints: [
        "Access port: Single VLAN, untagged frames, for end devices",
        "Trunk port: Multiple VLANs, 802.1Q tagged frames, switch-to-switch",
        "DTP: Dynamic Trunking Protocol — auto-negotiates trunk mode (security risk)",
        "Best practice: Disable DTP, manually set port mode",
        "Unused ports: Set to access mode, assign to unused VLAN, shutdown"
      ],
      fiveW1H: {
        what: "Access ports assign a device to one VLAN. Trunk ports carry traffic for multiple VLANs between infrastructure devices using 802.1Q tags. The distinction is fundamental to network segmentation.",
        why: "A trunk port connected to a user device exposes all VLANs. Attackers use DTP to negotiate trunk mode on ports left in default configuration, gaining access to management, server, and voice VLANs.",
        who: "Network engineers configure port modes. Security teams audit port configurations. SOC analysts investigate VLAN hopping incidents.",
        when: "Port mode matters during: initial switch provisioning, new device connections, security audits, and when investigating lateral movement.",
        where: "Switch port configuration. Verified via 'show interface switchport'. Audited in configuration management databases.",
        how: "Set access: 'switchport mode access' + 'switchport access vlan X'. Set trunk: 'switchport mode trunk' + allowed VLAN list. Always: 'switchport nonegotiate' to disable DTP."
      },
      realWorldExample: "Penetration test reveals an attacker can reach the server VLAN from a conference room port. Investigation: the port was left in default 'dynamic desirable' mode. Attacker used Yersinia to send DTP frames and negotiate a trunk, gaining access to VLANs 10, 20, 30, and 99 (management).",
      whyItMatters: "Default switch port configurations are insecure. Every port must be explicitly configured as access or trunk — never left in dynamic mode.",
      frameworks: [{ name: "CIS Controls", reference: "Network segmentation and port security" }],
      domainIntegration: { soc: "VLAN hopping via trunk negotiation is a real attack vector — audit all port configurations" },
      operationalContext: { shiftRelevance: "New device connections must be verified against port mode configuration", analystAction: "Verify port mode on suspicious ports: 'show interface gi1/0/X switchport'", escalationTrigger: "Port in trunk or dynamic mode connected to non-infrastructure device" }
    },
    {
      topic: "802.1Q tagging",
      definition: "802.1Q is the IEEE standard for VLAN tagging. It inserts a 4-byte tag into Ethernet frames containing the VLAN ID (1-4094) and priority bits. Trunk links use 802.1Q to carry multiple VLANs. The native VLAN sends frames untagged — which is why it's a security concern.",
      keyPoints: [
        "4-byte tag inserted after source MAC: TPID (0x8100) + TCI",
        "VLAN ID: 12 bits, supporting VLANs 1-4094",
        "Priority bits (CoS): 3 bits for QoS classification",
        "Native VLAN: Sent untagged on trunk — must be secured",
        "Double-tagging attack exploits native VLAN misconfiguration"
      ],
      fiveW1H: {
        what: "802.1Q adds a 4-byte tag to Ethernet frames identifying which VLAN the frame belongs to. This tag is inserted between the source MAC and EtherType fields. Trunk links rely on this tagging to multiplex multiple VLANs over a single physical link.",
        why: "Without 802.1Q, you'd need a separate physical cable for each VLAN between switches. Tagging enables logical segmentation over shared infrastructure. Understanding the tag format helps you read packet captures and spot VLAN hopping attempts.",
        who: "Network engineers configure trunk links and VLAN tagging. Packet analysts examine 802.1Q tags in captures. Security engineers audit native VLAN configuration.",
        when: "802.1Q is relevant whenever traffic crosses switch-to-switch links, in packet capture analysis, and during VLAN hopping investigation.",
        where: "Trunk links between switches, router-on-a-stick subinterfaces, wireless controller to switch connections. Visible in packet captures as 0x8100 EtherType.",
        how: "Configure trunk: 'switchport trunk encapsulation dot1q'. Verify: 'show interface trunk'. In Wireshark: filter 'vlan' to see tagged frames. Secure: change native VLAN, tag native VLAN ('vlan dot1q tag native')."
      },
      realWorldExample: "Packet capture on trunk link shows frames with VLAN ID 99 (management) being sent untagged. This means any device on the native VLAN can receive management traffic. Hardening: change native VLAN to unused VLAN 999, enable 'vlan dot1q tag native'.",
      whyItMatters: "802.1Q is the foundation of VLAN segmentation. If you can't read VLAN tags in a packet capture, you can't verify that segmentation is working correctly.",
      frameworks: [{ name: "IEEE 802.1Q", reference: "Virtual bridged LANs — VLAN tagging standard" }],
      domainIntegration: { soc: "VLAN tags in packet captures verify traffic is properly segmented during incident analysis" },
      operationalContext: { shiftRelevance: "VLAN tag verification is essential during lateral movement investigations", analystAction: "Use Wireshark VLAN filter to verify traffic segmentation in captures" }
    },
    {
      topic: "Native VLAN security",
      definition: "The native VLAN carries untagged traffic on 802.1Q trunk links. By default this is VLAN 1 — the same VLAN used for management traffic. Attackers exploit this through VLAN hopping attacks: crafting double-tagged frames that traverse trunks and reach VLANs they shouldn't access.",
      keyPoints: [
        "Default native VLAN is VLAN 1 — must be changed",
        "Double-tagging attack: Outer tag stripped, inner tag forwarded to target VLAN",
        "Fix: Change native VLAN to unused VLAN, tag it explicitly",
        "Never put user data on the native VLAN",
        "Match native VLAN on both ends of every trunk"
      ],
      fiveW1H: {
        what: "The native VLAN is the default VLAN for untagged frames on trunk links. Frames in the native VLAN cross trunks without 802.1Q tags. This creates a security gap because double-tagged frames can hop across VLANs.",
        why: "VLAN hopping via double-tagging is a real attack. An attacker sends a frame with two 802.1Q tags: the switch strips the outer (native VLAN) tag and forwards the inner tag, delivering the frame to a VLAN the attacker has no access to.",
        who: "Network engineers harden native VLAN config. Penetration testers exploit default native VLAN settings. SOC analysts investigate cross-VLAN traffic anomalies.",
        when: "Native VLAN must be secured during: initial switch deployment, trunk link creation, security audits, and when cross-VLAN traffic appears unexpectedly.",
        where: "All trunk links between switches. Configured per trunk interface. Verified via 'show interface trunk' showing native VLAN per trunk.",
        how: "Step 1: Create unused VLAN (e.g., 999). Step 2: Set as native: 'switchport trunk native vlan 999'. Step 3: Tag native VLAN: 'vlan dot1q tag native'. Step 4: Ensure no user devices use VLAN 999. Step 5: Verify both trunk ends match."
      },
      realWorldExample: "Security audit reveals all 47 trunk links using default native VLAN 1. VLAN 1 is also the management VLAN with switch/router access. A double-tagging attack from any access port could potentially reach management interfaces. Remediation: changed native VLAN to 999 on all trunks, moved management to VLAN 99 with ACLs.",
      whyItMatters: "Native VLAN misconfiguration is one of the most common and most dangerous network security weaknesses. It's checked in every penetration test.",
      frameworks: [{ name: "CIS Benchmark", reference: "Cisco IOS hardening — native VLAN configuration" }],
      domainIntegration: { soc: "Cross-VLAN traffic without routing may indicate VLAN hopping via native VLAN exploit" },
      operationalContext: { shiftRelevance: "Unexpected traffic between VLANs warrants native VLAN configuration check", analystAction: "Verify native VLAN is not VLAN 1 on all trunk links", escalationTrigger: "Untagged management traffic on trunk links using default VLAN 1" }
    },
    {
      topic: "VLAN design best practices",
      definition: "Proper VLAN design separates traffic by function, security level, and compliance requirements. A well-designed VLAN architecture limits blast radius during security incidents, simplifies access control, and improves performance by containing broadcast domains.",
      keyPoints: [
        "Separate VLANs: Management, user data, voice, IoT, guests, servers",
        "Limit VLAN size to ~250 hosts to control broadcast traffic",
        "Use private VLANs for DMZ and shared service isolation",
        "Document VLAN-to-subnet mapping and maintain in CMDB",
        "Prune VLANs on trunks — only allow needed VLANs per link"
      ],
      fiveW1H: {
        what: "VLAN design is the architecture of Layer 2 segmentation. Good design creates logical boundaries that align with security zones, business functions, and compliance requirements. Each VLAN maps to a subnet and has specific ACLs at the L3 boundary.",
        why: "Without proper VLAN design, a compromised device has direct Layer 2 access to every other device on the network. Segmentation limits lateral movement, contains broadcast storms, and enables targeted monitoring.",
        who: "Network architects design VLAN topology. Security teams define segmentation requirements. Change management reviews VLAN modifications.",
        when: "VLAN design is reviewed during: new site deployments, network expansions, security assessments, and post-incident reviews when lateral movement occurred.",
        where: "Documented in network design documents, CMDB, and configuration management. Implemented on all switches and verified via 'show vlan brief'.",
        how: "Define security zones → Map to VLANs → Assign subnets → Configure inter-VLAN ACLs → Prune trunk allowed lists → Document and verify."
      },
      realWorldExample: "Post-breach review reveals the attacker moved laterally from a compromised workstation to the database server because both were in the same VLAN (no segmentation). Redesign: separate VLANs for user workstations, servers, management, and IoT with inter-VLAN ACLs.",
      whyItMatters: "VLAN design is your first line of defense against lateral movement. Poor design = no segmentation = attacker has access to everything from a single compromised device.",
      domainIntegration: { soc: "VLAN boundaries determine investigation scope during lateral movement analysis", grc: "PCI-DSS requires network segmentation between cardholder data and other systems" },
      operationalContext: { shiftRelevance: "Understanding VLAN topology is essential for determining alert context and affected scope", analystAction: "Reference VLAN map when investigating alerts to determine potential blast radius" }
    },
    {
      topic: "DTP and VTP fundamentals",
      definition: "DTP (Dynamic Trunking Protocol) automatically negotiates trunk links between Cisco switches. VTP (VLAN Trunking Protocol) synchronizes VLAN databases across switches. Both are convenience features with significant security implications — DTP enables VLAN hopping attacks, and VTP misconfiguration can delete all VLANs network-wide.",
      keyPoints: [
        "DTP: Auto-negotiates trunk mode — must be disabled on access ports",
        "VTP Server mode: Changes propagate to all switches in domain",
        "VTP Client mode: Receives changes but can't modify VLANs locally",
        "VTP Transparent: Forwards VTP but doesn't participate — safest",
        "VTP pruning: Automatically limits VLAN traffic to needed trunks"
      ],
      fiveW1H: {
        what: "DTP negotiates trunk/access mode between switch ports. VTP propagates VLAN configuration changes across all switches in a VTP domain. Both reduce manual configuration but introduce serious security and stability risks.",
        why: "DTP is the attack vector for VLAN hopping — an attacker on a default port can negotiate a trunk and access all VLANs. VTP can cascade a configuration error across every switch in the network if a rogue switch with higher revision number is connected.",
        who: "Network engineers configure DTP/VTP during switch deployment. Security auditors verify DTP is disabled on access ports. Incident responders investigate VTP-related outages.",
        when: "DTP must be disabled during initial port provisioning. VTP domain changes require change management approval. VTP revision number must be verified before connecting any switch.",
        where: "DTP: per-port configuration. VTP: global switch configuration. Verified via 'show dtp interface' and 'show vtp status'.",
        how: "Disable DTP: 'switchport nonegotiate' on all access ports. VTP: use Transparent mode or VTP version 3 with password. Always verify VTP revision before connecting new switches."
      },
      realWorldExample: "New switch connected to production network had VTP revision 500 (from lab testing) with zero VLANs configured. VTP synced this empty database across all 30 production switches, deleting all VLANs. 2,000 users lost connectivity. Recovery required console access to every switch.",
      whyItMatters: "DTP and VTP are the most dangerous default features on Cisco switches. A single misconfiguration can enable VLAN hopping or delete your entire VLAN infrastructure.",
      frameworks: [{ name: "CIS Benchmark", reference: "Cisco switch hardening — DTP and VTP controls" }],
      domainIntegration: { soc: "DTP-enabled ports are VLAN hopping attack vectors — audit as high-priority finding" },
      operationalContext: { shiftRelevance: "Mass connectivity loss may be VTP-related — check 'show vtp status' first", analystAction: "Verify DTP disabled on all access ports during security assessments", escalationTrigger: "VTP revision number change detected or DTP negotiation on access port" }
    }
  ],

  // ═══ Module 106: Inter-VLAN Routing ═══
  106: [
    {
      topic: "Layer 3 switch routing",
      definition: "Layer 3 switches combine switch forwarding speed with router functionality. They route traffic between VLANs using SVIs (Switch Virtual Interfaces) in hardware at wire speed, eliminating the bottleneck of external routers. Most enterprise inter-VLAN routing uses L3 switches.",
      keyPoints: [
        "SVI: Virtual interface representing a VLAN — assigned an IP address",
        "Hardware routing: L3 switches route in ASIC, not CPU — wire speed",
        "ip routing: Must be enabled globally for L3 forwarding",
        "DHCP relay: L3 switch forwards DHCP requests across VLANs",
        "L3 EtherChannel: Aggregates links with routing capability"
      ],
      fiveW1H: {
        what: "Layer 3 switches perform both switching (Layer 2 forwarding within VLANs) and routing (Layer 3 forwarding between VLANs) in hardware. SVIs act as the default gateway for each VLAN.",
        why: "Without L3 switching, inter-VLAN traffic would bottleneck through an external router (router-on-a-stick). L3 switches route at wire speed, handling thousands of inter-VLAN flows simultaneously.",
        who: "Network engineers configure SVIs and routing policies. Security teams define inter-VLAN ACLs applied on SVIs. NOC monitors SVI status and routing tables.",
        when: "L3 switching is configured during: network design, VLAN creation, and when implementing inter-VLAN security policies.",
        where: "Distribution and core layer switches. Configured with 'interface vlan X' and 'ip routing'. Verified via 'show ip route' and 'show ip interface brief'.",
        how: "Create SVI: 'interface vlan 10' → assign IP → 'no shutdown'. Enable routing: 'ip routing'. Apply ACLs to SVIs for inter-VLAN security. Configure DHCP relay: 'ip helper-address'."
      },
      realWorldExample: "New VLAN 50 created for IoT devices but users report no connectivity. Troubleshooting reveals SVI for VLAN 50 was not created on the L3 switch — no default gateway exists. Created 'interface vlan 50' with IP and enabled DHCP relay.",
      whyItMatters: "L3 switches are the routing backbone of enterprise LANs. Understanding SVI configuration is essential for both connectivity troubleshooting and security policy implementation.",
      domainIntegration: { soc: "Inter-VLAN ACLs on SVIs control lateral movement — verify these during incident response" },
      operationalContext: { shiftRelevance: "VLAN connectivity issues often point to SVI misconfiguration, not security events", analystAction: "Check SVI status and routing table when investigating inter-VLAN communication failures" }
    },
    {
      topic: "Subinterfaces and SVI",
      definition: "Subinterfaces are logical divisions of a physical router interface, each assigned to a different VLAN. Used in router-on-a-stick configurations. SVIs (Switch Virtual Interfaces) serve the same purpose on L3 switches but with hardware-speed routing.",
      keyPoints: [
        "Subinterface: Router's logical interface for a VLAN (e.g., Gi0/0.10)",
        "Encapsulation: 'encapsulation dot1q <vlan-id>' on each subinterface",
        "SVI advantage: Routes in hardware ASIC vs router CPU",
        "Router-on-a-stick: Legacy design, single physical link bottleneck",
        "SVI replaces subinterfaces in modern enterprise networks"
      ],
      fiveW1H: {
        what: "Subinterfaces divide a physical router interface into logical interfaces, each handling a specific VLAN. SVIs do the same on L3 switches but in hardware. Both provide default gateways for VLANs.",
        why: "Router-on-a-stick uses subinterfaces when a dedicated L3 switch isn't available. It works but creates a bandwidth bottleneck. SVIs on L3 switches eliminate this bottleneck with ASIC-based routing.",
        who: "Network engineers configure routing between VLANs. Troubleshooting teams verify subinterface/SVI status during outages.",
        when: "Subinterfaces are used in small/branch networks. SVIs are used in enterprise distribution/core switches. Both require proper VLAN-to-subnet mapping.",
        where: "Subinterfaces: on router physical interfaces. SVIs: on L3 switch global config. Both map to VLANs and provide default gateway services.",
        how: "Subinterface: 'interface gi0/0.10' → 'encapsulation dot1q 10' → assign IP. SVI: 'interface vlan 10' → assign IP → ensure 'ip routing' enabled."
      },
      realWorldExample: "Branch office using router-on-a-stick for 5 VLANs reports slow inter-VLAN traffic. The single Gi0/0 link is saturated. Solution: upgrade to L3 switch with SVIs, providing wire-speed routing across all VLANs.",
      whyItMatters: "Understanding both approaches helps you troubleshoot routing issues in different network designs — from small branches to enterprise cores.",
      operationalContext: { shiftRelevance: "Slow inter-VLAN traffic may be router bottleneck, not security issue", analystAction: "Check whether inter-VLAN routing uses router-on-a-stick (potential bottleneck) or L3 switch (wire speed)" }
    },
    {
      topic: "Inter-VLAN ACLs",
      definition: "ACLs applied on SVI or subinterfaces control which VLANs can communicate with each other. This is the enforcement point for network segmentation policy — without ACLs, VLANs can route freely, defeating the purpose of segmentation.",
      keyPoints: [
        "Applied on SVI: Controls traffic entering/leaving the VLAN at L3",
        "Implicit deny: Last line of every ACL blocks everything not explicitly permitted",
        "Direction matters: 'in' = entering SVI from VLAN, 'out' = leaving SVI to VLAN",
        "Named ACLs: Easier to read and modify than numbered ACLs",
        "Log keyword: Enables logging of matched traffic for security monitoring"
      ],
      fiveW1H: {
        what: "Inter-VLAN ACLs are access control lists applied to Layer 3 interfaces (SVIs) that filter traffic between VLANs. They define which source/destination IP pairs, ports, and protocols are permitted or denied across VLAN boundaries.",
        why: "Without ACLs on SVIs, creating VLANs only segments Layer 2 — Layer 3 routing still connects everything. ACLs enforce the 'least privilege' principle at the network layer, preventing lateral movement.",
        who: "Security engineers define ACL policy. Network engineers implement and maintain ACLs. SOC analysts use ACL logs for alert context during investigations.",
        when: "ACLs are applied during: VLAN creation, security policy implementation, post-incident hardening, and compliance audits.",
        where: "Applied to SVIs on L3 switches or subinterfaces on routers. Verified via 'show ip access-lists' and 'show ip interface' for ACL assignments.",
        how: "Define policy → Create named ACL → Apply to SVI (in/out direction) → Test connectivity → Monitor ACL hit counts → Add 'log' keyword for security-relevant rules."
      },
      realWorldExample: "PCI-DSS audit fails because the payment processing VLAN can freely communicate with the employee workstation VLAN. Implemented ACL on SVI VLAN 100 permitting only HTTPS from payment servers to payment gateway, denying all else with logging.",
      whyItMatters: "VLANs without ACLs are like rooms with open doors — they look separate but anyone can walk between them. ACLs are the locks.",
      frameworks: [{ name: "PCI-DSS", reference: "Requirement 1 — network segmentation controls" }],
      domainIntegration: { soc: "ACL deny logs are key evidence in lateral movement investigations", grc: "PCI-DSS, HIPAA require documented network segmentation with enforcement" },
      operationalContext: { shiftRelevance: "ACL deny hits in logs may indicate lateral movement attempts", analystAction: "Review ACL logs for denied inter-VLAN traffic during incident investigation", escalationTrigger: "Multiple ACL deny hits from same source attempting access to restricted VLAN" }
    },
    {
      topic: "Default gateway design",
      definition: "The default gateway is the IP address devices use to reach destinations outside their subnet. In enterprise networks, this is typically an SVI on an L3 switch. Redundancy protocols like HSRP/VRRP ensure the gateway stays available even if a switch fails.",
      keyPoints: [
        "Default gateway = SVI IP address for the VLAN",
        "HSRP/VRRP: Virtual gateway IP shared between two L3 switches",
        "Single point of failure: One L3 switch = gateway outage if it fails",
        "DHCP distributes default gateway to clients automatically",
        "Gateway must be reachable for any inter-VLAN or internet communication"
      ],
      fiveW1H: {
        what: "The default gateway is the next-hop router for all traffic leaving a subnet. In enterprise LANs, it's the SVI IP on the distribution L3 switch. FHRP protocols (HSRP, VRRP, GLBP) provide gateway redundancy.",
        why: "If the default gateway fails, the entire VLAN loses connectivity to everything outside its subnet — including internet, servers, and other VLANs. Gateway redundancy is critical for business continuity.",
        who: "Network engineers design gateway redundancy. NOC monitors gateway health. Help desk receives all complaints when gateway fails.",
        when: "Gateway design is critical during: network architecture planning, L3 switch deployment, and disaster recovery planning.",
        where: "Configured on L3 switches as SVI addresses. Distributed via DHCP option 3. Verified on clients via 'ipconfig /all' or 'ip route'.",
        how: "Primary: Configure SVI with IP. Redundancy: Configure HSRP/VRRP on both L3 switches sharing a virtual IP. DHCP: Set virtual IP as default gateway in DHCP scope."
      },
      realWorldExample: "Entire floor loses internet but can ping local devices. Default gateway L3 switch had a power supply failure. No HSRP configured. 200 users down for 45 minutes until hardware replaced. Post-incident: deployed HSRP on all distribution switches.",
      whyItMatters: "The default gateway is the single most critical configuration for client connectivity. Understanding gateway design helps you quickly isolate connectivity issues.",
      operationalContext: { shiftRelevance: "Mass connectivity complaints often point to gateway failure — check gateway reachability first", analystAction: "Ping default gateway from affected device as first troubleshooting step" }
    },
    {
      topic: "Routing table inspection",
      definition: "The routing table shows all known network destinations and how to reach them. Reading it quickly is a critical skill for both network troubleshooting and security investigation — it tells you exactly where traffic will go and whether unexpected routes exist.",
      keyPoints: [
        "Connected routes (C): Directly attached networks",
        "Static routes (S): Manually configured by admin",
        "OSPF routes (O): Learned via OSPF protocol",
        "Default route: 0.0.0.0/0 — gateway of last resort",
        "Administrative distance: Determines route preference (lower = preferred)"
      ],
      fiveW1H: {
        what: "The routing table is the network device's map of all reachable destinations. Each entry shows: destination network, next-hop address, outgoing interface, route source (connected/static/OSPF), and metric. 'show ip route' displays it.",
        why: "During security investigations, the routing table reveals where traffic actually goes — which may differ from where you expect. Rogue routes can redirect traffic through attacker-controlled paths.",
        who: "Network engineers maintain routing tables. SOC analysts check routing during traffic analysis. Auditors verify routing matches documented architecture.",
        when: "Check routing table when: traffic takes unexpected paths, blackhole routes cause connectivity loss, or investigating potential route injection attacks.",
        where: "Every L3 device: routers, L3 switches, firewalls. Viewed via 'show ip route'. Specific lookup: 'show ip route <destination>'.",
        how: "Read entry: 'O 10.20.0.0/24 [110/20] via 10.1.1.2, Gi0/1' → OSPF-learned, AD 110, metric 20, next-hop 10.1.1.2 via Gi0/1. Check for: unexpected routes, missing routes, incorrect next-hops."
      },
      realWorldExample: "Traffic from VLAN 10 to the internet is taking a slow WAN link instead of the primary ISP. 'show ip route 0.0.0.0' reveals a static default route pointing to the backup WAN (AD 1) that was added during maintenance and never removed, overriding the OSPF default (AD 110).",
      whyItMatters: "The routing table is truth — it shows exactly where traffic will go regardless of what the documentation says. Learn to read it quickly.",
      domainIntegration: { soc: "Unexpected routes may indicate route injection or MitM — compare routing table to baseline" },
      operationalContext: { shiftRelevance: "Traffic path anomalies require routing table verification", analystAction: "Compare current routing table against documented baseline during investigations" }
    }
  ],

  // ═══ Module 107: Spanning Tree Protocol ═══
  107: [
    {
      topic: "STP operation and port states",
      definition: "STP (Spanning Tree Protocol) prevents Layer 2 loops by blocking redundant links. Ports transition through states: Blocking → Listening → Learning → Forwarding. Only forwarding ports send/receive data. This process takes 30-50 seconds by default, which is why RSTP was developed.",
      keyPoints: [
        "Blocking: Receives BPDUs only, no data forwarding",
        "Listening: Participates in election, no MAC learning",
        "Learning: Populates MAC table but doesn't forward data",
        "Forwarding: Full operation — sends and receives data",
        "Convergence: 30-50 seconds (STP) vs <6 seconds (RSTP)"
      ],
      fiveW1H: {
        what: "STP creates a loop-free logical topology from a physically redundant network. It elects a root bridge, calculates shortest paths, and blocks redundant links. Each port enters one of five states based on its role.",
        why: "Without STP, redundant links create broadcast storms that crash the network in seconds. STP's 30-50 second convergence time means users lose connectivity during topology changes — which is why RSTP is preferred.",
        who: "Network engineers design STP topology and tune parameters. NOC monitors STP state changes. SOC analysts recognize STP attacks (BPDU manipulation).",
        when: "STP is active on every switch by default. Topology changes occur when: links fail, new switches connect, or an attacker sends crafted BPDUs.",
        where: "All Layer 2 switches running STP/RSTP. Monitored via 'show spanning-tree'. BPDU activity visible on trunk interfaces.",
        how: "Verify root bridge: 'show spanning-tree root'. Check port states: 'show spanning-tree interface'. Protect: enable BPDU guard on access ports, root guard on distribution ports."
      },
      realWorldExample: "Network outage: all users in Building B lose connectivity. 'show spanning-tree' reveals a new switch connected by a user has become the root bridge (lowest priority by accident), causing sub-optimal path calculation. Fix: set root bridge priority explicitly on core switches.",
      whyItMatters: "STP runs silently until something goes wrong — then it causes catastrophic outages. Understanding port states and root bridge election helps you diagnose Layer 2 instability quickly.",
      frameworks: [{ name: "IEEE 802.1D", reference: "Spanning Tree Protocol specification" }],
      operationalContext: { shiftRelevance: "Intermittent connectivity across VLANs may indicate STP reconvergence", analystAction: "Check 'show spanning-tree' for topology change counters and root bridge identity" }
    },
    {
      topic: "Root bridge election",
      definition: "The root bridge is the switch at the center of the STP topology — all traffic flows through it. Election is based on bridge priority (default 32768) + MAC address. The switch with the lowest value wins. Controlling which switch becomes root is critical for optimal traffic flow and security.",
      keyPoints: [
        "Bridge ID: Priority (0-65535) + System MAC address",
        "Lowest bridge ID wins root election",
        "Default priority: 32768 — all switches start equal",
        "Best practice: Set core switches to priority 4096 (primary) and 8192 (secondary)",
        "Root guard: Prevents unauthorized switches from becoming root"
      ],
      fiveW1H: {
        what: "Root bridge election determines the center of the spanning tree. BPDUs carry bridge IDs, and the switch with the lowest bridge ID becomes root. All other switches calculate their best path to the root.",
        why: "If an unauthorized switch becomes root (lower priority or MAC), all traffic reroutes through it — causing performance issues or enabling MitM attacks. Controlling root election is both a performance and security requirement.",
        who: "Network architects designate root bridges during design. Security teams verify root bridge identity. Attackers may attempt root bridge takeover.",
        when: "Root election happens during: initial network startup, topology changes, new switch additions, or BPDU-based attacks.",
        where: "Core/distribution switches should be root. Verified via 'show spanning-tree root'. Protected with root guard on downstream ports.",
        how: "Set primary root: 'spanning-tree vlan 1-4094 priority 4096'. Set secondary: priority 8192. Enable root guard on ports facing access layer. Monitor for root bridge changes."
      },
      realWorldExample: "Attacker connects a laptop running Yersinia to a conference room port, sending BPDUs with priority 0. The laptop becomes root bridge, all traffic reroutes through it, enabling packet capture of inter-switch traffic. Prevention: BPDU guard on all access ports.",
      whyItMatters: "Root bridge placement determines traffic flow efficiency and security. An attacker who controls the root bridge controls all Layer 2 traffic paths.",
      domainIntegration: { soc: "Unexpected root bridge change may indicate attack — treat as high-priority alert" },
      operationalContext: { shiftRelevance: "Root bridge changes cause topology reconvergence — impacts all VLANs simultaneously", analystAction: "Verify root bridge identity matches documented design after any L2 instability", escalationTrigger: "Root bridge identity changed to unknown switch" }
    },
    {
      topic: "RSTP improvements",
      definition: "RSTP (Rapid Spanning Tree Protocol, 802.1w) reduces convergence from 30-50 seconds to under 6 seconds. It introduces new port roles (alternate, backup) and uses proposal/agreement mechanism for rapid transitions instead of timer-based state changes.",
      keyPoints: [
        "Convergence: <6 seconds vs 30-50 seconds (classic STP)",
        "New roles: Alternate port (backup root path), Backup port (backup designated)",
        "Proposal/agreement: Active negotiation replaces passive timers",
        "Edge ports: Immediately transition to forwarding (like PortFast)",
        "Backward compatible with classic STP (falls back to slow timers)"
      ],
      fiveW1H: {
        what: "RSTP (802.1w) is the evolution of STP that achieves sub-second convergence through active topology negotiation. Instead of waiting through timer-based states, switches actively communicate to agree on port roles.",
        why: "30-50 seconds of convergence is unacceptable in modern networks — users lose VoIP calls, applications timeout, and security monitoring has blind spots. RSTP's rapid convergence minimizes these disruptions.",
        who: "Network engineers migrate from STP to RSTP. All modern switches support RSTP. MST (802.1s) extends RSTP for multi-VLAN environments.",
        when: "RSTP activates during any topology change: link failure, new connection, switch reboot. Edge ports transition immediately on link-up.",
        where: "Configured globally: 'spanning-tree mode rapid-pvst'. Verified via 'show spanning-tree' showing 'ieee' (RSTP) protocol.",
        how: "Enable: 'spanning-tree mode rapid-pvst'. Configure edge ports: 'spanning-tree portfast edge'. Verify: 'show spanning-tree summary'. All modern deployments should use RSTP, not classic STP."
      },
      realWorldExample: "VoIP calls dropping during network changes. Classic STP convergence takes 30 seconds per topology change. Migration to RSTP reduced convergence to 2 seconds — call drops eliminated. Edge port configuration on all access ports provides instant connectivity for endpoints.",
      whyItMatters: "RSTP is the standard for modern networks. If you're still running classic STP, convergence delays are causing user-visible outages on every topology change.",
      frameworks: [{ name: "IEEE 802.1w", reference: "Rapid Spanning Tree Protocol" }],
      operationalContext: { shiftRelevance: "Brief connectivity interruptions may be RSTP convergence — check topology change counters", analystAction: "Verify RSTP mode is enabled if experiencing brief L2 outages during changes" }
    },
    {
      topic: "STP attack vectors",
      definition: "STP can be exploited by attackers who send crafted BPDUs to manipulate the spanning tree topology. Attacks include root bridge takeover, BPDU flooding to cause instability, and topology change notification flooding. Protection requires BPDU guard, root guard, and loop guard.",
      keyPoints: [
        "Root bridge takeover: Attacker sends BPDUs with lower priority",
        "BPDU flood: Overwhelms switches with topology changes",
        "Tools: Yersinia, Scapy — easily craft and send BPDUs",
        "BPDU guard: Shuts down access port if BPDU received",
        "Root guard: Prevents port from becoming root port"
      ],
      fiveW1H: {
        what: "STP attacks manipulate the spanning tree protocol to redirect traffic, cause outages, or enable eavesdropping. The most common is root bridge takeover — an attacker sends superior BPDUs to become root, routing all traffic through their device.",
        why: "STP was designed for reliability, not security — it trusts all BPDUs. An attacker on a single access port can restructure the entire Layer 2 topology, affecting every switch and VLAN in the network.",
        who: "Penetration testers exploit STP weaknesses. SOC analysts detect BPDU anomalies. Network engineers implement STP protection mechanisms.",
        when: "STP attacks are attempted during: internal penetration tests, lateral movement after initial compromise, or by insider threats with physical network access.",
        where: "Any switch port where an attacker can connect — especially conference rooms, lobbies, and unsecured areas. Detected on switch logs and STP event notifications.",
        how: "Protect access ports: 'spanning-tree bpduguard enable'. Protect uplinks: 'spanning-tree guard root'. Global: 'spanning-tree portfast bpduguard default'. Monitor: log STP topology change events to SIEM."
      },
      realWorldExample: "During internal pentest, tester connects to a conference room port and runs Yersinia with STP root claim attack. Within 3 seconds, their laptop becomes root bridge. All inter-switch traffic now flows through the tester's laptop. Prevention: BPDU guard would have shut the port immediately.",
      whyItMatters: "STP protection is not optional — it's a mandatory security control for every access port in the enterprise. Without it, one rogue device can compromise all Layer 2 traffic.",
      domainIntegration: { soc: "BPDU guard violation alerts should be treated as potential attack indicators" },
      operationalContext: { shiftRelevance: "BPDU guard violation = potential attacker on access port — investigate immediately", analystAction: "Check switch logs for err-disabled ports due to BPDU guard violations", escalationTrigger: "Multiple BPDU guard violations from same area or time window" }
    },
    {
      topic: "Best practices for STP design",
      definition: "STP design best practices ensure a stable, secure, and performant Layer 2 infrastructure. This includes deterministic root bridge placement, edge port configuration, protection mechanisms, and proper VLAN-to-instance mapping.",
      keyPoints: [
        "Designate root bridge explicitly — never leave to election",
        "Enable RSTP (rapid-pvst) for fast convergence",
        "BPDU guard on all access ports, root guard on distribution downlinks",
        "PortFast/edge on access ports for instant connectivity",
        "Monitor STP topology changes in SIEM for anomaly detection"
      ],
      fiveW1H: {
        what: "STP design best practices are a set of configuration standards that ensure spanning tree operates predictably, converges quickly, and resists attacks. They cover root bridge placement, protection features, and monitoring.",
        why: "Default STP configuration is inherently insecure and slow. Without explicit design, any switch can become root, any port can receive BPDUs, and convergence takes 30+ seconds. Best practices eliminate these risks.",
        who: "Network architects define STP design standards. Engineers implement during deployment. Security auditors verify compliance.",
        when: "STP design is implemented during: initial network deployment, switch additions, security hardening projects, and post-incident reviews.",
        where: "All switches in the network. Documented in network design standards. Verified via 'show spanning-tree summary' and configuration audits.",
        how: "1. Set core switches as root (pri 4096/8192). 2. Enable rapid-pvst. 3. BPDU guard on access ports. 4. Root guard on distribution uplinks. 5. PortFast edge on access. 6. Send STP events to SIEM."
      },
      realWorldExample: "New branch office deployment checklist: RSTP enabled, core switch set as root (priority 4096), all 48 access ports configured with PortFast edge + BPDU guard, uplinks to distribution with root guard. STP topology change notifications forwarded to SIEM. Zero STP-related incidents in 2 years.",
      whyItMatters: "Following STP best practices prevents both accidental outages (misconfigured switch) and deliberate attacks (BPDU manipulation). It's a core infrastructure security requirement.",
      operationalContext: { shiftRelevance: "STP best practices reduce false alarms and prevent legitimate outages", analystAction: "Verify STP protection features during any Layer 2 security assessment" }
    }
  ],

  // ═══ Module 108: Static & Dynamic Routing ═══
  108: [
    {
      topic: "Static route configuration",
      definition: "Static routes are manually configured paths in the routing table. They're used for: default routes, stub networks, and specific traffic engineering. Static routes have administrative distance 1 (most trusted after connected routes) and never change unless manually modified.",
      keyPoints: [
        "Syntax: 'ip route <network> <mask> <next-hop or exit-interface>'",
        "Administrative distance: 1 (preferred over all dynamic protocols)",
        "Floating static: Higher AD used as backup for dynamic routes",
        "Default route: 'ip route 0.0.0.0 0.0.0.0 <next-hop>' — gateway of last resort",
        "Static routes don't adapt to topology changes — manual update required"
      ],
      fiveW1H: {
        what: "Static routes are fixed entries in the routing table configured by an administrator. They specify: destination network, subnet mask, and next-hop IP or exit interface. They're simple, predictable, and have no protocol overhead.",
        why: "Static routes are appropriate for simple, stable topologies and specific traffic engineering needs. However, they don't adapt to failures — if the next-hop goes down, the route stays in the table, creating a black hole.",
        who: "Network engineers configure and maintain static routes. Change management tracks route changes. NOC monitors route reachability.",
        when: "Use static routes for: default routes to ISP, stub networks with single exit, backup paths (floating static), and specific security requirements.",
        where: "Configured on routers and L3 switches. Viewed via 'show ip route static'. Applied per-VRF if using VRF segmentation.",
        how: "Configure: 'ip route 10.20.0.0 255.255.255.0 10.1.1.2'. Verify: 'show ip route 10.20.0.0'. Floating: 'ip route 0.0.0.0 0.0.0.0 10.2.2.1 200' (AD 200 as backup)."
      },
      realWorldExample: "Static default route pointing to primary ISP (10.1.1.1, AD 1). Floating static default to backup ISP (10.2.2.1, AD 200). When primary fails, OSPF withdraws the route, floating static activates. When primary recovers, static (AD 1) resumes automatically.",
      whyItMatters: "Static routes are the simplest routing mechanism but also the most brittle. Understanding when to use them and when to prefer dynamic routing is fundamental.",
      operationalContext: { shiftRelevance: "Stale static routes pointing to failed next-hops cause traffic black holes", analystAction: "Verify static route next-hops are reachable when investigating routing issues" }
    },
    {
      topic: "Default routes and gateway of last resort",
      definition: "A default route (0.0.0.0/0) is the catch-all destination for traffic that doesn't match any specific route. It defines the gateway of last resort — where traffic goes when the router doesn't know the destination. Every enterprise router needs a default route pointing toward the internet.",
      keyPoints: [
        "0.0.0.0/0: Matches everything — used when no specific route exists",
        "Gateway of last resort: The next-hop for the default route",
        "Propagation: Can be distributed via OSPF as 'default-information originate'",
        "Multiple defaults: Load balancing or failover between ISPs",
        "Missing default = no internet access for entire site"
      ],
      fiveW1H: {
        what: "The default route (0.0.0.0/0) tells a router where to send traffic when it doesn't have a specific route for the destination. The gateway of last resort is the next-hop IP for this default route — typically the ISP edge router.",
        why: "Without a default route, internal routers would need explicit routes for every internet destination (millions). The default route simplifies routing by saying 'everything else goes HERE.'",
        who: "Network engineers configure default routes on edge and distribution routers. ISP provides the next-hop. NOC monitors default route availability.",
        when: "Default routes are configured during: initial router deployment, ISP circuit provisioning, and failover design. Missing default routes cause immediate internet outage.",
        where: "Edge routers, branch routers, and any device that needs internet access. Verified via 'show ip route' looking for 'Gateway of last resort'.",
        how: "Static: 'ip route 0.0.0.0 0.0.0.0 <ISP-next-hop>'. OSPF: 'default-information originate' on edge router. Verify: 'show ip route 0.0.0.0' shows gateway of last resort."
      },
      realWorldExample: "Entire office loses internet after network migration. All internal routing works perfectly. Investigation: 'show ip route' on edge router shows 'Gateway of last resort is not set.' The default static route was not migrated to the new configuration. Added the route — internet restored in 30 seconds.",
      whyItMatters: "The default route is the single most important route in any network. If it's wrong or missing, nothing reaches the internet.",
      operationalContext: { shiftRelevance: "Complete internet outage with working internal connectivity = missing default route", analystAction: "Check 'show ip route' for gateway of last resort as first step in internet outage" }
    },
    {
      topic: "Introduction to OSPF",
      definition: "OSPF (Open Shortest Path First) is the most widely used interior gateway protocol in enterprise networks. It's a link-state protocol that builds a complete topology map and calculates shortest paths using Dijkstra's algorithm. OSPF automatically adapts to network changes, providing resilient routing.",
      keyPoints: [
        "Link-state protocol: Every router knows the complete topology",
        "Areas: Divide large networks into manageable routing domains",
        "Area 0: Backbone area — all other areas must connect to it",
        "Cost metric: Based on bandwidth (lower = preferred)",
        "Convergence: Rapidly recalculates paths when links change"
      ],
      fiveW1H: {
        what: "OSPF is a dynamic routing protocol that uses link-state advertisements (LSAs) to build a topology database on every router. Each router independently calculates the shortest path tree to every destination using Dijkstra's algorithm.",
        why: "Static routes don't scale and don't adapt to failures. OSPF automatically discovers network changes and recalculates optimal paths — providing both scalability and resilience for enterprise networks.",
        who: "Network engineers design OSPF areas and configure neighbor relationships. NOC monitors OSPF adjacencies. SOC analysts understand OSPF for routing anomaly detection.",
        when: "OSPF is configured during: enterprise network deployment, multi-site connectivity design, and when static routing becomes unmanageable (typically 10+ subnets).",
        where: "All internal routers and L3 switches. Backbone area (0) connects all other areas. Verified via 'show ip ospf neighbor' and 'show ip route ospf'.",
        how: "Enable: 'router ospf 1'. Add networks: 'network 10.0.0.0 0.0.255.255 area 0'. Verify neighbors: 'show ip ospf neighbor'. Check routes: 'show ip route ospf'. Design areas to limit LSA flooding."
      },
      realWorldExample: "WAN link between headquarters and data center fails. OSPF detects the failure within 1 second (hello timer expiry), recalculates paths, and reroutes all traffic through the backup link within 5 seconds. Users experience a brief pause but no disconnection.",
      whyItMatters: "OSPF is the routing protocol you'll encounter in virtually every enterprise network. Understanding it is essential for troubleshooting routing issues and recognizing routing anomalies.",
      frameworks: [{ name: "RFC 2328", reference: "OSPF Version 2 specification" }],
      domainIntegration: { soc: "OSPF neighbor state changes may indicate network manipulation — monitor adjacency logs" },
      operationalContext: { shiftRelevance: "OSPF adjacency flaps cause routing instability — check neighbor states during outages", analystAction: "Monitor OSPF neighbor changes for unauthorized routers or route injection" }
    },
    {
      topic: "Routing protocol security",
      definition: "Routing protocols can be attacked to redirect, blackhole, or intercept traffic. Protection includes authentication (MD5/SHA), route filtering, and monitoring for unauthorized OSPF/EIGRP neighbors. A compromised routing protocol gives the attacker control over all traffic flows.",
      keyPoints: [
        "Authentication: MD5/SHA prevents unauthorized routers from forming adjacencies",
        "Route filtering: Prevents injection of bogus routes",
        "Passive interfaces: Prevent routing protocol on user-facing interfaces",
        "Rogue router detection: Monitor for unexpected OSPF neighbors",
        "BGP hijacking: Internet-scale routing attack affecting entire prefixes"
      ],
      fiveW1H: {
        what: "Routing protocol security protects the integrity of the routing infrastructure. Without it, an attacker who connects a rogue router can inject false routes, redirect traffic through their device, or create black holes that drop traffic silently.",
        why: "Routing protocols are the nervous system of the network. If an attacker can manipulate routing, they control where every packet goes — enabling MitM, data exfiltration, or complete denial of service.",
        who: "Network engineers implement routing authentication. Penetration testers attempt route injection. SOC analysts detect routing anomalies in SIEM.",
        when: "Routing security is implemented during: initial protocol deployment, security hardening, and after any routing-related incident. Monitored continuously.",
        where: "All OSPF/EIGRP/BGP neighbor relationships. Configured per-interface or per-neighbor. Verified via 'show ip ospf interface' for authentication status.",
        how: "OSPF auth: 'ip ospf authentication message-digest' + 'ip ospf message-digest-key 1 md5 <key>'. Passive: 'passive-interface default' + 'no passive-interface <uplinks>'. Monitor: alert on new OSPF neighbor events."
      },
      realWorldExample: "Internal pentest: tester connects a Linux router to an unsecured switch port running OSPF. Within 10 seconds, OSPF adjacency forms and tester injects a route for the DNS server subnet pointing to their machine. All DNS traffic now passes through the tester's device. Prevention: OSPF authentication + passive interfaces on access ports.",
      whyItMatters: "An unauthenticated routing protocol is an open door for traffic manipulation. Authentication takes 5 minutes to configure but prevents devastating attacks.",
      domainIntegration: { soc: "New OSPF/EIGRP neighbor alerts should be treated as high-priority security events" },
      operationalContext: { shiftRelevance: "Unauthorized OSPF neighbor = potential route injection attack", analystAction: "Investigate any new routing adjacency that doesn't match change management records", escalationTrigger: "OSPF neighbor from unknown IP or unexpected interface" }
    },
    {
      topic: "Route summarization basics",
      definition: "Route summarization (supernetting) combines multiple contiguous subnets into a single route advertisement. This reduces routing table size, limits LSA flooding in OSPF, and improves convergence speed. Proper summarization is essential for scalable network design.",
      keyPoints: [
        "Supernet: Multiple subnets represented as one larger network",
        "Example: 10.1.0.0/24 through 10.1.3.0/24 → 10.1.0.0/22",
        "Reduces routing table entries and OSPF LSA count",
        "OSPF ABR: Summarizes routes between areas",
        "Black hole risk: Summary may include unused subnets"
      ],
      fiveW1H: {
        what: "Route summarization aggregates multiple specific routes into a single summary route. Instead of advertising 10.1.0.0/24, 10.1.1.0/24, 10.1.2.0/24, and 10.1.3.0/24 separately, summarize as 10.1.0.0/22.",
        why: "Without summarization, large networks generate enormous routing tables that slow convergence, consume memory, and increase CPU utilization. Summarization improves scalability and stability.",
        who: "Network architects design summarization boundaries. Engineers configure on ABRs and ASBRs. NOC monitors routing table size.",
        when: "Summarization is planned during: network design, OSPF area boundary configuration, and when routing table growth becomes problematic.",
        where: "OSPF Area Border Routers (ABRs), ASBR redistribution points, and BGP advertisement policies. Configured with 'area X range' or 'summary-address'.",
        how: "Identify contiguous subnets → Calculate summary address and mask → Configure on ABR: 'area 1 range 10.1.0.0 255.255.252.0' → Verify: 'show ip route' shows summary instead of specifics → Add null0 route to prevent black holes."
      },
      realWorldExample: "OSPF routing table grew to 5,000 entries causing slow convergence (15 seconds). Implemented summarization at area boundaries, reducing table to 200 entries. Convergence improved to 2 seconds. Added null0 routes for summaries to prevent routing loops.",
      whyItMatters: "Summarization is what makes large networks manageable. Without it, every subnet change propagates to every router, causing constant reconvergence.",
      operationalContext: { shiftRelevance: "Large routing tables indicate missing summarization — impacts convergence during failures", analystAction: "Check routing table size and summarization when investigating slow failover" }
    }
  ]
};
