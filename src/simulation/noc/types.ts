// SHADOWXLAB - NOC Simulation Types
// Enterprise network topology, tickets, CLI commands aligned to CCNA 200-301

// ============================================================================
// NETWORK TOPOLOGY
// ============================================================================

export type DeviceType = 'router' | 'l3_switch' | 'l2_switch' | 'firewall' | 'wireless_controller' | 'server' | 'cloud_edge' | 'isp_router';
export type DeviceStatus = 'up' | 'degraded' | 'down' | 'maintenance';
export type InterfaceStatus = 'up' | 'down' | 'err-disabled' | 'administratively_down';
export type OSPFState = 'full' | 'init' | 'two_way' | 'exstart' | 'down';

export interface NetworkInterface {
  name: string;           // e.g. GigabitEthernet0/0
  ipAddress: string;
  subnetMask: string;
  status: InterfaceStatus;
  vlan?: number;
  trunkMode?: 'access' | 'trunk';
  speed: string;          // e.g. '1 Gbps'
  inErrors: number;
  outErrors: number;
  inPackets: number;
  outPackets: number;
  description: string;
}

export interface OSPFNeighbor {
  neighborId: string;
  state: OSPFState;
  interface: string;
  area: number;
  deadTimer: number;
  priority: number;
}

export interface VLANEntry {
  id: number;
  name: string;
  status: 'active' | 'suspended';
  ports: string[];
}

export interface ACLEntry {
  id: number;
  action: 'permit' | 'deny';
  protocol: string;
  source: string;
  destination: string;
  port?: string;
  hitCount: number;
  description: string;
}

export interface NetworkDevice {
  id: string;
  hostname: string;
  type: DeviceType;
  location: 'hq' | 'branch_1' | 'branch_2' | 'branch_3' | 'isp' | 'cloud';
  model: string;
  iosVersion: string;
  status: DeviceStatus;
  interfaces: NetworkInterface[];
  ospfNeighbors: OSPFNeighbor[];
  vlans: VLANEntry[];
  acls: ACLEntry[];
  runningConfig: string[];
  cpuUsage: number;
  memoryUsage: number;
  uptime: string;
  macTable: { mac: string; vlan: number; port: string; type: 'dynamic' | 'static' }[];
  arpTable: { ipAddress: string; macAddress: string; interface: string; age: string }[];
  routingTable: { network: string; mask: string; nextHop: string; interface: string; protocol: string; metric: number; ad: number }[];
  dhcpPool?: { poolName: string; network: string; defaultGateway: string; dnsServer: string; leaseTime: string; activeLeases: number; conflicts: number };
  ntpStatus?: { server: string; stratum: number; synced: boolean; offset: string };
}

// ============================================================================
// NOC TICKETS — CCNA-aligned
// ============================================================================

export type CCNADomain = 'network_fundamentals' | 'network_access' | 'ip_connectivity' | 'ip_services' | 'security' | 'automation';

export type TicketPriority = 'P1' | 'P2' | 'P3' | 'P4';
export type TicketStatus = 'open' | 'investigating' | 'escalated' | 'resolved' | 'closed' | 'false_positive';

// Framework alignment for each ticket
export interface FrameworkMapping {
  nistCSF: string[];      // e.g. ['ID.AM-1', 'PR.AC-4']
  iso27001: string[];     // e.g. ['A.8.2', 'A.8.16']
  mitreAttack: string[];  // e.g. ['TA0001 Initial Access']
  pciDSS: string[];       // e.g. ['R1 Network Security']
  dpdpAct: string[];      // e.g. ['S4 Breach Notification']
}

// Investigation Guide Step — structured lab guide for each ticket
export interface InvestigationStep {
  phase: 'observe' | 'hypothesize' | 'verify' | 'act' | 'document';
  title: string;
  description: string;
  cliCommands?: { command: string; device: string; purpose: string; expectedOutput: string }[];
  lookFor: string[];         // what to look for in the output
  interpretation: string;    // how to interpret the findings
  decisionPoint?: string;    // decision the analyst must make
  warningNote?: string;      // common mistakes / gotchas
}

export interface NOCTicket {
  id: string;
  title: string;
  description: string;
  moduleId: number;              // CCNA module 101-115
  ccnaDomain: CCNADomain;
  ccnaTopics: string[];          // e.g. ['OSPF', 'Routing Tables']
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: Date;
  slaDeadline: Date;             // SLA timer
  slaBreached: boolean;
  affectedDevices: string[];     // device IDs
  affectedUsers: number;
  businessImpactScore: number;   // 0-100
  isFalsePositive: boolean;
  isNoise: boolean;              // background noise ticket
  logs: TicketLog[];
  topologyHint: string;          // which part of topology is affected
  expectedActions: string[];     // what a competent NOC engineer would do
  rootCause: string;
  configFix: string[];           // config commands to fix
  ccnaConceptMapping: string[];  // CCNA exam objectives
  frameworkMappings: FrameworkMapping; // GRC framework alignment
  investigationGuide: InvestigationStep[]; // structured lab guide
  resolution?: string;
  resolvedAt?: Date;
  escalationPath: string[];
}

export interface TicketLog {
  timestamp: Date;
  source: string;          // e.g. 'SYSLOG', 'SNMP', 'OSPF', 'STP', 'DHCP'
  severity: 'info' | 'warning' | 'error' | 'critical';
  message: string;
  deviceId: string;
}

// ============================================================================
// CLI SIMULATION
// ============================================================================

export interface CLICommand {
  command: string;
  aliases: string[];
  description: string;
  output: (device: NetworkDevice, args?: string) => string;
  requiresEnable: boolean;
  requiresConfig: boolean;
}

export interface CLISession {
  currentDevice: string;
  mode: 'user' | 'privileged' | 'config' | 'config-if' | 'config-router';
  history: { command: string; output: string; timestamp: Date }[];
  currentInterface?: string;
}

// ============================================================================
// RCA REPORT
// ============================================================================

export interface RCAReport {
  ticketId: string;
  generatedAt: Date;
  summary: string;
  timeline: { time: string; event: string }[];
  rootCause: string;
  impact: { users: number; services: string[]; duration: string; businessCost: string };
  ccnaConceptMapping: { objective: string; relevance: string }[];
  configCorrections: { before: string; after: string; explanation: string }[];
  performanceScore: { detection: number; analysis: number; resolution: number; documentation: number; overall: number };
  lessonsLearned: string[];
}

// ============================================================================
// NOC SIMULATION STATE
// ============================================================================

export interface NOCSimState {
  topology: NetworkDevice[];
  tickets: NOCTicket[];
  cliSession: CLISession;
  activeTicketId: string | null;
  resolvedTickets: string[];
  totalScore: number;
  ticketsResolved: number;
  slaBreaches: number;
  falsePositivesIdentified: number;
  rcaReports: RCAReport[];
}
