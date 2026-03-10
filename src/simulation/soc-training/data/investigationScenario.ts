// SHADOWXLAB - SOC Investigation Scenario: Brute Force + Unauthorized Access

export interface AuthLogEntry {
  id: string;
  timestamp: string;
  eventType: 'login_success' | 'login_failure' | 'account_lockout' | 'password_change' | 'mfa_challenge' | 'session_created';
  username: string;
  sourceIP: string;
  destinationSystem: string;
  geoLocation: string;
  userAgent: string;
  result: 'success' | 'failure';
  failureReason?: string;
  riskIndicators: string[];
}

export interface InvestigationStep {
  id: string;
  step: number;
  title: string;
  instruction: string;
  expectedActions: string[];
  hints: string[];
  findings: string;
}

export interface InvestigationQuestion {
  id: string;
  question: string;
  type: 'multiple_choice' | 'text';
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export const investigationScenarioMeta = {
  id: 'INV-001',
  title: 'Brute Force Authentication Attack with Financial System Access',
  severity: 'High',
  priority: 'P2',
  alertSource: 'SIEM Correlation Rule: AUTH-BF-005',
  alertDescription: 'Multiple failed authentication attempts from a single source IP followed by a successful login to the SAP ERP financial module outside business hours.',
  affectedAssets: ['FIN-WS-042 (Finance Workstation)', 'AD-DC-01 (Domain Controller)', 'SAP ERP System'],
  timeframe: '2026-03-09 23:15 UTC to 2026-03-10 00:47 UTC',
  assignedTo: 'SOC L1 Analyst (You)',
};

export const authenticationLogs: AuthLogEntry[] = [
  // ─── Brute Force Phase (23:15 - 23:52) ───
  { id: 'LOG-001', timestamp: '2026-03-09T23:15:22Z', eventType: 'login_failure', username: 'a.desai', sourceIP: '185.220.101.33', destinationSystem: 'AD-DC-01', geoLocation: 'Tor Exit Node (Germany)', userAgent: 'Mozilla/5.0 (automated)', result: 'failure', failureReason: 'Invalid password', riskIndicators: ['Tor exit node', 'After hours', 'Automated user agent'] },
  { id: 'LOG-002', timestamp: '2026-03-09T23:15:24Z', eventType: 'login_failure', username: 'a.desai', sourceIP: '185.220.101.33', destinationSystem: 'AD-DC-01', geoLocation: 'Tor Exit Node (Germany)', userAgent: 'Mozilla/5.0 (automated)', result: 'failure', failureReason: 'Invalid password', riskIndicators: ['Rapid succession', '2-second interval'] },
  { id: 'LOG-003', timestamp: '2026-03-09T23:15:26Z', eventType: 'login_failure', username: 'a.desai', sourceIP: '185.220.101.33', destinationSystem: 'AD-DC-01', geoLocation: 'Tor Exit Node (Germany)', userAgent: 'Mozilla/5.0 (automated)', result: 'failure', failureReason: 'Invalid password', riskIndicators: ['Consistent 2-second interval'] },
  { id: 'LOG-004', timestamp: '2026-03-09T23:15:28Z', eventType: 'login_failure', username: 'a.desai', sourceIP: '185.220.101.33', destinationSystem: 'AD-DC-01', geoLocation: 'Tor Exit Node (Germany)', userAgent: 'Mozilla/5.0 (automated)', result: 'failure', failureReason: 'Invalid password', riskIndicators: [] },
  { id: 'LOG-005', timestamp: '2026-03-09T23:15:30Z', eventType: 'login_failure', username: 'a.desai', sourceIP: '185.220.101.33', destinationSystem: 'AD-DC-01', geoLocation: 'Tor Exit Node (Germany)', userAgent: 'Mozilla/5.0 (automated)', result: 'failure', failureReason: 'Invalid password', riskIndicators: [] },
  // ... more failures
  { id: 'LOG-006', timestamp: '2026-03-09T23:20:15Z', eventType: 'login_failure', username: 'a.desai', sourceIP: '185.220.101.33', destinationSystem: 'AD-DC-01', geoLocation: 'Tor Exit Node (Germany)', userAgent: 'Mozilla/5.0 (automated)', result: 'failure', failureReason: 'Invalid password', riskIndicators: ['150+ attempts in 5 minutes'] },
  { id: 'LOG-007', timestamp: '2026-03-09T23:25:00Z', eventType: 'account_lockout', username: 'a.desai', sourceIP: '185.220.101.33', destinationSystem: 'AD-DC-01', geoLocation: 'Tor Exit Node (Germany)', userAgent: 'Mozilla/5.0 (automated)', result: 'failure', failureReason: 'Account locked after 5 consecutive failures', riskIndicators: ['Account lockout policy triggered'] },
  // ─── Pause & IP Change (23:25 - 23:45) ───
  { id: 'LOG-008', timestamp: '2026-03-09T23:45:10Z', eventType: 'login_failure', username: 'a.desai', sourceIP: '91.234.99.72', destinationSystem: 'AD-DC-01', geoLocation: 'VPN Provider (Netherlands)', userAgent: 'Mozilla/5.0 (Windows NT 10.0)', result: 'failure', failureReason: 'Account locked', riskIndicators: ['New source IP', 'Changed user agent', 'Account still locked'] },
  { id: 'LOG-009', timestamp: '2026-03-09T23:47:30Z', eventType: 'login_failure', username: 'r.kumar', sourceIP: '91.234.99.72', destinationSystem: 'AD-DC-01', geoLocation: 'VPN Provider (Netherlands)', userAgent: 'Mozilla/5.0 (Windows NT 10.0)', result: 'failure', failureReason: 'Invalid password', riskIndicators: ['Same IP trying different username', 'Credential stuffing behavior'] },
  { id: 'LOG-010', timestamp: '2026-03-09T23:48:15Z', eventType: 'login_failure', username: 'p.sharma', sourceIP: '91.234.99.72', destinationSystem: 'AD-DC-01', geoLocation: 'VPN Provider (Netherlands)', userAgent: 'Mozilla/5.0 (Windows NT 10.0)', result: 'failure', failureReason: 'Invalid password', riskIndicators: ['Password spraying — multiple usernames'] },
  { id: 'LOG-011', timestamp: '2026-03-09T23:49:00Z', eventType: 'login_failure', username: 'v.singh', sourceIP: '91.234.99.72', destinationSystem: 'AD-DC-01', geoLocation: 'VPN Provider (Netherlands)', userAgent: 'Mozilla/5.0 (Windows NT 10.0)', result: 'failure', failureReason: 'Invalid password', riskIndicators: [] },
  // ─── Successful Access (23:52) ───
  { id: 'LOG-012', timestamp: '2026-03-09T23:52:44Z', eventType: 'login_success', username: 'a.desai', sourceIP: '91.234.99.72', destinationSystem: 'AD-DC-01', geoLocation: 'VPN Provider (Netherlands)', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', result: 'success', riskIndicators: ['Account lockout expired', 'Success after multiple failures', 'Different IP from failures', 'Outside business hours', 'No MFA challenge'] },
  { id: 'LOG-013', timestamp: '2026-03-09T23:53:10Z', eventType: 'session_created', username: 'a.desai', sourceIP: '91.234.99.72', destinationSystem: 'VPN-GW-01', geoLocation: 'VPN Provider (Netherlands)', userAgent: 'AnyConnect 5.0', result: 'success', riskIndicators: ['VPN session from compromised credential', 'Internal network access granted'] },
  // ─── Post-Auth Activity (00:00 - 00:47) ───
  { id: 'LOG-014', timestamp: '2026-03-10T00:05:30Z', eventType: 'login_success', username: 'a.desai', sourceIP: '10.10.60.42', destinationSystem: 'SAP-ERP-FIN', geoLocation: 'Internal Network', userAgent: 'SAP GUI 8.0', result: 'success', riskIndicators: ['Finance system access at midnight', 'Lateral movement from VPN to internal'] },
  { id: 'LOG-015', timestamp: '2026-03-10T00:15:00Z', eventType: 'session_created', username: 'a.desai', sourceIP: '10.10.60.42', destinationSystem: 'FILE-SRV-01', geoLocation: 'Internal Network', userAgent: 'Windows Explorer', result: 'success', riskIndicators: ['Accessing file shares at midnight', 'Finance restricted folder accessed'] },
  { id: 'LOG-016', timestamp: '2026-03-10T00:30:00Z', eventType: 'session_created', username: 'a.desai', sourceIP: '10.10.60.42', destinationSystem: 'PROD-DB-REPLICA', geoLocation: 'Internal Network', userAgent: 'pgAdmin 4', result: 'success', riskIndicators: ['Database access from finance workstation', 'Not authorized for direct DB access', 'Restricted data'] },
  { id: 'LOG-017', timestamp: '2026-03-10T00:47:00Z', eventType: 'password_change', username: 'a.desai', sourceIP: '10.10.60.42', destinationSystem: 'AD-DC-01', geoLocation: 'Internal Network', userAgent: 'Windows Settings', result: 'success', riskIndicators: ['Password change after compromise', 'Attacker establishing persistence'] },
];

export const investigationSteps: InvestigationStep[] = [
  {
    id: 'step-1',
    step: 1,
    title: 'Review Authentication Logs',
    instruction: 'Examine the authentication log entries. Identify the pattern of failed login attempts. Note the timestamps, source IPs, and usernames being targeted.',
    expectedActions: ['Identify the brute-force pattern (2-second intervals)', 'Note the Tor exit node as source', 'Count total failed attempts', 'Identify the account lockout event'],
    hints: ['Look at the time intervals between failed attempts', 'Check the geolocation of source IPs', 'Notice the user agent string'],
    findings: 'Automated brute-force attack from Tor exit node (185.220.101.33) targeting user a.desai with 150+ attempts in 5 minutes, triggering account lockout.',
  },
  {
    id: 'step-2',
    step: 2,
    title: 'Identify Attacker IP & Behavior Change',
    instruction: 'After the account lockout, the attacker changed strategy. Identify the new source IP and the shift in attack technique.',
    expectedActions: ['Identify new IP: 91.234.99.72 (VPN provider)', 'Recognize shift from brute-force to password spraying', 'Note the targeting of multiple usernames', 'Observe the changed user agent'],
    hints: ['Compare the source IP before and after the lockout', 'Look at which usernames are targeted after the pause', 'Note the 20-minute gap between attack phases'],
    findings: 'Attacker pivoted to IP 91.234.99.72 (commercial VPN) and switched from brute-force to password spraying across multiple accounts (r.kumar, p.sharma, v.singh).',
  },
  {
    id: 'step-3',
    step: 3,
    title: 'Detect Brute-Force Pattern',
    instruction: 'Confirm this is a coordinated attack, not a legitimate user forgetting their password. What technical indicators confirm automated attack behavior?',
    expectedActions: ['Consistent 2-second intervals = automated tool', 'Tor exit node = anonymization', 'Multiple usernames from same IP = credential stuffing', 'Outside business hours = opportunistic timing'],
    hints: ['Legitimate users don\'t try 150 passwords in 5 minutes', 'Tor usage indicates intentional anonymization', 'The gap between phases shows attacker adapting'],
    findings: 'Confirmed automated attack: consistent timing intervals, anonymized origin, technique adaptation (brute-force → spraying), and deliberate timing outside business hours.',
  },
  {
    id: 'step-4',
    step: 4,
    title: 'Determine Asset Criticality',
    instruction: 'The attacker eventually gained access. Identify which systems were accessed and assess their business criticality and data classification.',
    expectedActions: ['Map accessed systems: AD-DC-01, VPN-GW-01, SAP-ERP-FIN, FILE-SRV-01, PROD-DB-REPLICA', 'Classify each by criticality and data sensitivity', 'Identify a.desai as CFO office employee', 'Recognize restricted data exposure'],
    hints: ['Check the asset inventory for each accessed system', 'SAP ERP Finance contains financial data', 'PROD-DB-REPLICA contains customer PII', 'a.desai works in the CFO office'],
    findings: 'Attacker accessed critical finance systems (SAP ERP), file servers with restricted documents, and the production database replica containing 500K+ customer records.',
  },
  {
    id: 'step-5',
    step: 5,
    title: 'Assess Business Impact',
    instruction: 'Based on the systems accessed and data classification, assess the potential business impact of this incident.',
    expectedActions: ['Financial: unauthorized access to finance systems', 'Legal: potential PII exposure triggers DPDP Act', 'Regulatory: CERT-In 6h, DPDP 72h notifications', 'Reputation: customer data at risk', 'Persistence: password change indicates attacker establishing long-term access'],
    hints: ['Database access means potential data exfiltration', 'Password change after compromise = persistence technique', 'CERT-In clock starts from discovery'],
    findings: 'High business impact: potential customer PII exposure (DPDP Act), financial system integrity at risk, attacker may have established persistence via password change.',
  },
  {
    id: 'step-6',
    step: 6,
    title: 'Recommend Escalation & Response',
    instruction: 'As the L1 analyst, document your findings and escalation recommendation. Who should be notified? What immediate actions should be requested?',
    expectedActions: ['Escalate to L2 with full evidence package', 'Recommend immediate actions: disable a.desai account, force VPN session termination', 'Notify SOC Manager for potential P1 declaration', 'Flag regulatory implications: CERT-In, DPDP Act', 'Preserve all log evidence'],
    hints: ['L1 does not execute containment — L1 escalates', 'Time-critical: CERT-In 6-hour clock starts now', 'Include all IOCs in escalation: IPs, timestamps, accessed systems'],
    findings: 'Recommended escalation to L2 + SOC Manager. Immediate containment: disable account, terminate VPN, rotate credentials. Regulatory notification preparation required.',
  },
];

export const investigationQuestions: InvestigationQuestion[] = [
  {
    id: 'q1',
    question: 'What type of attack is represented by the initial pattern of login failures from 185.220.101.33?',
    type: 'multiple_choice',
    options: ['Phishing attack', 'Brute-force authentication attack', 'SQL injection', 'Denial of service'],
    correctAnswer: 'Brute-force authentication attack',
    explanation: 'The consistent 2-second intervals, automated user agent, and 150+ password attempts against a single account is a classic brute-force authentication attack pattern.',
  },
  {
    id: 'q2',
    question: 'Why did the attacker switch from IP 185.220.101.33 to 91.234.99.72?',
    type: 'multiple_choice',
    options: ['The first IP was blocked by the firewall', 'The attacker changed their physical location', 'The account lockout was tied to the source IP, so changing IP was an evasion attempt', 'The VPN connection dropped'],
    correctAnswer: 'The account lockout was tied to the source IP, so changing IP was an evasion attempt',
    explanation: 'The attacker changed IPs to evade IP-based rate limiting and account lockout policies. This is a common evasion technique — they also switched from brute-force to password spraying to avoid triggering per-account lockouts.',
  },
  {
    id: 'q3',
    question: 'What is the MOST critical risk indicator in the successful login at 23:52?',
    type: 'multiple_choice',
    options: ['The login was from a Windows device', 'The login succeeded after hundreds of prior failures from anonymized IPs with no MFA challenge', 'The user logged into Active Directory', 'The login happened on a weekday'],
    correctAnswer: 'The login succeeded after hundreds of prior failures from anonymized IPs with no MFA challenge',
    explanation: 'Success after systematic brute-force from anonymized infrastructure, combined with absence of MFA, confirms credential compromise. The lack of MFA is a critical control failure that enabled the breach.',
  },
  {
    id: 'q4',
    question: 'Why is the password change at 00:47 particularly concerning?',
    type: 'multiple_choice',
    options: ['Password changes are routine security practice', 'The attacker is establishing persistence — changing the password locks out the legitimate user and maintains attacker access', 'It indicates the user forgot their password', 'Password changes generate too many logs'],
    correctAnswer: 'The attacker is establishing persistence — changing the password locks out the legitimate user and maintains attacker access',
    explanation: 'Post-compromise password change is a persistence technique. The attacker now controls the account credentials, and the legitimate user (a.desai) cannot log in — which may also delay discovery of the compromise.',
  },
  {
    id: 'q5',
    question: 'As the L1 analyst, what is your correct escalation action?',
    type: 'multiple_choice',
    options: [
      'Reset the user password yourself and close the alert',
      'Escalate to L2 with evidence, notify SOC Manager, and flag CERT-In reporting timeline',
      'Block the source IPs at the firewall and monitor for 24 hours',
      'Send an email to the user asking if they were trying to log in',
    ],
    correctAnswer: 'Escalate to L2 with evidence, notify SOC Manager, and flag CERT-In reporting timeline',
    explanation: 'L1 analysts triage and escalate — they do not execute containment or directly contact users during active incidents. The evidence package must go to L2 for investigation, SOC Manager must be notified for potential P1 declaration, and the CERT-In 6-hour clock must be flagged.',
  },
];
