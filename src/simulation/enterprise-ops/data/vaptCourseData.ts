// VAPT (Vulnerability Assessment & Penetration Testing) Course
// Aligned with vulnScanData CVEs and enterprise infrastructure
// Covers: Nmap, Nessus, Qualys, Burp Suite, Metasploit, Nikto, OWASP ZAP, Wireshark, OpenVAS, Nuclei

import { Module } from '@eops/data/itsmCourseData';

export const vaptCourse: Module[] = [
  // ─── Module 1: VAPT Foundations ───
  {
    id: 'vapt-foundations',
    number: 1,
    title: 'VAPT Foundations & Methodology',
    subtitle: 'Lifecycle, Standards & Legal Framework',
    description: 'Master the VAPT lifecycle — from scoping and rules of engagement to reporting and retesting. Understand how VAPT maps to compliance requirements (PCI-DSS 11.3, ISO 27001 A.12.6, RBI Cyber Framework) and the legal boundaries of authorized testing.',
    duration: '3 hours',
    concepts: [
      {
        title: 'VAPT vs Vulnerability Scanning vs Penetration Testing',
        explanation: 'Vulnerability Assessment (VA) identifies weaknesses using automated scanners. Penetration Testing (PT) actively exploits those weaknesses to prove impact. VAPT combines both — assess first, then validate through controlled exploitation. VA answers "what\'s vulnerable," PT answers "what\'s exploitable and how bad."',
        whyMatters: 'Organizations that only run VA miss exploitable chains. Those that skip VA and jump to PT waste time on non-issues. The combined VAPT approach ensures comprehensive coverage with prioritized proof-of-concept exploitation.',
        commonMistakes: [
          'Running Nessus scans and calling it a "penetration test" — VA ≠ PT',
          'Skipping the scoping phase and testing out-of-scope systems',
          'Not getting written authorization (Rules of Engagement) before testing',
          'Confusing VAPT with Red Team exercises — VAPT is structured, Red Team is adversarial simulation'
        ]
      },
      {
        title: 'VAPT Methodology Frameworks',
        explanation: 'Industry-standard methodologies include OWASP Testing Guide (web apps), PTES (Penetration Testing Execution Standard), OSSTMM (Open Source Security Testing Methodology Manual), and NIST SP 800-115 (Technical Guide to Information Security Testing). Each provides structured phases: Planning → Discovery → Attack → Reporting.',
        whyMatters: 'Without a methodology, testing is ad-hoc and inconsistent. Frameworks ensure repeatability, completeness, and defensible results that auditors and regulators accept.',
        commonMistakes: [
          'Using a single methodology for all asset types — web apps need OWASP, infra needs PTES',
          'Skipping the planning phase to "save time" and missing critical scope items',
          'Not documenting findings as you go — reconstructing steps later is unreliable',
          'Ignoring the retesting phase that validates remediation effectiveness'
        ]
      },
      {
        title: 'Legal & Compliance Alignment',
        explanation: 'VAPT is mandated by PCI-DSS (Requirement 11.3 — annual pen test), RBI Cyber Security Framework (periodic VAPT for banks/NBFCs), SEBI CSCRF (annual VAPT for market infrastructure), ISO 27001 (A.12.6.1 — technical vulnerability management), and CERT-In guidelines. Written authorization, scope documents, and NDA are mandatory before testing.',
        whyMatters: 'Unauthorized testing is a criminal offense under the IT Act 2000 (India) and CFAA (US). Even internal testing requires formal authorization to protect the tester and the organization.',
        commonMistakes: [
          'Testing production systems during business hours without change management approval',
          'Not defining out-of-scope systems explicitly in the RoE document',
          'Failing to report critical findings immediately (CERT-In requires 6-hour notification)',
          'Storing VAPT reports without proper classification — they contain exploit details'
        ]
      }
    ],
    keyTerms: [
      { term: 'RoE', definition: 'Rules of Engagement — formal document defining scope, boundaries, timelines, and escalation procedures for VAPT.' },
      { term: 'PTES', definition: 'Penetration Testing Execution Standard — a comprehensive methodology covering pre-engagement through reporting.' },
      { term: 'OWASP', definition: 'Open Web Application Security Project — provides the Testing Guide and Top 10 for web application security.' },
      { term: 'CVSS', definition: 'Common Vulnerability Scoring System — standardized severity rating from 0.0 to 10.0 used in all VAPT reports.' },
      { term: 'Scope Creep', definition: 'Uncontrolled expansion of testing targets beyond the agreed scope, which can cause service disruption.' }
    ],
    labs: [
      {
        id: 'vapt-lab-1',
        title: 'Create a VAPT Scope Document',
        scenario: 'Apex Global Holdings has requested an annual VAPT engagement. You need to create the scoping document covering their perimeter (FW-PERIMETER-01), web applications (portal.apexglobal.com), and cloud infrastructure (AWS ap-south-1).',
        duration: '20 minutes',
        difficulty: 'beginner',
        objectives: [
          'Define in-scope and out-of-scope assets using the CMDB',
          'Draft Rules of Engagement with testing windows and escalation contacts',
          'Map VAPT requirements to PCI-DSS 11.3 and RBI Cyber Framework',
          'Identify testing methodology per asset type'
        ],
        steps: [
          { id: 's1', title: 'Review Target Assets', instruction: 'Open the Asset Inventory and identify all internet-facing assets.', action: 'Filter assets by exposure: internet to list perimeter systems', validation: 'You see FW-PERIMETER-01, SRV-WEB-01, FW-BRANCH-UAE as internet-facing', hint: 'These are the primary VAPT targets — they have the highest exposure risk' },
          { id: 's2', title: 'Define Scope Boundaries', instruction: 'Create a scope document listing in-scope IPs, domains, and cloud accounts.', action: 'Document: 10.0.0.1 (FW-PERIMETER-01), portal.apexglobal.com, AWS ap-south-1', validation: 'Scope includes 3 target categories: network, web app, and cloud', hint: 'Always separate network testing from web app testing — different tools and methodologies' },
          { id: 's3', title: 'Set Testing Windows', instruction: 'Define permitted testing times to avoid business disruption.', action: 'Set testing window: weekdays 22:00-06:00 IST for network, anytime for web app staging', validation: 'Production systems have off-hours windows; staging environments have unrestricted testing', hint: 'Never run exploitation against production during business hours without explicit approval' },
          { id: 's4', title: 'Map to Compliance', instruction: 'Link each test to the compliance requirement it satisfies.', action: 'Map: Network PT → PCI-DSS 11.3.1, Web App PT → PCI-DSS 11.3.2, Cloud → RBI Cyber Framework', validation: 'Each test has a traceable compliance justification', hint: 'Auditors want to see direct mapping between VAPT activities and control requirements' }
        ],
        auditorQuestions: [
          'Can you show the signed Rules of Engagement for the most recent VAPT?',
          'How do you ensure VAPT covers all in-scope CDE systems for PCI-DSS?',
          'What is your process when a critical vulnerability is found during testing?',
          'How do you validate that VAPT findings have been remediated?'
        ],
        realWorldInsight: 'The #1 VAPT audit finding is incomplete scope. Auditors compare VAPT targets against the asset inventory — if your CMDB shows 50 internet-facing assets but your VAPT only covers 30, that\'s a finding.',
        grcConnection: 'PCI-DSS 11.3 requires annual penetration testing of the Cardholder Data Environment. ISO 27001 A.12.6.1 requires technical vulnerability management. RBI mandates periodic VAPT for all regulated entities.'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the primary difference between Vulnerability Assessment and Penetration Testing?', options: ['VA uses automated tools; PT uses manual tools', 'VA identifies weaknesses; PT exploits them to prove impact', 'VA is for web apps; PT is for networks', 'VA is free; PT is expensive'], correctIndex: 1, explanation: 'VA scans for known vulnerabilities. PT goes further by attempting exploitation to demonstrate real-world impact and attack chains.' },
      { question: 'Which compliance framework requires annual penetration testing of the CDE?', options: ['ISO 27001', 'NIST CSF', 'PCI-DSS Requirement 11.3', 'SOC 2 Type II'], correctIndex: 2, explanation: 'PCI-DSS 11.3 specifically mandates annual penetration testing of the cardholder data environment and segmentation controls.' },
      { question: 'What must be obtained BEFORE starting any VAPT engagement?', options: ['Nessus license', 'Written Rules of Engagement and authorization', 'CVE database subscription', 'Insurance policy'], correctIndex: 1, explanation: 'Written authorization (RoE) is mandatory. Without it, even authorized employees testing their own systems can face legal consequences.' }
    ]
  },

  // ─── Module 2: Nmap — Network Discovery & Reconnaissance ───
  {
    id: 'vapt-nmap',
    number: 2,
    title: 'Nmap — Network Discovery & Reconnaissance',
    subtitle: 'Port Scanning, Service Detection & NSE Scripts',
    description: 'Master Nmap for network reconnaissance — from host discovery and port scanning to service/version detection and NSE script automation. Learn to map the attack surface of enterprise networks like Apex Global Holdings\' infrastructure.',
    duration: '4 hours',
    concepts: [
      {
        title: 'Host Discovery & Network Mapping',
        explanation: 'Nmap\'s host discovery uses ICMP echo, TCP SYN to port 443, TCP ACK to port 80, and ICMP timestamp probes. For enterprise networks like 10.0.0.0/8, use -sn for ping sweep, -Pn to skip discovery (assumes all hosts are up), and -PR for ARP discovery on local segments.',
        whyMatters: 'You can\'t test what you don\'t know exists. Host discovery is phase 1 of every VAPT — it maps the real attack surface, which often differs from the CMDB.',
        commonMistakes: [
          'Running nmap without -Pn against firewalled hosts that block ICMP — missing live targets',
          'Scanning /8 networks with full port scans — takes days and triggers IDS alerts',
          'Not comparing scan results with CMDB — rogue devices are a critical finding',
          'Using -A (aggressive) scan during stealth engagements — it\'s extremely noisy'
        ]
      },
      {
        title: 'Port Scanning Techniques',
        explanation: 'SYN scan (-sS) is the default — fast, stealthy, never completes the TCP handshake. Connect scan (-sT) completes the handshake (needed without root). UDP scan (-sU) is slow but critical for DNS (53), SNMP (161), and TFTP (69). Combine with --top-ports 1000 for efficiency or -p- for comprehensive coverage.',
        whyMatters: 'Different scan types reveal different information. SYN scan finds open TCP ports; UDP scan finds SNMP and DNS services that are common attack vectors. Enterprise VAPT must cover both protocols.',
        commonMistakes: [
          'Skipping UDP scans — SNMP community strings on network devices are a common critical finding',
          'Using -p- on large networks without rate limiting (-T2 or --max-rate)',
          'Not understanding that filtered ports ≠ closed ports — firewalls may be silently dropping packets',
          'Running scans as non-root user (falls back to connect scan, which is slower and logged)'
        ]
      },
      {
        title: 'Service Detection & NSE Scripts',
        explanation: 'Version detection (-sV) probes open ports to identify the service and version (e.g., "Apache httpd 2.4.51" or "OpenSSH 9.3"). NSE (Nmap Scripting Engine) provides 600+ scripts for vulnerability detection (vuln category), brute force (brute), and discovery. Key scripts: smb-vuln-ms17-010 (EternalBlue), http-title, ssl-enum-ciphers.',
        whyMatters: 'Port numbers alone are insufficient — the same port can run different services. Version detection enables precise CVE matching (e.g., CVE-2024-21762 affects FortiOS 7.2.3 on port 443).',
        commonMistakes: [
          'Reporting "port 443 open" without identifying the actual service — it could be HTTPS, VPN, or custom app',
          'Running all NSE scripts (--script=all) — some scripts are intrusive and can crash services',
          'Not correlating Nmap version detection with CVE databases for known vulnerabilities',
          'Ignoring SSL/TLS configuration — weak ciphers and expired certificates are common VAPT findings'
        ]
      },
      {
        title: 'Nmap in VAPT Reporting',
        explanation: 'Nmap output formats include: -oN (normal text), -oX (XML for parsing), -oG (greppable), and -oA (all formats). XML output integrates with Metasploit (db_nmap), Nessus import, and custom reporting tools. Always save scan results — they form the evidence base for VAPT reports.',
        whyMatters: 'VAPT reports must include evidence. Nmap scan outputs prove the attack surface existed at the time of testing. XML format enables automated correlation with vulnerability scanners.',
        commonMistakes: [
          'Not saving scan output — you\'ll need to rescan to generate evidence for the report',
          'Using -oN only — XML is essential for tool integration and automated processing',
          'Not timestamping scans — VAPT reports require exact scan dates for compliance',
          'Sharing raw Nmap output in reports instead of summarizing with risk context'
        ]
      }
    ],
    keyTerms: [
      { term: 'SYN Scan', definition: 'Half-open scan (-sS) that sends SYN packets without completing the handshake. Fast, stealthy, and the default scan type.' },
      { term: 'NSE', definition: 'Nmap Scripting Engine — Lua-based scripting framework with 600+ scripts for vulnerability detection, brute force, and discovery.' },
      { term: 'Service Fingerprinting', definition: 'Probing technique that identifies the exact software and version running on an open port.' },
      { term: 'Rate Limiting', definition: 'Controlling scan speed (--max-rate, -T flags) to avoid triggering IDS/IPS or causing service disruption.' },
      { term: 'Filtered Port', definition: 'A port where packets are silently dropped by a firewall — neither open nor closed, indicating a firewall is present.' }
    ],
    labs: [
      {
        id: 'vapt-lab-nmap',
        title: 'Nmap Reconnaissance of Apex Global Infrastructure',
        scenario: 'You are conducting the reconnaissance phase of a VAPT engagement for Apex Global Holdings. Your scope includes the perimeter network (FW-PERIMETER-01 at 10.0.0.1), web servers (SRV-WEB-01 at 10.10.20.5), and the CI/CD pipeline (SRV-CI-01 at 10.10.30.15). Map the attack surface using Nmap.',
        duration: '30 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Perform host discovery across target subnets',
          'Execute SYN and UDP scans on identified hosts',
          'Use NSE scripts to identify known vulnerabilities (CVE-2024-21762 on FortiOS)',
          'Correlate Nmap findings with CMDB asset records'
        ],
        steps: [
          { id: 's1', title: 'Ping Sweep', instruction: 'Run a host discovery scan across the 10.0.0.0/24 subnet.', action: 'nmap -sn 10.0.0.0/24 -oX /tmp/discovery.xml', validation: 'You discover FW-PERIMETER-01 (10.0.0.1) and other perimeter hosts', hint: 'Use -Pn if ICMP is blocked by the perimeter firewall' },
          { id: 's2', title: 'SYN Scan + Version Detection', instruction: 'Run a SYN scan with version detection on the FortiGate firewall.', action: 'nmap -sS -sV -p 443,22,8080 10.0.0.1 -oX /tmp/fw-scan.xml', validation: 'Port 443: FortiOS 7.2.3 SSL VPN detected — matches CVE-2024-21762 affected version', hint: 'The version string is critical — it tells us if the CVE applies' },
          { id: 's3', title: 'NSE Vulnerability Scripts', instruction: 'Run vulnerability detection scripts against the web server.', action: 'nmap --script=http-vuln*,ssl-enum-ciphers -p 8443 10.10.20.5', validation: 'Scripts detect Apache Struts and weak TLS ciphers on SRV-WEB-01', hint: 'NSE vuln scripts can identify CVE-2023-44228 (Struts RCE) without exploitation' },
          { id: 's4', title: 'Jenkins Enumeration', instruction: 'Scan the CI/CD server for exposed services.', action: 'nmap -sV -p 8080 --script=http-title,http-server-header 10.10.30.15', validation: 'Jenkins 2.426.2 detected on port 8080 — matches CVE-2024-23897 affected version', hint: 'Jenkins version in the HTTP header confirms the CLI file read vulnerability' }
        ],
        auditorQuestions: [
          'How do you ensure all in-scope IP ranges are scanned during the VAPT?',
          'Can you demonstrate that scan results match the authorized scope document?',
          'How do you handle discovering assets that are not in the CMDB?',
          'What is your process for correlating Nmap findings with known CVEs?'
        ],
        realWorldInsight: 'In real VAPT engagements, Nmap often discovers more assets than the CMDB lists. These "shadow IT" systems are usually unpatched and unmonitored — making them prime attack vectors.',
        grcConnection: 'Asset discovery during VAPT directly supports ISO 27001 A.8.1 (Asset Inventory) and NIST CSF ID.AM (Asset Management). Discrepancies between scan results and CMDB are audit findings.'
      }
    ],
    assessmentQuestions: [
      { question: 'Which Nmap scan type is stealthy because it never completes the TCP handshake?', options: ['Connect scan (-sT)', 'SYN scan (-sS)', 'FIN scan (-sF)', 'UDP scan (-sU)'], correctIndex: 1, explanation: 'SYN scan sends a SYN packet and analyzes the response without completing the 3-way handshake, making it faster and less likely to be logged by applications.' },
      { question: 'Why is UDP scanning critical in VAPT despite being slow?', options: ['UDP is faster than TCP', 'DNS (53), SNMP (161), and TFTP (69) run on UDP and are common attack vectors', 'UDP scanning finds more CVEs', 'Compliance requires UDP-only testing'], correctIndex: 1, explanation: 'SNMP with default community strings, open DNS resolvers, and TFTP servers are frequently exploited. Skipping UDP scanning misses these critical findings.' },
      { question: 'Nmap version detection (-sV) reveals that port 443 on 10.0.0.1 runs FortiOS 7.2.3. What should you do next?', options: ['Close the port immediately', 'Check if FortiOS 7.2.3 is affected by known CVEs like CVE-2024-21762', 'Ignore it — HTTPS is always secure', 'Run a UDP scan on the same port'], correctIndex: 1, explanation: 'Version detection enables precise CVE matching. FortiOS 7.2.3 is affected by CVE-2024-21762 (CVSS 9.8) — a critical RCE in the SSL VPN that\'s actively exploited.' }
    ]
  },

  // ─── Module 3: Nessus & OpenVAS — Vulnerability Scanning ───
  {
    id: 'vapt-vuln-scanning',
    number: 3,
    title: 'Nessus & OpenVAS — Enterprise Vulnerability Scanning',
    subtitle: 'Scan Profiles, Plugin Architecture & False Positive Management',
    description: 'Deploy and operate enterprise vulnerability scanners. Master Nessus plugin families, OpenVAS NVT feeds, scan profile configuration, credential scanning, and the critical skill of triaging false positives vs. true positives in enterprise environments.',
    duration: '4 hours',
    concepts: [
      {
        title: 'Nessus Architecture & Plugin System',
        explanation: 'Nessus uses a plugin-based architecture with 180,000+ plugins organized into families (Windows, Ubuntu, Web Servers, Firewalls, etc.). Each plugin checks for a specific vulnerability. Credentialed scans authenticate to targets for deep inspection; uncredentialed scans only probe network-visible services. Scan policies define which plugins run, credentials, and scheduling.',
        whyMatters: 'Enterprise VAPT relies on scanner accuracy. Understanding plugin architecture helps you configure scans that find real vulnerabilities without generating thousands of noise findings. Credentialed scans find 45-60% more vulnerabilities than uncredentialed.',
        commonMistakes: [
          'Running uncredentialed scans and reporting them as "comprehensive" — they miss local vulnerabilities',
          'Not updating plugins before scanning — new CVEs like CVE-2024-3400 need the latest plugins',
          'Using the "Full Scan" template on production — some plugins are intrusive (DoS checks)',
          'Ignoring scan errors — failed authentication means entire systems were not properly assessed'
        ]
      },
      {
        title: 'OpenVAS & Greenbone — Open Source Alternative',
        explanation: 'OpenVAS (Open Vulnerability Assessment Scanner) is the open-source scanner behind Greenbone. It uses NVT (Network Vulnerability Tests) feeds — similar to Nessus plugins. The Greenbone Community Edition provides the same scanning engine with community-maintained vulnerability tests. Ideal for labs and cost-constrained environments.',
        whyMatters: 'Not every organization can afford Nessus Professional ($3,590/year per scanner). OpenVAS provides a credible alternative for continuous scanning, and understanding both tools makes you vendor-agnostic.',
        commonMistakes: [
          'Using outdated NVT feeds — OpenVAS community feeds lag behind commercial scanners by days',
          'Not configuring scan credentials — same issue as Nessus, uncredentialed scans miss local vulns',
          'Running OpenVAS on underpowered hardware — it needs 8GB+ RAM for enterprise scans',
          'Comparing OpenVAS results directly to Nessus — different detection engines may disagree on findings'
        ]
      },
      {
        title: 'Scan Profile Configuration for Enterprise',
        explanation: 'Different assets need different scan profiles: Full Infrastructure Scan (weekly, all plugins), Web Application Scan (daily, web-focused plugins), Compliance Scan (PCI-DSS template, CIS benchmarks), Cloud Posture Scan (AWS/Azure configuration checks). Each profile balances thoroughness vs. scan time vs. network impact.',
        whyMatters: 'One-size-fits-all scanning is inefficient and disruptive. Apex Global\'s scan profiles demonstrate this: Full Infra runs weekly (847 findings in 4h32m), while DMZ Quick Scan runs every 6 hours (7 findings in 12m). Different risk zones need different scan cadences.',
        commonMistakes: [
          'Running full scans hourly — wastes bandwidth and generates duplicate findings',
          'Not separating PCI zone scans from general infrastructure scans',
          'Scanning cloud resources with infrastructure plugins — use cloud-specific checks',
          'Forgetting to schedule scans during maintenance windows for production systems'
        ]
      },
      {
        title: 'False Positive Management & Validation',
        explanation: 'False positives are scanner findings that report a vulnerability that doesn\'t actually exist. Validation involves manual verification: checking the actual software version, testing if the vulnerability is exploitable, or confirming that mitigating controls exist. Enterprise environments average 15-25% false positive rates.',
        whyMatters: 'False positives waste remediation team time and erode trust in the scanning program. But dismissing real findings as false positives (false negatives) is far worse. Proper validation is a core VAPT analyst skill.',
        commonMistakes: [
          'Marking findings as false positive without manual validation evidence',
          'Using "accepted risk" as a catch-all to reduce finding counts without proper approval',
          'Not documenting false positive justifications — auditors will question every dismissal',
          'Relying solely on scanner output without cross-referencing CVE details and affected versions'
        ]
      }
    ],
    keyTerms: [
      { term: 'Plugin', definition: 'A detection script in Nessus that checks for a specific vulnerability. 180,000+ plugins organized by family.' },
      { term: 'NVT', definition: 'Network Vulnerability Test — OpenVAS equivalent of Nessus plugins, maintained by the Greenbone community.' },
      { term: 'Credentialed Scan', definition: 'A scan that authenticates to the target using SSH keys or Windows credentials for deep local inspection.' },
      { term: 'False Positive', definition: 'A scanner finding that incorrectly reports a vulnerability that doesn\'t actually exist on the target.' },
      { term: 'Scan Policy', definition: 'A configuration template defining which plugins, credentials, ports, and settings to use for a scan.' }
    ],
    labs: [
      {
        id: 'vapt-lab-scanning',
        title: 'Configure & Analyze Enterprise Vulnerability Scans',
        scenario: 'Apex Global\'s Full Infrastructure Scan has completed with 847 findings (12 critical, 45 high). You need to review the scan profiles, validate critical findings against the CVE database, and identify false positives.',
        duration: '35 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Review scan profile configurations and understand their purpose',
          'Validate critical findings (CVE-2024-21762, CVE-2024-3400) against affected assets',
          'Identify and document false positives with justification',
          'Correlate scanner findings with Nmap reconnaissance results'
        ],
        steps: [
          { id: 's1', title: 'Review Scan Profiles', instruction: 'Open the Scan Profiles panel and review each profile\'s configuration.', action: 'Compare Full Infrastructure (weekly, 4h32m, 847 findings) vs DMZ Quick (6-hourly, 12m, 7 findings)', validation: 'You understand why different zones need different scan cadences and plugin sets', hint: 'Full scans catch everything but take hours; quick scans detect new perimeter issues rapidly' },
          { id: 's2', title: 'Validate CVE-2024-21762', instruction: 'Open the critical finding for CVE-2024-21762 on FW-PERIMETER-01 and verify it\'s a true positive.', action: 'Check: FortiOS version (7.2.3) is in the affected range, port 443 SSL VPN is confirmed active', validation: 'True positive confirmed — FortiOS 7.2.3 is affected, exploit available, patch available (7.2.7)', hint: 'Cross-reference with your Nmap scan that confirmed FortiOS 7.2.3 on port 443' },
          { id: 's3', title: 'Assess False Positive Candidates', instruction: 'Review medium findings and identify any that may be false positives based on version mismatch.', action: 'Check OpenSSL finding on SRV-PROXY-02 — verify the actual installed version vs reported version', validation: 'If OpenSSL 3.0.10 is installed but scanner reports vuln for 3.0.8, it\'s a false positive', hint: 'Credentialed scans reduce false positives because they check installed package versions directly' },
          { id: 's4', title: 'Generate Risk-Prioritized Report', instruction: 'Sort findings by risk score (CVSS × asset criticality × exposure) and identify the top 5 remediation priorities.', action: 'Apply risk prioritization: CVE-2024-3400 (CVSS 10.0, internet-facing) ranks highest', validation: 'Top priorities: PAN-OS RCE, FortiOS RCE, Struts RCE, Jenkins CLI Read, TeamCity Auth Bypass', hint: 'Internet-facing + exploit available + critical CVSS = highest remediation priority' }
        ],
        auditorQuestions: [
          'How do you differentiate between credentialed and uncredentialed scan results?',
          'What is your false positive validation process and who approves dismissals?',
          'Can you demonstrate continuous scanning coverage for all in-scope assets?',
          'How do you ensure scan plugins are updated before each assessment?'
        ],
        realWorldInsight: 'The F5 BIG-IP finding (CVE-2023-46747) on LB-PROD-01 was remediated — showing the scan profile correctly detected it, the team patched it, and the follow-up scan confirmed resolution. This is the ideal vulnerability lifecycle.',
        grcConnection: 'Continuous vulnerability scanning satisfies PCI-DSS 11.2 (quarterly ASV scans), ISO 27001 A.12.6.1 (technical vulnerability management), and RBI Cyber Framework requirements for periodic VAPT of critical systems.'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the primary advantage of credentialed scanning over uncredentialed?', options: ['Faster scan times', 'Finds 45-60% more vulnerabilities by checking local packages and configurations', 'No network access required', 'Doesn\'t require Nessus license'], correctIndex: 1, explanation: 'Credentialed scans authenticate to the target and inspect installed software, registry keys, and configurations — finding local vulnerabilities that network-only scans cannot detect.' },
      { question: 'A scanner reports CVE-2023-5678 on SRV-PROXY-02 running OpenSSL 3.0.10, but the CVE affects versions < 3.0.9. What should you classify this as?', options: ['Critical vulnerability', 'False positive — version is not affected', 'Accepted risk', 'Informational finding'], correctIndex: 1, explanation: 'The installed version (3.0.10) is above the affected range (< 3.0.9). This is a false positive caused by imprecise version matching in the scanner plugin.' },
      { question: 'Why does Apex Global run different scan profiles for DMZ vs internal infrastructure?', options: ['DMZ systems are less important', 'Different zones have different risk profiles, requiring different scan cadences and plugin sets', 'Internal systems don\'t have vulnerabilities', 'Compliance only requires DMZ scanning'], correctIndex: 1, explanation: 'Internet-facing DMZ systems need frequent quick scans (every 6 hours) for rapid detection, while internal infrastructure gets comprehensive weekly scans that cover all plugin families.' }
    ]
  },

  // ─── Module 4: Burp Suite — Web Application Testing ───
  {
    id: 'vapt-burp',
    number: 4,
    title: 'Burp Suite — Web Application Penetration Testing',
    subtitle: 'Proxy, Scanner, Intruder, Repeater & Extensions',
    description: 'Master Burp Suite Professional for web application VAPT. Learn to intercept and modify HTTP requests, use the automated scanner, conduct parameter fuzzing with Intruder, and test authentication/authorization flaws on enterprise web applications.',
    duration: '5 hours',
    concepts: [
      {
        title: 'Burp Proxy & HTTP Interception',
        explanation: 'Burp Proxy sits between your browser and the target, intercepting every HTTP/HTTPS request and response. You can view, modify, and forward requests in real-time. This enables testing authentication tokens, session cookies, CSRF tokens, and API parameters that automated scanners miss.',
        whyMatters: 'Web app vulnerabilities like IDOR, broken access control, and business logic flaws cannot be found by automated scanners. Manual interception with Burp Proxy is how professional pentesters discover these high-impact issues.',
        commonMistakes: [
          'Forgetting to install Burp\'s CA certificate — HTTPS interception will fail silently',
          'Intercepting ALL traffic instead of scoping to the target domain',
          'Not using scope filtering — your proxy history fills with irrelevant third-party requests',
          'Modifying requests without understanding the application flow — can corrupt session state'
        ]
      },
      {
        title: 'Burp Scanner — Automated Vulnerability Detection',
        explanation: 'Burp Scanner crawls the application and tests for OWASP Top 10 vulnerabilities: SQLi, XSS, SSRF, path traversal, command injection, and more. It uses both passive analysis (reviewing responses) and active testing (sending payloads). Scan configurations control speed, insertion points, and issue types.',
        whyMatters: 'Automated scanning finds the "low-hanging fruit" — common vulnerabilities that affect most web apps. On Apex Global\'s portal, this would catch path traversal issues like CVE-2023-44228 (Apache Struts RCE).',
        commonMistakes: [
          'Running active scans against production without approval — payloads can modify data',
          'Trusting scanner results without manual validation — high false positive rate for complex apps',
          'Not configuring scan scope — Burp will follow links to external domains',
          'Ignoring "information" findings — they reveal technology stack details useful for targeted testing'
        ]
      },
      {
        title: 'Intruder — Parameter Fuzzing & Brute Force',
        explanation: 'Intruder automates request manipulation: inject payloads into parameters to test for injection flaws, brute force credentials, enumerate valid usernames, and test rate limiting. Attack types: Sniper (one parameter at a time), Battering Ram (same payload everywhere), Pitchfork (parallel lists), Cluster Bomb (all combinations).',
        whyMatters: 'Intruder tests edge cases that manual testing can\'t cover efficiently. Testing 1000 SQLi payloads against 20 parameters would take days manually but minutes with Intruder.',
        commonMistakes: [
          'Using Cluster Bomb with large wordlists — generates millions of requests and takes hours',
          'Not rate-limiting Intruder attacks — can trigger WAF blocks or account lockouts',
          'Forgetting to analyze response lengths — different lengths indicate different server behavior',
          'Using Intruder for credential brute force without checking for account lockout policies first'
        ]
      },
      {
        title: 'Repeater & Manual Testing Workflow',
        explanation: 'Repeater sends individual modified requests and displays responses side by side. It\'s the primary tool for manual testing: modify a parameter, send, analyze the response, adjust, repeat. Use for IDOR testing (change user IDs), privilege escalation (modify role parameters), and business logic testing.',
        whyMatters: 'The highest-impact web app vulnerabilities (IDOR, broken access control, business logic flaws) are found through manual testing in Repeater, not automated scanning. These vulnerabilities are specific to the application\'s logic.',
        commonMistakes: [
          'Only using automated scanner and skipping manual testing — misses logic flaws',
          'Not testing with different user roles — access control flaws need multi-role testing',
          'Forgetting to test API endpoints separately from the web interface',
          'Not documenting request/response pairs as evidence for the VAPT report'
        ]
      }
    ],
    keyTerms: [
      { term: 'Proxy Interception', definition: 'Capturing HTTP/HTTPS traffic between browser and server for real-time inspection and modification.' },
      { term: 'IDOR', definition: 'Insecure Direct Object Reference — accessing other users\' data by manipulating resource identifiers in requests.' },
      { term: 'Intruder', definition: 'Burp tool for automated payload injection — used for fuzzing, brute force, and parameter enumeration.' },
      { term: 'Repeater', definition: 'Burp tool for sending individual modified HTTP requests and analyzing responses for manual testing.' },
      { term: 'Active Scanning', definition: 'Sending actual attack payloads to test for vulnerabilities — as opposed to passive analysis of existing traffic.' }
    ],
    labs: [
      {
        id: 'vapt-lab-burp',
        title: 'Web App VAPT of portal.apexglobal.com',
        scenario: 'You are testing Apex Global\'s customer portal (portal.apexglobal.com) running on SRV-WEB-01 with Apache Struts 6.1.2. The web app scan found 34 findings including 3 critical. Your job is to validate the path traversal (CVE-2023-44228) and test for additional access control flaws.',
        duration: '40 minutes',
        difficulty: 'advanced',
        objectives: [
          'Configure Burp Proxy and scope to target domain',
          'Validate CVE-2023-44228 (Struts path traversal) using Repeater',
          'Test for IDOR and broken access control in the customer portal',
          'Use Intruder to enumerate valid API endpoints'
        ],
        steps: [
          { id: 's1', title: 'Configure Proxy Scope', instruction: 'Set Burp scope to portal.apexglobal.com and enable HTTPS interception.', action: 'Add portal.apexglobal.com:8443 to scope, install Burp CA certificate', validation: 'Proxy captures HTTPS traffic from the portal, out-of-scope traffic is passed through', hint: 'Always scope your proxy to avoid capturing unrelated traffic' },
          { id: 's2', title: 'Validate Path Traversal', instruction: 'Send a file upload request to Repeater and test for path traversal in the filename parameter.', action: 'Modify filename parameter to "../../../etc/passwd" and analyze the response', validation: 'Server returns file contents — confirming CVE-2023-44228 path traversal is exploitable', hint: 'This proves the scanner finding is a true positive with real exploitation evidence' },
          { id: 's3', title: 'Test Access Controls', instruction: 'Capture a request to view account details and change the user ID parameter.', action: 'In Repeater, change user_id=1001 to user_id=1002 and check if other user data is returned', validation: 'If the server returns another user\'s data, that\'s an IDOR vulnerability', hint: 'Test with both authenticated and unauthenticated sessions' },
          { id: 's4', title: 'API Endpoint Enumeration', instruction: 'Use Intruder to discover hidden API endpoints by fuzzing the path.', action: 'Send GET /api/§§ to Intruder with a common API wordlist, analyze response codes', validation: 'Discover undocumented endpoints returning 200 (accessible) vs 403 (restricted)', hint: 'Response length differences indicate different endpoint behaviors' }
        ],
        auditorQuestions: [
          'How do you test for OWASP Top 10 vulnerabilities in your VAPT process?',
          'Can you demonstrate that all user roles were tested for access control flaws?',
          'How do you handle sensitive data discovered during web app testing?',
          'What is your process for testing APIs separately from the web interface?'
        ],
        realWorldInsight: 'CVE-2023-44228 on SRV-WEB-01 processes customer transactions. A successful path traversal could expose PII and financial records — a DPDP Act violation that requires breach notification to DPA within 72 hours.',
        grcConnection: 'Web application testing satisfies PCI-DSS 6.5 (secure coding), OWASP Top 10 coverage for ISO 27001 A.14.2.5 (secure system engineering), and DPDP Act requirements for protecting personal data processing systems.'
      }
    ],
    assessmentQuestions: [
      { question: 'Which Burp tool is most effective for testing IDOR vulnerabilities?', options: ['Scanner', 'Intruder', 'Repeater', 'Decoder'], correctIndex: 2, explanation: 'Repeater allows you to manually modify individual request parameters (like user IDs) and observe the response — the ideal workflow for testing access control and IDOR.' },
      { question: 'What is the risk of running Burp Scanner\'s active scan against production?', options: ['No risk — Burp is safe', 'Active scan payloads can modify data, trigger alerts, or cause application errors', 'It only works on staging', 'Active scanning is always blocked by WAFs'], correctIndex: 1, explanation: 'Active scanning sends real attack payloads (SQLi, XSS, command injection) that can modify database records, trigger security alerts, and potentially cause application instability.' },
      { question: 'Why should you test API endpoints separately from the web interface?', options: ['APIs are always vulnerable', 'API endpoints may have different authentication and authorization controls than the web interface', 'APIs don\'t need testing', 'Web interface automatically tests APIs'], correctIndex: 1, explanation: 'APIs often have different (sometimes weaker) access controls than web interfaces. Backend API endpoints may lack rate limiting, input validation, or authentication checks that the frontend enforces.' }
    ]
  },

  // ─── Module 5: Metasploit — Exploitation Framework ───
  {
    id: 'vapt-metasploit',
    number: 5,
    title: 'Metasploit — Exploitation & Post-Exploitation',
    subtitle: 'Modules, Payloads, Meterpreter & Pivoting',
    description: 'Learn the Metasploit Framework for controlled exploitation during VAPT engagements. From selecting exploits and configuring payloads to post-exploitation evidence gathering. Understand when and how to use exploitation to prove business impact.',
    duration: '5 hours',
    concepts: [
      {
        title: 'Metasploit Architecture & Module Types',
        explanation: 'Metasploit organizes capabilities into module types: Exploits (code that triggers a vulnerability), Payloads (code that runs after exploitation — shells, Meterpreter), Auxiliary (scanners, fuzzers, brute force), Post (post-exploitation modules for evidence gathering), and Encoders (payload obfuscation). The database (PostgreSQL) stores host data, credentials, and loot.',
        whyMatters: 'In VAPT, exploitation proves impact. Telling a client "CVE-2024-21762 exists on your firewall" is less impactful than "I exploited CVE-2024-21762 and gained root access to your perimeter firewall — here\'s proof." Metasploit provides the controlled exploitation capability.',
        commonMistakes: [
          'Using exploitation in VAPT without explicit written authorization for active exploitation',
          'Running kernel exploits on production systems — risk of crash/data loss',
          'Not recording exploitation steps — evidence is required for the VAPT report',
          'Using Meterpreter on networks with EDR — it will be detected and blocked immediately'
        ]
      },
      {
        title: 'Exploit Selection & Payload Configuration',
        explanation: 'Exploit selection starts with the target vulnerability (CVE-2024-21762 → exploit/fortinet/fortios_ssl_vpn_rce). Payloads are selected based on the target OS and network position: reverse shells for targets behind NAT, bind shells for directly accessible targets, Meterpreter for advanced post-exploitation. Staged payloads (windows/meterpreter/reverse_tcp) are smaller but need a stable connection.',
        whyMatters: 'Wrong payload selection causes exploitation to fail silently. Understanding target environment (OS, architecture, network position, security controls) determines whether you use reverse/bind shells, HTTP/HTTPS tunneling, or native payloads.',
        commonMistakes: [
          'Using default LHOST/LPORT without considering firewall rules between attacker and target',
          'Selecting 64-bit payloads for 32-bit targets',
          'Not testing in a lab first — untested exploits on production can cause crashes',
          'Ignoring exploit reliability ratings — "Excellent" rated exploits are safer for VAPT'
        ]
      },
      {
        title: 'Post-Exploitation & Evidence Gathering',
        explanation: 'After gaining access, post-exploitation modules gather evidence: hashdump (password hashes), screenshot (visual proof), keyscan (demonstrate keylogger risk), file downloads (prove data access), network enumeration (demonstrate lateral movement potential). All evidence must be documented and securely stored.',
        whyMatters: 'Post-exploitation evidence transforms a VAPT finding from "exploitable vulnerability" to "demonstrated business impact." Showing that you accessed the financial database after exploiting the web server proves the attack chain.',
        commonMistakes: [
          'Spending too long in post-exploitation and causing detection by SOC team',
          'Downloading actual sensitive data instead of demonstrating access capability',
          'Not cleaning up persistence mechanisms and shells after testing',
          'Failing to securely delete post-exploitation artifacts from the attacker machine'
        ]
      },
      {
        title: 'Pivoting & Lateral Movement Demonstration',
        explanation: 'Pivoting uses a compromised host as a relay to access networks not directly reachable. In VAPT, this demonstrates that compromising one system (e.g., SRV-WEB-01 in the DMZ) enables access to internal networks (e.g., DB-FIN-PRIMARY). Metasploit\'s autoroute and socks_proxy modules enable this.',
        whyMatters: 'Pivoting proves that network segmentation is insufficient. If an attacker compromises a DMZ web server and can reach the internal financial database, that\'s a critical finding that demands immediate remediation.',
        commonMistakes: [
          'Pivoting without explicit scope authorization for internal networks',
          'Not documenting the pivot chain — the attack path diagram is the most valuable report artifact',
          'Using noisy techniques that trigger IDS/IPS before you can demonstrate the full chain',
          'Assuming network segmentation works without actually testing it through pivoting'
        ]
      }
    ],
    keyTerms: [
      { term: 'Exploit Module', definition: 'Metasploit code that triggers a specific vulnerability to gain access to a target system.' },
      { term: 'Payload', definition: 'Code that executes after successful exploitation — from simple command shells to full Meterpreter sessions.' },
      { term: 'Meterpreter', definition: 'Advanced Metasploit payload providing file access, screenshots, keylogging, pivoting, and privilege escalation in an interactive session.' },
      { term: 'Pivoting', definition: 'Using a compromised system as a relay to access other networks — proving insufficient network segmentation.' },
      { term: 'Loot', definition: 'Collected evidence during post-exploitation: credentials, screenshots, configuration files, database samples.' }
    ],
    labs: [
      {
        id: 'vapt-lab-msf',
        title: 'Controlled Exploitation of Apex Global Vulnerabilities',
        scenario: 'Your VAPT scope includes authorized exploitation. You need to demonstrate the impact of CVE-2024-21762 (FortiOS RCE) and show that compromising FW-PERIMETER-01 enables access to internal servers. Document the full attack chain.',
        duration: '45 minutes',
        difficulty: 'advanced',
        objectives: [
          'Select and configure the appropriate Metasploit exploit module',
          'Demonstrate successful exploitation with evidence',
          'Perform post-exploitation to prove business impact',
          'Document the attack chain for the VAPT report'
        ],
        steps: [
          { id: 's1', title: 'Import Nmap Results', instruction: 'Import previous Nmap scan results into Metasploit\'s database.', action: 'db_nmap -sV -p 443 10.0.0.1 or db_import /tmp/fw-scan.xml', validation: 'Metasploit database shows FW-PERIMETER-01 with FortiOS 7.2.3 on port 443', hint: 'Importing Nmap results links reconnaissance to exploitation seamlessly' },
          { id: 's2', title: 'Select & Configure Exploit', instruction: 'Search for and configure the FortiOS SSL VPN exploit.', action: 'use exploit/fortinet/fortios_ssl_vpn_rce; set RHOSTS 10.0.0.1; set RPORT 443; set LHOST [attacker]', validation: 'Exploit options configured correctly, check/verify target is vulnerable before running', hint: 'Always run "check" before "exploit" to verify vulnerability without exploitation' },
          { id: 's3', title: 'Post-Exploitation Evidence', instruction: 'After gaining access, gather evidence of impact.', action: 'Run: sysinfo, ifconfig (show network access), screenshot, hashdump', validation: 'Evidence shows: root access on perimeter firewall, visibility into internal network interfaces', hint: 'This proves the business impact — perimeter compromise exposes all internal zones' },
          { id: 's4', title: 'Document Attack Chain', instruction: 'Create the attack chain diagram for the VAPT report.', action: 'Document: Nmap discovery → Version detection → CVE match → Exploitation → Root access → Internal network visibility', validation: 'Complete attack chain from reconnaissance to proven impact, with timestamps and evidence', hint: 'The attack chain diagram is the most impactful artifact in any VAPT report' }
        ],
        auditorQuestions: [
          'Was exploitation authorized in the Rules of Engagement?',
          'How do you ensure exploitation doesn\'t cause service disruption?',
          'What evidence was gathered to demonstrate business impact?',
          'Were all exploitation artifacts cleaned up after testing?'
        ],
        realWorldInsight: 'In real VAPT, exploitation of perimeter devices like FortiGate firewalls is the most impactful finding because it proves that an attacker can bypass all network security controls. CVE-2024-21762 has been actively exploited by APT groups — this isn\'t theoretical.',
        grcConnection: 'Exploitation testing satisfies PCI-DSS 11.3.1 (network penetration testing) and proves the effectiveness (or failure) of security controls required by ISO 27001 A.13 (Network Security) and NIST CSF PR.AC (Access Control).'
      }
    ],
    assessmentQuestions: [
      { question: 'When should you use the Metasploit "check" command before "exploit"?', options: ['Never — it wastes time', 'Always — it verifies the target is vulnerable without exploitation', 'Only on Windows targets', 'Only during retesting'], correctIndex: 1, explanation: 'The "check" command verifies vulnerability without exploitation — preventing unnecessary crashes or service disruption. Always check before exploit in VAPT engagements.' },
      { question: 'What does pivoting demonstrate in a VAPT report?', options: ['That the tester has Metasploit skills', 'That network segmentation is insufficient and internal systems are reachable after initial compromise', 'That the target has too many servers', 'That encryption is weak'], correctIndex: 1, explanation: 'Pivoting proves that compromising one system (e.g., DMZ web server) enables access to internal networks — demonstrating that segmentation controls have failed and the blast radius extends beyond the initial compromise.' },
      { question: 'Why should you use "Excellent" rated exploits in VAPT engagements?', options: ['They work faster', 'They have higher reliability and lower risk of crashing the target system', 'They bypass antivirus', 'They generate better reports'], correctIndex: 1, explanation: 'Exploit reliability ratings (Excellent > Great > Good > Normal > Low) indicate how safely the exploit runs. In VAPT, you must minimize the risk of service disruption — Excellent rated exploits are the safest choice.' }
    ]
  },

  // ─── Module 6: OWASP ZAP & Nikto — Web Security Scanning ───
  {
    id: 'vapt-zap-nikto',
    number: 6,
    title: 'OWASP ZAP & Nikto — Web Security Scanning',
    subtitle: 'Automated Web App Scanning, Spider & Active/Passive Analysis',
    description: 'Master open-source web application security scanners. OWASP ZAP for comprehensive proxy-based scanning with spider, active/passive scan, and fuzzer. Nikto for rapid web server misconfiguration detection. Both complement Burp Suite in professional VAPT workflows.',
    duration: '3 hours',
    concepts: [
      {
        title: 'OWASP ZAP — Architecture & Modes',
        explanation: 'ZAP operates in three modes: Standard (GUI proxy like Burp), Daemon (CLI for CI/CD integration), and Attack (automated full scan). The Spider crawls the target to discover URLs, Ajax Spider handles JavaScript-heavy apps, Passive Scan analyzes traffic for issues without sending payloads, and Active Scan sends attack payloads to test for vulnerabilities.',
        whyMatters: 'ZAP is free and open-source — the only professional-grade web app scanner without a license cost. Its CI/CD integration mode enables DevSecOps scanning in build pipelines, catching vulnerabilities before production deployment.',
        commonMistakes: [
          'Using ZAP without scope definition — it will spider the entire internet following links',
          'Running Active Scan on production without authorization — it sends real attack payloads',
          'Not using Ajax Spider for modern single-page applications — traditional spider misses dynamic content',
          'Ignoring Passive Scan findings — they reveal security headers, cookies, and CSP issues without risk'
        ]
      },
      {
        title: 'Nikto — Web Server Misconfiguration Scanner',
        explanation: 'Nikto scans web servers for 7,000+ dangerous files/programs, outdated server versions, and version-specific problems. It checks for default files (/admin, /phpMyAdmin), dangerous HTTP methods (PUT, DELETE), SSL/TLS issues, and server information disclosure. Fast but noisy — not stealthy.',
        whyMatters: 'Nikto finds the configuration mistakes that other scanners miss: default admin pages, directory listing enabled, exposed backup files, and dangerous HTTP methods. These are often the easiest initial access vectors.',
        commonMistakes: [
          'Using Nikto as your only web scanner — it doesn\'t test for SQLi, XSS, or logic flaws',
          'Running Nikto against WAF-protected sites without understanding it will be immediately blocked',
          'Not tuning Nikto with -Plugins to reduce scan time and noise',
          'Ignoring Nikto\'s "outdated version" findings — they map directly to known CVEs'
        ]
      },
      {
        title: 'Nuclei — Template-Based Vulnerability Scanning',
        explanation: 'Nuclei uses YAML-based templates to detect vulnerabilities across web apps, APIs, networks, and cloud. The community maintains 7,000+ templates covering CVEs, misconfigurations, exposed panels, and default credentials. Templates are human-readable and easy to customize for organization-specific checks.',
        whyMatters: 'Nuclei fills the gap between heavy commercial scanners and manual testing. Its template system lets you write custom checks for your organization\'s specific technology stack and rapidly scan for newly disclosed CVEs.',
        commonMistakes: [
          'Running all templates against a single target — use tags to filter relevant templates',
          'Not updating templates before scanning — community releases new CVE templates within hours of disclosure',
          'Using Nuclei\'s intrusive templates on production without understanding their impact',
          'Ignoring template severity ratings and treating all findings equally'
        ]
      }
    ],
    keyTerms: [
      { term: 'Spider', definition: 'Automated crawler that discovers all URLs and entry points in a web application by following links.' },
      { term: 'Active Scan', definition: 'Sending attack payloads to parameters to test for injection, XSS, and other vulnerabilities.' },
      { term: 'Passive Scan', definition: 'Analyzing existing traffic for security issues without sending additional requests — zero risk.' },
      { term: 'Nuclei Template', definition: 'YAML-based detection rule that defines how to check for a specific vulnerability or misconfiguration.' },
      { term: 'WAF', definition: 'Web Application Firewall — inline security control that may block scanner traffic and requires bypass techniques.' }
    ],
    labs: [
      {
        id: 'vapt-lab-zap',
        title: 'Multi-Tool Web App Assessment',
        scenario: 'Complement your Burp Suite testing with OWASP ZAP and Nikto scans of portal.apexglobal.com. Use ZAP for comprehensive scanning and Nikto for misconfiguration detection. Compare findings across tools.',
        duration: '30 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Run ZAP Spider and Active Scan against the target',
          'Execute Nikto scan for server misconfigurations',
          'Run Nuclei with CVE and misconfiguration templates',
          'Cross-reference findings from ZAP, Nikto, Nuclei, and Burp Suite'
        ],
        steps: [
          { id: 's1', title: 'ZAP Spider + Passive Scan', instruction: 'Configure ZAP scope and run the Spider to discover all application endpoints.', action: 'Set context to portal.apexglobal.com:8443, run Spider, review passive scan alerts', validation: 'Spider discovers login, dashboard, API, and file upload endpoints. Passive scan flags missing security headers.', hint: 'Passive scan findings (missing CSP, X-Frame-Options) are real issues that don\'t need active testing to confirm' },
          { id: 's2', title: 'Nikto Server Check', instruction: 'Run Nikto against the web server to identify misconfigurations.', action: 'nikto -h portal.apexglobal.com:8443 -ssl -output /tmp/nikto-report.txt', validation: 'Nikto identifies: Apache Struts version, exposed default pages, directory listing', hint: 'Nikto\'s server version detection confirms the Struts 6.1.2 finding from Nmap and Nessus' },
          { id: 's3', title: 'Nuclei CVE Templates', instruction: 'Run Nuclei with CVE templates against the web server.', action: 'nuclei -u https://portal.apexglobal.com:8443 -tags cve -severity critical,high', validation: 'Nuclei detects CVE-2023-44228 (Struts path traversal) using its specific template', hint: 'Nuclei templates provide proof-of-concept payloads that can be included in VAPT reports' },
          { id: 's4', title: 'Cross-Tool Correlation', instruction: 'Compare findings across all tools and create a unified finding list.', action: 'Map: Struts RCE found by Nmap (version) + Nessus (plugin) + Burp (exploited) + ZAP + Nikto + Nuclei', validation: 'Six tools corroborate the same critical finding — maximum confidence, zero false positive doubt', hint: 'Multi-tool validation is the gold standard for VAPT evidence quality' }
        ],
        auditorQuestions: [
          'How many scanning tools do you use in a typical VAPT engagement?',
          'How do you handle conflicting findings between different scanners?',
          'Can you demonstrate that open-source tools provide equivalent coverage to commercial tools?',
          'How do you ensure scanner findings are validated before inclusion in the report?'
        ],
        realWorldInsight: 'Professional VAPT teams use 3-5 tools minimum per engagement. Each tool has different detection engines and finding overlaps provide high-confidence results. A finding confirmed by 3+ tools is virtually impossible to dispute.',
        grcConnection: 'Using multiple scanning tools demonstrates "defense in depth" in the VAPT process itself. ISO 27001 A.12.6.1 and PCI-DSS 11.3 expect comprehensive testing — relying on a single tool is often an audit concern.'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the advantage of OWASP ZAP\'s Passive Scan over Active Scan?', options: ['Passive Scan finds more vulnerabilities', 'Passive Scan analyzes traffic without sending payloads — zero risk of disruption', 'Passive Scan is faster because it skips JavaScript', 'Passive Scan works without a proxy'], correctIndex: 1, explanation: 'Passive scanning analyzes existing traffic for issues like missing security headers, insecure cookies, and information disclosure — without sending any additional requests that could disrupt the application.' },
      { question: 'Why use Nuclei templates in addition to Nessus/Burp?', options: ['Nuclei is always more accurate', 'Templates are community-maintained and updated within hours of new CVE disclosure, faster than commercial plugin updates', 'Nuclei replaces all other scanners', 'Templates are proprietary'], correctIndex: 1, explanation: 'Nuclei\'s community releases templates for new CVEs within hours of public disclosure, often before commercial scanners update their plugins. This makes it invaluable for testing against newly announced vulnerabilities.' },
      { question: 'A finding is detected by Nmap, Nessus, Burp, and Nuclei. What does this indicate?', options: ['Scanner misconfiguration — they shouldn\'t all agree', 'High-confidence true positive — multi-tool corroboration eliminates false positive doubt', 'You used too many tools', 'Compliance violation'], correctIndex: 1, explanation: 'Multi-tool corroboration is the gold standard in VAPT. When multiple independent detection engines confirm the same finding, it\'s virtually impossible to dispute as a false positive.' }
    ]
  },

  // ─── Module 7: Wireshark — Network Traffic Analysis ───
  {
    id: 'vapt-wireshark',
    number: 7,
    title: 'Wireshark — Network Traffic Analysis for VAPT',
    subtitle: 'Packet Capture, Protocol Analysis & Evidence Collection',
    description: 'Use Wireshark for network-level VAPT evidence: capture exploitation traffic, analyze protocol weaknesses (SMBv1, TLS downgrade), inspect credential exposure in cleartext protocols, and build forensic evidence for VAPT reports.',
    duration: '3 hours',
    concepts: [
      {
        title: 'Packet Capture for VAPT Evidence',
        explanation: 'During VAPT, Wireshark captures network traffic as irrefutable evidence: the exploitation payload sent, the server response, credential hashes transmitted, and lateral movement patterns. Capture filters (BPF) limit collection to relevant traffic; display filters analyze specific protocols or conversations.',
        whyMatters: 'VAPT reports need evidence. A packet capture showing cleartext credentials transmitted over HTTP or SMBv1 is more convincing than a scanner alert. Wireshark provides the forensic-grade evidence that proves vulnerability impact.',
        commonMistakes: [
          'Capturing all traffic without filters — generates GB of data that\'s impossible to analyze',
          'Not using capture filters — display filters only affect viewing, not storage',
          'Forgetting to secure capture files — they contain sensitive data and exploitation evidence',
          'Capturing on the wrong interface — ensure you\'re on the same network segment as the target'
        ]
      },
      {
        title: 'Protocol Weakness Detection',
        explanation: 'Wireshark reveals protocol-level vulnerabilities: SMBv1 usage (CVE-2017-0144 / EternalBlue vector), TLS 1.0/1.1 connections, cleartext HTTP authentication, SNMP v1/v2c community strings in cleartext, Telnet sessions, and FTP credentials. These are commonly found on legacy systems like SRV-FILE-LEGACY.',
        whyMatters: 'Protocol weaknesses like SMBv1 on SRV-FILE-LEGACY (Windows Server 2012 R2) are critical VAPT findings. Wireshark captures prove the protocol is actively in use — not just enabled but actually carrying traffic.',
        commonMistakes: [
          'Only checking if SMBv1 is enabled (Nmap) without proving it\'s actively used (Wireshark)',
          'Ignoring TLS version in captures — many servers still accept TLS 1.0 connections',
          'Not checking for NTLM relay possibilities in captured SMB traffic',
          'Missing DNS queries that reveal internal hostnames and network topology'
        ]
      },
      {
        title: 'SQL & Database Traffic Analysis',
        explanation: 'Wireshark decodes SQL protocol traffic (TDS for SQL Server, MySQL protocol, PostgreSQL). The TLS downgrade vulnerability (CVE-2024-0056) on DB-FIN-PRIMARY can be demonstrated by capturing SQL connections and showing unencrypted or weakly encrypted database queries in transit.',
        whyMatters: 'CVE-2024-0056 on Apex Global\'s financial database means SQL traffic could be intercepted. Wireshark captures proving unencrypted database queries are the most impactful evidence for this medium-severity finding.',
        commonMistakes: [
          'Not capturing database traffic during VAPT — it\'s a critical evidence source',
          'Assuming encrypted connections are secure without verifying TLS version and cipher strength',
          'Capturing actual financial data in SQL queries — capture metadata, not the data itself',
          'Not analyzing connection setup handshakes for TLS downgrade possibilities'
        ]
      }
    ],
    keyTerms: [
      { term: 'BPF', definition: 'Berkeley Packet Filter — the syntax used for capture filters in Wireshark (e.g., "host 10.0.0.1 and port 443").' },
      { term: 'Display Filter', definition: 'Wireshark filter that controls which packets are shown (e.g., "tls.handshake.version == 0x0301" for TLS 1.0).' },
      { term: 'PCAP', definition: 'Packet Capture file format that stores network traffic data — the standard format for forensic evidence.' },
      { term: 'TDS', definition: 'Tabular Data Stream — the network protocol used by Microsoft SQL Server, decodable by Wireshark.' },
      { term: 'Protocol Downgrade', definition: 'Attack that forces a connection to use a weaker version of a protocol (e.g., TLS 1.0 instead of 1.3).' }
    ],
    labs: [
      {
        id: 'vapt-lab-wireshark',
        title: 'Network Evidence Collection for VAPT Report',
        scenario: 'During the VAPT of Apex Global, you need to capture network evidence for three findings: SMBv1 on SRV-FILE-LEGACY, TLS downgrade on DB-FIN-PRIMARY, and SSH Terrapin attack on SRV-JUMP-01. Use Wireshark to build forensic evidence.',
        duration: '30 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Capture SMBv1 traffic proving legacy protocol usage',
          'Demonstrate TLS downgrade vulnerability in SQL Server connections',
          'Analyze SSH cipher negotiation for Terrapin vulnerability (CVE-2023-48795)',
          'Create evidence screenshots for the VAPT report'
        ],
        steps: [
          { id: 's1', title: 'Capture SMBv1 Traffic', instruction: 'Set up Wireshark capture filter for SMB traffic on SRV-FILE-LEGACY.', action: 'Capture filter: host 10.10.40.20 and port 445; display filter: smb.cmd', validation: 'Capture shows SMBv1 negotiation — proving the protocol is actively in use, not just enabled', hint: 'SMBv1 is the attack vector for EternalBlue — proving active usage makes this a critical finding' },
          { id: 's2', title: 'Analyze SQL Server TLS', instruction: 'Capture SQL Server connections and check TLS version negotiation.', action: 'Capture: host 10.10.50.10 and port 1433; filter: tls.handshake.version', validation: 'TLS handshake shows version negotiation — if TLS 1.0 is accepted, CVE-2024-0056 is confirmed', hint: 'Financial database traffic using weak TLS is a compliance violation under PCI-DSS' },
          { id: 's3', title: 'SSH Cipher Analysis', instruction: 'Capture SSH connection to SRV-JUMP-01 and analyze cipher negotiation.', action: 'Capture: host 10.10.30.15 and port 22; filter: ssh.kex.algorithms', validation: 'If chacha20-poly1305 cipher is negotiated, the Terrapin attack (CVE-2023-48795) is applicable', hint: 'The Terrapin attack requires specific cipher suites — Wireshark reveals exactly which ciphers are in use' },
          { id: 's4', title: 'Export Evidence', instruction: 'Export relevant packet captures and create annotated screenshots.', action: 'File → Export Specified Packets for each finding; annotate with CVE ID and risk rating', validation: 'Three PCAP files with annotated evidence ready for VAPT report appendix', hint: 'Label each PCAP with: date, target, CVE, and finding summary for report traceability' }
        ],
        auditorQuestions: [
          'How do you ensure PCAP evidence integrity and chain of custody?',
          'Can you demonstrate that cleartext protocols are actively in use on your network?',
          'How do you verify that TLS configurations meet minimum security standards?',
          'What process ensures legacy protocols like SMBv1 are detected and remediated?'
        ],
        realWorldInsight: 'SMBv1 on SRV-FILE-LEGACY is the same protocol exploited by WannaCry and NotPetya. Wireshark evidence showing active SMBv1 traffic on a server connected to the corporate network is an immediate-action finding in any VAPT report.',
        grcConnection: 'Protocol-level evidence satisfies PCI-DSS 4.1 (strong cryptography in transit), ISO 27001 A.13.1.1 (network controls), and RBI\'s requirement to eliminate legacy protocols from regulated infrastructure.'
      }
    ],
    assessmentQuestions: [
      { question: 'Why is Wireshark evidence stronger than a scanner alert for VAPT reports?', options: ['Wireshark is more expensive', 'Packet captures provide irrefutable forensic evidence that a vulnerability is actively exploitable and in use', 'Scanners are always wrong', 'Wireshark is required by PCI-DSS'], correctIndex: 1, explanation: 'PCAP evidence shows the actual protocol negotiation, cleartext data, and exploitation traffic — it\'s forensic-grade proof that\'s much harder to dispute than a scanner alert based on version matching.' },
      { question: 'How do you prove SMBv1 is actively in use (not just enabled)?', options: ['Check the Windows registry', 'Capture network traffic with Wireshark showing SMBv1 protocol negotiation packets', 'Run Nmap scan', 'Check event logs'], correctIndex: 1, explanation: 'Nmap/Nessus confirm SMBv1 is enabled, but Wireshark captures prove it\'s actively carrying traffic. Active usage is a stronger finding because it demonstrates real-time exposure.' },
      { question: 'What Wireshark filter detects TLS 1.0 connections?', options: ['tcp.port == 443', 'tls.handshake.version == 0x0301', 'ssl == true', 'http.tls_version < 1.2'], correctIndex: 1, explanation: 'TLS 1.0 has version value 0x0301 in the ClientHello/ServerHello handshake. This display filter shows all TLS 1.0 negotiations — evidence of weak encryption.' }
    ]
  },

  // ─── Module 8: Qualys — Cloud-Based Vulnerability Management ───
  {
    id: 'vapt-qualys',
    number: 8,
    title: 'Qualys — Cloud Vulnerability Management Platform',
    subtitle: 'VMDR, Cloud Agents, QID Database & Compliance Scanning',
    description: 'Master Qualys VMDR (Vulnerability Management, Detection, and Response) for enterprise-scale continuous vulnerability assessment. Learn cloud agent deployment, QID-based detection, asset grouping, and PCI-DSS compliance scanning workflows.',
    duration: '3 hours',
    concepts: [
      {
        title: 'Qualys VMDR Architecture',
        explanation: 'Qualys VMDR runs entirely in the cloud — no on-premise scanner infrastructure needed. Detection uses two methods: Network Scanning (agentless, scans IP ranges) and Cloud Agents (lightweight agents installed on endpoints for continuous assessment). QIDs (Qualys IDs) map to CVEs and provide Qualys-specific detection logic, severity scoring, and remediation guidance.',
        whyMatters: 'Qualys is used by 40% of Fortune 500 companies. Understanding VMDR architecture is essential for working in enterprise security operations. Its cloud-native design enables global scanning without managing scanner appliances.',
        commonMistakes: [
          'Deploying only network scanners without agents — misses vulnerabilities on mobile/remote endpoints',
          'Not understanding that QIDs ≠ CVEs — one QID may map to multiple CVEs or vendor advisories',
          'Ignoring agent health status — inactive agents create blind spots in vulnerability coverage',
          'Not configuring scan exclusion windows for critical production systems'
        ]
      },
      {
        title: 'Asset Grouping & Continuous Monitoring',
        explanation: 'Qualys organizes assets into Asset Groups (by IP range, tag, or cloud account) and Business Units. TruRisk scores aggregate vulnerability data at the asset, group, and organizational level. Continuous monitoring tracks vulnerability posture over time, showing improvement trends and regression alerts.',
        whyMatters: 'Enterprise vulnerability management isn\'t about individual CVEs — it\'s about organizational risk posture. Qualys TruRisk enables CISO-level reporting that translates vulnerability data into business risk metrics.',
        commonMistakes: [
          'Not tagging assets properly — makes group-level reporting meaningless',
          'Ignoring TruRisk score trends — a rising score indicates deteriorating security posture',
          'Not correlating Qualys asset groups with CMDB business services',
          'Running one-time scans instead of continuous monitoring — misses new vulnerabilities between scans'
        ]
      },
      {
        title: 'PCI-DSS ASV Scanning with Qualys',
        explanation: 'Qualys is a PCI-DSS Approved Scanning Vendor (ASV). PCI ASV scans are quarterly external scans required by PCI-DSS 11.2.2. They have specific pass/fail criteria: no high-severity vulnerabilities on internet-facing CDE systems. Qualys generates the official ASV scan report required for PCI compliance attestation.',
        whyMatters: 'PCI-DSS compliance requires quarterly ASV scans from an approved vendor. Failed ASV scans mean failed compliance — which can result in fines, higher transaction fees, or loss of payment processing capability.',
        commonMistakes: [
          'Confusing internal vulnerability scans with external ASV scans — they\'re different requirements',
          'Not remediating all high findings before requesting ASV scan attestation',
          'Forgetting that ASV scans must cover ALL internet-facing CDE systems',
          'Not understanding that WAF rules don\'t count as remediation for ASV scan failures'
        ]
      }
    ],
    keyTerms: [
      { term: 'VMDR', definition: 'Vulnerability Management, Detection, and Response — Qualys\'s comprehensive vulnerability lifecycle platform.' },
      { term: 'QID', definition: 'Qualys ID — unique identifier for each detection check, mapping to CVEs and vendor advisories.' },
      { term: 'Cloud Agent', definition: 'Lightweight endpoint agent for continuous vulnerability assessment without network scanning.' },
      { term: 'TruRisk', definition: 'Qualys\'s risk scoring that combines CVSS, threat intelligence, and asset criticality into a single risk metric.' },
      { term: 'ASV', definition: 'Approved Scanning Vendor — PCI-DSS certified vendor authorized to perform quarterly external compliance scans.' }
    ],
    labs: [
      {
        id: 'vapt-lab-qualys',
        title: 'Qualys VMDR Scan Review & Compliance Check',
        scenario: 'Apex Global uses Qualys VMDR for continuous vulnerability management. The latest scan completed with the scan profile "Full Infrastructure Scan" showing 847 findings. Review the results, analyze TruRisk scores, and prepare for the quarterly PCI ASV scan.',
        duration: '25 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Navigate Qualys scan results and understand QID mappings',
          'Analyze TruRisk scores at asset and group levels',
          'Identify findings that would fail a PCI ASV scan',
          'Create a remediation plan prioritized by risk score'
        ],
        steps: [
          { id: 's1', title: 'Review Scan Results', instruction: 'Open the Full Infrastructure Scan results and filter by severity.', action: 'Filter: Severity 5 (Critical) → 12 findings on 6 assets', validation: 'Critical findings include CVE-2024-21762, CVE-2024-3400, CVE-2023-44228', hint: 'Qualys severity 5 = CVSS 9.0+ = Critical = immediate remediation required' },
          { id: 's2', title: 'Analyze TruRisk', instruction: 'Review TruRisk scores for the highest-risk assets.', action: 'Sort assets by TruRisk: FW-BRANCH-UAE (100), FW-PERIMETER-01 (98), SRV-WEB-01 (92)', validation: 'TruRisk scores align with CVE severity and asset criticality', hint: 'TruRisk factors in exploit availability and threat intelligence — not just CVSS' },
          { id: 's3', title: 'PCI ASV Pre-Check', instruction: 'Identify which findings would cause PCI ASV scan failure.', action: 'Filter: internet-facing assets + severity >= high → list findings that block PCI compliance', validation: 'FW-PERIMETER-01 (CVE-2024-21762) and SRV-WEB-01 (CVE-2023-44228) would fail ASV', hint: 'Any high/critical finding on internet-facing CDE systems = automatic ASV fail' },
          { id: 's4', title: 'Remediation Priority', instruction: 'Create a risk-prioritized remediation plan.', action: 'Priority: 1) PAN-OS RCE, 2) FortiOS RCE, 3) Struts RCE, 4) Jenkins CLI Read, 5) TeamCity Auth Bypass', validation: 'Plan addresses all critical/high findings with SLA-aligned timelines', hint: 'Internet-facing + exploit available = 24-hour SLA; internal high = 7-day SLA' }
        ],
        auditorQuestions: [
          'Can you show quarterly ASV scan results for the past year?',
          'How do you track remediation progress between scan cycles?',
          'What is your process for handling ASV scan failures?',
          'How do Qualys TruRisk scores inform your vulnerability prioritization?'
        ],
        realWorldInsight: 'Qualys scan profiles at Apex Global mirror real enterprise configurations: weekly full scans, daily web app scans, and 6-hour DMZ quick scans. This layered scanning approach ensures continuous coverage without overwhelming the network.',
        grcConnection: 'Qualys ASV scanning directly satisfies PCI-DSS 11.2.2 (quarterly external scans). TruRisk reporting supports ISO 27001 management review (9.3) and NIST CSF\'s risk assessment process (ID.RA).'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the primary advantage of Qualys Cloud Agents over network scanning?', options: ['Agents are free', 'Agents provide continuous assessment of endpoints regardless of network location', 'Network scanning is obsolete', 'Agents find more false positives'], correctIndex: 1, explanation: 'Cloud agents run continuously on endpoints and report vulnerability status regardless of whether the device is on the corporate network — essential for remote/mobile workers.' },
      { question: 'What happens if a PCI ASV scan finds a critical vulnerability on an internet-facing CDE system?', options: ['The scan passes with a note', 'The scan fails — remediation is required before compliance attestation', 'Qualys automatically remediates it', 'The finding is ignored for compliance'], correctIndex: 1, explanation: 'PCI ASV scans have strict pass/fail criteria. Any high or critical severity finding on internet-facing CDE systems causes an automatic scan failure. Remediation and rescan are required.' },
      { question: 'How does Qualys TruRisk differ from raw CVSS scoring?', options: ['TruRisk is always higher than CVSS', 'TruRisk combines CVSS with exploit availability, threat intelligence, and asset criticality for a contextual risk score', 'TruRisk ignores CVSS entirely', 'TruRisk is a Nessus feature'], correctIndex: 1, explanation: 'TruRisk goes beyond CVSS by incorporating real-world context: Is an exploit available? Is it being actively exploited in the wild? How critical is the affected asset to the business? This produces more actionable prioritization than CVSS alone.' }
    ]
  },

  // ─── Module 9: VAPT Reporting & Remediation Tracking ───
  {
    id: 'vapt-reporting',
    number: 9,
    title: 'VAPT Reporting & Remediation Lifecycle',
    subtitle: 'Executive Reports, Technical Evidence & Retest Workflows',
    description: 'Transform VAPT findings into actionable reports. Master the executive summary, technical finding format, risk ratings, evidence packaging, and remediation tracking. Learn to create reports that drive action — not just document problems.',
    duration: '3 hours',
    concepts: [
      {
        title: 'VAPT Report Structure',
        explanation: 'Professional VAPT reports follow a standard structure: Executive Summary (1-2 pages, business impact focus), Scope & Methodology (what was tested, how, when), Finding Summary (risk matrix, severity distribution), Detailed Findings (individual CVE write-ups with evidence), Attack Chain Diagrams (visual exploitation paths), and Appendices (raw tool output, PCAP files).',
        whyMatters: 'The VAPT report is the deliverable that justifies the entire engagement. A poorly written report means findings don\'t get remediated. Executive summaries drive budget decisions; technical details drive remediation actions.',
        commonMistakes: [
          'Writing the entire report in technical jargon — executives won\'t read past page 1',
          'Not including business impact for each finding — "RCE on web server" means nothing to a CFO',
          'Omitting evidence (screenshots, PCAPs) — findings without proof are disputable',
          'Not providing remediation guidance — reporting problems without solutions creates frustration'
        ]
      },
      {
        title: 'Finding Write-Up Format',
        explanation: 'Each finding needs: Title (clear, descriptive), Severity/CVSS (with vector string), Affected Asset(s) (hostname, IP, service), Description (what the vulnerability is), Impact (what an attacker can do), Evidence (screenshots, commands, responses), Remediation (specific steps to fix), References (CVE, vendor advisory, OWASP).',
        whyMatters: 'Consistent finding format ensures every vulnerability is documented to the same standard. Remediation teams need specific, actionable guidance — not vague suggestions. Evidence must be clear enough that someone else can reproduce the finding.',
        commonMistakes: [
          'Using scanner output as the finding description — rewrite in clear, contextual language',
          'Providing generic remediation like "apply patches" — specify which patch, which system, which config change',
          'Not including the CVSS vector string — it shows how the score was calculated',
          'Missing the "Impact" section — it\'s the most important part for driving remediation priority'
        ]
      },
      {
        title: 'Remediation Tracking & Retesting',
        explanation: 'After report delivery, findings enter the remediation lifecycle: Assigned → In Progress → Remediated → Retest → Closed. Retesting verifies that fixes are effective — a patched vulnerability that\'s still exploitable is worse than an open one (false sense of security). SLAs define remediation deadlines: Critical (24h), High (7d), Medium (30d), Low (90d).',
        whyMatters: 'VAPT without remediation tracking is a waste of money. Organizations that test but don\'t track remediation have the same vulnerabilities year after year. The retest phase is essential — it validates that remediation actually works.',
        commonMistakes: [
          'Not tracking remediation status after report delivery',
          'Accepting "patched" without retesting — patches can fail, be incomplete, or introduce new issues',
          'Not escalating SLA breaches — critical vulnerabilities sitting open for months is a governance failure',
          'Treating the VAPT report as a one-time document instead of a living remediation tracker'
        ]
      },
      {
        title: 'Aligning VAPT Findings with VR Workflows',
        explanation: 'VAPT findings should feed directly into the Vulnerability Response (VR) module: each confirmed finding creates a Vulnerable Item linked to the affected CI in the CMDB. This enables SLA tracking, owner assignment, and integration with change management for remediation. The VAPT report becomes the evidence artifact attached to VR records.',
        whyMatters: 'Without VR integration, VAPT findings live in a PDF report that gets forgotten. When findings create VR Vulnerable Items, they enter the operational workflow — tracked, assigned, SLA-monitored, and auditable.',
        commonMistakes: [
          'Keeping VAPT findings in the report without importing them into VR',
          'Creating duplicate Vulnerable Items for findings that scanners already detected',
          'Not linking VAPT evidence (PCAPs, screenshots) to VR records',
          'Ignoring VAPT-specific findings (logic flaws, access control) that scanners can\'t detect'
        ]
      }
    ],
    keyTerms: [
      { term: 'Executive Summary', definition: 'Non-technical overview of VAPT results focused on business risk, key findings, and recommended actions for leadership.' },
      { term: 'Attack Chain', definition: 'Visual diagram showing the step-by-step exploitation path from initial access to business impact.' },
      { term: 'Remediation SLA', definition: 'Service Level Agreement defining maximum time to fix a vulnerability: Critical (24h), High (7d), Medium (30d), Low (90d).' },
      { term: 'Retest', definition: 'Verification scan/test performed after remediation to confirm the vulnerability is actually fixed.' },
      { term: 'Finding Evidence', definition: 'Screenshots, commands, responses, and PCAPs that prove a vulnerability exists and is exploitable.' }
    ],
    labs: [
      {
        id: 'vapt-lab-reporting',
        title: 'Create VAPT Report for Apex Global Holdings',
        scenario: 'Your VAPT engagement for Apex Global is complete. You tested the perimeter (FW-PERIMETER-01, FW-BRANCH-UAE), web apps (SRV-WEB-01), CI/CD (SRV-CI-01), and internal systems. Create the final VAPT report with all findings.',
        duration: '40 minutes',
        difficulty: 'advanced',
        objectives: [
          'Write an executive summary with business impact focus',
          'Document top 5 findings with evidence and remediation steps',
          'Create an attack chain diagram for the perimeter-to-database exploitation path',
          'Map findings to VR Vulnerable Items for remediation tracking'
        ],
        steps: [
          { id: 's1', title: 'Draft Executive Summary', instruction: 'Write a 1-page executive summary covering overall risk posture and critical findings.', action: 'Summarize: 12 critical, 45 high findings across 8 assets. 3 internet-facing RCE vulnerabilities with active exploitation in the wild. Immediate action required.', validation: 'Executive summary uses business language, quantifies risk, and recommends immediate patching of perimeter devices', hint: 'Lead with impact: "Attackers can gain complete control of your perimeter firewall and access internal financial systems"' },
          { id: 's2', title: 'Write Finding Detail', instruction: 'Document CVE-2024-21762 with full evidence package.', action: 'Include: CVSS 9.8, Nmap version detection, Nessus confirmation, Metasploit exploitation evidence, post-exploitation screenshots', validation: 'Finding write-up includes all required sections with cross-referenced evidence from multiple tools', hint: 'The strongest VAPT findings show the same vulnerability confirmed by multiple tools AND exploited' },
          { id: 's3', title: 'Attack Chain Diagram', instruction: 'Create the complete attack chain from perimeter to internal database.', action: 'Chain: FW-PERIMETER-01 (CVE-2024-21762) → Internal Network Access → SRV-WEB-01 (pivot) → DB-FIN-PRIMARY (TLS downgrade) → Financial Data', validation: 'Attack chain shows 4-step path from internet to financial database with CVE at each hop', hint: 'This diagram is the single most impactful artifact in the entire VAPT report' },
          { id: 's4', title: 'Create VR Vulnerable Items', instruction: 'Import confirmed VAPT findings into the VR module as Vulnerable Items.', action: 'Create VIs for each confirmed finding, link to CMDB CIs, assign owners, set SLAs', validation: 'Each VAPT finding has a corresponding VR Vulnerable Item with owner, SLA, and evidence attached', hint: 'This closes the loop: VAPT finding → VR Vulnerable Item → Remediation Task → Change Request → Retest' }
        ],
        auditorQuestions: [
          'Can you show the complete VAPT report including executive summary and technical findings?',
          'How are VAPT findings tracked through remediation to closure?',
          'What is the retest process after remediation is reported complete?',
          'How do VAPT findings integrate with your vulnerability management program?'
        ],
        realWorldInsight: 'The best VAPT reports tell a story. "We exploited your firewall (CVSS 9.8), pivoted through your web server (CVSS 9.6), and reached your financial database (TLS downgrade) — all from the internet with no credentials." That narrative drives executive action.',
        grcConnection: 'VAPT reports are evidence artifacts for PCI-DSS 11.3 (annual PT report), ISO 27001 A.12.6 (vulnerability management records), and RBI Cyber Framework (periodic VAPT documentation). They must be retained for audit cycles.'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the most important section of a VAPT report for driving remediation budget?', options: ['Technical findings', 'Executive summary — it translates technical risks into business impact', 'Appendices', 'Methodology section'], correctIndex: 1, explanation: 'Executives who control budgets read the executive summary. If it clearly communicates business risk ("attackers can access your financial database from the internet"), remediation gets funded. Technical details drive HOW to fix; executive summary drives WHETHER to fix.' },
      { question: 'Why should confirmed VAPT findings be imported into the VR module?', options: ['For storage purposes', 'To enable SLA tracking, owner assignment, and integration with change management for auditable remediation', 'VR module is faster than PDF reports', 'Compliance requires VR module usage'], correctIndex: 1, explanation: 'Importing VAPT findings into VR creates an auditable remediation workflow: assigned owner, SLA deadline, change request for the fix, and retest verification. Without VR integration, findings sit in a PDF that gets forgotten.' },
      { question: 'What makes an attack chain diagram the most impactful VAPT report artifact?', options: ['It uses colors and graphics', 'It visually shows the complete exploitation path from initial access to business impact, making risk tangible for non-technical stakeholders', 'It\'s required by compliance', 'It replaces the need for detailed findings'], correctIndex: 1, explanation: 'Attack chain diagrams transform abstract CVEs into a visual story: "Step 1: exploit firewall → Step 2: access internal network → Step 3: reach financial database." This makes risk tangible and drives immediate action.' }
    ]
  },

  // ─── Module 10: Enterprise VAPT Program Management ───
  {
    id: 'vapt-program',
    number: 10,
    title: 'Enterprise VAPT Program Management',
    subtitle: 'Annual Planning, Vendor Management & Continuous Improvement',
    description: 'Build and manage an enterprise VAPT program. Annual testing schedules, vendor selection and management, scope expansion strategies, metrics and KPIs, and integrating VAPT into the overall security program alongside vulnerability scanning, SOC operations, and GRC.',
    duration: '3 hours',
    concepts: [
      {
        title: 'Annual VAPT Planning & Scheduling',
        explanation: 'Enterprise VAPT programs require annual planning: quarterly external ASV scans (PCI-DSS), annual network penetration test, annual web application test, ad-hoc tests for major changes (new apps, infrastructure changes, M&A). Budget allocation typically covers: 60% external vendor testing, 25% internal tooling, 15% training and process improvement.',
        whyMatters: 'Ad-hoc testing leaves gaps. A structured annual plan ensures all assets are tested at the required frequency, budget is allocated in advance, and compliance requirements are met consistently.',
        commonMistakes: [
          'Only testing once a year — quarterly for PCI, continuous for high-risk assets',
          'Not budgeting for retesting — remediation verification requires additional testing cycles',
          'Scheduling VAPT during change freezes — no remediation can be applied during frozen periods',
          'Not updating the testing scope when new applications or infrastructure are deployed'
        ]
      },
      {
        title: 'VAPT Metrics & KPIs',
        explanation: 'Key metrics for VAPT programs: Mean Time to Remediate (MTTR) by severity, Retest Pass Rate (percentage of findings confirmed fixed), Coverage Rate (percentage of assets tested vs total inventory), Recurring Finding Rate (same CVEs appearing across consecutive tests), and Risk Score Trend (organizational risk posture over time).',
        whyMatters: 'Metrics tell you if your VAPT program is improving security or just generating reports. A decreasing MTTR and increasing retest pass rate indicate maturity. A high recurring finding rate indicates broken remediation processes.',
        commonMistakes: [
          'Tracking only finding counts without severity weighting — 100 low findings ≠ 1 critical finding',
          'Not measuring MTTR per severity — critical and low findings should have different benchmarks',
          'Celebrating "fewer findings" without checking if testing scope decreased',
          'Ignoring recurring findings — they indicate systemic issues in patching or architecture'
        ]
      },
      {
        title: 'Integrating VAPT with SOC & VR Operations',
        explanation: 'VAPT doesn\'t exist in isolation. Findings feed into VR for remediation tracking. Exploitation evidence informs SOC detection rules (if the VAPT team exploited it, attackers can too). Attack chain analysis identifies where EDR, SIEM, and IPS should have detected the activity — improving defensive posture.',
        whyMatters: 'The ultimate value of VAPT is improving organizational security — not just finding vulnerabilities. VAPT findings that improve SOC detection, inform VR prioritization, and strengthen GRC controls create a virtuous security improvement cycle.',
        commonMistakes: [
          'Treating VAPT as separate from SOC/VR — the three should be tightly integrated',
          'Not sharing VAPT exploitation techniques with the SOC for detection rule creation',
          'Not using VAPT results to validate VR scanner accuracy — VAPT confirms scanner true/false positives',
          'Ignoring VAPT findings that reveal defensive monitoring gaps'
        ]
      }
    ],
    keyTerms: [
      { term: 'MTTR', definition: 'Mean Time to Remediate — average time from vulnerability discovery to confirmed remediation.' },
      { term: 'Retest Pass Rate', definition: 'Percentage of remediated findings that pass verification retesting — indicates remediation quality.' },
      { term: 'Coverage Rate', definition: 'Percentage of organizational assets included in VAPT scope vs total asset inventory.' },
      { term: 'Recurring Finding', definition: 'A vulnerability that appears in consecutive VAPT cycles — indicates failed remediation or systemic weakness.' },
      { term: 'Purple Team', definition: 'Collaboration between VAPT (offensive) and SOC (defensive) teams to improve both detection and exploitation capabilities.' }
    ],
    labs: [
      {
        id: 'vapt-lab-program',
        title: 'Design Apex Global\'s Annual VAPT Program',
        scenario: 'You are the Vulnerability Manager at Apex Global Holdings. Design the annual VAPT program that covers all regulatory requirements, integrates with VR and SOC operations, and establishes metrics for continuous improvement.',
        duration: '30 minutes',
        difficulty: 'advanced',
        objectives: [
          'Create an annual VAPT calendar aligned with compliance deadlines',
          'Define VAPT KPIs and improvement targets',
          'Design the VAPT-to-VR integration workflow',
          'Plan a Purple Team exercise combining VAPT and SOC capabilities'
        ],
        steps: [
          { id: 's1', title: 'Annual Calendar', instruction: 'Create a 12-month VAPT testing calendar.', action: 'Q1: Network PT + Web App PT; Q2: Cloud PT + API testing; Q3: Network PT + Retest; Q4: Annual comprehensive + PCI ASV', validation: 'Calendar covers all compliance requirements with retesting cycles', hint: 'PCI-DSS requires quarterly ASV scans and annual penetration testing — build these into fixed calendar slots' },
          { id: 's2', title: 'Define KPIs', instruction: 'Establish VAPT program KPIs with baseline targets.', action: 'Set: MTTR Critical <24h, MTTR High <7d, Retest Pass Rate >85%, Coverage >95%, Recurring Rate <10%', validation: 'KPIs are measurable, time-bound, and aligned with industry benchmarks', hint: 'Start with achievable targets and improve quarterly — don\'t set unrealistic goals' },
          { id: 's3', title: 'VR Integration Design', instruction: 'Define how VAPT findings flow into the VR module.', action: 'Flow: VAPT Finding → Create VI in VR → Auto-assign owner from CMDB → SLA timer starts → Remediation Task → Change Request → Retest', validation: 'End-to-end workflow from VAPT finding to verified remediation with no manual gaps', hint: 'Automation reduces the time between finding discovery and remediation assignment' },
          { id: 's4', title: 'Purple Team Planning', instruction: 'Design a Purple Team exercise that combines VAPT exploitation with SOC detection.', action: 'Scenario: VAPT team exploits CVE-2024-21762 → SOC team must detect exploitation → Both teams review detection gaps → SIEM rules updated', validation: 'Purple Team exercise improves both offensive (VAPT) and defensive (SOC) capabilities', hint: 'The VAPT team provides the attack; the SOC team validates detection — gaps become improvement items' }
        ],
        auditorQuestions: [
          'Can you show your annual VAPT plan and demonstrate it covers all regulatory requirements?',
          'What metrics do you track to measure VAPT program effectiveness?',
          'How are VAPT findings integrated into your vulnerability management lifecycle?',
          'Can you demonstrate continuous improvement in MTTR and retest pass rates?'
        ],
        realWorldInsight: 'Mature VAPT programs use findings from each test to improve the next. If VAPT consistently finds the same types of issues (e.g., missing patches, weak TLS), that indicates systemic process failures that need architectural solutions, not just patching.',
        grcConnection: 'Enterprise VAPT program management satisfies ISO 27001 Clause 9 (performance evaluation), NIST CSF DE.DP (detection processes), PCI-DSS 11.3 (penetration testing program), and RBI/SEBI requirements for periodic independent security assessments.'
      }
    ],
    assessmentQuestions: [
      { question: 'What does a high Recurring Finding Rate in VAPT indicate?', options: ['The VAPT team is thorough', 'Systemic remediation failures — the same vulnerabilities keep reappearing because fixes are incomplete or processes are broken', 'Normal testing behavior', 'The organization has too many assets'], correctIndex: 1, explanation: 'Recurring findings indicate that remediation is failing — either patches aren\'t being applied, fixes are incomplete, or the root cause (e.g., missing patch management process) isn\'t being addressed.' },
      { question: 'How does Purple Team exercise improve security posture?', options: ['It replaces VAPT', 'VAPT team provides realistic attacks while SOC validates detection — gaps become improvement items for both teams', 'It\'s a compliance requirement', 'Purple Team is only for large enterprises'], correctIndex: 1, explanation: 'Purple Team combines offensive (VAPT) and defensive (SOC) perspectives. The attack team reveals exploitation paths; the defense team reveals detection gaps. Both teams improve from the collaboration.' },
      { question: 'Why should VAPT findings feed into the VR module instead of remaining in a PDF report?', options: ['VR modules are more secure', 'VR integration enables automated owner assignment, SLA tracking, change management, and auditable remediation lifecycle', 'PDF reports are not accepted by auditors', 'VR modules generate better charts'], correctIndex: 1, explanation: 'PDF reports get filed and forgotten. VR integration creates an operational workflow: the finding becomes a tracked work item with an owner, deadline, remediation task, and retest verification — ensuring findings actually get fixed.' }
    ]
  }
];
