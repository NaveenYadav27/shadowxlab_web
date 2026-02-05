// Complete concept definitions for all 19 modules
// Each topic gets a proper explanation, key points, and visual examples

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
  ]
};

export const getConceptDefinition = (moduleId: number, topic: string): ConceptDefinition | undefined => {
  const moduleConcepts = conceptDefinitions[moduleId];
  if (!moduleConcepts) return undefined;
  return moduleConcepts.find(c => c.topic === topic);
};
