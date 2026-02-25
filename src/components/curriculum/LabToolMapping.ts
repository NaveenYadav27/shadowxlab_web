// Maps lab tool names from curriculum content to actual CyberOPS simulator component keys
export type SimulatorKey = 
  | 'siem' | 'edr' | 'firewall' | 'soar' | 'network' | 'ids' 
  | 'grc' | 'vuln' | 'cloud' | 'ticketing' | 'idam' | 'pam' | 'vm';

export interface ToolMapping {
  simulatorKey: SimulatorKey;
  label: string;
}

// Fuzzy match lab tool names to simulator components
const TOOL_KEYWORDS: Record<SimulatorKey, string[]> = {
  siem: ['siem', 'log', 'correlation', 'alert queue', 'alert pipeline', 'detection engine', 'central detection', 'classification matrix', 'triage workbench'],
  edr: ['edr', 'endpoint', 'process tree', 'timeline reconstruction', 'containment'],
  firewall: ['firewall', 'network security', 'acl'],
  soar: ['soar', 'playbook', 'automation', 'orchestration'],
  network: ['network', 'traffic', 'protocol', 'topology', 'packet', 'dns'],
  ids: ['ids', 'ips', 'intrusion', 'signature'],
  grc: ['grc', 'compliance', 'governance', 'regulatory', 'audit', 'risk assessment', 'cia impact'],
  vuln: ['vuln', 'vulnerability', 'scanner', 'patch'],
  cloud: ['cloud', 'azure', 'aws'],
  ticketing: ['ticket', 'incident case', 'case manager', 'communication hub', 'handover', 'shift'],
  idam: ['idam', 'identity', 'access management', 'mfa', 'authentication', 'role simulator'],
  pam: ['pam', 'privileged', 'credential'],
  vm: ['vm', 'virtual machine', 'environment'],
};

export function mapToolToSimulator(toolName: string): ToolMapping | null {
  const lower = toolName.toLowerCase();
  for (const [key, keywords] of Object.entries(TOOL_KEYWORDS)) {
    if (keywords.some(kw => lower.includes(kw))) {
      return { simulatorKey: key as SimulatorKey, label: toolName };
    }
  }
  // Fallback: map asset-related tools to SIEM (asset context enrichment)
  if (lower.includes('asset') || lower.includes('cmdb') || lower.includes('inventory') || lower.includes('impact')) {
    return { simulatorKey: 'siem', label: toolName };
  }
  if (lower.includes('attack') || lower.includes('mitre') || lower.includes('att&ck') || lower.includes('threat intel') || lower.includes('ioc')) {
    return { simulatorKey: 'siem', label: toolName };
  }
  if (lower.includes('assessment') || lower.includes('benchmark') || lower.includes('readiness') || lower.includes('scorecard')) {
    return { simulatorKey: 'ticketing', label: toolName };
  }
  if (lower.includes('evidence') || lower.includes('forensic')) {
    return { simulatorKey: 'edr', label: toolName };
  }
  if (lower.includes('pressure') || lower.includes('workload') || lower.includes('multi-incident')) {
    return { simulatorKey: 'siem', label: toolName };
  }
  return null;
}

export function getSimulatorsForLab(toolNames: string[]): ToolMapping[] {
  const seen = new Set<SimulatorKey>();
  const result: ToolMapping[] = [];
  for (const name of toolNames) {
    const mapping = mapToolToSimulator(name);
    if (mapping && !seen.has(mapping.simulatorKey)) {
      seen.add(mapping.simulatorKey);
      result.push(mapping);
    }
  }
  return result;
}
