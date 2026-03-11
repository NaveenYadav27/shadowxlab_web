// Maps visualCue / mentorTip text patterns to launchable simulators
// Uses keyword matching similar to LabToolMapping

export type TeachingSimulatorKey =
  | 'siem' | 'edr' | 'firewall' | 'soar' | 'network' | 'ids'
  | 'grc' | 'vuln' | 'cloud' | 'ticketing' | 'idam' | 'pam' | 'vm'
  | 'asset-inventory' | 'business-impact' | 'role-simulator'
  | 'attack-chain' | 'log-explorer' | 'classification' | 'risk-control'
  | 'endpoint-explorer' | 'cia-classifier';

export interface SimulatorMapping {
  key: TeachingSimulatorKey;
  label: string;
  icon: string; // lucide icon name hint
}

const KEYWORD_MAP: [TeachingSimulatorKey, string[], string][] = [
  // SOC training components
  ['asset-inventory', ['asset inventory', 'asset management', 'cmdb', 'asset database', 'criticality level'], 'Enterprise Asset Inventory'],
  ['business-impact', ['business impact', 'cost calculator', 'financial impact', 'bia ', 'incident cost'], 'Business Impact Console'],
  ['role-simulator', ['role simulator', 'soc role', 'tier responsibilities', 'role-based', 'analyst role'], 'SOC Role Simulator'],
  ['attack-chain', ['attack chain', 'attack surface', 'mitre att', 'kill chain', 'attack cascade'], 'Attack Chain Simulator'],
  ['log-explorer', ['log explorer', 'log timeline', 'log structure', 'log viewer', 'log analysis', 'log format', 'log parsing', 'raw log'], 'Log Explorer Timeline'],
  ['classification', ['data classification', 'classify data'], 'Data Classification Engine'],
  ['cia-classifier', ['cia impact', 'cia classification', 'cia analyzer', 'cia triad', 'cia framework', 'classify alerts by cia', 'confidentiality integrity availability'], 'CIA Alert Classifier'],
  ['risk-control', ['risk control', 'risk assessment', 'risk matrix', 'risk register'], 'Risk Control Engine'],
  ['endpoint-explorer', ['endpoint explorer', 'endpoint', 'process tree', 'process baseline', 'os comparison'], 'Endpoint Explorer'],
  // CyberOPS simulators
  ['siem', ['siem', 'alert queue', 'alert pipeline', 'detection engine', 'correlation', 'central detection', 'triage workbench'], 'SIEM Console'],
  ['edr', ['edr', 'endpoint detection', 'process investigation', 'containment', 'forensic', 'malware behavior', 'sandbox'], 'EDR Console'],
  ['firewall', ['firewall', 'network security', 'acl', 'firewall rule'], 'Firewall Manager'],
  ['soar', ['soar', 'playbook', 'automation', 'orchestration', 'runbook'], 'SOAR Platform'],
  ['network', ['network traffic', 'protocol', 'topology', 'packet', 'dns', 'network analyzer', 'traffic analyzer', 'pcap'], 'Network Analyzer'],
  ['ids', ['ids', 'ips', 'intrusion', 'signature'], 'IDS/IPS Console'],
  ['grc', ['grc', 'compliance', 'governance', 'regulatory', 'audit', 'cert-in', 'dpdp'], 'GRC Dashboard'],
  ['vuln', ['vuln', 'vulnerability', 'scanner', 'patch management'], 'Vulnerability Scanner'],
  ['cloud', ['cloud console', 'azure', 'aws', 'cloud security'], 'Cloud Console'],
  ['ticketing', ['ticket', 'incident case', 'case manager', 'communication hub', 'handover', 'shift'], 'Ticketing System'],
  ['idam', ['idam', 'identity', 'access management', 'mfa', 'authentication', 'zero trust'], 'Identity & Access'],
  ['pam', ['pam', 'privileged', 'credential'], 'PAM Console'],
  ['vm', ['vm manager', 'virtual machine', 'environment'], 'VM Manager'],
];

export function detectSimulatorFromText(text: string): SimulatorMapping | null {
  const lower = text.toLowerCase();
  for (const [key, keywords, label] of KEYWORD_MAP) {
    if (keywords.some(kw => lower.includes(kw))) {
      return { key, label, icon: 'monitor' };
    }
  }
  return null;
}

// Maps TeachingSimulatorKey to the lazy import path category
export type SimulatorCategory = 'cyberops' | 'soc-training';

export function getSimulatorCategory(key: TeachingSimulatorKey): SimulatorCategory {
  const socTrainingKeys: TeachingSimulatorKey[] = [
    'asset-inventory', 'business-impact', 'role-simulator',
    'attack-chain', 'log-explorer', 'classification', 'risk-control', 'endpoint-explorer',
    'cia-classifier',
  ];
  return socTrainingKeys.includes(key) ? 'soc-training' : 'cyberops';
}
