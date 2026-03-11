// ============================================================================
// Teaching Scripts — Elite SOC L1 Module Delivery Scripts (Modules 1–19)
// Admin/Root Super-Admin only. Structured for live classroom & virtual delivery.
// ============================================================================

export interface TeachingSection {
  title: string;
  type: 'opener' | 'concept' | 'demo' | 'activity' | 'discussion' | 'checkpoint' | 'transition' | 'closer';
  duration: string;
  speakerNotes: string;
  keyPoints: string[];
  mentorTip?: string;
  visualCue?: string;
}

export interface TeachingScript {
  moduleId: number;
  moduleTitle: string;
  totalDuration: string;
  objective: string;
  audienceSetup: string;
  prerequisiteCheck: string;
  sections: TeachingSection[];
  closingChallenge: string;
  transitionToNext: string;
}

export const teachingScripts: TeachingScript[] = [
  {
    moduleId: 1,
    moduleTitle: "Enterprise Context & SOC Mission",
    totalDuration: "6 hours",
    objective: "Students must leave understanding WHY the SOC exists — not what tools it uses, but what business value it protects.",
    audienceSetup: "Ask: 'If your company lost access to all systems for 24 hours, what would the financial damage be?' Let them guess. Most will underestimate by 10x.",
    prerequisiteCheck: "No technical prerequisites. This is Day 1. But verify students understand basic corporate structure (departments, revenue model).",
    sections: [
      {
        title: "The $4.45 Million Question",
        type: "opener",
        duration: "20 min",
        speakerNotes: "Open with IBM's Cost of a Data Breach 2023 report. The average breach costs $4.45M. But don't just state it — break it down: detection costs, escalation costs, notification costs, lost business. Ask students which cost category they think is largest. Most will say 'fixing the breach.' The answer is lost business — customers leave. This frames the entire module: SOC exists to protect business continuity, not just systems.",
        keyPoints: [
          "Average breach cost: $4.45M globally, rising every year",
          "Lost business accounts for 40%+ of total breach cost",
          "SOC's primary mission: reduce dwell time to minimize business impact",
          "Every minute of delayed detection = exponential cost increase"
        ],
        mentorTip: "Don't rush this. Let the financial reality sink in. Students who understand the business stakes make better triage decisions later.",
        visualCue: "Show Business Impact Console — demonstrate real-time cost calculator"
      },
      {
        title: "What Are We Actually Protecting?",
        type: "concept",
        duration: "40 min",
        speakerNotes: "Transition from 'why SOC exists' to 'what specifically are we defending.' Walk through the Enterprise Asset Inventory simulator. Show how assets are classified by business criticality — not technical importance. A marketing laptop might be low-criticality, but the same laptop belonging to the CFO with access to financial systems is high-criticality. Context changes everything.",
        keyPoints: [
          "Assets are classified by business impact, not technical specs",
          "Data classification: Public → Internal → Confidential → Restricted",
          "Crown jewels: the 3-5 systems whose compromise would halt business",
          "Asset ownership: every critical system has a business owner"
        ],
        visualCue: "Open Enterprise Asset Inventory — filter by criticality levels"
      },
      {
        title: "Map the Enterprise — Live Exercise",
        type: "activity",
        duration: "45 min",
        speakerNotes: "Have students use the Asset Inventory simulator to map a fictional enterprise. They must identify: (1) Crown jewel systems, (2) Data classification for each, (3) Business owner for critical assets. Debrief by asking: 'If you received an alert on [specific asset], who would you escalate to and why?' Students who can't answer this aren't ready for Module 2.",
        keyPoints: [
          "Identify all asset types: endpoints, servers, network devices, cloud",
          "Assign criticality based on business function, not technical role",
          "Map data flows between critical systems",
          "Document asset ownership for escalation routing"
        ],
        mentorTip: "Walk around during the exercise. Students who skip data classification are thinking like technicians, not analysts."
      },
      {
        title: "The SOC Hierarchy — Who Does What",
        type: "concept",
        duration: "35 min",
        speakerNotes: "Explain SOC tiers NOT as job titles but as decision authority levels. L1 doesn't mean 'junior' — it means 'first responder with triage authority.' L2 doesn't mean 'senior' — it means 'investigator with containment authority.' Frame each tier by what decisions they can make, not what tools they use.",
        keyPoints: [
          "L1: Triage authority — validate, classify, escalate or close",
          "L2: Investigation authority — deep dive, contain, correlate",
          "L3: Hunt & architect authority — proactive detection, rule creation",
          "IR: Incident command authority — cross-team coordination",
          "SOC Manager: Strategic authority — SLA, budget, staffing"
        ],
        visualCue: "Show SOC Role Simulator — demonstrate decision boundaries per tier"
      },
      {
        title: "SOC vs NOC vs IT Support — The Jurisdiction Problem",
        type: "discussion",
        duration: "30 min",
        speakerNotes: "This is where confusion lives in real enterprises. Present three scenarios: (1) Server is slow — whose problem? (2) User reports suspicious email — whose problem? (3) Firewall blocks legitimate traffic — whose problem? Let students debate. The answers aren't always clear-cut, and that ambiguity is the point. In production, wrong routing wastes critical response time.",
        keyPoints: [
          "SOC: security events, threat detection, incident response",
          "NOC: availability, performance, uptime monitoring",
          "IT Support: user issues, access requests, service delivery",
          "Grey zones exist — mature organizations define escalation matrices"
        ],
        mentorTip: "Let the debate get slightly uncomfortable. Real SOC analysts face this ambiguity daily."
      },
      {
        title: "Governance Drives Priority — Not Severity",
        type: "concept",
        duration: "25 min",
        speakerNotes: "Introduce the concept that compliance obligations shape which alerts get priority. A medium-severity alert on a PCI-DSS scope system might require faster response than a high-severity alert on a non-regulated asset. Show how CERT-In's 6-hour reporting mandate changes the SOC's urgency calculation for certain incident types.",
        keyPoints: [
          "Regulatory frameworks define minimum response timelines",
          "CERT-In 2022: 6-hour mandatory reporting for certain incidents",
          "PCI-DSS: cardholder data incidents have specific handling requirements",
          "DPDP Act: personal data breaches trigger notification obligations"
        ]
      },
      {
        title: "Shift Accountability Model",
        type: "concept",
        duration: "20 min",
        speakerNotes: "SOC operates 24/7. That means shift handovers are where incidents get lost. Walk through a real handover scenario: Shift A detected anomalous DNS queries but didn't escalate. Shift B starts fresh with no context. The adversary now has 8 more hours. This is how breaches happen — not from missing tools, but from missing communication.",
        keyPoints: [
          "Shift handover is the highest-risk moment in SOC operations",
          "Every open investigation must be documented for the next shift",
          "Context loss during handover directly increases dwell time",
          "Handover checklist: open alerts, pending escalations, ongoing investigations"
        ]
      },
      {
        title: "Alert Routing Challenge",
        type: "activity",
        duration: "35 min",
        speakerNotes: "Present 10 alerts with varying severity, asset criticality, and compliance implications. Students must route each to the correct SOC tier and justify their decision. Grade not on correctness alone but on reasoning quality. An analyst who routes correctly but can't explain why hasn't learned.",
        keyPoints: [
          "Route alerts based on: severity + asset criticality + compliance impact",
          "Document routing rationale — 'why this tier' is as important as 'which tier'",
          "Identify alerts that require cross-team coordination",
          "Flag alerts with regulatory reporting obligations"
        ]
      },
      {
        title: "Module 1 Checkpoint",
        type: "checkpoint",
        duration: "15 min",
        speakerNotes: "Ask three validation questions: (1) What is the SOC's primary business mission? (2) How do you determine asset criticality? (3) When would a medium-severity alert take priority over a high-severity alert? Students who can answer all three with context-aware reasoning are ready for Module 2.",
        keyPoints: [
          "SOC mission: minimize business impact through rapid detection and response",
          "Asset criticality: determined by business function and data classification",
          "Priority override: compliance obligations can elevate medium alerts above high"
        ]
      },
      {
        title: "Bridge to Module 2",
        type: "transition",
        duration: "5 min",
        speakerNotes: "Close with: 'You now understand WHAT you're protecting and WHY. Starting Module 2, you'll learn to identify the actual systems — endpoints, servers, operating systems — that generate the alerts you'll be triaging. If you can't identify the asset, you can't validate the alert.'",
        keyPoints: [
          "Module 2 builds directly on asset awareness from Module 1",
          "Focus shifts from business context to technical asset identification"
        ]
      }
    ],
    closingChallenge: "Before Module 2, write a one-paragraph explanation of what your fictional enterprise's crown jewels are and why an attacker would target them. Think like the adversary.",
    transitionToNext: "Module 2: Infrastructure & Asset Identification — from business context to technical systems."
  },
  {
    moduleId: 2,
    moduleTitle: "Infrastructure & Asset Identification",
    totalDuration: "5 hours",
    objective: "Students must be able to identify ANY asset from alert metadata — OS, type, role, expected processes — without asking someone else.",
    audienceSetup: "Show an alert with source IP, hostname, and process name. Ask: 'What can you tell me about this machine from just this data?' Most students will say 'nothing.' By end of module, they'll extract 5+ data points.",
    prerequisiteCheck: "Module 1 completed. Students understand asset criticality and business context.",
    sections: [
      {
        title: "The Blind Analyst Problem",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Share a real-world scenario: An L1 analyst receives an alert about suspicious process execution on a server. They escalate it as critical. The L2 investigator discovers the 'suspicious process' is a scheduled backup job that runs every night. The L1 couldn't identify the asset or its expected behavior. This wastes investigation hours and erodes trust. The lesson: you MUST know your infrastructure.",
        keyPoints: [
          "False escalations waste L2/L3 investigation capacity",
          "Knowing expected behavior is as important as detecting anomalies",
          "Asset identification is the first step of every triage decision",
          "An analyst who can't identify assets will always over-escalate"
        ],
        mentorTip: "This scenario should sting a little. Good — that discomfort creates learning motivation."
      },
      {
        title: "Endpoint Taxonomy",
        type: "concept",
        duration: "35 min",
        speakerNotes: "Walk through every endpoint type students will encounter in alerts: workstations, servers (web, DB, mail, file, DNS, DC), mobile devices, IoT, virtual machines, containers. For each type, explain: what it does, what processes are normal, what alerts it typically generates, and why it matters to the business.",
        keyPoints: [
          "Workstations: user-facing, high phishing exposure, normal user processes",
          "Servers: service-oriented, process stability expected, anomalies are significant",
          "Domain Controllers: authentication hub — alerts here are always high priority",
          "Cloud instances: ephemeral, auto-scaling — different baseline expectations"
        ],
        visualCue: "Use Asset Inventory Console — filter by endpoint type and show expected services"
      },
      {
        title: "OS Fingerprinting from Alert Data",
        type: "concept",
        duration: "30 min",
        speakerNotes: "Teach students to identify operating systems from alert metadata: hostname patterns (WIN-xxx vs ip-xxx-xxx), process names (svchost.exe = Windows, systemd = Linux), log formats, and service ports. This isn't forensics — it's triage speed. Knowing the OS in 5 seconds tells you which investigation path to follow.",
        keyPoints: [
          "Windows indicators: svchost.exe, lsass.exe, .exe extensions, Event Log format",
          "Linux indicators: systemd, cron, bash, syslog format",
          "Hostname conventions reveal OS and function",
          "Port usage patterns differ between Windows and Linux services"
        ]
      },
      {
        title: "Process Baseline Lab",
        type: "activity",
        duration: "50 min",
        speakerNotes: "Students use the OS Comparison Lab to establish baselines. For Windows: document the 10 processes that should ALWAYS be running on a standard workstation and a domain controller. For Linux: document expected services on a web server vs database server. Then present 'mystery processes' — students must determine if each is normal or suspicious based on their baselines.",
        keyPoints: [
          "Every OS has a predictable set of core processes",
          "Suspicious = unexpected process in expected context",
          "Process parent-child relationships reveal legitimacy",
          "Same process on different asset types may have different legitimacy"
        ],
        mentorTip: "This exercise builds the muscle memory analysts need for rapid triage. Don't skip it."
      },
      {
        title: "CMDB and Alert Enrichment",
        type: "concept",
        duration: "25 min",
        speakerNotes: "Explain how asset inventory (CMDB) enriches alert context. When an alert fires, the analyst should immediately query: What is this asset? Who owns it? What should be running on it? Is it in scope for compliance? Show how this 30-second enrichment step prevents 30-minute investigations into false positives.",
        keyPoints: [
          "CMDB provides asset context that raw alerts lack",
          "Enrichment query: type, owner, expected services, compliance scope",
          "30 seconds of enrichment saves 30 minutes of investigation",
          "Missing CMDB data = higher investigation time and error rate"
        ]
      },
      {
        title: "Alert-to-Asset Mapping Challenge",
        type: "activity",
        duration: "40 min",
        speakerNotes: "Present 8 alerts with only raw metadata (IP, hostname, process, port). Students must identify: asset type, OS, expected function, business criticality, and whether the alert behavior is expected or anomalous. Grade on speed AND accuracy — in production, this takes seconds, not minutes.",
        keyPoints: [
          "Extract asset identity from: hostname, IP, process, port data",
          "Cross-reference against known baselines",
          "Determine expected vs anomalous behavior",
          "Speed matters — this step should take under 30 seconds per alert"
        ]
      },
      {
        title: "Module 2 Checkpoint",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "Rapid-fire: Show 5 alert snippets. For each, students have 30 seconds to identify: asset type, OS, whether the process is expected. If they can't do this quickly, they'll bottleneck in Module 7 when endpoint logs multiply.",
        keyPoints: [
          "Asset identification must become automatic, not deliberate",
          "Speed + accuracy = triage readiness",
          "This skill compounds through every subsequent module"
        ]
      },
      {
        title: "Bridge to Module 3",
        type: "transition",
        duration: "5 min",
        speakerNotes: "You now know the endpoints. Module 3 teaches you the network that connects them. An endpoint alert tells you WHAT happened. Network context tells you WHERE it came from and WHERE it's going.",
        keyPoints: [
          "Endpoint context + network context = complete alert picture",
          "Module 3 adds the 'where' dimension to asset-based triage"
        ]
      }
    ],
    closingChallenge: "Create a one-page 'Asset Quick Reference' for a fictional enterprise: list 5 critical servers, their OS, expected processes, and business function.",
    transitionToNext: "Module 3: Network Monitoring Foundations — adding network context to asset identification."
  },
  {
    moduleId: 3,
    moduleTitle: "Network Monitoring Foundations",
    totalDuration: "6 hours",
    objective: "Students must read network traffic like a story — understanding who is talking to whom, whether that conversation is expected, and what it means for security.",
    audienceSetup: "Display a packet capture summary showing 50 connections. Ask: 'Which of these is suspicious?' Without training, it all looks the same. That's the problem we're solving.",
    prerequisiteCheck: "Modules 1-2 completed. Students can identify assets and their expected behavior.",
    sections: [
      {
        title: "Traffic Is Communication — Read It Like a Conversation",
        type: "opener",
        duration: "20 min",
        speakerNotes: "Reframe network traffic: every packet is a conversation between two entities. Some conversations are expected (web server to database). Some are suspicious (workstation to unknown external IP at 3 AM). The analyst's job is to identify conversations that shouldn't be happening. Start with a simple analogy: if an employee who never travels suddenly books 5 international flights, that's anomalous. Same logic applies to network traffic.",
        keyPoints: [
          "Network traffic = conversations between assets",
          "Expected conversations have known patterns and schedules",
          "Anomalous conversations signal potential compromise or misconfiguration",
          "The analyst's job: identify conversations that shouldn't exist"
        ]
      },
      {
        title: "IP Addressing for SOC Context",
        type: "concept",
        duration: "30 min",
        speakerNotes: "Teach IP addressing NOT as networking theory but as SOC operational context. Internal ranges (10.x, 172.16-31.x, 192.168.x) vs external. Why internal-to-external traffic matters differently than internal-to-internal. How NAT complicates source identification. Geographic IP resolution for threat context.",
        keyPoints: [
          "RFC 1918 ranges: identify internal vs external immediately",
          "Internal → external: potential data exfiltration or C2",
          "Internal → internal: potential lateral movement",
          "External → internal: potential exploitation or scanning",
          "NAT: the real source may differ from the alert source"
        ]
      },
      {
        title: "Protocols That Matter — SOC-Relevant Only",
        type: "concept",
        duration: "35 min",
        speakerNotes: "Don't teach the full OSI model. Teach only what SOC analysts need: TCP (connection-oriented, most attack traffic), UDP (DNS, potential tunneling), HTTP/HTTPS (web traffic, C2 channels), DNS (resolution + tunneling + DGA), ICMP (ping sweeps, tunneling), SMB (lateral movement). For each protocol, explain: what normal looks like, what suspicious looks like.",
        keyPoints: [
          "DNS: most abused protocol — tunneling, DGA, C2 beaconing",
          "HTTP/HTTPS: legitimate traffic channel often used for C2",
          "SMB: internal protocol — external SMB is always suspicious",
          "ICMP: normal for diagnostics, suspicious at high volume or unusual sizes"
        ],
        visualCue: "Show Protocol Baseline Viewer with normal vs suspicious patterns"
      },
      {
        title: "Traffic Pattern Analysis Lab",
        type: "activity",
        duration: "50 min",
        speakerNotes: "Students analyze traffic flows in the Traffic Pattern Analyzer. Present 15 traffic summaries. For each: identify source/destination, determine if the communication is expected, classify as normal/suspicious/malicious, and explain reasoning. Include edge cases: legitimate but unusual (software update to new CDN), suspicious but explainable (developer testing external API).",
        keyPoints: [
          "Analyze direction, volume, frequency, and timing of traffic",
          "Consider time-of-day context: 3 AM traffic from user workstations is suspicious",
          "Volume anomalies: sudden large transfers may indicate exfiltration",
          "Frequency patterns: regular beaconing intervals suggest C2"
        ],
        mentorTip: "Include at least 3 'trick' scenarios where suspicious-looking traffic is legitimate. This builds analytical discipline."
      },
      {
        title: "Network Segmentation — Why Boundaries Matter",
        type: "concept",
        duration: "25 min",
        speakerNotes: "Explain segmentation as security architecture, not just networking. DMZ, internal zones, management networks. When traffic crosses zone boundaries unexpectedly, that's a high-priority alert. A database server in the data zone communicating directly to the internet bypassing the DMZ = immediate investigation.",
        keyPoints: [
          "DMZ: internet-facing services, expected external communication",
          "Internal zones: lateral communication within defined boundaries",
          "Management network: admin access only — any anomaly is critical",
          "Cross-zone traffic without justification = escalation trigger"
        ]
      },
      {
        title: "Port-Based Alert Validation",
        type: "concept",
        duration: "20 min",
        speakerNotes: "Teach port analysis as rapid triage technique. Standard ports (80, 443, 53, 22, 3389) have expected services. Non-standard port usage (HTTP on port 8443, SSH on port 2222) isn't always malicious but requires verification. High ports with regular beaconing = potential C2. Port scanning patterns = reconnaissance.",
        keyPoints: [
          "Standard ports: verify expected service is actually running",
          "Non-standard ports: not automatically malicious but require context",
          "Beaconing on unusual ports: strong C2 indicator",
          "Port scanning: sequential port access patterns = reconnaissance"
        ]
      },
      {
        title: "Multi-Source Correlation Exercise",
        type: "activity",
        duration: "40 min",
        speakerNotes: "Final exercise: present a scenario with endpoint alert + network traffic data. Students must correlate both sources to determine if the alert is a true or false positive. This bridges Modules 2 and 3 — asset context + network context = complete triage picture.",
        keyPoints: [
          "Endpoint alert alone: partial picture",
          "Network context: adds direction, destination, and volume",
          "Correlation: matching endpoint behavior to network communication",
          "Complete picture enables confident triage decisions"
        ]
      },
      {
        title: "Module 3 Checkpoint & Bridge",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "Present one alert with source IP, destination IP, port, protocol, and timestamp. Students must identify: (1) Is this internal or external? (2) Is this protocol expected for this asset? (3) Is the timing suspicious? (4) Should you escalate? Module 4 will add the threat and control framework behind these decisions.",
        keyPoints: [
          "Network analysis is a triage accelerator, not a separate skill",
          "Combined asset + network awareness enables rapid, accurate triage"
        ]
      }
    ],
    closingChallenge: "Draw a network diagram of the fictional enterprise from Module 1-2. Label expected traffic flows between critical systems. Circle any flow that, if anomalous, would require immediate escalation.",
    transitionToNext: "Module 4: Control & Threat Baseline — understanding the security framework behind every alert."
  },
  {
    moduleId: 4,
    moduleTitle: "Control & Threat Baseline",
    totalDuration: "5 hours",
    objective: "Students must think in terms of threats, vulnerabilities, and controls — the framework behind every alert they'll ever triage.",
    audienceSetup: "Ask: 'Why did this alert fire?' Most students describe the technical trigger. The real answer involves a threat exploiting a vulnerability because a control failed or was absent.",
    prerequisiteCheck: "Modules 1-3 completed. Students understand assets, processes, and network context.",
    sections: [
      {
        title: "Every Alert Is a Control Story",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Every alert tells a story: a threat actor attempted something, targeting a vulnerability, and a control either detected it (good) or failed to prevent it (investigate further). Reframe alert triage as reading these stories. This mental model transforms reactive 'what happened?' analysts into proactive 'why did this happen?' thinkers.",
        keyPoints: [
          "Alert = threat + vulnerability + control interaction",
          "Detection alert: control worked — validate and document",
          "Prevention bypass alert: control failed — investigate scope",
          "Understanding the control story accelerates root cause analysis"
        ]
      },
      {
        title: "CIA Triad as Alert Classification",
        type: "concept",
        duration: "30 min",
        speakerNotes: "Teach CIA not as textbook theory but as an alert classification framework. Every alert impacts Confidentiality (data exposed?), Integrity (data modified?), or Availability (service disrupted?). Classification determines response priority: availability impact on revenue-critical systems = highest urgency. This directly maps to Module 1's business impact framework.",
        keyPoints: [
          "Confidentiality breach: data exposure — legal and regulatory implications",
          "Integrity violation: unauthorized modification — trust implications",
          "Availability disruption: service outage — revenue and SLA implications",
          "CIA classification determines response urgency and stakeholder notification"
        ],
        visualCue: "Open CIA Impact Analyzer — demonstrate classification workflow"
      },
      {
        title: "CIA Classification Lab",
        type: "activity",
        duration: "35 min",
        speakerNotes: "Present 12 alerts. Students classify each by primary CIA impact and secondary impacts. Then rank by business urgency using Module 1 asset criticality data. Debrief: show that the 'technically scariest' alert isn't always the highest business priority.",
        keyPoints: [
          "Most alerts have primary and secondary CIA impacts",
          "Business urgency ≠ technical severity",
          "Classification drives response playbook selection"
        ]
      },
      {
        title: "Security Controls — What Failed?",
        type: "concept",
        duration: "30 min",
        speakerNotes: "Teach control types through failure analysis. Preventive controls (firewall rules, MFA) should stop attacks — alerts mean they either worked (blocked) or failed (bypassed). Detective controls (SIEM rules, IDS) exist to catch what preventive controls miss. Corrective controls (quarantine, patch) fix what detective controls find. When students see an alert, they should immediately ask: 'Which control generated this, and did it succeed or fail?'",
        keyPoints: [
          "Preventive: firewall, MFA, endpoint protection — did it block or get bypassed?",
          "Detective: SIEM, IDS, EDR alerts — what did it catch?",
          "Corrective: quarantine, patch, reset — what needs to happen next?",
          "Control failure analysis is faster than raw log investigation"
        ]
      },
      {
        title: "Attack Surface Mapping",
        type: "concept",
        duration: "25 min",
        speakerNotes: "Map attack surfaces to alert sources. External surface: internet-facing services, email, web apps. Internal surface: endpoints, lateral movement paths, privileged accounts. Cloud surface: APIs, storage, identity. Supply chain surface: third-party integrations, vendor access. Each surface generates different alert types requiring different investigation approaches.",
        keyPoints: [
          "External surface: internet-facing services — phishing, exploitation, scanning",
          "Internal surface: lateral movement, privilege escalation, insider threats",
          "Cloud surface: API abuse, storage exposure, identity compromise",
          "Supply chain: vendor compromise, integration abuse"
        ],
        visualCue: "Show Attack Surface Mapper with enterprise overlay"
      },
      {
        title: "Risk Prioritization Exercise",
        type: "activity",
        duration: "30 min",
        speakerNotes: "Present 8 alerts with known threat-vulnerability-control context. Students must rank by business risk (not just severity) and justify their prioritization. Include a scenario where a low-severity alert on a crown-jewel asset outranks a high-severity alert on a non-critical system.",
        keyPoints: [
          "Risk = Threat × Vulnerability × Asset Value",
          "Low-severity on crown jewels > High-severity on non-critical",
          "Compliance scope amplifies risk regardless of technical severity",
          "Prioritization justification is as important as the ranking itself"
        ]
      },
      {
        title: "Zero Trust Impact on Triage",
        type: "concept",
        duration: "20 min",
        speakerNotes: "Introduce Zero Trust not as architecture but as a triage mindset. In Zero Trust: no traffic is trusted by default, every access request is verified, lateral movement is always suspicious. This changes alert interpretation: internal-to-internal traffic that would be 'normal' in traditional networks becomes 'verify' in Zero Trust environments.",
        keyPoints: [
          "Zero Trust: never trust, always verify — applies to alert triage",
          "Internal traffic is not automatically safe",
          "Every access request should have a verifiable business reason",
          "Zero Trust environments generate more alerts but with better context"
        ]
      },
      {
        title: "Module 4 Checkpoint",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "Present one incident scenario. Students must identify: (1) Which CIA element was impacted? (2) Which control failed? (3) What attack surface was exploited? (4) What is the business risk level? Complete answers = ready for adversary modeling.",
        keyPoints: [
          "Complete framework: CIA + Controls + Attack Surface + Business Risk",
          "This framework accelerates every future triage decision"
        ]
      }
    ],
    closingChallenge: "For your fictional enterprise, identify the top 3 attack surfaces and the controls protecting each. Where are the gaps?",
    transitionToNext: "Module 5: Adversary Modeling — understanding how attackers exploit the gaps you just identified."
  },
  {
    moduleId: 5,
    moduleTitle: "Adversary Modeling",
    totalDuration: "6 hours",
    objective: "Students must think like attackers to detect like defenders. Understanding adversary behavior transforms reactive alert processing into proactive threat recognition.",
    audienceSetup: "Ask: 'If you were an attacker targeting this enterprise, what would you do first?' Most students jump to 'hack the server.' Real attackers start with reconnaissance and social engineering.",
    prerequisiteCheck: "Modules 1-4 completed. Students understand assets, network, and control frameworks.",
    sections: [
      {
        title: "The Attacker's Advantage",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Attackers only need to succeed once. Defenders must succeed every time. But defenders have one advantage: attackers leave traces. Every tool they use, every file they modify, every connection they make generates evidence. Your job is to recognize those traces. This module teaches you what to look for by understanding what attackers actually do.",
        keyPoints: [
          "Attackers leave traces at every stage — your job is recognition",
          "Understanding attacker behavior = faster, more accurate detection",
          "Defense advantage: visibility into your own environment",
          "Adversary knowledge transforms alert noise into signal"
        ]
      },
      {
        title: "Malware Behavior Patterns",
        type: "concept",
        duration: "40 min",
        speakerNotes: "Don't teach malware classification by type. Teach by behavior — because that's what appears in logs. Behaviors: process injection, persistence mechanisms, C2 communication, lateral movement, data staging, exfiltration. For each behavior, show what it looks like in endpoint and network logs. Students should be able to say 'this log pattern suggests process injection' not 'this is a Trojan.'",
        keyPoints: [
          "Process injection: unexpected parent-child process relationships",
          "Persistence: registry modifications, scheduled tasks, service creation",
          "C2 communication: regular beaconing to external IPs",
          "Data staging: large file creation in temp directories before exfiltration"
        ],
        visualCue: "Show Malware Behavior Sandbox with behavior-to-log mapping"
      },
      {
        title: "Phishing Indicator Analysis",
        type: "activity",
        duration: "40 min",
        speakerNotes: "Present 10 email samples — mix of legitimate and phishing. Students analyze: sender reputation, URL analysis (hover, don't click), attachment analysis (file type, macro indicators), urgency/authority manipulation, domain spoofing techniques. Grade on: indicators identified, false positive/negative rate, analysis speed.",
        keyPoints: [
          "Domain spoofing: check actual sender domain, not display name",
          "URL analysis: hover to check destination, look for typosquatting",
          "Attachment indicators: .exe in .zip, macro-enabled documents",
          "Social engineering: urgency, authority, fear — manipulation tactics"
        ],
        mentorTip: "Include sophisticated phishing that looks legitimate. Students need to develop healthy paranoia."
      },
      {
        title: "Credential Attack Patterns",
        type: "concept",
        duration: "30 min",
        speakerNotes: "Walk through credential attacks from the log perspective. Brute force: rapid sequential failures from one source. Password spray: one password tested across many accounts. Credential stuffing: valid credentials from breaches tested against your systems. Each has a distinct log signature. Show Windows Event IDs (4625, 4624) and their patterns for each attack type.",
        keyPoints: [
          "Brute force: many failures → one source → one account → rapid succession",
          "Password spray: one password → many accounts → slow cadence",
          "Credential stuffing: valid credentials → new source IPs → geographically dispersed",
          "Each attack type has distinct log signatures in authentication events"
        ]
      },
      {
        title: "Insider Threat Behavioral Signals",
        type: "discussion",
        duration: "25 min",
        speakerNotes: "This is sensitive. Insider threats aren't about distrust — they're about protecting the organization and the individual. Behavioral indicators: access outside normal hours, bulk data downloads, access to resources outside role scope, resignation + data access pattern. Discuss the ethical dimensions: how do you investigate without creating a surveillance culture?",
        keyPoints: [
          "Behavioral anomalies: timing, volume, scope changes",
          "High-risk periods: pre-resignation, post-disciplinary action",
          "Technical indicators: USB usage, cloud upload spikes, email forwarding rules",
          "Ethical balance: investigation must respect privacy while protecting assets"
        ]
      },
      {
        title: "Attribution Exercise",
        type: "activity",
        duration: "35 min",
        speakerNotes: "Present 5 attack scenarios with TTPs (tools, techniques, procedures). Students must match patterns to adversary profiles using the Credential Attack Visualizer. Not for perfect attribution — SOC L1 doesn't do attribution — but to understand that attack patterns cluster and recognizing clusters speeds detection.",
        keyPoints: [
          "TTPs are more reliable indicators than IOCs",
          "Attack patterns cluster by adversary group",
          "Pattern recognition speeds future detection",
          "L1 doesn't attribute — L1 recognizes patterns for faster triage"
        ]
      },
      {
        title: "Module 5 Checkpoint",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "Show a log snippet containing malware behavior indicators. Students identify: behavior type, likely attack stage, what to look for next. Then show authentication logs with credential attack patterns. Students identify: attack type, severity, recommended action.",
        keyPoints: [
          "Adversary knowledge directly improves triage accuracy",
          "Behavior recognition > malware classification for SOC L1"
        ]
      }
    ],
    closingChallenge: "Write a 'threat brief' for your fictional enterprise: top 3 likely attack vectors, expected adversary behaviors for each, and which logs would show evidence.",
    transitionToNext: "Module 6: Log Literacy & Evidence Recognition — the raw material for everything you've learned."
  },
  {
    moduleId: 6,
    moduleTitle: "Log Literacy & Evidence Recognition",
    totalDuration: "5 hours",
    objective: "Students must parse any log entry, extract investigation-relevant fields, and recognize when a log becomes evidence requiring preservation.",
    audienceSetup: "Display a raw log entry. Ask: 'What does this tell you?' Then display the same data parsed into fields. The difference is log literacy.",
    prerequisiteCheck: "Modules 1-5 completed. Students understand assets, network, controls, and adversary behavior.",
    sections: [
      {
        title: "Logs Are the SOC's DNA",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Every decision a SOC analyst makes is based on log data. SIEM alerts come from logs. EDR detections come from logs. Network anomalies come from logs. If you can't read logs fluently, you're making decisions based on summaries written by someone else's rules. This module makes you fluent in the SOC's native language.",
        keyPoints: [
          "Every SOC tool is a log interpreter — you must be one too",
          "Log fluency = faster triage, better accuracy, stronger documentation",
          "Raw logs contain more information than processed alerts",
          "Log literacy is the foundation skill — everything builds on it"
        ]
      },
      {
        title: "Log Anatomy — The Universal Structure",
        type: "concept",
        duration: "30 min",
        speakerNotes: "Every log has: timestamp (when), source (where), severity (how important), event type (what), and details (context). Teach students to extract these five elements from any log format — syslog, Windows Event Log, JSON, CEF. Speed matters: in production, parsing should take seconds.",
        keyPoints: [
          "Timestamp: when — critical for timeline reconstruction",
          "Source: where — which system generated this event",
          "Severity: how important — but don't trust it blindly",
          "Event type: what happened — the core of the log entry",
          "Details: context — the investigation-relevant specifics"
        ],
        visualCue: "Show Log Structure Analyzer with multiple format examples"
      },
      {
        title: "Event vs Alert vs Incident — The Escalation Chain",
        type: "concept",
        duration: "25 min",
        speakerNotes: "This distinction is critical and commonly confused. Event: something happened (user logged in). Alert: something suspicious happened (user logged in from unusual location). Incident: something confirmed malicious happened (unauthorized access confirmed). The analyst's job is moving events through this chain with evidence at each stage.",
        keyPoints: [
          "Event: raw occurrence — millions per day, mostly noise",
          "Alert: filtered event matching detection criteria — requires triage",
          "Incident: confirmed security event requiring coordinated response",
          "Each escalation step requires evidence and documentation"
        ]
      },
      {
        title: "Log Parsing Lab",
        type: "activity",
        duration: "45 min",
        speakerNotes: "Present 15 raw log entries across 4 formats (syslog, Windows Event, JSON, CEF). Students extract the five universal elements from each. Time the exercise — by the end, parsing should take under 30 seconds per log. Include edge cases: multi-line logs, encoded fields, missing timestamps.",
        keyPoints: [
          "Parse speed improves with practice — target: 30 seconds per entry",
          "Different formats, same information structure",
          "Edge cases: multi-line logs, encoded data, timezone differences",
          "Document extracted fields in standard investigation format"
        ],
        mentorTip: "Time pressure is intentional. In production, analysts parse hundreds of logs during a single investigation."
      },
      {
        title: "Log Types — What Each Source Tells You",
        type: "concept",
        duration: "25 min",
        speakerNotes: "System logs: OS-level events (boot, shutdown, errors). Application logs: software-specific events (database queries, web requests). Security logs: authentication, authorization, policy violations. Network logs: traffic flows, connection events. Each type provides different investigation context. Teach students which log type to check FIRST based on the alert type.",
        keyPoints: [
          "System logs: infrastructure health and OS-level events",
          "Application logs: software behavior and error patterns",
          "Security logs: authentication, access control, policy events",
          "Network logs: communication patterns and traffic anomalies",
          "First log source depends on alert type — don't search randomly"
        ]
      },
      {
        title: "When Logs Become Evidence",
        type: "concept",
        duration: "20 min",
        speakerNotes: "This is where Module 6 connects to Module 14 (IR). A log becomes evidence when: (1) it's part of a confirmed incident, (2) it may be needed for legal proceedings, (3) it's required for regulatory reporting. Evidence handling rules: preserve original, document chain of custody, ensure tamper-proof storage. L1 analysts don't usually handle evidence directly, but they must recognize when to flag logs for preservation.",
        keyPoints: [
          "Log → Evidence trigger: confirmed incident or regulatory requirement",
          "Preservation: original copies, tamper-proof storage, documented access",
          "Chain of custody: who accessed what, when, and why",
          "L1 responsibility: recognize and flag — not handle directly"
        ]
      },
      {
        title: "Event Classification Challenge",
        type: "activity",
        duration: "35 min",
        speakerNotes: "Present 20 log entries. Students classify each as: noise (ignore), event (log), alert (triage), or potential evidence (preserve). Debrief: discuss disagreements — in production, classification isn't always clear-cut, and that ambiguity is managed through documented reasoning.",
        keyPoints: [
          "Classification is judgment, not formula",
          "Document reasoning for every classification decision",
          "When in doubt, classify up (alert rather than event)",
          "Disagreement is normal — documentation resolves it"
        ]
      },
      {
        title: "Module 6 Checkpoint — Foundation Complete",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "This is the final foundation module. Present one complete scenario: alert fires, student must identify the asset (M2), analyze network context (M3), classify using CIA/controls (M4), recognize adversary behavior (M5), and parse the supporting logs (M6). Students who can do this are ready for the Detection & Triage stage.",
        keyPoints: [
          "Foundation complete: asset + network + controls + adversary + logs",
          "All 6 skills combine for effective alert triage",
          "Module 7 begins hands-on investigation with real log data"
        ]
      }
    ],
    closingChallenge: "Take any 3 alerts from previous exercises. For each, identify the exact log source you'd check first and what fields you'd extract. Document your investigation plan.",
    transitionToNext: "Stage 2 begins: Detection & Triage. Module 7 applies everything you've learned to real endpoint log investigation."
  },
  {
    moduleId: 7,
    moduleTitle: "Endpoint Log Investigation",
    totalDuration: "7 hours",
    objective: "Students must investigate Windows and Linux authentication logs with enough proficiency to distinguish true threats from false positives in endpoint alerts.",
    audienceSetup: "Show Event ID 4625 (failed login). Ask: 'Is this an attack?' Answer: depends on frequency, source, target, and context. Single failure = probably typo. 500 failures in 10 minutes = brute force.",
    prerequisiteCheck: "Foundation stage (Modules 1-6) completed. Students can parse logs and identify assets.",
    sections: [
      { title: "Welcome to Stage 2 — Your Hands Touch Real Data Now", type: "opener", duration: "15 min", speakerNotes: "Foundation is done. From this point, every module involves investigating actual (simulated) log data. Mistakes here have consequences — false negatives mean threats advance, false positives waste investigation resources. The stakes have changed.", keyPoints: ["Stage 2 = hands-on investigation with real data", "False negatives: threats advance undetected", "False positives: waste L2/L3 investigation capacity", "Every decision must be justified with evidence"] },
      { title: "Critical Windows Event IDs", type: "concept", duration: "40 min", speakerNotes: "Focus on the 10 event IDs every L1 must know cold: 4624/4625 (logon success/failure), 4648 (explicit credentials), 4672 (special privileges), 4688 (new process), 4720 (account created), 4728/4732 (group membership), 7045 (service installed), 1102 (audit log cleared). For each: what it means, what's normal, what's suspicious, and what to do.", keyPoints: ["4624/4625: logon success/failure — pattern analysis required", "4672: special privilege assigned — watch for unexpected privilege grants", "4688: new process creation — parent-child analysis critical", "1102: audit log cleared — almost always suspicious"] },
      { title: "Windows Event Investigation Lab", type: "activity", duration: "50 min", speakerNotes: "Students receive 30 Windows events and must: identify the event type, determine if it's normal or suspicious, and document their reasoning. Include a brute force sequence (many 4625 → one 4624), privilege escalation (4672 after unexpected 4624), and a log clearing event (1102).", keyPoints: ["Pattern recognition across multiple events", "Sequence analysis: what happened before and after", "Context matters: admin login at 3 AM ≠ admin login at 9 AM"] },
      { title: "Linux Authentication Logs", type: "concept", duration: "30 min", speakerNotes: "Cover auth.log and syslog: SSH login attempts, sudo usage, su commands, PAM messages. Linux log format differs from Windows but the investigative logic is identical. Teach students to recognize: brute force SSH, unauthorized sudo, unexpected user creation, cron job modifications.", keyPoints: ["auth.log: SSH, sudo, su — all authentication events", "Failed SSH: source IP, username, frequency", "Sudo abuse: unexpected users running privileged commands", "User creation: unexpected accounts = potential persistence"] },
      { title: "Linux Auth Investigation Lab", type: "activity", duration: "40 min", speakerNotes: "Mirror the Windows lab with Linux log data. Students investigate SSH brute force attempts, unauthorized sudo usage, and a suspicious cron job addition. Debrief by comparing Windows and Linux investigation approaches — the methodology is identical even though the logs differ.", keyPoints: ["Same investigative methodology, different log format", "SSH brute force has the same pattern as Windows 4625 sequences", "Sudo monitoring ≈ Windows 4672 monitoring"] },
      { title: "Cross-Platform Correlation", type: "activity", duration: "30 min", speakerNotes: "Present a scenario spanning both Windows and Linux systems. A compromised Windows workstation (credential theft) leads to SSH access on a Linux server. Students must trace the attack across both platforms using their combined log analysis skills.", keyPoints: ["Attacks cross platform boundaries", "Correlation across log sources reveals full attack scope", "Timeline reconstruction requires multi-source analysis"] },
      { title: "Module 7 Checkpoint", type: "checkpoint", duration: "10 min", speakerNotes: "Present 5 endpoint alert scenarios. Students have 2 minutes each to: identify the event type, classify as true/false positive, and state next investigation step. Speed AND accuracy determine readiness for Module 8.", keyPoints: ["Endpoint investigation is the L1 analyst's primary skill", "Speed + accuracy = operational readiness"] }
    ],
    closingChallenge: "Create a 'Critical Event ID Cheat Sheet' with the top 10 Windows and top 5 Linux events, including what's normal vs suspicious for each.",
    transitionToNext: "Module 8: Network-Based Detection — adding network evidence to your endpoint investigations."
  },
  {
    moduleId: 8,
    moduleTitle: "Network-Based Detection",
    totalDuration: "7 hours",
    objective: "Students must detect lateral movement, C2 communication, and data exfiltration from firewall, DNS, and proxy logs.",
    audienceSetup: "Show a DNS query log: 'aGVsbG8gd29ybGQ.evil-domain.com'. Ask what this is. It's base64-encoded data in a DNS subdomain — DNS tunneling. This is what Module 8 teaches you to spot.",
    prerequisiteCheck: "Module 7 completed. Students can investigate endpoint logs.",
    sections: [
      { title: "The Network Never Lies", type: "opener", duration: "15 min", speakerNotes: "Endpoints can be compromised and logs can be tampered with. But network traffic leaves traces on multiple devices: firewalls, proxies, DNS servers, flow collectors. Attackers can cover their tracks on one system but rarely on all network transit points. Network logs provide the 'second opinion' for every endpoint investigation.", keyPoints: ["Network evidence corroborates or contradicts endpoint evidence", "Multiple transit points = multiple evidence sources", "Attackers rarely clean all network evidence", "Network analysis provides timeline context endpoint logs may lack"] },
      { title: "Firewall Log Analysis", type: "concept", duration: "35 min", speakerNotes: "Teach firewall logs as boundary enforcement evidence. Focus on: allowed vs denied patterns, unusual allow rules, port scan signatures, connection frequency anomalies. Show how firewall deny logs reveal reconnaissance: many denied connections from one source = scanning.", keyPoints: ["Deny logs reveal reconnaissance and blocked attacks", "Allow logs to unexpected destinations = potential C2 or exfiltration", "Connection frequency: beaconing patterns in firewall data", "Rule analysis: overly permissive rules create blind spots"] },
      { title: "DNS Threat Detection", type: "concept", duration: "35 min", speakerNotes: "DNS is the most abused protocol in enterprise networks. Cover: DNS tunneling (encoded data in subdomain queries), DGA detection (random-looking domain names), C2 beaconing (regular query intervals to same domain), DNS over HTTPS (DoH) evasion. Show real-world examples of each pattern.", keyPoints: ["DNS tunneling: unusually long subdomain queries", "DGA: random character patterns in queried domains", "C2 beaconing: regular interval queries to same domain", "Fast flux: rapidly changing DNS responses = malicious infrastructure"] },
      { title: "Network Investigation Lab", type: "activity", duration: "60 min", speakerNotes: "Comprehensive lab: students analyze combined firewall, DNS, and proxy logs for a simulated attack. The attack includes reconnaissance (port scanning), initial compromise (allowed connection to phishing domain), lateral movement (internal-to-internal traffic), and data exfiltration (large DNS queries). Students must trace the full kill chain through network evidence.", keyPoints: ["Full kill chain visible in network logs", "Multi-source correlation essential for complete picture", "Timeline reconstruction from network timestamps", "Attack progression: recon → compromise → lateral → exfiltrate"] },
      { title: "Lateral Movement Detection", type: "concept", duration: "25 min", speakerNotes: "Lateral movement in network logs: unexpected internal-to-internal connections, SMB/RDP from unusual sources, authentication to multiple systems in sequence. Teach students to recognize the difference between normal admin activity (expected systems, business hours) and lateral movement (unexpected systems, off-hours, following compromise).", keyPoints: ["Internal-to-internal anomalies: unexpected communication pairs", "SMB/RDP from workstations to servers they don't normally access", "Sequential authentication: one source → many targets = lateral movement", "Timing context: same activity looks different at 2 PM vs 2 AM"] },
      { title: "Exfiltration Detection Patterns", type: "concept", duration: "20 min", speakerNotes: "Data exfiltration signatures: large outbound transfers, unusual upload destinations, DNS query volume spikes, encrypted traffic to new external IPs. Teach students that exfiltration is often slow and low-volume to avoid detection — 'low and slow' is harder to detect than bulk transfer.", keyPoints: ["Bulk transfer: obvious but easily detected", "Low and slow: small amounts over time — harder to detect", "DNS exfiltration: data encoded in queries — volume-based detection", "Encrypted traffic to new destinations: context-based suspicion"] },
      { title: "Module 8 Checkpoint", type: "checkpoint", duration: "10 min", speakerNotes: "Present network evidence for an active compromise. Students must: identify the attack stage, determine data at risk, and recommend immediate actions. This combines M7 endpoint evidence with M8 network evidence.", keyPoints: ["Network + endpoint = complete investigation picture", "Students should now be able to trace attacks across both domains"] }
    ],
    closingChallenge: "For the attack scenario in the lab, write a one-page investigation report including: timeline, evidence sources, attack stages identified, and recommended next steps.",
    transitionToNext: "Module 9: Central Detection Engine (SIEM) — where all this log data converges for operational triage."
  },
  {
    moduleId: 9,
    moduleTitle: "Central Detection Engine (SIEM)",
    totalDuration: "8 hours",
    objective: "Students must operate the SIEM as their primary workspace — navigating alerts, understanding correlation, managing queues, and identifying tuning opportunities.",
    audienceSetup: "Open the SIEM simulator with 50 alerts in queue. Ask: 'Where do you start?' The answer reveals whether they have a methodology or are guessing.",
    prerequisiteCheck: "Modules 7-8 completed. Students can investigate both endpoint and network logs.",
    sections: [
      { title: "The SIEM Is Your Cockpit", type: "opener", duration: "15 min", speakerNotes: "Everything converges here. Every endpoint log, every network event, every security tool feeds into the SIEM. It's not a tool — it's your operational workspace. Like a pilot's cockpit: you need to know what every indicator means, how to prioritize multiple warnings, and when to trust automation vs when to investigate manually.", keyPoints: ["SIEM = central nervous system of the SOC", "All log sources converge here for detection and correlation", "The analyst's daily workspace — not a tool, a workstation", "Mastery here defines L1 operational effectiveness"] },
      { title: "SIEM Architecture — How Alerts Are Born", type: "concept", duration: "35 min", speakerNotes: "Walk through the pipeline: log ingestion → normalization → correlation → alert generation. Students must understand that alerts don't appear magically — they're generated by rules written by humans. Understanding the rules helps analysts understand why alerts fire and when they might be wrong (false positives from poorly tuned rules).", keyPoints: ["Ingestion: raw logs from all sources into the SIEM", "Normalization: different formats unified into common schema", "Correlation: rules match patterns across normalized events", "Alert generation: rule match → alert with severity and context"] },
      { title: "Correlation Rules Deep Dive", type: "concept", duration: "30 min", speakerNotes: "Show 5 real correlation rules and their logic. For each: what events it looks for, what conditions trigger it, what false positive scenarios exist, and how to validate the alert. Students should be able to read a rule and understand: 'This alert fired because X events matching Y conditions occurred within Z timeframe.'", keyPoints: ["Rules define the detection logic — understand them to validate alerts", "Threshold rules: X events in Y time (e.g., 5 failed logins in 1 minute)", "Sequence rules: event A followed by event B within timeframe", "Aggregation rules: unusual volume of specific event type"] },
      { title: "SIEM Operations Lab", type: "activity", duration: "60 min", speakerNotes: "Students work through a realistic SIEM queue: 30 alerts of varying severity. They must: prioritize by business impact (not just severity), investigate top alerts using available log data, classify each (TP/FP), and document decisions. Time-pressured: 45 minutes for 30 alerts simulates real shift workload.", keyPoints: ["Prioritization is the first decision — not all alerts are equal", "Business impact overrides technical severity", "Investigation: confirm or deny the correlation rule's hypothesis", "Documentation: every decision needs a one-line justification"] },
      { title: "False Positive Management", type: "concept", duration: "25 min", speakerNotes: "False positives are the #1 cause of alert fatigue and analyst burnout. Teach the cycle: identify FP pattern → document it → propose tuning → implement and validate. L1 analysts don't tune rules directly but must document FP patterns for the detection engineering team. Show how a well-documented FP report leads to rule improvement.", keyPoints: ["Alert fatigue kills SOC effectiveness", "FP documentation is as important as TP investigation", "Pattern identification: recurring FPs from specific rules/assets", "Tuning feedback loop: L1 documents → Detection Engineering tunes"] },
      { title: "Dashboard Operations", type: "activity", duration: "30 min", speakerNotes: "Students build a personal SIEM dashboard for shift monitoring. Required widgets: alert volume by severity, top alert sources, SLA countdown timers, open investigation count. This teaches operational awareness — knowing the state of your shift at a glance.", keyPoints: ["Dashboard = operational awareness at a glance", "Key widgets: volume, severity distribution, SLA status", "Personal dashboard should answer: 'Am I falling behind?'", "Shift dashboards enable proactive queue management"] },
      { title: "Module 9 Checkpoint", type: "checkpoint", duration: "10 min", speakerNotes: "Pop quiz: present 5 alerts with correlation rule context. For each, students must: explain why the rule fired, determine if it's TP or FP, and state next action. Students who struggle here need more SIEM practice before Module 10.", keyPoints: ["SIEM proficiency is the core L1 competency", "Rule understanding + investigation speed = operational readiness"] }
    ],
    closingChallenge: "Document 3 false positive patterns you encountered in the lab. For each, write: rule name, FP condition, proposed tuning recommendation.",
    transitionToNext: "Module 10: SOC Governance & Workflow — the operational discipline that makes SIEM triage sustainable."
  },
  {
    moduleId: 10,
    moduleTitle: "SOC Governance & Workflow",
    totalDuration: "6 hours",
    objective: "Students must operate within SOC governance structures — shift discipline, SLA management, and KPI awareness become second nature.",
    audienceSetup: "Ask: 'Your shift ends in 15 minutes. You have 3 open alerts and an active investigation. What do you do?' The answer reveals governance readiness.",
    prerequisiteCheck: "Module 9 completed. Students can operate SIEM for alert triage.",
    sections: [
      { title: "Governance Isn't Bureaucracy — It's Survival", type: "opener", duration: "15 min", speakerNotes: "SOC governance is what prevents burnout, ensures consistency, and maintains quality across 24/7 operations. Without governance: alerts get missed during shift changes, SLAs breach because nobody tracked them, and quality degrades because there's no standard. Governance is the operating system of the SOC.", keyPoints: ["Governance enables sustainable 24/7 operations", "Without governance: missed alerts, breached SLAs, inconsistent quality", "Shift discipline is a professional requirement, not optional"] },
      { title: "24/7 Operations Model", type: "concept", duration: "25 min", speakerNotes: "Explain shift models: 8-hour (3 shifts), 12-hour (2 shifts with rotation), follow-the-sun (global). For each: staffing implications, fatigue management, handover requirements. The key insight: continuity of operations is the primary challenge, not individual performance.", keyPoints: ["Shift models balance coverage, fatigue, and cost", "Fatigue management: alert quality degrades after 6+ hours", "Continuity is the primary governance challenge", "Handover quality determines next shift's effectiveness"] },
      { title: "Shift Handover Simulation", type: "activity", duration: "45 min", speakerNotes: "Students execute a complete shift handover. Outgoing analyst documents: all open alerts, active investigations, pending escalations, notable events, SLA status. Incoming analyst receives the handover and must demonstrate understanding by answering questions about each item. Grade on: completeness, clarity, and zero context loss.", keyPoints: ["Handover documentation must be complete and unambiguous", "Zero context loss = professional standard", "Incoming analyst must verify understanding, not just receive"], mentorTip: "Simulate a bad handover first — show what happens when context is lost." },
      { title: "SLA Management by Severity", type: "concept", duration: "25 min", speakerNotes: "SLAs define response and resolution timelines by severity. Critical: 15-min response, 4-hour resolution. High: 1-hour response, 24-hour resolution. Medium: 4-hour response, 48-hour resolution. Low: 8-hour response, 72-hour resolution. Teach students to track SLA countdowns actively — SLA breach is a governance failure, not a technical one.", keyPoints: ["SLA timelines are contractual obligations", "Response SLA: acknowledge and begin triage", "Resolution SLA: incident contained or closed", "SLA breach = governance failure with business consequences"] },
      { title: "KPI Awareness", type: "concept", duration: "20 min", speakerNotes: "SOC KPIs every L1 must know: MTTD (Mean Time to Detect), MTTR (Mean Time to Respond), False Positive Rate, Alert-to-Incident Ratio, SLA Compliance Rate. These aren't manager metrics — they're operational health indicators. When MTTD increases, the SOC is falling behind. When FP rate increases, tuning is needed.", keyPoints: ["MTTD: are we detecting fast enough?", "MTTR: are we responding fast enough?", "FP Rate: are we investigating the right things?", "SLA Compliance: are we meeting our obligations?"] },
      { title: "Governance Under Pressure Lab", type: "activity", duration: "35 min", speakerNotes: "Simulate a high-pressure shift: concurrent alerts, SLA deadlines approaching, a compliance reporting request, and a shift handover. Students must manage all obligations simultaneously without dropping any. This is where governance skills prove their value — structure prevents chaos.", keyPoints: ["Multiple obligations compete for attention simultaneously", "Governance structure prevents prioritization paralysis", "SLA tracking must be active, not passive", "Document everything — memory is unreliable under pressure"] },
      { title: "Module 10 Checkpoint", type: "checkpoint", duration: "10 min", speakerNotes: "Scenario: you have 20 minutes left in your shift. Two SLAs expire in 30 minutes. One active investigation is at a critical point. A manager asks for a status update. What do you do, in what order? Grade on: prioritization logic, governance compliance, communication quality.", keyPoints: ["Governance skills = operational maturity", "Prioritization under pressure defines professional analysts"] }
    ],
    closingChallenge: "Write a shift handover report for the lab scenario including: open alerts, active investigations, SLA status, and recommendations for the incoming analyst.",
    transitionToNext: "Module 11: Alert Triage & Classification — the defining L1 skill, now with full governance context."
  },
  {
    moduleId: 11,
    moduleTitle: "Alert Triage & Classification",
    totalDuration: "8 hours",
    objective: "Students must systematically validate, classify, and disposition every alert with documented reasoning — the core L1 analyst competency.",
    audienceSetup: "Present 5 alerts and ask students to triage them. Watch their process. Students without a methodology will struggle with the first ambiguous alert. That's why this module exists.",
    prerequisiteCheck: "Modules 7-10 completed. Students can investigate logs and operate within governance structures.",
    sections: [
      { title: "This Is THE Skill", type: "opener", duration: "10 min", speakerNotes: "Everything before this was preparation. This module IS the SOC L1 job. Triage is not 'looking at alerts' — it's a systematic process of validation, classification, and decision-making under time pressure. Every alert gets the same methodology. No shortcuts, no gut feelings, no skipping steps.", keyPoints: ["Alert triage = the defining SOC L1 competency", "Systematic process, not intuition", "Every alert receives the same methodology", "Quality + speed = operational excellence"] },
      { title: "The OODA Triage Loop", type: "concept", duration: "30 min", speakerNotes: "Apply OODA to alert triage: Observe (read the alert, identify the asset, check context), Orient (apply knowledge from M1-M10: asset criticality, network context, adversary behavior), Decide (true positive, false positive, or needs investigation), Act (escalate, close with documentation, or investigate further). This loop executes in minutes, not hours.", keyPoints: ["Observe: what does the alert say? What asset? What behavior?", "Orient: is this expected? What's the business context? Adversary pattern?", "Decide: TP, FP, or insufficient data for classification", "Act: escalate, close, or investigate — with documentation"] },
      { title: "TP vs FP — The Critical Judgment", type: "concept", duration: "25 min", speakerNotes: "True Positive determination requires evidence, not suspicion. False Positive determination requires explanation, not dismissal. Teach the standard: TP = 'I can demonstrate this is malicious because [evidence].' FP = 'This alert fired because [specific condition] which is expected because [business justification].' Neither should be a guess.", keyPoints: ["TP requires evidence: 'This is malicious because...'", "FP requires explanation: 'This is expected because...'", "Insufficient data: escalate for investigation, don't guess", "Documentation quality determines classification credibility"] },
      { title: "Triage Marathon — 25 Alerts", type: "activity", duration: "75 min", speakerNotes: "The core exercise: 25 alerts of varying severity, asset type, and clarity. Students triage each using OODA methodology. Include: clear TPs, clear FPs, ambiguous cases requiring investigation, alerts with compliance implications, and alerts with SLA pressure. Grade on: accuracy, reasoning quality, speed, and documentation completeness.", keyPoints: ["25 alerts simulate a realistic shift workload segment", "Mix includes clear TPs, clear FPs, and ambiguous cases", "SLA pressure adds realistic time constraints", "Documentation is graded alongside accuracy"], mentorTip: "Don't help during the marathon. This is assessment as much as training." },
      { title: "Escalation Criteria", type: "concept", duration: "20 min", speakerNotes: "Define clear escalation triggers: confirmed compromise, data exposure risk, critical asset involvement, compliance-triggering event, multi-system involvement. Each trigger maps to a specific escalation path. L1 doesn't investigate everything — knowing WHEN to escalate is as important as knowing HOW to triage.", keyPoints: ["Escalation is a skill, not an admission of inability", "Clear triggers prevent both under-escalation and over-escalation", "Each trigger maps to a specific escalation path and recipient", "Escalation documentation must include: findings, evidence, concern"] },
      { title: "Multi-Alert Queue Management", type: "activity", duration: "40 min", speakerNotes: "Simulate managing 10 alerts simultaneously: different severities, different SLA timelines, one requiring immediate escalation, one that's clearly FP, and several requiring investigation. Students must prioritize, manage SLAs, and maintain quality across all alerts. This is the production reality.", keyPoints: ["Multiple alerts compete for attention simultaneously", "Prioritization by business impact, not arrival order", "SLA awareness must be constant, not periodic", "Quality cannot degrade under volume pressure"] },
      { title: "Module 11 Checkpoint — L1 Readiness Assessment", type: "checkpoint", duration: "15 min", speakerNotes: "Final assessment: 5 high-complexity alerts. Students have 15 minutes total. For each: classify (TP/FP/investigate), document reasoning, state action, and identify any compliance implications. This is the L1 readiness gate — students who pass are functionally ready for SOC operations.", keyPoints: ["This checkpoint represents L1 operational readiness", "Accuracy + speed + documentation = professional standard", "Students who pass are functionally ready for SOC triage operations"] }
    ],
    closingChallenge: "Review your triage marathon results. For every alert you misclassified, write a brief analysis of what you missed and why.",
    transitionToNext: "Module 12: Endpoint Containment & EDR — when your triage confirms a threat, what happens next."
  },
  {
    moduleId: 12,
    moduleTitle: "Endpoint Containment & EDR",
    totalDuration: "7 hours",
    objective: "Students must investigate endpoint compromises using EDR, reconstruct attack timelines, and execute containment decisions with business impact awareness.",
    audienceSetup: "Show an EDR alert: 'Suspicious process execution detected.' Ask: 'Do you isolate the host?' The answer is never yes or no — it depends on what the host does for the business.",
    prerequisiteCheck: "Module 11 completed. Students can triage alerts with documented reasoning.",
    sections: [
      { title: "Containment Is a Business Decision", type: "opener", duration: "15 min", speakerNotes: "Isolating a compromised host stops the attack but also stops whatever business function that host provides. Isolating a developer workstation is low impact. Isolating the primary database server could halt business operations. Containment decisions require business context — technical evidence alone isn't sufficient.", keyPoints: ["Containment = security action with business consequences", "Impact assessment must precede containment execution", "Wrong containment can cause more damage than the attack", "L1 recommends containment; L2/manager approves high-impact actions"] },
      { title: "EDR as Investigation Workspace", type: "concept", duration: "30 min", speakerNotes: "Walk through EDR capabilities: process tree visualization, file system monitoring, network connection tracking, registry change detection, memory analysis indicators. The EDR isn't just an alert source — it's a complete investigation workspace for endpoint-focused threats.", keyPoints: ["EDR provides: process trees, file activity, network connections, registry changes", "Process tree = visual representation of program execution relationships", "Historical data enables timeline reconstruction", "EDR enables remote investigation without physical access to the host"] },
      { title: "Process Tree Analysis", type: "activity", duration: "45 min", speakerNotes: "Present 5 process trees from EDR. Students analyze parent-child relationships to determine: legitimate software (expected chains), suspicious activity (unusual parent spawning command shell), confirmed malicious (known attack pattern). Key skill: understanding that cmd.exe spawned by winword.exe is suspicious while cmd.exe spawned by explorer.exe may be normal.", keyPoints: ["Parent-child relationships reveal execution context", "Unexpected parent = suspicious (e.g., Word spawning PowerShell)", "Known-good chains: explorer → application, svchost → services", "Process lineage depth: deep chains often indicate attack tools"] },
      { title: "Timeline Reconstruction", type: "concept", duration: "25 min", speakerNotes: "Teach timeline reconstruction as the critical investigation technique. From EDR data: first suspicious event (initial compromise), subsequent events (lateral movement, persistence), current state (active or dormant). The timeline tells the story of the attack and determines scope of containment.", keyPoints: ["Timeline = the attack story in chronological order", "Initial compromise: first anomalous event", "Progression: each subsequent suspicious action", "Current state: determines urgency of containment"] },
      { title: "Containment Decision Lab", type: "activity", duration: "45 min", speakerNotes: "Present 4 scenarios with varying business impact. For each, students must: assess the threat severity, evaluate business impact of containment, recommend containment action (isolate/quarantine/monitor), and justify the decision. Include a scenario where monitoring is the right choice because the host is too critical to isolate immediately.", keyPoints: ["Isolate: full network disconnect — highest security, highest impact", "Quarantine: restricted access — balanced approach", "Monitor: enhanced surveillance — lowest impact, continued risk", "Decision must be justified with both security AND business reasoning"] },
      { title: "Persistence Mechanism Detection", type: "concept", duration: "20 min", speakerNotes: "Teach common persistence mechanisms visible in EDR: registry run keys, scheduled tasks, service creation, DLL hijacking indicators. Why persistence matters: if you contain but don't identify persistence, the threat returns after remediation. L1 identifies persistence indicators; L2 handles removal.", keyPoints: ["Persistence = attacker's plan to survive containment/reboot", "Registry run keys: auto-execute on login", "Scheduled tasks: execute at specific times or events", "Service creation: runs with system privileges, survives reboot"] },
      { title: "Module 12 Checkpoint", type: "checkpoint", duration: "10 min", speakerNotes: "Scenario: EDR alert on a finance department workstation. Process tree shows Excel spawning PowerShell downloading a file. Students must: analyze the process tree, reconstruct the timeline, assess business impact, and recommend containment with justification.", keyPoints: ["EDR investigation + containment recommendation = L1 advanced skill", "This scenario combines triage, investigation, and business judgment"] }
    ],
    closingChallenge: "For the checkpoint scenario, write a complete investigation summary: timeline, evidence, containment recommendation, and business impact assessment.",
    transitionToNext: "Module 13: Threat Intelligence & MITRE — enriching your investigations with adversary intelligence."
  },
  // Modules 13-19: Condensed but complete teaching scripts
  {
    moduleId: 13,
    moduleTitle: "Threat Intelligence & MITRE ATT&CK",
    totalDuration: "7 hours",
    objective: "Students must use threat intelligence to enrich investigations and map observed behaviors to MITRE ATT&CK for structured analysis.",
    audienceSetup: "Show an alert with an IP address. Ask: 'Is this malicious?' Then show threat intel data for that IP — reputation, associated campaigns, geographic context. The alert transforms from ambiguous to actionable.",
    prerequisiteCheck: "Module 12 completed. Students can investigate endpoints and recommend containment.",
    sections: [
      { title: "Intelligence Transforms Alerts Into Context", type: "opener", duration: "15 min", speakerNotes: "Without intelligence, every alert starts from zero. With intelligence, analysts know: has this IP been seen before? Is this domain associated with a campaign? Does this technique match a known threat actor? Intelligence doesn't make decisions — it provides the context that makes decisions faster and more accurate.", keyPoints: ["Threat intel transforms investigation speed and accuracy", "IOCs provide known-bad indicators for rapid matching", "Contextual intelligence explains adversary intent and capability", "Intelligence-enriched triage is faster and more confident"] },
      { title: "IOC vs IOA — Tactical vs Behavioral", type: "concept", duration: "25 min", speakerNotes: "IOCs (Indicators of Compromise): specific artifacts — IP addresses, file hashes, domain names. IOAs (Indicators of Attack): behavioral patterns — process injection techniques, lateral movement methods. IOCs are fragile (attackers change them). IOAs are durable (techniques persist). Teach students to value both but rely more on IOAs for sustained detection.", keyPoints: ["IOCs: specific, fragile, easy to match, easy to evade", "IOAs: behavioral, durable, harder to detect, harder to evade", "IOC matching: immediate alert enrichment", "IOA recognition: advanced detection that survives attacker adaptation"] },
      { title: "MITRE ATT&CK Framework", type: "concept", duration: "35 min", speakerNotes: "ATT&CK isn't a checklist — it's a language for describing attacker behavior. Walk through the matrix: Initial Access → Execution → Persistence → Privilege Escalation → Defense Evasion → Credential Access → Discovery → Lateral Movement → Collection → Exfiltration → Impact. For each tactic, give one technique students have already encountered in Modules 5-12.", keyPoints: ["ATT&CK = structured vocabulary for adversary behavior", "Tactics: the 'why' (attacker's goal at each stage)", "Techniques: the 'how' (specific methods to achieve the goal)", "Mapping alerts to ATT&CK enables pattern recognition across incidents"] },
      { title: "Intelligence-Enriched Investigation Lab", type: "activity", duration: "50 min", speakerNotes: "Students receive 5 alerts with raw IOCs. They must: query threat intel feeds for context, map observed behaviors to ATT&CK techniques, determine if the intelligence changes their triage decision, and document the enrichment findings.", keyPoints: ["Intelligence enrichment should take seconds, not minutes", "Context changes decisions: unknown IP ≠ known C2 server", "ATT&CK mapping provides structured investigation path", "Document enrichment findings for escalation reports"] },
      { title: "Detection Coverage Analysis", type: "activity", duration: "30 min", speakerNotes: "Using the ATT&CK Navigator, students map their enterprise's detection coverage. Where do alerts exist? Where are gaps? This exercise teaches proactive thinking: instead of waiting for alerts, identify where you're blind.", keyPoints: ["Coverage mapping reveals detection gaps", "Gaps = blind spots where attacks could succeed undetected", "Gap analysis informs detection engineering priorities", "L1 awareness of gaps improves investigation context"] },
      { title: "Module 13 Checkpoint", type: "checkpoint", duration: "10 min", speakerNotes: "Present an incident with multiple IOCs and behavioral indicators. Students must: match IOCs to threat intel, map behaviors to ATT&CK, identify the attack stage, and recommend investigation priorities based on intelligence context.", keyPoints: ["Intelligence-enriched analysis = higher confidence decisions", "ATT&CK mapping provides investigation structure"] }
    ],
    closingChallenge: "Select 3 ATT&CK techniques relevant to your fictional enterprise. For each, document: what logs would show this technique, what alert rules detect it, and what the investigation path looks like.",
    transitionToNext: "Module 14: Incident Response Lifecycle — when your investigation confirms an incident, what happens next."
  },
  {
    moduleId: 14,
    moduleTitle: "Incident Response Lifecycle",
    totalDuration: "8 hours",
    objective: "Students must execute each NIST IR phase with proper documentation, evidence preservation, and stakeholder communication.",
    audienceSetup: "Announce: 'A confirmed ransomware incident has been declared on the finance server. You are the L1 analyst who detected it. What happens now?' Watch what they prioritize.",
    prerequisiteCheck: "Module 13 completed. Students can enrich investigations with intelligence and ATT&CK mapping.",
    sections: [
      { title: "From Alert to Incident — The Moment Everything Changes", type: "opener", duration: "15 min", speakerNotes: "When a triage confirms a genuine threat, the operating mode shifts from investigation to response. Everything speeds up. Communication chains activate. Evidence preservation becomes mandatory. Legal may get involved. This module teaches the structured process that prevents chaos during the most high-pressure moments in cybersecurity.", keyPoints: ["Incident declaration changes operational mode", "Structure prevents panic — process enables speed", "Every decision during IR has potential legal implications", "L1's role: support IR with accurate information and evidence"] },
      { title: "NIST IR Framework — Practical Application", type: "concept", duration: "35 min", speakerNotes: "Walk through each NIST phase with real examples: Preparation (playbooks, tools, contacts), Detection & Analysis (what you've been doing in M7-M13), Containment (M12 decisions at incident scale), Eradication & Recovery (removing threat, restoring systems), Post-Incident (lessons learned, improvements). L1 analysts primarily operate in Detection & Analysis but must understand the full lifecycle.", keyPoints: ["Preparation: done before incidents — playbooks, tools, contacts ready", "Detection & Analysis: L1's primary contribution — accurate, fast, documented", "Containment: coordinated action — L1 supports with evidence and context", "Post-Incident: every incident teaches — improvements prevent recurrence"] },
      { title: "Evidence Preservation & Chain of Custody", type: "concept", duration: "25 min", speakerNotes: "Once an incident is declared, certain logs become legal evidence. Rules change: no modification, documented access, tamper-proof storage. Teach the practical steps: create forensic copies, document hash values, record access timestamps. L1 analysts flag evidence for preservation — forensic teams handle collection.", keyPoints: ["Evidence rules activate upon incident declaration", "Preservation: original untouched, forensic copy for analysis", "Chain of custody: who, what, when for every evidence access", "L1 flags evidence; forensic team collects and preserves"] },
      { title: "Incident Response Simulation", type: "activity", duration: "75 min", speakerNotes: "Full IR simulation: ransomware detected on finance server. Students must execute: incident declaration, initial scope assessment, evidence preservation requests, containment recommendations, stakeholder notification drafts, and timeline documentation. Inject pressure: CEO demands immediate recovery, legal wants evidence preserved, business wants systems restored.", keyPoints: ["Competing demands test prioritization under pressure", "Evidence preservation AND business recovery must be balanced", "Communication must be accurate, timely, and audience-appropriate", "Documentation created during IR becomes the official record"] },
      { title: "Stakeholder Communication", type: "concept", duration: "25 min", speakerNotes: "Different stakeholders need different information. Technical team: IOCs, scope, containment status. Management: business impact, timeline, resource needs. Legal: evidence status, regulatory obligations. PR: external communication guidance. Teach students to translate technical findings into audience-appropriate language.", keyPoints: ["Technical audience: IOCs, TTPs, scope, containment actions", "Management: impact, timeline, resource requirements, risk", "Legal: evidence integrity, regulatory obligations, notification triggers", "Communication errors during IR create lasting organizational damage"] },
      { title: "Post-Incident Review", type: "activity", duration: "25 min", speakerNotes: "After the simulation, conduct a lessons-learned review. Students document: what went well, what failed, what improvements are needed, and specific action items. This mirrors the real post-incident review process that drives SOC maturity.", keyPoints: ["Lessons learned drive SOC improvement", "Blameless culture enables honest review", "Action items must be specific, assigned, and time-bound", "Post-incident improvements prevent recurrence"] },
      { title: "Module 14 Checkpoint", type: "checkpoint", duration: "10 min", speakerNotes: "Quick assessment: present an incident scenario at each NIST phase. Students must identify the current phase and state the immediate next action. This tests lifecycle awareness, not deep expertise.", keyPoints: ["Lifecycle awareness = knowing where you are and what comes next", "L1 contribution is phase-appropriate action and documentation"] }
    ],
    closingChallenge: "Write a post-incident report for the ransomware simulation: executive summary, timeline, root cause, business impact, and improvement recommendations.",
    transitionToNext: "Module 15: Response Automation & SOAR — scaling IR through disciplined automation."
  },
  {
    moduleId: 15,
    moduleTitle: "Response Automation & SOAR",
    totalDuration: "6 hours",
    objective: "Students must operate within SOAR-automated workflows, understanding when automation accelerates response and when it creates risk.",
    audienceSetup: "Show a SOAR playbook that auto-blocks an IP. Ask: 'What could go wrong?' The IP might be a CDN serving 10,000 legitimate users. Automation without judgment is dangerous.",
    prerequisiteCheck: "Module 14 completed. Students understand the full IR lifecycle.",
    sections: [
      { title: "Automation Amplifies — Both Good and Bad", type: "opener", duration: "15 min", speakerNotes: "SOAR can execute response actions in seconds that would take analysts minutes. But speed without judgment is dangerous. An automated playbook that blocks a malicious IP is excellent. The same playbook blocking a legitimate CDN IP disrupts thousands of users. This module teaches the judgment layer that makes automation safe.", keyPoints: ["SOAR = speed × scale for response actions", "Speed without judgment = amplified mistakes", "Human-in-the-loop gates prevent catastrophic automation errors", "Understanding playbook logic is mandatory, not optional"] },
      { title: "SOAR Platform Operations", type: "concept", duration: "30 min", speakerNotes: "Walk through SOAR architecture: trigger (alert meets criteria) → enrichment (auto-query threat intel, asset data) → decision gate (human approval or auto-action) → action (block, isolate, notify) → documentation (auto-log all steps). Students must understand the flow to identify where human intervention is needed.", keyPoints: ["Trigger: specific alert conditions activate the playbook", "Enrichment: automated context gathering before decisions", "Decision gate: human review point for high-impact actions", "Action + Documentation: execute and record simultaneously"] },
      { title: "Playbook Execution Lab", type: "activity", duration: "50 min", speakerNotes: "Students execute 4 SOAR playbooks: phishing response (auto-quarantine + user notification), malware containment (EDR isolation + hash block), suspicious login (MFA challenge + account review), data exfiltration (network block + evidence preservation). For each, students must identify the human decision gates and explain what could go wrong if automation ran unchecked.", keyPoints: ["Each playbook has mandatory human decision points", "Understand the action before approving automation", "Wrong automation: blocking legitimate traffic, isolating critical servers", "Post-action verification: did the automation achieve the intended result?"] },
      { title: "When Automation Creates Risk", type: "discussion", duration: "25 min", speakerNotes: "Discuss scenarios where automation caused harm: auto-blocking a payment processor IP (business revenue impact), auto-isolating a hospital's medical device (patient safety), auto-deleting a file that was needed for legal evidence. The lesson: automation is a tool, not a replacement for judgment.", keyPoints: ["Automation harm: business disruption, safety risks, evidence destruction", "High-impact actions always require human approval", "Automation failure modes must be anticipated and mitigated", "L1 analysts must understand what happens when they approve automation"] },
      { title: "Measuring Automation Effectiveness", type: "concept", duration: "20 min", speakerNotes: "Teach metrics that validate automation value: MTTR reduction, analyst time saved, consistency improvement, error rate comparison (automated vs manual). Also teach negative metrics: false positive automation rate, business disruption incidents, human override frequency. Both positive and negative metrics inform playbook improvement.", keyPoints: ["Positive metrics: MTTR reduction, time saved, consistency", "Negative metrics: false automation, business disruption, overrides", "Metrics drive playbook improvement decisions", "Effective automation should decrease analyst workload, not increase it"] },
      { title: "Module 15 Checkpoint", type: "checkpoint", duration: "10 min", speakerNotes: "Present a SOAR playbook with 5 steps. Students must identify: which steps should be automated, which require human approval, and what could go wrong at each automation point. This tests judgment, not technical knowledge.", keyPoints: ["Automation judgment = knowing when to trust and when to override", "Every automated action should have a rollback plan"] }
    ],
    closingChallenge: "Design a simple SOAR playbook for a common alert type. Include: trigger criteria, enrichment steps, decision gates, automated actions, and rollback procedures.",
    transitionToNext: "Module 16: GRC & Compliance Alignment — the regulatory framework that shapes everything you've done."
  },
  {
    moduleId: 16,
    moduleTitle: "GRC & Compliance Alignment",
    totalDuration: "7 hours",
    objective: "Students must understand compliance obligations that shape SOC priorities and generate audit-ready evidence from operational data.",
    audienceSetup: "Ask: 'You detect a data breach at 2 AM. By Indian law, when must you report it?' CERT-In says 6 hours. Most students don't know this. That's why this module exists.",
    prerequisiteCheck: "Module 15 completed. Students understand SOAR and response automation.",
    sections: [
      { title: "Compliance Is Not Optional", type: "opener", duration: "15 min", speakerNotes: "SOC analysts who ignore compliance create legal liability for their organizations. CERT-In's 6-hour reporting mandate means a 7-hour report is a compliance violation, regardless of how well the incident was handled technically. This module bridges the gap between technical excellence and legal obligation.", keyPoints: ["Compliance violations carry legal and financial penalties", "SOC activities directly generate compliance evidence", "Regulatory timelines override operational convenience", "Ignorance of compliance obligations is not a defense"] },
      { title: "Indian Regulatory Framework", type: "concept", duration: "35 min", speakerNotes: "Cover the three pillars: IT Act 2000 (legal foundation), CERT-In 2022 Directive (6-hour reporting, log retention, incident categories), DPDP Act 2023 (personal data breach notification). For each: what triggers SOC action, what the timeline is, what evidence must be preserved, and what the penalties are for non-compliance.", keyPoints: ["IT Act 2000: legal authority for cybersecurity enforcement", "CERT-In 2022: 6-hour incident reporting, 180-day log retention", "DPDP Act 2023: 72-hour breach notification for personal data", "Each regulation has specific triggers, timelines, and penalties"] },
      { title: "CERT-In Reporting Simulation", type: "activity", duration: "40 min", speakerNotes: "Students detect a reportable incident and must complete the CERT-In incident report within the 6-hour window. Include realistic pressure: investigation is ongoing, evidence is incomplete, stakeholders want updates. Students learn that compliance reporting runs parallel to investigation, not after it.", keyPoints: ["Reporting and investigation run in parallel, not sequentially", "Report with known facts; update as investigation progresses", "Incomplete report > missed deadline", "Document what you know, what you don't know, and what you're doing about it"] },
      { title: "Framework Mapping — ISO 27001 & NIST CSF", type: "concept", duration: "30 min", speakerNotes: "Show how SOC activities map to framework controls. Every alert you triage is evidence of 'Detect' function. Every incident response is evidence of 'Respond' function. Every post-incident improvement is evidence of 'Recover' function. SOC operational data IS compliance evidence — when properly documented.", keyPoints: ["SOC operations naturally generate compliance evidence", "Triage = Detect evidence, Response = Respond evidence", "Proper documentation transforms operations into audit evidence", "Framework mapping connects daily work to organizational compliance"] },
      { title: "Audit Evidence Generation Lab", type: "activity", duration: "35 min", speakerNotes: "Students generate audit-ready reports from operational data: alert handling statistics, response time metrics, investigation documentation, and control effectiveness evidence. Show how the work they've been doing in Modules 7-15 directly produces compliance evidence when properly documented.", keyPoints: ["Audit evidence comes from daily operational data", "Metrics: response times, accuracy rates, SLA compliance", "Investigation reports: evidence of effective detection and response", "Documentation standards determine audit readiness"] },
      { title: "Module 16 Checkpoint", type: "checkpoint", duration: "10 min", speakerNotes: "Scenario: data breach involving personal information detected at 11 PM. Students must identify: regulatory obligations triggered, reporting timelines, required evidence preservation, and stakeholder notification sequence. Grade on completeness and timeline accuracy.", keyPoints: ["Compliance awareness must be automatic, not researched during incidents", "Multiple regulations may trigger simultaneously", "Timeline management is critical — missing deadlines has consequences"] }
    ],
    closingChallenge: "Create a compliance quick-reference card: for each major regulation (IT Act, CERT-In, DPDP), list trigger conditions, timelines, and required actions.",
    transitionToNext: "Module 17: Multi-Incident Stress Handling — applying everything under realistic production pressure."
  },
  {
    moduleId: 17,
    moduleTitle: "Multi-Incident Stress Handling",
    totalDuration: "8 hours",
    objective: "Students must manage concurrent incidents with competing priorities, SLAs, and stakeholder demands without quality degradation.",
    audienceSetup: "Start the session by saying: 'Your shift started 10 minutes ago. You already have a phishing campaign, a ransomware indicator, and an insider threat alert. Go.' No preparation time. Welcome to production.",
    prerequisiteCheck: "Module 16 completed. Students understand compliance obligations alongside technical response.",
    sections: [
      { title: "No Warm-Up in Production", type: "opener", duration: "5 min", speakerNotes: "In production SOCs, incidents don't arrive one at a time. They arrive simultaneously, with different severities, different stakeholders, different SLAs, and different regulatory implications. This module simulates that reality. There is no warm-up.", keyPoints: ["Production SOCs handle concurrent incidents daily", "Priority conflicts are normal, not exceptional", "Structure and methodology prevent chaos", "This module tests everything from Modules 1-16 simultaneously"] },
      { title: "Phishing Campaign Response", type: "activity", duration: "60 min", speakerNotes: "Live scenario: active phishing campaign targeting 200 employees. Students must: identify scope (how many clicked?), contain (block sender, quarantine emails), investigate (what did the link deliver?), communicate (user notification), and document (compliance evidence). While working this — interrupt with ransomware indicators.", keyPoints: ["Scope assessment before containment", "User communication must be fast but accurate", "Evidence preservation for potential legal action", "Multi-tasking: other incidents don't pause while you work this one"] },
      { title: "Ransomware Containment Under Pressure", type: "activity", duration: "60 min", speakerNotes: "Mid-phishing investigation: ransomware indicators detected on 3 endpoints. Students must: assess whether this is related to the phishing campaign, make containment decisions for each endpoint (considering business impact), preserve evidence, and brief management. SLA timers are running on both the phishing and ransomware incidents.", keyPoints: ["Correlation assessment: is this connected to the phishing campaign?", "Containment decisions for each endpoint independently", "SLA management across multiple concurrent incidents", "Management communication while maintaining investigation quality"] },
      { title: "Insider Threat Investigation", type: "activity", duration: "45 min", speakerNotes: "While managing phishing + ransomware: anomalous data access pattern detected for a senior employee. Students must: assess severity, determine if it's related to the other incidents, initiate investigation without alerting the subject, and balance this sensitive investigation against the active incidents. Include a compliance trigger (personal data access).", keyPoints: ["Insider threats require discretion — different from external attacks", "Assessment: connected to other incidents or independent?", "Compliance trigger: personal data access has regulatory implications", "Resource allocation: how to investigate without neglecting other incidents"] },
      { title: "Legal Trigger Management", type: "activity", duration: "30 min", speakerNotes: "During the multi-incident scenario: legal department requests evidence preservation for potential litigation. Students must: identify which evidence is already preserved, what additional preservation is needed, respond to legal's request while maintaining incident response, and ensure chain of custody documentation is complete.", keyPoints: ["Legal requests add obligation without adding resources", "Evidence preservation may conflict with containment actions", "Communication to legal must be precise and factual", "Documentation quality becomes critical when legal is involved"] },
      { title: "Multi-Stage Attack Coordination", type: "activity", duration: "30 min", speakerNotes: "Final reveal: the phishing campaign and ransomware are stages of the same coordinated attack. Students must: reassess scope with this new intelligence, coordinate response across all affected systems, update all stakeholder communications, and revise containment strategy. This tests the ability to absorb new information and adapt.", keyPoints: ["New intelligence changes the entire response strategy", "Coordination across incidents becomes unified incident response", "Stakeholder communications must be updated with new context", "Adaptability under pressure = professional maturity"] },
      { title: "Impact Communication Briefing", type: "activity", duration: "20 min", speakerNotes: "Students prepare and deliver a 5-minute briefing to 'leadership': current situation, business impact, actions taken, resource needs, and timeline to resolution. Grade on: accuracy, clarity, business-relevant language, and confidence under pressure.", keyPoints: ["Leadership needs business impact, not technical details", "5 minutes maximum — be concise and structured", "Current state → Impact → Actions → Needs → Timeline", "Confidence comes from thorough documentation and preparation"] },
      { title: "Module 17 Debrief", type: "checkpoint", duration: "15 min", speakerNotes: "Comprehensive debrief: what decisions were made, what was prioritized, what was missed, what would they do differently. This isn't grading — it's professional development. Every analyst makes mistakes under pressure; the goal is learning from them.", keyPoints: ["Self-assessment is the most valuable learning tool", "Mistakes under pressure are learning opportunities", "Identify patterns in your decision-making under stress", "Professional development comes from honest self-reflection"] }
    ],
    closingChallenge: "Write a complete incident report covering all three concurrent incidents: timeline, actions taken, decisions made, and improvement recommendations.",
    transitionToNext: "Module 18: Full SOC Shift Execution — prove you can operate a complete production shift."
  },
  {
    moduleId: 18,
    moduleTitle: "Full SOC Shift Execution",
    totalDuration: "8 hours",
    objective: "Students must complete a full simulated SOC shift maintaining professional standards across all competencies developed in Modules 1-17.",
    audienceSetup: "No setup speech. Start the shift clock. Brief the incoming student on 'last shift's' handover notes. They're on the clock now.",
    prerequisiteCheck: "Module 17 completed. Students have demonstrated multi-incident handling capability.",
    sections: [
      { title: "Shift Handover — Receiving", type: "opener", duration: "15 min", speakerNotes: "Begin with receiving a shift handover from the 'outgoing analyst' (mentor). Include: 2 open investigations, 1 pending escalation, 1 SLA approaching deadline, and general observations. Students must verify understanding and ask clarifying questions. A bad handover reception = a bad shift start.", keyPoints: ["Receive handover actively, not passively", "Verify understanding of every open item", "Ask clarifying questions — assumptions cause errors", "Immediately assess SLA timelines for inherited items"] },
      { title: "Full Shift Execution", type: "activity", duration: "360 min", speakerNotes: "6-hour continuous simulation. Inject: regular alert flow (3-5 per hour), 2 escalation-worthy incidents, 1 false positive pattern, 1 compliance-relevant event, 1 stakeholder request for status update, 1 system issue (SIEM slow), and increasing alert volume in final 2 hours. Students operate independently with mentor observation only. No help unless they explicitly ask — and asking counts as an escalation.", keyPoints: ["Continuous operation: no breaks from the simulation", "Alert flow simulates realistic production volume", "Incidents inject at unpredictable intervals", "System issues (tool slowness) add realistic operational friction", "Increasing volume tests endurance and quality maintenance"] },
      { title: "Shift Handover — Giving", type: "closer", duration: "15 min", speakerNotes: "Students deliver their shift handover to the 'incoming analyst' (mentor). Must cover: all open items, investigation status, SLA status, notable events, and recommendations. Grade on completeness, clarity, and zero context loss.", keyPoints: ["Handover quality reflects overall shift quality", "Complete, clear, unambiguous documentation", "Zero context loss is the professional standard", "Recommendations for incoming analyst demonstrate operational awareness"] }
    ],
    closingChallenge: "Self-assessment: rate your shift performance across 5 dimensions (triage accuracy, investigation quality, SLA management, communication, documentation) on a 1-5 scale with justification for each.",
    transitionToNext: "Module 19: Analyst Readiness Benchmarking — formal validation of your SOC L1 readiness."
  },
  {
    moduleId: 19,
    moduleTitle: "Analyst Readiness Benchmarking",
    totalDuration: "6 hours",
    objective: "Validate SOC L1 readiness through structured assessment measuring triage accuracy, response quality, escalation judgment, and communication effectiveness.",
    audienceSetup: "This is not a lecture. This is an assessment. Students demonstrate competency across all 18 modules. Briefing: 'You will be assessed on what you can do, not what you know.'",
    prerequisiteCheck: "Module 18 completed. Students have demonstrated full shift capability.",
    sections: [
      { title: "Assessment Briefing", type: "opener", duration: "15 min", speakerNotes: "Explain the assessment structure: 3 scenario-based practical exercises, each testing multiple competencies. Grading criteria: accuracy (correct decisions), quality (evidence and reasoning), speed (within operational timelines), and communication (documentation and briefings). This is a readiness validation, not a pass/fail exam. Every student receives a detailed competency map.", keyPoints: ["Practical assessment, not theoretical exam", "Grading: accuracy + quality + speed + communication", "Competency map identifies strengths and development areas", "Readiness validation, not pass/fail binary"] },
      { title: "Scenario 1: Alert Triage & Investigation", type: "activity", duration: "90 min", speakerNotes: "Students receive 10 alerts across endpoint, network, and SIEM sources. They must triage each using OODA methodology, investigate 3 that require deeper analysis, and produce a triage report for all 10. Include: 2 true positives (one requiring escalation), 5 false positives (requiring documented justification), and 3 ambiguous alerts (requiring judgment calls).", keyPoints: ["Tests: triage methodology, investigation skill, documentation quality", "TP identification with evidence", "FP documentation with justification", "Ambiguous alert handling with reasoned judgment"] },
      { title: "Scenario 2: Incident Response Under Pressure", type: "activity", duration: "90 min", speakerNotes: "Active incident: confirmed compromise with lateral movement. Students must execute: scope assessment, containment recommendation with business impact analysis, evidence preservation, stakeholder notification draft, and regulatory obligation identification. Inject: conflicting information from different sources, time pressure from SLA, and a management request for immediate briefing.", keyPoints: ["Tests: IR lifecycle execution, containment judgment, communication", "Scope assessment accuracy under incomplete information", "Business-aware containment decisions", "Multi-stakeholder communication effectiveness"] },
      { title: "Scenario 3: Operational Judgment", type: "activity", duration: "60 min", speakerNotes: "Complex scenario testing professional judgment: concurrent low-severity alerts that together indicate a sophisticated attack (correlation skill), a compliance trigger during active investigation (prioritization skill), and a tool failure requiring manual workaround (adaptability skill). This scenario has no single right answer — grading focuses on reasoning quality.", keyPoints: ["Tests: correlation, prioritization, adaptability, judgment", "No single right answer — reasoning quality is paramount", "Pattern recognition across seemingly unrelated events", "Professional adaptability when tools fail"] },
      { title: "Readiness Scorecard & Development Plan", type: "checkpoint", duration: "30 min", speakerNotes: "Individual debrief with each student. Present their competency map across all assessment dimensions. Identify: strengths to leverage, areas meeting baseline, and development priorities. Create a specific 30-day development plan for each student targeting their weakest competencies.", keyPoints: ["Personalized competency assessment across all SOC L1 skills", "Strengths identified for team contribution planning", "Development areas with specific improvement actions", "30-day plan connects assessment to continued growth"] },
      { title: "SOC L1 Readiness Declaration", type: "closer", duration: "15 min", speakerNotes: "For students meeting readiness benchmarks: formal acknowledgment of SOC L1 operational readiness. For all students: certificate of completion with competency scores. Final message: 'Readiness is the beginning, not the end. Every shift teaches something new. Stay curious, stay disciplined, stay sharp.'", keyPoints: ["Readiness = foundation for operational growth", "Competency scores inform career development path", "Continuous learning is the professional standard", "SOC L1 is the beginning of the analyst career journey"] }
    ],
    closingChallenge: "Write your own professional development plan: identify your 3 strongest competencies, 3 development priorities, and specific actions for the next 90 days.",
    transitionToNext: "SOC L1 Foundation Complete. The journey continues with specialization: L2 Investigation, Threat Hunting, or GRC specialization paths."
  }
];

export const getTeachingScript = (moduleId: number): TeachingScript | undefined => {
  return teachingScripts.find(s => s.moduleId === moduleId);
};
