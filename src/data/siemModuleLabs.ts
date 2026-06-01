// Per-module simulated SIEM lab exercises (SOC L1 lane)
// Closed-loop, scenario-driven. Renders on /siem under each module.

export interface SimulatorLabStep {
  action: string;
  expected: string;
}

export interface SimulatorLab {
  title: string;
  objective: string;
  scenario: string;
  sampleAlert: {
    rule: string;
    severity: 'Critical' | 'High' | 'Medium' | 'Low';
    source: string;
    asset: string;
    raw: string;
  };
  tasks: SimulatorLabStep[];
  decisionPoint: string;
  successCriteria: string[];
  mitre: { id: string; name: string };
  estMinutes: number;
}

export const MODULE_LABS: Record<number, SimulatorLab> = {
  1: {
    title: 'Asset Context Triage',
    objective: 'Validate an alert by anchoring it to asset criticality before any deeper action.',
    scenario: 'A failed-login alert fires on host FIN-DC-02. You must determine whether to escalate or batch with noise.',
    sampleAlert: {
      rule: 'AUTH-FAIL-BURST-01',
      severity: 'Medium',
      source: 'Windows Security · EventID 4625',
      asset: 'FIN-DC-02',
      raw: '4625 · LogonType=3 · TargetUser=svc_payroll · Source=10.14.8.22 · FailureReason=BadPassword · Count=42/5min',
    },
    tasks: [
      { action: 'Look up FIN-DC-02 in the Asset Inventory Console.', expected: 'Tier-0 Domain Controller · Finance domain · data classification = Restricted.' },
      { action: 'Identify the data classification touching the account.', expected: 'svc_payroll account holds access to payroll PII (regulated).' },
      { action: 'Decide triage path using the criticality.', expected: 'Critical asset + regulated data → escalate, do not batch as noise.' },
    ],
    decisionPoint: 'Would you have escalated if the same alert hit a Tier-3 jump host?',
    successCriteria: ['Asset criticality identified before action', 'Compliance flag set in ticket', 'Escalation note references Tier-0'],
    mitre: { id: 'T1110.001', name: 'Brute Force: Password Guessing' },
    estMinutes: 8,
  },
  2: {
    title: 'Business Impact Tagging',
    objective: 'Tag an incident with the correct business-impact flag so management hits its compliance clock.',
    scenario: 'Malware detected on a workstation that processes customer credit-card data.',
    sampleAlert: {
      rule: 'EDR-MALWARE-QUARANTINE',
      severity: 'High',
      source: 'CrowdStrike Falcon',
      asset: 'POS-MUMBAI-014',
      raw: 'Detection=Trojan.GenericKD · ProcessTree=outlook.exe→winword.exe→powershell.exe · QuarantineSuccess=true',
    },
    tasks: [
      { action: 'Check what data the asset processes.', expected: 'POS terminal → cardholder data (PCI-DSS scope).' },
      { action: 'Set the business-impact flag in the ticket.', expected: 'Flags: PCI-DSS · Regulated · Financial.' },
      { action: 'Confirm the quarantine action by EDR.', expected: 'Quarantine = success, no further user action required at L1.' },
    ],
    decisionPoint: 'Does PCI-DSS scope change whether L1 closes this ticket alone?',
    successCriteria: ['PCI flag applied', 'Impact level set to High', 'Escalation to L2 within 15 min'],
    mitre: { id: 'T1566.001', name: 'Phishing: Spearphishing Attachment' },
    estMinutes: 7,
  },
  3: {
    title: 'Stay In Your Lane',
    objective: 'Practise the L1 → L2 → L3 escalation path without overstepping.',
    scenario: 'A complex multi-source alert ties together VPN brute force + lateral RDP. The temptation is to "just investigate further".',
    sampleAlert: {
      rule: 'CORRELATION-MULTI-VECTOR',
      severity: 'High',
      source: 'SIEM Correlation Engine',
      asset: 'VPN-GW-01 + IT-ADMIN-03',
      raw: 'Stage1=VPN brute force from 185.220.101.34 · Stage2=successful auth · Stage3=RDP to 5 internal hosts in 10 min.',
    },
    tasks: [
      { action: 'Document the 5W1H from the correlation panel.', expected: '5W1H captured in ticket within 5 minutes.' },
      { action: 'Decide whether to investigate or escalate.', expected: 'Multi-vector + confirmed inbound + lateral movement → escalate to L2.' },
      { action: 'Hand off to L2 with IOCs pre-pulled.', expected: 'Ticket contains source IP, user, target hosts, MITRE IDs.' },
    ],
    decisionPoint: 'What is the cost of L1 trying to contain this themselves?',
    successCriteria: ['No containment attempted by L1', 'L2 receives complete IOC pack', 'Escalation under 10 min'],
    mitre: { id: 'T1021.001', name: 'Remote Services: RDP' },
    estMinutes: 10,
  },
  4: {
    title: 'Route or Triage?',
    objective: 'Decide whether a ticket is a real security event or operational noise belonging to NOC/IT.',
    scenario: 'Three tickets land at once. Only one is yours.',
    sampleAlert: {
      rule: 'MIXED-QUEUE-BATCH',
      severity: 'Medium',
      source: 'Unified Ticket Queue',
      asset: 'Multiple',
      raw: 'T-001: VPN auth failures from external IP · T-002: Internet circuit packet loss 14% · T-003: User cannot reset password.',
    },
    tasks: [
      { action: 'Classify each ticket by responsible team.', expected: 'T-001 → SOC, T-002 → NOC, T-003 → IT Support.' },
      { action: 'Route the non-SOC tickets without working them.', expected: 'Routing recorded with timestamp + reason.' },
      { action: 'Begin triage on T-001 only.', expected: 'Focus preserved on the actual security signal.' },
    ],
    decisionPoint: 'How much SOC capacity is wasted weekly by misrouted IT tickets?',
    successCriteria: ['Correct routing for all three', 'No SOC time spent on T-002/T-003', 'Routing documented'],
    mitre: { id: 'N/A', name: 'Operational Hygiene' },
    estMinutes: 6,
  },
  5: {
    title: 'Compliance Clock Discipline',
    objective: 'Recognise an incident that starts the CERT-In 6-hour clock and act accordingly.',
    scenario: 'Unauthorised access to a system holding Aadhaar-linked KYC data.',
    sampleAlert: {
      rule: 'DATA-ACCESS-ANOMALY',
      severity: 'Critical',
      source: 'DLP + DB Audit',
      asset: 'KYC-DB-PROD',
      raw: 'User=contractor.rao queried 47,000 KYC rows in 12 min · Baseline=<200/day · OutboundUpload=2.1GB to webmail.',
    },
    tasks: [
      { action: 'Flag the ticket with the CERT-In tag.', expected: 'Compliance tag = CERT-In · DPDP · Clock started timestamp set.' },
      { action: 'Escalate immediately to L2 + Manager.', expected: 'Dual escalation within 5 min.' },
      { action: 'Lock down evidence (do NOT investigate).', expected: 'No queries run that could alter the log trail.' },
    ],
    decisionPoint: 'What happens to the timeline if you sit on this for 2 hours?',
    successCriteria: ['Clock-start timestamp recorded', 'Dual escalation triggered', 'Evidence preserved'],
    mitre: { id: 'T1213', name: 'Data from Information Repositories' },
    estMinutes: 9,
  },
  6: {
    title: 'Shift Handover Without Loss',
    objective: 'Hand off a live investigation to the incoming analyst with zero context loss.',
    scenario: 'Shift ends in 15 minutes. You have three open tickets, one of them an active beacon investigation.',
    sampleAlert: {
      rule: 'BEACON-PROFILE-MATCH',
      severity: 'High',
      source: 'NDR · ZeekIDS',
      asset: 'IT-ADMIN-03',
      raw: 'Periodic HTTPS to 198.51.100.23 · interval=60s ±15s jitter · 4hr observed · Profile match=Cobalt Strike default.',
    },
    tasks: [
      { action: 'Write a handover note for each open ticket.', expected: 'Each note covers: current state, next step, owner.' },
      { action: 'Brief the incoming analyst verbally for the beacon ticket.', expected: 'Verbal brief acknowledged with 2-question read-back.' },
      { action: 'Update the shift log.', expected: 'All three tickets visible with status + owner change.' },
    ],
    decisionPoint: 'What single sentence in your note matters most for the beacon ticket?',
    successCriteria: ['Zero orphan tickets', 'Verbal handover acknowledged', 'Shift log clean'],
    mitre: { id: 'T1071.001', name: 'Application Layer Protocol: Web Protocols' },
    estMinutes: 12,
  },
  7: {
    title: 'Read the Raw Log',
    objective: 'Pivot from a SIEM alert into the underlying raw event and confirm reality.',
    scenario: 'A WAF alert fires. The summary is vague; the raw log tells the truth.',
    sampleAlert: {
      rule: 'WAF-SSRF-PATTERN',
      severity: 'High',
      source: 'AWS WAF',
      asset: 'web-app-prod-7',
      raw: 'GET /api/health?url=http://169.254.169.254/latest/meta-data/iam/security-credentials/ · 200 OK · 1124 bytes · src=185.92.x.x',
    },
    tasks: [
      { action: 'Identify the target of the request.', expected: 'IMDS endpoint (169.254.169.254) → cloud metadata theft attempt.' },
      { action: 'Check response code and size.', expected: '200 + 1124 bytes = credentials likely returned.' },
      { action: 'Escalate with the raw log attached.', expected: 'L2 receives the exact URL, response, and source IP.' },
    ],
    decisionPoint: 'Would the summary alone have told you credentials may have leaked?',
    successCriteria: ['Raw log read end-to-end', 'IMDS pattern recognised', 'Escalation includes raw event'],
    mitre: { id: 'T1552.005', name: 'Cloud Instance Metadata API' },
    estMinutes: 10,
  },
  8: {
    title: 'EDR Process Tree Reading',
    objective: 'Use an EDR process tree to confirm or dismiss a suspicious-execution alert.',
    scenario: 'Encoded PowerShell flagged on an HR workstation.',
    sampleAlert: {
      rule: 'EDR-LOLBINS-ENCODED-PS',
      severity: 'High',
      source: 'CrowdStrike Falcon',
      asset: 'ENDPOINT-HR-042',
      raw: 'outlook.exe → winword.exe → cmd.exe → powershell.exe -EncodedCommand JABz...AQA= · OutboundConnect=203.0.113.77:443',
    },
    tasks: [
      { action: 'Walk the process tree top to bottom.', expected: 'Email → Word macro → cmd → PowerShell = classic delivery chain.' },
      { action: 'Decode just enough of the base64 to label intent.', expected: 'Decoded snippet attempts IEX of remote URL.' },
      { action: 'Network-isolate the host via EDR.', expected: 'Containment action triggered with manager approval flag.' },
    ],
    decisionPoint: 'Where would this chain break if Word macros were disabled by GPO?',
    successCriteria: ['Process tree understood', 'Decoded intent labelled', 'Isolation requested correctly'],
    mitre: { id: 'T1059.001', name: 'Command Scripting: PowerShell' },
    estMinutes: 12,
  },
  9: {
    title: 'Identity Log Correlation',
    objective: 'Correlate Entra sign-in logs against EDR and pinpoint a compromised identity.',
    scenario: 'Impossible-travel alert: Mumbai → Lagos in 47 minutes for the same user.',
    sampleAlert: {
      rule: 'IDP-IMPOSSIBLE-TRAVEL',
      severity: 'High',
      source: 'Entra ID Sign-in Logs',
      asset: 'user: rahul.verma@orion.com',
      raw: 'Login1=14:02 IST · Mumbai · iOS · Success | Login2=14:49 IST · Lagos · Windows-Chrome · Success · MFA=satisfied.',
    },
    tasks: [
      { action: 'Pull device IDs from both sign-ins.', expected: 'Different device IDs · Lagos device unmanaged.' },
      { action: 'Check MFA method used at Lagos login.', expected: 'MFA satisfied via SMS · last enrolled 2 hours ago.' },
      { action: 'Escalate as suspected token/MFA hijack.', expected: 'Ticket contains both sign-in IDs and device fingerprints.' },
    ],
    decisionPoint: 'Why does "MFA satisfied" not mean "user is legitimate"?',
    successCriteria: ['Both sign-ins linked', 'New MFA enrolment spotted', 'Escalation with full evidence'],
    mitre: { id: 'T1078.004', name: 'Valid Accounts: Cloud Accounts' },
    estMinutes: 11,
  },
  10: {
    title: 'Egress Anomaly Hunt',
    objective: 'Spot abnormal outbound volume against baseline before exfiltration completes.',
    scenario: 'Proxy logs show a finance workstation uploading 2.3 GB to mega.nz over 25 minutes.',
    sampleAlert: {
      rule: 'PROXY-EGRESS-VOLUME-ANOMALY',
      severity: 'Critical',
      source: 'Web Proxy + DLP',
      asset: 'FINANCE-WS-12',
      raw: 'Dest=mega.nz · Bytes_out=2.3GB · Duration=25min · UserBaseline=<50MB/day · DLP_match=customer_pii.csv,fin_q3.xlsx',
    },
    tasks: [
      { action: 'Quantify the deviation from baseline.', expected: '~46× normal daily upload volume.' },
      { action: 'Identify file classes from DLP matches.', expected: 'Customer PII + financial reports = regulated data.' },
      { action: 'Escalate with kill-switch request.', expected: 'L2 paged to block mega.nz at proxy + isolate host.' },
    ],
    decisionPoint: 'What stops L1 from blocking mega.nz themselves?',
    successCriteria: ['Baseline deviation calculated', 'DLP matches reviewed', 'Kill-switch request raised'],
    mitre: { id: 'T1567', name: 'Exfiltration Over Web Service' },
    estMinutes: 12,
  },
  11: {
    title: 'Phish Triage in 5 Minutes',
    objective: 'Triage a reported phish from the abuse mailbox and quarantine across all recipients.',
    scenario: 'A user reports a CEO-impersonation email asking for urgent wire transfer.',
    sampleAlert: {
      rule: 'USER-REPORTED-PHISH',
      severity: 'Medium',
      source: 'Abuse Mailbox · Defender for O365',
      asset: 'Email Gateway',
      raw: 'From=ceo@0rion-finance.com · DisplayName=Vikram Mehta · SPF=fail · DMARC=fail · Recipients=12 · Clicks=0.',
    },
    tasks: [
      { action: 'Confirm lookalike domain.', expected: '0rion-finance.com ≠ orion.com (zero instead of O).' },
      { action: 'Quarantine across all 12 mailboxes.', expected: 'Quarantine action confirmed · 0 clicks recorded.' },
      { action: 'Submit domain for blocklist + takedown.', expected: 'Domain added to email gateway block, takedown request filed.' },
    ],
    decisionPoint: 'How would you handle this differently if 1 of 12 had clicked?',
    successCriteria: ['Lookalike identified', 'Mass quarantine complete', 'Block + takedown raised'],
    mitre: { id: 'T1566.003', name: 'Phishing: Spearphishing via Service' },
    estMinutes: 8,
  },
  12: {
    title: 'Malware First Triage',
    objective: 'Perform safe first-stage triage on a quarantined malware sample without executing it.',
    scenario: 'EDR has quarantined a .docm dropped on an HR workstation; you must collect the metadata pack.',
    sampleAlert: {
      rule: 'EDR-MALWARE-QUARANTINE',
      severity: 'High',
      source: 'CrowdStrike Falcon',
      asset: 'ENDPOINT-HR-042',
      raw: 'File=Resume_Candidate_2024.docm · SHA256=a1b2c3...ef · ParentProcess=outlook.exe · Quarantine=success.',
    },
    tasks: [
      { action: 'Collect file hash, name, parent, and timestamps.', expected: 'IOC pack ready for malware analyst.' },
      { action: 'Sweep the org for the same hash.', expected: 'Hash search across EDR fleet, results attached to ticket.' },
      { action: 'Do NOT detonate or open the file.', expected: 'File remains quarantined; only metadata used.' },
    ],
    decisionPoint: 'Why is opening the sample to "have a look" career-ending?',
    successCriteria: ['IOC pack complete', 'Org-wide hash sweep run', 'Sample untouched'],
    mitre: { id: 'T1204.002', name: 'User Execution: Malicious File' },
    estMinutes: 10,
  },
  13: {
    title: 'Incident Triage at Scale',
    objective: 'Coordinate triage when one alert balloons into dozens of affected hosts.',
    scenario: 'Ransomware indicators on a single endpoint expand to 47 endpoints over 20 minutes.',
    sampleAlert: {
      rule: 'RANSOMWARE-INDICATOR-CHAIN',
      severity: 'Critical',
      source: 'EDR + File Server Auditing',
      asset: 'Multiple (47 hosts)',
      raw: 'High file-rename rate + .locked extension + ransom note dropped on share \\\\fs-01\\dept · Hosts affected=47.',
    },
    tasks: [
      { action: 'Open a parent incident ticket.', expected: 'Parent ticket with child tickets per host.' },
      { action: 'Page L2 + IR + Manager simultaneously.', expected: 'Multi-channel page acknowledged.' },
      { action: 'Begin documenting timeline per host.', expected: 'Timeline log started with timestamps.' },
    ],
    decisionPoint: 'Why does the parent/child ticket structure matter for legal disclosure later?',
    successCriteria: ['Parent ticket opened', 'Multi-team page sent', 'Timeline started'],
    mitre: { id: 'T1486', name: 'Data Encrypted for Impact' },
    estMinutes: 15,
  },
  14: {
    title: 'Evidence-Grade Documentation',
    objective: 'Write ticket documentation good enough to survive legal review years later.',
    scenario: 'A confirmed insider exfiltration case. Your ticket may end up in court.',
    sampleAlert: {
      rule: 'INSIDER-EXFIL-CONFIRMED',
      severity: 'Critical',
      source: 'DLP + Proxy + HR Notice',
      asset: 'FINANCE-WS-12 · user: amit.singh',
      raw: 'Documented exfiltration of 2.3GB regulated data to personal cloud · HR confirmed user on PIP · 90-day exit plan.',
    },
    tasks: [
      { action: 'Record every observation with UTC + IST timestamps.', expected: 'Every entry timestamped, never paraphrased after the fact.' },
      { action: 'Attach raw artefacts (logs, screenshots) by hash.', expected: 'Each artefact has SHA256 listed in ticket.' },
      { action: 'Use neutral, factual language only.', expected: 'No speculation, no opinions, no informal language.' },
    ],
    decisionPoint: 'Which sentence in your ticket would a defence lawyer try to discredit first?',
    successCriteria: ['Dual-timestamped entries', 'Artefact hashes listed', 'Neutral tone throughout'],
    mitre: { id: 'T1567', name: 'Exfiltration Over Web Service' },
    estMinutes: 14,
  },
  15: {
    title: 'Vendor Tooling Literacy',
    objective: 'Read a vendor-specific telemetry field correctly under time pressure.',
    scenario: 'A Falcon channel-file update has caused mass crashes; you must distinguish vendor-induced events from real threats.',
    sampleAlert: {
      rule: 'BSOD-CLUSTER-EVENT',
      severity: 'High',
      source: 'EDR + Endpoint Telemetry',
      asset: 'Multiple (210 hosts)',
      raw: 'BSOD cluster · csagent.sys timestamp matches Falcon Channel File 291 release · No malicious behaviour preceding.',
    },
    tasks: [
      { action: 'Correlate BSOD timestamps with vendor advisory.', expected: 'Crash cluster matches vendor channel-file release window.' },
      { action: 'Classify as vendor-induced operational issue.', expected: 'Not a security incident → routed to IT/EDR ops.' },
      { action: 'Update SOC noise tracker.', expected: 'Filter created so the SOC queue does not drown.' },
    ],
    decisionPoint: 'How do you stay calm when 200 hosts go red at once?',
    successCriteria: ['Vendor correlation done', 'Correct routing decision', 'Noise filter created'],
    mitre: { id: 'N/A', name: 'Vendor Operational Event' },
    estMinutes: 9,
  },
  16: {
    title: 'Use-Case Coverage Check',
    objective: 'Verify whether a known TTP would even be detected by current SIEM rules.',
    scenario: 'A vishing-to-helpdesk → super-admin role assignment chain (MGM-style). Would your SIEM see it?',
    sampleAlert: {
      rule: 'COVERAGE-AUDIT-EXERCISE',
      severity: 'Medium',
      source: 'SIEM Rule Catalog',
      asset: 'Detection Engineering',
      raw: 'Coverage check: T1098.003 (Additional Cloud Roles) · T1199 (Trusted Relationship) · Current rules matched=1/2.',
    },
    tasks: [
      { action: 'List SIEM rules touching identity role changes.', expected: 'Rule catalog filtered to identity + role assignment events.' },
      { action: 'Identify the gap (no rule on Okta super-admin assignment).', expected: 'Gap documented with MITRE technique reference.' },
      { action: 'File a detection request ticket.', expected: 'Detection request raised to L3 / Detection Engineering.' },
    ],
    decisionPoint: 'Why is finding a gap before an incident more valuable than triaging one during it?',
    successCriteria: ['Gap identified with MITRE ID', 'Request raised', 'Coverage matrix updated'],
    mitre: { id: 'T1098.003', name: 'Account Manipulation: Additional Cloud Roles' },
    estMinutes: 10,
  },
  17: {
    title: 'Detection Tuning Request',
    objective: 'Convert a noisy detection into a defensible tuning request that L3 can action.',
    scenario: 'A rule fires 200×/day with 99% false-positive rate. You feel the pain; L3 needs proof.',
    sampleAlert: {
      rule: 'TUNING-CANDIDATE: PS-EXEC-ANY',
      severity: 'Low',
      source: 'SIEM Detection: powershell.exe spawn',
      asset: 'Detection Tuning Queue',
      raw: '30-day stats: 6,142 alerts · 6,081 closed as FP · 61 escalated · MTTC per alert=2.4 min.',
    },
    tasks: [
      { action: 'Pull 30-day FP statistics for the rule.', expected: 'Numbers ready: total, FP, TP, MTTC.' },
      { action: 'Identify the dominant FP pattern (e.g., update scripts).', expected: 'Top-5 FP sources documented with examples.' },
      { action: 'Submit tuning request with exclusion proposal.', expected: 'Request includes proposed allow-list and risk note.' },
    ],
    decisionPoint: 'What is the risk of tuning too aggressively?',
    successCriteria: ['Stats attached', 'FP pattern named', 'Risk-aware exclusion proposed'],
    mitre: { id: 'T1059.001', name: 'Command Scripting: PowerShell' },
    estMinutes: 11,
  },
  18: {
    title: 'Daily / Weekly SOC Report Draft',
    objective: 'Produce the shift-end and weekly metrics report the manager actually reads.',
    scenario: 'End of week. Manager needs the SOC report by 18:00.',
    sampleAlert: {
      rule: 'REPORT-CYCLE-WEEKLY',
      severity: 'Low',
      source: 'SOC Ops',
      asset: 'Reporting',
      raw: 'Week 47: Alerts=2,847 · TP=63 · FP=2,784 · Mean MTTD=4.1m · Mean MTTR=42m · Top FP rule=PS-EXEC-ANY.',
    },
    tasks: [
      { action: 'Summarise alert volume + TP/FP ratio.', expected: 'One-paragraph executive summary, numbers first.' },
      { action: 'Call out the top noise source.', expected: 'Top FP rule named with tuning status.' },
      { action: 'List notable incidents with status.', expected: '3–5 incidents listed with current owner + ETA.' },
    ],
    decisionPoint: 'Which single metric should land in your subject line?',
    successCriteria: ['Numbers first', 'Top noise named', 'Notable incidents listed'],
    mitre: { id: 'N/A', name: 'Operational Reporting' },
    estMinutes: 12,
  },
  19: {
    title: 'Career Track Reflection',
    objective: 'Self-assess against the L2 promotion bar and identify the one skill to build next.',
    scenario: 'You are 9 months into L1. The L2 panel needs three pieces of evidence.',
    sampleAlert: {
      rule: 'CAREER-PROGRESSION-CHECKPOINT',
      severity: 'Low',
      source: 'Self-Assessment',
      asset: 'Analyst: you',
      raw: 'Tracked skills: triage speed, log fluency, identity, EDR, detection sense, reporting · Gaps to L2: 2 of 6.',
    },
    tasks: [
      { action: 'Score yourself 1–5 across the six L1 skill areas.', expected: 'Six numbers with one-line justification each.' },
      { action: 'Pick the lowest score as next focus.', expected: 'One named skill, with a 30-day learning plan.' },
      { action: 'Discuss the plan with your shift lead.', expected: 'Plan logged in mentor system, review date set.' },
    ],
    decisionPoint: 'What evidence will you show at the L2 panel that proves the gap closed?',
    successCriteria: ['Six skills scored', 'Lowest area chosen', 'Plan logged'],
    mitre: { id: 'N/A', name: 'Analyst Development' },
    estMinutes: 15,
  },
};
