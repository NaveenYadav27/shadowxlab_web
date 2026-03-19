// Vulnerable Item — Instance of a CVE on a specific CI
// ServiceNow distinguishes Vulnerability (CVE) from Vulnerable Item (CVE + CI pair)

export interface VulnerableItem {
  id: string;
  vulnerabilityId: string;       // links to CVE record
  cveId: string;
  ciId: string;                  // links to CMDB CI
  ciName: string;
  businessService: string;
  owner: string;
  environment: 'production' | 'staging' | 'development';
  criticality: 'critical' | 'high' | 'medium' | 'low';
  exposure: 'internet' | 'internal' | 'isolated';
  
  // Prioritization
  cvssScore: number;
  calculatedRiskScore: number;
  priorityReason: string[];       // human-readable explanation
  dynamicPriority: 'Critical' | 'High' | 'Medium' | 'Low';
  
  // Lifecycle
  status: 'Open' | 'Assigned' | 'In Progress' | 'Resolved' | 'Closed';
  assignedTo: string;
  assignedTeam: string;
  
  // SLA
  slaDueAt: string;
  slaBreached: boolean;
  
  // Linked records
  remediationTaskId?: string;
  changeRequestId?: string;
  incidentId?: string;
  
  // Scanner
  sourceScanner: 'Qualys' | 'Nessus' | 'OpenVAS';
  firstDetected: string;
  lastSeen: string;
  
  createdAt: string;
  updatedAt: string;
}

export interface PrioritizationBreakdown {
  cvssWeight: number;
  cvssContribution: number;
  criticalityWeight: number;
  criticalityContribution: number;
  exposureWeight: number;
  exposureContribution: number;
  finalScore: number;
  reasons: string[];
}

export interface CMDBImpactNode {
  ciId: string;
  ciName: string;
  businessService: string;
  criticality: 'critical' | 'high' | 'medium' | 'low';
  status: 'operational' | 'non_operational' | 'maintenance' | 'retired';
  impactType: 'direct' | 'downstream' | 'upstream';
  depth: number; // 0 = affected CI, 1 = first-degree, etc.
}

export interface VRScenario {
  id: string;
  title: string;
  description: string;
  primaryCiId: string;
  primaryCiName: string;
  cveId: string;
  cveName: string;
  severity: 'critical' | 'high';
  impactChain: CMDBImpactNode[];
  businessImpact: string;
  riskEscalation: string;
  requiredRemediation: string[];
  trainingSteps: TrainingStep[];
}

export interface TrainingStep {
  id: number;
  title: string;
  description: string;
  action: string;
  explanation: string;       // "Why this matters in real enterprise"
  targetTab?: string;        // which tab to navigate to
  completed: boolean;
}
