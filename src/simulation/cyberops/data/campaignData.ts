// Persistent Adversary Campaign Engine — Apex Global Holdings
// Simulates multi-stage APT campaigns with cross-tool alert injection

export interface CampaignStage {
  id: number;
  name: string;
  tactic: string;
  mitreTechnique: string;
  description: string;
  targetSystems: string[];
  toolsTriggered: string[];
  alerts: CampaignAlert[];
  stabilityImpact: number; // negative delta on stability score
  durationMinutes: number;
  status: 'pending' | 'active' | 'detected' | 'missed' | 'contained';
  detectionWindow: string; // e.g. "8min"
  iocs: string[];
}

export interface CampaignAlert {
  id: string;
  time: string;
  source: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  tool: string;
  requiresAction: boolean;
  actionTaken?: string;
}

export interface AnalystMetrics {
  alertsGenerated: number;
  alertsActioned: number;
  avgResponseTime: string;
  missedDetections: number;
  correctEscalations: number;
  falsePositives: number;
  stagesDetected: number;
  stagesTotal: number;
  overallScore: number;
}

export interface AdversaryCampaign {
  id: string;
  codename: string;
  threatActor: string;
  threatActorType: string;
  objective: string;
  targetOrg: string;
  startTime: string;
  status: 'dormant' | 'active' | 'detected' | 'contained' | 'eradicated';
  stages: CampaignStage[];
  analystMetrics: AnalystMetrics;
  totalStabilityImpact: number;
  campaignDurationHours: number;
  summary: string;
}

// ═══════════════════════════════════════════════════
// OPERATION SILENTLEDGER — Financial Data Exfiltration
// ═══════════════════════════════════════════════════
export const operationSilentLedger: AdversaryCampaign = {
  id: 'CAMP-001',
  codename: 'Operation SilentLedger',
  threatActor: 'APT-GHOST-PANDA',
  threatActorType: 'Nation-State (Financial Espionage)',
  objective: 'Exfiltrate Q4 financial consolidation data and board-level M&A documents',
  targetOrg: 'Apex Global Holdings',
  startTime: '2026-02-16T06:42:00Z',
  status: 'active',
  campaignDurationHours: 4.2,
  totalStabilityImpact: -31,
  summary: 'Multi-stage APT campaign targeting financial data through initial phishing, credential harvest, lateral movement via service accounts, cloud IAM privilege escalation, and staged exfiltration through DNS tunneling.',
  stages: [
    {
      id: 1, name: 'Initial Access — Spear Phishing', tactic: 'Initial Access',
      mitreTechnique: 'T1566.001',
      description: 'Targeted spear-phishing email sent to 3 Finance team members with weaponized Excel attachment containing macro-based downloader.',
      targetSystems: ['FIN-WS-03', 'FIN-WS-07', 'FIN-LAP-02'],
      toolsTriggered: ['SIEM', 'EDR', 'Email Gateway'],
      stabilityImpact: -3, durationMinutes: 18, status: 'detected',
      detectionWindow: '8min',
      iocs: ['invoice_Q4_final_v2.xlsm', 'macro SHA256: a3f8c...d91e', 'sender: cfo-reports@apexglobal-fin.com'],
      alerts: [
        { id: 'CA-001', time: '06:42:15', source: 'Email Gateway', severity: 'high', message: 'Suspicious attachment blocked: invoice_Q4_final_v2.xlsm — macro with obfuscated PowerShell', tool: 'SIEM', requiresAction: true, actionTaken: 'Quarantined' },
        { id: 'CA-002', time: '06:43:30', source: 'AGH-EDR', severity: 'high', message: 'FIN-WS-07: WINWORD.EXE spawned PowerShell with encoded command — user r.sharma opened attachment before gateway block', tool: 'EDR', requiresAction: true, actionTaken: 'Process terminated' },
        { id: 'CA-003', time: '06:44:00', source: 'AGH-SIEM', severity: 'medium', message: 'Correlation: Phishing IOC match — sender domain registered 48h ago via Namecheap', tool: 'SIEM', requiresAction: false },
      ],
    },
    {
      id: 2, name: 'Credential Harvest', tactic: 'Credential Access',
      mitreTechnique: 'T1003.001',
      description: 'LSASS memory dump on compromised FIN-WS-07 using renamed procdump. Harvested domain credentials for r.sharma and cached svc_finance credentials.',
      targetSystems: ['FIN-WS-07', 'DC-PRIMARY'],
      toolsTriggered: ['EDR', 'SIEM', 'Identity'],
      stabilityImpact: -6, durationMinutes: 12, status: 'detected',
      detectionWindow: '5min',
      iocs: ['proc_dump_renamed.exe → svchost_diag.exe', 'LSASS access from non-system process', 'Credential: svc_finance'],
      alerts: [
        { id: 'CA-004', time: '07:01:22', source: 'AGH-EDR', severity: 'critical', message: 'FIN-WS-07: LSASS memory access by svchost_diag.exe (renamed procdump) — credential dump detected', tool: 'EDR', requiresAction: true, actionTaken: 'Endpoint isolated' },
        { id: 'CA-005', time: '07:02:10', source: 'AGH-SIEM', severity: 'high', message: 'Authentication anomaly: svc_finance used interactively on FIN-WS-07 — service account policy violation', tool: 'SIEM', requiresAction: true },
        { id: 'CA-006', time: '07:02:45', source: 'Identity Console', severity: 'high', message: 'Risk score spike: r.sharma account risk 34 → 89 within 20min', tool: 'Identity', requiresAction: true },
      ],
    },
    {
      id: 3, name: 'Lateral Movement', tactic: 'Lateral Movement',
      mitreTechnique: 'T1021.002',
      description: 'Using stolen svc_finance credentials, adversary moved laterally via SMB to FIN-SRV-01 (financial consolidation server) and MGMT-WS-02 (CFO workstation).',
      targetSystems: ['FIN-SRV-01', 'MGMT-WS-02', 'DC-PRIMARY'],
      toolsTriggered: ['SIEM', 'EDR', 'Firewall', 'NDR'],
      stabilityImpact: -8, durationMinutes: 25, status: 'active',
      detectionWindow: '12min',
      iocs: ['SMB lateral: FIN-WS-07 → FIN-SRV-01 → MGMT-WS-02', 'PsExec service installation', 'Pass-the-hash detected'],
      alerts: [
        { id: 'CA-007', time: '07:28:00', source: 'AGH-SIEM', severity: 'critical', message: 'Lateral movement chain: FIN-WS-07 → FIN-SRV-01 via SMB using svc_finance — abnormal service account behavior', tool: 'SIEM', requiresAction: true },
        { id: 'CA-008', time: '07:30:15', source: 'AGH-EDR', severity: 'high', message: 'FIN-SRV-01: PsExec service installed remotely — suspicious admin tool deployment', tool: 'EDR', requiresAction: true },
        { id: 'CA-009', time: '07:31:00', source: 'Perimeter Gateway', severity: 'medium', message: 'Internal zone violation: Finance VLAN → Management VLAN via SMB (svc_finance) — policy exception not filed', tool: 'Firewall', requiresAction: true },
        { id: 'CA-010', time: '07:33:20', source: 'NDR', severity: 'high', message: 'Anomalous SMB traffic volume: 847MB transferred FIN-SRV-01 → MGMT-WS-02 in 8min', tool: 'SIEM', requiresAction: false },
      ],
    },
    {
      id: 4, name: 'Cloud IAM Abuse', tactic: 'Privilege Escalation',
      mitreTechnique: 'T1078.004',
      description: 'Adversary used cached AWS credentials from MGMT-WS-02 to escalate privileges in cloud IAM. Created backdoor role with S3 and KMS access.',
      targetSystems: ['AWS IAM', 'S3: agh-financial-reports', 'KMS'],
      toolsTriggered: ['Cloud Security', 'SIEM', 'SOAR', 'Identity'],
      stabilityImpact: -9, durationMinutes: 15, status: 'active',
      detectionWindow: '6min',
      iocs: ['New IAM role: lambda-data-sync-prod', 'AssumeRole from unusual IP', 'KMS key grant to new principal'],
      alerts: [
        { id: 'CA-011', time: '07:48:00', source: 'CSPM', severity: 'critical', message: 'New IAM role created: lambda-data-sync-prod with S3:GetObject and KMS:Decrypt — no change ticket found', tool: 'Cloud', requiresAction: true },
        { id: 'CA-012', time: '07:49:30', source: 'AGH-SIEM', severity: 'critical', message: 'CloudTrail: AssumeRole for lambda-data-sync-prod from IP 198.51.100.42 (non-corporate range)', tool: 'SIEM', requiresAction: true },
        { id: 'CA-013', time: '07:50:00', source: 'AGH-SOAR', severity: 'high', message: 'Auto-playbook triggered: Cloud IAM Anomaly Response — awaiting analyst approval for role suspension', tool: 'SOAR', requiresAction: true },
        { id: 'CA-014', time: '07:51:15', source: 'Identity Console', severity: 'high', message: 'Privileged access anomaly: Cloud admin actions from endpoint not in PAM session', tool: 'Identity', requiresAction: true },
      ],
    },
    {
      id: 5, name: 'Data Exfiltration', tactic: 'Exfiltration',
      mitreTechnique: 'T1048.003',
      description: 'Staged exfiltration of Q4 consolidation files and M&A documents via DNS tunneling to adversary-controlled resolver. 2.8GB total.',
      targetSystems: ['S3: agh-financial-reports', 'DNS Infrastructure', 'Perimeter Gateway'],
      toolsTriggered: ['SIEM', 'Firewall', 'DLP', 'NDR'],
      stabilityImpact: -5, durationMinutes: 35, status: 'pending',
      detectionWindow: '15min',
      iocs: ['DNS queries to ns1.update-cdn-service.xyz', 'TXT record payloads >500 bytes', 'Exfil volume: ~2.8GB over DNS'],
      alerts: [
        { id: 'CA-015', time: '08:05:00', source: 'AGH-SIEM', severity: 'critical', message: 'DNS exfiltration detected: 4,200 TXT queries to ns1.update-cdn-service.xyz in 20min — domain registered 72h ago', tool: 'SIEM', requiresAction: true },
        { id: 'CA-016', time: '08:06:30', source: 'Perimeter Gateway', severity: 'critical', message: 'DNS tunnel signature match — outbound data rate 2.4Mbps via UDP/53 to non-corporate resolver', tool: 'Firewall', requiresAction: true },
        { id: 'CA-017', time: '08:07:00', source: 'DLP', severity: 'critical', message: 'Purview alert: 847 files with "Board Confidential" sensitivity label accessed via API in 12min', tool: 'DLP', requiresAction: true },
        { id: 'CA-018', time: '08:08:15', source: 'NDR', severity: 'high', message: 'Anomalous outbound volume: 2.8GB via DNS — baseline for DNS is 12MB/hour', tool: 'SIEM', requiresAction: true },
      ],
    },
  ],
  analystMetrics: {
    alertsGenerated: 18,
    alertsActioned: 12,
    avgResponseTime: '4m 22s',
    missedDetections: 2,
    correctEscalations: 8,
    falsePositives: 1,
    stagesDetected: 3,
    stagesTotal: 5,
    overallScore: 72,
  },
};

// ═══════════════════════════════════════════════════
// OPERATION PHANTOM WIRE — Supply Chain Compromise
// ═══════════════════════════════════════════════════
export const operationPhantomWire: AdversaryCampaign = {
  id: 'CAMP-002',
  codename: 'Operation PhantomWire',
  threatActor: 'APT-VELVET-STORM',
  threatActorType: 'Criminal Syndicate (Ransomware-as-a-Service)',
  objective: 'Deploy ransomware via compromised vendor update channel — demand $4.2M in BTC',
  targetOrg: 'Apex Global Holdings',
  startTime: '2026-02-15T22:15:00Z',
  status: 'contained',
  campaignDurationHours: 10.5,
  totalStabilityImpact: -22,
  summary: 'Supply chain attack through compromised vendor (TechVault Solutions) software update. Trojanized agent deployed to 14 endpoints before detection. Ransomware payload staged but containment prevented execution.',
  stages: [
    {
      id: 1, name: 'Supply Chain Compromise', tactic: 'Initial Access',
      mitreTechnique: 'T1195.002',
      description: 'Trojanized update package distributed through TechVault Solutions auto-update mechanism. Signed with stolen code-signing certificate.',
      targetSystems: ['14 endpoints with TechVault Agent', 'Update Server'],
      toolsTriggered: ['EDR', 'SIEM'],
      stabilityImpact: -4, durationMinutes: 180, status: 'detected',
      detectionWindow: '3h',
      iocs: ['techvault-agent-v4.2.1.msi (trojanized)', 'C2: api.techvault-cdn.net', 'Cert: TechVault Solutions Inc (revoked)'],
      alerts: [
        { id: 'PW-001', time: '22:15:00', source: 'AGH-EDR', severity: 'medium', message: 'TechVault Agent update deployed to 14 endpoints — new binary hash not in baseline', tool: 'EDR', requiresAction: false },
        { id: 'PW-002', time: '01:12:00', source: 'AGH-SIEM', severity: 'high', message: 'Anomalous C2 beacon: 14 endpoints connecting to api.techvault-cdn.net every 30s — domain not in vendor whitelist', tool: 'SIEM', requiresAction: true, actionTaken: 'Investigated' },
      ],
    },
    {
      id: 2, name: 'Persistence & Staging', tactic: 'Persistence',
      mitreTechnique: 'T1053.005',
      description: 'Scheduled tasks created on all 14 endpoints to maintain persistence. Ransomware payload downloaded and staged in %TEMP% folders.',
      targetSystems: ['14 compromised endpoints'],
      toolsTriggered: ['EDR', 'SIEM', 'SOAR'],
      stabilityImpact: -6, durationMinutes: 45, status: 'contained',
      detectionWindow: '15min',
      iocs: ['Scheduled task: WindowsHealthCheck', 'Payload: svchost_update.dll (Conti variant)', 'Staging dir: C:\\Users\\*\\AppData\\Local\\Temp\\wh\\'],
      alerts: [
        { id: 'PW-003', time: '01:30:00', source: 'AGH-EDR', severity: 'critical', message: 'Mass scheduled task creation: WindowsHealthCheck on 14 endpoints within 5min — ransomware staging pattern', tool: 'EDR', requiresAction: true, actionTaken: 'Bulk isolation triggered' },
        { id: 'PW-004', time: '01:32:00', source: 'AGH-SOAR', severity: 'critical', message: 'Ransomware Containment playbook auto-triggered — 14 endpoints queued for isolation', tool: 'SOAR', requiresAction: true, actionTaken: 'Approved and executed' },
      ],
    },
    {
      id: 3, name: 'Containment & Eradication', tactic: 'Response',
      mitreTechnique: 'N/A',
      description: 'SOC team isolated all 14 endpoints, revoked TechVault update channel, and initiated vendor notification. Ransomware payload neutralized before execution.',
      targetSystems: ['14 endpoints', 'TechVault update infrastructure'],
      toolsTriggered: ['EDR', 'SOAR', 'ITSM', 'GRC'],
      stabilityImpact: -12, durationMinutes: 120, status: 'contained',
      detectionWindow: 'N/A',
      iocs: ['All IOCs from stages 1-2 blocked at perimeter and endpoint'],
      alerts: [
        { id: 'PW-005', time: '01:35:00', source: 'AGH-SOAR', severity: 'high', message: 'All 14 endpoints isolated. Network quarantine confirmed. No lateral movement detected.', tool: 'SOAR', requiresAction: false },
        { id: 'PW-006', time: '02:00:00', source: 'Governance', severity: 'medium', message: 'CERT-In 6h notification timer started. DPDP assessment: No PII exposure confirmed.', tool: 'GRC', requiresAction: true, actionTaken: 'Notification drafted' },
      ],
    },
  ],
  analystMetrics: {
    alertsGenerated: 6,
    alertsActioned: 6,
    avgResponseTime: '3m 05s',
    missedDetections: 0,
    correctEscalations: 5,
    falsePositives: 0,
    stagesDetected: 3,
    stagesTotal: 3,
    overallScore: 91,
  },
};

// All campaigns
export const activeCampaigns: AdversaryCampaign[] = [
  operationSilentLedger,
  operationPhantomWire,
];

// Campaign impact on stability score
export const getCampaignStabilityDelta = (): number => {
  return activeCampaigns
    .filter(c => c.status === 'active')
    .reduce((acc, c) => {
      const activeStages = c.stages.filter(s => s.status === 'active' || s.status === 'missed');
      return acc + activeStages.reduce((a, s) => a + s.stabilityImpact, 0);
    }, 0);
};

// Get all campaign alerts sorted by time
export const getAllCampaignAlerts = (): (CampaignAlert & { campaign: string; stage: string })[] => {
  const all: (CampaignAlert & { campaign: string; stage: string })[] = [];
  activeCampaigns.forEach(c => {
    c.stages.forEach(s => {
      s.alerts.forEach(a => {
        all.push({ ...a, campaign: c.codename, stage: s.name });
      });
    });
  });
  return all.sort((a, b) => a.time.localeCompare(b.time));
};
