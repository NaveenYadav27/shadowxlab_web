export type RoadmapMonthKey = "m1" | "m2" | "m3" | "m4";

export interface RoadmapClass {
  code: string;
  title: string;
  lab: string;
  tools: string[];
  role: string;
  week: number;
}

export interface RoadmapMonth {
  key: RoadmapMonthKey;
  label: string;
  weeks: string;
  title: string;
  rolePath: string;
  accent: string; // hsl token expression
  classes: RoadmapClass[];
}

export const roadmapStats = [
  { value: "55", label: "Concept Classes" },
  { value: "16", label: "Hands-On Lab Days" },
  { value: "30+", label: "Industry Tools" },
  { value: "6", label: "Job Roles" },
];

export const roadmapLadder = [
  { month: "Month 1", to: "Foundations → SOC T1/2" },
  { month: "Month 2", to: "SOC → Ethical Hacking" },
  { month: "Month 3", to: "Offensive → VAPT" },
  { month: "Month 4", to: "VAPT → GRC → Job ready" },
];

export const roadmapMonths: RoadmapMonth[] = [
  {
    key: "m1",
    label: "Month 1 · weeks 1–4",
    weeks: "Weeks 1–4",
    title: "Security fundamentals & SOC groundwork",
    rolePath: "Security Fundamentals/IT Support → Junior SOC Analyst/SysAdmin → SOC Analyst (Tier 1/2)",
    accent: "var(--primary)",
    classes: [
      { code: "C01", title: "Introduction to Cybersecurity & the Threat Landscape", lab: "Map a real breach case study to the CIA triad", tools: ["MITRE ATT&CK Navigator", "NVD/CVE"], role: "Security Fundamentals/IT Support", week: 1 },
      { code: "C02", title: "Networking Fundamentals for Security", lab: "Build and inspect a small LAN topology", tools: ["Wireshark", "Packet Tracer"], role: "Security Fundamentals/IT Support", week: 1 },
      { code: "C03", title: "Core Network Protocols & Services", lab: "Capture and analyze DNS/DHCP/HTTP traffic", tools: ["Wireshark", "tcpdump"], role: "Security Fundamentals/IT Support", week: 1 },
      { code: "C04", title: "Network Security Devices", lab: "Configure firewall ACL and NAT rules", tools: ["pfSense", "Cisco ASA (sim)"], role: "Security Fundamentals/IT Support", week: 2 },
      { code: "C05", title: "Security Frameworks & Standards Overview", lab: "Map organizational controls to NIST CSF", tools: ["NIST CSF", "ISO 27001 map"], role: "Security Fundamentals/IT Support", week: 2 },
      { code: "C06", title: "Linux Fundamentals for Security", lab: "Navigate the filesystem, permissions and users", tools: ["Bash", "Kali Linux"], role: "Junior SOC Analyst/SysAdmin", week: 2 },
      { code: "C07", title: "Linux Administration, Logging & Scripting", lab: "Write a bash script that parses auth logs", tools: ["Bash", "syslog", "cron"], role: "Junior SOC Analyst/SysAdmin", week: 3 },
      { code: "C08", title: "Windows Fundamentals for Security", lab: "Explore local security policy and services", tools: ["Windows 11", "Local Security Policy"], role: "Junior SOC Analyst/SysAdmin", week: 3 },
      { code: "C09", title: "Windows Administration, Active Directory & Logging", lab: "Create AD users/GPOs, review event logs", tools: ["Active Directory", "Event Viewer"], role: "Junior SOC Analyst/SysAdmin", week: 3 },
      { code: "C10", title: "PowerShell & Automation for Security", lab: "Automate a recurring log-audit script", tools: ["PowerShell", "PowerShell ISE"], role: "Junior SOC Analyst/SysAdmin", week: 3 },
      { code: "C11", title: "Introduction to SOC Operations", lab: "Walk through a tier 1–3 escalation workflow", tools: ["SOC playbook templates"], role: "SOC Analyst (Tier 1/2)", week: 4 },
      { code: "C12", title: "SIEM Fundamentals", lab: "Build a dashboard and write search queries", tools: ["Splunk", "Elastic (ELK)"], role: "SOC Analyst (Tier 1/2)", week: 4 },
      { code: "C13", title: "Log Management & Log Analysis", lab: "Correlate logs across multiple sources", tools: ["Splunk", "Graylog"], role: "SOC Analyst (Tier 1/2)", week: 4 },
    ],
  },
  {
    key: "m2",
    label: "Month 2 · weeks 5–8",
    weeks: "Weeks 5–8",
    title: "SOC operations into offensive security",
    rolePath: "SOC Analyst (Tier 1/2) → Ethical Hacker/Junior Penetration Tester",
    accent: "var(--accent)",
    classes: [
      { code: "C14", title: "Alert Triage & Incident Handling", lab: "Triage a queue of sample SIEM alerts", tools: ["Splunk", "Ticketing system"], role: "SOC Analyst (Tier 1/2)", week: 5 },
      { code: "C15", title: "EDR/XDR Fundamentals", lab: "Investigate an endpoint detection alert", tools: ["CrowdStrike (sim)", "Defender for Endpoint"], role: "SOC Analyst (Tier 1/2)", week: 5 },
      { code: "C16", title: "Threat Intelligence & MITRE ATT&CK", lab: "Map a real attack to ATT&CK tactics/techniques", tools: ["ATT&CK Navigator", "MISP"], role: "SOC Analyst (Tier 1/2)", week: 5 },
      { code: "C17", title: "Threat Hunting Basics", lab: "Hunt for anomalous process activity", tools: ["Splunk", "Sysmon"], role: "SOC Analyst (Tier 1/2)", week: 5 },
      { code: "C18", title: "Incident Response Lifecycle", lab: "Run a tabletop incident-response exercise", tools: ["IR playbook", "NIST 800-61"], role: "SOC Analyst (Tier 1/2)", week: 6 },
      { code: "C19", title: "Digital Forensics Fundamentals (DFIR)", lab: "Image and analyze a disk artifact", tools: ["Autopsy", "FTK Imager"], role: "SOC Analyst (Tier 1/2)", week: 6 },
      { code: "C20", title: "SOC Tools Lab — Hands-On", lab: "End-to-end alert-to-closure simulation", tools: ["Splunk", "Sysmon", "Autopsy"], role: "SOC Analyst (Tier 1/2)", week: 6 },
      { code: "C21", title: "Introduction to Ethical Hacking", lab: "Set up an attacker/target VM pair", tools: ["Kali Linux", "VirtualBox"], role: "Ethical Hacker/Jr. Pentester", week: 7 },
      { code: "C22", title: "Ethical Hacking Methodology", lab: "Draft a test scope and rules of engagement", tools: ["PTES framework"], role: "Ethical Hacker/Jr. Pentester", week: 7 },
      { code: "C23", title: "Reconnaissance & OSINT", lab: "Build an OSINT profile of a target org", tools: ["theHarvester", "Shodan", "Maltego"], role: "Ethical Hacker/Jr. Pentester", week: 7 },
      { code: "C24", title: "Scanning & Enumeration", lab: "Scan and enumerate a lab network", tools: ["Nmap", "Nessus"], role: "Ethical Hacker/Jr. Pentester", week: 7 },
      { code: "C25", title: "Vulnerability Analysis", lab: "Run and triage a full vulnerability scan", tools: ["Nessus", "OpenVAS"], role: "Ethical Hacker/Jr. Pentester", week: 8 },
      { code: "C26", title: "Exploitation Fundamentals", lab: "Exploit a known CVE in a lab VM", tools: ["Metasploit", "ExploitDB"], role: "Ethical Hacker/Jr. Pentester", week: 8 },
      { code: "C27", title: "Post-Exploitation & Privilege Escalation", lab: "Escalate privileges on a compromised host", tools: ["Metasploit", "LinPEAS/WinPEAS"], role: "Ethical Hacker/Jr. Pentester", week: 8 },
    ],
  },
  {
    key: "m3",
    label: "Month 3 · weeks 9–12",
    weeks: "Weeks 9–12",
    title: "Deep offensive security & VAPT specialization",
    rolePath: "Ethical Hacker/Jr. Pentester → VAPT Analyst/Penetration Tester",
    accent: "var(--destructive)",
    classes: [
      { code: "C28", title: "Password Attacks & Credential Access", lab: "Crack a set of sample password hashes", tools: ["Hashcat", "John the Ripper"], role: "Ethical Hacker/Jr. Pentester", week: 9 },
      { code: "C29", title: "Social Engineering", lab: "Build and run a phishing simulation", tools: ["GoPhish", "SET"], role: "Ethical Hacker/Jr. Pentester", week: 9 },
      { code: "C30", title: "Malware Fundamentals for Ethical Hackers", lab: "Analyze malware behavior in a sandbox", tools: ["Any.Run", "VirusTotal"], role: "Ethical Hacker/Jr. Pentester", week: 9 },
      { code: "C31", title: "VAPT Methodology & Standards", lab: "Draft a VAPT engagement test plan", tools: ["PTES", "OSSTMM"], role: "VAPT Analyst/Pentester", week: 10 },
      { code: "C32", title: "Vulnerability Assessment Fundamentals", lab: "Score and prioritize sample findings", tools: ["CVSS calculator", "Nessus"], role: "VAPT Analyst/Pentester", week: 10 },
      { code: "C33", title: "Vulnerability Scanning Tools — Hands-On", lab: "Run a full-network scan and build a report", tools: ["Nessus", "OpenVAS", "Qualys"], role: "VAPT Analyst/Pentester", week: 10 },
      { code: "C34", title: "Network Penetration Testing", lab: "Pentest a segmented lab network", tools: ["Nmap", "Metasploit", "Netcat"], role: "VAPT Analyst/Pentester", week: 10 },
      { code: "C35", title: "Web App Pentesting — OWASP Top 10", lab: "Exploit an OWASP Top 10 vulnerable app", tools: ["OWASP Juice Shop", "DVWA"], role: "VAPT Analyst/Pentester", week: 11 },
      { code: "C36", title: "Web App Pentesting — Hands-On with Burp Suite", lab: "Intercept and manipulate live requests", tools: ["Burp Suite"], role: "VAPT Analyst/Pentester", week: 11 },
      { code: "C37", title: "API Security Testing", lab: "Test a REST API for auth and object flaws", tools: ["Postman", "Burp Suite"], role: "VAPT Analyst/Pentester", week: 11 },
      { code: "C38", title: "Mobile Application Pentesting (Intro)", lab: "Analyze an Android APK for vulnerabilities", tools: ["MobSF", "ADB"], role: "VAPT Analyst/Pentester", week: 12 },
      { code: "C39", title: "Wireless Penetration Testing", lab: "Capture and crack a WPA2 handshake", tools: ["Aircrack-ng", "Wireshark"], role: "VAPT Analyst/Pentester", week: 12 },
      { code: "C40", title: "Active Directory Penetration Testing", lab: "Attack a deliberately vulnerable AD lab", tools: ["BloodHound", "Mimikatz"], role: "VAPT Analyst/Pentester", week: 12 },
      { code: "C41", title: "Cloud Penetration Testing Basics", lab: "Assess a misconfigured cloud storage bucket", tools: ["ScoutSuite", "Pacu"], role: "VAPT Analyst/Pentester", week: 12 },
    ],
  },
  {
    key: "m4",
    label: "Month 4 · weeks 13–16",
    weeks: "Weeks 13–16",
    title: "Reporting, governance & job readiness",
    rolePath: "VAPT Analyst/Pentester → GRC Analyst/Compliance Analyst → Job Ready",
    accent: "var(--warning, var(--primary))",
    classes: [
      { code: "C42", title: "VAPT Reporting & Remediation", lab: "Write a full penetration test report", tools: ["Dradis", "Report templates"], role: "VAPT Analyst/Pentester", week: 13 },
      { code: "C43", title: "Introduction to GRC", lab: "Map the structure of a GRC program", tools: ["GRC framework overview"], role: "GRC Analyst/Compliance Analyst", week: 13 },
      { code: "C44", title: "Information Security Governance", lab: "Draft governance charter elements", tools: ["ISO 27001 governance clauses"], role: "GRC Analyst/Compliance Analyst", week: 13 },
      { code: "C45", title: "Risk Management Fundamentals", lab: "Score a set of sample organizational risks", tools: ["Risk matrix template"], role: "GRC Analyst/Compliance Analyst", week: 14 },
      { code: "C46", title: "Risk Assessment & Risk Register", lab: "Build a working risk register", tools: ["Risk register (Excel)", "FAIR model"], role: "GRC Analyst/Compliance Analyst", week: 14 },
      { code: "C47", title: "Security Policies, Standards & Procedures", lab: "Draft an acceptable-use policy", tools: ["Policy templates"], role: "GRC Analyst/Compliance Analyst", week: 14 },
      { code: "C48", title: "Compliance Frameworks — ISO/IEC 27001", lab: "Gap-assess a scenario against ISO controls", tools: ["ISO 27001 checklist"], role: "GRC Analyst/Compliance Analyst", week: 14 },
      { code: "C49", title: "Compliance Frameworks — NIST", lab: "Map controls to NIST 800-53", tools: ["NIST CSF", "NIST 800-53"], role: "GRC Analyst/Compliance Analyst", week: 15 },
      { code: "C50", title: "Compliance Frameworks — PCI DSS, HIPAA & GDPR", lab: "Assess a scenario for compliance gaps", tools: ["PCI DSS SAQ", "GDPR checklist"], role: "GRC Analyst/Compliance Analyst", week: 15 },
      { code: "C51", title: "Security Audits & Assessments", lab: "Conduct a mock internal audit", tools: ["Audit checklist", "Interview templates"], role: "GRC Analyst/Compliance Analyst", week: 15 },
      { code: "C52", title: "Business Continuity & Disaster Recovery (BCP/DR)", lab: "Draft a BCP/DR plan for a sample org", tools: ["BIA template", "DR runbook"], role: "GRC Analyst/Compliance Analyst", week: 16 },
      { code: "C53", title: "Third-Party & Vendor Risk Management", lab: "Score a vendor risk questionnaire", tools: ["Vendor risk scorecard"], role: "GRC Analyst/Compliance Analyst", week: 16 },
      { code: "C54", title: "GRC Tools & Reporting", lab: "Build a compliance status dashboard", tools: ["Archer (sim)", "Excel"], role: "GRC Analyst/Compliance Analyst", week: 16 },
      { code: "C55", title: "Enterprise Capstone — SOC, VAPT & GRC Simulation", lab: "Full detect → exploit → report → comply simulation", tools: ["Splunk", "Nmap", "Burp Suite", "GRC dashboard"], role: "SOC/Pentester/GRC — Job Ready", week: 16 },
    ],
  },
];
