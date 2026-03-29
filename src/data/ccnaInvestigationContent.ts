// CCNA Investigation-Oriented Content
// Adds investigation prompts and curiosity questions per CCNA module
// Mirrors the SOC L1 investigation content structure for gold-standard alignment

import type { InvestigationModule } from "./socInvestigationContent";

export const ccnaInvestigationModules: InvestigationModule[] = [
  {
    moduleId: 101,
    concepts: ["OSI Model", "Network Architecture", "Encapsulation", "Three-Tier Design"],
    investigationPrompt:
      "A SIEM alert shows suspicious traffic from 10.20.5.100 to an external IP. Using your knowledge of the three-tier architecture, determine: Is this from the access, distribution, or core layer? What does that tell you about the source?",
    curiosityQuestion:
      "Why does knowing WHERE in the network architecture an alert originates completely change how you respond to it?",
    scenario:
      "Firewall logs show denied traffic from the DMZ to the internal core. Your network diagram shows the DMZ sits between two firewalls. Is this normal architecture behavior or a breach attempt?",
    activity:
      "Map the path of a packet from a user's workstation through access, distribution, and core layers to a web server in the DMZ. Identify which device generates logs at each layer.",
  },
  {
    moduleId: 102,
    concepts: ["IPv4 Addressing", "Subnetting", "CIDR", "VLSM", "Private Ranges"],
    investigationPrompt:
      "A firewall deny log shows traffic from 10.50.3.22 to 185.220.101.1 on port 9001. Classify both IPs, identify the direction, and assess the threat level based on port and destination.",
    curiosityQuestion:
      "If you misidentify a private IP as public during triage, how does that single error cascade through your entire investigation?",
    scenario:
      "SIEM shows 10.10.10.0/24 communicating with 10.10.20.0/24 — but your VLAN map says these are on separate segments with no firewall rule allowing this. What happened?",
    activity:
      "Given 10 IP addresses from alert logs, classify each as: internal (RFC 1918), external, loopback, APIPA, or multicast. Calculate the subnet for each internal IP.",
  },
  {
    moduleId: 103,
    concepts: ["TCP Handshake", "UDP", "ICMP", "ARP", "DNS", "DHCP"],
    investigationPrompt:
      "Firewall log shows 50,000 SYN packets from 200+ source IPs to your web server port 443 in 60 seconds with zero ACK completions. Analyze the TCP behavior and classify the attack.",
    curiosityQuestion:
      "Why is a protocol designed for reliability (TCP three-way handshake) also the foundation of one of the most common denial-of-service attacks?",
    scenario:
      "DNS logs show a host making 10,000+ queries to random subdomains of suspicious-domain.xyz with base64-encoded labels. The firewall allows DNS by default. What's happening?",
    activity:
      "Given a packet capture summary, identify: Which connections completed the TCP handshake? Which are half-open? Which protocols are using UDP? Flag any ICMP anomalies.",
  },
  {
    moduleId: 104,
    concepts: ["Ethernet Frame", "MAC Address", "Switch Forwarding", "CAM Table", "Broadcast Domain"],
    investigationPrompt:
      "Switch port security violation triggered on port Gi1/0/15 — unknown MAC 00:0C:29:XX:XX:XX detected. Perform an OUI lookup and determine what type of device this is. Is it a threat?",
    curiosityQuestion:
      "If an attacker can flood a switch's CAM table with fake MAC addresses, why does the switch start behaving like a hub — and why is that devastating for security?",
    scenario:
      "IDS detects hosts receiving frames not destined for them. The switch CAM table shows 100,000+ entries but capacity is 32,000. What attack is in progress?",
    activity:
      "Analyze a set of Ethernet frames: identify source/destination MACs, determine EtherType (IPv4, ARP, IPv6), and flag any broadcast or unusual patterns.",
  },
  {
    moduleId: 105,
    concepts: ["VLAN", "Trunk Port", "802.1Q", "Network Segmentation", "VLAN Hopping"],
    investigationPrompt:
      "Ransomware has compromised a workstation in VLAN 10 (Sales). Review the VLAN architecture to determine the blast radius. Can the malware reach VLAN 30 (Finance) or VLAN 100 (Servers)?",
    curiosityQuestion:
      "Why does a single misconfigured trunk port potentially expose every VLAN on the network to an attacker?",
    scenario:
      "Security audit finds 200 switch ports with DTP enabled. An attacker plugs into any port. What attack can they perform and what data could they access?",
    activity:
      "Given a switch configuration, identify: Which ports are access vs trunk? Is native VLAN changed from default? Is DTP disabled? Are unused ports in a parking lot VLAN?",
  },
  {
    moduleId: 106,
    concepts: ["Router-on-a-Stick", "L3 Switch", "SVI", "Inter-VLAN ACL"],
    investigationPrompt:
      "ACL deny logs show VLAN 10 (Finance) attempting SSH (port 22) to the database server in VLAN 100. Is this legitimate traffic or reconnaissance? What does the ACL tell you?",
    curiosityQuestion:
      "If inter-VLAN routing is the gateway between network segments, why are ACLs at this boundary the single most important network security control?",
    scenario:
      "A new L3 switch was deployed but 'ip routing' wasn't enabled. Users in different VLANs can't communicate. How do you troubleshoot and verify the fix?",
    activity:
      "Review ACL configurations on SVI interfaces. Identify which VLANs can communicate, which are blocked, and what the implicit deny catches.",
  },
  {
    moduleId: 107,
    concepts: ["Broadcast Storm", "STP", "BPDU", "Root Bridge", "Port States"],
    investigationPrompt:
      "Monday morning: the entire building loses network connectivity. All switches show 100% CPU. Is this a DDoS attack or a network loop? How do you differentiate?",
    curiosityQuestion:
      "Why can a single Ethernet cable plugged into two wall jacks by accident take down an entire campus network in seconds?",
    scenario:
      "A rogue device is sending BPDUs with priority 0, claiming to be the root bridge. All VLAN traffic now routes through this device. What attack is this and what control prevents it?",
    activity:
      "Analyze STP topology: identify the root bridge, root ports, designated ports, and blocked ports. Determine what happens if a new switch with lower priority is added.",
  },
  {
    moduleId: 108,
    concepts: ["Routing Table", "Static Routes", "OSPF", "Route Authentication"],
    investigationPrompt:
      "Traceroute to an external server shows an unexpected hop through 10.99.99.1 — an IP not in any documented subnet. A static route was added at 2 AM with no change request. Investigate.",
    curiosityQuestion:
      "Why is a single malicious route injected into a routing table potentially more dangerous than a firewall breach?",
    scenario:
      "OSPF neighbor log shows a new neighbor that doesn't match any known router. MD5 authentication is not enabled. Could this be a rogue router? What evidence do you need?",
    activity:
      "Compare a routing table snapshot against the documented network baseline. Identify any routes that shouldn't exist, have unexpected next hops, or were learned from unexpected sources.",
  },
  {
    moduleId: 109,
    concepts: ["ACL", "Port Security", "DHCP Snooping", "DAI"],
    investigationPrompt:
      "ACL deny logs show 1,000+ denied connections from a single internal host to sequential IPs in the server subnet. Is this a port scan or a misconfigured application?",
    curiosityQuestion:
      "Why are ACL deny logs one of the highest-value data sources in a SOC — even though they show traffic that was successfully blocked?",
    scenario:
      "DHCP snooping log shows a rogue DHCP server detected on port Gi1/0/22. Users are getting 192.168.1.x addresses instead of corporate 10.x.x.x addresses. What's the impact?",
    activity:
      "Review switch security configurations: Is port security enabled? Is DHCP snooping active? Is DAI configured? Identify gaps and propose hardening steps.",
  },
  {
    moduleId: 110,
    concepts: ["WAN", "MPLS", "VPN", "IPsec", "SD-WAN"],
    investigationPrompt:
      "Firewall log shows IKE Phase 1 authentication failure from IP 203.0.113.100. Is this a known branch office or an attacker attempting to establish a rogue VPN tunnel?",
    curiosityQuestion:
      "Why do different WAN technologies (MPLS vs VPN vs SD-WAN) create fundamentally different security monitoring challenges for the SOC?",
    scenario:
      "A branch office VPN tunnel has been down for 2 hours, but users at that branch report working normally. How is their traffic reaching HQ? Is there an unauthorized path?",
    activity:
      "Map all WAN connections in the enterprise. For each, identify: encryption method, authentication type, monitoring data available to SOC, and what happens if it fails.",
  },
  {
    moduleId: 111,
    concepts: ["Wireless Security", "Rogue AP", "Evil Twin", "WPA3", "802.1X"],
    investigationPrompt:
      "WLC alert: Rogue AP detected broadcasting SSID 'Corp-Secure' near the conference room on an unauthorized channel. Is this an evil twin attack? What evidence do you collect?",
    curiosityQuestion:
      "Why is wireless the most exposed attack surface in an enterprise — and why does the signal literally extend beyond the building walls you're trying to protect?",
    scenario:
      "An employee complains about slow WiFi. Investigation reveals their laptop is connected to 'Corp-Secure' but the BSSID doesn't match any managed AP. What happened?",
    activity:
      "Audit wireless security: Check SSID configurations, authentication methods, rogue AP detection status, and guest network isolation. Identify security gaps.",
  },
  {
    moduleId: 112,
    concepts: ["REST API", "JSON", "Network Automation", "SOAR Integration"],
    investigationPrompt:
      "A SOAR playbook automatically blocked a host via the firewall API during an incident. Review the API call: POST /api/rules {\"action\": \"deny\", \"source\": \"10.50.3.22\"}. Verify the containment was correct.",
    curiosityQuestion:
      "If a SOC can automate containment actions via APIs in seconds, why don't we automate everything — and what happens when automation makes a mistake?",
    scenario:
      "API response from switch query shows an interface with 50 MAC addresses on an access port configured for 1. The API returned JSON with the violation details. Parse and investigate.",
    activity:
      "Write pseudo-code for a SOAR playbook: When SIEM detects compromised host → query EDR API for process list → if malicious process found → call firewall API to block → notify SOC.",
  },
  {
    moduleId: 113,
    concepts: ["Troubleshooting Methodology", "CLI Diagnostics", "OSI Layer Isolation"],
    investigationPrompt:
      "Users in Building B report 'internet is down'. Using the 7-step troubleshooting methodology, work through each step systematically. At which OSI layer is the problem?",
    curiosityQuestion:
      "Why is the disciplined 7-step troubleshooting methodology identical to SOC investigation workflows — and why do both fail when you skip steps?",
    scenario:
      "Traceroute from a user's subnet shows an unexpected path through an undocumented hop. Ping to the documented next-hop fails. What's happening at Layer 3?",
    activity:
      "Given 5 network trouble tickets, apply the OSI bottom-up approach for each: identify the layer, the diagnostic command to run, and the expected vs actual result.",
  },
  {
    moduleId: 114,
    concepts: ["SNMP", "NetFlow", "Syslog", "Baseline", "Anomaly Detection"],
    investigationPrompt:
      "NetFlow analysis shows host 10.50.3.22 transferred 45 GB to an external IP between 2-4 AM. Normal baseline for this host is 500 MB/day during business hours. Assess the situation.",
    curiosityQuestion:
      "If signature-based detection only catches known attacks, how does anomaly detection catch threats that no one has ever seen before?",
    scenario:
      "DNS server normally handles 50,000 queries/hour. At 1 AM, it's processing 500,000 queries/hour — a 100x deviation. Is the server compromised or is it being abused?",
    activity:
      "Given NetFlow data for 10 hosts over 24 hours, establish baselines and identify which hosts show anomalous behavior. Calculate deviation from normal for each.",
  },
  {
    moduleId: 115,
    concepts: ["Network Forensics", "Attack Patterns", "Containment", "Kill Chain"],
    investigationPrompt:
      "Complete forensic investigation: IDS detects SQL injection from external IP. Walk through all 7 forensics steps — from detection through evidence preservation to final report.",
    curiosityQuestion:
      "In a real SOC, how do you reconstruct a complete attack timeline using nothing but network evidence — packet captures, flow data, and device logs?",
    scenario:
      "Active C2 detected on host 10.50.3.22 (Finance VLAN). The host has sessions to 3 file servers. You have 4 minutes before the attacker moves laterally. What containment actions do you take and in what order?",
    activity:
      "Given a multi-stage attack scenario (recon → exploit → C2 → lateral movement → exfil), identify the network evidence at each stage and the containment action for each.",
  },
];

export function getCCNAInvestigationContent(moduleId: number): InvestigationModule | undefined {
  return ccnaInvestigationModules.find((m) => m.moduleId === moduleId);
}
