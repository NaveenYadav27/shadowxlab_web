// ================================================================
// CCNA & CompTIA Network+ Certification Exam Objective Mapping
// Maps each CCNA module to specific exam objectives for both certs
// ================================================================

export interface CertObjective {
  cert: 'CCNA 200-301' | 'CompTIA N+ N10-009';
  domain: string;
  objective: string;
  weight: string;
}

export const ccnaCertMapping: Record<number, CertObjective[]> = {
  101: [
    { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.1 Explain the role and function of network components', weight: '20%' },
    { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.2 Describe characteristics of network topology architectures', weight: '20%' },
    { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.3 Compare physical interface and cabling types', weight: '20%' },
    { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.1 Explain concepts related to the Open Systems Interconnection (OSI) reference model', weight: '24%' },
    { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.2 Compare and contrast networking appliances, applications, and functions', weight: '24%' },
  ],
  102: [
    { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.6 Configure and verify IPv4 addressing and subnetting', weight: '20%' },
    { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.8 Configure and verify IPv6 addressing and prefix', weight: '20%' },
    { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.7 Describe the need for private IPv4 addressing', weight: '20%' },
    { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.4 Given a scenario, use appropriate IP addressing components', weight: '24%' },
    { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.5 Given a scenario, install and apply appropriate addressing', weight: '24%' },
  ],
  103: [
    { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.5 Compare TCP to UDP', weight: '20%' },
    { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.4 Identify interface and cable issues (collisions, errors, mismatch)', weight: '20%' },
    { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.3 Summarize the types of cables and connectors', weight: '24%' },
    { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.6 Given a scenario, use appropriate protocols', weight: '24%' },
  ],
  104: [
    { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.1 Configure and verify VLANs spanning multiple switches', weight: '20%' },
    { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.4 Configure and verify (Layer 2/Layer 3) EtherChannel (LACP)', weight: '20%' },
    { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.1 Given a scenario, install and configure networking hardware', weight: '19%' },
    { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.3 Given a scenario, configure and deploy switching', weight: '19%' },
  ],
  105: [
    { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.1 Configure and verify VLANs spanning multiple switches', weight: '20%' },
    { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.2 Configure and verify interswitch connectivity (trunk)', weight: '20%' },
    { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.6 Compare Cisco Wireless Architectures and AP modes', weight: '20%' },
    { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.3 Given a scenario, configure and deploy switching', weight: '19%' },
  ],
  106: [
    { cert: 'CCNA 200-301', domain: '3.0 IP Connectivity', objective: '3.2 Configure and verify single area OSPFv2', weight: '25%' },
    { cert: 'CCNA 200-301', domain: '3.0 IP Connectivity', objective: '3.1 Interpret the components of a routing table', weight: '25%' },
    { cert: 'CCNA 200-301', domain: '3.0 IP Connectivity', objective: '3.3 Describe the purpose of first hop redundancy protocol', weight: '25%' },
    { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.2 Given a scenario, configure and deploy routing technologies', weight: '19%' },
    { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.7 Compare and contrast dynamic routing concepts and protocols', weight: '24%' },
  ],
  107: [
    { cert: 'CCNA 200-301', domain: '3.0 IP Connectivity', objective: '3.2 Configure and verify single area OSPFv2', weight: '25%' },
    { cert: 'CCNA 200-301', domain: '3.0 IP Connectivity', objective: '3.4 Configure and verify IPv4 and IPv6 static routing', weight: '25%' },
    { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.2 Given a scenario, configure and deploy routing technologies', weight: '19%' },
  ],
  108: [
    { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.3 Configure and verify Layer 2 discovery protocols (CDP, LLDP)', weight: '20%' },
    { cert: 'CCNA 200-301', domain: '2.0 Network Access', objective: '2.5 Describe the need for and basic operations of Rapid PVST+ STP', weight: '20%' },
    { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.3 Given a scenario, configure and deploy switching', weight: '19%' },
  ],
  109: [
    { cert: 'CCNA 200-301', domain: '5.0 Security Fundamentals', objective: '5.1 Define key security concepts (threats, vulnerabilities, exploits)', weight: '15%' },
    { cert: 'CCNA 200-301', domain: '5.0 Security Fundamentals', objective: '5.2 Describe security program elements (user awareness, training)', weight: '15%' },
    { cert: 'CCNA 200-301', domain: '5.0 Security Fundamentals', objective: '5.3 Configure device access control using local passwords', weight: '15%' },
    { cert: 'CCNA 200-301', domain: '5.0 Security Fundamentals', objective: '5.6 Configure and verify access control lists', weight: '15%' },
    { cert: 'CompTIA N+ N10-009', domain: '4.0 Network Security', objective: '4.1 Explain common security concepts', weight: '20%' },
    { cert: 'CompTIA N+ N10-009', domain: '4.0 Network Security', objective: '4.3 Given a scenario, apply network hardening techniques', weight: '20%' },
  ],
  110: [
    { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.3 Explain the role of DHCP and DNS within the network', weight: '10%' },
    { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.9 Describe wireless principles', weight: '20%' },
    { cert: 'CompTIA N+ N10-009', domain: '2.0 Network Implementation', objective: '2.4 Given a scenario, install and configure wireless technologies', weight: '19%' },
  ],
  111: [
    { cert: 'CCNA 200-301', domain: '1.0 Network Fundamentals', objective: '1.2 Describe characteristics of network topology architectures (WAN)', weight: '20%' },
    { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.8 Configure network devices for remote access using SSH', weight: '10%' },
    { cert: 'CompTIA N+ N10-009', domain: '1.0 Networking Concepts', objective: '1.8 Explain WAN technologies and their characteristics', weight: '24%' },
  ],
  112: [
    { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.4 Explain the function of SNMP in network operations', weight: '10%' },
    { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.5 Describe the use of syslog features including facilities and levels', weight: '10%' },
    { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.6 Configure and verify DHCP client and relay', weight: '10%' },
    { cert: 'CompTIA N+ N10-009', domain: '3.0 Network Operations', objective: '3.1 Given a scenario, use appropriate network monitoring tools', weight: '17%' },
    { cert: 'CompTIA N+ N10-009', domain: '3.0 Network Operations', objective: '3.3 Explain disaster recovery (DR) concepts', weight: '17%' },
  ],
  113: [
    { cert: 'CCNA 200-301', domain: '6.0 Automation and Programmability', objective: '6.1 Explain how automation impacts network management', weight: '10%' },
    { cert: 'CCNA 200-301', domain: '6.0 Automation and Programmability', objective: '6.2 Compare traditional networks with controller-based networking', weight: '10%' },
    { cert: 'CCNA 200-301', domain: '6.0 Automation and Programmability', objective: '6.4 Compare traditional campus device management with Cisco DNA Center', weight: '10%' },
    { cert: 'CompTIA N+ N10-009', domain: '3.0 Network Operations', objective: '3.2 Compare and contrast network automation and orchestration', weight: '17%' },
  ],
  114: [
    { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.1 Configure and verify inside source NAT using static and pools', weight: '10%' },
    { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.2 Configure and verify NTP operating in a client and server mode', weight: '10%' },
    { cert: 'CompTIA N+ N10-009', domain: '5.0 Network Troubleshooting', objective: '5.1 Given a scenario, use the appropriate tool or protocol to solve networking issues', weight: '20%' },
    { cert: 'CompTIA N+ N10-009', domain: '5.0 Network Troubleshooting', objective: '5.3 Given a scenario, troubleshoot common connectivity issues', weight: '20%' },
  ],
  115: [
    { cert: 'CCNA 200-301', domain: '5.0 Security Fundamentals', objective: '5.9 Describe wireless security protocols (WPA, WPA2, WPA3)', weight: '15%' },
    { cert: 'CCNA 200-301', domain: '4.0 IP Services', objective: '4.7 Explain the forwarding per-hop behavior (PHB) for QoS', weight: '10%' },
    { cert: 'CompTIA N+ N10-009', domain: '5.0 Network Troubleshooting', objective: '5.2 Given a scenario, troubleshoot common network service issues', weight: '20%' },
    { cert: 'CompTIA N+ N10-009', domain: '4.0 Network Security', objective: '4.2 Given a scenario, apply common mitigation techniques', weight: '20%' },
  ],
};

export function getCertMapping(moduleId: number): CertObjective[] {
  return ccnaCertMapping[moduleId] || [];
}
