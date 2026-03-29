// ================================================================
// CCNA Missing Concept Definitions - Modules 104-115
// Fills gaps where ccnaModules.ts topics had no matching concept entry
// ================================================================

import type { ConceptDefinition } from "../conceptDefinitions";

export const ccnaMissingConcepts: Record<number, ConceptDefinition[]> = {
  // Module 104: Full-duplex vs half-duplex
  104: [
    {
      topic: "Full-duplex vs half-duplex",
      definition: "Full-duplex allows simultaneous send and receive on a link — modern switches operate this way by default. Half-duplex means only one direction at a time, like a walkie-talkie. Understanding this distinction matters because duplex mismatches cause severe performance degradation: dropped frames, late collisions, and throughput that looks like a network attack but is actually a configuration error.",
      keyPoints: [
        "Full-duplex: Simultaneous send/receive, no collisions, modern default",
        "Half-duplex: One direction at a time, uses CSMA/CD for collision avoidance",
        "Duplex mismatch: One side full, other half → late collisions, CRC errors",
        "Auto-negotiation (IEEE 802.3u) resolves speed/duplex automatically",
        "Legacy hubs force half-duplex; switches enable full-duplex per port"
      ],
      fiveW1H: {
        what: "Duplex mode defines whether a network interface can send and receive data simultaneously (full-duplex) or must alternate (half-duplex). Full-duplex effectively doubles bandwidth — a 1Gbps full-duplex link provides 1Gbps in each direction simultaneously.",
        why: "Duplex mismatches are one of the most common causes of mysterious network degradation. Symptoms look like a DDoS or malware — packet loss, retransmissions, slow applications — but the root cause is a misconfiguration. SOC analysts who don't check interface statistics waste hours investigating phantom threats.",
        who: "Network engineers configure and verify duplex settings. NOC teams troubleshoot duplex mismatches. SOC analysts encounter duplex-related performance complaints that mimic security incidents.",
        when: "Check duplex whenever you see: late collision counters incrementing, CRC/FCS errors on switch ports, users reporting intermittent slowness that doesn't correlate with any security events, or after cable/device replacements.",
        where: "Duplex settings are configured on: switch port interfaces, NIC driver settings on endpoints, router Ethernet interfaces. Verified via 'show interface' commands showing duplex status and error counters.",
        how: "Step 1: Check interface status ('show interface gi0/1'). Step 2: Look for duplex field (full/half/auto). Step 3: Check error counters — late collisions indicate mismatch. Step 4: Verify both ends match. Step 5: Set both to auto-negotiate or hard-code both to full-duplex."
      },
      visualExample: {
        type: 'comparison',
        title: 'Full-Duplex vs Half-Duplex',
        items: [
          "Full-Duplex: ◀══▶ Simultaneous bidirectional, No collisions, 2x effective bandwidth",
          "Half-Duplex: ◀──▶ One direction at a time, CSMA/CD required, Shared bandwidth",
          "Mismatch: Full ◀══▶ ──▶ Half = Late collisions + CRC errors + Performance collapse"
        ]
      },
      realWorldExample: "Help desk ticket: 'Finance VLAN users experiencing 30-second page loads since printer replacement.' SOC initially suspects DNS tunneling due to traffic patterns. Investigation: 'show interface gi0/15' reveals 12,847 late collisions. Printer NIC hard-coded to 100Mbps half-duplex, switch port auto-negotiating to full-duplex. Fix: match duplex settings. Resolution in 2 minutes.",
      whyItMatters: "Before investigating a network performance complaint as a security incident, check the physical and data link layer first. A 30-second page load caused by a duplex mismatch will waste your entire shift if you start with packet captures looking for malware.",
      frameworks: [
        { name: "IEEE 802.3", reference: "Ethernet duplex standards and auto-negotiation" }
      ],
      domainIntegration: {
        soc: "Duplex mismatches can mimic DDoS symptoms — always check L1/L2 before escalating as security incident",
        grc: "Network interface configurations are audited as part of baseline compliance checks"
      },
      operationalContext: {
        shiftRelevance: "Performance complaints that look like attacks may be duplex mismatches",
        analystAction: "Check 'show interface' error counters before treating slowness as a security event",
        escalationTrigger: "If counters show clean but performance degrades → then investigate as potential security"
      }
    }
  ],

  // Module 105: Native VLAN security, DTP and VTP fundamentals
  105: [
    {
      topic: "Native VLAN security",
      definition: "The native VLAN carries untagged traffic on 802.1Q trunk links. By default this is VLAN 1 — the same VLAN used for management traffic. Attackers exploit this through VLAN hopping attacks: crafting double-tagged frames that traverse trunks and reach VLANs they shouldn't access. Changing the native VLAN away from VLAN 1 and ensuring it doesn't carry user data is a critical security hardening step.",
      keyPoints: [
        "Native VLAN = untagged traffic on trunk links, default is VLAN 1",
        "VLAN hopping: Double-tagging attack exploits native VLAN to reach other VLANs",
        "Mitigation: Change native VLAN to unused VLAN (e.g., 999)",
        "Tag native VLAN traffic explicitly with 'vlan dot1q tag native'",
        "Never use VLAN 1 for production or management traffic"
      ],
      fiveW1H: {
        what: "The native VLAN is the VLAN whose traffic crosses 802.1Q trunk links without a tag header. If both sides of a trunk agree on the native VLAN, untagged frames are accepted into that VLAN. The default (VLAN 1) creates a security weakness because management protocols (CDP, VTP, STP BPDUs) also use VLAN 1.",
        why: "VLAN hopping via double-tagging is a well-known attack. An attacker on the native VLAN sends a frame with two 802.1Q tags. The first switch strips the outer tag (native VLAN), forwards the still-tagged frame across the trunk, and the second switch delivers it to the inner tag's VLAN. This bypasses all inter-VLAN ACLs.",
        who: "Network security engineers harden native VLAN settings. Penetration testers test for VLAN hopping. SOC analysts should recognize native VLAN misconfigurations during security assessments. Compliance auditors check native VLAN configuration as part of network segmentation reviews.",
        when: "Native VLAN hardening should be applied during initial switch deployment and verified during every security audit. Alert on: native VLAN mismatch syslog messages between trunk peers, unexpected untagged traffic on trunk links.",
        where: "Native VLAN is configured on every 802.1Q trunk port. Check with 'show interfaces trunk'. Verify consistency across all trunk links — mismatched native VLANs cause traffic leakage between VLANs.",
        how: "Step 1: Create a dedicated unused VLAN (e.g., 999). Step 2: Set native VLAN on all trunks ('switchport trunk native vlan 999'). Step 3: Enable native VLAN tagging ('vlan dot1q tag native'). Step 4: Ensure no user ports are in VLAN 999. Step 5: Verify with 'show interfaces trunk'. Step 6: Monitor for native VLAN mismatch logs."
      },
      realWorldExample: "Penetration test: Tester on guest VLAN (native VLAN 1) crafts double-tagged frame: outer tag VLAN 1, inner tag VLAN 100 (server VLAN). Frame traverses trunk, reaches server VLAN. The tester accesses the database server. Fix: native VLAN changed to 999 (unused), explicit tagging enabled. Retest: attack fails.",
      whyItMatters: "VLAN hopping is one of the easiest Layer 2 attacks to execute and one of the easiest to prevent. If your native VLAN is still VLAN 1, your network segmentation is an illusion.",
      frameworks: [
        { name: "CIS Benchmark", reference: "Cisco IOS — change native VLAN from default" },
        { name: "PCI-DSS 4.0", reference: "Requirement 1.2 — network segmentation controls" }
      ],
      domainIntegration: {
        soc: "VLAN hopping alerts indicate Layer 2 attack — check for double-tagged frames in packet captures",
        grc: "Native VLAN configuration is a standard audit item for PCI-DSS network segmentation requirements"
      },
      operationalContext: {
        shiftRelevance: "Native VLAN mismatch syslog messages indicate potential security misconfiguration",
        analystAction: "Verify native VLAN is not VLAN 1 and is consistent across all trunk links",
        escalationTrigger: "Untagged traffic appearing on production VLANs from unexpected sources"
      }
    },
    {
      topic: "DTP and VTP fundamentals",
      definition: "Dynamic Trunking Protocol (DTP) automatically negotiates trunk links between switches. VLAN Trunking Protocol (VTP) propagates VLAN configurations across an entire switch domain. Both protocols are convenient but create serious security risks: DTP can be exploited to form unauthorized trunks, and VTP can wipe all VLANs from your network with a single misconfigured switch.",
      keyPoints: [
        "DTP: Auto-negotiates trunk/access mode between switches",
        "DTP exploit: Attacker sends DTP frames to form trunk → accesses all VLANs",
        "Disable DTP on access ports: 'switchport mode access' + 'switchport nonegotiate'",
        "VTP: Propagates VLAN database across switches in the same domain",
        "VTP bomb: Higher revision number overwrites all VLANs → catastrophic outage",
        "Best practice: Use VTP transparent mode or VTP version 3 with primary server"
      ],
      fiveW1H: {
        what: "DTP is a Cisco proprietary protocol that dynamically negotiates whether a switch port becomes a trunk or access port. VTP synchronizes VLAN databases across all switches in a VTP domain. Both are enabled by default on Cisco switches, creating attack surface and operational risk.",
        why: "DTP is one of the top Layer 2 attack vectors. An attacker with a laptop can send DTP negotiation frames, establish a trunk, and access every VLAN on the network — bypassing all port-level security. VTP risks are operational: adding a switch with a higher VTP revision number to the network can delete every VLAN, causing a complete network outage.",
        who: "Network engineers manage DTP/VTP settings. Security engineers disable DTP on all access ports. SOC analysts should recognize DTP-based VLAN hopping attacks. Junior network admins are most likely to accidentally cause VTP database overwrites.",
        when: "DTP should be disabled during initial port configuration. VTP settings should be verified before connecting any new switch to the network. Alert on: unexpected trunk formation events, VTP revision number changes, VLAN database modifications.",
        where: "DTP operates on all Cisco switch ports by default. VTP operates across all switches sharing the same VTP domain name. Check with 'show dtp interface' and 'show vtp status'.",
        how: "Disable DTP: 'switchport mode access' on user ports, 'switchport nonegotiate' on all ports. VTP hardening: Use transparent mode ('vtp mode transparent') or VTPv3 with designated primary server. Always verify VTP revision number before adding switches to production."
      },
      realWorldExample: "2019 incident: Junior admin connects a lab switch (VTP revision 150) to the production network (VTP revision 12). Lab switch has 3 VLANs; production has 85. VTP propagates the lab database → 82 VLANs deleted across all production switches. Complete network outage for 4 hours. Fix: VTP transparent mode on all edge switches.",
      whyItMatters: "Two protocols enabled by default on every Cisco switch that can individually cause catastrophic security breaches (DTP) or complete network outages (VTP). Disabling or hardening both is day-one configuration.",
      frameworks: [
        { name: "CIS Benchmark", reference: "Cisco IOS — disable DTP on access ports" },
        { name: "NSA Network Guide", reference: "Layer 2 hardening recommendations" }
      ],
      domainIntegration: {
        soc: "DTP negotiation frames from non-switch ports = Layer 2 attack indicator, investigate immediately",
        grc: "DTP/VTP configuration is audited as part of switch hardening compliance checks"
      },
      operationalContext: {
        shiftRelevance: "Unexpected trunk-up events or VLAN changes could indicate attack or misconfiguration",
        analystAction: "Correlate trunk-up syslog events with physical port location — if it's a user port, investigate",
        escalationTrigger: "DTP negotiation from end-user port or sudden VTP revision number changes"
      }
    }
  ],

  // Module 106: Subinterfaces and SVI, Default gateway design, Routing table inspection
  106: [
    {
      topic: "Subinterfaces and SVI",
      definition: "Subinterfaces are logical divisions of a physical router interface, each assigned to a different VLAN — the foundation of router-on-a-stick inter-VLAN routing. Switch Virtual Interfaces (SVIs) serve the same purpose on Layer 3 switches without needing an external router. Understanding both is essential because they define how traffic crosses VLAN boundaries and where security policies are enforced.",
      keyPoints: [
        "Subinterface: Logical interface on router (e.g., Gi0/0.10 for VLAN 10)",
        "Each subinterface has its own IP and 802.1Q encapsulation",
        "SVI: VLAN interface on L3 switch (e.g., interface vlan 10)",
        "SVIs eliminate the single-link bottleneck of router-on-a-stick",
        "Both serve as the default gateway for hosts in their VLAN"
      ],
      fiveW1H: {
        what: "A subinterface is a virtual interface created on a physical router port, configured with an IP address and 802.1Q VLAN tag. An SVI is a Layer 3 interface on a multilayer switch representing a VLAN. Both provide the default gateway for VLAN members and enable inter-VLAN routing.",
        why: "Without subinterfaces or SVIs, VLANs are isolated islands — no cross-VLAN communication. Every inter-VLAN packet must pass through one of these constructs, making them the natural enforcement point for ACLs, QoS policies, and security controls. Misconfiguring them breaks entire VLAN connectivity.",
        who: "Network engineers configure subinterfaces/SVIs. SOC analysts trace inter-VLAN traffic paths through these gateways. Firewall teams coordinate ACL placement on SVIs for micro-segmentation.",
        when: "Configure during network build-out. Troubleshoot when: users in one VLAN can't reach resources in another, or when inter-VLAN ACLs aren't blocking as expected.",
        where: "Subinterfaces: on router physical ports connected to switch trunks. SVIs: on Layer 3 switches. Verify with 'show ip interface brief' — look for VLAN-tagged interfaces.",
        how: "Subinterface: 'interface gi0/0.10' → 'encapsulation dot1q 10' → 'ip address 10.10.10.1 255.255.255.0'. SVI: 'interface vlan 10' → 'ip address 10.10.10.1 255.255.255.0' → 'no shutdown'. Both: verify with 'show ip interface brief' and test with pings between VLANs."
      },
      realWorldExample: "Network migration: Company moving from router-on-a-stick (subinterfaces on a single Gi0/0 link) to L3 switch SVIs. The single trunk link was a 1Gbps bottleneck for all inter-VLAN traffic. After migration to SVIs, inter-VLAN routing uses the switch backplane at wire speed. Throughput improves 10x.",
      whyItMatters: "Subinterfaces and SVIs are where your inter-VLAN security policies live. If you don't understand how traffic flows through them, you can't assess whether ACLs are effective or whether an attacker has bypassed VLAN segmentation.",
      operationalContext: {
        shiftRelevance: "Inter-VLAN traffic issues often manifest as 'can't reach server' complaints",
        analystAction: "Trace the path: source VLAN → SVI/subinterface → ACL → destination VLAN",
        escalationTrigger: "SVI going down affects entire VLAN connectivity — treat as high-priority"
      }
    },
    {
      topic: "Default gateway design",
      definition: "The default gateway is the first-hop router or L3 switch that endpoints use to reach networks beyond their own VLAN. In enterprise environments, gateway redundancy (HSRP, VRRP, GLBP) ensures a single router failure doesn't disconnect an entire VLAN. Gateway design directly impacts network resilience and is a critical component of business continuity.",
      keyPoints: [
        "Default gateway = first-hop IP that hosts send non-local traffic to",
        "Configured via DHCP or statically on each endpoint",
        "HSRP: Two routers share a virtual IP — active/standby failover",
        "VRRP: Open standard equivalent of HSRP",
        "GLBP: Load-balances across multiple gateways",
        "Gateway failure = entire VLAN loses external connectivity"
      ],
      fiveW1H: {
        what: "The default gateway is the Layer 3 address that endpoints use when the destination IP is not on their local subnet. Hosts ARP for the gateway MAC and send all non-local frames to it. Gateway redundancy protocols (HSRP/VRRP) provide a virtual IP shared between two physical routers for automatic failover.",
        why: "A single default gateway is a single point of failure — if it goes down, every host in the VLAN is isolated. Enterprise networks require redundant gateways because VLAN outages directly impact business operations. HSRP/VRRP preemption ensures the primary gateway resumes control after recovery.",
        who: "Network architects design gateway redundancy. NOC monitors HSRP/VRRP state changes. SOC analysts should understand that gateway failover events may explain brief connectivity gaps in logs — not every connection drop is an attack.",
        when: "Gateway redundancy is designed during network architecture phase. HSRP/VRRP state changes should be monitored in real-time — an unexpected active/standby flip could indicate a router compromise or network attack.",
        where: "Default gateways exist on every VLAN's SVI or subinterface. HSRP/VRRP virtual IPs are configured on the gateway pair. Verify with 'show standby brief' (HSRP) or 'show vrrp brief'.",
        how: "Step 1: Configure primary and secondary L3 switch/router SVIs with real IPs. Step 2: Configure HSRP group with virtual IP. Step 3: Set priorities (higher = active). Step 4: Enable preemption on the primary. Step 5: Configure DHCP to distribute the virtual IP as default gateway. Step 6: Test failover by shutting down primary."
      },
      realWorldExample: "3 AM: Primary L3 switch crashes. Without HSRP, 500 users lose connectivity until NOC arrives. With HSRP: standby switch becomes active in 3 seconds, virtual gateway IP stays reachable. Users experience a single TCP retransmission. SIEM shows HSRP state change alert → NOC investigates the failed switch, not a network outage.",
      whyItMatters: "Understanding gateway redundancy prevents you from treating a normal failover event as a security incident, and helps you recognize when a genuine gateway attack (HSRP poisoning) is occurring.",
      operationalContext: {
        shiftRelevance: "HSRP/VRRP state change alerts appear in SIEM — understand whether they're normal failover or attacks",
        analystAction: "Correlate HSRP state change with router status — planned maintenance vs unexpected failure",
        escalationTrigger: "Unexpected HSRP active role change with no corresponding hardware failure = possible HSRP poisoning attack"
      }
    },
    {
      topic: "Routing table inspection",
      definition: "The routing table is a router's map of the network — it determines where every packet goes. Reading a routing table tells you: which networks are reachable, via which next-hop, learned from which source (static, OSPF, EIGRP, BGP), and with what administrative distance and metric. During incident response, routing table inspection reveals whether traffic is following expected paths or has been redirected by an attacker.",
      keyPoints: [
        "'show ip route' displays the complete routing table",
        "Route sources: C (connected), S (static), O (OSPF), D (EIGRP), B (BGP)",
        "Administrative distance: Lower = more trusted (Connected=0, Static=1, OSPF=110, BGP=20/200)",
        "Metric: Cost within a routing protocol (OSPF uses bandwidth-based cost)",
        "Default route: 0.0.0.0/0 — gateway of last resort",
        "Longest prefix match: /32 beats /24 beats /16 for route selection"
      ],
      fiveW1H: {
        what: "A data structure maintained by every router that maps destination networks to next-hop addresses and exit interfaces. Each entry includes: destination prefix/mask, next-hop IP, exit interface, route source (protocol), administrative distance, and metric. The router consults this table for every packet forwarded.",
        why: "During a security incident, you need to verify that traffic follows expected paths. Route injection attacks add malicious routes to redirect traffic through attacker-controlled devices. A compromised routing table means all traffic can be intercepted — this is more dangerous than most application-level attacks.",
        who: "Network engineers build and maintain routing tables. SOC analysts inspect routing tables during incident response to verify path integrity. Penetration testers attempt route injection to test network resilience.",
        when: "Inspect routing tables during: incident response (verify traffic paths), change management (confirm new routes), troubleshooting (identify routing loops or black holes), and security audits (verify route authentication is enabled).",
        where: "Every Layer 3 device maintains a routing table: routers, L3 switches, firewalls, and endpoint operating systems. Access via 'show ip route' (Cisco), 'route print' (Windows), 'ip route' or 'netstat -rn' (Linux).",
        how: "Step 1: 'show ip route' — review all entries. Step 2: Verify expected routes exist (all VLANs, WAN links). Step 3: Check for unexpected routes (wrong next-hops, unknown sources). Step 4: Verify administrative distances are correct. Step 5: Compare against documented baseline. Step 6: Check route authentication (OSPF MD5, BGP passwords)."
      },
      realWorldExample: "Incident response: Users report slow access to cloud applications. 'show ip route 0.0.0.0' reveals default route pointing to 10.99.1.1 instead of expected 10.1.1.1. An unauthorized OSPF router was connected, advertising a lower-cost default route. All internet traffic was being routed through an attacker's device for interception.",
      whyItMatters: "If you can't read a routing table, you can't verify network integrity during an incident. Route manipulation attacks are devastating and subtle — they redirect traffic without triggering most security tools.",
      frameworks: [
        { name: "NIST SP 800-54", reference: "Border Gateway Protocol Security" }
      ],
      domainIntegration: {
        soc: "Unexpected route changes in SIEM logs could indicate route injection attack — correlate with routing protocol events",
        grc: "Routing table baselines and change management are part of network security audit requirements"
      },
      operationalContext: {
        shiftRelevance: "Routing changes affect all traffic — a bad route can look like a widespread outage or data exfiltration",
        analystAction: "Compare current routing table against baseline — look for unexpected next-hops or route sources",
        escalationTrigger: "Unknown OSPF/BGP neighbor appearing or default route changing without change ticket"
      }
    }
  ],

  // Module 107: Root bridge election, RSTP improvements, Best practices for STP design
  107: [
    {
      topic: "Root bridge election",
      definition: "The root bridge is the center of the Spanning Tree topology — all traffic paths are calculated relative to it. The switch with the lowest Bridge ID (priority + MAC address) becomes root. If you don't explicitly set the root bridge, an attacker or low-priority switch could become root and redirect all network traffic through itself.",
      keyPoints: [
        "Bridge ID = Priority (0-65535, default 32768) + MAC address",
        "Lowest Bridge ID wins the root election",
        "Default: all switches have same priority → lowest MAC wins (unpredictable)",
        "Best practice: 'spanning-tree vlan X root primary' on distribution switches",
        "Root guard: Prevents unauthorized switches from becoming root",
        "STP root manipulation = Layer 2 MITM attack vector"
      ],
      fiveW1H: {
        what: "An automatic election process where switches exchange BPDUs to determine which switch becomes the root of the spanning tree. The root bridge defines the active topology — all other switches calculate their best path to the root and block redundant paths to prevent loops.",
        why: "An attacker who wins the root election controls the entire Layer 2 topology. They can force traffic to flow through their device, enabling man-in-the-middle attacks at Layer 2 — before any Layer 3 security controls can intervene. Intentional root bridge placement is security-critical, not just operational best practice.",
        who: "Network architects select root bridge placement. Security engineers enable root guard. SOC analysts should recognize unexpected root bridge changes as potential attacks. Penetration testers test for STP manipulation vulnerabilities.",
        when: "Root bridge is set during network deployment. Monitor for topology change notifications (TCN) and root bridge changes. Any unexpected root change should be investigated immediately — it could indicate an attack or rogue switch.",
        where: "Root bridge election happens on every VLAN's spanning tree instance. Monitor via 'show spanning-tree' — verify the root bridge ID matches your expected distribution switch. Enable root guard on all access ports.",
        how: "Step 1: Identify desired root bridge (usually primary distribution switch). Step 2: Set priority to 4096 or use 'spanning-tree vlan X root primary'. Step 3: Set secondary root on backup switch (priority 8192). Step 4: Enable root guard on all access/edge ports. Step 5: Monitor for TCN events in syslog. Step 6: Alert on root bridge ID changes."
      },
      realWorldExample: "Red team exercise: Attacker connects a laptop to an access port, sends superior BPDUs (priority 0). Without root guard, the laptop becomes root bridge. All inter-switch traffic now flows through the attacker's machine. Layer 2 man-in-the-middle established, capturing credentials in plaintext. Fix: root guard on all non-trunk ports.",
      whyItMatters: "The root bridge controls Layer 2 traffic flow for the entire network. Leaving root election to chance is like leaving your front door unlocked and hoping no one walks in.",
      operationalContext: {
        shiftRelevance: "TCN (Topology Change Notification) floods in syslog indicate STP instability — investigate cause",
        analystAction: "Verify root bridge ID matches expected switch — if it changed, determine why immediately",
        escalationTrigger: "Root bridge change to unknown switch MAC address = possible Layer 2 attack"
      }
    },
    {
      topic: "RSTP improvements",
      definition: "Rapid Spanning Tree Protocol (802.1w) dramatically improves on classic STP by reducing convergence time from 30-50 seconds to under 6 seconds. In classic STP, a topology change means 30 seconds of no forwarding — an eternity for modern applications. RSTP introduces new port roles and active handshake mechanisms to achieve near-instant convergence.",
      keyPoints: [
        "RSTP convergence: < 6 seconds vs STP's 30-50 seconds",
        "New port roles: Alternate (backup root port), Backup (backup designated port)",
        "Proposal/Agreement mechanism replaces timer-based transitions",
        "Edge ports (PortFast equivalent) transition immediately",
        "Backward compatible with classic STP (but loses RSTP benefits on those links)",
        "802.1w is the minimum standard for modern enterprise networks"
      ],
      fiveW1H: {
        what: "RSTP (IEEE 802.1w) replaces the timer-based state transitions of classic STP with an active topology synchronization mechanism. Instead of waiting 15+15 seconds in listening/learning states, RSTP uses proposal/agreement handshakes between switches to rapidly transition ports to forwarding.",
        why: "Classic STP's 30-50 second convergence is unacceptable for modern applications — VoIP calls drop, database connections timeout, HSRP failovers cascade. RSTP provides sub-second failover for direct link failures and under 6 seconds for indirect failures. This is critical for business continuity.",
        who: "Network engineers deploy RSTP as the minimum standard. NOC teams monitor convergence events. SOC analysts should understand that RSTP topology changes are normal but frequent changes may indicate instability or attack.",
        when: "RSTP should be the default STP version on all modern networks. Monitor for: frequent topology changes (possible loop or flapping link), unusual BPDU rates (possible STP-based attack), or convergence events during non-maintenance windows.",
        where: "RSTP operates on all switch trunk and access ports. Configure globally with 'spanning-tree mode rapid-pvst'. Verify with 'show spanning-tree' — look for 'ieee' (old STP) vs 'rstp' mode indicator.",
        how: "Step 1: Enable RSTP globally ('spanning-tree mode rapid-pvst'). Step 2: Configure edge ports ('spanning-tree portfast edge' on access ports). Step 3: Enable BPDU guard on edge ports. Step 4: Verify with 'show spanning-tree summary'. Step 5: Test failover by disconnecting uplinks — observe convergence time."
      },
      realWorldExample: "Before RSTP: Switch uplink failure → 50 seconds of disruption → VoIP phones drop calls, database replication fails, monitoring system reports false 'host down' alerts for 200+ devices. After RSTP: Same failure → 2-second disruption → VoIP re-establishes, databases reconnect, monitoring shows brief blip. Business impact reduced by 96%.",
      whyItMatters: "Convergence time directly impacts incident response — if the network takes 50 seconds to recover from a topology change, that's 50 seconds where your monitoring is blind and your SIEM is generating false positives.",
      operationalContext: {
        shiftRelevance: "Multiple 'host unreachable' alerts clearing after 30-50 seconds → likely STP convergence, not an attack",
        analystAction: "Correlate host-down alerts with STP topology change timestamps — if they match, it's STP, not a security event",
        escalationTrigger: "Continuous STP topology changes (TCN flood) without corresponding link failure = possible STP attack"
      }
    },
    {
      topic: "Best practices for STP design",
      definition: "STP design best practices combine proper root bridge placement, RSTP deployment, and protective features (root guard, BPDU guard, loop guard) to create a resilient and secure Layer 2 topology. Poor STP design leads to broadcast storms, loops, and Layer 2 attacks. Good STP design makes the network self-healing and attack-resistant.",
      keyPoints: [
        "Place root bridge at distribution layer, not access layer",
        "Enable BPDU guard on all access/edge ports (prevents rogue switches)",
        "Enable root guard on non-root switch uplinks",
        "Use loop guard on non-designated ports to prevent unidirectional link failures",
        "Enable PortFast only on true edge ports (single endpoints)",
        "Document and baseline the spanning tree topology"
      ],
      fiveW1H: {
        what: "A comprehensive set of configuration practices that ensure STP operates correctly, converges quickly, and resists both accidental misconfigurations and deliberate attacks. Includes root bridge placement strategy, protective port features, and operational monitoring procedures.",
        why: "A broadcast storm from an STP loop can bring down an entire data center in seconds. Layer 2 attacks targeting STP can redirect all traffic for interception. Proper STP design prevents both accidental and malicious topology disruptions — it's both an operational and security requirement.",
        who: "Network architects define STP design standards. Network engineers implement them on every switch. Security teams verify compliance. SOC analysts should understand these features to correctly interpret STP-related alerts.",
        when: "Implement during initial switch deployment. Audit during security reviews. Trigger investigation when: BPDU guard disables a port (rogue switch connected?), root guard blocks a superior BPDU (root bridge attack?), or loop guard detects a unidirectional failure.",
        where: "STP features are configured per-port and per-VLAN on all switches. Verify with: 'show spanning-tree summary', 'show spanning-tree interface detail', 'show errdisable recovery'.",
        how: "Step 1: Enable RSTP globally. Step 2: Set root bridge explicitly. Step 3: PortFast + BPDU guard on access ports. Step 4: Root guard on distribution-to-access uplinks. Step 5: Loop guard on all non-designated ports. Step 6: Enable UDLD for unidirectional link detection. Step 7: Monitor and alert on err-disabled ports."
      },
      realWorldExample: "Network audit reveals: no root bridge set (random access switch is root), no BPDU guard (rogue switches can join), no loop guard (unidirectional link could cause loop). One month later: janitor plugs Ethernet cable from patch panel back into same panel → instant broadcast storm → 45-minute outage. After implementing all best practices: same incident → BPDU guard disables port in 2 seconds, no storm.",
      whyItMatters: "Layer 2 is the foundation. If STP fails, nothing above it works — routing, security tools, applications all become unreachable. STP best practices are not optional hardening; they are fundamental infrastructure requirements.",
      operationalContext: {
        shiftRelevance: "Err-disabled port alerts from BPDU guard indicate either a rogue switch or cabling error — investigate both",
        analystAction: "Check the physical location of any err-disabled port — user area vs server room determines response priority",
        escalationTrigger: "Multiple BPDU guard violations from different access ports in short timeframe = possible coordinated attack"
      }
    }
  ],

  // Module 108: Static route configuration, Default routes, Route summarization
  108: [
    {
      topic: "Static route configuration",
      definition: "Static routes are manually configured entries in the routing table that tell the router exactly where to send traffic for specific networks. Unlike dynamic routing protocols, static routes don't adapt to topology changes — they provide deterministic, predictable paths. They're ideal for stub networks, default routes, and security-sensitive paths where you don't want automatic route changes.",
      keyPoints: [
        "Syntax: 'ip route [network] [mask] [next-hop | exit-interface]'",
        "Administrative distance: 1 (most trusted after connected routes)",
        "Floating static: Higher AD static route as backup for dynamic routes",
        "Static routes don't generate routing protocol traffic",
        "Drawback: Must be manually updated when topology changes",
        "Best for: stub networks, default routes, and security paths"
      ],
      fiveW1H: {
        what: "A routing table entry manually configured by an administrator, specifying the destination network, subnet mask, and next-hop address (or exit interface). Static routes have an administrative distance of 1 by default, making them preferred over most dynamic routing protocols.",
        why: "Static routes provide deterministic, predictable traffic paths that can't be manipulated by routing protocol attacks. For critical security paths (management networks, out-of-band access), static routes ensure traffic always follows the intended path regardless of dynamic protocol state.",
        who: "Network engineers configure static routes. Security engineers specify static routes for security-sensitive paths. SOC analysts should understand that static routes don't change automatically — if a static route's next-hop goes down, traffic to that destination is blackholed.",
        when: "Use static routes for: stub networks (single exit point), default routes to ISP, backup paths (floating statics), and security-sensitive management networks. Avoid for: large, dynamic topologies where manual maintenance becomes unmanageable.",
        where: "Configured on routers, L3 switches, and firewalls. Verify with 'show ip route static'. On endpoints: Windows 'route add', Linux 'ip route add'.",
        how: "Step 1: Identify the destination network and next-hop. Step 2: 'ip route 10.20.0.0 255.255.0.0 10.1.1.1'. Step 3: Verify with 'show ip route'. Step 4: Test with ping/traceroute. Step 5: For floating static, add higher AD: 'ip route ... 10.1.2.1 200'. Step 6: Document all static routes."
      },
      realWorldExample: "Management network 10.99.0.0/24 must always route through the secure management firewall at 10.1.1.5 — never through the general OSPF topology. Static route: 'ip route 10.99.0.0 255.255.255.0 10.1.1.5'. Even if an attacker injects a route via OSPF, the static route's AD of 1 beats OSPF's 110.",
      whyItMatters: "Static routes are your deterministic anchor in a dynamic routing environment. For security-critical paths, they ensure traffic goes exactly where you intend, immune to routing protocol manipulation.",
      operationalContext: {
        shiftRelevance: "Static route to a down next-hop = blackhole. Users report 'can't reach X' but connectivity to other destinations is fine",
        analystAction: "Check if the static route's next-hop is reachable — a down next-hop affects only specific destinations",
        escalationTrigger: "Static route for management network pointing to unexpected next-hop = possible route tampering"
      }
    },
    {
      topic: "Default routes and gateway of last resort",
      definition: "A default route (0.0.0.0/0) is the catch-all entry in a routing table — when no more specific route matches, traffic is sent to the default route's next-hop. This is the 'gateway of last resort' and typically points toward the internet or a central aggregation point. Without a default route, the router drops all traffic to unknown destinations.",
      keyPoints: [
        "Default route: 0.0.0.0/0 matches all destinations",
        "Gateway of last resort: The next-hop for the default route",
        "Appears in 'show ip route' as 'Gateway of last resort is X.X.X.X'",
        "Static default: 'ip route 0.0.0.0 0.0.0.0 [next-hop]'",
        "Dynamic default: Learned via OSPF default-information originate or BGP",
        "Multiple defaults = load balancing or failover between ISPs"
      ],
      fiveW1H: {
        what: "A routing table entry with destination 0.0.0.0 and mask 0.0.0.0, meaning 'match everything.' Due to longest-prefix matching, specific routes always win over the default. The default route is only used when no more specific route exists for the destination.",
        why: "Every router in your network needs a path to the internet and external networks. Without a default route, traffic to any destination not explicitly in the routing table is dropped. The default route is also a security focal point — it's the path all external-bound traffic follows, making it the ideal place for inspection.",
        who: "Network engineers configure default routes. Security engineers ensure default routes point through inspection devices (firewalls, proxies). SOC analysts should verify that the default route hasn't been changed during incident response — a redirected default route means all internet traffic is compromised.",
        when: "Default routes are configured during initial network setup. Verify during: incident response (has the default route been manipulated?), connectivity troubleshooting (is there a default route?), and security audits (does the default route go through the firewall?).",
        where: "Every routing device needs a default route. Verify with 'show ip route 0.0.0.0' or check 'Gateway of last resort' line. On endpoints: 'route print' (Windows), 'ip route show default' (Linux).",
        how: "Static: 'ip route 0.0.0.0 0.0.0.0 [ISP next-hop IP]'. OSPF: Configure 'default-information originate' on the border router. Verify: 'show ip route | include Gateway'. Test: 'traceroute 8.8.8.8' should show the expected path through your firewall."
      },
      realWorldExample: "Incident response: Exfiltration detected. 'show ip route 0.0.0.0' reveals two default routes — one to legitimate firewall (10.1.1.1) and one to unknown IP (10.99.99.1). Attacker injected a second default route via OSPF, load-balancing 50% of internet traffic through their interceptor. Fix: OSPF route authentication, remove rogue route.",
      whyItMatters: "The default route determines where ALL external-bound traffic goes. If an attacker controls the default route, they control all internet-bound communications for your entire network.",
      operationalContext: {
        shiftRelevance: "All internet connectivity depends on the default route — if it's wrong, nothing external works",
        analystAction: "During incident response, verify default route points to expected firewall — not a rogue next-hop",
        escalationTrigger: "Default route pointing to unknown next-hop or multiple unexpected default routes appearing"
      }
    },
    {
      topic: "Route summarization basics",
      definition: "Route summarization (supernetting) combines multiple specific routes into a single, less specific route advertisement. Instead of advertising 10.10.1.0/24, 10.10.2.0/24, 10.10.3.0/24, and 10.10.4.0/24 separately, you advertise 10.10.0.0/22. This reduces routing table size, decreases routing protocol overhead, and limits the propagation of network instability.",
      keyPoints: [
        "Summarization reduces routing table entries → faster lookups",
        "Fewer routes = less OSPF/EIGRP protocol traffic and CPU usage",
        "Hides network instability — a flapping /24 doesn't affect the summary /22",
        "Risk: Summary may include unused address space → potential for blackholing",
        "Best done at network boundaries (distribution → core, site → WAN)",
        "CIDR: Classless Inter-Domain Routing enables flexible summarization"
      ],
      fiveW1H: {
        what: "The process of representing multiple contiguous network routes as a single, less specific route. Uses binary math to find the common network bits among a set of subnets. The resulting summary route covers all included subnets with one routing table entry.",
        why: "Large enterprise networks have thousands of subnets. Without summarization, every router must store and process every individual route. Summarization reduces memory usage, CPU load, and convergence time. It also provides stability — if one subnet flaps, only the originating router sees the instability, not the entire network.",
        who: "Network architects plan summarization boundaries. Network engineers implement summary routes on border routers. SOC analysts should understand that summarized routes may hide the specific subnet an alert IP belongs to when reading routing tables on core devices.",
        when: "Implement at architectural boundaries: access → distribution, distribution → core, site → WAN edge. Redesign when: routing tables become too large, convergence times increase, or protocol overhead causes CPU spikes.",
        where: "Summary routes are configured on area border routers (OSPF ABRs), EIGRP routers at distribution boundaries, and BGP routers advertising to ISPs. Verify with 'show ip route' — summary routes appear as single entries covering larger address spaces.",
        how: "Step 1: List all subnets to summarize. Step 2: Convert to binary and find common bits. Step 3: Count common bits = summary prefix length. Step 4: Configure: OSPF 'area X range [summary] [mask]', EIGRP 'ip summary-address eigrp [AS] [summary] [mask]'. Step 5: Add null0 discard route to prevent routing loops. Step 6: Verify downstream routers see summary, not individual routes."
      },
      realWorldExample: "Campus network with 64 VLANs (10.10.0.0/24 through 10.10.63.0/24) advertising individually to the core. Routing table: 64 entries per campus. With 8 campuses: 512 routes. After summarization: each campus advertises 10.10.0.0/18 — routing table drops to 8 entries. OSPF convergence improves from 12 seconds to 3 seconds.",
      whyItMatters: "Summarization is how enterprise networks scale. Without it, routing tables become unmanageable, convergence slows, and troubleshooting becomes a nightmare of thousands of individual routes.",
      operationalContext: {
        shiftRelevance: "When tracing an alert IP on a core router, you may see a summary route — you'll need to look at the originating router for specific subnet details",
        analystAction: "If 'show ip route [alert IP]' returns a summary, traceroute to the IP to determine the actual path",
        escalationTrigger: "Summary route covering unexpected address space — could indicate route injection covering attacker's routes"
      }
    }
  ],

  // Module 109
  109: [
    {
      topic: "802.1X authentication",
      definition: "802.1X is a port-based network access control standard that prevents unauthorized devices from connecting to the network. Before a device can send any traffic, it must authenticate through an authentication server (RADIUS). Until authentication succeeds, the switch port only allows EAP (Extensible Authentication Protocol) frames — all other traffic is blocked.",
      keyPoints: [
        "Three roles: Supplicant (client), Authenticator (switch), Authentication Server (RADIUS)",
        "EAP: Extensible Authentication Protocol carries credentials over the link",
        "Switch port stays unauthorized until RADIUS approves the device/user",
        "Dynamic VLAN assignment: RADIUS can push VLAN based on user identity",
        "MAB (MAC Authentication Bypass): Fallback for devices without 802.1X support",
        "Guest VLAN: Limited access for unauthenticated devices"
      ],
      fiveW1H: {
        what: "IEEE 802.1X is a Layer 2 authentication framework that controls network access at the switch port level. The switch acts as a gatekeeper — it won't forward any traffic from a port until the connected device successfully authenticates via RADIUS. This prevents rogue devices from accessing the network simply by plugging in.",
        why: "Without 802.1X, anyone with physical access to a network jack can connect and gain network access. In enterprises with hundreds of access ports in lobbies, conference rooms, and shared spaces, this is a critical vulnerability. 802.1X ensures only authorized devices and users get network connectivity.",
        who: "Network security engineers deploy 802.1X. Identity teams manage RADIUS policies. SOC analysts see 802.1X authentication events in logs and should recognize failed authentication patterns. Help desk supports users with authentication issues.",
        when: "Deploy 802.1X on all access ports in user areas. Monitor for: multiple authentication failures from one port (rogue device attempts), successful authentication from unusual locations, and MAB fallback events (could indicate device spoofing MAC).",
        where: "802.1X operates on every switch access port. RADIUS server handles authentication decisions. Logs appear in: switch syslog (dot1x-auth events), RADIUS logs (accept/reject), and SIEM (correlated auth events). Monitor with 'show dot1x interface'.",
        how: "Step 1: Deploy RADIUS server (ISE, FreeRADIUS). Step 2: Configure switch globally ('aaa new-model', 'dot1x system-auth-control'). Step 3: Configure per-port ('dot1x port-control auto'). Step 4: Set guest VLAN for unauthenticated devices. Step 5: Configure MAB for non-802.1X devices (printers, phones). Step 6: Test with various device types."
      },
      realWorldExample: "Visitor plugs personal laptop into conference room network jack. Without 802.1X: laptop gets IP via DHCP, accesses internal network. With 802.1X: switch blocks all traffic, attempts EAP authentication. Laptop has no corporate credentials → placed in guest VLAN with internet-only access. Internal network protected.",
      whyItMatters: "802.1X is the most effective Layer 2 access control available. It transforms every switch port from an open door into a locked gate that requires authentication to pass through.",
      frameworks: [
        { name: "IEEE 802.1X", reference: "Port-Based Network Access Control" },
        { name: "NIST SP 800-153", reference: "Guidelines for securing WLANs" }
      ],
      domainIntegration: {
        soc: "802.1X auth failure alerts indicate unauthorized device connection attempts — investigate the physical port location",
        grc: "802.1X deployment is required by PCI-DSS for network access control and ISO 27001 A.9 access management",
        iam: "802.1X integrates with identity systems — user authentication drives VLAN assignment and access policy"
      },
      operationalContext: {
        shiftRelevance: "802.1X failure alerts are common — distinguish between user issues and potential security events",
        analystAction: "Check the port location, device MAC, and authentication method to classify the event",
        escalationTrigger: "Multiple 802.1X failures from different ports in a short time = possible rogue device sweep"
      }
    },
    {
      topic: "Network access control concepts",
      definition: "Network Access Control (NAC) extends beyond 802.1X authentication to include posture assessment — checking whether a device meets security requirements before granting access. NAC evaluates: Is the OS patched? Is antivirus running and updated? Is the firewall enabled? Non-compliant devices are quarantined until they meet policy requirements.",
      keyPoints: [
        "NAC = Authentication (who are you?) + Posture (are you secure?)",
        "Posture checks: OS patches, AV status, firewall state, disk encryption",
        "Non-compliant devices → quarantine VLAN with remediation resources",
        "Agentless vs agent-based: trade-off between visibility and deployment effort",
        "Integration: RADIUS, SIEM, endpoint management, vulnerability scanners",
        "Zero Trust: NAC is a foundational component of zero trust architecture"
      ],
      fiveW1H: {
        what: "NAC is a security framework that evaluates both the identity and security posture of devices before allowing network access. It combines authentication (802.1X/MAB) with health checks (agent or agentless) to ensure only compliant devices reach production resources.",
        why: "Authentication alone isn't enough — a legitimate user with a compromised or unpatched device is a threat vector. NAC prevents 'Patient Zero' scenarios where an infected device connects to the network and begins lateral movement before endpoint security can respond.",
        who: "Security architects design NAC policies. Network engineers implement enforcement. Endpoint teams maintain compliance baselines. SOC analysts use NAC logs to track device compliance and identify non-compliant endpoints entering the network.",
        when: "NAC evaluates every device at connection time and periodically during the session. Remediation events occur when: new vulnerability patches aren't installed, AV definitions expire, or security agents are disabled.",
        where: "NAC enforcement happens at the switch port (802.1X), VPN concentrator (remote access), and wireless controller (SSID access). NAC servers maintain compliance databases and integrate with endpoint management platforms.",
        how: "Step 1: Define compliance policy (required patches, AV state, firewall). Step 2: Deploy NAC server (ISE, Forescout, PacketFence). Step 3: Configure posture agents on managed devices. Step 4: Set up quarantine VLAN with remediation portal. Step 5: Phase deployment by building/department. Step 6: Monitor compliance metrics and exception requests."
      },
      realWorldExample: "Employee returns from vacation, connects laptop. NAC agent detects: Windows 3 months behind on patches, AV definitions 45 days old. NAC moves the laptop to quarantine VLAN with access only to WSUS and AV update servers. After updates complete, re-assessment passes → laptop moved to production VLAN. Total time: 15 minutes. Without NAC: unpatched laptop on network for weeks.",
      whyItMatters: "NAC prevents the most common initial compromise scenario: a legitimate but vulnerable device connecting to the network and becoming the entry point for an attack.",
      operationalContext: {
        shiftRelevance: "NAC quarantine events tell you which devices are non-compliant — high-value targets for attackers",
        analystAction: "Review quarantined devices — a device repeatedly failing posture could be compromised and resisting remediation",
        escalationTrigger: "Executive or admin device repeatedly failing NAC posture with disabled security agents = possible compromise"
      }
    },
    {
      topic: "Security zone design",
      definition: "Security zones group network segments by trust level and security requirements. A typical enterprise has zones like: Internet (untrusted), DMZ (semi-trusted), User Access (trusted), Server (high-trust), and Management (highest-trust). Traffic between zones must pass through a firewall with explicit rules — this is the foundation of defense-in-depth networking.",
      keyPoints: [
        "Zone = group of interfaces/subnets with the same trust level",
        "Inter-zone traffic must pass through a firewall — no exceptions",
        "Common zones: Internet, DMZ, User, Server, Management, Guest",
        "Zone-Based Firewall (ZBF) on routers enforces inter-zone policies",
        "Principle of least privilege: only allow required traffic between zones",
        "Micro-segmentation: Applying zone concepts within a single VLAN"
      ],
      fiveW1H: {
        what: "A network architecture model that divides the network into logical zones based on trust level and function. Each zone has defined security policies. Traffic between zones is inspected and filtered by firewalls. The goal is to contain threats within their zone and prevent lateral movement across the network.",
        why: "Without zone-based security, a compromised endpoint has potential access to every system on the network. Zones create containment boundaries — if malware compromises a user workstation, it can't reach the server zone without passing through a firewall with restrictive rules. This limits blast radius.",
        who: "Security architects design zone models. Firewall engineers implement inter-zone policies. SOC analysts map alert source/destination IPs to zones for severity assessment. Compliance auditors verify zone isolation meets regulatory requirements.",
        when: "Zone design happens during network architecture planning. Zone policies are reviewed during: security audits, compliance assessments, post-incident reviews, and whenever new applications or services are deployed.",
        where: "Zones are implemented via: firewall interfaces/security levels, VRF (Virtual Routing and Forwarding) on routers, separate VLANs/subnets, and cloud security groups/NSGs. Enforcement points are firewalls between zones.",
        how: "Step 1: Classify all systems by function and trust level. Step 2: Define zones and assign subnets. Step 3: Place firewalls between zones. Step 4: Create inter-zone policies (deny all, then allow specific). Step 5: Implement logging for all inter-zone traffic. Step 6: Test with penetration testing — verify zone isolation. Step 7: Monitor and refine policies."
      },
      realWorldExample: "Ransomware infects a user workstation in the User zone. Without zones: malware scans the entire /8 network, finds database servers, encrypts data. With zones: malware attempts to reach Server zone but inter-zone firewall blocks SMB/RDP from User→Server. Firewall logs show hundreds of denied connections → SOC alerted within 30 seconds. Blast radius: 1 workstation instead of the entire datacenter.",
      whyItMatters: "Security zones are the most important architectural defense against lateral movement. Every security framework (NIST, CIS, ISO 27001) requires network segmentation into security zones.",
      frameworks: [
        { name: "NIST SP 800-41", reference: "Guidelines on Firewalls and Firewall Policy" },
        { name: "PCI-DSS", reference: "Requirement 1 — Install and maintain network security controls" },
        { name: "ISO 27001", reference: "A.13 Communications Security — Network segmentation" }
      ],
      domainIntegration: {
        soc: "Zone context determines alert severity — User→Server traffic on unusual ports is higher priority than User→Internet",
        grc: "Zone isolation is audited for PCI-DSS, HIPAA, and SOX compliance requirements",
        dataSecurity: "Data classification aligns with zones — PII/financial data restricted to high-security zones",
        iam: "Zone boundaries enforce access control — admin access restricted to Management zone only"
      },
      operationalContext: {
        shiftRelevance: "Every alert should be classified by zone — source zone + destination zone = risk assessment",
        analystAction: "Map source/destination IPs to zones, then check if the traffic direction is expected for those zones",
        escalationTrigger: "Any traffic from low-trust zone to high-trust zone on unexpected ports = immediate investigation"
      }
    }
  ],

  // Module 110
  110: [
    {
      topic: "MPLS fundamentals",
      definition: "Multiprotocol Label Switching (MPLS) is a WAN technology that forwards packets using short labels instead of long IP addresses, enabling faster switching and traffic engineering. MPLS creates virtual paths (LSPs) across service provider networks, providing enterprise customers with private, low-latency WAN connectivity without maintaining their own infrastructure.",
      keyPoints: [
        "MPLS uses 20-bit labels between Layer 2 and Layer 3 headers",
        "Label Switch Routers (LSRs) forward based on labels, not IP lookups",
        "Label Switch Paths (LSPs) provide deterministic paths across provider networks",
        "MPLS VPN (L3VPN): Provides private routing for each customer",
        "Traffic Engineering: Control which path traffic takes, avoid congestion",
        "QoS: MPLS supports traffic classification via EXP bits in the label"
      ],
      fiveW1H: {
        what: "MPLS inserts a 32-bit shim header between Layer 2 and Layer 3 containing a 20-bit label, 3-bit EXP (QoS), 1-bit bottom-of-stack, and 8-bit TTL. Routers switch packets based on labels rather than performing full IP routing lookups. Labels are assigned and distributed by Label Distribution Protocol (LDP) or RSVP-TE.",
        why: "MPLS solves two problems: performance (label-based switching is faster than IP routing at scale) and service creation (the same physical infrastructure can provide L3VPNs, L2VPNs, and traffic-engineered paths). For enterprises, MPLS provides guaranteed SLA performance for critical applications like VoIP and video.",
        who: "Service providers operate MPLS networks. Enterprise network architects select MPLS services. WAN engineers configure customer-edge (CE) routers. SOC analysts should understand MPLS because WAN outages or misconfigurations affect alert flow from branch offices to the central SOC.",
        when: "MPLS is used for: multi-site enterprise WAN connectivity, real-time applications requiring guaranteed bandwidth, regulatory requirements for private WAN (financial, healthcare), and traffic engineering to optimize path utilization.",
        where: "MPLS operates in service provider backbone networks. Enterprise CE routers connect to provider PE (Provider Edge) routers. MPLS labels are visible in packet captures as a shim header between Ethernet and IP headers.",
        how: "Enterprise side: Configure CE router with BGP or OSPF peering to PE. Provider side: Configure MPLS LDP, VRF for customer isolation, BGP for VPNv4 route exchange. Verify: 'show mpls forwarding-table', 'show ip bgp vpnv4 vrf [name]'. Test: traceroute shows MPLS labels in transit."
      },
      realWorldExample: "Enterprise with 50 branches selects MPLS over internet VPN for their financial trading application. Result: consistent 15ms latency between branches (MPLS SLA guarantee) vs 50-200ms variable latency over internet VPN. Trading application performance: zero timeout-related trade failures in 6 months vs 12 per month on internet VPN.",
      whyItMatters: "Understanding MPLS helps you recognize WAN architecture in enterprise environments. When alerts from branch offices stop flowing, knowing whether the WAN is MPLS or internet-based determines your troubleshooting path.",
      operationalContext: {
        shiftRelevance: "MPLS WAN outage = branch offices lose connectivity to central SIEM → alert gap → investigate immediately",
        analystAction: "If branch alerts stop, check WAN status before assuming branch compromise",
        escalationTrigger: "WAN circuit down for extended period → potential monitoring blind spot for that location"
      }
    },
    {
      topic: "Internet connectivity options",
      definition: "Enterprises connect to the internet through various technologies — each with different bandwidth, reliability, and cost characteristics. Understanding these options is critical because your organization's internet architecture directly affects security monitoring coverage, failover capabilities, and attack surface.",
      keyPoints: [
        "Dedicated Internet Access (DIA): Symmetric bandwidth, SLA guarantees",
        "Broadband (Cable/DSL/Fiber): Asymmetric, cost-effective, less reliable",
        "Leased lines: Point-to-point, guaranteed bandwidth, highest cost",
        "4G/5G wireless: Mobile backup, variable performance",
        "Satellite: Global coverage, high latency, limited bandwidth",
        "Dual-homing: Two ISP connections for redundancy"
      ],
      fiveW1H: {
        what: "The portfolio of technologies available for connecting an enterprise network to the internet and external networks. Options range from consumer broadband to carrier-grade dedicated circuits, each offering different bandwidth, latency, reliability, and security characteristics.",
        why: "Internet connectivity directly affects security operations: if the SOC loses internet visibility, threat intel feeds stop, cloud SIEM connectivity drops, and VPN tunnels for remote offices fail. Understanding connectivity options helps assess single points of failure and design resilient monitoring architectures.",
        who: "WAN architects select connectivity types. Procurement negotiates ISP contracts. NOC monitors circuit health. SOC analysts should understand the organization's internet architecture to assess impact when circuits fail.",
        when: "Connectivity decisions are made during: site buildouts, WAN redesigns, business continuity planning, and cost optimization reviews. Monitor for: circuit utilization thresholds, failover events, and latency changes.",
        where: "Internet circuits terminate at: data center edge routers, branch office routers, and cloud on-ramp points. Monitor via: ISP dashboards, SNMP interface utilization, and BGP session status.",
        how: "Step 1: Assess bandwidth requirements per site. Step 2: Determine SLA requirements (uptime, latency). Step 3: Evaluate cost/performance tradeoffs. Step 4: Implement primary + backup circuits. Step 5: Configure BGP or static failover between ISPs. Step 6: Monitor utilization and failover testing."
      },
      realWorldExample: "Branch office has single broadband connection. ISP outage → branch loses all connectivity for 8 hours. No security monitoring, no VPN access. After incident: added 4G LTE backup with automatic failover. Next ISP outage: failover in 30 seconds, critical security and business traffic maintained on LTE until broadband restored.",
      whyItMatters: "Internet connectivity is the lifeline for modern security operations. Cloud SIEM, threat feeds, EDR telemetry, email security — all depend on internet access. Understanding the architecture helps you plan for failures.",
      operationalContext: {
        shiftRelevance: "ISP circuit down = monitoring gap for that site. Check if backup circuit is active.",
        analystAction: "Verify security monitoring continues on backup circuit — some backup links may not carry SIEM traffic",
        escalationTrigger: "Both primary and backup circuits down at the same site = complete monitoring blind spot"
      }
    },
    {
      topic: "SD-WAN introduction",
      definition: "Software-Defined WAN (SD-WAN) decouples the control plane from the data plane in WAN architecture, using software to intelligently route traffic across multiple WAN connections (MPLS, broadband, LTE). SD-WAN provides centralized management, application-aware routing, and significant cost savings by leveraging internet connections alongside or instead of expensive MPLS.",
      keyPoints: [
        "Centralized controller manages all branch WAN policies",
        "Application-aware routing: Critical apps use MPLS, web browsing uses broadband",
        "Automatic failover between WAN links based on real-time path quality",
        "Built-in encryption: Creates overlay tunnels across internet links",
        "Direct Internet Access (DIA): Branch traffic goes direct to cloud, not through HQ",
        "Cost savings: Replace expensive MPLS with cheaper broadband + SD-WAN intelligence"
      ],
      fiveW1H: {
        what: "SD-WAN is a technology that creates an intelligent overlay network across multiple WAN transport types. A centralized controller defines traffic policies, and edge appliances at each site make real-time routing decisions based on application type, path quality metrics (latency, jitter, loss), and business priority.",
        why: "Traditional WAN forces all traffic through hub-site firewalls, creating bottlenecks for cloud applications. SD-WAN enables direct internet access from branches for SaaS apps while keeping sensitive traffic on MPLS. This reduces latency for cloud apps and WAN costs by 40-60%.",
        who: "WAN architects evaluate SD-WAN solutions. Network engineers deploy and manage SD-WAN appliances. Security teams ensure SD-WAN encryption meets standards. SOC analysts need to understand SD-WAN because it changes traffic patterns — branch traffic may no longer traverse central security stacks.",
        when: "SD-WAN adoption is driven by: cloud migration (SaaS performance issues over backhauled WAN), cost reduction goals, MPLS contract renewals, and requirements for rapid branch deployment.",
        where: "SD-WAN appliances are deployed at: branch offices (edge), data centers (hub), and cloud on-ramp points. Centralized controller can be cloud-hosted or on-premises. Monitoring via: SD-WAN controller dashboard, SNMP, and syslog integration with SIEM.",
        how: "Step 1: Assess current WAN architecture and pain points. Step 2: Define application traffic policies (critical, default, best-effort). Step 3: Deploy SD-WAN appliances at branches and hub. Step 4: Configure policies in central controller. Step 5: Monitor path quality and application performance. Step 6: Integrate SD-WAN logs with SIEM for security visibility."
      },
      realWorldExample: "Enterprise with 100 branches: MPLS cost $50K/month. After SD-WAN: MPLS replaced by broadband at 80 sites ($8K/month), 20 critical sites keep MPLS. SD-WAN routes Office 365 direct to internet (latency drops 60%), keeps financial apps on MPLS. Monthly savings: $35K. Security concern: direct internet breakout requires local firewall or cloud security (Zscaler/SASE).",
      whyItMatters: "SD-WAN fundamentally changes where traffic flows. SOC analysts must understand that branch traffic patterns are different with SD-WAN — direct internet access means traffic may not pass through central security infrastructure.",
      operationalContext: {
        shiftRelevance: "SD-WAN DIA means branch internet traffic bypasses central firewall — ensure cloud security covers those branches",
        analystAction: "When investigating branch traffic, check SD-WAN controller for traffic routing — was it sent via MPLS or internet?",
        escalationTrigger: "SD-WAN controller showing unexpected policy changes = possible unauthorized configuration modification"
      }
    },
    {
      topic: "WAN redundancy design",
      definition: "WAN redundancy ensures that no single circuit, device, or path failure can disconnect a site from the network. Enterprise WAN redundancy includes: dual ISP connections, diverse physical paths, automatic failover mechanisms (BGP, floating static routes, SD-WAN), and geographically diverse data center connectivity.",
      keyPoints: [
        "Dual-homing: Two connections to different ISPs",
        "Diverse paths: Physical cable routes through different conduits/buildings",
        "BGP multihoming: Automatic failover between ISPs using BGP",
        "Floating static routes: Simple failover for single-homed branches",
        "WAN load balancing: Active/active utilization of multiple links",
        "RPO/RTO: Recovery objectives drive redundancy design decisions"
      ],
      fiveW1H: {
        what: "A WAN architecture design that eliminates single points of failure through redundant circuits, devices, and paths. Includes multiple WAN connections per site, automatic failover mechanisms, and load balancing across available links. Design complexity scales with the criticality of the site.",
        why: "WAN failures disconnect sites from all centralized services: email, SIEM, ERP, cloud applications. For critical sites (data centers, trading floors, hospitals), even minutes of downtime cost millions. Redundancy ensures business continuity and maintains security monitoring coverage during failures.",
        who: "WAN architects design redundancy. Network engineers implement failover. Business continuity teams define RTO/RPO requirements. SOC analysts monitor for failover events that create monitoring gaps.",
        when: "Redundancy is designed during initial WAN architecture. Test failover regularly (monthly at minimum). Review after: any WAN outage, ISP contract changes, new site deployments, or business continuity audits.",
        where: "Redundancy exists at: circuit level (multiple ISP connections), device level (redundant routers), path level (diverse physical routes), and data center level (geographically separated DCs with independent WAN).",
        how: "Step 1: Classify sites by criticality (Tier 1-3). Step 2: Define redundancy requirements per tier. Step 3: Procure diverse circuits from different ISPs. Step 4: Implement failover (BGP for multihoming, floating statics for simple sites). Step 5: Test failover by simulating circuit failure. Step 6: Document and monitor."
      },
      realWorldExample: "Data center has dual ISP connections via BGP. ISP-A fiber cut at 2 AM. BGP withdraws ISP-A routes within 90 seconds, all traffic shifts to ISP-B. SIEM shows brief alert gap (90 seconds), then monitoring resumes normally. Without redundancy: 14-hour outage until fiber repair. Business impact: $2M avoided.",
      whyItMatters: "WAN redundancy directly affects your security monitoring. When a circuit fails, knowing the redundancy architecture tells you whether monitoring continues on the backup path or whether you have a blind spot to investigate.",
      operationalContext: {
        shiftRelevance: "WAN failover events cause brief alert gaps — distinguish from actual monitoring failures",
        analystAction: "After WAN failover, verify SIEM is receiving logs from affected site on the backup circuit",
        escalationTrigger: "WAN failover without corresponding ISP/circuit outage notification = investigate possible link manipulation"
      }
    }
  ],

  // Module 111
  111: [
    {
      topic: "802.11 standards and frequencies",
      definition: "The 802.11 family of standards defines how wireless LANs operate across different frequency bands and speeds. From 802.11a/b/g through 802.11ax (Wi-Fi 6) and 802.11be (Wi-Fi 7), each standard introduces improvements in speed, range, and capacity. Understanding these standards helps identify which devices are on the network and what capabilities (and vulnerabilities) they have.",
      keyPoints: [
        "2.4 GHz: Longer range, more interference, 3 non-overlapping channels (1, 6, 11)",
        "5 GHz: Shorter range, less interference, 25 non-overlapping channels",
        "6 GHz: Wi-Fi 6E/7, cleanest spectrum, shortest range",
        "802.11n (Wi-Fi 4): MIMO, up to 600 Mbps, both bands",
        "802.11ac (Wi-Fi 5): MU-MIMO, up to 3.5 Gbps, 5 GHz only",
        "802.11ax (Wi-Fi 6): OFDMA, up to 9.6 Gbps, both bands, better density"
      ],
      fiveW1H: {
        what: "IEEE 802.11 is a family of standards governing wireless local area network (WLAN) communication. Each standard defines: frequency band (2.4/5/6 GHz), modulation scheme (OFDM, OFDMA), channel width (20/40/80/160 MHz), MIMO capabilities, and maximum theoretical throughput. Backward compatibility ensures older devices work with newer APs.",
        why: "Wireless networks are the most common attack surface in enterprise environments because they extend beyond physical walls. Understanding which 802.11 standard is in use tells you: the security capabilities available, the potential vulnerabilities, and whether legacy devices with weak encryption might be on the network.",
        who: "Wireless engineers design and deploy WLANs. Security teams audit wireless configurations. SOC analysts detect rogue APs and wireless attacks. Penetration testers exploit wireless vulnerabilities as an entry point.",
        when: "Standard selection matters during: WLAN design/upgrade, security assessments (is WPA3 supported?), device inventory (identify legacy clients), and capacity planning (how many concurrent users per AP?).",
        where: "802.11 operates in ISM (2.4 GHz) and U-NII (5/6 GHz) frequency bands. APs are deployed throughout office buildings, warehouses, campuses. Monitor via wireless controller dashboard, WIDS/WIPS sensors, and packet captures with tools like Wireshark (monitor mode).",
        how: "Step 1: Survey the RF environment (site survey). Step 2: Select appropriate standard and band for each area. Step 3: Configure channel plan (avoid overlap). Step 4: Set transmit power levels. Step 5: Enable WPA3-Enterprise where possible. Step 6: Deploy WIDS sensors for rogue detection. Step 7: Monitor client associations and RF interference."
      },
      realWorldExample: "Security audit discovers 15 802.11b clients (printers, old IoT sensors) forcing APs to maintain 802.11b compatibility mode. This: reduces network performance for all clients, requires supporting WEP/WPA-TKIP (weak encryption), and creates downgrade attack opportunities. Fix: disable 802.11b on all APs, upgrade or isolate legacy devices.",
      whyItMatters: "Legacy wireless standards introduce security weaknesses. Knowing what's on your wireless network — and what standards they support — is essential for maintaining a secure wireless environment.",
      operationalContext: {
        shiftRelevance: "Legacy 802.11b/g devices may force weak encryption — monitor for old clients on secure SSIDs",
        analystAction: "Review wireless client inventory for devices forcing legacy compatibility modes",
        escalationTrigger: "Unknown 802.11 clients appearing on corporate SSID with legacy protocol support"
      }
    },
    {
      topic: "WPA2/WPA3 security",
      definition: "WPA2 (Wi-Fi Protected Access 2) and WPA3 are the current wireless security standards. WPA2-Enterprise uses 802.1X/RADIUS for per-user authentication with AES-CCMP encryption. WPA3 adds Simultaneous Authentication of Equals (SAE), replacing the vulnerable PSK 4-way handshake and providing forward secrecy — capturing today's traffic doesn't help decrypt it later.",
      keyPoints: [
        "WPA2-Personal (PSK): Shared password, vulnerable to offline dictionary attacks",
        "WPA2-Enterprise: Per-user 802.1X authentication via RADIUS, unique keys per session",
        "WPA3-SAE: Replaces PSK with Dragonfly handshake, resistant to offline attacks",
        "Forward secrecy: Each session uses unique keys — past captures can't be decrypted",
        "PMF (Protected Management Frames): Prevents deauthentication attacks",
        "OWE (Opportunistic Wireless Encryption): Encrypts open networks without passwords"
      ],
      fiveW1H: {
        what: "WPA2/WPA3 are security protocols that protect wireless communication through authentication and encryption. WPA2 uses a 4-way handshake with AES-CCMP encryption. WPA3 introduces SAE (Simultaneous Authentication of Equals) for stronger key exchange, mandatory PMF (Protected Management Frames), and 192-bit security suite for enterprise.",
        why: "Wireless traffic travels through air — anyone within range can capture it. Without strong encryption, all data is readable. WPA2-PSK is vulnerable to offline dictionary attacks (capture handshake, crack offline). WPA3-SAE eliminates this attack entirely. Enterprise environments should use WPA2/WPA3-Enterprise for individual authentication.",
        who: "Wireless security engineers configure WPA standards. Penetration testers test for WPA weaknesses. SOC analysts monitor for deauthentication attacks and unauthorized authentication attempts. All users connect through WPA-protected SSIDs.",
        when: "WPA3 should be deployed on all new infrastructure. WPA2-Enterprise remains acceptable where WPA3 client support is limited. Monitor for: deauthentication floods (WPA2 vulnerability), PMKID captures (WPA2-PSK attack), and WPA downgrade attempts.",
        where: "WPA is configured on wireless access points and controllers. Authentication servers (RADIUS) handle WPA-Enterprise credentials. Monitor via: wireless controller logs, WIDS alerts, and SIEM wireless event correlation.",
        how: "Step 1: Configure WPA3-Enterprise on primary SSID. Step 2: If WPA3 not supported by all clients, use WPA2-Enterprise with WPA3 transition mode. Step 3: Enable PMF (mandatory for WPA3, optional for WPA2). Step 4: Configure RADIUS server for 802.1X. Step 5: Disable WPA-TKIP and any pre-WPA2 protocols. Step 6: Monitor for deauth attacks with WIDS."
      },
      realWorldExample: "Attacker in parking lot captures WPA2-PSK 4-way handshake using aircrack-ng suite. Runs hashcat offline against captured handshake with dictionary + rules. Company's Wi-Fi password 'CompanyWifi2024!' cracked in 4 hours. Full network access gained. With WPA3-SAE: handshake capture is useless — SAE prevents offline cracking entirely.",
      whyItMatters: "WPA is the encryption that protects all your wireless traffic. Understanding the difference between WPA2-PSK (crackable) and WPA3-SAE (resistant) determines whether your wireless network is a liability or a secure transport.",
      operationalContext: {
        shiftRelevance: "Deauthentication flood alerts indicate active wireless attack — someone is trying to capture handshakes",
        analystAction: "Check for deauth frames targeting specific clients or BSSIDs — correlate with physical location",
        escalationTrigger: "Mass deauthentication events followed by new client associations = active wireless attack in progress"
      }
    },
    {
      topic: "Wireless controller concepts",
      definition: "A Wireless LAN Controller (WLC) centralizes the management of all access points in an enterprise. Instead of configuring each AP individually, the WLC pushes configurations, manages RF settings, handles client roaming, and enforces security policies across hundreds of APs. This centralized architecture also provides a single point for security monitoring and wireless threat detection.",
      keyPoints: [
        "Lightweight APs (LAPs): No local configuration, controlled entirely by WLC",
        "CAPWAP tunnel: Control + data traffic between AP and WLC",
        "Centralized vs FlexConnect: All traffic through WLC vs local switching at AP",
        "RF management: Auto-adjusts channels and power across all APs",
        "Client roaming: Seamless handoff between APs without re-authentication",
        "WIDS/WIPS: Built-in rogue detection and containment capabilities"
      ],
      fiveW1H: {
        what: "A WLC is a centralized device that manages all wireless access points in an enterprise network. APs operate in lightweight mode, forwarding management and often data traffic through CAPWAP tunnels to the controller. The WLC handles: SSID configuration, security policies, RF management, client authentication, and rogue AP detection.",
        why: "Managing 500 APs individually is operationally impossible. A WLC ensures consistent security policies across all APs, provides centralized logging for SIEM integration, enables coordinated rogue AP detection, and simplifies compliance auditing by providing a single management plane.",
        who: "Wireless engineers manage WLCs. Security teams audit WLC configurations. SOC analysts query WLC for client associations, rogue AP detections, and wireless attack alerts. NOC monitors AP health and RF conditions.",
        when: "WLC is essential for: enterprise deployments with 10+ APs, environments requiring centralized security policy, campuses with client roaming requirements, and organizations subject to wireless compliance audits.",
        where: "WLC deployed in: data center (centralized model), at each site (distributed model), or cloud-hosted (Meraki, Aruba Central). APs deployed throughout facility. Monitor via: WLC dashboard, SNMP, syslog to SIEM.",
        how: "Step 1: Deploy WLC in HA pair for redundancy. Step 2: Configure SSIDs, security profiles, and RF profiles. Step 3: Join APs to WLC via CAPWAP. Step 4: Configure WIDS for rogue detection. Step 5: Integrate WLC syslog with SIEM. Step 6: Monitor client associations, RF health, and security events."
      },
      realWorldExample: "WLC WIDS detects a new AP with same SSID as corporate SSID but different BSSID — rogue AP. WLC automatically: classifies it as malicious, alerts SOC via syslog, optionally sends deauth frames to prevent client connections. SOC investigates physical location using WLC's AP proximity data. Rogue AP found in janitorial closet, powered by USB battery. Removed within 20 minutes.",
      whyItMatters: "The WLC is your central nervous system for wireless security. Its logs and alerts provide visibility into the wireless domain that you cannot get any other way.",
      operationalContext: {
        shiftRelevance: "WLC generates rogue AP alerts, deauth events, and authentication failures — key wireless security telemetry",
        analystAction: "Check WLC for rogue AP classifications and verify they're not false positives (neighboring APs)",
        escalationTrigger: "Rogue AP detected with matching corporate SSID = evil twin attack, investigate immediately"
      }
    },
    {
      topic: "Wireless attack vectors",
      definition: "Wireless networks face unique attack vectors that wired networks don't: evil twin APs (fake access points mimicking corporate SSIDs), deauthentication attacks (forcing clients to disconnect), KARMA attacks (responding to all probe requests), and RF jamming (denying wireless service). Understanding these attacks is essential for wireless security monitoring.",
      keyPoints: [
        "Evil twin: Rogue AP mimics corporate SSID to capture credentials",
        "Deauthentication: Forged management frames force client disconnects",
        "KARMA/MANA: Responds to any probe request, lures clients to connect",
        "WPS PIN brute force: 11,000 combinations to crack Wi-Fi Protected Setup",
        "KRACK: Key Reinstallation Attack against WPA2 4-way handshake",
        "RF jamming: Deliberate interference denying wireless service"
      ],
      fiveW1H: {
        what: "A collection of attack techniques specific to the wireless medium. Because Wi-Fi signals travel through air and can be captured by anyone in range, wireless networks face attacks impossible on wired networks: passive eavesdropping, rogue access points, management frame spoofing, and RF-layer denial of service.",
        why: "Wireless is often the easiest attack surface — it extends beyond physical security perimeters. An attacker doesn't need physical access to a building; they can operate from a parking lot, neighboring building, or passing vehicle. Many organizations invest heavily in perimeter security while leaving wireless poorly defended.",
        who: "Penetration testers use these techniques for security assessments. Attackers exploit them for initial access. SOC analysts detect and respond to wireless attacks. Wireless security engineers implement countermeasures.",
        when: "Wireless attacks can occur anytime, but are more common during: physical security assessments, targeted attacks against specific organizations, events with many attendees (conferences, meetings), and in shared office buildings.",
        where: "Wireless attacks originate from: within or near the target's radio coverage area. Tools like high-gain antennas extend attack range significantly. Detection occurs at: WIDS sensors, WLC rogue detection, client anomaly analysis, and physical RF surveys.",
        how: "Evil twin: airbase-ng creates fake AP with target SSID. Deauth: aireplay-ng sends forged deauthentication frames. KARMA: hostapd-mana responds to all probe requests. Detection: WIDS sensors monitor for duplicate SSIDs, unusual BSSIDs, deauth floods, and RF anomalies. Prevention: WPA3-Enterprise, PMF, 802.11w, and physical RF monitoring."
      },
      realWorldExample: "Red team assessment: Operator sets up evil twin AP matching 'CorpWiFi' SSID in parking lot with stronger signal. Sends deauth frames to disconnect legitimate clients. Clients reconnect to evil twin with stronger signal. Captive portal captures WPA2-Enterprise credentials from 15 users in 30 minutes. Countermeasure: WPA3 with PMF prevents deauth, WIDS detects evil twin within 60 seconds.",
      whyItMatters: "Wireless attacks bypass all your perimeter security. An evil twin in a parking lot can capture more credentials in an hour than a phishing campaign collects in a week. Understanding these attacks is essential for defense.",
      operationalContext: {
        shiftRelevance: "WIDS alerts for rogue APs and deauth floods are high-priority wireless security events",
        analystAction: "Correlate WIDS rogue AP alert with physical security — determine if someone is nearby conducting an attack",
        escalationTrigger: "Evil twin with matching corporate SSID + concurrent deauthentication flood = active wireless attack"
      }
    }
  ],

  // Module 112
  112: [
    {
      topic: "Why network automation matters",
      definition: "Network automation eliminates manual, error-prone configuration tasks by using scripts, APIs, and orchestration tools to manage network devices at scale. In a network with 500 switches, manually updating an ACL on each device takes days and risks inconsistencies. Automation does it in minutes with guaranteed consistency — and creates an auditable record of every change.",
      keyPoints: [
        "Manual configuration is the #1 cause of network outages (human error)",
        "Automation ensures consistency: same config applied identically across 500 devices",
        "Speed: Deploy ACL change to entire network in minutes, not days",
        "Audit trail: Every automated change is logged and version-controlled",
        "Compliance: Automated configuration checks verify standards continuously",
        "Scale: Modern networks are too large for manual management"
      ],
      fiveW1H: {
        what: "The practice of using software tools to configure, manage, test, and deploy network infrastructure. Ranges from simple scripts (Python + SSH) to full platforms (Ansible, Puppet, Chef) to controller-based approaches (Cisco DNA Center, SD-WAN controllers).",
        why: "Human error causes 40-80% of network outages. At enterprise scale, manual configuration is both impractical and dangerous. Automation provides: consistency (same change everywhere), speed (minutes vs days), auditability (every change recorded), and compliance (continuous verification against standards).",
        who: "Network engineers write and maintain automation scripts. NetDevOps teams build automation pipelines. Security teams use automation for compliance verification. SOC analysts benefit from consistent, well-documented networks that are easier to investigate.",
        when: "Automation should be used for: repetitive tasks (VLAN provisioning, ACL updates), compliance auditing (configuration drift detection), incident response (automated containment), and change management (templated, tested deployments).",
        where: "Automation platforms run on management servers or cloud. They connect to network devices via: SSH/NETCONF (CLI/API), SNMP (monitoring), REST APIs (controllers), and YANG models (structured data). Changes are deployed from central systems to distributed devices.",
        how: "Step 1: Identify repetitive manual tasks. Step 2: Choose automation tool (Ansible for simplicity, Python for flexibility). Step 3: Build templates for common configurations. Step 4: Test in lab environment. Step 5: Deploy with version control and approval workflows. Step 6: Monitor for configuration drift."
      },
      realWorldExample: "Security team discovers a critical vulnerability requiring ACL update on all 300 switches within 4 hours. Manual approach: 2 engineers, 300 SSH sessions, estimated 16 hours, high error risk. Automated approach: Ansible playbook written in 30 minutes, tested on 5 devices in 10 minutes, deployed to 300 devices in 15 minutes. All devices verified consistent. Vulnerability window: 1 hour vs 16+ hours.",
      whyItMatters: "Network automation isn't just an efficiency tool — it's a security tool. Faster, consistent deployments mean smaller vulnerability windows and fewer configuration errors that create security gaps.",
      operationalContext: {
        shiftRelevance: "Automated configuration changes are logged — verify they came from authorized automation systems",
        analystAction: "Distinguish between automated config changes (expected, logged) and manual SSH sessions (unexpected, investigate)",
        escalationTrigger: "Configuration changes from non-automation source during non-change-window = unauthorized modification"
      }
    },
    {
      topic: "Configuration management concepts",
      definition: "Configuration management ensures that network device configurations are: version-controlled (every change tracked), compliant (matching organizational standards), consistent (no drift between devices), and recoverable (baseline configs available for restoration). Tools like Ansible, RANCID, and Oxidized automate configuration backup, comparison, and compliance checking.",
      keyPoints: [
        "Configuration backup: Automated, scheduled backup of all device configs",
        "Version control: Git tracks every configuration change with attribution",
        "Drift detection: Compare running config against approved baseline",
        "Compliance checking: Verify configs meet security standards (CIS benchmarks)",
        "Rollback capability: Restore known-good configuration after failed change",
        "Golden template: Standardized base configuration for each device role"
      ],
      fiveW1H: {
        what: "A discipline that maintains network device configurations in a known, documented, and version-controlled state. Includes: baseline management, change tracking, drift detection, compliance verification, and disaster recovery of configurations.",
        why: "Configuration drift is a silent threat — small unauthorized changes accumulate until the network no longer matches documentation. During an incident, you need accurate network documentation. Configuration management ensures you always know what the network looks like and can restore it to a known-good state.",
        who: "Network operations teams manage day-to-day configurations. Security teams define configuration standards. Compliance auditors verify adherence. SOC analysts rely on accurate configurations for investigation context.",
        when: "Configuration management is continuous: backups run daily, compliance checks run weekly, drift detection runs after every change window. Restore from backup when: failed change causes outage, device hardware failure, or security incident requires rollback.",
        where: "Configuration management tools (Oxidized, RANCID, Ansible) run on management servers. Configs stored in: Git repositories (version control), CMDB (asset management), and backup systems (disaster recovery).",
        how: "Step 1: Deploy config backup tool (Oxidized for network devices). Step 2: Schedule daily backups to Git repository. Step 3: Define golden templates for each device role. Step 4: Configure drift detection alerts. Step 5: Implement change management workflow (approval → deploy → verify → backup). Step 6: Test restore procedures quarterly."
      },
      realWorldExample: "Midnight: engineer makes 'quick fix' to core router ACL without change ticket. Tuesday: intermittent connectivity issues reported. Thursday: SOC investigates, runs config diff against baseline — discovers unauthorized ACL change allowing traffic that should be blocked. With config management: drift alert fired Monday morning, unauthorized change detected in 8 hours instead of 4 days.",
      whyItMatters: "You can't secure what you can't see. If you don't know what your network configuration looks like, you can't detect unauthorized changes, investigate incidents accurately, or recover from failures.",
      operationalContext: {
        shiftRelevance: "Config drift alerts indicate unauthorized or undocumented changes — investigate as potential security event",
        analystAction: "Compare current config against last-known-good baseline when investigating network anomalies",
        escalationTrigger: "Configuration changes to security-critical devices (firewalls, core routers) outside change windows"
      }
    },
    {
      topic: "Network monitoring APIs",
      definition: "Modern network devices expose REST APIs, NETCONF, and RESTCONF interfaces that allow programmatic access to device status, statistics, and configuration. These APIs enable real-time monitoring integration, automated data collection, and custom dashboards — replacing manual CLI checks with automated, scalable network visibility.",
      keyPoints: [
        "REST API: HTTP-based, JSON responses, used by modern controllers (DNA Center, Meraki)",
        "NETCONF: XML-based, SSH transport, structured configuration management",
        "RESTCONF: REST + YANG models, combines REST simplicity with data modeling",
        "gRPC/gNMI: High-performance telemetry streaming from network devices",
        "Webhooks: Devices push events to monitoring systems in real-time",
        "API authentication: Token-based auth prevents unauthorized access to network data"
      ],
      fiveW1H: {
        what: "Programmatic interfaces exposed by network devices and controllers that allow software to query status, retrieve statistics, modify configurations, and subscribe to event streams. APIs replace CLI screen-scraping with structured, parseable data exchange.",
        why: "CLI-based monitoring doesn't scale — you can't SSH into 500 devices every 5 minutes to check status. APIs enable: real-time telemetry collection, automated health monitoring, integration with SIEM/SOAR platforms, and custom security dashboards that provide instant network visibility.",
        who: "Network automation engineers build API integrations. SIEM engineers configure API-based log collection. SOC analysts benefit from richer, real-time network data. Security teams use APIs for automated compliance verification.",
        when: "API-based monitoring provides: real-time streaming telemetry (gNMI), periodic polling (REST/SNMP), event-driven notifications (webhooks), and on-demand queries (REST API calls during investigation).",
        where: "APIs are available on: network controllers (DNA Center, Meraki Dashboard), modern switches and routers (NETCONF/RESTCONF), cloud infrastructure (AWS/Azure APIs), and security platforms (firewall APIs).",
        how: "Step 1: Identify available APIs on your network devices. Step 2: Obtain API credentials/tokens. Step 3: Test with basic GET requests (curl or Postman). Step 4: Build Python scripts for automated data collection. Step 5: Integrate with SIEM via API connectors. Step 6: Build dashboards from API data. Step 7: Secure API access with tokens and IP restrictions."
      },
      realWorldExample: "SOC needs to check the status of all 200 switch ports during an incident — are any in err-disabled state? CLI approach: SSH to 50 switches, run 'show interface status' on each, manually scan output. API approach: Python script hits Meraki Dashboard API, queries all switch ports, filters for err-disabled, returns results in 3 seconds. Investigation time: 3 seconds vs 45 minutes.",
      whyItMatters: "APIs transform network data from something you manually check into something that's automatically available, searchable, and actionable. This is the foundation of modern network security operations.",
      operationalContext: {
        shiftRelevance: "API-based monitoring provides real-time network visibility without manual checks",
        analystAction: "Use API queries during investigation to rapidly check device status across the entire network",
        escalationTrigger: "API authentication failures from unknown sources = possible unauthorized access attempt to network management"
      }
    },
    {
      topic: "Automation security considerations",
      definition: "Network automation introduces new security risks: automation credentials with broad network access, API keys stored in scripts, automated changes that could be hijacked, and the potential for a single compromised automation server to affect every device in the network. Securing the automation infrastructure is as critical as securing the network itself.",
      keyPoints: [
        "Automation credentials = keys to the entire network — protect accordingly",
        "Secrets management: Never hardcode credentials in scripts (use vault/env vars)",
        "Least privilege: Automation accounts should only have permissions they need",
        "Audit logging: Every automated action must be logged with attribution",
        "Change validation: Automated changes should include pre/post verification",
        "Blast radius: Limit what a single automation job can affect"
      ],
      fiveW1H: {
        what: "The security practices, controls, and architectures needed to protect network automation systems from compromise and misuse. Includes: credential management, access control, audit logging, change validation, and blast radius limitation.",
        why: "An automation system with credentials for every network device is the ultimate privilege escalation target. If an attacker compromises the Ansible server, they have SSH access to every switch, router, and firewall in the organization. The automation tool becomes a single point of compromise for the entire network.",
        who: "Security architects design secure automation infrastructure. Network engineers implement security controls on automation platforms. SOC analysts monitor automation systems for anomalous activity. Penetration testers target automation infrastructure as a high-value target.",
        when: "Security considerations should be designed in from the start of any automation initiative. Review during: automation platform upgrades, security assessments, after any automation-related incident, and during compliance audits.",
        where: "Automation security applies to: automation servers (Ansible/Puppet/Chef), CI/CD pipelines (GitLab/Jenkins), secrets management (HashiCorp Vault), API gateways, and the network of trust between automation systems and managed devices.",
        how: "Step 1: Use secrets manager for all credentials (never hardcode). Step 2: Implement least-privilege automation accounts. Step 3: Require MFA for automation platform access. Step 4: Log all automation actions to SIEM. Step 5: Implement change approval workflows. Step 6: Limit blast radius (group devices, require approval for large-scale changes). Step 7: Regular penetration testing of automation infrastructure."
      },
      realWorldExample: "Incident: Ansible server compromised via unpatched web UI. Attacker discovers SSH keys for all 400 network devices stored in plaintext inventory file. Executes playbook that adds rogue ACL entries to every switch — creating backdoor access across entire network. Root cause: credentials stored in plaintext, no MFA on automation platform, no change alerting. Fix: vault-based secrets, MFA, SIEM alerting on automation jobs.",
      whyItMatters: "Automation is a force multiplier — for both defenders and attackers. A secure automation platform protects your entire network. A compromised one gives an attacker everything at once.",
      operationalContext: {
        shiftRelevance: "Monitor automation platform login events and job executions — these are high-value security events",
        analystAction: "Alert on: off-hours automation jobs, failed authentication to automation systems, large-scope playbook executions",
        escalationTrigger: "Automation system executing unscheduled jobs affecting security devices = possible compromise"
      }
    }
  ],

  // Module 113
  113: [
    {
      topic: "OSI-based isolation",
      definition: "OSI-based troubleshooting means systematically working through network layers to isolate where a problem occurs. Start at Layer 1 (physical: is the cable connected?), then Layer 2 (data link: is the MAC learning?), Layer 3 (network: is there a route?), Layer 4 (transport: is the port open?), and up through the application. This eliminates variables methodically instead of guessing.",
      keyPoints: [
        "Layer 1: Check cables, link lights, speed/duplex negotiation",
        "Layer 2: Check MAC table, VLAN assignment, STP port state",
        "Layer 3: Check IP address, subnet mask, default gateway, routing",
        "Layer 4: Check TCP/UDP connectivity, firewall rules, NAT translations",
        "Layer 7: Check application configuration, DNS resolution, proxy settings",
        "Bottom-up approach: Most efficient for unknown problems"
      ],
      fiveW1H: {
        what: "A systematic troubleshooting methodology that uses the OSI model layers as a checklist. By verifying each layer sequentially (bottom-up or top-down), you eliminate variables and isolate the fault layer efficiently. Each layer has specific tools and verification commands.",
        why: "Random troubleshooting wastes time. An engineer who jumps to checking DNS (Layer 7) when the cable is unplugged (Layer 1) will never find the problem. OSI-based isolation ensures you don't skip fundamental checks and systematically narrow down the root cause.",
        who: "All network engineers use this methodology. SOC analysts apply it when verifying connectivity during investigations. Help desk uses simplified versions for first-line troubleshooting. CCNA and CCNP exams test OSI troubleshooting extensively.",
        when: "Use for: any connectivity complaint, network outage investigation, performance degradation analysis, and post-change verification. Start bottom-up for unknown problems, top-down when you suspect application issues.",
        where: "Each layer is verified on different devices: L1 at the physical port, L2 on the switch, L3 on the router, L4 on the firewall, L7 on the server/client. Tools vary by layer: cable testers (L1), show mac address-table (L2), show ip route (L3), telnet port-test (L4).",
        how: "Step 1: L1 — Check link light, cable, speed/duplex. Step 2: L2 — Check MAC in switch CAM table, VLAN correct, STP forwarding. Step 3: L3 — Ping default gateway, check route to destination, verify ACLs. Step 4: L4 — Telnet to destination port, check firewall logs. Step 5: L7 — Test application directly, check DNS, verify proxy."
      },
      realWorldExample: "User reports: 'I can't access the CRM application.' Junior admin spends 45 minutes checking CRM server logs. Senior admin starts at L1: link light on? Yes. L2: MAC learned on switch? Yes. L3: Can user ping gateway? No. Issue found in 2 minutes: DHCP lease expired, user has APIPA address (169.254.x.x). Fix: renew DHCP lease.",
      whyItMatters: "OSI-based troubleshooting is the most efficient method for isolating network problems. It prevents you from wasting time on the wrong layer and gives you a consistent, repeatable approach.",
      operationalContext: {
        shiftRelevance: "Before treating a connectivity issue as a security incident, run through OSI layers to rule out infrastructure problems",
        analystAction: "Use bottom-up OSI verification before escalating connectivity complaints as potential attacks",
        escalationTrigger: "All OSI layers check clean but connectivity still fails = possible traffic interception or advanced attack"
      }
    },
    {
      topic: "Log analysis for networking",
      definition: "Network device logs (syslog) provide a timeline of every significant event: interface state changes, routing protocol events, security violations, configuration changes, and hardware failures. Network log analysis differs from endpoint logging — you're looking at infrastructure events that affect connectivity, performance, and security for entire network segments rather than individual hosts.",
      keyPoints: [
        "Syslog severity levels: 0 (Emergency) through 7 (Debug)",
        "Key log sources: switches (port events), routers (routing), firewalls (permit/deny)",
        "Interface up/down: May indicate link failure, cable issue, or device reboot",
        "Routing protocol events: Neighbor up/down, route changes, authentication failures",
        "Security events: ACL denies, 802.1X failures, port security violations",
        "Timestamps and NTP: Synchronized time is critical for log correlation"
      ],
      fiveW1H: {
        what: "The process of collecting, parsing, and analyzing log messages generated by network infrastructure devices. Network logs capture events at the infrastructure level — they show what the network itself is doing, not just what endpoints are sending through it.",
        why: "Network logs are your infrastructure timeline. During an investigation, they answer: when did this link fail? which route changed? was this traffic blocked by an ACL? did a new device connect to this port? Without network logs, you're blind to the infrastructure layer.",
        who: "NOC engineers monitor network logs for operational issues. SOC analysts correlate network logs with security events. Network engineers review logs for troubleshooting. Compliance auditors review log retention and completeness.",
        when: "Log analysis is continuous (via SIEM correlation) and on-demand (during incident investigation). Focus on: interface state changes during outages, routing events during connectivity issues, ACL denies during security investigations, and config change events during unauthorized modification detection.",
        where: "Logs originate from: switches, routers, firewalls, wireless controllers, load balancers, and DNS/DHCP servers. Collected via syslog to centralized logging server or SIEM. Stored per retention policy (typically 90 days active, 1 year archive).",
        how: "Step 1: Configure syslog on all network devices pointing to central collector. Step 2: Ensure NTP synchronization across all devices. Step 3: Set appropriate severity levels (informational minimum, debug only for troubleshooting). Step 4: Create SIEM correlation rules for critical network events. Step 5: Establish baseline — know what normal looks like. Step 6: Build dashboards for key metrics."
      },
      realWorldExample: "2 AM: SIEM alerts on 'multiple interface down' on core switch. Network logs show: 23 ports went down simultaneously, all in Building 3. Cross-reference with power monitoring: UPS failure in Building 3 IDF closet. Root cause: power failure, not network attack. Without logs: SOC might have spent hours investigating a security incident.",
      whyItMatters: "Network logs provide context that no other data source can. They tell you the story of the infrastructure — and that story often explains what's happening at higher layers.",
      operationalContext: {
        shiftRelevance: "Correlate network device logs with security events — infrastructure changes often explain alert patterns",
        analystAction: "When investigating, always check network logs for concurrent infrastructure events that explain the behavior",
        escalationTrigger: "Configuration change logs from network devices outside change management windows"
      }
    },
    {
      topic: "Common failure patterns",
      definition: "Network failures follow predictable patterns that experienced engineers recognize instantly. Understanding these patterns — broadcast storms, routing loops, MTU black holes, asymmetric routing, and spanning tree failures — dramatically reduces troubleshooting time because you can match symptoms to known causes rather than investigating from scratch.",
      keyPoints: [
        "Broadcast storm: 100% CPU on switches, network-wide slowdown, STP failure",
        "Routing loop: TTL expired messages, packet loss, traceroute shows repeated hops",
        "MTU black hole: Large packets dropped, small pings work, applications fail",
        "Asymmetric routing: Firewalls drop return traffic because they didn't see the initial flow",
        "DNS failure: Everything 'seems down' but the network is fine",
        "DHCP exhaustion: New devices can't connect, existing connections work"
      ],
      fiveW1H: {
        what: "Recurring categories of network failures with distinct symptom signatures. Each pattern has specific symptoms, common causes, and proven remediation steps. Recognizing patterns allows rapid diagnosis without exhaustive troubleshooting.",
        why: "Most network problems fall into a small number of patterns. An engineer who recognizes 'all pings work but HTTPS fails' as an MTU black hole can fix it in 5 minutes. Without pattern recognition, the same problem might take hours of packet capture and analysis.",
        who: "Network engineers diagnose failure patterns. NOC teams monitor for pattern indicators. SOC analysts should recognize network failure patterns to distinguish from security incidents — a broadcast storm looks very different from a DDoS but shares some symptoms.",
        when: "Pattern recognition applies during: real-time troubleshooting, post-incident analysis, proactive monitoring (detecting patterns before they cause outages), and capacity planning (recognizing patterns that indicate approaching limits).",
        where: "Failure patterns manifest across the network: broadcast storms affect L2 domains, routing loops appear in traceroutes, MTU issues show in packet captures, asymmetric routing appears in firewall session tables.",
        how: "Step 1: Collect symptoms (what works, what doesn't). Step 2: Match against known patterns. Step 3: Verify with targeted tests. Step 4: Apply pattern-specific fix. Step 5: Verify resolution. Step 6: Document for future reference."
      },
      realWorldExample: "Symptoms: Users report intermittent connectivity. SIEM shows massive spike in broadcast traffic. Switch CPUs at 98%. Pattern match: broadcast storm. Check STP: root bridge changed to access switch with no BPDU guard. A user plugged a small switch into two ports creating a loop. Fix: enable BPDU guard + loop guard. Resolution: 5 minutes (vs hours without pattern recognition).",
      whyItMatters: "Pattern recognition is what separates a senior network engineer from a junior one. Learning common failure patterns gives you years of experience condensed into immediate, actionable knowledge.",
      operationalContext: {
        shiftRelevance: "Know the difference between DDoS symptoms and broadcast storm symptoms — treatment is completely different",
        analystAction: "Match symptoms to known failure patterns before investigating as security event",
        escalationTrigger: "Symptoms don't match any known failure pattern + normal infrastructure checks are clean = investigate as potential attack"
      }
    },
    {
      topic: "Documentation and handover",
      definition: "Network documentation includes topology diagrams, IP address plans, device inventories, configuration baselines, and operational procedures. Effective handover means the next engineer (or SOC analyst) can understand the network without asking the person who built it. In incident response, documentation quality directly affects investigation speed.",
      keyPoints: [
        "Topology diagrams: Physical and logical views, updated after every change",
        "IP address management (IPAM): Authoritative source for address assignments",
        "Configuration baselines: Known-good configs for every device",
        "Runbooks: Step-by-step procedures for common operational tasks",
        "Change log: Record of every modification with who/what/when/why",
        "Handover: Shift notes, known issues, pending changes"
      ],
      fiveW1H: {
        what: "The practice of creating, maintaining, and sharing network documentation that provides complete visibility into network architecture, configurations, and operational state. Includes both static documentation (diagrams, IP plans) and dynamic documentation (change logs, shift notes).",
        why: "During a security incident, documentation quality determines investigation speed. If you need to find the subnet for VLAN 45 and there's no IPAM, you're manually checking switch configs. If the topology diagram is outdated, you're tracing wrong paths. Good documentation saves hours during incidents and prevents misconfigurations during changes.",
        who: "Network engineers create and maintain documentation. SOC analysts consume documentation during investigations. Change managers require documentation updates for approvals. Compliance auditors review documentation completeness.",
        when: "Documentation should be updated: after every change (immediately), during scheduled reviews (monthly), after incidents (lessons learned), and during audits (verification). Shift handover notes should be created at every shift change.",
        where: "Documentation lives in: wiki/SharePoint (topology diagrams, procedures), IPAM tools (IP address management), Git (configuration files), CMDB (asset inventory), and ticketing systems (change records).",
        how: "Step 1: Create baseline documentation (topology, IPAM, config backups). Step 2: Integrate documentation updates into change management workflow — no change approved without documentation plan. Step 3: Automate where possible (auto-generated topology from CDP/LLDP, automated config backup). Step 4: Review quarterly for accuracy. Step 5: Include documentation quality in team KPIs."
      },
      realWorldExample: "Incident response: Lateral movement detected from 10.30.5.22. With good documentation: IPAM lookup → Finance printer on Floor 3, Port Gi0/12 on Switch FIN-3-SW1. Topology diagram shows it connects to FIN-DIST-1 uplink. Response: isolate port in 30 seconds. Without documentation: 'What's 10.30.5.22?' → check 5 switches manually → find it in 20 minutes. Attacker had 19.5 extra minutes of access.",
      whyItMatters: "Documentation is a security tool. The speed of your incident response is directly proportional to the quality of your network documentation. Every minute you spend looking up information is a minute the attacker has to expand their access.",
      operationalContext: {
        shiftRelevance: "Shift handover notes prevent duplicate investigations and ensure continuity across SOC shifts",
        analystAction: "Always update investigation notes in real-time — the next analyst needs your context",
        escalationTrigger: "Network documentation doesn't match reality (unknown devices, undocumented subnets) = shadow IT or compromise"
      }
    }
  ],

  // Module 114
  114: [
    {
      topic: "SNMP fundamentals",
      definition: "Simple Network Management Protocol (SNMP) is the standard protocol for monitoring and managing network devices. SNMP agents on network devices report metrics (CPU, memory, interface utilization, errors) to a central Network Management System (NMS). SNMPv3 adds encryption and authentication — earlier versions transmit community strings in plaintext, making them a security risk.",
      keyPoints: [
        "SNMPv1/v2c: Community string authentication (plaintext — treat as password!)",
        "SNMPv3: Adds encryption (AES/DES) and authentication (SHA/MD5)",
        "OID (Object Identifier): Unique identifier for each monitored metric",
        "MIB (Management Information Base): Database of available OIDs per device",
        "GET: NMS polls device for data. TRAP: Device pushes alerts to NMS",
        "Community string 'public' (read) and 'private' (write) = default, change immediately"
      ],
      fiveW1H: {
        what: "An application-layer protocol (UDP 161/162) used to collect and organize information about managed devices on IP networks. SNMP defines: MIBs (what data is available), OIDs (specific data points), operations (GET, SET, TRAP, INFORM), and security models (v1/v2c community strings, v3 users with auth/priv).",
        why: "SNMP is how you know if a network device is healthy. Without SNMP monitoring, you're blind to: interface utilization approaching saturation, CPU spikes indicating attacks, memory leaks causing instability, and device failures before users report them. SNMP also presents a security risk — v2c community strings are essentially network-wide passwords sent in cleartext.",
        who: "NOC teams configure and monitor SNMP. Security engineers audit SNMP configurations (community strings, ACLs, version). SOC analysts use SNMP data for baseline and anomaly detection. Attackers target SNMP for reconnaissance and unauthorized device management.",
        when: "SNMP polling typically runs every 5 minutes for performance metrics. SNMP traps are sent immediately on events (link down, CPU threshold, authentication failure). Security concern: SNMP scanning is common reconnaissance — monitor for SNMP queries from unauthorized sources.",
        where: "SNMP agents run on: routers, switches, firewalls, wireless controllers, servers, UPS devices, and IoT equipment. NMS platforms: SolarWinds, PRTG, Nagios, Zabbix. SNMP traffic: UDP 161 (queries), UDP 162 (traps).",
        how: "Step 1: Configure SNMPv3 users with auth (SHA) and priv (AES) on all devices. Step 2: Remove all v1/v2c community strings. Step 3: Apply SNMP ACLs restricting queries to NMS IP only. Step 4: Configure SNMP traps for critical events. Step 5: Test monitoring coverage. Step 6: Monitor for unauthorized SNMP queries."
      },
      realWorldExample: "Penetration test: Scanner finds SNMP community string 'public' on core router (v2c, read-only). Using snmpwalk: complete network topology extracted (CDP neighbors), all interface IPs enumerated, device model/firmware identified. With 'private' community: attacker could modify router configuration remotely. Fix: SNMPv3 only, ACLs, remove default communities.",
      whyItMatters: "SNMP with default community strings gives attackers a free network map. With write access, they can modify configurations remotely. SNMPv3 with strong credentials and ACLs is mandatory for network security.",
      frameworks: [
        { name: "CIS Benchmark", reference: "SNMP hardening — disable v1/v2c, use v3 with auth+priv" },
        { name: "NIST SP 800-53", reference: "SI-4 Information System Monitoring" }
      ],
      domainIntegration: {
        soc: "SNMP queries from unauthorized IPs = reconnaissance activity. Monitor UDP 161/162 traffic patterns.",
        grc: "SNMP configuration is audited for compliance — v2c community strings in cleartext fail security audits"
      },
      operationalContext: {
        shiftRelevance: "SNMP monitoring gaps mean blind spots — if NMS stops receiving data from a device, investigate immediately",
        analystAction: "Check if SNMP-based alerts are accurate — verify community strings haven't been compromised",
        escalationTrigger: "SNMP SET operations from non-NMS IP = unauthorized device management attempt"
      }
    },
    {
      topic: "Syslog for network devices",
      definition: "Syslog is the standard protocol for forwarding log messages from network devices to a centralized logging server. Every network event — interface changes, routing updates, authentication attempts, configuration modifications — generates syslog messages. Proper syslog infrastructure is the foundation of network visibility and a requirement for security monitoring, compliance, and incident investigation.",
      keyPoints: [
        "Syslog levels: Emergency (0) → Debug (7), typically collect level 5 (Notifications) and above",
        "UDP 514 (traditional, unreliable) vs TCP 514/TLS (modern, reliable, encrypted)",
        "Facility codes: Classify message source (local0-7 for custom categorization)",
        "NTP synchronization: All devices must have synchronized time for log correlation",
        "Log retention: Regulatory requirements dictate how long logs are kept",
        "Structured syslog (RFC 5424): Machine-parseable format with key-value pairs"
      ],
      fiveW1H: {
        what: "A client-server protocol where network devices (clients) send event messages to a central syslog server. Messages include: timestamp, severity level, facility code, and descriptive text. Modern implementations use TCP with TLS for reliable, encrypted delivery.",
        why: "Syslog is the primary log transport for network infrastructure. Without centralized syslog, logs exist only on device buffers (limited size, lost on reboot). Centralized syslog enables: SIEM correlation, long-term retention for forensics, compliance auditing, and real-time alerting on critical events.",
        who: "Network engineers configure syslog on devices. SIEM engineers build parsers and correlation rules. SOC analysts search syslog data during investigations. Compliance auditors verify log collection completeness and retention.",
        when: "Syslog collection should be continuous for all network devices. Configure immediately during device deployment. Review syslog coverage during: security audits, after adding new devices, and when SIEM alert coverage gaps are identified.",
        where: "Syslog originates from: routers, switches, firewalls, wireless controllers, load balancers, DNS servers, DHCP servers. Destinations: syslog servers (rsyslog, syslog-ng), SIEM platforms (Splunk, QRadar, Elastic), cloud logging services.",
        how: "Step 1: Configure NTP on all devices (prerequisite!). Step 2: Set syslog destination on all devices. Step 3: Set severity level (informational or higher). Step 4: Use TCP with TLS for reliable, encrypted delivery. Step 5: Verify logs are received by SIEM. Step 6: Create SIEM parsers for each device type. Step 7: Test with 'show logging' on device and verify appears in SIEM."
      },
      realWorldExample: "Investigation: Unauthorized config change detected on firewall. Without syslog: local buffer shows last 1000 messages, change event already rotated out. With centralized syslog: search by device + timestamp → find exact command entered, source IP of SSH session, and username. Total investigation time: 5 minutes. Without logs: unresolvable.",
      whyItMatters: "If it's not logged, it didn't happen. Syslog is the foundation of all network forensics. Without centralized, reliable logging, you have no evidence, no timeline, and no accountability.",
      operationalContext: {
        shiftRelevance: "Syslog collection failures create monitoring blind spots — alert on log source dropoff",
        analystAction: "During investigation, verify the device in question was sending logs during the relevant timeframe",
        escalationTrigger: "Network device suddenly stops sending syslog = possible compromise with log suppression"
      }
    },
    {
      topic: "Network visualization tools",
      definition: "Network visualization tools create real-time, interactive maps of network topology, traffic flows, and device status. From auto-discovered topology diagrams to traffic heat maps and protocol flow visualizations, these tools transform raw network data into visual intelligence that accelerates troubleshooting and threat detection.",
      keyPoints: [
        "Topology mapping: Auto-discovers network using CDP/LLDP, SNMP, and ARP",
        "Traffic flow visualization: NetFlow data rendered as traffic heat maps",
        "Dashboard views: Real-time device status, utilization, and alert correlation",
        "Weathermap: Color-coded link utilization overlaid on topology diagram",
        "Protocol analysis: Visual representation of traffic patterns and anomalies",
        "Tools: SolarWinds, PRTG, Grafana, Kibana, LibreNMS, NetBox"
      ],
      fiveW1H: {
        what: "Software tools that render network data as visual representations — topology diagrams, traffic flow maps, performance dashboards, and alert correlation views. These tools combine data from SNMP, NetFlow, syslog, and APIs to create unified network visibility.",
        why: "The human brain processes visual information thousands of times faster than text. A traffic heat map showing a red-hot link is instantly understandable, while the same information as a table of bandwidth numbers requires analysis. Visualization turns network data into actionable intelligence.",
        who: "NOC teams use dashboards for real-time monitoring. SOC analysts use traffic visualization to identify anomalies. Network engineers use topology maps for planning and troubleshooting. Management uses dashboards for capacity reporting.",
        when: "Visualization is used for: real-time monitoring (NOC dashboards), incident investigation (traffic flow analysis), capacity planning (utilization trends), and security analysis (anomaly detection via visual pattern recognition).",
        where: "Visualization platforms run on monitoring servers. Data sources include: SNMP polls, NetFlow collectors, syslog servers, and API integrations. Dashboards are accessed via web browsers.",
        how: "Step 1: Deploy monitoring platform (PRTG, LibreNMS, Grafana). Step 2: Configure auto-discovery (SNMP, CDP/LLDP). Step 3: Set up NetFlow collection for traffic analysis. Step 4: Build dashboards for key metrics. Step 5: Create weathermaps for link utilization. Step 6: Configure alerting thresholds on visual indicators."
      },
      realWorldExample: "SOC analyst notices unusual pattern on traffic visualization dashboard: normally quiet link between server VLAN and DMZ showing sustained 800Mbps at 3 AM. Visual anomaly is immediately obvious on the heat map. Investigation reveals: compromised server exfiltrating data through DMZ to external drop server. Without visualization: the traffic would be numbers in a database, potentially unnoticed for days.",
      whyItMatters: "Visualization makes anomalies visible. A number in a log might be overlooked, but a red bar on a graph catches your attention immediately. Network visualization is a force multiplier for security monitoring.",
      operationalContext: {
        shiftRelevance: "Keep network dashboards visible during shift — visual anomalies are the fastest alert mechanism",
        analystAction: "Learn to recognize normal traffic patterns on visualization dashboards so anomalies stand out immediately",
        escalationTrigger: "Visual traffic anomaly with no corresponding change ticket or known business activity"
      }
    }
  ],

  // Module 115
  115: [
    {
      topic: "Firewall and IDS log analysis",
      definition: "Firewall and IDS (Intrusion Detection System) logs are the most critical data sources for network security analysis. Firewall logs show what was permitted and denied at the network boundary. IDS logs show what matched known attack signatures. Together, they provide a comprehensive view of threats targeting the network and whether those threats were blocked or succeeded.",
      keyPoints: [
        "Firewall logs: source/destination IP:port, action (permit/deny), protocol, bytes, duration",
        "IDS alerts: signature match, severity, source/destination, payload context",
        "Correlation: IDS alert + firewall permit = successful attack, investigate immediately",
        "IDS alert + firewall deny = blocked attack, document and monitor for persistence",
        "False positives: IDS tuning reduces noise, focus on high-confidence signatures",
        "Log volume: Firewalls generate massive logs — filtering and baseline are essential"
      ],
      fiveW1H: {
        what: "The process of analyzing event logs from firewalls (traffic decisions: permit/deny) and IDS/IPS (attack signature matches) to detect, investigate, and respond to network security threats. This analysis combines boundary enforcement data (firewall) with threat detection data (IDS) for comprehensive security visibility.",
        why: "Firewall logs alone tell you what traffic was allowed or blocked, but not whether it was malicious. IDS alerts alone tell you what looks malicious but not whether it was blocked. Combined analysis answers the critical question: did the attack succeed? This determines whether you triage or respond.",
        who: "SOC L1 analysts perform initial log triage. L2 analysts perform deep analysis and correlation. Firewall engineers tune rules based on log analysis. IDS engineers manage signatures and tune false positive rates.",
        when: "Continuous SIEM analysis of firewall and IDS logs provides real-time alerting. Deep analysis during: incident investigation, post-incident forensics, firewall rule reviews, and security architecture assessments.",
        where: "Firewall logs originate at: perimeter firewalls, internal segmentation firewalls, cloud security groups, and host-based firewalls. IDS/IPS logs from: network IDS sensors, inline IPS devices, host-based IDS, and cloud-native detection services.",
        how: "Step 1: Ensure all firewalls and IDS sensors send logs to SIEM. Step 2: Create correlation rules (IDS alert + firewall permit = high priority). Step 3: Baseline normal traffic patterns to identify anomalies. Step 4: Tune IDS signatures to reduce false positives. Step 5: Build investigation workflows for common alert types. Step 6: Regular review of denied traffic patterns for emerging threats."
      },
      realWorldExample: "SIEM alert: IDS signature 'SQL Injection attempt' (severity: high) from 203.0.113.50 → 10.10.100.5:443. Firewall log: session PERMITTED, 2.3MB transferred. Analysis: Attack was not blocked, significant data was exchanged. Immediate response: isolate web server, begin forensic analysis. If firewall showed DENIED: document, add source IP to threat intel, monitor for persistence.",
      whyItMatters: "The combination of firewall + IDS analysis is the core of network security monitoring. Every SOC analyst must be able to correlate these two data sources to determine if attacks succeeded or failed.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "Network-level detection maps to multiple ATT&CK techniques" },
        { name: "NIST SP 800-94", reference: "Guide to Intrusion Detection and Prevention Systems" }
      ],
      domainIntegration: {
        soc: "Firewall + IDS correlation is the primary detection method for network-based attacks",
        grc: "Firewall and IDS log review is required by PCI-DSS, HIPAA, and SOX compliance"
      },
      operationalContext: {
        shiftRelevance: "IDS alert + firewall permit = highest priority. IDS alert + firewall deny = monitor but lower priority",
        analystAction: "Always check firewall action when analyzing IDS alerts — was the attack blocked or allowed?",
        escalationTrigger: "High-severity IDS alert with corresponding firewall permit and significant data transfer"
      }
    },
    {
      topic: "Incident response from network perspective",
      definition: "Network-centric incident response focuses on using network data (traffic flows, DNS queries, connection logs, packet captures) to detect, scope, and contain security incidents. While endpoint forensics shows what happened on one machine, network forensics shows how the attacker moved, what they accessed across the network, and where data was exfiltrated to.",
      keyPoints: [
        "Detection: NetFlow anomalies, IDS alerts, DNS query analysis, connection patterns",
        "Scoping: Map all affected systems using network connection data",
        "Containment: ACLs, VLAN isolation, DNS sinkholing, null routing",
        "Evidence collection: Full packet capture, NetFlow records, DNS logs",
        "Timeline: Network logs provide precise timestamps for attacker activities",
        "Communication: Maintain out-of-band comms — attacker may be monitoring the network"
      ],
      fiveW1H: {
        what: "A structured approach to handling security incidents using network-layer data and controls. Includes: detecting threats via network telemetry, scoping impact using connection analysis, containing threats using network controls, and preserving network evidence for forensics.",
        why: "Endpoints can be wiped or encrypted by attackers, destroying evidence. Network data exists outside the compromised systems — firewall logs, NetFlow records, DNS queries, and packet captures provide evidence the attacker can't easily destroy. Network containment (ACLs, VLAN changes) can be implemented in seconds without touching compromised endpoints.",
        who: "SOC analysts detect and escalate using network data. Incident responders scope and contain using network controls. Network engineers implement containment ACLs and VLAN changes. Forensic analysts analyze packet captures and flow data.",
        when: "Network IR occurs at every stage: detection (anomalous network behavior), analysis (connection mapping), containment (network-level isolation), eradication (identifying all network indicators), recovery (restoring normal network access), and lessons learned (improving detection).",
        where: "Network evidence sources: perimeter firewalls, internal firewalls, IDS/IPS, NetFlow collectors, DNS resolvers, proxy servers, full packet capture systems, and wireless controllers. Containment points: firewalls, switches (VLAN isolation), routers (ACLs, null routes), DNS (sinkhole).",
        how: "Step 1: Detect via network anomaly (unusual flows, DNS queries, IDS alert). Step 2: Collect evidence (NetFlow, PCAP, DNS logs). Step 3: Scope by analyzing all connections from compromised IPs. Step 4: Contain using ACLs/VLAN isolation at the nearest switch. Step 5: Identify all IOCs (IPs, domains, ports). Step 6: Implement blocking rules. Step 7: Monitor for re-infection or persistence."
      },
      realWorldExample: "Malware detected on 1 endpoint. Network analysis: NetFlow shows connections to 5 other internal IPs on port 445 (SMB lateral movement). DNS logs show queries for known C2 domain from 3 of those IPs. Packet capture confirms data exfiltration to external IP. Scope: 6 compromised systems, not 1. Network containment: isolated VLAN with ACL blocking internet access + lateral movement. All 6 systems quarantined in 15 minutes.",
      whyItMatters: "Without network analysis, you find 1 compromised endpoint. With network analysis, you find all 6. The difference is between partial containment (attacker persists) and complete containment (incident resolved).",
      operationalContext: {
        shiftRelevance: "During active incidents, network data is your fastest scoping tool — don't wait for endpoint forensics",
        analystAction: "Query NetFlow for all connections from the compromised IP within the incident timeframe",
        escalationTrigger: "Network analysis reveals more compromised systems than initially detected = escalate scope"
      }
    },
    {
      topic: "Post-incident network hardening",
      definition: "After every security incident, the network should emerge stronger than before. Post-incident hardening involves: closing the specific vulnerability that was exploited, implementing broader controls that prevent similar attacks, improving detection capabilities based on the attack patterns observed, and updating documentation and procedures based on lessons learned.",
      keyPoints: [
        "Close the specific attack vector: patch, ACL, configuration change",
        "Broader controls: If one port was exploited, review all similar ports/services",
        "Detection improvement: Add SIEM rules based on observed attack patterns",
        "Network segmentation: Restrict lateral movement paths identified during incident",
        "Access control tightening: Reduce unnecessary access revealed by the incident",
        "Documentation update: Update topology, procedures, and runbooks"
      ],
      fiveW1H: {
        what: "A structured process of strengthening network security controls after a security incident. Goes beyond fixing the immediate vulnerability to implementing systemic improvements that prevent entire classes of similar attacks. Includes technical controls, detection improvements, and process updates.",
        why: "Every incident reveals weaknesses — not just the specific vulnerability exploited, but gaps in detection, response, and architecture. If you only fix the specific hole, the attacker (or another) will use a similar technique next time. Hardening ensures the organization learns from each incident.",
        who: "Incident response team leads the hardening effort. Network engineers implement technical controls. Security architects review and update the security design. SOC team improves detection rules. Management reviews and approves resource allocation for improvements.",
        when: "Hardening begins immediately after containment and eradication. Short-term fixes (ACLs, patches) within 24-48 hours. Medium-term improvements (segmentation, monitoring) within 2-4 weeks. Long-term architecture changes within 1-3 months. Tracked through remediation project plan.",
        where: "Hardening applies to: the specific devices/segments involved in the incident, similar systems across the network, monitoring and detection systems, documentation and procedures, and potentially the entire security architecture if systemic weaknesses are identified.",
        how: "Step 1: Document all IOCs and attack techniques used. Step 2: Close specific vulnerability immediately. Step 3: Scan for similar vulnerabilities network-wide. Step 4: Implement additional network segmentation. Step 5: Add SIEM detection rules for observed attack patterns. Step 6: Update firewall rules to block known-bad indicators. Step 7: Conduct tabletop exercise of similar scenario. Step 8: Schedule follow-up audit."
      },
      realWorldExample: "Incident: Attacker compromised web server via SQL injection, then pivoted to database server via unrestricted Server→Database VLAN access. Post-incident hardening: 1) Patched SQL injection vulnerability. 2) Implemented WAF for all web applications. 3) Restricted Server→Database VLAN to specific ports only. 4) Added NetFlow monitoring for east-west traffic. 5) Created SIEM rule for SQL injection patterns. 6) Scheduled quarterly penetration testing. Result: similar attack attempted 3 months later, blocked at WAF, detected by new SIEM rule, no impact.",
      whyItMatters: "An incident without hardening is a wasted crisis. The organization paid the cost of the breach — it should at least gain improved security. Post-incident hardening is what separates organizations that keep getting breached from those that get stronger.",
      frameworks: [
        { name: "NIST SP 800-61", reference: "Computer Security Incident Handling Guide — Post-Incident Activity" },
        { name: "SANS IR", reference: "Lessons Learned phase of incident response lifecycle" }
      ],
      domainIntegration: {
        soc: "Post-incident SIEM rules derived from real attacks are the highest-quality detections — they're proven to match real attacker behavior",
        grc: "Post-incident hardening reports are required for compliance frameworks and cyber insurance claims",
        dataSecurity: "Incident analysis reveals data exposure paths — hardening should address data flow controls"
      },
      operationalContext: {
        shiftRelevance: "After any incident, expect updated runbooks and new detection rules — review before your next shift",
        analystAction: "Verify that post-incident hardening measures are in place and that new detection rules are firing correctly",
        escalationTrigger: "Similar attack patterns detected after hardening was supposed to be complete = hardening incomplete or bypassed"
      }
    }
  ]
};
