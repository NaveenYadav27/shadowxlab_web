import { CyberOPSTool } from '../types';

export const cyberopsTools: CyberOPSTool[] = [
  // Threat Operations Center
  { id: 'siem', name: 'AGH-SIEM', category: 'security_ops', description: 'Central log aggregation, threat correlation, alert queues — Apex SOC primary console', icon: 'Search', status: 'active', courseLinks: ['soc'] },
  { id: 'edr', name: 'AGH-EDR', category: 'security_ops', description: 'Endpoint detection & response across 1,200 managed endpoints — real-time process telemetry', icon: 'Shield', status: 'active', courseLinks: ['soc'] },
  { id: 'soar', name: 'AGH-SOAR', category: 'security_ops', description: 'Security Automation & Orchestration Center — playbook execution, case management, escalation matrix', icon: 'Workflow', status: 'active', courseLinks: ['soc'] },

  // Network Defense Infrastructure
  { id: 'firewall', name: 'Perimeter Gateway', category: 'network_infra', description: 'Zone-based firewall management — inter-region traffic policies, NAT, and ACL enforcement', icon: 'Flame', status: 'active', courseLinks: ['ccna'] },
  { id: 'ids-ips', name: 'Intrusion Prevention', category: 'network_infra', description: 'Network intrusion detection signatures, inline prevention policies, and payload inspection', icon: 'AlertTriangle', status: 'active', courseLinks: ['ccna', 'soc'] },
  { id: 'network-analyzer', name: 'Network Forensics', category: 'network_infra', description: 'Deep packet inspection, protocol analysis, NetFlow visualization, and traffic baselining', icon: 'Network', status: 'active', courseLinks: ['ccna'] },

  // Identity & Cloud Risk Management (unified)
  { id: 'identity-cloud', name: 'Identity & Cloud Risk', category: 'identity_access', description: 'Unified IAM, PAM & Cloud posture — identity risk scoring, privileged anomalies, dormant accounts, cloud misconfigurations, policy drift detection', icon: 'Users', status: 'active', courseLinks: ['soc'] },

  // Cloud & Infrastructure Operations
  { id: 'vm-manager', name: 'Infrastructure Manager', category: 'devops_cloud', description: 'Hybrid cloud VM fleet — provisioning, snapshots, resource utilization, and template management', icon: 'Server', status: 'active', courseLinks: ['linux'] },
  { id: 'cicd', name: 'DevSecOps Pipeline', category: 'devops_cloud', description: 'Secure build pipelines, deployment gates, SAST/DAST scanning, and artifact integrity', icon: 'GitBranch', status: 'active', courseLinks: ['linux'] },

  // Vulnerability & Risk Management
  { id: 'vuln-scanner', name: 'Vuln Management', category: 'vuln_risk', description: 'Vulnerability scanner results, CVE/CVSS analysis, asset risk scoring, remediation tracking, and compliance posture', icon: 'Bug', status: 'active', courseLinks: ['soc', 'ccna'] },

  // Analyst Workstation
  { id: 'analyst-terminal', name: 'Analyst Terminal', category: 'security_ops', description: 'Interactive Linux terminal — file system navigation, log analysis, grep, ps, netstat, and incident investigation commands', icon: 'Terminal', status: 'active', courseLinks: ['soc', 'linux'] },

  // Governance, Risk & Operational Resilience
  { id: 'governance-resilience', name: 'Governance & Resilience', category: 'governance_resilience', description: 'Unified incident-to-control mapping, SLA enforcement, compliance coverage, risk register, operational maturity scoring, and executive reporting', icon: 'Shield', status: 'active', courseLinks: ['soc', 'itsm'] },
];

export const categoryLabels: Record<string, { label: string; description: string }> = {
  security_ops: { label: 'Threat Operations Center', description: 'Detection, response, and automated orchestration' },
  network_infra: { label: 'Network Defense Infrastructure', description: 'Perimeter enforcement and traffic forensics' },
  identity_access: { label: 'Identity & Cloud Risk Management', description: 'Unified identity governance, privileged access, and cloud security posture' },
  devops_cloud: { label: 'Cloud & Infrastructure Operations', description: 'Hybrid cloud, virtualization, and DevSecOps' },
  vuln_risk: { label: 'Vulnerability & Risk Management', description: 'Scan results, CVE analysis, asset risk scoring, and remediation workflows' },
  governance_resilience: { label: 'Governance, Risk & Operational Resilience', description: 'Incident lifecycle, compliance coverage, risk posture, and executive reporting' },
};
