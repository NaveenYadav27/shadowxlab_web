// ================================================================
// SOC L1 – Module 5: Attacker Behavior & Kill Chain
// Data: Attack stages, campaigns, MITRE techniques
// ================================================================

export interface AttackStage {
  id: string;
  stage: number;
  name: string;
  killChainPhase: string;
  mitrePhase: string;
  description: string;
  attackerActions: string[];
  indicators: string[];
  detectionOpportunities: string[];
  defenderActions: string[];
  timeWindow: string;
  difficultyToDetect: 'easy' | 'moderate' | 'hard' | 'very hard';
}

export interface AttackCampaign {
  id: string;
  name: string;
  threatActor: string;
  targetSector: string;
  motivation: string;
  stages: AttackStage[];
  totalDuration: string;
  detectionRate: number;
  businessImpact: string;
}

export interface MITRETechnique {
  id: string;
  name: string;
  tactic: string;
  description: string;
  platforms: string[];
  dataSources: string[];
  detection: string;
  realWorldExample: string;
}

export const PHISHING_CAMPAIGN: AttackCampaign = {
  id: 'CAMP-001',
  name: 'Operation Finance Lure',
  threatActor: 'APT-FIN (Simulated)',
  targetSector: 'Financial Services',
  motivation: 'Financial theft via wire transfer fraud',
  totalDuration: '14 days',
  detectionRate: 65,
  businessImpact: 'Potential $2.5M wire transfer fraud if undetected through all stages',
  stages: [
    {
      id: 'STG-1', stage: 1, name: 'Reconnaissance', killChainPhase: 'Reconnaissance', mitrePhase: 'TA0043',
      description: 'Attacker researches the target organization using open-source intelligence (OSINT). They identify key finance personnel, email formats, and organizational structure from LinkedIn, company website, and public filings.',
      attackerActions: ['Scrape LinkedIn for Finance team members', 'Identify email naming convention (first.last@company.com)', 'Research recent financial filings for context', 'Map organizational hierarchy'],
      indicators: ['Increased LinkedIn profile views from unknown accounts', 'Website scraping patterns in web logs', 'Social engineering pretexts crafted from public data'],
      detectionOpportunities: ['Monitor for unusual LinkedIn activity reports', 'Web application firewall (WAF) logs showing scraping patterns'],
      defenderActions: ['Limit public employee information', 'Monitor for credential exposure on dark web', 'Security awareness training on social engineering'],
      timeWindow: '3-5 days', difficultyToDetect: 'very hard',
    },
    {
      id: 'STG-2', stage: 2, name: 'Weaponization', killChainPhase: 'Weaponization', mitrePhase: 'TA0042',
      description: 'Attacker creates a convincing phishing email with a malicious Excel attachment. The document contains a macro that downloads a PowerShell payload from a compromised website.',
      attackerActions: ['Register lookalike domain (company-finance.com)', 'Create Excel document with embedded macro', 'Host payload on compromised legitimate website', 'Craft email mimicking CFO communication style'],
      indicators: ['Lookalike domain registration (visible via domain monitoring)', 'Compromised website hosting payload'],
      detectionOpportunities: ['Domain monitoring services detect lookalike registrations', 'Threat intelligence feeds identify new malicious infrastructure'],
      defenderActions: ['Monitor for typosquatting domains', 'Block known malicious infrastructure', 'Configure email gateway to flag external lookalike domains'],
      timeWindow: '1-2 days', difficultyToDetect: 'hard',
    },
    {
      id: 'STG-3', stage: 3, name: 'Delivery', killChainPhase: 'Delivery', mitrePhase: 'TA0001',
      description: 'Phishing email is sent to three Finance team members. Subject: "Q4 Budget Revision - Urgent Review Required." The email appears to come from the CFO using the lookalike domain.',
      attackerActions: ['Send phishing email to finance@company.com, three targeted users', 'Email contains Excel attachment: Q4_Budget_Revision_Final.xlsx', 'Spoofed display name matches CFO'],
      indicators: ['Email from external domain mimicking internal sender', 'Attachment with macro-enabled Excel format (.xlsm disguised as .xlsx)', 'Urgency language in subject and body'],
      detectionOpportunities: ['Email gateway flags external sender with internal display name', 'Sandbox analysis of attachment detects macro behavior', 'DMARC/SPF failure on lookalike domain'],
      defenderActions: ['Email gateway quarantine suspicious attachments', 'Alert SOC on DMARC failures from lookalike domains', 'User reports suspicious email via phish button'],
      timeWindow: 'Minutes', difficultyToDetect: 'moderate',
    },
    {
      id: 'STG-4', stage: 4, name: 'Exploitation', killChainPhase: 'Exploitation', mitrePhase: 'TA0002',
      description: 'User opens the attachment and enables macros. The macro executes a PowerShell download cradle that retrieves and runs the payload in memory. No file is dropped to disk.',
      attackerActions: ['User opens Excel, enables macros', 'Macro executes: powershell -enc [base64 payload]', 'PowerShell downloads second-stage from compromised site', 'Payload executes in memory (fileless)'],
      indicators: ['Excel.exe spawning PowerShell.exe', 'Encoded PowerShell command execution', 'Outbound HTTP to non-business URL', 'High CPU from PowerShell process'],
      detectionOpportunities: ['EDR detects Excel→PowerShell parent-child relationship', 'SIEM correlates encoded PowerShell with outbound connection', 'Process monitoring flags encoded command execution'],
      defenderActions: ['EDR alert: suspicious process chain', 'SIEM correlation rule fires', 'Automated containment: isolate endpoint'],
      timeWindow: 'Seconds to minutes', difficultyToDetect: 'moderate',
    },
    {
      id: 'STG-5', stage: 5, name: 'Installation', killChainPhase: 'Installation', mitrePhase: 'TA0003',
      description: 'Payload establishes persistence via a scheduled task and creates a local admin account (admin_backup) for redundant access. Registry run key added as secondary persistence mechanism.',
      attackerActions: ['Create scheduled task: "WindowsUpdateCheck" running every 30 minutes', 'Create local admin account: admin_backup', 'Add registry run key for payload', 'Disable Windows Defender real-time protection'],
      indicators: ['New scheduled task creation', 'New local admin account creation (Event ID 4720)', 'Registry modification in Run keys', 'Windows Defender service stopped (Event ID 7036)'],
      detectionOpportunities: ['SIEM alert on new admin account creation', 'EDR detects scheduled task from non-standard path', 'Security service tampering alert', 'Registry monitoring detects Run key modification'],
      defenderActions: ['Investigate new account creation', 'Verify scheduled task legitimacy', 'Check for security service tampering', 'Correlate with initial infection vector'],
      timeWindow: 'Minutes', difficultyToDetect: 'easy',
    },
    {
      id: 'STG-6', stage: 6, name: 'Command & Control', killChainPhase: 'C2', mitrePhase: 'TA0011',
      description: 'Payload establishes encrypted C2 channel to attacker infrastructure. Communication uses HTTPS on port 443 to blend with normal traffic. Beaconing interval: every 60 seconds.',
      attackerActions: ['Establish HTTPS C2 to 185.220.101.34:443', 'Beacon every 60 seconds', 'Use domain fronting to disguise C2 destination', 'Exfiltrate system information and credentials'],
      indicators: ['Regular interval connections to external IP (beaconing pattern)', 'HTTPS traffic to IP without valid certificate', 'Unusual JA3 hash for the connection', 'Large DNS queries (potential DNS tunneling fallback)'],
      detectionOpportunities: ['Network detection of beaconing pattern (regular interval analysis)', 'Threat intelligence match on C2 IP', 'JA3/JA3S hash anomaly detection', 'SSL/TLS inspection reveals non-standard traffic'],
      defenderActions: ['Block C2 IP at perimeter firewall', 'DNS sinkhole known C2 domains', 'Network forensics on beaconing connections', 'Correlate with endpoint indicators'],
      timeWindow: 'Ongoing (until detected)', difficultyToDetect: 'moderate',
    },
    {
      id: 'STG-7', stage: 7, name: 'Actions on Objectives', killChainPhase: 'Actions', mitrePhase: 'TA0040',
      description: 'Attacker uses compromised Finance workstation credentials to access the wire transfer system. They initiate a fraudulent $2.5M transfer to an offshore account, disguised as a vendor payment.',
      attackerActions: ['Access wire transfer application using stolen credentials', 'Create fraudulent vendor record', 'Initiate $2.5M wire transfer', 'Delete access logs on compromised workstation'],
      indicators: ['Unusual wire transfer amount and destination', 'New vendor creation followed immediately by large payment', 'Log deletion attempts on compromised host', 'After-hours access to financial systems'],
      detectionOpportunities: ['Financial fraud detection system flags unusual transfer', 'SIEM correlates compromised endpoint with financial system access', 'Audit log gaps detected (log deletion)', 'User behavior analytics (UBA) flags anomalous activity'],
      defenderActions: ['Freeze suspicious transaction', 'Isolate all compromised endpoints', 'Reset all potentially compromised credentials', 'Engage incident response team', 'Notify legal and compliance'],
      timeWindow: 'Hours', difficultyToDetect: 'moderate',
    },
  ],
};

export const MITRE_TECHNIQUES: MITRETechnique[] = [
  { id: 'T1566.001', name: 'Spearphishing Attachment', tactic: 'Initial Access', description: 'Adversaries send targeted emails with malicious attachments to gain initial access.', platforms: ['Windows', 'macOS', 'Linux'], dataSources: ['Email gateway logs', 'Mail server logs', 'Network traffic'], detection: 'Monitor for suspicious email attachments, sandbox analysis of documents, DMARC/SPF validation failures.', realWorldExample: 'APT29 sent spearphishing emails with malicious ZIP attachments containing ISO files to government targets.' },
  { id: 'T1059.001', name: 'PowerShell', tactic: 'Execution', description: 'Adversaries use PowerShell to execute commands, scripts, and download payloads.', platforms: ['Windows'], dataSources: ['Process creation', 'Script execution', 'Command line logging'], detection: 'Enable Script Block Logging and Module Logging. Alert on encoded commands, download cradles, and suspicious parent processes.', realWorldExample: 'FIN7 used obfuscated PowerShell scripts to download and execute Carbanak malware.' },
  { id: 'T1053.005', name: 'Scheduled Task', tactic: 'Persistence', description: 'Adversaries create scheduled tasks to maintain persistence across reboots.', platforms: ['Windows'], dataSources: ['Scheduled task creation (Event ID 4698)', 'Process creation'], detection: 'Monitor for new scheduled tasks created by non-administrative users or from unusual paths. Alert on tasks executing PowerShell or cmd.exe.', realWorldExample: 'Lazarus Group created scheduled tasks named "GoogleUpdateCheck" to persist on compromised systems.' },
  { id: 'T1136.001', name: 'Create Local Account', tactic: 'Persistence', description: 'Adversaries create local accounts on compromised systems for redundant access.', platforms: ['Windows', 'Linux', 'macOS'], dataSources: ['User account creation (Event ID 4720)', 'Command line logging'], detection: 'Alert on any local account creation on servers and workstations. Correlate with other suspicious activity on the same host.', realWorldExample: 'Multiple ransomware groups create backup admin accounts before deploying encryption.' },
  { id: 'T1071.001', name: 'Web Protocols', tactic: 'Command and Control', description: 'Adversaries use HTTP/HTTPS for C2 communication to blend with normal web traffic.', platforms: ['Windows', 'macOS', 'Linux'], dataSources: ['Network traffic', 'Proxy logs', 'DNS logs'], detection: 'Analyze beaconing patterns (regular interval connections). Check for HTTPS to IPs without valid certificates. JA3 fingerprint analysis.', realWorldExample: 'Cobalt Strike uses HTTPS malleable C2 profiles to mimic legitimate web traffic patterns.' },
  { id: 'T1562.001', name: 'Disable or Modify Tools', tactic: 'Defense Evasion', description: 'Adversaries disable security tools (AV, EDR) to avoid detection.', platforms: ['Windows', 'Linux', 'macOS'], dataSources: ['Service status changes', 'Process termination', 'Registry modifications'], detection: 'Monitor for security service stops (Event ID 7036). Alert on EDR/AV process termination. Implement tamper protection.', realWorldExample: 'BlackCat ransomware disables Windows Defender before encrypting files.' },
];

export const MODULE5_KB_TOPICS = [
  {
    title: 'The Cyber Kill Chain — Attack Lifecycle',
    what: 'The Cyber Kill Chain (Lockheed Martin) models attacks as a 7-stage sequence: Reconnaissance → Weaponization → Delivery → Exploitation → Installation → C2 → Actions on Objectives. Each stage represents an opportunity to detect and disrupt the attacker.',
    why: 'SOC analysts must think like attackers to defend effectively. Understanding the kill chain helps analysts: determine how far an attack has progressed, identify which stage was missed by detection, and predict what the attacker will do next. Stopping an attack at any stage breaks the chain.',
    who: 'SOC L1 analysts identify which kill chain stage an alert corresponds to. L2 analysts reconstruct the full attack chain during investigation. Threat intelligence teams map adversary TTPs to kill chain stages.',
    when: 'During every alert investigation: Where does this alert fall in the kill chain? During threat hunting: Are there indicators of missed stages? During post-incident review: At which stage should detection have occurred?',
    where: 'Kill chain stages span the entire enterprise: external (recon, delivery), perimeter (delivery, exploitation), internal (installation, lateral movement, C2), and data (exfiltration, impact).',
    how: 'Map alert to kill chain stage → Determine what stages may have preceded this one → Search for indicators of earlier/later stages → Assess blast radius → Recommend containment at the current stage to break the chain.',
  },
  {
    title: 'MITRE ATT&CK Framework — Adversary Techniques',
    what: 'MITRE ATT&CK is a knowledge base of adversary tactics, techniques, and procedures (TTPs) observed in real-world attacks. It organizes techniques by tactic (the adversary\'s goal) and provides detection guidance and real-world examples for each technique.',
    why: 'ATT&CK provides a common language for describing attacks. Instead of saying "the attacker ran something suspicious," an analyst can say "T1059.001 — PowerShell execution via encoded command from Excel parent process." This precision improves communication, detection rules, and threat intelligence correlation.',
    who: 'SOC analysts use ATT&CK to classify observed behaviors. Detection engineers map SIEM rules to ATT&CK techniques. Threat intelligence teams track adversary groups by their preferred techniques.',
    when: 'During alert classification (which technique does this alert detect?), detection engineering (do we have coverage for this technique?), and threat hunting (are there undetected instances of this technique?).',
    where: 'ATT&CK covers enterprise (Windows, macOS, Linux, Cloud), mobile, and ICS environments. Technique detection requires data from: process logs, network traffic, authentication logs, and file system monitoring.',
    how: 'Observe suspicious behavior → Map to ATT&CK technique ID → Check data sources for additional evidence → Review detection guidance → Search for related techniques used by the same adversary group → Update detection rules.',
  },
  {
    title: 'Adversary Motivation & Threat Landscape',
    what: 'Adversaries include nation-states (espionage), cybercriminals (financial gain), hacktivists (ideology), insiders (revenge/financial), and script kiddies (opportunistic). Each has different motivations, capabilities, and targets.',
    why: 'Understanding adversary motivation helps SOC analysts predict targeting and prioritize defenses. A financial institution faces different threats than a government agency. Knowing who targets your organization guides: threat intelligence priorities, detection focus, and risk assessment.',
    who: 'Threat intelligence teams profile adversaries. SOC analysts apply threat context during investigations. Security leadership aligns defense strategy with the threat landscape.',
    when: 'Threat landscape assessment is continuous. SOC analysts reference adversary profiles when investigating alerts to understand: Is this a targeted attack or opportunistic scanning? What is the likely objective?',
    where: 'Threat intelligence sources: ISACs (industry sharing), commercial feeds, OSINT, government advisories (CISA, FBI). Adversary activity is observed across: email, network, endpoints, and cloud infrastructure.',
    how: 'Monitor threat intelligence feeds → Identify adversaries targeting your sector → Map their known TTPs to your detection capabilities → Identify gaps → Prioritize detection improvements for the most likely threats.',
  },
];
