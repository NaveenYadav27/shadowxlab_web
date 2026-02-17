// Threat Intelligence Feed — Fictional IOCs, APT Profiles, and STIX-style indicators

export interface ThreatIOC {
  id: string;
  type: 'ip' | 'domain' | 'hash' | 'url' | 'email';
  value: string;
  confidence: number; // 0-100
  severity: 'low' | 'medium' | 'high' | 'critical';
  source: string;
  firstSeen: string;
  lastSeen: string;
  tags: string[];
  relatedActor?: string;
  description: string;
}

export interface ThreatActor {
  id: string;
  name: string;
  aliases: string[];
  origin: string;
  motivation: string;
  targetSectors: string[];
  ttps: { tactic: string; technique: string; id: string }[];
  activeSince: string;
  lastActivity: string;
  threatLevel: 'low' | 'medium' | 'high' | 'critical';
  description: string;
}

export const threatIOCs: ThreatIOC[] = [
  { id: 'ioc-001', type: 'ip', value: '203.0.113.45', confidence: 92, severity: 'critical', source: 'AGH-ThreatIntel', firstSeen: '2025-11-14', lastSeen: '2026-02-15', tags: ['tor-exit', 'brute-force', 'c2'], relatedActor: 'APT-SHADOW-VIPER', description: 'Known Tor exit node used in credential stuffing campaigns targeting financial sector.' },
  { id: 'ioc-002', type: 'domain', value: 'update-service-cdn.xyz', confidence: 97, severity: 'critical', source: 'AGH-ThreatIntel', firstSeen: '2026-01-20', lastSeen: '2026-02-16', tags: ['c2', 'exfiltration', 'fast-flux'], relatedActor: 'APT-IRON-LOTUS', description: 'Fast-flux C2 domain used for data exfiltration via HTTPS POST callbacks.' },
  { id: 'ioc-003', type: 'hash', value: 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6', confidence: 88, severity: 'high', source: 'AGH-Malware-Lab', firstSeen: '2026-01-05', lastSeen: '2026-02-10', tags: ['ransomware', 'crypto-locker', 'trojan'], relatedActor: 'APT-DARK-PHOENIX', description: 'SHA256 hash of ransomware variant "CryptoStorm" — encrypts files and drops ransom note.' },
  { id: 'ioc-004', type: 'ip', value: '198.51.100.200', confidence: 85, severity: 'high', source: 'Partner-ISAC', firstSeen: '2025-12-01', lastSeen: '2026-02-14', tags: ['c2', 'beacon', 'cobalt-strike'], relatedActor: 'APT-IRON-LOTUS', description: 'Cobalt Strike beacon callback server observed in multiple APT campaigns.' },
  { id: 'ioc-005', type: 'domain', value: 'secure-login-verify.net', confidence: 78, severity: 'medium', source: 'Open-Source-Intel', firstSeen: '2026-02-01', lastSeen: '2026-02-16', tags: ['phishing', 'credential-harvest'], description: 'Phishing domain mimicking corporate SSO login — active credential harvesting.' },
  { id: 'ioc-006', type: 'hash', value: 'f7e8d9c0b1a2f3e4d5c6b7a8f9e0d1c2', confidence: 91, severity: 'critical', source: 'AGH-Malware-Lab', firstSeen: '2026-02-08', lastSeen: '2026-02-16', tags: ['powershell', 'dropper', 'fileless'], relatedActor: 'APT-SHADOW-VIPER', description: 'Encoded PowerShell dropper — Stage 1 loader for fileless malware chain.' },
  { id: 'ioc-007', type: 'ip', value: '172.16.99.5', confidence: 72, severity: 'medium', source: 'Internal-Honeypot', firstSeen: '2026-02-12', lastSeen: '2026-02-15', tags: ['internal', 'lateral-movement', 'smb'], description: 'Internal IP observed attempting SMB lateral movement to multiple hosts.' },
  { id: 'ioc-008', type: 'email', value: 'hr-notify@corporate-updates.biz', confidence: 95, severity: 'high', source: 'AGH-Email-Gateway', firstSeen: '2026-02-10', lastSeen: '2026-02-15', tags: ['phishing', 'spear-phishing', 'social-engineering'], relatedActor: 'APT-CRIMSON-TIDE', description: 'Spear-phishing sender address used in targeted campaigns against HR departments.' },
  { id: 'ioc-009', type: 'url', value: 'https://cdn-static-assets.cloud/payload.dll', confidence: 89, severity: 'high', source: 'Sandbox-Analysis', firstSeen: '2026-02-05', lastSeen: '2026-02-14', tags: ['malware-hosting', 'dll-sideloading'], relatedActor: 'APT-DARK-PHOENIX', description: 'Malware staging URL — hosts DLL used in sideloading attacks against enterprise software.' },
  { id: 'ioc-010', type: 'domain', value: 'dns-tunnel-relay.cc', confidence: 82, severity: 'high', source: 'DNS-Analytics', firstSeen: '2026-01-28', lastSeen: '2026-02-16', tags: ['dns-tunneling', 'c2', 'data-exfil'], relatedActor: 'APT-SHADOW-VIPER', description: 'DNS tunneling relay domain — high entropy queries used for covert C2 channel.' },
];

export const threatActors: ThreatActor[] = [
  {
    id: 'actor-001', name: 'APT-SHADOW-VIPER', aliases: ['ShadowViper', 'DarkNaga', 'Group-SV7'],
    origin: 'Southeast Asia', motivation: 'Espionage & Financial Gain',
    targetSectors: ['Financial Services', 'Government', 'Healthcare'],
    ttps: [
      { tactic: 'Initial Access', technique: 'Spear Phishing', id: 'T1566' },
      { tactic: 'Execution', technique: 'PowerShell', id: 'T1059.001' },
      { tactic: 'Credential Access', technique: 'Brute Force', id: 'T1110' },
      { tactic: 'Command and Control', technique: 'DNS Tunneling', id: 'T1071.004' },
      { tactic: 'Exfiltration', technique: 'Exfil Over C2', id: 'T1041' },
    ],
    activeSince: '2022-03-15', lastActivity: '2026-02-16', threatLevel: 'critical',
    description: 'Sophisticated APT group specializing in long-term persistence and data exfiltration. Known for fileless malware chains and DNS tunneling for C2 communications.'
  },
  {
    id: 'actor-002', name: 'APT-IRON-LOTUS', aliases: ['IronLotus', 'SteelPetal', 'LT-42'],
    origin: 'Eastern Europe', motivation: 'Financial Gain',
    targetSectors: ['Technology', 'E-Commerce', 'SaaS Providers'],
    ttps: [
      { tactic: 'Initial Access', technique: 'Exploit Public-Facing App', id: 'T1190' },
      { tactic: 'Persistence', technique: 'Web Shell', id: 'T1505.003' },
      { tactic: 'Lateral Movement', technique: 'SMB/Windows Admin Shares', id: 'T1021.002' },
      { tactic: 'Exfiltration', technique: 'Exfil Over HTTPS', id: 'T1048.002' },
    ],
    activeSince: '2023-07-01', lastActivity: '2026-02-14', threatLevel: 'high',
    description: 'Financially motivated group targeting SaaS and technology companies. Uses fast-flux C2 infrastructure and Cobalt Strike for post-exploitation.'
  },
  {
    id: 'actor-003', name: 'APT-DARK-PHOENIX', aliases: ['DarkPhoenix', 'AshRise', 'DP-9'],
    origin: 'Unknown', motivation: 'Ransomware & Extortion',
    targetSectors: ['Healthcare', 'Manufacturing', 'Education'],
    ttps: [
      { tactic: 'Initial Access', technique: 'Phishing Attachment', id: 'T1566.001' },
      { tactic: 'Execution', technique: 'DLL Side-Loading', id: 'T1574.002' },
      { tactic: 'Impact', technique: 'Data Encrypted for Impact', id: 'T1486' },
      { tactic: 'Defense Evasion', technique: 'Obfuscated Files', id: 'T1027' },
    ],
    activeSince: '2024-01-10', lastActivity: '2026-02-10', threatLevel: 'critical',
    description: 'Ransomware group behind "CryptoStorm" variant. Double-extortion model — encrypts data and threatens public leak. Known for DLL sideloading attacks.'
  },
  {
    id: 'actor-004', name: 'APT-CRIMSON-TIDE', aliases: ['CrimsonTide', 'RedSurge', 'CT-11'],
    origin: 'South Asia', motivation: 'Espionage',
    targetSectors: ['Defense', 'Government', 'Critical Infrastructure'],
    ttps: [
      { tactic: 'Initial Access', technique: 'Spear Phishing Link', id: 'T1566.002' },
      { tactic: 'Collection', technique: 'Email Collection', id: 'T1114' },
      { tactic: 'Persistence', technique: 'Valid Accounts', id: 'T1078' },
      { tactic: 'Discovery', technique: 'Network Service Scanning', id: 'T1046' },
    ],
    activeSince: '2021-09-20', lastActivity: '2026-02-15', threatLevel: 'high',
    description: 'State-sponsored espionage group targeting defense and government sectors. Specializes in social engineering and long-term credential abuse.'
  },
];

// Cross-reference IPs/domains from alerts to IOC feed
export const getMatchingIOCs = (alertSourceIP?: string, alertDestIP?: string, alertDescription?: string): ThreatIOC[] => {
  return threatIOCs.filter(ioc => {
    if (ioc.type === 'ip') {
      return ioc.value === alertSourceIP || ioc.value === alertDestIP;
    }
    if (ioc.type === 'domain' && alertDescription) {
      return alertDescription.toLowerCase().includes(ioc.value.toLowerCase());
    }
    return false;
  });
};
