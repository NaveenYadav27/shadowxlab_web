// SHADOWXLAB - Module 1: Complete Incident Response Process (IRP) Lab
// Full 7-stage IRP: Monitoring → Detection → Analysis → Containment → Resolution → Reporting → RCA
// Designed & Orchestrated by Naveen Kumar Yadav Loya
import { LabDefinition } from './LabEngine';

export const module1IRPLab: LabDefinition[] = [
  {
    id: 'lab-m1-irp-complete-lifecycle',
    title: 'Incident Response Process — Complete IRP Lifecycle',
    description: 'Walk through a real ransomware incident from first alert to final Root Cause Analysis. You will experience all 7 stages of the Incident Response Process: Monitoring, Detection, Analysis, Containment, Resolution, Reporting, and RCA — exactly as a SOC team handles it in production.',
    moduleId: 1,
    difficulty: 'beginner',
    duration: 55,
    objectives: [
      'Understand the complete 7-stage Incident Response Process',
      'Experience each IRP stage through a realistic ransomware scenario',
      'Learn how alerts flow from monitoring systems to SOC analysts',
      'Make containment and remediation decisions under pressure',
      'Document incidents for compliance and organizational learning',
      'Conduct Root Cause Analysis to prevent recurrence'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['irp', 'incident-response', 'lifecycle', 'ransomware', 'soc', 'nist', 'gold-standard'],
    steps: [
      // ═══════════════════════════════════════════════
      // STAGE 1: MONITORING (Continuous Surveillance)
      // ═══════════════════════════════════════════════
      {
        id: 0,
        phase: 'concept',
        title: 'IRP Stage 1: MONITORING — Continuous Surveillance',
        instruction: 'The Incident Response Process begins long before any attack. SOC teams maintain **24/7 monitoring** of the entire enterprise using multiple detection layers:\n\n🖥️ **SIEM** — Collects & correlates logs from all systems\n🛡️ **EDR** — Monitors every endpoint for suspicious behavior\n🌐 **NDR** — Watches network traffic for anomalies\n📧 **Email Gateway** — Scans inbound emails for threats\n🔥 **Firewall** — Controls network boundaries\n\nRight now, Apex Global Holdings\' SOC is in **steady-state monitoring**. All systems appear normal. But somewhere, something is about to change...',
        learningOutcome: 'Understand that monitoring is the foundational, always-on stage of incident response',
        terminalOutput: [
          '╔═══════════════════════════════════════════════════╗',
          '║  APEX GLOBAL HOLDINGS — SOC MONITORING CONSOLE   ║',
          '╠═══════════════════════════════════════════════════╣',
          '║  Date: 2025-03-15  Shift: Day (08:00-16:00 IST)  ║',
          '║  SIEM Status:     ✅ OPERATIONAL (47 log sources) ║',
          '║  EDR Coverage:    ✅ 2,847/2,850 endpoints active ║',
          '║  Network Sensors: ✅ 12/12 segments monitored     ║',
          '║  Email Gateway:   ✅ 14,200 emails scanned today  ║',
          '║  Firewall:        ✅ 2.3M events/hour (normal)    ║',
          '║  Alert Queue:     📋 8 pending (all Low/Medium)   ║',
          '║  Threat Level:    🟢 NORMAL                       ║',
          '╚═══════════════════════════════════════════════════╝'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Your Monitoring Dashboard',
        instruction: 'As an L1 SOC Analyst, your primary monitoring responsibilities are:\n\n1. **Alert Queue Management** — Review new alerts as they arrive\n2. **Health Checks** — Verify all sensors and log sources are active\n3. **Baseline Awareness** — Know what "normal" looks like\n4. **Shift Handover** — Understand ongoing investigations from previous shift\n\n📋 **Shift Handover Notes from Night Shift:**\n"Quiet night. 3 false positive firewall alerts closed. Patch Tuesday updates pushed to 200 endpoints — expect some reboot-related alerts. No active incidents. All clear."\n\nYou review the dashboard. Everything looks normal... for now.',
        learningOutcome: 'Know what L1 monitoring duties look like during steady-state operations',
        terminalOutput: [
          '[SHIFT] Handover received from Night Shift (00:00-08:00)',
          '[SHIFT] Active incidents: 0',
          '[SHIFT] Pending alerts: 3 (Low severity — routine)',
          '[SHIFT] Notable: Patch Tuesday rollout in progress',
          '[SHIFT] Your queue: Monitoring Zone A (Finance, HR, Executive)',
          '[STATUS] All systems nominal. Monitoring active.'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Monitoring Health Check',
        instruction: 'Before your shift begins in earnest, you run a sensor health check. One item stands out:\n\n```\nSENSOR HEALTH CHECK — 08:15 IST\n├─ SIEM Log Ingestion:    ✅ Normal (12,400 EPS)\n├─ EDR Agent Check:       ⚠️ 3 endpoints offline\n├─ Firewall Log Feed:     ✅ Normal\n├─ DNS Query Logging:     ✅ Normal\n├─ Email Gateway:         ✅ Normal\n└─ Network Flow Data:     ✅ Normal\n```\n\n3 EDR agents are offline. What should you do FIRST?',
        validation: {
          type: 'select',
          options: [
            { id: 'check', label: 'Check which endpoints are offline and why — could be patch reboots', isCorrect: true, feedback: 'Correct! Given the patch rollout, these may be rebooting. But verify — offline agents create blind spots.' },
            { id: 'ignore', label: 'Ignore — 3 out of 2,850 is negligible', isCorrect: false, feedback: 'Never ignore offline sensors. Each one is a blind spot where attacks can hide undetected.' },
            { id: 'escalate', label: 'Immediately escalate to L2 as a potential attack', isCorrect: false, feedback: 'Not yet. First determine why they\'re offline. Context matters before escalation.' },
            { id: 'restart', label: 'Remotely restart all 3 endpoints immediately', isCorrect: false, feedback: 'Don\'t force-restart without checking. Users may be mid-work, and the issue may resolve after patching.' }
          ],
          feedback: {
            correct: 'Good instinct. You check the 3 endpoints:\n• WS-FIN-042: Rebooting (Patch KB5034763)\n• WS-HR-018: Rebooting (Patch KB5034763)\n• WS-EXEC-007: Last seen 6 hours ago — **no patch activity**\n\nTwo are expected. One is suspicious. Flag WS-EXEC-007 for monitoring.',
            incorrect: 'Always investigate offline sensors. They could be hiding attack activity.'
          }
        },
        learningOutcome: 'Perform routine health checks and identify anomalies in sensor coverage',
        consequence: {
          correct: { message: 'Blind spot identified early', terminalOutput: ['[MONITOR] WS-EXEC-007 flagged for follow-up', '[MONITOR] 2 endpoints rebooting (expected)', '[MONITOR] Continuing baseline monitoring...'] },
          incorrect: { message: 'Missed a monitoring blind spot', riskScoreChange: 5 }
        }
      },

      // ═══════════════════════════════════════════════
      // STAGE 2: DETECTION (Something Is Wrong)
      // ═══════════════════════════════════════════════
      {
        id: 3,
        phase: 'concept',
        title: 'IRP Stage 2: DETECTION — The First Alert',
        instruction: 'At **09:47 IST**, your monitoring shifts from routine to active. The SIEM fires a series of correlated alerts:\n\n```\n╔══════════════════════════════════════════════════════╗\n║  🔴 SIEM ALERT — CORRELATION RULE TRIGGERED         ║\n╠══════════════════════════════════════════════════════╣\n║  Rule: "Suspicious Credential Access Pattern"        ║\n║  Severity: HIGH                                      ║\n║  Source: WS-EXEC-007 (CFO Workstation)               ║\n║  Events:                                             ║\n║    09:41 — Outlook opened suspicious attachment       ║\n║    09:43 — PowerShell spawned from WINWORD.EXE        ║\n║    09:44 — LSASS memory access detected               ║\n║    09:45 — New scheduled task created                 ║\n║    09:47 — Outbound connection to 185.220.101.45:443  ║\n╚══════════════════════════════════════════════════════╝\n```\n\nThis is the **detection moment** — the point where monitoring transitions to active investigation.',
        learningOutcome: 'Recognize when a SIEM correlation alert signals a real incident',
        terminalOutput: [
          '[SIEM] ⚠️ ALERT-2025-0315-001 triggered at 09:47 IST',
          '[SIEM] Rule: Suspicious Credential Access Pattern',
          '[SIEM] Severity: HIGH | Confidence: 85%',
          '[SIEM] Source Host: WS-EXEC-007 (10.10.5.7)',
          '[SIEM] User: cfisher (C. Fisher — CFO)',
          '[SIEM] Correlated Events: 5 in 6-minute window',
          '[SIEM] MITRE ATT&CK: T1566.001, T1059.001, T1003.001, T1053.005',
          '[SIEM] ──────────────────────────────────────────',
          '[SIEM] MTTD Clock Started: 09:47:00 IST'
        ]
      },
      {
        id: 4,
        phase: 'guided',
        title: 'Initial Alert Triage',
        instruction: 'You are the L1 analyst who received this alert. The SIEM shows 5 correlated events from the CFO\'s workstation in a 6-minute window.\n\nEvent chain:\n1. Email attachment opened (macro-enabled .docm)\n2. PowerShell spawned by Word — **abnormal parent process**\n3. LSASS memory dumped — **credential harvesting**\n4. Scheduled task created — **persistence mechanism**\n5. Outbound C2 connection — **command & control**\n\nBased on this chain, what is your initial classification?',
        validation: {
          type: 'select',
          options: [
            { id: 'tp_high', label: 'TRUE POSITIVE — HIGH: Active compromise via phishing, credential theft, and C2', isCorrect: true },
            { id: 'tp_low', label: 'TRUE POSITIVE — LOW: Suspicious but possibly admin activity', isCorrect: false, feedback: 'A CFO running PowerShell to dump LSASS? This is not admin activity.' },
            { id: 'fp', label: 'FALSE POSITIVE — Likely a software update or patch', isCorrect: false, feedback: 'Patches don\'t spawn PowerShell from Word or access LSASS memory.' },
            { id: 'more_info', label: 'NEEDS MORE INFO — Cannot determine from these events', isCorrect: false, feedback: 'The event chain is textbook phishing → credential theft → C2. Classification is clear.' }
          ],
          feedback: {
            correct: 'Excellent! This is a textbook attack chain: Initial Access (T1566) → Execution (T1059) → Credential Access (T1003) → Persistence (T1053) → C2 (T1071). Immediate escalation required.',
            incorrect: 'Review the event chain. Each step maps to a known MITRE ATT&CK technique. Together they form a clear attack progression.'
          }
        },
        learningOutcome: 'Classify a correlated alert as a true positive using event chain analysis',
        consequence: {
          correct: { message: 'Alert correctly classified — escalation triggered', terminalOutput: ['[TRIAGE] Classification: TRUE POSITIVE — HIGH', '[TRIAGE] MTTD: 3 minutes (Target: <15 min) ✅', '[TRIAGE] Escalating to L2 and SOC Manager...'] },
          incorrect: { message: 'Misclassification delays response', riskScoreChange: 15 }
        }
      },
      {
        id: 5,
        phase: 'hands_on',
        title: 'Detection Evidence Collection',
        instruction: 'Before escalating, you must document what you\'ve found. Which evidence artifacts should you capture RIGHT NOW?\n\n```\nAvailable Evidence:\n  A. Screenshot of SIEM alert with all 5 correlated events\n  B. Raw log entries for the 6-minute window\n  C. EDR process tree from WS-EXEC-007\n  D. Threat intel lookup on IP 185.220.101.45\n  E. User activity log for cfisher (last 24 hours)\n  F. Network flow data for 10.10.5.7 → 185.220.101.45\n```\n\nWhat should you collect at this stage?',
        validation: {
          type: 'select',
          options: [
            { id: 'all', label: 'ALL of the above (A through F) — Complete evidence package', isCorrect: true },
            { id: 'ab', label: 'Only A and B — SIEM alert and raw logs', isCorrect: false, feedback: 'Logs alone miss the endpoint context and threat intelligence. You need the full picture.' },
            { id: 'acd', label: 'A, C, D — Alert, process tree, and threat intel', isCorrect: false, feedback: 'Close, but you\'re missing raw logs (B), user history (E), and network flows (F).' },
            { id: 'wait', label: 'Don\'t collect evidence yet — let L2 handle it', isCorrect: false, feedback: 'Never! Evidence can be lost. L1\'s job is to preserve evidence immediately.' }
          ],
          feedback: {
            correct: 'Perfect! Collect EVERYTHING available. Evidence can disappear — logs rotate, processes terminate, connections close. The L1 analyst\'s job is to capture and preserve all available artifacts before escalating.',
            incorrect: 'In incident response, more evidence is always better. Logs rotate, processes end, attackers cover tracks. Capture everything NOW.'
          }
        },
        learningOutcome: 'Identify and preserve critical evidence during the detection phase',
        consequence: {
          correct: { 
            message: 'Complete evidence package assembled', 
            terminalOutput: [
              '[EVIDENCE] Collecting artifacts...',
              '[EVIDENCE] ✓ SIEM alert snapshot saved (ALERT-2025-0315-001.json)',
              '[EVIDENCE] ✓ Raw logs exported (09:41-09:47 window, 847 events)',
              '[EVIDENCE] ✓ EDR process tree captured (WS-EXEC-007)',
              '[EVIDENCE] ✓ Threat intel: 185.220.101.45 → Known C2 (APT29/Cozy Bear)',
              '[EVIDENCE] ✓ User timeline: cfisher last 24h activity pulled',
              '[EVIDENCE] ✓ Network flows: 10.10.5.7 → 185.220.101.45 (4 connections)',
              '[EVIDENCE] Package ready for escalation'
            ] 
          },
          incorrect: { message: 'Incomplete evidence — investigation delayed', riskScoreChange: 10 }
        }
      },

      // ═══════════════════════════════════════════════
      // STAGE 3: ANALYSIS (Deep Investigation)
      // ═══════════════════════════════════════════════
      {
        id: 6,
        phase: 'concept',
        title: 'IRP Stage 3: ANALYSIS — Deep Investigation',
        instruction: 'The alert has been detected and escalated. Now the SOC team performs **deep analysis** to understand:\n\n❓ **SCOPE** — How far has the attacker gone?\n❓ **IMPACT** — What systems/data are affected?\n❓ **TIMELINE** — When did the attack actually start?\n❓ **ATTACKER** — What are their tools, techniques, objectives?\n\nL2 analyst takes over investigation. You (L1) provide support and continue monitoring for related activity.\n\n```\nINVESTIGATION TEAM ASSEMBLED:\n├─ L2 Analyst: Priya Sharma (Lead Investigator)\n├─ L1 Analyst: You (Evidence support & monitoring)\n├─ SOC Manager: Rajesh Menon (Oversight)\n└─ IR Team: On standby\n```',
        learningOutcome: 'Understand the analysis phase and how the investigation team operates',
        terminalOutput: [
          '[ANALYSIS] Investigation INC-2025-0315-001 opened',
          '[ANALYSIS] Lead: Priya Sharma (L2)',
          '[ANALYSIS] Priority: P1 — Executive endpoint compromised',
          '[ANALYSIS] Evidence package received from L1',
          '[ANALYSIS] Beginning deep-dive analysis...'
        ]
      },
      {
        id: 7,
        phase: 'demo',
        title: 'Attack Timeline Reconstruction',
        instruction: 'L2 analyst Priya reconstructs the full attack timeline using the evidence you collected:\n\n```\n═══ ATTACK TIMELINE — INC-2025-0315-001 ═══\n\n[03:12 AM] Phishing email sent from spoofed vendor address\n           From: accounts@vendorr-services.com (typosquat)\n           Subject: "Urgent: Q4 Invoice Reconciliation Required"\n           Attachment: Q4_Invoice_Final.docm (macro-enabled)\n\n[09:38 AM] CFO opens email on WS-EXEC-007\n[09:41 AM] CFO opens attachment → Macro executes\n[09:42 AM] Macro launches PowerShell (encoded command)\n           cmd: powershell -enc SQBuAHYAbwBrAGUALQBXAGUA...\n           Decoded: Downloads stage-2 payload from C2\n\n[09:43 AM] PowerShell spawns child process\n           → Mimikatz variant loaded into memory\n           → LSASS.exe memory dumped\n           → CFO credentials + 2 cached admin hashes stolen\n\n[09:44 AM] Scheduled task "WindowsUpdateCheck" created\n           → Runs payload every 4 hours (persistence)\n\n[09:45 AM] Outbound HTTPS to 185.220.101.45:443\n           → C2 beacon established (Cobalt Strike profile)\n           → 12KB data exfiltrated (credential dump)\n\n[09:47 AM] SIEM correlation alert fires → YOU detected it\n\n[09:48-10:15] Attacker enumerates Active Directory\n              → net group "Domain Admins" /domain\n              → nltest /dclist:apex.local\n              → Lateral movement to DC attempted (BLOCKED)\n```\n\n⏱️ **Key insight**: The email arrived at 3 AM but wasn\'t opened until 9:38 AM. The attack executed in under 10 minutes.',
        learningOutcome: 'Read and understand a reconstructed attack timeline',
        terminalOutput: [
          '[TIMELINE] Attack duration: 9 minutes (09:38 → 09:47)',
          '[TIMELINE] Dwell time before detection: 9 minutes',
          '[TIMELINE] MITRE tactics: 5 (Initial Access → C2)',
          '[TIMELINE] Credentials compromised: 3 accounts',
          '[TIMELINE] Lateral movement: ATTEMPTED (blocked by segmentation)',
          '[TIMELINE] Data exfiltrated: ~12KB (credential dump)',
          '[ANALYSIS] Attacker TTPs match APT29/Cozy Bear profile'
        ]
      },
      {
        id: 8,
        phase: 'hands_on',
        title: 'Scope Assessment',
        instruction: 'Based on the timeline, L2 asks you: "What is the current blast radius of this incident?"\n\nKnown facts:\n• CFO workstation compromised (WS-EXEC-007)\n• 3 credential sets stolen (CFO + 2 cached admin hashes)\n• C2 beacon active — attacker has remote access\n• Lateral movement to Domain Controller was attempted but BLOCKED\n• No other endpoints show IOC matches (yet)\n\nHow would you assess the scope?',
        validation: {
          type: 'select',
          options: [
            { id: 'contained_risk', label: '1 endpoint confirmed compromised, but stolen admin credentials create risk of domain-wide escalation', isCorrect: true },
            { id: 'single', label: 'Single endpoint compromise only — DC attempt was blocked', isCorrect: false, feedback: 'The blocked DC attempt doesn\'t mean the attacker can\'t try again using the stolen admin credentials. The risk extends beyond one endpoint.' },
            { id: 'full', label: 'Full domain compromise — assume everything is breached', isCorrect: false, feedback: 'Too broad. The DC attempt was blocked and no other endpoints show IOCs. Assess based on evidence, not worst-case assumptions.' },
            { id: 'email', label: 'Only email system is affected — the attachment was the problem', isCorrect: false, feedback: 'The attack moved far beyond email. Credentials were stolen, persistence was established, C2 is active.' }
          ],
          feedback: {
            correct: 'Exactly right. One confirmed compromise, but the stolen admin credentials are a ticking time bomb. If not contained quickly, the attacker can use those credentials to move laterally across the entire domain.',
            incorrect: 'Focus on what the evidence tells you: 1 compromised endpoint + stolen admin credentials = high risk of escalation.'
          }
        },
        learningOutcome: 'Assess incident scope based on evidence and potential risk',
        consequence: {
          correct: { message: 'Accurate scope assessment — informs containment strategy', terminalOutput: ['[SCOPE] Confirmed: 1 endpoint, 3 credentials at risk', '[SCOPE] Risk: Domain-wide if admin hashes are cracked', '[SCOPE] Recommendation: Immediate containment required'] },
          incorrect: { message: 'Scope misjudged — containment strategy may be wrong', riskScoreChange: 10 }
        }
      },

      // ═══════════════════════════════════════════════
      // STAGE 4: CONTAINMENT (Stop the Bleeding)
      // ═══════════════════════════════════════════════
      {
        id: 9,
        phase: 'concept',
        title: 'IRP Stage 4: CONTAINMENT — Stop the Bleeding',
        instruction: 'Analysis is complete. The SOC Manager authorizes **containment actions**. The goal: **prevent further damage without destroying evidence**.\n\nContainment has two phases:\n\n🔒 **Short-term Containment** (immediate)\n→ Isolate the threat NOW\n→ Preserve evidence\n→ Prevent lateral movement\n\n🏗️ **Long-term Containment** (sustained)\n→ Apply temporary fixes\n→ Keep business running\n→ Prepare for eradication\n\n⚠️ **Critical Rule**: Every containment action must be **documented with timestamp and justification**. Actions without authorization can cause more damage than the attack itself.',
        learningOutcome: 'Understand the two phases of containment and the importance of authorized, documented actions',
        terminalOutput: [
          '[CONTAIN] ═══════════════════════════════════════',
          '[CONTAIN] SOC Manager Authorization: GRANTED',
          '[CONTAIN] Incident Commander: Rajesh Menon',
          '[CONTAIN] Time: 10:22 IST',
          '[CONTAIN] Objective: Isolate threat, preserve evidence',
          '[CONTAIN] ═══════════════════════════════════════'
        ]
      },
      {
        id: 10,
        phase: 'hands_on',
        title: 'Short-term Containment Actions',
        instruction: 'The SOC Manager says: "We need to contain this NOW. What\'s the FIRST action?"\n\nOptions to consider:\n• The CFO is currently in a board meeting\n• The C2 beacon is active — attacker has live access\n• 3 credential sets are compromised\n• The CFO\'s endpoint has evidence we need\n\nWhat is the most critical first containment action?',
        validation: {
          type: 'select',
          options: [
            { id: 'isolate', label: 'Network-isolate WS-EXEC-007 via EDR (keeps endpoint on for forensics)', isCorrect: true },
            { id: 'shutdown', label: 'Shut down WS-EXEC-007 completely', isCorrect: false, feedback: 'Shutdown destroys volatile memory evidence (RAM, active connections, running processes). Network isolation is better — it cuts the attacker off while preserving evidence.' },
            { id: 'reset_pw', label: 'Reset the CFO\'s password first', isCorrect: false, feedback: 'Password reset is important but the C2 beacon gives the attacker access RIGHT NOW. Cut the network first, then handle credentials.' },
            { id: 'block_ip', label: 'Block 185.220.101.45 at the firewall', isCorrect: false, feedback: 'Blocking one IP doesn\'t stop a sophisticated attacker — they have multiple C2 servers. Isolating the endpoint is more effective.' }
          ],
          feedback: {
            correct: 'Perfect! EDR network isolation cuts the C2 connection immediately while keeping the endpoint powered on for forensic analysis. The attacker loses access, and you preserve all volatile evidence.',
            incorrect: 'Think about: What stops the attacker RIGHT NOW while preserving the most evidence?'
          }
        },
        learningOutcome: 'Execute the correct first containment action to stop an active attack',
        consequence: {
          correct: { 
            message: 'Endpoint isolated — C2 connection severed', 
            terminalOutput: [
              '[EDR] Executing network isolation on WS-EXEC-007...',
              '[EDR] ✅ Network adapter disabled (except EDR management channel)',
              '[EDR] ✅ C2 beacon to 185.220.101.45 — CONNECTION TERMINATED',
              '[EDR] ✅ Endpoint remains powered on — forensic state preserved',
              '[EDR] ✅ All processes frozen for analysis',
              '[CONTAIN] Short-term containment: ACTIVE',
              '[CONTAIN] Time to contain: 35 minutes from detection'
            ] 
          },
          incorrect: { message: 'Suboptimal containment — evidence may be lost', riskScoreChange: 15 }
        }
      },
      {
        id: 11,
        phase: 'hands_on',
        title: 'Credential Containment',
        instruction: 'The endpoint is isolated. But the attacker already stole 3 credential sets:\n\n```\nCOMPROMISED CREDENTIALS:\n├─ cfisher (CFO) — Domain user + VPN + Email\n├─ svc_backup (Service Account) — Backup admin rights\n└─ admin_deploy (Cached) — Software deployment admin\n```\n\nWhat must happen with these accounts IMMEDIATELY?',
        validation: {
          type: 'select',
          options: [
            { id: 'reset_all', label: 'Force password reset on ALL 3 accounts + revoke active sessions + disable service accounts temporarily', isCorrect: true },
            { id: 'reset_cfo', label: 'Reset only the CFO account — it was the primary target', isCorrect: false, feedback: 'ALL compromised credentials must be reset. The service and admin accounts are actually more dangerous if left active.' },
            { id: 'mfa', label: 'Add MFA to all 3 accounts instead of resetting passwords', isCorrect: false, feedback: 'MFA is good long-term but doesn\'t invalidate already-stolen hashes. Reset passwords FIRST, then add MFA.' },
            { id: 'monitor', label: 'Monitor the accounts for suspicious usage instead of resetting', isCorrect: false, feedback: 'Monitoring stolen credentials is like watching a burglar who has your house keys. Reset them immediately.' }
          ],
          feedback: {
            correct: 'Correct! All 3 accounts get: forced password reset, active session revocation, and service accounts are temporarily disabled. The attacker\'s stolen credentials are now useless.',
            incorrect: 'Compromised credentials must be neutralized immediately — every minute they\'re active, the attacker can use them.'
          }
        },
        learningOutcome: 'Perform credential containment for all compromised accounts',
        consequence: {
          correct: { 
            message: 'All compromised credentials neutralized', 
            terminalOutput: [
              '[IAM] Force reset: cfisher — ✅ Password changed, sessions revoked',
              '[IAM] Force reset: svc_backup — ✅ Account disabled pending review',
              '[IAM] Force reset: admin_deploy — ✅ Password changed, sessions revoked',
              '[IAM] Active Directory: Kerberos tickets invalidated',
              '[CONTAIN] Credential containment: COMPLETE'
            ] 
          },
          incorrect: { message: 'Partial credential containment — lateral movement risk remains', riskScoreChange: 20 }
        }
      },

      // ═══════════════════════════════════════════════
      // STAGE 5: RESOLUTION (Eradicate & Recover)
      // ═══════════════════════════════════════════════
      {
        id: 12,
        phase: 'concept',
        title: 'IRP Stage 5: RESOLUTION — Eradicate & Recover',
        instruction: 'With the threat contained, the IR team moves to **eradication** and **recovery**:\n\n🔥 **Eradication** — Remove ALL traces of the attacker:\n• Delete malware/payloads\n• Remove persistence mechanisms\n• Clean compromised systems\n• Block all known IOCs\n\n♻️ **Recovery** — Restore normal operations:\n• Rebuild compromised systems from clean images\n• Restore data from verified backups\n• Gradual reconnection with monitoring\n• Validate system integrity\n\n⚠️ Recovery is NOT "plug it back in." Each restored system must be verified clean before reconnection.',
        learningOutcome: 'Understand the eradication and recovery phases of incident resolution',
        terminalOutput: [
          '[RESOLVE] Entering Resolution Phase',
          '[RESOLVE] Eradication checklist:',
          '[RESOLVE]   □ Remove scheduled task "WindowsUpdateCheck"',
          '[RESOLVE]   □ Delete stage-2 payload from disk',
          '[RESOLVE]   □ Block C2 infrastructure (IPs, domains)',
          '[RESOLVE]   □ Scan all endpoints for IOC matches',
          '[RESOLVE] Recovery checklist:',
          '[RESOLVE]   □ Reimage WS-EXEC-007 from golden image',
          '[RESOLVE]   □ Restore CFO data from backup (pre-09:41)',
          '[RESOLVE]   □ Validate AD integrity',
          '[RESOLVE]   □ Monitor for reinfection (72-hour window)'
        ]
      },
      {
        id: 13,
        phase: 'hands_on',
        title: 'Eradication Verification',
        instruction: 'The IR team has removed the malware and persistence mechanisms. Before reconnecting the rebuilt endpoint, what MUST you verify?\n\n```\nERADICATION REPORT:\n├─ Scheduled task "WindowsUpdateCheck" — REMOVED ✅\n├─ Payload C:\\Users\\cfisher\\AppData\\Local\\Temp\\svchost.exe — DELETED ✅\n├─ C2 IPs blocked at firewall — 185.220.101.45, 91.234.99.12 ✅\n├─ Cobalt Strike beacon — Process terminated ✅\n└─ Enterprise-wide IOC scan — 0 additional matches ✅\n```\n\nWhat additional verification is needed before declaring eradication complete?',
        validation: {
          type: 'select',
          options: [
            { id: 'ad_check', label: 'Check Active Directory for unauthorized changes (new accounts, group modifications, GPO changes)', isCorrect: true },
            { id: 'done', label: 'Eradication is already complete — the checklist is all green', isCorrect: false, feedback: 'The attacker had admin credentials and attempted DC access. You MUST check AD for hidden backdoors (new admin accounts, modified GPOs, golden ticket materials).' },
            { id: 'email', label: 'Scan all employee emails for the phishing message', isCorrect: false, feedback: 'Good idea for prevention but not the immediate eradication priority. AD integrity is more critical — it controls the entire domain.' },
            { id: 'backup', label: 'Restore all systems from last week\'s backup', isCorrect: false, feedback: 'Wholesale restore is overkill and destroys a week of work. Only compromised systems need restoration.' }
          ],
          feedback: {
            correct: 'Critical check! Sophisticated attackers create hidden AD backdoors: rogue admin accounts, modified group policies, delegated permissions, or Kerberos Golden Tickets. Always verify AD integrity after credential compromise.',
            incorrect: 'When admin credentials are compromised, Active Directory is the highest-priority verification target.'
          }
        },
        learningOutcome: 'Verify eradication completeness by checking for hidden persistence in Active Directory',
        consequence: {
          correct: { 
            message: 'AD integrity verified — no unauthorized changes detected', 
            terminalOutput: [
              '[AD] Scanning Active Directory for unauthorized changes...',
              '[AD] New accounts (last 24h): 0 ✅',
              '[AD] Group membership changes: 0 ✅',
              '[AD] GPO modifications: 0 ✅',
              '[AD] Kerberos ticket integrity: VALID ✅',
              '[AD] Service principal names: No anomalies ✅',
              '[RESOLVE] Eradication: VERIFIED COMPLETE'
            ] 
          },
          incorrect: { message: 'Missed AD verification — potential hidden backdoor', riskScoreChange: 20 }
        }
      },

      // ═══════════════════════════════════════════════
      // STAGE 6: REPORTING (Documentation & Compliance)
      // ═══════════════════════════════════════════════
      {
        id: 14,
        phase: 'concept',
        title: 'IRP Stage 6: REPORTING — Documentation & Compliance',
        instruction: 'The incident is resolved. Now comes **reporting** — arguably the most undervalued but critically important stage.\n\nReporting serves multiple purposes:\n\n📋 **Internal Documentation** — What happened, what we did, what we learned\n📊 **Management Briefing** — Executive summary for leadership\n⚖️ **Regulatory Compliance** — Mandatory notifications\n🔍 **Forensic Record** — Legal evidence preservation\n📈 **Metrics** — MTTD, MTTR, effectiveness measurement\n\n**Indian Regulatory Requirements:**\n• CERT-In: Mandatory reporting within **6 hours** of detection\n• DPDP Act: Breach notification to Data Protection Board within **72 hours**\n• If financial data: RBI notification requirements apply\n• If listed company: SEBI disclosure obligations',
        learningOutcome: 'Understand the reporting obligations and documentation requirements after an incident',
        terminalOutput: [
          '[REPORT] ═══════════════════════════════════════════',
          '[REPORT] INCIDENT REPORT — INC-2025-0315-001',
          '[REPORT] ═══════════════════════════════════════════',
          '[REPORT] Incident Type: Targeted Phishing → Credential Theft',
          '[REPORT] Severity: HIGH (P1)',
          '[REPORT] Duration: 09:41 – 11:30 IST (1h 49min)',
          '[REPORT] MTTD: 9 minutes | MTTR: 1 hour 43 minutes',
          '[REPORT] Systems affected: 1 endpoint',
          '[REPORT] Data exposed: Credential hashes (~12KB)',
          '[REPORT] Business impact: CFO workstation offline 4 hours',
          '[REPORT] ═══════════════════════════════════════════'
        ]
      },
      {
        id: 15,
        phase: 'hands_on',
        title: 'Regulatory Reporting Decision',
        instruction: 'The incident is resolved at 11:30 IST. Detection was at 09:47 IST.\n\nRegulatory clock:\n• CERT-In 6-hour deadline: **15:47 IST today**\n• DPDP 72-hour deadline: March 18, 09:47 IST\n\nThe Legal team asks: "Do we need to report to CERT-In? The attacker only got credential hashes, no customer data was accessed."\n\nWhat is the correct answer?',
        validation: {
          type: 'select',
          options: [
            { id: 'yes_mandatory', label: 'YES — CERT-In reporting is MANDATORY for any targeted cyber attack, regardless of data accessed', isCorrect: true },
            { id: 'no_data', label: 'NO — No customer data was breached, so no reporting needed', isCorrect: false, feedback: 'CERT-In mandates reporting of cyber incidents including targeted attacks, unauthorized access, and malware. Data breach is not the only trigger.' },
            { id: 'optional', label: 'OPTIONAL — Report only if the board decides to', isCorrect: false, feedback: 'CERT-In reporting is a legal obligation, not a business decision. Non-compliance carries penalties.' },
            { id: 'later', label: 'YES but we have 30 days to report', isCorrect: false, feedback: 'CERT-In requires reporting within 6 HOURS, not 30 days. This is one of the tightest reporting windows globally.' }
          ],
          feedback: {
            correct: 'Correct! Under CERT-In\'s April 2022 directive, targeted intrusion incidents, unauthorized access, and malware attacks must be reported within 6 hours — regardless of whether customer data was accessed. Non-compliance can result in penalties.',
            incorrect: 'CERT-In\'s reporting mandate covers a broad range of cyber incidents, not just data breaches. The 6-hour clock is ticking.'
          }
        },
        learningOutcome: 'Apply Indian regulatory reporting requirements to a real incident scenario',
        consequence: {
          correct: { 
            message: 'CERT-In report filed within deadline', 
            terminalOutput: [
              '[LEGAL] CERT-In report prepared: INC-2025-0315-001',
              '[LEGAL] Submission time: 12:15 IST (3h 28min before deadline) ✅',
              '[LEGAL] Report includes: Attack vector, IOCs, containment actions',
              '[LEGAL] DPDP assessment: No personal data accessed — notification not required',
              '[COMPLIANCE] All regulatory obligations met ✅'
            ] 
          },
          incorrect: { message: 'CERT-In reporting deadline missed — regulatory penalty risk', riskScoreChange: 25 }
        }
      },

      // ═══════════════════════════════════════════════
      // STAGE 7: ROOT CAUSE ANALYSIS (Learn & Prevent)
      // ═══════════════════════════════════════════════
      {
        id: 16,
        phase: 'concept',
        title: 'IRP Stage 7: ROOT CAUSE ANALYSIS — Learn & Prevent',
        instruction: 'The final and most valuable stage of the IRP is **Root Cause Analysis (RCA)**. This is where the team asks: "Why did this happen, and how do we prevent it from happening again?"\n\nRCA is NOT about blame. It\'s about **systemic improvement**.\n\n```\nRCA FRAMEWORK — 5 WHYS ANALYSIS:\n\n❓ WHY did the CFO\'s workstation get compromised?\n  → Because a phishing email with a malicious macro was opened.\n\n❓ WHY did the phishing email reach the CFO?\n  → Because the email gateway didn\'t detect the typosquat domain.\n\n❓ WHY didn\'t the email gateway detect it?\n  → Because the typosquat domain was newly registered (< 24h old).\n\n❓ WHY could the macro execute?\n  → Because macros were enabled for "trusted" document types.\n\n❓ WHY were macros enabled?\n  → Because the Finance team requested an exception for vendor invoices.\n```\n\n**Root Cause**: Macro execution policy exception + insufficient email filtering for newly registered domains.',
        learningOutcome: 'Apply the 5 Whys technique to identify the root cause of a security incident',
        terminalOutput: [
          '[RCA] ═══════════════════════════════════════════',
          '[RCA] ROOT CAUSE ANALYSIS — INC-2025-0315-001',
          '[RCA] ═══════════════════════════════════════════',
          '[RCA] Method: 5 Whys + Fishbone Diagram',
          '[RCA] Primary Root Cause: Macro exception policy',
          '[RCA] Contributing Factor: Email gateway configuration',
          '[RCA] Contributing Factor: No phishing simulation training for executives',
          '[RCA] Contributing Factor: EDR offline on target endpoint (6h gap)',
          '[RCA] ═══════════════════════════════════════════'
        ]
      },
      {
        id: 17,
        phase: 'hands_on',
        title: 'Remediation Recommendations',
        instruction: 'Based on the RCA, which remediation action addresses the ROOT CAUSE (not just symptoms)?\n\nOptions:\n```\nA. Block the specific C2 IP at the firewall\nB. Revoke ALL macro exceptions and implement a controlled allowlist with signed macros only\nC. Send a company-wide email warning about phishing\nD. Install a new SIEM with better correlation rules\n```',
        validation: {
          type: 'select',
          options: [
            { id: 'macros', label: 'B — Revoke macro exceptions + implement signed-macro-only allowlist', isCorrect: true },
            { id: 'block_ip', label: 'A — Block the C2 IP address', isCorrect: false, feedback: 'Blocking one IP is symptom treatment. The attacker will use a different IP next time. The ROOT cause was the macro execution policy.' },
            { id: 'email_warn', label: 'C — Company-wide phishing warning email', isCorrect: false, feedback: 'Awareness helps but doesn\'t prevent execution. People will always click. The technical control (macro policy) is the root cause fix.' },
            { id: 'new_siem', label: 'D — New SIEM with better rules', isCorrect: false, feedback: 'The SIEM actually detected the attack in 9 minutes! Detection worked. The problem was that the attack was able to execute in the first place.' }
          ],
          feedback: {
            correct: 'Excellent! The root cause was the macro exception that allowed malicious code to execute. By requiring signed macros only, you eliminate the primary attack vector while still allowing legitimate business macros from verified publishers.',
            incorrect: 'RCA fixes must address WHY the incident happened, not just WHAT happened. The macro policy exception was the root cause.'
          }
        },
        learningOutcome: 'Distinguish between root cause fixes and symptom treatments',
        consequence: {
          correct: { 
            message: 'Root cause remediation plan approved', 
            terminalOutput: [
              '[RCA] Remediation Plan Approved:',
              '[RCA] 1. Revoke all macro exceptions (Immediate)',
              '[RCA] 2. Implement signed-macro-only policy (1 week)',
              '[RCA] 3. Add newly-registered-domain blocking to email gateway (3 days)',
              '[RCA] 4. Executive phishing simulation program (2 weeks)',
              '[RCA] 5. EDR health monitoring alert for offline agents > 1 hour (1 day)',
              '[RCA] Owner: CISO | Review: 30 days'
            ] 
          },
          incorrect: { message: 'Symptom-level fix — root cause remains', riskScoreChange: 10 }
        }
      },

      // ═══════════════════════════════════════════════
      // INTERPRETATION & TAKEAWAY
      // ═══════════════════════════════════════════════
      {
        id: 18,
        phase: 'interpret',
        title: 'IRP Lifecycle Summary',
        instruction: 'You\'ve now walked through all 7 stages of the Incident Response Process:\n\n```\n╔══════════════════════════════════════════════════════════╗\n║           INCIDENT RESPONSE PROCESS — 7 STAGES          ║\n╠════════╦═════════════════════════╦═══════════════════════╣\n║ Stage  ║ Activity                ║ Your Performance      ║\n╠════════╬═════════════════════════╬═══════════════════════╣\n║ 1️⃣     ║ MONITORING              ║ Health check → anomaly║\n║ 2️⃣     ║ DETECTION               ║ 9-min MTTD ✅          ║\n║ 3️⃣     ║ ANALYSIS                ║ Scope + timeline ✅    ║\n║ 4️⃣     ║ CONTAINMENT             ║ Isolate + credentials ║\n║ 5️⃣     ║ RESOLUTION              ║ Eradicate + verify ✅  ║\n║ 6️⃣     ║ REPORTING               ║ CERT-In compliant ✅   ║\n║ 7️⃣     ║ ROOT CAUSE ANALYSIS     ║ Macro policy fix ✅    ║\n╚════════╩═════════════════════════╩═══════════════════════╝\n```\n\nThis is the heartbeat of every SOC. Every incident — from a phishing email to a nation-state attack — follows this lifecycle.',
        learningOutcome: 'Internalize the complete 7-stage IRP lifecycle',
        terminalOutput: [
          '[IRP] ═══════════════════════════════════════════',
          '[IRP] INCIDENT METRICS SUMMARY',
          '[IRP] ═══════════════════════════════════════════',
          '[IRP] MTTD (Mean Time to Detect):   9 minutes',
          '[IRP] MTTR (Mean Time to Respond):   1h 43min',
          '[IRP] Containment Time:              35 minutes',
          '[IRP] Total Resolution:              1h 49min',
          '[IRP] Evidence Artifacts Collected:   12',
          '[IRP] Regulatory Deadlines Met:       2/2',
          '[IRP] Root Causes Identified:         2',
          '[IRP] Remediation Actions:            5',
          '[IRP] ═══════════════════════════════════════════'
        ]
      },
      {
        id: 19,
        phase: 'takeaway',
        title: 'Lab Complete — IRP Lifecycle Mastery',
        instruction: '🏆 **Congratulations!** You\'ve completed the full Incident Response Process lifecycle.\n\n**KEY TAKEAWAYS:**\n\n✅ **Monitoring** is continuous — it never stops\n✅ **Detection** relies on correlation — single events aren\'t enough\n✅ **Analysis** reconstructs the full attack story\n✅ **Containment** prioritizes stopping the attacker while preserving evidence\n✅ **Resolution** requires verification — "clean" must be proven\n✅ **Reporting** is a legal obligation, not optional\n✅ **RCA** prevents recurrence by fixing root causes, not symptoms\n\n**Remember**: Every stage feeds the next. Skip one, and the entire process breaks down. This is why SOC teams train on the complete lifecycle — not individual tools.\n\n🎯 **Next**: Apply these stages in real-time scenarios across Modules 2-19.',
        learningOutcome: 'Demonstrate end-to-end understanding of the Incident Response Process',
        terminalOutput: [
          '╔═══════════════════════════════════════════════════╗',
          '║  🏆 LAB COMPLETE: IRP LIFECYCLE MASTERY           ║',
          '╠═══════════════════════════════════════════════════╣',
          '║  You walked through all 7 IRP stages              ║',
          '║  You made containment decisions under pressure     ║',
          '║  You met regulatory compliance deadlines           ║',
          '║  You identified root causes, not just symptoms     ║',
          '║                                                    ║',
          '║  Achievement: Incident Response Foundation 🛡️      ║',
          '╚═══════════════════════════════════════════════════╝'
        ]
      }
    ]
  }
];
