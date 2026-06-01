// Standardized simulated SIEM alert lifecycle stages
// Applied uniformly across every SOC L1 module on the /siem page.

export interface AlertStage {
  id: number;
  name: string;
  durationTarget: string;
  l1Action: string;
  outputArtifact: string;
}

export const SIEM_ALERT_STAGES: AlertStage[] = [
  {
    id: 1,
    name: 'Detection',
    durationTarget: '< 1 min',
    l1Action: 'Alert lands in the SIEM queue from a correlation rule, EDR, NDR, or DNS sensor. Acknowledge ownership.',
    outputArtifact: 'Alert claimed in queue · status: acknowledged',
  },
  {
    id: 2,
    name: 'Triage',
    durationTarget: '2–5 min',
    l1Action: 'Read rule name, severity, source, asset, and raw event. Decide: noise, duplicate, or genuine signal worth deeper look.',
    outputArtifact: 'Initial classification · noise / duplicate / investigate',
  },
  {
    id: 3,
    name: 'Validation',
    durationTarget: '5–10 min',
    l1Action: 'Pivot from the alert into logs (auth, proxy, EDR). Confirm the behaviour actually happened on the named asset and user.',
    outputArtifact: 'Confirmed true positive or documented false positive',
  },
  {
    id: 4,
    name: 'Enrichment',
    durationTarget: '5–10 min',
    l1Action: 'Add asset criticality, owner, data classification, IOC reputation, MITRE ATT&CK mapping, and 5W1H summary to the ticket.',
    outputArtifact: 'Ticket enriched with IOCs, MITRE ID, asset context',
  },
  {
    id: 5,
    name: 'Escalation',
    durationTarget: '< 2 min after validation',
    l1Action: 'If true positive or unclear → escalate to L2 with the full 5W1H pack. If false positive → close with documented justification.',
    outputArtifact: 'Ticket routed to L2 or closed with reason',
  },
  {
    id: 6,
    name: 'Containment Hand-off',
    durationTarget: 'L2 owns',
    l1Action: 'You do NOT contain. Stay available to L2 for additional pivots and provide handover notes if shift ends.',
    outputArtifact: 'Hand-off note attached to ticket',
  },
  {
    id: 7,
    name: 'Closure & Lessons',
    durationTarget: 'End of shift',
    l1Action: 'Confirm ticket has final disposition, IOCs are pushed to the watchlist, and recurring noise is flagged for detection tuning.',
    outputArtifact: 'Ticket closed · IOCs in watchlist · tuning request raised',
  },
];

// ============================================================================
// Real-world incident references mapped per SOC L1 module
// Public, well-documented breaches the analyst can study to anchor the topic
// ============================================================================

export interface AttackReference {
  name: string;
  year: string;
  vector: string;
  lesson: string;
  source: string;
  url: string;
}

export const MODULE_ATTACK_REFERENCES: Record<number, AttackReference[]> = {
  1: [
    { name: 'Maersk · NotPetya', year: '2017', vector: 'Supply-chain wiper via M.E.Doc update', lesson: 'Asset inventory and criticality mapping decide who you save first when 49,000 endpoints die in 7 minutes.', source: 'Wired', url: 'https://www.wired.com/story/notpetya-cyberattack-ukraine-russia-code-crashed-the-world/' },
    { name: 'Equifax', year: '2017', vector: 'Unpatched Apache Struts (CVE-2017-5638)', lesson: 'Knowing which assets hold PII drives breach reporting timelines.', source: 'US GAO', url: 'https://www.gao.gov/products/gao-18-559' },
  ],
  2: [
    { name: 'Target', year: '2013', vector: 'HVAC vendor credentials → POS malware', lesson: 'Business impact of 40M cards stolen forced industry-wide PCI-DSS tightening.', source: 'Krebs on Security', url: 'https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/' },
  ],
  3: [
    { name: 'Twitter VIP Account Takeover', year: '2020', vector: 'Vishing of internal support tools', lesson: 'Clear L1/L2/L3 escalation paths shrink dwell time on insider-adjacent attacks.', source: 'NY DFS Report', url: 'https://www.dfs.ny.gov/Twitter_Report' },
  ],
  4: [
    { name: 'Colonial Pipeline', year: '2021', vector: 'Leaked VPN password, no MFA', lesson: 'SOC vs NOC jurisdiction confusion delayed shutdown and recovery.', source: 'CISA Alert AA21-131A', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-131a' },
  ],
  5: [
    { name: 'Uber Breach', year: '2022', vector: 'MFA fatigue on contractor account', lesson: 'Compliance and disclosure obligations drove SOC priorities once Slack was popped.', source: 'Uber Newsroom', url: 'https://www.uber.com/newsroom/security-update' },
  ],
  6: [
    { name: 'SolarWinds SUNBURST', year: '2020', vector: 'Trojanised Orion DLL', lesson: 'Continuous 24×7 shift accountability mattered because beacons used 12–14 day dormancy windows.', source: 'CISA Alert AA20-352A', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-352a' },
  ],
  7: [
    { name: 'Capital One', year: '2019', vector: 'SSRF on misconfigured WAF → S3 buckets', lesson: 'Reading raw WAF/proxy logs (not just alerts) would have caught the IMDS pivot.', source: 'DOJ Indictment', url: 'https://www.justice.gov/usao-wdwa/pr/seattle-tech-worker-arrested-data-theft-involving-large-financial-services-company' },
  ],
  8: [
    { name: 'LastPass', year: '2022', vector: 'Plex 0-day on engineer\'s home laptop → keylogger', lesson: 'EDR telemetry on a single endpoint exposed the full vault-export chain.', source: 'LastPass Notice', url: 'https://blog.lastpass.com/2023/03/security-incident-update-recommended-actions/' },
  ],
  9: [
    { name: 'Microsoft Midnight Blizzard', year: '2024', vector: 'Password spray on legacy test tenant', lesson: 'Identity log correlation across Entra sign-ins and OAuth grants is the only way this surfaces.', source: 'MSRC', url: 'https://msrc.microsoft.com/blog/2024/01/microsoft-actions-following-attack-by-nation-state-actor-midnight-blizzard/' },
  ],
  10: [
    { name: 'MOVEit · CL0P', year: '2023', vector: 'SQLi 0-day (CVE-2023-34362) on managed file transfer', lesson: 'Network-layer egress anomalies were the earliest tell for thousands of victims.', source: 'CISA Alert AA23-158A', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a' },
  ],
  11: [
    { name: 'Okta Support System', year: '2023', vector: 'Stolen service-account token in HAR file', lesson: 'Phishing and credential-theft pivots require Identity Provider log fluency.', source: 'Okta Disclosure', url: 'https://sec.okta.com/articles/2023/10/tracking-unauthorized-access-oktas-support-system' },
  ],
  12: [
    { name: 'Kaseya VSA', year: '2021', vector: 'REvil ransomware via RMM auth bypass', lesson: 'Malware triage that pivots from one MSP endpoint to 1,500 downstream needs disciplined IOC sweeping.', source: 'CISA Alert', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-209a' },
  ],
  13: [
    { name: 'Change Healthcare', year: '2024', vector: 'BlackCat/ALPHV ransomware, no MFA on Citrix', lesson: 'Incident triage at scale: the L1 ticket trail became the basis for billion-dollar disclosures.', source: 'HHS Cybersecurity Brief', url: 'https://www.hhs.gov/about/news/2024/03/05/hhs-statement-regarding-the-cyberattack-on-change-healthcare.html' },
  ],
  14: [
    { name: 'SEPA (Scottish EPA)', year: '2020', vector: 'Conti ransomware, no offline backups', lesson: 'Detailed L1 documentation supported a 2-year recovery and law-enforcement case.', source: 'SEPA Statement', url: 'https://www.sepa.org.uk/about-us/cyber-attack/' },
  ],
  15: [
    { name: 'CrowdStrike Channel File 291', year: '2024', vector: 'Faulty content update → global BSOD', lesson: 'Vendor tooling literacy: knowing how to read Falcon channel files separated useful escalation from noise.', source: 'CrowdStrike PIR', url: 'https://www.crowdstrike.com/falcon-content-update-remediation-and-guidance-hub/' },
  ],
  16: [
    { name: 'MGM Resorts', year: '2023', vector: 'Vishing to Help Desk → Okta super-admin', lesson: 'SIEM use-case design must include "anomalous admin role assignment" — exactly what was missed.', source: 'Reuters', url: 'https://www.reuters.com/technology/mgm-hackers-broaden-targets-tools-tactics-2023-09-22/' },
  ],
  17: [
    { name: 'SolarWinds Detection', year: '2020', vector: 'FireEye spotted second-factor enrolment anomaly', lesson: 'Tuning detections for low-and-slow behaviour is what catches nation-state actors.', source: 'Mandiant Blog', url: 'https://www.mandiant.com/resources/blog/evasive-attacker-leverages-solarwinds-supply-chain-compromises-with-sunburst-backdoor' },
  ],
  18: [
    { name: 'Marriott / Starwood', year: '2018', vector: 'Web shell undetected for 4 years', lesson: 'Reporting cadence and shift handovers must surface long-dwell anomalies, not just fresh alerts.', source: 'UK ICO Penalty Notice', url: 'https://ico.org.uk/action-weve-taken/enforcement/marriott-international-inc-mpn/' },
  ],
  19: [
    { name: 'Verizon DBIR 2024', year: '2024', vector: 'Industry-wide breach analysis', lesson: 'Career growth as an L1 means reading the DBIR every year and understanding what changed.', source: 'Verizon DBIR', url: 'https://www.verizon.com/business/resources/reports/dbir/' },
    { name: 'MITRE ATT&CK Evaluations', year: 'Annual', vector: 'Vendor detection benchmarks', lesson: 'Track ATT&CK Evals to understand how your tools really perform against APTs.', source: 'MITRE Engenuity', url: 'https://attackevals.mitre-engenuity.org/' },
  ],
};
