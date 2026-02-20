// ShadowXLab CyberOPS - Unified Types

export interface CyberOPSTool {
  id: string;
  name: string;
  category: CyberOPSCategory;
  description: string;
  icon: string;
  status: 'active' | 'coming_soon';
  courseLinks?: string[];
}

export type CyberOPSCategory = 
  | 'security_ops'
  | 'network_infra'
  | 'identity_access'
  | 'devops_cloud'
  | 'vuln_risk'
  | 'governance_resilience';

export interface SIEMLog {
  id: string;
  timestamp: string;
  source: string;
  sourceIP: string;
  destIP: string;
  severity: 'info' | 'low' | 'medium' | 'high' | 'critical';
  eventType: string;
  message: string;
  rawLog: string;
  category: string;
  user?: string;
  hostname?: string;
  port?: number;
  protocol?: string;
  action?: string;
  isAnomaly: boolean;
}

export interface SIEMAlert {
  id: string;
  timestamp: string;
  ruleName: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  source: string;
  description: string;
  status: 'new' | 'investigating' | 'escalated' | 'closed' | 'false_positive';
  assignee?: string;
  affectedAssets: string[];
  mitreTactic?: string;
  mitreId?: string;
  correlatedEvents: number;
}

export interface SIEMCorrelationRule {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  severity: 'low' | 'medium' | 'high' | 'critical';
  conditions: string;
  matchCount: number;
  lastTriggered?: string;
}

export interface EDREndpoint {
  id: string;
  hostname: string;
  os: string;
  osVersion: string;
  status: 'online' | 'offline' | 'isolated' | 'compromised';
  lastSeen: string;
  agentVersion: string;
  ip: string;
  user: string;
  department: string;
  riskScore: number;
  alertCount: number;
  processes: EDRProcess[];
}

export interface EDRProcess {
  pid: number;
  name: string;
  path: string;
  user: string;
  cpu: number;
  memory: number;
  parentPid: number;
  status: 'running' | 'suspended' | 'terminated';
  isSuspicious: boolean;
  threatIndicators?: string[];
  commandLine?: string;
  hash?: string;
  startTime: string;
  children?: EDRProcess[];
}

export interface EDRAlert {
  id: string;
  timestamp: string;
  endpointId: string;
  hostname: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  threatType: string;
  description: string;
  status: 'new' | 'investigating' | 'contained' | 'resolved';
  mitreTechnique?: string;
  filePath?: string;
  fileHash?: string;
  processName?: string;
  recommendation: string;
}
