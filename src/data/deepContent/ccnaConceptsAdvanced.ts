// ================================================================
// CCNA Concept Definitions - Modules 109-115 (Security, WAN, Wireless, Automation, Operations)
// Fills ALL missing topics for gold-standard Knowledge Base
// ================================================================

import type { ConceptDefinition } from "../conceptDefinitions";

export const ccnaConceptsAdvanced: Record<number, ConceptDefinition[]> = {
  // ═══ Module 109: Network Security Fundamentals ═══
  109: [
    {
      topic: "Port security configuration",
      definition: "Port security limits the number of MAC addresses allowed on a switch port and defines violation actions (shutdown, restrict, protect). It's the primary defense against MAC flooding attacks and unauthorized device connections.",
      keyPoints: [
        "Maximum MACs: Limits learned addresses per port (default: 1)",
        "Sticky MAC: Dynamically learned MACs added to running config",
        "Violation modes: Shutdown (default), Restrict (log + drop), Protect (silent drop)",
        "Recovery: 'errdisable recovery cause psecure-violation' for auto-recovery",
        "Aging: Configurable timer to remove old MAC entries"
      ],
      fiveW1H: {
        what: "Port security restricts switch port access by limiting which and how many MAC addresses can use a port. When violated, the port can be shut down, restrict traffic, or silently protect by dropping unauthorized frames.",
        why: "Without port security, any device can connect to any port, and attackers can flood the CAM table with fake MACs to force the switch into hub mode, enabling traffic sniffing across the entire VLAN.",
        who: "Network engineers configure port security during switch deployment. SOC analysts investigate port security violations. Security auditors verify configuration compliance.",
        when: "Port security should be enabled on every access port during initial provisioning. Violations trigger during: unauthorized device connections, MAC flooding attacks, or users moving between ports.",
        where: "Every access switch port. Configured per-interface. Monitored via 'show port-security interface' and SIEM port-security violation logs.",
        how: "Enable: 'switchport port-security'. Set max: 'switchport port-security maximum 2'. Sticky: 'switchport port-security mac-address sticky'. Violation: 'switchport port-security violation restrict'. Recovery: 'errdisable recovery cause psecure-violation'."
      },
      realWorldExample: "Port Gi1/0/12 enters err-disabled state. 'show port-security interface gi1/0/12' shows violation count 1, last violation MAC 00:0C:29:XX:XX:XX (VMware OUI). Employee running unauthorized VM on their workstation triggered the violation. Port shutdown prevented potential network reconnaissance.",
      whyItMatters: "Port security is your first line of defense at Layer 2. Every access port without it is an open invitation for attackers.",
      frameworks: [{ name: "CIS Controls", reference: "Control 1 — Inventory and control of hardware assets" }],
      domainIntegration: { soc: "Port security violations are early indicators of unauthorized devices — investigate immediately" },
      operationalContext: { shiftRelevance: "err-disabled ports require immediate investigation — could be attack or accident", analystAction: "Check violation MAC OUI, verify against asset inventory, determine if legitimate device change", escalationTrigger: "Multiple port security violations in short timeframe from same area" }
    },
    {
      topic: "DHCP snooping and DAI",
      definition: "DHCP snooping builds a trusted binding table of IP-to-MAC-to-port mappings by monitoring DHCP conversations. Dynamic ARP Inspection (DAI) uses this table to validate ARP packets, preventing ARP spoofing attacks. Together they form a critical Layer 2 security stack.",
      keyPoints: [
        "DHCP snooping: Trusted ports (to DHCP server) and untrusted ports (clients)",
        "Binding table: Maps IP → MAC → VLAN → Port from DHCP exchanges",
        "DAI: Validates ARP replies against DHCP snooping binding table",
        "Rate limiting: DAI limits ARP rate per untrusted port (prevents DoS)",
        "IP Source Guard: Extends snooping to validate all IP traffic, not just ARP"
      ],
      fiveW1H: {
        what: "DHCP snooping intercepts DHCP messages on untrusted ports, building a binding table of legitimate IP assignments. DAI then uses this table to verify that ARP responses match known IP-MAC bindings, dropping any that don't match.",
        why: "ARP spoofing is one of the easiest and most common internal attacks. An attacker sends fake ARP replies to redirect traffic through their machine (MitM). DAI prevents this by validating every ARP packet against the snooping database.",
        who: "Network engineers configure DHCP snooping and DAI. SOC analysts investigate DAI violation logs. Penetration testers test ARP spoofing defenses.",
        when: "DHCP snooping and DAI should be enabled on all access VLANs during switch deployment. Violations occur during: ARP spoofing attacks, static IP conflicts, or DHCP server issues.",
        where: "All access layer switches. Configured per-VLAN. Trusted ports face DHCP servers/uplinks. Verified via 'show ip dhcp snooping binding' and 'show ip arp inspection statistics'.",
        how: "DHCP snooping: 'ip dhcp snooping' + 'ip dhcp snooping vlan 10-50'. Trust uplinks: 'ip dhcp snooping trust'. DAI: 'ip arp inspection vlan 10-50'. Trust uplinks: 'ip arp inspection trust'. Rate limit: 'ip arp inspection limit rate 15'."
      },
      realWorldExample: "DAI logs show 500 ARP violations per minute from port Gi1/0/8. MAC address maps to a user workstation. User's machine is infected with ARP spoofing malware attempting MitM on the entire VLAN. DAI blocked the attack, but the infected machine needs remediation.",
      whyItMatters: "DHCP snooping + DAI is the most effective defense against ARP-based attacks. Without it, any device can impersonate any other device on the same VLAN.",
      domainIntegration: { soc: "DAI violations indicate active ARP spoofing — treat as confirmed attack, investigate source device" },
      operationalContext: { shiftRelevance: "DAI violation alerts are high-confidence indicators of ARP spoofing attacks", analystAction: "Identify source port/MAC of DAI violation, check for malware on the device", escalationTrigger: "Sustained DAI violations from single source — likely compromised host" }
    },
    {
      topic: "802.1X authentication",
      definition: "802.1X is a port-based network access control standard. Before a device can access the network, it must authenticate via RADIUS. Until authenticated, the port only allows EAP (Extensible Authentication Protocol) traffic. This ensures only authorized devices and users connect to the enterprise network.",
      keyPoints: [
        "Three roles: Supplicant (client), Authenticator (switch), Auth Server (RADIUS)",
        "EAP: Extensible Authentication Protocol carries credentials",
        "Pre-auth state: Port blocks all traffic except EAP",
        "Post-auth: Port opens, VLAN dynamically assigned based on identity",
        "MAB: MAC Authentication Bypass for devices without 802.1X support"
      ],
      fiveW1H: {
        what: "802.1X authenticates devices before granting network access. The switch (authenticator) relays credentials between the client (supplicant) and RADIUS server. Based on authentication result, the switch assigns a VLAN and applies an access policy.",
        why: "Without 802.1X, anyone who plugs into a switch port gets network access. With 802.1X, connecting a cable does nothing until the device proves its identity — providing identity-based access control at the network edge.",
        who: "Network/security engineers deploy 802.1X. Identity teams manage RADIUS policies. SOC analysts correlate network access logs with security events.",
        when: "802.1X authenticates on: port link-up, user login, periodic re-authentication, and VLAN change requests.",
        where: "All access switch ports. RADIUS server (ISE, FreeRADIUS, NPS). Configured per-port with fallback policies for non-802.1X devices.",
        how: "Switch: 'dot1x system-auth-control' + 'aaa authentication dot1x default group radius'. Port: 'authentication port-control auto' + 'dot1x pae authenticator'. MAB fallback: 'mab' for printers/IoT."
      },
      realWorldExample: "Visitor plugs personal laptop into conference room port. 802.1X challenge fails — no corporate certificate. Switch assigns the port to Guest VLAN (internet only, no internal access). If the visitor had been on an unsecured network, they'd have full internal access.",
      whyItMatters: "802.1X is the gold standard for network access control. It ensures every device on your network is identified and authorized before it can communicate.",
      frameworks: [{ name: "IEEE 802.1X", reference: "Port-Based Network Access Control" }, { name: "NIST 800-53", reference: "AC-17 — Remote Access, IA-3 — Device Identification" }],
      domainIntegration: { soc: "802.1X logs provide identity context for every network connection — essential for incident investigation", iam: "802.1X integrates with Active Directory for user/device authentication" },
      operationalContext: { shiftRelevance: "Failed 802.1X attempts may indicate unauthorized access attempts", analystAction: "Correlate 802.1X failure logs with physical access control logs for investigation", escalationTrigger: "Repeated 802.1X failures from same port with changing credentials" }
    },
    {
      topic: "Network access control concepts",
      definition: "NAC extends 802.1X by adding posture assessment — checking if a device meets security requirements (antivirus running, OS patched, disk encrypted) before granting full network access. Non-compliant devices are quarantined to a remediation VLAN.",
      keyPoints: [
        "Posture assessment: Checks device security compliance before access",
        "Remediation VLAN: Non-compliant devices get limited access to update",
        "Agent-based: Software agent reports device status to NAC server",
        "Agentless: Network-based scanning determines compliance",
        "Continuous assessment: Re-checks compliance periodically after access"
      ],
      fiveW1H: {
        what: "NAC (Network Access Control) verifies device health and compliance before granting network access. Beyond authentication (who are you?), NAC asks 'are you secure enough?' — checking antivirus, patches, encryption, and configuration compliance.",
        why: "An authenticated user on an unpatched machine is a liability. NAC ensures every device meets minimum security standards before accessing sensitive resources, reducing the attack surface from compromised or vulnerable endpoints.",
        who: "Security teams define compliance policies. IT ops maintains NAC infrastructure (Cisco ISE, Aruba ClearPass). Help desk assists users with remediation.",
        when: "NAC checks occur at: initial connection, periodic intervals, after network events, and when policy changes. Continuous monitoring detects compliance drift.",
        where: "Deployed at network edge (access switches). Policy server evaluates posture. Remediation VLAN provides limited access for non-compliant devices.",
        how: "Define compliance policy (AV, patches, encryption) → Configure NAC server → Deploy agent or agentless scanning → Set remediation VLAN → Test with pilot group → Roll out with monitoring."
      },
      realWorldExample: "Sales engineer returns from travel with laptop that missed 3 months of patches. 802.1X authenticates the user, but NAC posture check fails — missing critical Windows patches and expired AV signatures. Device placed in remediation VLAN with access only to WSUS and AV update servers. After updates complete, automatic re-assessment passes and full access granted.",
      whyItMatters: "Authentication alone isn't enough — a legitimate user on a compromised device is as dangerous as an attacker. NAC closes this gap.",
      domainIntegration: { soc: "NAC quarantine events may indicate compromised devices returning to the network", grc: "NAC enforces compliance policies at the network level — supports audit requirements" },
      operationalContext: { shiftRelevance: "NAC quarantine events should be monitored for devices that repeatedly fail compliance", analystAction: "Investigate devices that fail posture assessment repeatedly — may indicate compromise" }
    },
    {
      topic: "Security zone design",
      definition: "Security zones group network segments by trust level and security requirements. Traffic between zones passes through firewalls with specific policies. Common zones include: Trust (internal), Untrust (internet), DMZ (public services), Management, and Guest.",
      keyPoints: [
        "Trust levels: Internal (high) → DMZ (medium) → Internet (low/untrust)",
        "Zone pairs: Policies define allowed traffic between specific zones",
        "DMZ: Buffer zone for public-facing servers between two firewalls",
        "Management zone: Isolated segment for network device administration",
        "Zero Trust: Evolving model that verifies every access regardless of zone"
      ],
      fiveW1H: {
        what: "Security zones are logical groupings of network segments based on trust level and data sensitivity. Firewalls enforce policies between zones, controlling which traffic can cross zone boundaries and in which direction.",
        why: "Not all parts of the network are equal — the web server VLAN needs different protection than the database VLAN. Zone-based design ensures that a compromise in one zone doesn't automatically grant access to others.",
        who: "Security architects design zone topology. Firewall engineers implement zone policies. SOC analysts use zone context for alert triage.",
        when: "Zone design is established during: initial network architecture, new service deployments, and security redesign. Zone policies are reviewed quarterly and after incidents.",
        where: "Implemented on firewalls (zone-based policies), L3 switches (ACLs), and network segmentation design documents. Visualized in network topology diagrams.",
        how: "Define zones by trust level → Map VLANs/subnets to zones → Configure firewall zone pairs → Define inter-zone policies (permit/deny) → Monitor zone crossing traffic → Review policies regularly."
      },
      realWorldExample: "Attacker compromises web server in DMZ via SQL injection. DMZ firewall policy only allows HTTPS from internet to web server and specific DB port from web server to database zone. Attacker cannot pivot to internal network because DMZ-to-Trust zone policy blocks all other traffic.",
      whyItMatters: "Security zones are the architectural foundation of defense-in-depth. Without them, a single compromised device can reach every system in the network.",
      frameworks: [{ name: "NIST 800-41", reference: "Guidelines on Firewalls and Firewall Policy" }, { name: "PCI-DSS", reference: "Requirement 1 — Install and maintain a firewall configuration" }],
      domainIntegration: { soc: "Zone context determines alert severity — DMZ-to-Trust traffic is higher priority than Trust-to-Internet", grc: "PCI-DSS, HIPAA require documented security zones with enforced policies" },
      operationalContext: { shiftRelevance: "Traffic crossing unexpected zone boundaries is a high-priority alert indicator", analystAction: "Reference zone map when triaging alerts — zone violations indicate lateral movement", escalationTrigger: "Any unauthorized traffic from DMZ to Trust zone" }
    }
  ],

  // ═══ Module 110: WAN Technologies ═══
  110: [
    {
      topic: "MPLS fundamentals",
      definition: "MPLS (Multi-Protocol Label Switching) routes traffic using labels instead of IP lookups, providing faster forwarding and enabling traffic engineering. Enterprise WANs use MPLS VPNs to connect sites securely over service provider networks with guaranteed SLAs.",
      keyPoints: [
        "Label switching: Forwards based on short labels, not full IP lookup",
        "LSP: Label Switched Path — predetermined path through MPLS network",
        "VPN: MPLS L3 VPN provides site-to-site connectivity via provider",
        "QoS: MPLS supports traffic classification and priority queuing",
        "CoS: Class of Service bits in MPLS header for traffic prioritization"
      ],
      fiveW1H: {
        what: "MPLS is a high-performance forwarding technology used by service providers. Instead of routing packets based on destination IP at every hop, MPLS assigns labels at the edge and switches based on labels in the core — faster and more deterministic.",
        why: "MPLS VPNs provide enterprise WAN connectivity with SLAs for latency, jitter, and packet loss. They're more reliable than internet VPNs and support QoS for voice/video traffic prioritization.",
        who: "Service providers operate MPLS networks. Enterprise network teams design WAN topology using MPLS services. NOC monitors MPLS circuit health via provider SLA dashboards.",
        when: "MPLS is relevant during: WAN design, multi-site connectivity planning, and when diagnosing WAN performance issues. SLA monitoring is continuous.",
        where: "Between enterprise edge routers (CE) and provider edge routers (PE). Enterprise sites connected via MPLS cloud. Monitored via provider portals and CE router interface statistics.",
        how: "Design: Select MPLS provider → Define site connectivity (hub-spoke or full mesh) → Specify QoS requirements → Configure CE router BGP/OSPF peering with PE → Monitor SLA metrics."
      },
      realWorldExample: "Branch office VoIP quality degrades. MPLS circuit SLA dashboard shows latency increased from 15ms to 85ms. Provider investigation reveals optical fiber cut on primary path, traffic rerouted via longer backup path. MPLS failover worked, but increased latency affects real-time applications.",
      whyItMatters: "MPLS is the backbone of enterprise WANs. Understanding its architecture helps you diagnose WAN issues and distinguish provider problems from local network issues.",
      operationalContext: { shiftRelevance: "WAN performance issues require checking both local network and MPLS provider metrics", analystAction: "Compare provider SLA dashboard with local CE router statistics to isolate WAN vs LAN issues" }
    },
    {
      topic: "Site-to-site VPN concepts",
      definition: "Site-to-site VPNs create encrypted tunnels over the internet between two locations, providing secure connectivity without expensive MPLS circuits. IPsec is the standard protocol, using IKE for key exchange and ESP/AH for data encryption and authentication.",
      keyPoints: [
        "IPsec: Industry standard for site-to-site VPN encryption",
        "IKE Phase 1: Establishes secure channel for negotiation",
        "IKE Phase 2: Negotiates IPsec SA for actual data encryption",
        "ESP: Encapsulating Security Payload — encrypts + authenticates data",
        "Split tunneling: Only VPN-destined traffic goes through tunnel"
      ],
      fiveW1H: {
        what: "Site-to-site VPNs use IPsec to create encrypted tunnels between two network devices (usually firewalls or routers). All traffic between sites travels through this tunnel, protected from eavesdropping and tampering.",
        why: "MPLS is expensive. Site-to-site VPNs provide similar connectivity over cheap internet circuits. They're essential for connecting branch offices, remote sites, and cloud environments securely.",
        who: "Network engineers configure VPN tunnels. Security teams define encryption standards. NOC monitors tunnel health and failover.",
        when: "VPN tunnels are established during: new site deployments, cloud connectivity, and backup WAN design. Tunnels should be monitored 24/7 for availability.",
        where: "Between edge firewalls/routers at each site. Tunnel endpoints defined by public IP addresses. Encrypted traffic traverses the internet.",
        how: "Define IKE policy (encryption, hash, DH group) → Configure IPsec transform set → Define interesting traffic (ACL) → Create crypto map → Apply to interface → Verify: 'show crypto isakmp sa' and 'show crypto ipsec sa'."
      },
      realWorldExample: "Branch office loses connectivity to headquarters. 'show crypto isakmp sa' shows IKE SA in MM_NO_STATE — Phase 1 negotiation failing. Investigation: ISP changed the branch office public IP, but the headquarters VPN peer configuration still references the old IP. Updated peer IP — tunnel re-established.",
      whyItMatters: "VPN troubleshooting is a daily task for network engineers. Understanding IKE phases and IPsec negotiation helps you quickly identify why tunnels fail.",
      frameworks: [{ name: "NIST 800-77", reference: "Guide to IPsec VPNs" }],
      domainIntegration: { soc: "VPN tunnel failures isolate branch offices — may indicate targeted attack or trigger security gaps during downtime" },
      operationalContext: { shiftRelevance: "VPN tunnel down = branch office isolated from security monitoring", analystAction: "Check IKE/IPsec SA status to determine tunnel health and failure reason" }
    },
    {
      topic: "Internet connectivity options",
      definition: "Enterprise internet connectivity includes dedicated fiber, broadband, 4G/5G backup, and satellite. Each option has different bandwidth, latency, reliability, and cost characteristics. Most enterprises use dual ISP connections with BGP for failover.",
      keyPoints: [
        "Dedicated fiber: Highest bandwidth and reliability, symmetric speeds",
        "Business broadband: Cost-effective, asymmetric, shared medium",
        "4G/5G cellular: Backup connectivity, variable latency",
        "Dual ISP: Two providers for redundancy, BGP for automatic failover",
        "DIA: Dedicated Internet Access — guaranteed bandwidth SLA"
      ],
      fiveW1H: {
        what: "Internet connectivity options range from shared broadband to dedicated fiber with SLAs. Enterprise sites typically use dedicated circuits for primary and broadband/cellular for backup, with routing protocols managing failover.",
        why: "Internet is the primary WAN medium for VPN, SaaS, and cloud connectivity. Circuit selection impacts application performance, security monitoring capability, and business continuity during outages.",
        who: "Network architects select connectivity based on site requirements. Procurement negotiates circuits. NOC monitors circuit health.",
        when: "Connectivity decisions are made during: new site planning, WAN redesign, and when performance requirements change. Circuit monitoring is continuous.",
        where: "At every enterprise site. Primary and backup circuits terminate on edge routers/firewalls. Monitored via SNMP, flow data, and provider dashboards.",
        how: "Assess bandwidth needs → Select primary circuit type → Provision backup circuit → Configure routing failover (BGP or floating static) → Implement QoS → Monitor utilization and failover testing."
      },
      realWorldExample: "Primary DIA circuit fails at 2 AM. Automatic failover to backup broadband via floating static route. VPN tunnels re-establish over broadband. Morning users experience slower performance (100Mbps vs 1Gbps) but full connectivity. Provider resolves fiber issue by noon.",
      whyItMatters: "Understanding connectivity options helps you design resilient WAN architectures and quickly diagnose when performance issues stem from circuit problems vs application issues.",
      operationalContext: { shiftRelevance: "Performance degradation across all users may indicate primary circuit failure with backup active", analystAction: "Check edge router interface status to verify which circuit is active" }
    },
    {
      topic: "SD-WAN introduction",
      definition: "SD-WAN (Software-Defined WAN) virtualizes WAN connectivity, using software to intelligently route traffic across multiple transport links (MPLS, broadband, LTE). It provides centralized management, application-aware routing, and built-in encryption — replacing traditional WAN with a more agile architecture.",
      keyPoints: [
        "Application-aware routing: Routes traffic based on app requirements",
        "Transport agnostic: Uses MPLS, broadband, LTE simultaneously",
        "Centralized orchestration: Single console manages all WAN edges",
        "Built-in encryption: IPsec tunnels between all SD-WAN edges",
        "Zero-touch provisioning: Remote sites deploy without on-site engineers"
      ],
      fiveW1H: {
        what: "SD-WAN decouples the WAN control plane from the data plane. A central controller defines policies, and edge devices make real-time forwarding decisions based on application type, link quality, and business priority — automatically selecting the best path for each application.",
        why: "Traditional WAN (MPLS-only) is expensive and inflexible. SD-WAN lets enterprises use cheap internet circuits alongside MPLS, routing critical apps over MPLS and web traffic directly to internet — reducing costs 40-60% while improving agility.",
        who: "Network architects design SD-WAN overlay. Security teams integrate SD-WAN with SASE/security stack. NOC uses centralized dashboard for monitoring.",
        when: "SD-WAN is deployed during: WAN modernization, cloud migration (direct internet access for SaaS), and when MPLS costs need reduction.",
        where: "Edge devices at every site. Central controller (cloud or on-premises). Transport: any combination of MPLS, broadband, LTE/5G.",
        how: "Select SD-WAN platform → Design overlay topology → Define application policies (critical apps over MPLS, web over broadband) → Deploy edge devices (ZTP) → Monitor performance via central dashboard."
      },
      realWorldExample: "Enterprise migrating from MPLS-only WAN to SD-WAN. Microsoft 365 traffic was backhauled through HQ datacenter (300ms latency). SD-WAN routes M365 directly to nearest internet breakout at each site (30ms latency). User productivity improved, MPLS circuit costs reduced by 50%.",
      whyItMatters: "SD-WAN is the future of enterprise networking. Understanding it prepares you for modern WAN architectures where application-awareness replaces traditional routing.",
      domainIntegration: { soc: "SD-WAN provides encrypted tunnels and centralized visibility — improves security monitoring of branch traffic" },
      operationalContext: { shiftRelevance: "SD-WAN automatically reroutes traffic during link issues — may mask underlying problems", analystAction: "Check SD-WAN dashboard for link health and application routing decisions during investigations" }
    },
    {
      topic: "WAN redundancy design",
      definition: "WAN redundancy ensures business continuity when circuits fail. Design includes dual ISPs, diverse physical paths, automatic failover routing, and backup technologies (LTE/satellite). The goal is zero-downtime WAN with graceful degradation.",
      keyPoints: [
        "Dual circuits: Primary DIA + backup broadband or LTE",
        "Path diversity: Different physical routes to avoid single point of failure",
        "Routing failover: BGP, floating static, or SD-WAN for automatic switching",
        "Asymmetric backup: Backup may have lower bandwidth — QoS critical",
        "Testing: Regular failover tests verify backup path works"
      ],
      fiveW1H: {
        what: "WAN redundancy design provides multiple paths for site connectivity, ensuring that circuit failures don't isolate sites. It includes physical diversity (different cable paths), provider diversity (different ISPs), and technology diversity (fiber + LTE).",
        why: "A single WAN circuit is a single point of failure. When it fails, the entire site loses connectivity — no VPN, no internet, no cloud applications. Redundancy ensures continuous operations during failures.",
        who: "Network architects design WAN redundancy. Procurement ensures path diversity. NOC manages failover and monitors all circuits.",
        when: "Redundancy is planned during: site design, circuit provisioning, and disaster recovery planning. Failover testing should be quarterly.",
        where: "Every enterprise site with business-critical operations. Edge routers/firewalls with multiple WAN interfaces. Monitored continuously.",
        how: "Design: Primary + backup circuits from different providers/paths. Configure: BGP dual-homing or floating static routes. QoS: Prioritize critical apps on backup. Test: Scheduled failover drills. Monitor: Alert on primary circuit failure."
      },
      realWorldExample: "Construction crew cuts fiber serving primary ISP. BGP automatically withdraws routes and shifts traffic to secondary ISP within 45 seconds. Users experience brief pause, then full connectivity at reduced bandwidth. QoS ensures VoIP and critical apps maintain quality on the backup circuit.",
      whyItMatters: "WAN failures happen. The question isn't if, but when. Redundancy design determines whether a circuit cut is a minor inconvenience or a business-stopping outage.",
      operationalContext: { shiftRelevance: "Primary circuit failure may trigger security gaps — verify monitoring coverage on backup path", analystAction: "During WAN failover, verify VPN tunnels re-established and security monitoring operational on backup" }
    }
  ],

  // ═══ Module 111: Wireless Networks ═══
  111: [
    {
      topic: "802.11 standards and frequencies",
      definition: "Wi-Fi operates on 2.4GHz and 5GHz bands (and now 6GHz with Wi-Fi 6E). Each 802.11 standard defines speeds, frequencies, and channel widths. Understanding these is essential for troubleshooting wireless issues and recognizing rogue access points operating on unexpected frequencies.",
      keyPoints: [
        "802.11a/n/ac/ax: 5GHz band — less interference, shorter range",
        "802.11b/g/n: 2.4GHz band — longer range, more interference",
        "802.11ax (Wi-Fi 6): OFDMA, MU-MIMO, BSS coloring, up to 9.6Gbps",
        "Channel width: 20/40/80/160MHz — wider = faster but more interference",
        "Non-overlapping 2.4GHz channels: 1, 6, 11 only"
      ],
      fiveW1H: {
        what: "802.11 standards define wireless LAN technology. Each generation improves speed, efficiency, and client capacity. The two primary frequency bands (2.4GHz and 5GHz) have different range and interference characteristics.",
        why: "Wireless is the primary network connection for most enterprise users. Understanding standards and frequencies helps troubleshoot performance issues and detect rogue APs that may use unusual frequencies or standards.",
        who: "Wireless engineers design and deploy Wi-Fi. NOC monitors RF health. SOC analysts investigate rogue AP alerts and wireless attacks.",
        when: "Wireless standards matter during: network design, AP deployment, troubleshooting, and security assessments. RF environment changes constantly.",
        where: "Everywhere users need network access. Deployed via access points managed by wireless controllers. Monitored via controller dashboards and wireless IDS.",
        how: "Survey: RF site survey to determine AP placement. Design: Channel plan using non-overlapping channels. Deploy: Configure APs via controller. Monitor: Track client associations, interference, and rogue APs."
      },
      realWorldExample: "Users in Building C report slow Wi-Fi. Wireless survey reveals 12 APs all on channel 1 at 2.4GHz — massive co-channel interference. Redesigned channel plan: APs alternate channels 1, 6, 11. Added 5GHz coverage with 40MHz channels. Performance improved 5x.",
      whyItMatters: "Wi-Fi performance issues affect every user. Understanding RF fundamentals helps you quickly distinguish between AP configuration issues, interference, and security threats.",
      operationalContext: { shiftRelevance: "Widespread wireless performance complaints may indicate RF interference or rogue AP activity", analystAction: "Check wireless controller for channel utilization, interference levels, and rogue AP alerts" }
    },
    {
      topic: "WPA2/WPA3 security",
      definition: "WPA2 uses AES-CCMP encryption and is the current enterprise standard. WPA3 adds SAE (Simultaneous Authentication of Equals) replacing PSK, individual data encryption, and protection against offline dictionary attacks. Enterprise mode uses 802.1X/RADIUS for authentication.",
      keyPoints: [
        "WPA2-Enterprise: 802.1X + RADIUS authentication + AES-CCMP encryption",
        "WPA2-Personal: Pre-shared key (PSK) — vulnerable to offline dictionary attacks",
        "WPA3-SAE: Replaces PSK with Dragonfly handshake — resistant to offline attacks",
        "WPA3-Enterprise: 192-bit security mode for government/financial",
        "OWE: Opportunistic Wireless Encryption — encrypts open networks"
      ],
      fiveW1H: {
        what: "WPA2/WPA3 are wireless security protocols that encrypt over-the-air traffic and authenticate users. WPA2 is the baseline standard; WPA3 addresses WPA2's vulnerabilities with stronger key exchange and individual encryption.",
        why: "Without encryption, wireless traffic is visible to anyone with a Wi-Fi adapter in monitor mode. WPA2-Enterprise with RADIUS provides individual user authentication and encryption keys, while WPA3 eliminates WPA2's offline attack vulnerability.",
        who: "Wireless engineers configure security. Identity teams manage RADIUS for enterprise auth. SOC analysts investigate wireless security incidents.",
        when: "Wireless security is configured during: AP deployment, SSID creation, and security hardening. WPA3 migration is recommended for all new deployments.",
        where: "Every wireless access point. RADIUS server for enterprise authentication. Security settings applied per-SSID via wireless controller.",
        how: "Enterprise: Configure SSID with WPA2/WPA3-Enterprise → Point to RADIUS server → Deploy certificates to clients → Enable PMF (Protected Management Frames). Personal: Use long, complex PSK + limit to guest networks only."
      },
      realWorldExample: "Security assessment discovers corporate SSID using WPA2-Personal with an 8-character PSK. Tester captures 4-way handshake and cracks PSK in 2 hours using hashcat. All corporate wireless traffic is compromised. Migrated to WPA2-Enterprise with 802.1X/RADIUS — each user now has individual encrypted session.",
      whyItMatters: "WPA2-Personal (PSK) on a corporate network is a critical security vulnerability. Enterprise mode with RADIUS is the only acceptable configuration for business environments.",
      frameworks: [{ name: "NIST 800-153", reference: "Guidelines for Securing WLANs" }],
      domainIntegration: { soc: "Wireless authentication failures may indicate brute-force or credential stuffing attacks", iam: "802.1X wireless authentication integrates with enterprise identity systems" },
      operationalContext: { shiftRelevance: "Mass wireless authentication failures may indicate attack — correlate with RADIUS logs", analystAction: "Check RADIUS logs for failed authentication patterns during wireless security investigations" }
    },
    {
      topic: "Wireless controller concepts",
      definition: "Wireless LAN Controllers (WLCs) centrally manage access points, providing unified configuration, RF management, roaming support, and security policy enforcement. Lightweight APs (LAPs) forward all traffic to the controller via CAPWAP tunnels.",
      keyPoints: [
        "Centralized management: One controller manages hundreds of APs",
        "CAPWAP tunnel: Control and data between AP and controller",
        "FlexConnect: APs can locally switch traffic when controller unreachable",
        "RF management: Automatic channel and power adjustment",
        "Guest access: Captive portal and web authentication via controller"
      ],
      fiveW1H: {
        what: "A WLC centralizes wireless network management. Lightweight APs handle RF only — all intelligence (security, QoS, roaming, guest access) lives on the controller. CAPWAP tunnels carry both control messages and user data between APs and WLC.",
        why: "Managing 500 APs individually is impossible. A controller provides single-pane management, consistent security policies, automatic RF optimization, and seamless roaming between APs.",
        who: "Wireless engineers manage controllers. NOC monitors AP health via controller dashboard. SOC integrates controller logs into SIEM for wireless security monitoring.",
        when: "Controllers are deployed during: initial wireless infrastructure setup. Day-to-day operations include: firmware updates, policy changes, RF optimization, and troubleshooting.",
        where: "Central controller (physical or virtual) in data center. APs distributed across buildings. Management via web GUI or CLI.",
        how: "Deploy controller → Connect APs (auto-discovery via CAPWAP) → Configure SSIDs and security → Set RF policies → Integrate with RADIUS → Forward logs to SIEM → Monitor dashboard."
      },
      realWorldExample: "New office floor requires 20 additional APs. Network team mounts APs, connects to switch ports in AP VLAN. APs auto-discover controller via DHCP option 43, download configuration, and join the wireless infrastructure within 5 minutes — zero manual AP configuration needed.",
      whyItMatters: "The wireless controller is the brain of enterprise Wi-Fi. Understanding its role helps you troubleshoot wireless issues and leverage it for security monitoring.",
      operationalContext: { shiftRelevance: "Controller logs provide client association/disassociation events useful for security investigations", analystAction: "Check controller dashboard for rogue AP detection and unusual client behavior patterns" }
    },
    {
      topic: "Rogue AP detection",
      definition: "Rogue APs are unauthorized wireless access points connected to the enterprise network. They bypass security controls and create backdoor entry points. Enterprise wireless controllers and WIDS (Wireless Intrusion Detection Systems) continuously scan for rogues.",
      keyPoints: [
        "Rogue AP: Unauthorized AP on the enterprise wired network",
        "Rogue client: Unauthorized device connecting to rogue AP",
        "Detection: Controller scans off-channel for unknown BSSIDs",
        "Classification: Rogue, friendly, known — reduces false positives",
        "Containment: Deauth frames sent to clients connected to rogue AP"
      ],
      fiveW1H: {
        what: "Rogue AP detection identifies unauthorized wireless access points that may be connected to the enterprise network. These could be malicious (evil twin) or inadvertent (employee personal AP). Either way, they bypass network security controls.",
        why: "A rogue AP creates an unmonitored network entry point — no firewall, no NAC, no IDS. An attacker with an evil twin AP can capture credentials and perform MitM attacks on users who connect.",
        who: "Wireless engineers configure rogue detection. SOC analysts investigate rogue alerts. Physical security may need to locate and remove rogue devices.",
        when: "Rogue detection runs continuously on enterprise controllers. Alerts require immediate investigation — especially in high-security environments.",
        where: "Controller dedicates AP radio time to scanning for rogues. Detected rogues are displayed on controller dashboard with location approximation.",
        how: "Controller scans → Detects unknown BSSID → Checks if on wired network (rogue on wire) → Classifies → Alerts SOC → Containment (deauth) if confirmed threat → Physical team locates and removes."
      },
      realWorldExample: "WIDS alert: Unknown AP broadcasting SSID 'Corporate-WiFi' (matching legitimate SSID) near the lobby. Controller confirms it's not a managed AP. Evil twin attack in progress — attacker capturing credentials from employees who auto-connect. Wireless containment activated, physical security dispatched to locate the device.",
      whyItMatters: "Rogue APs are one of the most common and dangerous wireless threats. Continuous detection and rapid response are essential for wireless security.",
      domainIntegration: { soc: "Rogue AP alerts with corporate SSID name = likely evil twin attack — high-priority investigation" },
      operationalContext: { shiftRelevance: "Rogue AP alerts require immediate classification — evil twin vs employee personal AP", analystAction: "Check if rogue SSID matches corporate names (evil twin indicator), verify location, coordinate physical removal", escalationTrigger: "Rogue AP with corporate SSID name or detected on wired network" }
    },
    {
      topic: "Wireless attack vectors",
      definition: "Wireless attacks exploit the shared-medium nature of RF communication. Key attacks include evil twin (fake AP), deauthentication floods, KRACK (WPA2 key reinstallation), and credential capture via captive portal spoofing.",
      keyPoints: [
        "Evil twin: Fake AP mimicking legitimate SSID to capture credentials",
        "Deauth attack: Flood deauth frames to disconnect all clients",
        "KRACK: Key reinstallation attack against WPA2 4-way handshake",
        "Karma attack: AP responds to any probe request with matching SSID",
        "PMF: Protected Management Frames — prevents deauth attacks"
      ],
      fiveW1H: {
        what: "Wireless attacks exploit vulnerabilities in Wi-Fi protocols and the open nature of radio communication. Unlike wired attacks requiring physical access, wireless attacks can be launched from a parking lot with a laptop and directional antenna.",
        why: "Wireless is inherently more vulnerable than wired networks because the transmission medium is shared air. Every device within range receives every frame. Attackers don't need physical network access — just proximity.",
        who: "Penetration testers assess wireless security. SOC analysts respond to wireless IDS alerts. Security teams implement countermeasures.",
        when: "Wireless attacks can occur at any time. Deauth attacks are instant. Evil twin attacks are ongoing. KRACK requires client to reconnect. Monitoring must be 24/7.",
        where: "Anywhere within RF range of the enterprise — parking lots, neighboring buildings, lobbies. Detected by wireless IDS/controller scanning.",
        how: "Defend: Enable PMF (802.11w) → Deploy WPA3 → Monitor for rogue APs → Implement 802.1X → Train users to verify SSIDs → Forward wireless alerts to SIEM."
      },
      realWorldExample: "Penetration test from parking lot: tester uses Pineapple to create evil twin of guest SSID. Employees connect, enter credentials on fake captive portal. 15 sets of credentials captured in 1 hour. Countermeasures: deployed 802.1X for corporate SSID, PMF enabled, wireless IDS alerting configured.",
      whyItMatters: "Wireless attacks are easy to execute and hard to detect without proper tools. Understanding attack vectors is essential for designing wireless defenses.",
      domainIntegration: { soc: "Wireless deauth floods may precede evil twin attacks — correlate deauth events with rogue AP detection" },
      operationalContext: { shiftRelevance: "Sudden mass client disconnections may indicate deauth attack preceding evil twin deployment", analystAction: "Correlate client disassociation spikes with rogue AP alerts for attack pattern detection", escalationTrigger: "Deauth flood followed by new rogue AP detection = active wireless attack" }
    }
  ],

  // ═══ Module 112: Network Automation & APIs ═══
  112: [
    {
      topic: "Why network automation matters",
      definition: "Network automation replaces manual CLI configuration with programmatic approaches — scripts, APIs, and orchestration tools. It reduces human error (the #1 cause of outages), enables consistent configuration across thousands of devices, and dramatically speeds up changes.",
      keyPoints: [
        "Human error: 60-80% of network outages caused by manual configuration mistakes",
        "Consistency: Automation ensures identical config across all devices",
        "Speed: Automate 100 device changes in minutes vs days manually",
        "Version control: Infrastructure as Code (IaC) tracks all changes",
        "Validation: Automated pre/post-change verification"
      ],
      fiveW1H: {
        what: "Network automation uses software to configure, manage, and monitor network devices programmatically. Instead of typing CLI commands on each device, engineers write scripts or use tools that apply changes across the infrastructure consistently.",
        why: "Manual configuration doesn't scale. A typo on one switch can cause an outage. Automation eliminates typos, ensures consistency, provides audit trails, and enables rapid deployment — essential as networks grow in complexity.",
        who: "Network engineers learn automation (Python, Ansible). NetDevOps teams build automation pipelines. Security teams benefit from consistent, auditable security configurations.",
        when: "Automation is valuable for: bulk changes, recurring tasks (firmware updates), compliance verification, and incident response (isolating compromised devices).",
        where: "Applied to all network devices: switches, routers, firewalls, wireless controllers. Tools: Ansible, Python (Netmiko/NAPALM), Terraform, vendor-specific platforms.",
        how: "Start small: Automate show commands for reporting → Graduate to config changes (VLAN creation) → Build CI/CD pipeline for network changes → Implement automated compliance checks."
      },
      realWorldExample: "Manual ACL update needed on 200 switches. Estimated manual effort: 40 hours. Risk: typo could lock out users. Automated with Ansible playbook: ACL template + variable file → validated in lab → deployed to all 200 switches in 12 minutes with pre/post verification. Zero errors.",
      whyItMatters: "Automation is not optional in modern networking — it's a fundamental skill. Networks are too large and complex for manual management.",
      domainIntegration: { soc: "Automation enables rapid incident response — isolate compromised hosts across entire network in seconds" },
      operationalContext: { shiftRelevance: "Automation tools enable faster response to security incidents — mass port shutdowns, ACL updates, VLAN changes", analystAction: "Leverage automation scripts for rapid containment actions during incidents" }
    },
    {
      topic: "JSON and data formats",
      definition: "JSON (JavaScript Object Notation) and YAML are the primary data formats for network automation. APIs return data in JSON, configuration management uses YAML, and XML is used in NETCONF/RESTCONF. Understanding these formats is essential for parsing network device responses.",
      keyPoints: [
        "JSON: Lightweight, key-value pairs, used by REST APIs",
        "YAML: Human-readable, used by Ansible/configuration management",
        "XML: Verbose, used by NETCONF for device configuration",
        "Parsing: Python json module for JSON, PyYAML for YAML",
        "Structured output: CLI text → JSON via NTC-templates or TextFSM"
      ],
      fiveW1H: {
        what: "Data formats define how information is structured for machine processing. JSON uses key-value pairs with curly braces. YAML uses indentation. XML uses tags. All three represent the same data differently for different tools and APIs.",
        why: "Traditional CLI output is unstructured text — difficult to parse programmatically. JSON/YAML/XML provide structured data that automation tools can process, filter, and act upon without fragile text parsing.",
        who: "Network automation engineers work with these formats daily. API developers use JSON for REST endpoints. Configuration management tools consume YAML.",
        when: "Data formats are encountered when: querying APIs, writing automation scripts, configuring tools like Ansible, and processing device output programmatically.",
        where: "REST APIs (JSON), Ansible playbooks (YAML), NETCONF/RESTCONF (XML/JSON), configuration templates (Jinja2 + YAML).",
        how: "Read JSON: understand key-value pairs, arrays, nesting. Write YAML: use proper indentation (2 spaces). Parse in Python: 'import json; data = json.loads(response)'. Convert CLI to JSON: use TextFSM templates."
      },
      realWorldExample: "REST API call to Cisco DNA Center returns JSON with all switch interfaces and their status. Python script parses JSON to find all ports with 'err-disabled' status across 50 switches, generating a report in 3 seconds — manually checking would take hours.",
      whyItMatters: "If you can't read JSON, you can't use modern network APIs. This is the literacy requirement for network automation.",
      operationalContext: { shiftRelevance: "API-driven monitoring tools use JSON — understanding format helps interpret automated alerts", analystAction: "Parse JSON API responses to extract relevant network state during investigations" }
    },
    {
      topic: "Configuration management concepts",
      definition: "Configuration management ensures all network devices maintain correct, consistent, and compliant configurations. Tools like Ansible, Puppet, and Git-based workflows enable version control, drift detection, and automated remediation of configuration issues.",
      keyPoints: [
        "Desired state: Define what config SHOULD be, tools enforce it",
        "Drift detection: Alert when device config deviates from baseline",
        "Version control: Git tracks every configuration change with audit trail",
        "Compliance: Automated checks verify configs meet security standards",
        "Rollback: Revert to previous known-good configuration instantly"
      ],
      fiveW1H: {
        what: "Configuration management treats network device configurations as code — stored in version control, validated before deployment, and continuously monitored for drift from the desired state.",
        why: "Without configuration management, devices accumulate ad-hoc changes that create inconsistencies, security gaps, and troubleshooting nightmares. Config management ensures every device matches the approved baseline.",
        who: "NetDevOps engineers build config management pipelines. Security teams define compliance baselines. Audit teams verify configuration compliance.",
        when: "Configuration management is active continuously — drift detection runs on schedule, changes are deployed through pipelines, and compliance is verified regularly.",
        where: "All managed network devices. Configs stored in Git repositories. Tools (Ansible, NAPALM) connect to devices for deployment and verification.",
        how: "Define golden config templates → Store in Git → Use Ansible/NAPALM to deploy → Schedule drift detection → Alert on unauthorized changes → Auto-remediate or create change tickets."
      },
      realWorldExample: "Compliance scan detects SSH configured with weak ciphers on 12 switches — someone made manual changes bypassing the change process. Ansible playbook auto-remediates: deploys approved SSH configuration to all 12 switches in 2 minutes. Git log shows who made the unauthorized change.",
      whyItMatters: "Configuration drift is a silent security risk. Devices that don't match their baseline may have unauthorized access, weak encryption, or missing security features.",
      frameworks: [{ name: "CIS Controls", reference: "Control 4 — Secure configuration for hardware and software" }],
      domainIntegration: { soc: "Configuration drift alerts may indicate unauthorized access or insider threat", grc: "Automated config compliance supports audit readiness" },
      operationalContext: { shiftRelevance: "Configuration drift detected by automated tools may indicate compromise — investigate the change", analystAction: "When config drift alert fires, check who/when/what changed vs approved change records" }
    },
    {
      topic: "Network monitoring APIs",
      definition: "Network monitoring APIs provide programmatic access to device state, metrics, and events. REST APIs on modern devices expose interface statistics, routing tables, and health metrics in JSON format, enabling custom monitoring and integration with SIEM/SOAR platforms.",
      keyPoints: [
        "REST API: HTTP-based, returns JSON, used by modern platforms",
        "RESTCONF: REST API for YANG model-based configuration (RFC 8040)",
        "NETCONF: SSH-based, XML payload, for configuration management",
        "Webhooks: Push notifications for real-time event alerting",
        "gRPC/gNMI: High-performance streaming telemetry for real-time data"
      ],
      fiveW1H: {
        what: "Network monitoring APIs allow external systems to query device status programmatically. Instead of SSH + CLI parsing, APIs return structured data (JSON/XML) that can be directly consumed by monitoring tools, dashboards, and automation scripts.",
        why: "CLI-based monitoring doesn't scale. APIs enable: real-time dashboards, automated alerting, SIEM integration, and custom monitoring without screen-scraping fragile CLI output.",
        who: "Network automation engineers integrate APIs. Monitoring teams build dashboards. SOC teams integrate network APIs with SIEM for security visibility.",
        when: "APIs are queried on-demand (troubleshooting) or on-schedule (monitoring). Streaming telemetry provides continuous real-time data without polling.",
        where: "Modern switches/routers with REST API support. Network management platforms (DNA Center, Meraki). Cloud-managed devices.",
        how: "Authenticate → Query endpoint (GET /api/v1/interfaces) → Parse JSON response → Process/alert on relevant data → Integrate with monitoring stack."
      },
      realWorldExample: "Custom Python script queries Meraki API every 5 minutes for all switch port statuses across 100 sites. Automatically generates report of unused ports (no traffic for 30+ days), enabling the team to identify and disable unused ports — reducing attack surface.",
      whyItMatters: "APIs are how modern network monitoring works. Understanding them enables you to build custom visibility tools and integrate network data with security platforms.",
      domainIntegration: { soc: "Network APIs enable real-time SIEM integration for network security event correlation" },
      operationalContext: { shiftRelevance: "API-based monitoring provides real-time network state for security investigations", analystAction: "Use network APIs to query device state during incident investigation for real-time context" }
    },
    {
      topic: "Automation security considerations",
      definition: "Network automation introduces new security concerns: credential management for device access, API authentication, code security, and the blast radius of automated changes. A misconfigured automation script can impact every device in the network simultaneously.",
      keyPoints: [
        "Credential management: Never store passwords in plaintext scripts",
        "API tokens: Use short-lived tokens, rotate regularly",
        "Least privilege: Automation accounts should have minimal required access",
        "Change validation: Automated pre/post checks before and after changes",
        "Blast radius: Rate-limit deployments to prevent mass outages"
      ],
      fiveW1H: {
        what: "Automation security addresses risks introduced by programmatic network management: credential exposure, unauthorized API access, and the amplified impact of errors when automation affects hundreds of devices simultaneously.",
        why: "A compromised automation credential gives an attacker programmatic access to every device. A buggy script can misconfigure the entire network in seconds. Security controls must match the power of automation tools.",
        who: "DevSecOps teams secure automation pipelines. Security engineers audit automation credentials. Network teams implement change validation.",
        when: "Security controls are implemented during: automation tool deployment, script development, CI/CD pipeline creation, and credential rotation schedules.",
        where: "Automation server credentials, API keys, Git repositories (scan for leaked credentials), and network device accounts used by automation.",
        how: "Use secrets management (HashiCorp Vault) → Implement RBAC for automation accounts → Scan code for credential leaks → Rate-limit deployments → Require approval for production changes → Log all automated actions."
      },
      realWorldExample: "Ansible playbook repository on GitHub accidentally made public. Contained device credentials in plaintext group_vars file. Attacker used credentials to access 30 switches. Remediation: rotated all credentials, moved to HashiCorp Vault, implemented pre-commit hooks to scan for secrets.",
      whyItMatters: "Automation is a force multiplier — for both good and bad. Securing automation tools and credentials is as important as securing the network devices themselves.",
      domainIntegration: { soc: "Monitor automation service accounts for unusual activity — compromised automation creds = network-wide access" },
      operationalContext: { shiftRelevance: "Unusual automated changes outside maintenance windows may indicate compromised automation credentials", analystAction: "Audit automation service account activity when investigating unauthorized configuration changes", escalationTrigger: "Automated changes from unexpected source or outside approved change window" }
    }
  ],

  // ═══ Module 113: Network Troubleshooting ═══
  113: [
    {
      topic: "OSI-based isolation",
      definition: "Systematic troubleshooting using the OSI model isolates problems layer by layer: Physical (cables, lights), Data Link (MAC, switchport), Network (IP, routing), Transport (TCP/UDP ports), and Application (DNS, HTTP). This prevents wasted time investigating the wrong layer.",
      keyPoints: [
        "Layer 1: Check cables, link lights, SFPs, port status",
        "Layer 2: Check MAC learning, VLAN assignment, STP state",
        "Layer 3: Check IP config, subnet, routing, ARP resolution",
        "Layer 4: Check port availability, firewall rules, NAT",
        "Layer 7: Check application config, DNS resolution, certificates"
      ],
      fiveW1H: {
        what: "OSI-based troubleshooting systematically checks each network layer from bottom to top (or top to bottom) to isolate where a problem exists. Each layer depends on the ones below it — a Layer 1 issue will cause symptoms at every higher layer.",
        why: "Without systematic approach, troubleshooting becomes guesswork. Engineers waste hours on packet captures when the problem is a bad cable, or check routing when the issue is a VLAN misconfiguration.",
        who: "Network engineers use OSI troubleshooting as fundamental methodology. Help desk uses simplified bottom-up checks. NOC applies it during incident diagnosis.",
        when: "Every troubleshooting session should start with OSI-based isolation. Start bottom-up for new issues, top-down when application errors point to specific layers.",
        where: "Applied at the affected device, switches in the path, routers, firewalls, and the destination. Each device checked at the appropriate OSI layer.",
        how: "L1: 'show interface' — check link status, errors. L2: 'show mac address-table' — verify MAC learned. L3: ping default gateway → ping destination. L4: telnet to destination port. L7: test application directly."
      },
      realWorldExample: "User can't reach web server. L1: Link up, no errors ✓. L2: MAC learned, correct VLAN ✓. L3: Ping gateway ✓, ping server fails ✗. Investigation: routing table missing route to server subnet — static route was deleted during maintenance. Added route, connectivity restored.",
      whyItMatters: "OSI-based troubleshooting is the most important skill for any network professional. It turns chaotic problem-solving into a systematic, efficient process.",
      operationalContext: { shiftRelevance: "Always start with OSI layer isolation before assuming security incident", analystAction: "Verify L1-L3 connectivity before investigating application or security layer issues" }
    },
    {
      topic: "Command-line diagnostic tools",
      definition: "Essential CLI tools for network troubleshooting: ping (ICMP reachability), traceroute (path discovery), nslookup/dig (DNS resolution), arp (L2 mapping), netstat/ss (connection state), and show commands on network devices.",
      keyPoints: [
        "ping: Tests reachability and round-trip time",
        "traceroute: Shows hop-by-hop path to destination",
        "nslookup/dig: Verifies DNS resolution",
        "arp -a: Shows IP-to-MAC mappings (client side)",
        "show ip route/interface/mac-address-table: Switch/router diagnostics"
      ],
      fiveW1H: {
        what: "CLI diagnostic tools are the network engineer's toolkit. Each tool tests specific aspects of connectivity: ICMP reachability (ping), path (traceroute), name resolution (dig), Layer 2 mappings (arp), and device state (show commands).",
        why: "These tools provide immediate, actionable data during troubleshooting. A single ping test can confirm or eliminate network connectivity as the issue in 2 seconds, saving hours of investigation.",
        who: "Every network professional uses these tools daily. SOC analysts use them during incident investigation. Help desk uses basic tools for first-line diagnosis.",
        when: "Used during: active troubleshooting, proactive monitoring, incident investigation, and change verification.",
        where: "Run from: affected endpoints, intermediate devices (switches/routers), and monitoring servers. Each provides different perspective on the same issue.",
        how: "Connectivity: ping → traceroute → verify DNS. Device state: show interface → show ip route → show mac address-table. Client: ipconfig/ifconfig → arp -a → netstat -an."
      },
      realWorldExample: "Application team reports 'server unreachable.' Quick diagnosis: ping from workstation fails. Ping from core switch succeeds. Traceroute from workstation stops at access switch. Investigation: access switch ACL blocking the traffic. Removed erroneous ACL entry — resolved in 5 minutes.",
      whyItMatters: "Mastering diagnostic tools is like learning to read — everything else in networking depends on it. These are the tools you'll use hundreds of times per week.",
      operationalContext: { shiftRelevance: "Quick CLI diagnostics can confirm or rule out network issues in seconds", analystAction: "Run ping/traceroute/dig from multiple vantage points to triangulate network issues" }
    },
    {
      topic: "Log analysis for networking",
      definition: "Network device logs (syslog, SNMP traps, debug output) record events like interface state changes, routing updates, security violations, and hardware alerts. Centralized log analysis via syslog servers or SIEM is essential for both troubleshooting and security monitoring.",
      keyPoints: [
        "Syslog levels: 0 (Emergency) through 7 (Debug) — severity classification",
        "Common events: LINEPROTO-UPDOWN, OSPF adjacency changes, port-security violations",
        "Centralized logging: All devices forward to syslog server or SIEM",
        "Timestamps: NTP synchronization critical for event correlation",
        "Log retention: Compliance requirements define how long to keep logs"
      ],
      fiveW1H: {
        what: "Network log analysis examines messages generated by switches, routers, and firewalls to identify issues, track changes, and detect security events. Logs record everything from interface flaps to routing changes to access violations.",
        why: "Logs are the historical record of everything that happens on the network. Without centralized logging, you can't investigate past events, correlate multi-device incidents, or meet compliance requirements.",
        who: "NOC teams monitor logs for operational issues. SOC analysts correlate network logs with security events. Compliance teams audit log retention and coverage.",
        when: "Logs are generated continuously. Analysis occurs during: troubleshooting (what happened?), incident investigation (evidence), proactive monitoring (anomaly detection), and audits.",
        where: "Every network device generates logs. Forwarded to central syslog server or SIEM via UDP 514 or TCP 514 (reliable syslog). Stored with retention policies.",
        how: "Configure syslog: 'logging host <server>' + 'logging trap informational'. Ensure NTP: 'ntp server <server>' + 'service timestamps log datetime msec'. Forward to SIEM. Create alerts for critical events."
      },
      realWorldExample: "Intermittent connectivity for Building A users. No current alerts. Checked centralized syslog: discovered 47 LINEPROTO-UPDOWN events on uplink Gi1/0/49 in the past hour — interface flapping. Replaced SFP module, flapping stopped, connectivity stabilized.",
      whyItMatters: "Logs tell the story of what happened. If you're not collecting and analyzing network logs, you're flying blind during both troubleshooting and security investigations.",
      frameworks: [{ name: "PCI-DSS", reference: "Requirement 10 — Track and monitor all access to network resources" }],
      domainIntegration: { soc: "Network logs (interface changes, routing updates, ACL denies) provide critical context for security investigations" },
      operationalContext: { shiftRelevance: "Network device logs should be part of every investigation — they show what the network was doing at the time of the incident", analystAction: "Search syslog for events around the incident timeframe from relevant network devices" }
    },
    {
      topic: "Common failure patterns",
      definition: "Recognizing common network failure patterns accelerates troubleshooting. Key patterns include: single-user issues (endpoint config), VLAN-wide issues (switch/VLAN config), site-wide issues (WAN/gateway), and intermittent issues (duplex/STP/hardware).",
      keyPoints: [
        "Single user: Check endpoint IP config, cable, switchport status",
        "Multiple users, same VLAN: Check switch, SVI, DHCP scope",
        "Entire site: Check WAN link, default gateway, DNS",
        "Intermittent: Check duplex mismatch, STP flapping, hardware (SFP/cable)",
        "After change: Configuration error — check change management log"
      ],
      fiveW1H: {
        what: "Failure patterns categorize network problems by scope and behavior. The pattern (who's affected, when it started, is it consistent) immediately narrows the investigation to specific devices and layers.",
        why: "Pattern recognition turns troubleshooting from a random search into a targeted investigation. If all users in one VLAN are affected, you know the problem is at the switch or VLAN level — not at individual endpoints.",
        who: "Experienced engineers recognize patterns instantly. New engineers learn patterns through exposure and training. Help desk uses pattern matching for first-line diagnosis.",
        when: "Pattern recognition is the FIRST step in troubleshooting — before any CLI commands. Ask: who's affected? When did it start? Is it constant or intermittent?",
        where: "Patterns point to specific locations: single endpoint, switch, VLAN, WAN circuit, or entire network.",
        how: "Gather scope: How many affected? Same VLAN/building/site? → Match pattern → Target investigation: single user = endpoint, VLAN = switch, site = WAN/gateway, post-change = config error."
      },
      realWorldExample: "Help desk receives 15 tickets in 10 minutes: 'can't reach server X.' All from Building B, different VLANs. Pattern: site-wide, not VLAN-specific. Check: WAN link down? No. Default gateway? Yes — core switch SVI for Building B is down. L3 switch had a module failure. Pattern recognition identified the problem in 30 seconds.",
      whyItMatters: "Troubleshooting efficiency comes from recognizing patterns, not memorizing commands. The right pattern match tells you exactly where to look.",
      operationalContext: { shiftRelevance: "Pattern recognition separates experienced analysts from beginners — learn common failure signatures", analystAction: "Always establish scope (who, what, when) before diving into CLI diagnostics" }
    },
    {
      topic: "Documentation and handover",
      definition: "Proper documentation of troubleshooting steps, findings, and resolutions is essential for knowledge sharing, incident post-mortems, and shift handovers. A good handover note prevents the next shift from re-investigating the same issue.",
      keyPoints: [
        "Ticket documentation: What was reported, what was found, what was done",
        "Root cause: Not just 'fixed it' but WHY it happened",
        "Timeline: Sequence of events from detection to resolution",
        "Impact: What/who was affected and for how long",
        "Prevention: What changes prevent recurrence"
      ],
      fiveW1H: {
        what: "Documentation captures the complete troubleshooting process: symptoms, investigation steps, findings, root cause, resolution, and preventive measures. Handover notes summarize ongoing issues for the next shift or team.",
        why: "Without documentation, knowledge is lost. The next person encountering the same issue starts from zero. Good documentation builds a knowledge base that makes the entire team more effective.",
        who: "Every engineer documents their work. Shift leads review handover notes. Knowledge management teams curate the knowledge base.",
        when: "Documentation happens during and after every troubleshooting session. Handover notes are created at shift end or when transferring work. Post-mortems happen after major incidents.",
        where: "Ticketing systems (ServiceNow, Jira), internal wikis, runbook databases, and shift handover platforms.",
        how: "During troubleshooting: note steps taken and results. After resolution: write root cause analysis. Handover: summarize open issues, actions taken, next steps. Post-mortem: timeline + root cause + prevention."
      },
      realWorldExample: "Night shift resolves intermittent connectivity but doesn't document the fix. Morning shift sees the same symptoms, spends 2 hours re-investigating, and applies the same fix. Implemented mandatory handover template: Issue → Impact → Steps Taken → Current Status → Next Actions. Re-investigation eliminated.",
      whyItMatters: "Your troubleshooting is only valuable if others can learn from it. Documentation transforms individual experience into organizational knowledge.",
      operationalContext: { shiftRelevance: "Shift handover documentation is mandatory — ongoing issues must be communicated to the next team", analystAction: "Document every investigation step, even dead ends — they eliminate possibilities for the next analyst" }
    }
  ],

  // ═══ Module 114: Network Monitoring & Visibility ═══
  114: [
    {
      topic: "SNMP fundamentals",
      definition: "SNMP (Simple Network Management Protocol) enables centralized monitoring of network devices. Agents on devices expose management data via OIDs (Object Identifiers). The management station polls devices for metrics or receives traps for event notifications.",
      keyPoints: [
        "SNMPv3: Encrypted and authenticated — only acceptable version for production",
        "OID: Object Identifier — unique address for each monitorable data point",
        "MIB: Management Information Base — defines available OIDs per device",
        "Polling: Management station queries devices at intervals",
        "Traps: Devices push notifications for events (link down, threshold exceeded)"
      ],
      fiveW1H: {
        what: "SNMP provides a standardized framework for monitoring network devices. An SNMP agent runs on each device, exposing metrics (CPU, memory, interface stats, errors) via a hierarchical OID tree. Management stations poll agents or receive event-driven traps.",
        why: "Without SNMP, you'd need to SSH into every device to check status. SNMP enables centralized monitoring dashboards, automated alerting, and capacity planning across thousands of devices simultaneously.",
        who: "NOC teams monitor SNMP dashboards. Network engineers configure SNMP agents. Security teams ensure SNMPv3 is used (v1/v2c send community strings in cleartext).",
        when: "SNMP polling runs continuously (every 5 minutes typical). Traps are sent immediately when events occur. SNMP configuration is set during device provisioning.",
        where: "Every managed network device runs an SNMP agent. Management stations (PRTG, Zabbix, SolarWinds) collect and visualize data.",
        how: "Configure SNMPv3: user + auth (SHA) + privacy (AES) on each device. Set trap destination. Configure management station to poll key OIDs. Create alerts for: CPU>80%, interface errors, link down."
      },
      realWorldExample: "SNMP monitoring shows switch CPU at 95% for 15 minutes. Trap received for high CPU. Investigation reveals STP topology change loop — two switches sending BPDUs continuously. Without SNMP monitoring, the issue would have gone unnoticed until user complaints arrived.",
      whyItMatters: "SNMP is the foundation of network monitoring. If you can't monitor your network, you can't manage it — and you certainly can't secure it.",
      frameworks: [{ name: "RFC 3411-3418", reference: "SNMPv3 Architecture and specifications" }],
      domainIntegration: { soc: "SNMP traps (link down, high CPU, port-security violation) should feed into SIEM for security correlation" },
      operationalContext: { shiftRelevance: "SNMP alerts provide early warning of network issues before user complaints", analystAction: "Investigate SNMP threshold alerts (CPU, memory, interface errors) as potential indicators of attacks or failures" }
    },
    {
      topic: "NetFlow and traffic analysis",
      definition: "NetFlow captures metadata about network traffic flows: source/dest IP, ports, protocol, bytes, packets, and timestamps. Unlike packet captures, NetFlow provides lightweight traffic visibility at scale — who talked to whom, when, how much, and using what protocol.",
      keyPoints: [
        "Flow: Unidirectional stream defined by 5-tuple (src/dst IP, src/dst port, protocol)",
        "Metadata only: No payload capture — privacy-friendly, lightweight",
        "Export: Devices send flow records to collector (e.g., ntopng, SolarWinds)",
        "sFlow: Sampling-based alternative for high-speed links",
        "IPFIX: Standardized version of NetFlow (RFC 7011)"
      ],
      fiveW1H: {
        what: "NetFlow records metadata about every traffic flow passing through a router or switch. Each flow record includes: source/destination IP, ports, protocol, byte/packet counts, start/end time, and interface. This provides complete traffic visibility without storing packet payloads.",
        why: "You can't packet-capture everything on a 10Gbps link. NetFlow provides scalable traffic visibility — answering: who's generating traffic, what protocols are in use, where is traffic going, and when did anomalies occur.",
        who: "Network engineers configure NetFlow export. SOC analysts use flow data for threat hunting and incident investigation. Capacity planners use flow data for bandwidth analysis.",
        when: "NetFlow runs continuously on key interfaces (WAN links, internet edges, data center uplinks). Flow data is analyzed in real-time for anomalies and stored for historical investigation.",
        where: "Configured on router/switch interfaces. Exported to flow collector. Analyzed via tools like ntopng, Elastic, or SIEM platforms.",
        how: "Configure: 'ip flow ingress/egress' on interfaces. Export: 'ip flow-export destination <collector> 2055'. Analyze: Use collector to identify top talkers, unusual protocols, or traffic anomalies."
      },
      realWorldExample: "SOC analyst investigating data exfiltration. NetFlow analysis reveals a workstation uploaded 50GB to an external IP over port 443 in 4 hours — 100x normal. Without NetFlow, this would have been invisible because the traffic was encrypted (HTTPS). Flow metadata revealed the anomaly without needing to decrypt.",
      whyItMatters: "NetFlow is the single most valuable tool for network security visibility. It answers 'who talked to whom' without the overhead of full packet capture.",
      domainIntegration: { soc: "NetFlow is essential for threat hunting — detect C2 communication, data exfiltration, and lateral movement by traffic patterns" },
      operationalContext: { shiftRelevance: "NetFlow anomalies (unusual destinations, high-volume transfers, new protocols) are high-value security indicators", analystAction: "Query NetFlow for suspicious IP/port combinations during incident investigation", escalationTrigger: "Large data transfers to external IPs outside business hours" }
    },
    {
      topic: "Syslog for network devices",
      definition: "Syslog centralizes log messages from all network devices. Each message has a facility (source), severity (0-7), timestamp, and description. Centralized syslog enables correlation of events across devices and provides the audit trail required for compliance.",
      keyPoints: [
        "Severity levels: 0 Emergency → 3 Error → 5 Notice → 7 Debug",
        "Facility: Identifies the source subsystem (kern, auth, local0-7)",
        "Transport: UDP 514 (unreliable) or TCP 514 (reliable syslog)",
        "NTP: Timestamps require synchronized clocks across all devices",
        "Buffered logging: Devices store recent logs locally as backup"
      ],
      fiveW1H: {
        what: "Syslog is the standard protocol for sending log messages from network devices to a central server. Messages include timestamp, severity, facility, and descriptive text about the event.",
        why: "Device local logs are limited in size and lost on reboot. Centralized syslog provides permanent storage, cross-device correlation, and compliance-ready log management.",
        who: "Network engineers configure syslog on devices. SIEM administrators manage syslog ingestion. SOC analysts query centralized logs during investigations.",
        when: "Syslog is configured during initial device deployment. Messages flow continuously. Analysis occurs during troubleshooting, incident investigation, and compliance audits.",
        where: "Every network device sends syslog to central server(s). Servers: rsyslog, syslog-ng, or SIEM platform. Redundant syslog servers recommended.",
        how: "Configure: 'logging host <server>' + 'logging trap informational' + 'service timestamps log datetime msec' + 'logging source-interface Loopback0'. Verify: 'show logging' on device, check server for incoming messages."
      },
      realWorldExample: "Investigating unauthorized configuration change on core router. Local logs rotated and lost the evidence. Fortunately, syslog server retained 90 days of logs. Found: CONFIG-I-CONSOLE: configuration changed from console at 02:37 AM — unauthorized physical access during off-hours. Correlated with building access control system: unknown badge used.",
      whyItMatters: "Centralized syslog is your network's flight recorder. Without it, investigating past events is impossible and compliance audits will fail.",
      frameworks: [{ name: "PCI-DSS Req 10", reference: "Logging and monitoring of all network access" }],
      domainIntegration: { soc: "Network syslog messages provide essential context for SIEM correlations and incident timelines" },
      operationalContext: { shiftRelevance: "Syslog provides the event timeline for every network investigation", analystAction: "Query syslog server for relevant device events during incident timeframe" }
    },
    {
      topic: "Network visualization tools",
      definition: "Network visualization tools create dynamic maps showing device connectivity, traffic flows, performance metrics, and alert status. They transform raw monitoring data into actionable visual dashboards that enable rapid identification of issues.",
      keyPoints: [
        "Topology maps: Auto-discovered or manually created network diagrams",
        "Heatmaps: Color-coded utilization across interfaces and links",
        "Traffic flows: Visual representation of NetFlow data",
        "Alert overlays: Critical alerts displayed on topology view",
        "Weathermap: Real-time bandwidth utilization on network diagram"
      ],
      fiveW1H: {
        what: "Network visualization tools present monitoring data as interactive visual representations — topology maps, traffic heatmaps, and dashboard widgets that show network health at a glance.",
        why: "Raw data (SNMP metrics, syslog messages, NetFlow records) is overwhelming. Visualization transforms data into immediate understanding — a red link on a topology map communicates more than 100 lines of log output.",
        who: "NOC teams monitor visual dashboards during shifts. Network engineers use visualization for capacity planning. SOC analysts use traffic visualizations for anomaly detection.",
        when: "Dashboards are monitored continuously during operations. Visual tools are used during: troubleshooting, capacity planning, incident investigation, and management reporting.",
        where: "NOC wall displays, monitoring servers, and analyst workstations. Tools: Grafana, LibreNMS, SolarWinds, PRTG, Cisco DNA Center.",
        how: "Deploy monitoring platform → Configure SNMP/NetFlow collection → Build topology maps → Create dashboards with key metrics → Set visual alert thresholds → Train team on dashboard interpretation."
      },
      realWorldExample: "NOC weathermap shows WAN link to data center at 95% utilization (red). Before user complaints arrive, NOC proactively investigates: backup job running during business hours consuming bandwidth. Rescheduled backup to 2 AM. Without visualization, the issue would have surfaced as 'internet slow' tickets.",
      whyItMatters: "You can't manage what you can't see. Network visualization turns monitoring data into operational intelligence that enables proactive management.",
      operationalContext: { shiftRelevance: "Visual dashboards enable proactive issue detection before user impact", analystAction: "Use network topology visualization during incidents to understand affected paths and scope" }
    },
    {
      topic: "Baseline and anomaly detection",
      definition: "Network baselining establishes 'normal' traffic patterns, utilization levels, and protocol distributions. Anomaly detection identifies deviations from this baseline — which may indicate security threats, configuration errors, or capacity issues.",
      keyPoints: [
        "Baseline: Statistical profile of normal network behavior",
        "Traffic volume: Normal hourly/daily/weekly bandwidth patterns",
        "Protocol distribution: Expected ratio of HTTP, DNS, SMB, etc.",
        "User behavior: Typical access patterns per VLAN/department",
        "Anomaly: Deviation exceeding statistical threshold from baseline"
      ],
      fiveW1H: {
        what: "Baselining captures normal network behavior over time — traffic volumes, protocol distribution, connection patterns, and device utilization. Anomaly detection compares real-time data against this baseline, alerting on significant deviations.",
        why: "You can't detect abnormal if you don't know normal. A 50Mbps DNS traffic spike is meaningless without knowing the baseline is 2Mbps. Baselines provide the context that turns raw metrics into actionable intelligence.",
        who: "Network engineers establish baselines during stable operation periods. SOC analysts use anomaly detection for threat hunting. Capacity planners use baselines for growth forecasting.",
        when: "Baselines are built over weeks/months of stable operation. Anomaly detection runs continuously. Baselines are updated periodically to account for organic growth.",
        where: "Key monitoring points: WAN links, internet edges, data center uplinks, inter-VLAN SVIs. Baseline data stored in monitoring platforms.",
        how: "Collect data for 30+ days → Calculate statistical profiles (mean, std dev) → Set anomaly thresholds (e.g., >3 std dev) → Configure alerts → Investigate anomalies → Update baselines quarterly."
      },
      realWorldExample: "Anomaly detection flags: DNS traffic to external servers increased 500% at 3 AM. Baseline: 2Mbps average DNS. Current: 12Mbps. Investigation reveals compromised workstation performing DNS tunneling for data exfiltration — encoding stolen data in DNS query labels. Without baseline, this traffic would have been invisible.",
      whyItMatters: "Baselines are the foundation of intelligent monitoring. Without them, you're either alert-fatigued from false positives or blind to real threats that hide in traffic noise.",
      frameworks: [{ name: "NIST 800-137", reference: "Information Security Continuous Monitoring (ISCM)" }],
      domainIntegration: { soc: "Network anomaly detection is a primary threat hunting technique — baseline deviations often reveal advanced threats" },
      operationalContext: { shiftRelevance: "Anomaly alerts require baseline context — check if deviation is organic growth or security concern", analystAction: "Compare anomaly against historical baseline before classifying as threat or normal variation", escalationTrigger: "Anomaly in traffic patterns during non-business hours targeting sensitive systems" }
    }
  ],

  // ═══ Module 115: SOC-Network Integration Capstone ═══
  115: [
    {
      topic: "Attack traffic patterns",
      definition: "Recognizing attack patterns in network traffic is the convergence of networking knowledge and security skills. Key patterns include: port scanning (sequential port access), C2 beaconing (periodic outbound connections), lateral movement (internal-to-internal unusual flows), and data exfiltration (large outbound transfers).",
      keyPoints: [
        "Port scan: Rapid connections to many ports on target (SYN scan, connect scan)",
        "C2 beacon: Regular interval connections to same external IP/domain",
        "Lateral movement: Internal host accessing unusual internal services",
        "Data exfiltration: Large outbound transfers outside normal patterns",
        "DDoS: Volumetric (bandwidth), protocol (SYN flood), application (HTTP flood)"
      ],
      fiveW1H: {
        what: "Attack traffic patterns are recognizable network behaviors that indicate malicious activity. Each attack type has characteristic signatures in traffic flow data, packet headers, and connection patterns that trained analysts can identify.",
        why: "Every attack traverses the network. If you understand normal network behavior (from your CCNA training) and know what attacks look like in traffic, you can detect threats that bypass signature-based tools.",
        who: "SOC analysts detect attack patterns in SIEM and flow data. Threat hunters proactively search for patterns. Incident responders analyze attack traffic for scope and impact.",
        when: "Attack pattern detection is continuous. Some patterns are detected in real-time (DDoS), others require historical analysis (slow data exfiltration over weeks).",
        where: "Detected at: firewall logs, IDS/IPS, NetFlow data, SIEM correlations, and packet captures. Each data source reveals different aspects of the attack.",
        how: "Learn normal patterns → Define detection rules → Monitor: port scan detection (many destinations from one source), beacon detection (regular intervals), exfil detection (baseline deviation), lateral movement (internal flow anomalies)."
      },
      realWorldExample: "NetFlow analysis reveals workstation 10.20.5.50 connecting to 185.220.101.42:443 every 60 seconds ±5 seconds for 3 days. Traffic is small (2KB each way) — consistent with C2 beacon. The jitter is too regular for human browsing. Investigation confirms: Cobalt Strike beacon. Networking knowledge (timing analysis, flow metadata) detected what IDS missed (encrypted traffic).",
      whyItMatters: "Attack detection is the ultimate application of networking knowledge. Every concept you've learned — protocols, traffic patterns, baselines — comes together in recognizing attacks.",
      domainIntegration: { soc: "Attack pattern recognition in network traffic is a core SOC L1 competency" },
      operationalContext: { shiftRelevance: "Pattern-based detection catches attacks that signature-based tools miss", analystAction: "Analyze connection patterns (timing, volume, destinations) for indicators of C2, scanning, or exfiltration", escalationTrigger: "Confirmed C2 beacon pattern or active data exfiltration" }
    },
    {
      topic: "Firewall and IDS log analysis",
      definition: "Firewall logs record every permitted and denied connection. IDS logs capture detected attack signatures. Together, they provide the primary evidence for network security investigations — showing what was attempted, what was blocked, and what got through.",
      keyPoints: [
        "Firewall deny logs: Show blocked traffic — attempted attacks and misconfigurations",
        "Firewall permit logs: Show allowed traffic — verify policy enforcement",
        "IDS alerts: Signature-based detection of known attack patterns",
        "IPS blocks: Traffic dropped by inline detection — verify effectiveness",
        "Correlation: Combine FW + IDS logs for complete attack picture"
      ],
      fiveW1H: {
        what: "Firewall logs record connection decisions (permit/deny) with full 5-tuple details. IDS/IPS logs record signature matches with threat classification, severity, and packet details. Together they provide the most detailed view of network security events.",
        why: "Firewall logs answer 'what was allowed/blocked.' IDS logs answer 'what looked malicious.' Combining both gives you the complete picture: attempted attacks, successful blocks, and attacks that got through.",
        who: "SOC analysts review FW/IDS logs daily. Security engineers tune IDS signatures and firewall rules. Incident responders use logs as primary evidence.",
        when: "FW/IDS logs are generated continuously. Analysis: real-time alerting for critical events, daily review of deny logs, and deep analysis during incident investigation.",
        where: "Firewall and IDS/IPS appliances at network boundaries (internet edge, DMZ, inter-zone). Logs forwarded to SIEM for centralized analysis.",
        how: "Configure FW logging: enable deny + permit logging on key rules. Configure IDS: tune signatures, reduce false positives. SIEM: create correlation rules combining FW denies with IDS alerts. Investigate: timeline of FW + IDS events around incident."
      },
      realWorldExample: "SIEM correlation: IDS alert for SQL injection attempt from 203.0.113.50 → Firewall permit log shows this IP allowed to web server on port 443 → Web server logs show HTTP 500 errors after the connection. Attack succeeded in reaching the server but likely didn't fully exploit. Immediate action: block source IP, check web server for compromise.",
      whyItMatters: "Firewall and IDS logs are the primary evidence in every network security investigation. Learning to read and correlate them is the most critical SOC skill.",
      frameworks: [{ name: "MITRE ATT&CK", reference: "T1190 — Exploit Public-Facing Application" }],
      domainIntegration: { soc: "FW/IDS log analysis is the daily workflow of SOC L1 — triage, classify, escalate based on log evidence" },
      operationalContext: { shiftRelevance: "FW/IDS logs are the first place to look during any network security investigation", analystAction: "Correlate FW permit/deny logs with IDS alerts for complete attack picture", escalationTrigger: "IDS alert + FW permit = attack reached target — immediate investigation required" }
    },
    {
      topic: "Incident response from network perspective",
      definition: "Network-centric incident response focuses on using network data (flows, logs, captures) to detect, scope, contain, and investigate security incidents. Network evidence often provides the earliest and most complete view of an attack.",
      keyPoints: [
        "Detection: Network anomalies often first indicator of compromise",
        "Scoping: NetFlow reveals extent of lateral movement",
        "Containment: ACLs, VLAN isolation, port shutdown — network-level controls",
        "Evidence: Packet captures, flow records, firewall logs — primary evidence",
        "Recovery: Network monitoring confirms attacker ejected and normal restored"
      ],
      fiveW1H: {
        what: "Network-centric IR uses network infrastructure and data as both detection and response tools. Detection via flow anomalies, containment via ACLs/isolation, investigation via packet captures, and verification via continuous monitoring.",
        why: "Network data provides the most comprehensive view of an attack — it shows every connection the attacker made, every system they touched, and every byte they transferred. Endpoint logs may be deleted, but network evidence persists in flow records.",
        who: "SOC analysts detect and triage using network data. IR teams use network evidence for investigation. Network engineers implement containment actions.",
        when: "Network IR capabilities are used from detection through recovery. Network monitoring is the first to detect anomalies and the last to confirm recovery.",
        where: "Detection: SIEM, NetFlow, IDS. Containment: firewalls, switches (ACL/VLAN/port). Investigation: packet captures, flow analysis. Recovery: monitoring dashboards.",
        how: "Detect: anomaly triggers alert → Scope: NetFlow analysis reveals affected hosts → Contain: ACL blocks attacker IP, VLAN isolates compromised hosts → Investigate: packet capture + flow evidence → Recover: verify normal traffic patterns restored."
      },
      realWorldExample: "SIEM alert: unusual SMB traffic from workstation to 5 servers. NetFlow confirms: 10.20.5.50 connected to 5 servers on port 445 in 3 minutes — never done before. Containment: ACL on SVI blocks 10.20.5.50 from server VLAN. Investigation: ransomware spreading via SMB. 5 servers accessed but only 2 encrypted. Network containment prevented spread to remaining 200 servers.",
      whyItMatters: "Fast network-level containment is often the difference between a minor incident and a catastrophic breach. ACLs deploy in seconds; endpoint remediation takes hours.",
      frameworks: [{ name: "NIST 800-61r2", reference: "Computer Security Incident Handling Guide" }],
      domainIntegration: { soc: "Network containment (ACL, VLAN isolation) is the fastest way to stop active attacks" },
      operationalContext: { shiftRelevance: "Network-level containment actions (ACL, port shutdown) are within SOC L1 authority for active threats", analystAction: "Use network controls for immediate containment while endpoint investigation proceeds", escalationTrigger: "Active lateral movement detected — implement network containment immediately" }
    },
    {
      topic: "Network containment techniques",
      definition: "Network containment isolates compromised systems using network controls: ACLs block attacker traffic, VLAN changes isolate devices, port shutdown removes physical access, and DNS sinkholing redirects C2 communications. These are the fastest containment options available.",
      keyPoints: [
        "ACL blocking: Filter specific IPs/ports at router/firewall",
        "VLAN isolation: Move compromised device to quarantine VLAN",
        "Port shutdown: Disable switch port to remove all connectivity",
        "DNS sinkhole: Redirect malicious domain queries to safe IP",
        "Rate limiting: Throttle suspicious traffic without full block"
      ],
      fiveW1H: {
        what: "Network containment techniques use network infrastructure to restrict or eliminate connectivity for compromised systems. They range from surgical (ACL blocking specific traffic) to complete isolation (port shutdown).",
        why: "Network containment is the fastest response action — an ACL deploys in seconds, while endpoint remediation may take hours. Containing the threat via network controls buys time for proper investigation and remediation.",
        who: "SOC L1 can implement pre-approved containment (e.g., quarantine VLAN). L2/L3 implements more impactful actions. Network engineers assist with complex containment. Change management may require emergency approval.",
        when: "Containment is implemented as soon as active threat is confirmed. Speed is critical — minutes matter during ransomware spread or data exfiltration.",
        where: "Implemented on: switches (port shutdown, VLAN change), routers/firewalls (ACL), DNS servers (sinkhole), and network automation platforms (mass containment).",
        how: "Assess threat → Select containment method → Implement: ACL ('deny host 10.20.5.50 any'), VLAN change ('switchport access vlan 999'), port shutdown ('shutdown'), DNS sinkhole (redirect C2 domain) → Verify containment effective → Document actions."
      },
      realWorldExample: "Active ransomware spreading via SMB. SOC L1 implements immediate containment: 1) ACL on core SVI denying source IP from all server VLANs (deployed in 30 seconds). 2) Switch port for infected host moved to quarantine VLAN. 3) DNS sinkhole for C2 domain. Ransomware spread stopped at 2 servers instead of 200. Containment time: 3 minutes from alert.",
      whyItMatters: "Network containment is your emergency brake. When malware is actively spreading, network controls are the fastest way to stop it — often the difference between incident and disaster.",
      domainIntegration: { soc: "Pre-approved containment playbooks enable SOC L1 to act immediately without waiting for approval" },
      operationalContext: { shiftRelevance: "Containment speed determines incident severity — have pre-approved playbooks ready", analystAction: "Follow containment playbook: ACL → VLAN isolation → DNS sinkhole. Document every action with timestamp.", escalationTrigger: "Containment failing or scope expanding despite actions — escalate to L2/IR team" }
    },
    {
      topic: "Post-incident network hardening",
      definition: "After incident resolution, network hardening addresses the vulnerabilities that enabled the attack. This includes: ACL tightening, segmentation improvements, monitoring enhancements, and closing network access gaps identified during the investigation.",
      keyPoints: [
        "Root cause remediation: Fix the network weakness that enabled the attack",
        "ACL hardening: Restrict inter-VLAN communication to required flows only",
        "Segmentation review: Verify VLANs properly isolate sensitive systems",
        "Monitoring gaps: Deploy additional NetFlow/IDS coverage where blind spots existed",
        "Playbook updates: Document lessons learned for faster future response"
      ],
      fiveW1H: {
        what: "Post-incident hardening improves network security based on lessons learned from the incident. It addresses the specific weaknesses exploited and improves detection/response capabilities for future threats.",
        why: "Every incident reveals network security gaps. If you resolve the incident without hardening, you're vulnerable to the same attack again. Hardening transforms each incident into a security improvement.",
        who: "Security and network teams collaborate on hardening recommendations. Change management approves changes. SOC verifies improved detection after hardening.",
        when: "Hardening actions begin during the post-incident review and are implemented over days/weeks following the incident. High-risk items are prioritized.",
        where: "Across the network infrastructure: switches (VLAN/ACL), firewalls (rules), IDS (signatures), monitoring (NetFlow coverage), and documentation (playbooks).",
        how: "Conduct post-incident review → Identify network weaknesses exploited → Prioritize hardening actions → Implement: tighter ACLs, improved segmentation, additional monitoring → Verify: test detection of similar attacks → Update playbooks and training."
      },
      realWorldExample: "Post-ransomware review reveals: 1) No ACLs between workstation and server VLANs — added restrictive ACLs allowing only required application ports. 2) No NetFlow on internal links — deployed NetFlow on all inter-VLAN SVIs. 3) No lateral movement detection — created SIEM rules for unusual internal SMB/RDP patterns. Next quarter's simulated attack was detected and contained in 90 seconds.",
      whyItMatters: "Incidents are expensive lessons. Post-incident hardening ensures each incident makes your network stronger — converting security failures into security improvements.",
      frameworks: [{ name: "NIST 800-61r2", reference: "Post-Incident Activity — Lessons Learned" }, { name: "CIS Controls", reference: "Control 19 — Incident Response and Management" }],
      domainIntegration: { soc: "Post-incident hardening directly improves SOC detection capabilities — more visibility, better rules, fewer blind spots" },
      operationalContext: { shiftRelevance: "Post-incident hardening actions improve your shift's detection capabilities going forward", analystAction: "Contribute findings from investigations to hardening recommendations — you see the gaps first" }
    }
  ]
};
