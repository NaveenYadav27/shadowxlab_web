import { CyberOPSTool } from '../types';

export const cyberopsTools: CyberOPSTool[] = [
  // Security Operations
  { id: 'siem', name: 'SIEM', category: 'security_ops', description: 'Log aggregation, search, dashboards, alert queues, and correlation rules', icon: 'Search', status: 'active', courseLinks: ['soc'] },
  { id: 'edr', name: 'EDR', category: 'security_ops', description: 'Endpoint detection, process trees, threat hunting, and isolation controls', icon: 'Shield', status: 'active', courseLinks: ['soc'] },
  { id: 'soar', name: 'SOAR', category: 'security_ops', description: 'Playbook automation, case management, and orchestration workflows', icon: 'Workflow', status: 'coming_soon', courseLinks: ['soc'] },

  // Network & Infrastructure
  { id: 'firewall', name: 'Firewall Manager', category: 'network_infra', description: 'Rule management, zone configuration, traffic policies, and NAT rules', icon: 'Flame', status: 'coming_soon', courseLinks: ['ccna'] },
  { id: 'ids-ips', name: 'IDS/IPS Monitor', category: 'network_infra', description: 'Intrusion detection signatures, alert feeds, and prevention policies', icon: 'AlertTriangle', status: 'coming_soon', courseLinks: ['ccna', 'soc'] },
  { id: 'network-analyzer', name: 'Network Analyzer', category: 'network_infra', description: 'Packet capture, protocol analysis, flow visualization, and traffic baseline', icon: 'Network', status: 'coming_soon', courseLinks: ['ccna'] },

  // Identity & Access
  { id: 'idam', name: 'IDAM Console', category: 'identity_access', description: 'Identity lifecycle, MFA policies, SSO configuration, and access reviews', icon: 'Users', status: 'coming_soon', courseLinks: ['soc'] },
  { id: 'pam', name: 'PAM Vault', category: 'identity_access', description: 'Privileged session recording, credential checkout, and emergency access', icon: 'Lock', status: 'coming_soon', courseLinks: ['soc'] },

  // DevOps & Cloud
  { id: 'vm-manager', name: 'VM Manager', category: 'devops_cloud', description: 'Virtual machine provisioning, snapshots, resource monitoring, and templates', icon: 'Server', status: 'coming_soon', courseLinks: ['linux'] },
  { id: 'cloud-console', name: 'Cloud Console', category: 'devops_cloud', description: 'Security groups, IAM policies, resource dashboards, and cost analysis', icon: 'Cloud', status: 'coming_soon', courseLinks: ['soc'] },
  { id: 'cicd', name: 'CI/CD Pipeline', category: 'devops_cloud', description: 'Build pipelines, deployment gates, security scanning, and artifact management', icon: 'GitBranch', status: 'coming_soon', courseLinks: ['linux'] },

  // Operations & GRC
  { id: 'ticketing', name: 'Ticket System', category: 'operations_grc', description: 'Incident tickets, SLA tracking, escalation workflows, and knowledge base', icon: 'Ticket', status: 'coming_soon', courseLinks: ['itsm'] },
  { id: 'grc-dashboard', name: 'GRC Dashboard', category: 'operations_grc', description: 'Compliance tracking, risk register, audit management, and policy engine', icon: 'FileCheck', status: 'coming_soon', courseLinks: ['soc', 'itsm'] },
];

export const categoryLabels: Record<string, { label: string; description: string }> = {
  security_ops: { label: 'Security Operations', description: 'Threat detection, response, and automation' },
  network_infra: { label: 'Network & Infrastructure', description: 'Perimeter defense and traffic analysis' },
  identity_access: { label: 'Identity & Access', description: 'Identity governance and privileged access' },
  devops_cloud: { label: 'DevOps & Cloud', description: 'Infrastructure, virtualization, and CI/CD' },
  operations_grc: { label: 'Operations & GRC', description: 'Service management and compliance' },
};
