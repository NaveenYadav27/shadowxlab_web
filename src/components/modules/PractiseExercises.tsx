// Interactive Practise Exercises for LDPIE Progression
// Provides hands-on triage, TP/FP classification, escalation, and noise analysis
// Works for ALL concept topics across all modules and tools

import { useState, useEffect, useCallback, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Clock, AlertTriangle, CheckCircle2, XCircle, ArrowUpRight,
  Shield, Activity, Timer, Target, RotateCcw, ChevronRight,
  Zap, HelpCircle, Volume2, VolumeX, Search, Globe, Hash, Mail, Server
} from "lucide-react";

// ── Alert / Scenario Types ──────────────────────────────────────────────────

interface TriageAlert {
  id: string;
  process: string;
  parentProcess: string;
  hostname: string;
  user: string;
  description: string;
  severity: "critical" | "high" | "medium" | "low";
  classification: "true_positive" | "false_positive";
  explanation: string;
  mitre?: string;
  type: "process" | "service" | "application" | "network" | "identity" | "data" | "cloud" | "endpoint" | "compliance";
}

interface EscalationScenario {
  title: string;
  chain: { process: string; action: string; indicator: "normal" | "suspicious" | "malicious" }[];
  context: string;
  shouldEscalate: boolean;
  reasoning: string;
  conflictingSignal?: string;
}

// ── Comprehensive Alert Bank ────────────────────────────────────────────────
// Covers: processes/services/apps, network, identity/IAM, data security,
// cloud, compliance/GRC, SIEM, EDR, firewall, SOAR, threat intel, etc.

const ALL_TRIAGE_ALERTS: TriageAlert[] = [
  // ── Process / Service / Application ──
  {
    id: "PRC-001", process: "powershell.exe", parentProcess: "winword.exe", hostname: "FIN-WS-03", user: "r.gupta",
    description: "PowerShell spawned from Word with encoded command: -enc VwByAGkAdABlAC0...",
    severity: "critical", classification: "true_positive",
    explanation: "Word does not legitimately spawn PowerShell. This is a classic macro-based attack — the encoded command hides malicious intent. Parent-child relationship (winword.exe → powershell.exe) is a confirmed indicator of document-based initial access (T1059.001).",
    mitre: "T1059.001", type: "process",
  },
  {
    id: "PRC-002", process: "svchost.exe", parentProcess: "services.exe", hostname: "DC-PRIMARY", user: "SYSTEM",
    description: "svchost.exe spawned by services.exe with flag -k netsvcs, running from System32",
    severity: "low", classification: "false_positive",
    explanation: "This is completely normal. svchost.exe is a Windows system process that hosts services — it should be spawned by services.exe, run from System32, and operate as SYSTEM. The -k netsvcs flag is a standard service group.",
    type: "service",
  },
  {
    id: "PRC-003", process: "chrome.exe", parentProcess: "explorer.exe", hostname: "MKT-WS-01", user: "k.reed",
    description: "chrome.exe making high-volume outbound connections to 45.33.32.0/24 (Shodan IP range)",
    severity: "medium", classification: "true_positive",
    explanation: "While Chrome spawning from explorer.exe is normal, high-volume connections to a Shodan IP range is suspicious. This could indicate a browser extension exfiltrating data, or the user unknowingly visiting a compromised site that performs port scanning via WebRTC.",
    mitre: "T1071.001", type: "application",
  },
  {
    id: "PRC-004", process: "notepad.exe", parentProcess: "cmd.exe", hostname: "DEV-WS-02", user: "h.zhang",
    description: "notepad.exe opened from cmd.exe to edit config file at C:\\Projects\\api\\config.json",
    severity: "low", classification: "false_positive",
    explanation: "Developer opening a config file via command line is routine activity. The parent (cmd.exe) and target (config.json in a Projects folder) indicate normal development workflow.",
    type: "application",
  },
  {
    id: "PRC-005", process: "svchost_update.exe", parentProcess: "explorer.exe", hostname: "HR-LAP-01", user: "m.patel",
    description: "svchost_update.exe running from AppData\\Local\\Temp with 78% CPU, encrypting files across mapped drives",
    severity: "critical", classification: "true_positive",
    explanation: "CRITICAL — Ransomware confirmed. Three red flags: (1) svchost_update.exe is masquerading as a system service — real svchost never has '_update' suffix and never runs from Temp folders, (2) spawned by explorer.exe not services.exe, (3) mass file encryption activity.",
    mitre: "T1486", type: "service",
  },
  {
    id: "PRC-006", process: "wscript.exe", parentProcess: "outlook.exe", hostname: "SALES-LAP-01", user: "b.novak",
    description: "wscript.exe launched from Outlook executing .vbs script from Downloads folder",
    severity: "high", classification: "true_positive",
    explanation: "Outlook spawning Windows Script Host (wscript.exe) to execute a VBS file from Downloads is a classic phishing payload execution chain. T1059.005 (Visual Basic scripting).",
    mitre: "T1059.005", type: "application",
  },
  {
    id: "PRC-007", process: "MsMpEng.exe", parentProcess: "services.exe", hostname: "LEGAL-WS-01", user: "SYSTEM",
    description: "MsMpEng.exe (Windows Defender) high CPU usage during scheduled scan at 02:00",
    severity: "low", classification: "false_positive",
    explanation: "MsMpEng.exe is the Microsoft Defender antimalware service. High CPU during scheduled scan times is expected behavior. Running as SYSTEM, spawned by services.exe — all normal.",
    type: "service",
  },
  {
    id: "PRC-008", process: "certutil.exe", parentProcess: "powershell.exe", hostname: "IT-WS-01", user: "admin.jones",
    description: "certutil.exe -urlcache -split -f http://10.0.1.50/payload.dll downloading file from internal server",
    severity: "high", classification: "true_positive",
    explanation: "certutil.exe is a legitimate Windows utility but frequently abused for downloading malicious payloads (LOLBin). The -urlcache -split -f flags are a known download technique (T1105). Verify with admin.jones if this is an authorized IT action.",
    mitre: "T1105", type: "process",
  },

  // ── Network / Firewall ──
  {
    id: "NET-001", process: "firewall-rule", parentProcess: "FW-EDGE-01", hostname: "FW-EDGE-01", user: "system",
    description: "Outbound connection blocked: 10.0.3.15 → 198.51.100.42:4444 (known C2 port) via TCP, 847 attempts in 5 min",
    severity: "critical", classification: "true_positive",
    explanation: "Port 4444 is the default Metasploit listener port. 847 attempts in 5 minutes from an internal IP indicates a compromised host beaconing to a C2 server. The firewall blocked it, but the source host (10.0.3.15) is actively infected and needs immediate isolation.",
    mitre: "T1071.001", type: "network",
  },
  {
    id: "NET-002", process: "dns-query", parentProcess: "DNS-SRV-01", hostname: "DNS-SRV-01", user: "system",
    description: "High volume DNS TXT queries to aG9zdG5hbWU=.malware-domain.xyz — 200+ queries in 10 min from single host",
    severity: "high", classification: "true_positive",
    explanation: "DNS TXT records with base64-encoded subdomains is a textbook DNS tunneling technique (T1048.003). Attackers use this to exfiltrate data or maintain C2 communication through DNS, bypassing traditional web proxies. The encoded subdomain decodes to 'hostname'.",
    mitre: "T1048.003", type: "network",
  },
  {
    id: "NET-003", process: "vpn-connect", parentProcess: "VPN-GW-01", hostname: "VPN-GW-01", user: "d.kumar",
    description: "VPN login from 203.0.113.50 (India) at 22:15 IST — user d.kumar normally connects from Bangalore office IP range",
    severity: "low", classification: "false_positive",
    explanation: "d.kumar is connecting from a residential ISP in Bangalore — the user has an approved remote work arrangement. The timing (22:15) aligns with their known late-shift pattern. The IP geolocates to the same city. No anomalous indicators.",
    type: "network",
  },
  {
    id: "NET-004", process: "port-scan", parentProcess: "NMAP-SRV", hostname: "SEC-SCAN-01", user: "sec-team",
    description: "Internal port scan detected: 10.0.5.20 scanning entire 10.0.1.0/24 subnet on ports 22,80,443,445,3389",
    severity: "medium", classification: "false_positive",
    explanation: "10.0.5.20 is SEC-SCAN-01, the security team's authorized vulnerability scanner. The scan targets common ports and runs during the approved maintenance window. Cross-reference with change ticket CHG-2026-0312. Document and close.",
    type: "network",
  },
  {
    id: "NET-005", process: "http-traffic", parentProcess: "PROXY-01", hostname: "PROXY-01", user: "a.chen",
    description: "POST request to pastebin.com with 2.3MB payload from HR-WS-05 — content type: application/octet-stream",
    severity: "high", classification: "true_positive",
    explanation: "Large data upload to a paste site from an HR workstation is a data exfiltration indicator (T1567.001). HR workstations typically handle sensitive employee data (PII, salary info). The octet-stream content type suggests binary/encrypted data. Investigate the file contents and user activity.",
    mitre: "T1567.001", type: "network",
  },

  // ── Identity / IAM ──
  {
    id: "IAM-001", process: "auth-log", parentProcess: "DC-PRIMARY", hostname: "DC-PRIMARY", user: "svc-backup",
    description: "Service account svc-backup failed 15 NTLM authentication attempts in 2 minutes against DC-PRIMARY, then succeeded",
    severity: "high", classification: "true_positive",
    explanation: "Service accounts should use Kerberos, not NTLM. 15 failed attempts followed by success is a classic password spray/brute-force pattern. svc-backup likely has elevated privileges for backup systems. Investigate: was the password recently changed? Is this automated or manual? Check for lateral movement from this account.",
    mitre: "T1110.003", type: "identity",
  },
  {
    id: "IAM-002", process: "azure-ad", parentProcess: "Entra-ID", hostname: "CLOUD", user: "admin.smith",
    description: "Global Admin admin.smith signed in from new device (MacBook Pro) and new location (Frankfurt, DE) at 03:00 UTC",
    severity: "critical", classification: "true_positive",
    explanation: "Global Admin account sign-in from an unregistered device, unusual location, and at 03:00 UTC (outside business hours) is an impossible travel/account compromise indicator. Global Admin can modify ALL tenant settings, delete users, and access all data. Immediate action: force session revocation, reset password, check for new app registrations or role changes.",
    mitre: "T1078.004", type: "identity",
  },
  {
    id: "IAM-003", process: "password-change", parentProcess: "DC-PRIMARY", hostname: "DC-PRIMARY", user: "j.sharma",
    description: "User j.sharma changed password via self-service portal from their registered device at 09:15 during business hours",
    severity: "low", classification: "false_positive",
    explanation: "Password self-service from a registered device during business hours is expected behavior. The user's 90-day password rotation is due today per policy. No anomalous indicators — device ID, location, and timing all match baseline.",
    type: "identity",
  },
  {
    id: "IAM-004", process: "privilege-escalation", parentProcess: "DC-PRIMARY", hostname: "DC-PRIMARY", user: "temp.contractor",
    description: "Account temp.contractor added to 'Domain Admins' group — no change ticket found, added by user admin.jones at 23:45",
    severity: "critical", classification: "true_positive",
    explanation: "A temporary contractor account being elevated to Domain Admins at 23:45 with no change ticket is a critical privilege escalation event (T1098). This could be: (1) compromised admin.jones account, (2) insider threat, or (3) unauthorized access grant. Immediate: remove from group, lock temp.contractor, verify admin.jones identity.",
    mitre: "T1098", type: "identity",
  },
  {
    id: "IAM-005", process: "mfa-challenge", parentProcess: "Entra-ID", hostname: "CLOUD", user: "v.patel",
    description: "User v.patel received 47 MFA push notifications in 3 minutes — approved on attempt #48",
    severity: "high", classification: "true_positive",
    explanation: "This is an MFA fatigue/prompt bombing attack (T1621). The attacker has the user's password and is spamming MFA prompts hoping the user accidentally approves. The approval on attempt #48 suggests the user gave in to fatigue. Immediate: revoke sessions, reset password, educate user, investigate what the attacker accessed post-approval.",
    mitre: "T1621", type: "identity",
  },

  // ── Data Security / Purview ──
  {
    id: "DATA-001", process: "dlp-alert", parentProcess: "Purview", hostname: "CLOUD", user: "r.kumar",
    description: "DLP policy triggered: 250 credit card numbers detected in email attachment 'customer_list.xlsx' sent to personal Gmail",
    severity: "critical", classification: "true_positive",
    explanation: "250 credit card numbers being emailed to a personal Gmail is a confirmed PCI-DSS violation and potential data breach. This triggers: (1) PCI breach notification requirements, (2) DPDP Act reporting (72h), (3) CERT-In notification if affecting Indian citizens. Immediate: quarantine email, notify DPO, preserve evidence.",
    mitre: "T1048.002", type: "data",
  },
  {
    id: "DATA-002", process: "sensitivity-label", parentProcess: "Purview", hostname: "CLOUD", user: "system",
    description: "Auto-labeling applied 'Confidential' to 45 documents in SharePoint HR site — contains Aadhaar numbers detected by regex",
    severity: "low", classification: "false_positive",
    explanation: "Auto-labeling correctly identified PII (Aadhaar numbers) and applied the 'Confidential' label per policy. This is the system working as designed — it's protecting sensitive data. No incident — this is a compliance success. Log for audit trail.",
    type: "data",
  },
  {
    id: "DATA-003", process: "insider-risk", parentProcess: "Purview", hostname: "CLOUD", user: "departing.employee",
    description: "User marked for resignation downloaded 3.2GB from SharePoint 'Product Roadmap' and 'Client Database' in final week",
    severity: "high", classification: "true_positive",
    explanation: "Departing employee mass-downloading sensitive business data is a classic insider threat indicator (T1530). Product roadmaps and client databases are high-value intellectual property. Under DPDP Act, client database may contain personal data requiring breach assessment. Coordinate with HR and Legal before confronting.",
    mitre: "T1530", type: "data",
  },

  // ── Cloud / Azure ──
  {
    id: "CLD-001", process: "azure-activity", parentProcess: "Azure", hostname: "CLOUD", user: "automation-svc",
    description: "22 new inbound NSG rules allowing 0.0.0.0/0 on ports 22,3389 created across 4 subscriptions in 90 seconds",
    severity: "critical", classification: "true_positive",
    explanation: "Mass-opening SSH and RDP to the entire internet across multiple subscriptions is either a compromised automation account or a catastrophic misconfiguration. 0.0.0.0/0 means any IP worldwide can attempt login. Immediate: revert NSG rules, rotate automation-svc credentials, audit all subscription changes.",
    mitre: "T1562.007", type: "cloud",
  },
  {
    id: "CLD-002", process: "storage-access", parentProcess: "Azure", hostname: "CLOUD", user: "system",
    description: "Storage account 'prodbackups2026' changed from Private to Public (Blob) access level — 400TB of backup data now publicly accessible",
    severity: "critical", classification: "true_positive",
    explanation: "Making 400TB of production backups publicly accessible is a critical exposure. Backups likely contain database dumps with PII, credentials, and business data. This could be accidental (misconfiguration) or intentional (insider). Immediate: revert to private, check access logs for any external downloads, assess data exposure scope.",
    mitre: "T1530", type: "cloud",
  },
  {
    id: "CLD-003", process: "vm-deployment", parentProcess: "Azure", hostname: "CLOUD", user: "dev.team",
    description: "3 new VMs deployed in dev subscription using approved Terraform pipeline with standard B2s size and private networking",
    severity: "low", classification: "false_positive",
    explanation: "Development team deploying standard-size VMs through an approved IaC pipeline with private networking is normal operations. The Terraform pipeline is authorized and the B2s size matches dev workload patterns. No public exposure, no anomalous configuration.",
    type: "cloud",
  },

  // ── SIEM / Log Analysis ──
  {
    id: "SIEM-001", process: "correlation-rule", parentProcess: "AGH-SIEM", hostname: "SIEM-01", user: "system",
    description: "Correlation rule 'Brute Force → Lateral Movement' triggered: 500+ failed logins on WEB-SRV-01 followed by successful RDP to DC-SECONDARY",
    severity: "critical", classification: "true_positive",
    explanation: "This is a multi-stage attack: brute-force succeeded on a web server, then the attacker used the compromised credentials to RDP into a domain controller. The correlation between initial access and lateral movement confirms active attacker presence in the network. Invoke incident response playbook immediately.",
    mitre: "T1021.001", type: "endpoint",
  },
  {
    id: "SIEM-002", process: "log-source", parentProcess: "AGH-SIEM", hostname: "SIEM-01", user: "system",
    description: "Log source FW-EDGE-01 stopped sending events 15 minutes ago — last event at 14:32:00, normally sends 200+ EPS",
    severity: "high", classification: "true_positive",
    explanation: "A firewall going silent is potentially more dangerous than a noisy alert. An attacker may have disabled logging, crashed the firewall service, or redirected log flow. 15 minutes of blind spot means unmonitored network perimeter. Verify firewall health via out-of-band management. If confirmed tampered, treat as active intrusion (T1562.002).",
    mitre: "T1562.002", type: "endpoint",
  },
  {
    id: "SIEM-003", process: "log-volume", parentProcess: "AGH-SIEM", hostname: "SIEM-01", user: "system",
    description: "Log volume from Windows Event Forwarding increased 400% in last hour — primarily EventID 4688 (Process Creation) from 3 servers",
    severity: "medium", classification: "true_positive",
    explanation: "A sudden 400% spike in process creation events from multiple servers could indicate: (1) malware spawning processes rapidly, (2) cryptominer activity, (3) automated tool execution by an attacker. Investigate the specific processes being created on those 3 servers. Could also be a legitimate deployment — check change management.",
    mitre: "T1059", type: "endpoint",
  },

  // ── EDR / Endpoint ──
  {
    id: "EDR-001", process: "lsass.exe", parentProcess: "cmd.exe", hostname: "SRV-APP-01", user: "admin.jones",
    description: "Unexpected access to LSASS memory by mimikatz-like tool — process handle opened with PROCESS_VM_READ from unknown binary",
    severity: "critical", classification: "true_positive",
    explanation: "Direct memory access to LSASS (Local Security Authority Subsystem Service) is the primary method for credential dumping (T1003.001). LSASS stores plaintext passwords, NTLM hashes, and Kerberos tickets. An unknown binary reading LSASS memory is confirmed credential theft. Isolate the endpoint immediately and rotate ALL credentials that were cached.",
    mitre: "T1003.001", type: "endpoint",
  },
  {
    id: "EDR-002", process: "windows-update", parentProcess: "svchost.exe", hostname: "ALL-ENDPOINTS", user: "SYSTEM",
    description: "Automatic Windows Update KB5034441 installing across fleet — temporary CPU spike and reboot pending on 120 endpoints",
    severity: "low", classification: "false_positive",
    explanation: "Automatic Windows Update deploying across the fleet is expected behavior. The KB number is a legitimate Microsoft patch. CPU spikes during patching are normal. Verify against WSUS/SCCM deployment schedule. No investigation needed — this is IT operations, not a security event.",
    type: "endpoint",
  },

  // ── SOAR / Orchestration ──
  {
    id: "SOAR-001", process: "playbook-exec", parentProcess: "SOAR-ENGINE", hostname: "SOAR-01", user: "system",
    description: "Auto-response playbook 'Contain-Ransomware' triggered but failed at step 3 (Isolate Host) — EDR API returned 503",
    severity: "high", classification: "true_positive",
    explanation: "A ransomware containment playbook that fails to isolate the host means the attack is spreading uncontained. The EDR API returning 503 could mean: (1) EDR infrastructure is overloaded, (2) the attacker disabled EDR, (3) network issues. Manual containment required immediately — physically isolate the affected segment if automated tools fail.",
    type: "endpoint",
  },
  {
    id: "SOAR-002", process: "enrichment", parentProcess: "SOAR-ENGINE", hostname: "SOAR-01", user: "system",
    description: "Automated IP enrichment completed: 45.77.65.211 flagged by 3/5 threat intel feeds as malicious, last seen in APT29 campaign",
    severity: "medium", classification: "true_positive",
    explanation: "IP associated with APT29 (Cozy Bear, Russian state-sponsored) requires elevated attention. Even if the current alert seems low-severity, nation-state attribution changes the risk calculus entirely. Escalate to threat intelligence team and check for any historical connections to this IP in the last 90 days of logs.",
    mitre: "T1071", type: "network",
  },

  // ── Compliance / GRC ──
  {
    id: "GRC-001", process: "compliance-check", parentProcess: "GRC-ENGINE", hostname: "GRC-01", user: "system",
    description: "DPDP Act 72-hour breach notification timer started — personal data of 1,200 Indian citizens potentially exposed via unencrypted backup",
    severity: "critical", classification: "true_positive",
    explanation: "DPDP Act requires breach notification within 72 hours when personal data of Indian citizens is compromised. 1,200 affected individuals means mandatory notification to the Data Protection Board of India. Legal team must draft notification. Failure to notify within 72h carries significant penalties.",
    type: "compliance",
  },
  {
    id: "GRC-002", process: "audit-finding", parentProcess: "GRC-ENGINE", hostname: "GRC-01", user: "auditor",
    description: "Routine quarterly SOC 2 audit finding: 3 users have inactive accounts (>90 days) not disabled per access review policy",
    severity: "low", classification: "false_positive",
    explanation: "This is a compliance observation from a scheduled audit, not a security incident. The 3 inactive accounts should be disabled per policy, but this is an administrative fix — submit to IT ops for account cleanup. Document in the audit response tracker. No immediate security risk if accounts are not privileged.",
    type: "compliance",
  },

  // ── Threat Intelligence ──
  {
    id: "TI-001", process: "ioc-match", parentProcess: "TI-PLATFORM", hostname: "SIEM-01", user: "system",
    description: "SHA256 hash match: file 'update_agent.exe' on 3 endpoints matches IOC from Lazarus Group campaign published 2 days ago",
    severity: "critical", classification: "true_positive",
    explanation: "IOC match against a known APT group (Lazarus Group / North Korea) is highest priority. 3 endpoints with the same malicious file suggests active campaign targeting the organization. Immediate: isolate all 3 endpoints, block the hash organization-wide, hunt for additional IOCs from the same campaign report. Notify CERT-In within 6 hours.",
    mitre: "T1588.001", type: "endpoint",
  },
  {
    id: "TI-002", process: "feed-update", parentProcess: "TI-PLATFORM", hostname: "TI-01", user: "system",
    description: "Threat intel feed update: 15,000 new IOCs ingested from OSINT feeds — 3 matched historical logs from 30+ days ago",
    severity: "low", classification: "false_positive",
    explanation: "Retroactive IOC matches from 30+ days ago in historical logs are informational — the activity has long passed. Log for threat hunting context but no immediate incident response needed. The 3 matches should be reviewed during next scheduled threat hunt to understand if the activity was part of a broader campaign.",
    type: "endpoint",
  },
];

// ── OSINT Quick Analysis Scenarios ──────────────────────────────────────────

interface OSINTScenario {
  id: string;
  indicator: string;
  indicatorType: "ip" | "domain" | "hash" | "email" | "url";
  context: string;
  osintFindings: { source: string; finding: string; verdict: "malicious" | "suspicious" | "clean" | "informational" }[];
  correctVerdict: "malicious" | "suspicious" | "clean";
  explanation: string;
  recommended_actions: string[];
  mitre?: string;
  frameworks: string[];
}

const ALL_OSINT_SCENARIOS: OSINTScenario[] = [
  {
    id: "OSINT-001", indicator: "185.220.101.45", indicatorType: "ip",
    context: "This IP was observed in outbound connections from FIN-WS-03 during a phishing investigation. PowerShell beacon traffic every 60 seconds.",
    osintFindings: [
      { source: "VirusTotal", finding: "12/89 vendors flag as malicious. Associated with Cobalt Strike C2 infrastructure.", verdict: "malicious" },
      { source: "AbuseIPDB", finding: "Confidence of abuse: 95%. 2,847 reports in last 90 days. Categories: Hacking, Brute-Force, Web Attack.", verdict: "malicious" },
      { source: "Shodan", finding: "Open ports: 80, 443, 4444, 8080. Running Apache 2.4.49 (vulnerable CVE-2021-41773). SSL cert CN: *.temp-vps.xyz", verdict: "suspicious" },
      { source: "WHOIS", finding: "Registered to 'Privacy Shield LLC' via Namecheap. Created 14 days ago. Location: Frankfurt, DE.", verdict: "suspicious" },
      { source: "GreyNoise", finding: "Classified as 'malicious'. Observed scanning 45,000+ IPs in last 7 days targeting ports 445, 3389.", verdict: "malicious" },
    ],
    correctVerdict: "malicious",
    explanation: "Multiple high-confidence sources confirm this IP is associated with active C2 infrastructure. The combination of Cobalt Strike association, recent domain registration with privacy protection, vulnerable services, and mass scanning activity confirms malicious intent. Block immediately at firewall and hunt for any other internal hosts communicating with this IP.",
    recommended_actions: ["Block IP at perimeter firewall", "Search SIEM for all historical connections to this IP", "Isolate FIN-WS-03 for forensic analysis", "Check for lateral movement from compromised host", "Submit IOC to threat intel sharing platform (MISP/STIX)"],
    mitre: "T1071.001", frameworks: ["NIST CSF - DE.CM", "MITRE ATT&CK - C2", "SANS IR - Identification"],
  },
  {
    id: "OSINT-002", indicator: "cloudserve-india.com", indicatorType: "domain",
    context: "This domain appeared in a vendor invoice email received by the finance team. The legitimate vendor domain is cloudserveindia.in.",
    osintFindings: [
      { source: "VirusTotal", finding: "1/89 vendors flag as phishing. Domain created 3 days ago.", verdict: "suspicious" },
      { source: "WHOIS", finding: "Registrar: GoDaddy. Created: 3 days ago. Registrant: 'Business Services Inc' with privacy protection.", verdict: "suspicious" },
      { source: "URLScan.io", finding: "Page mimics CloudServe India login portal. Captures credentials and redirects to legitimate site.", verdict: "malicious" },
      { source: "Google Safe Browsing", finding: "Not yet flagged — too new for detection.", verdict: "informational" },
      { source: "Certificate Transparency", finding: "Let's Encrypt certificate issued 3 days ago. Single domain cert, no history.", verdict: "suspicious" },
    ],
    correctVerdict: "malicious",
    explanation: "Typosquatting/lookalike domain for BEC. Key: (1) 3-day-old domain vs established vendor, (2) privacy-protected, (3) credential harvesting confirmed, (4) Google Safe Browsing hasn't caught it yet — shows why OSINT analysis matters.",
    recommended_actions: ["Block domain at DNS/proxy", "Quarantine all emails from this domain", "Alert finance team about BEC attempt", "Report to registrar for takedown", "Check if credentials were submitted"],
    mitre: "T1566.002", frameworks: ["NIST CSF - DE.AE", "MITRE ATT&CK - Initial Access", "DPDP Act - Breach assessment"],
  },
  {
    id: "OSINT-003", indicator: "e3b0c44298fc1c149afbf4c8996fb924", indicatorType: "hash",
    context: "SHA-256 hash extracted from suspicious executable 'update_agent.exe' found on 3 endpoints during threat hunt.",
    osintFindings: [
      { source: "VirusTotal", finding: "54/72 vendors detect as malicious. Family: Lazarus/AppleJeus. First seen: 5 days ago.", verdict: "malicious" },
      { source: "Hybrid Analysis", finding: "Sandbox: Creates persistence via scheduled task, connects to C2 at 45.77.65.211:443.", verdict: "malicious" },
      { source: "MalwareBazaar", finding: "Tagged: APT38, Lazarus Group, DPRK. Campaign: Operation DreamJob.", verdict: "malicious" },
      { source: "MITRE ATT&CK", finding: "Techniques: T1053.005, T1082, T1041.", verdict: "malicious" },
      { source: "CISA Advisory", finding: "AA22-108A: TraderTraitor malware attributed to Lazarus Group.", verdict: "malicious" },
    ],
    correctVerdict: "malicious",
    explanation: "Unanimous malicious verdict with nation-state attribution (Lazarus/DPRK). Confirmed APT campaign with persistence, C2, and exfiltration. Requires CERT-In 6-hour notification.",
    recommended_actions: ["Isolate all 3 endpoints", "Block hash org-wide via EDR", "Block C2 IP at firewall", "Full memory forensics", "Notify CERT-In within 6 hours", "Engage IR retainer firm"],
    mitre: "T1588.001", frameworks: ["NIST CSF - RS.AN", "CERT-In 6h reporting", "MITRE ATT&CK - Resource Development"],
  },
  {
    id: "OSINT-004", indicator: "admin@techsecure-support.freshdesk.com", indicatorType: "email",
    context: "This email sent 'password reset required' to 15 employees. Actual support address is support@techsecure.freshdesk.com.",
    osintFindings: [
      { source: "Email Headers", finding: "SPF: FAIL. DKIM: NONE. DMARC: FAIL (p=none).", verdict: "malicious" },
      { source: "Have I Been Pwned", finding: "Email not found in breaches. Likely newly created.", verdict: "informational" },
      { source: "Hunter.io", finding: "Domain techsecure-support.freshdesk.com doesn't exist in Freshdesk.", verdict: "malicious" },
      { source: "PhishTank", finding: "URL submitted 2 hours ago. Pending verification.", verdict: "suspicious" },
      { source: "Sender IP", finding: "198.51.100.42: Bulletproof hosting. 89% abuse confidence.", verdict: "malicious" },
    ],
    correctVerdict: "malicious",
    explanation: "Confirmed phishing impersonating company support. SPF/DKIM/DMARC all fail. Freshdesk subdomain doesn't exist. Bulletproof hosting. DMARC p=none means no enforcement — a configuration gap enabling the attack.",
    recommended_actions: ["Quarantine all emails from sender", "Alert 15 targeted employees", "Check for credential submissions", "Upgrade DMARC to p=quarantine or p=reject", "Block sender IP"],
    mitre: "T1566.001", frameworks: ["NIST CSF - PR.AT", "DMARC/SPF/DKIM standards", "SANS IR - Containment"],
  },
  {
    id: "OSINT-005", indicator: "login.microsoftonline-secure.com", indicatorType: "url",
    context: "User reported after clicking a Teams message link claiming to be a SharePoint doc from their manager.",
    osintFindings: [
      { source: "URLScan.io", finding: "Pixel-perfect Microsoft login clone. Evilginx2 AitM proxy capturing credentials AND MFA tokens.", verdict: "malicious" },
      { source: "VirusTotal", finding: "8/89 vendors flag as phishing. Domain 6 hours old.", verdict: "malicious" },
      { source: "WHOIS", finding: "Registered 6 hours ago via Porkbun. WHOIS privacy. Cloudflare hosted.", verdict: "malicious" },
      { source: "Microsoft Domains", finding: "NOT an official Microsoft domain. Legitimate: login.microsoftonline.com", verdict: "malicious" },
      { source: "Certificate", finding: "Cloudflare Universal SSL. No history.", verdict: "suspicious" },
    ],
    correctVerdict: "malicious",
    explanation: "AitM phishing via Evilginx2 bypasses MFA by capturing session tokens. If credentials were entered, MFA is also compromised — password reset alone is insufficient.",
    recommended_actions: ["Revoke ALL sessions if credentials entered", "Reset password AND revoke MFA tokens", "Block domain at proxy/DNS", "Check Azure AD sign-in logs", "Hunt for similar Teams messages to other employees"],
    mitre: "T1557", frameworks: ["NIST CSF - DE.AE", "MITRE ATT&CK - Credential Access / AitM", "Zero Trust Architecture"],
  },
  {
    id: "OSINT-006", indicator: "8.8.8.8", indicatorType: "ip",
    context: "EDR flagged outbound DNS traffic from DEV-WS-05 to this IP. Company uses internal DNS 10.0.0.53/54.",
    osintFindings: [
      { source: "VirusTotal", finding: "0/89 malicious. Google Public DNS.", verdict: "clean" },
      { source: "WHOIS", finding: "Google LLC. ASN: AS15169. In use since 2009.", verdict: "clean" },
      { source: "Shodan", finding: "Google Public DNS. Billions of queries daily.", verdict: "clean" },
      { source: "Internal Policy", finding: "All endpoints MUST use internal resolvers. External DNS = policy violation.", verdict: "informational" },
      { source: "GreyNoise", finding: "Classified: benign. Google infrastructure.", verdict: "clean" },
    ],
    correctVerdict: "clean",
    explanation: "8.8.8.8 is Google Public DNS — not malicious. BUT using external DNS bypasses company DNS monitoring/filtering. This is a POLICY violation, not a threat. Investigate WHY the endpoint uses external DNS — could be misconfiguration, shadow IT, or intentional bypass.",
    recommended_actions: ["Classify IP as clean", "Investigate why endpoint uses external DNS", "Check DNS policy enforcement via GPO/firewall", "Review for shadow IT tools on DEV-WS-05"],
    frameworks: ["NIST CSF - ID.GV", "CIS Controls - Control 9", "Zero Trust - DNS control plane"],
  },
  {
    id: "OSINT-007", indicator: "github.com/techsecure-internal/devops-configs", indicatorType: "url",
    context: "Security scan found this PUBLIC GitHub repo with internal DevOps configs, Terraform state, and .env files containing API keys.",
    osintFindings: [
      { source: "GitHub Analysis", finding: "PUBLIC repo. Contains AWS keys, DB passwords, internal IP ranges in .env files.", verdict: "malicious" },
      { source: "TruffleHog", finding: "12 valid secrets: 3 AWS keys, 4 DB passwords, 2 API tokens, 3 SSH keys.", verdict: "malicious" },
      { source: "Git History", finding: "Created by 'rk-devops' 2 weeks ago. Commits reference 'backing up configs'.", verdict: "suspicious" },
      { source: "AWS Key Check", finding: "2 of 3 AWS keys ACTIVE with S3/EC2 permissions.", verdict: "malicious" },
      { source: "HR Check", finding: "User matches employee Rajesh K. (DevOps) — resigned last week.", verdict: "malicious" },
    ],
    correctVerdict: "malicious",
    explanation: "Critical secret exposure by departing employee. 12 valid secrets publicly exposed including active AWS keys. Whether negligent or intentional, impact is identical. Resignation timing makes this an insider threat investigation.",
    recommended_actions: ["IMMEDIATELY rotate ALL exposed secrets", "Request GitHub takedown", "Revoke employee access", "Audit 30-day access logs", "Coordinate with HR/Legal", "Scan for repository forks"],
    mitre: "T1552.004", frameworks: ["NIST CSF - PR.AC", "MITRE ATT&CK - Credential Access", "DPDP Act if PII exposed"],
  },
  {
    id: "OSINT-008", indicator: "invoice-march2026.pdf.exe", indicatorType: "hash",
    context: "Email gateway quarantined this file from a vendor impersonation email. Double extension detected.",
    osintFindings: [
      { source: "File Analysis", finding: "Double extension: .pdf.exe — executable masquerading as PDF.", verdict: "malicious" },
      { source: "VirusTotal (name)", finding: "Similar filenames in 23 campaigns over 30 days. Commodity phishing.", verdict: "suspicious" },
      { source: "Sender Domain", finding: "Registered 2 days ago. SPF/DKIM not configured.", verdict: "malicious" },
      { source: "YARA Rules", finding: "Matches 'suspicious_double_extension' and 'office_macro_downloader'.", verdict: "malicious" },
      { source: "Threat Intel", finding: "Pattern matches Agent Tesla campaign targeting Indian financial sector.", verdict: "malicious" },
    ],
    correctVerdict: "malicious",
    explanation: "Double extensions exploit Windows hiding known extensions — users see 'invoice.pdf'. Combined with new sender domain, YARA matches, and active Agent Tesla campaign alignment. Even without hash, filename + context = sufficient confidence.",
    recommended_actions: ["Keep quarantined", "Block sender domain", "Alert users about double-extension attacks", "Submit to sandbox", "Check for similar attachments to other employees"],
    mitre: "T1036.007", frameworks: ["MITRE ATT&CK - Defense Evasion", "NIST CSF - PR.DS", "Email Security Best Practices"],
  },
];

// ── Comprehensive Escalation Scenarios ──────────────────────────────────────

const ALL_ESCALATION_SCENARIOS: EscalationScenario[] = [
  // Process/Execution chains
  {
    title: "Confirmed Malicious Execution Chain on Finance Workstation",
    chain: [
      { process: "outlook.exe", action: "Received email with .xlsm attachment", indicator: "normal" },
      { process: "excel.exe", action: "Opened salary_review_2026.xlsm — macro enabled", indicator: "suspicious" },
      { process: "powershell.exe", action: "Spawned with -enc flag, downloading payload from 185.220.101.45", indicator: "malicious" },
      { process: "rundll32.exe", action: "Loading downloaded DLL from %TEMP%\\update.dll", indicator: "malicious" },
      { process: "cmd.exe", action: "whoami /all && net group 'Domain Admins' /domain", indicator: "malicious" },
    ],
    context: "FIN-WS-01 (john.doe) — Finance department workstation with access to SAP and banking portals. EDR agent v7.2.1 is current.",
    shouldEscalate: true,
    reasoning: "Confirmed attack chain: phishing email → macro execution → PowerShell payload download → DLL sideloading → AD reconnaissance. The endpoint has access to financial systems. Immediate escalation to L2/L3 required. Containment: isolate endpoint, block external IP, preserve memory dump. CERT-In 6-hour reporting threshold may apply.",
  },
  {
    title: "Suspicious but Potentially Legitimate IT Activity",
    chain: [
      { process: "cmd.exe", action: "Launched by admin.jones via RDP session", indicator: "normal" },
      { process: "powershell.exe", action: "Running SCCM deployment script from \\\\IT-SHARE\\scripts\\", indicator: "normal" },
      { process: "certutil.exe", action: "Downloading agent update from internal server 10.0.1.50", indicator: "suspicious" },
      { process: "msiexec.exe", action: "Installing edr-agent-7.2.1.msi silently", indicator: "normal" },
    ],
    context: "IT-WS-01 (admin.jones) — IT administrator workstation. Change ticket CHG-2026-0215 approved for EDR agent fleet update. Maintenance window: 06:00-10:00.",
    shouldEscalate: false,
    reasoning: "Despite certutil.exe usage (a known LOLBin), this activity aligns with an approved change ticket. The admin account, internal source, and MSI installation pattern are consistent with legitimate IT operations. Document and close as false positive.",
    conflictingSignal: "certutil.exe is flagged as a LOLBin by threat intel, but the context (approved change ticket, admin account, internal source) indicates legitimate use.",
  },
  {
    title: "Ambiguous Signal — Insider Reconnaissance or Noise?",
    chain: [
      { process: "explorer.exe", action: "User browsing mapped network drives", indicator: "normal" },
      { process: "explorer.exe", action: "Accessing \\\\FILE-SRV\\HR-Confidential unexpectedly", indicator: "suspicious" },
      { process: "explorer.exe", action: "Opening 5 folders in 12 seconds across different shares", indicator: "suspicious" },
      { process: "explorer.exe", action: "Copying employee_records.xlsx to USB drive E:\\", indicator: "malicious" },
    ],
    context: "OPS-WS-01 (r.brown) — Operations staff, typically accesses \\\\FILE-SRV\\Operations only. No documented need for HR data access. USB policy: restricted but not blocked.",
    shouldEscalate: true,
    reasoning: "Pattern reveals insider threat: (1) accessing HR-Confidential outside normal scope, (2) rapid browsing across multiple shares (reconnaissance), (3) exfiltrating sensitive data to USB (T1052.001). Escalate to L2 and notify HR/Legal. Do NOT alert the user — insider investigations require careful handling.",
    conflictingSignal: "The process (explorer.exe) is completely legitimate, and USB access is technically allowed. The threat is in the PATTERN, not the tools.",
  },
  // Network/Firewall chains
  {
    title: "DNS Tunneling with Confirmed Data Exfiltration",
    chain: [
      { process: "dns-client", action: "Unusual DNS TXT query volume from WEB-SRV-02: 500 queries/min", indicator: "suspicious" },
      { process: "dns-resolver", action: "All queries targeting single domain: data.exfil-cdn.xyz", indicator: "malicious" },
      { process: "dns-client", action: "Query subdomains contain base64-encoded data chunks averaging 200 bytes each", indicator: "malicious" },
      { process: "web-server", action: "WEB-SRV-02 was compromised via unpatched Apache Struts CVE-2026-XXXX 3 days ago", indicator: "malicious" },
    ],
    context: "WEB-SRV-02 — Customer-facing web application server processing 10K transactions/day. Contains cached PII for order processing. Apache Struts version 2.5.28 (vulnerable).",
    shouldEscalate: true,
    reasoning: "Confirmed DNS exfiltration from a compromised web server containing PII. The 3-day dwell time means significant data may have been stolen. Immediate: block the domain at DNS resolver, isolate WEB-SRV-02, assess data exposure scope. DPDP 72h notification likely required for PII. Patch the vulnerability on remaining servers.",
  },
  {
    title: "Firewall Rule Change During Business Hours",
    chain: [
      { process: "fw-admin", action: "Firewall admin s.rao logged in from management console", indicator: "normal" },
      { process: "fw-config", action: "Added rule allowing TCP/443 outbound for new SaaS vendor integration", indicator: "normal" },
      { process: "fw-config", action: "Change matches approved change ticket CHG-2026-0401", indicator: "normal" },
      { process: "fw-monitor", action: "Rule deployed and verified — traffic flowing as expected", indicator: "normal" },
    ],
    context: "FW-EDGE-01 — Perimeter firewall. Change ticket CHG-2026-0401 approved by CISO for new vendor onboarding. Firewall admin s.rao is authorized change implementer.",
    shouldEscalate: false,
    reasoning: "All indicators are legitimate: authorized admin, approved change ticket, specific and narrow rule (TCP/443 only), and during business hours. Document the observation, note change ticket correlation, and close. This is how proper change management works.",
  },
  // Identity/IAM chains
  {
    title: "MFA Fatigue Attack Leading to Account Compromise",
    chain: [
      { process: "auth-service", action: "12 failed password attempts for exec.vp@company.com from TOR exit node", indicator: "malicious" },
      { process: "auth-service", action: "Correct password entered on attempt #13 — MFA prompt sent", indicator: "suspicious" },
      { process: "mfa-service", action: "47 MFA push notifications sent in 3 minutes — all denied", indicator: "malicious" },
      { process: "mfa-service", action: "MFA push #48 approved at 02:47 AM while user was sleeping", indicator: "malicious" },
      { process: "azure-ad", action: "New app registration 'Data Sync Tool' created with Mail.ReadWrite permissions", indicator: "malicious" },
    ],
    context: "VP of Engineering account — has access to source code repos, CI/CD pipelines, and production infrastructure. Authentication from TOR exit node 185.220.100.255.",
    shouldEscalate: true,
    reasoning: "Complete account takeover sequence: password obtained (likely from credential dump), MFA fatigue attack succeeded, and attacker immediately created a malicious app registration for persistent access. VP-level account compromise means potential access to source code and production. Immediate: revoke ALL sessions, remove malicious app, reset password, investigate data accessed.",
  },
  // Cloud chains
  {
    title: "Cloud Storage Misconfiguration — Accidental Exposure",
    chain: [
      { process: "azure-portal", action: "DevOps engineer deployed new storage account via portal (not IaC)", indicator: "suspicious" },
      { process: "azure-storage", action: "Container 'staging-data' created with public access level: Blob", indicator: "malicious" },
      { process: "azure-monitor", action: "External IP 34.67.89.120 accessed container and listed blobs", indicator: "malicious" },
      { process: "azure-storage", action: "3 database backup files downloaded: users.bak, orders.bak, payments.bak", indicator: "malicious" },
    ],
    context: "Storage account 'devstaging2026' in production subscription. DevOps engineer used portal instead of Terraform pipeline (policy violation). External access detected within 4 hours of creation.",
    shouldEscalate: true,
    reasoning: "Data breach confirmed: production database backups containing user data, orders, and payment information were publicly exposed and downloaded. Even though this was accidental misconfiguration (not an attack), it's a data breach requiring: (1) DPDP 72h notification, (2) PCI assessment for payment data, (3) customer notification. Remediate: revert to private, assess backup contents.",
    conflictingSignal: "This wasn't a malicious attack — it was a misconfiguration. But the outcome (data breach) is identical. Accidental or intentional doesn't change the response obligation.",
  },
  // GRC/Compliance
  {
    title: "Compliance Timer About to Expire — CERT-In Deadline",
    chain: [
      { process: "siem-alert", action: "Data breach detected 5 hours ago — 500 Indian citizen records exposed", indicator: "malicious" },
      { process: "ir-workflow", action: "Incident classified as 'Data Breach' — CERT-In 6h reporting activated", indicator: "normal" },
      { process: "ir-workflow", action: "Legal team notified but has not responded — 45 minutes remaining on CERT-In deadline", indicator: "suspicious" },
      { process: "compliance-engine", action: "Auto-generated CERT-In report template ready for submission", indicator: "normal" },
    ],
    context: "Active data breach affecting personal data of Indian citizens. CERT-In mandates 6-hour reporting for cybersecurity incidents. Legal counsel has not approved the report. SOC manager is unreachable.",
    shouldEscalate: true,
    reasoning: "With 45 minutes remaining on a mandatory CERT-In 6-hour deadline, this must be escalated to the highest available authority. Non-compliance with CERT-In reporting carries severe penalties. If legal counsel is unreachable, the CISO or their delegate must authorize the report. Document all escalation attempts for audit trail. Submit the report even without legal approval — late reporting is worse than imperfect reporting.",
  },
];

// ── Topic Matching Logic ────────────────────────────────────────────────────
// Maps any concept topic to relevant alerts and scenarios

function getTopicKeywords(topic: string): string[] {
  const lower = topic.toLowerCase();
  const keywords: string[] = [];

  // Process/Service/Application
  if (/process|service|application|executable|binary|lolbin|powershell|cmd|script/.test(lower)) keywords.push("process", "service", "application");
  // Network
  if (/network|firewall|traffic|packet|port|dns|vpn|proxy|ids|ips|ndr|tcp|udp|ip address|subnet|routing|switching/.test(lower)) keywords.push("network");
  // Identity/IAM
  if (/identity|iam|idam|auth|login|password|credential|mfa|privilege|access|entra|active directory|kerberos|ntlm|zero trust|pam|rbac|sso/.test(lower)) keywords.push("identity");
  // Data Security
  if (/data|dlp|purview|encrypt|classification|sensitivity|pii|gdpr|dpdp|privacy|exfiltrat/.test(lower)) keywords.push("data");
  // Cloud
  if (/cloud|azure|aws|saas|iaas|paas|storage|vm|container|kubernetes|serverless|tenant/.test(lower)) keywords.push("cloud");
  // SIEM
  if (/siem|log|correlation|event|alert|detection|sentinel|splunk|qradar|kql/.test(lower)) keywords.push("endpoint", "network");
  // EDR/Endpoint
  if (/edr|endpoint|malware|ransomware|antivirus|defender|agent|isolation|contain/.test(lower)) keywords.push("endpoint");
  // SOAR
  if (/soar|orchestrat|automat|playbook|response|workflow/.test(lower)) keywords.push("endpoint", "network");
  // GRC/Compliance
  if (/grc|compliance|governance|risk|audit|policy|framework|nist|iso|cert-in|regulation|sla/.test(lower)) keywords.push("compliance");
  // Threat Intel
  if (/threat|intel|ioc|indicator|apt|campaign|mitre|att&ck|ttp|cve|vulnerab/.test(lower)) keywords.push("endpoint", "network");
  // SOC Operations
  if (/soc|triage|incident|response|escalat|analyst|shift|handover|tier|l1|l2|l3/.test(lower)) keywords.push("process", "identity", "network", "endpoint");
  // Infrastructure
  if (/infrastructure|asset|server|workstation|domain controller|backup|hardware/.test(lower)) keywords.push("endpoint", "network", "cloud");
  // Windows/Linux
  if (/windows|linux|operating system|os|registry|group policy|systemd|cron/.test(lower)) keywords.push("process", "service", "endpoint");

  // Default: include a mix if nothing matched
  if (keywords.length === 0) keywords.push("process", "network", "identity", "endpoint");

  return [...new Set(keywords)];
}

function getAlertsForTopic(topic: string): TriageAlert[] {
  const keywords = getTopicKeywords(topic);
  const matched = ALL_TRIAGE_ALERTS.filter(a => keywords.includes(a.type));
  // Always return at least 5 alerts; if not enough matched, fill from the full bank
  if (matched.length >= 5) return matched;
  const remaining = ALL_TRIAGE_ALERTS.filter(a => !keywords.includes(a.type));
  return [...matched, ...remaining].slice(0, Math.max(8, matched.length));
}

function getScenariosForTopic(topic: string): EscalationScenario[] {
  const keywords = getTopicKeywords(topic);
  // Score scenarios by keyword relevance
  const scored = ALL_ESCALATION_SCENARIOS.map(s => {
    const text = (s.title + s.context + s.reasoning + s.chain.map(c => c.process + c.action).join(" ")).toLowerCase();
    let score = 0;
    keywords.forEach(k => {
      if (text.includes(k)) score += 2;
    });
    // Bonus for process/network mentions matching topic
    if (/process|service/.test(topic.toLowerCase()) && /powershell|cmd|svchost|exe/.test(text)) score += 3;
    if (/network|firewall/.test(topic.toLowerCase()) && /dns|firewall|port|vpn/.test(text)) score += 3;
    if (/identity|iam/.test(topic.toLowerCase()) && /mfa|auth|privilege|password/.test(text)) score += 3;
    if (/data|dlp/.test(topic.toLowerCase()) && /exfil|storage|backup|pii/.test(text)) score += 3;
    if (/cloud/.test(topic.toLowerCase()) && /azure|cloud|storage|nsg/.test(text)) score += 3;
    if (/compliance|grc/.test(topic.toLowerCase()) && /cert-in|dpdp|compliance|audit/.test(text)) score += 3;
    return { scenario: s, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, Math.max(3, Math.min(scored.length, 5))).map(s => s.scenario);
}

function getOSINTForTopic(topic: string): OSINTScenario[] {
  const keywords = getTopicKeywords(topic);
  const lower = topic.toLowerCase();
  const scored = ALL_OSINT_SCENARIOS.map(s => {
    const text = (s.indicator + s.context + s.explanation + s.indicatorType + s.frameworks.join(" ")).toLowerCase();
    let score = 0;
    keywords.forEach(k => { if (text.includes(k)) score += 2; });
    if (/network|firewall|dns/.test(lower) && s.indicatorType === "ip") score += 3;
    if (/phishing|email|bec/.test(lower) && (s.indicatorType === "email" || s.indicatorType === "domain")) score += 3;
    if (/malware|hash|edr|endpoint/.test(lower) && s.indicatorType === "hash") score += 3;
    if (/cloud|url|web/.test(lower) && s.indicatorType === "url") score += 3;
    if (/identity|credential|iam/.test(lower) && /credential|mfa|login/.test(text)) score += 3;
    if (/osint|threat intel|ioc/.test(lower)) score += 5;
    return { scenario: s, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, Math.max(3, Math.min(scored.length, 5))).map(s => s.scenario);
}

// Pick N random alerts from a pool
function pickAlerts(pool: TriageAlert[], count: number): TriageAlert[] {
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

// ── SLA Timer Hook ───────────────────────────────────────────────────────────

function useSLATimer(durationSeconds: number, isActive: boolean) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => setElapsed(prev => prev + 1), 1000);
    return () => clearInterval(interval);
  }, [isActive]);

  const remaining = Math.max(0, durationSeconds - elapsed);
  const isBreached = elapsed >= durationSeconds;
  const progress = Math.min(100, (elapsed / durationSeconds) * 100);

  return { elapsed, remaining, isBreached, progress, reset: () => setElapsed(0) };
}

// ── Exercise 1: Triage 5 Alerts Under SLA ────────────────────────────────────

function TriageExercise({ alertPool }: { alertPool: TriageAlert[] }) {
  const [alerts] = useState(() => pickAlerts(alertPool, 5));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [decisions, setDecisions] = useState<Record<string, "true_positive" | "false_positive" | null>>({});
  const [showResult, setShowResult] = useState(false);
  const [exerciseComplete, setExerciseComplete] = useState(false);
  const sla = useSLATimer(180, !exerciseComplete);

  const current = alerts[currentIndex];
  const decision = current ? decisions[current.id] : null;

  const makeDecision = (classification: "true_positive" | "false_positive") => {
    if (!current) return;
    setDecisions(prev => ({ ...prev, [current.id]: classification }));
    setShowResult(true);
  };

  const nextAlert = () => {
    setShowResult(false);
    if (currentIndex < alerts.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setExerciseComplete(true);
    }
  };

  const score = useMemo(() => {
    let correct = 0;
    alerts.forEach(a => { if (decisions[a.id] === a.classification) correct++; });
    return correct;
  }, [alerts, decisions]);

  const typeLabel: Record<string, string> = {
    process: "Process", service: "Service", application: "Application",
    network: "Network", identity: "Identity", data: "Data Security",
    cloud: "Cloud", endpoint: "Endpoint", compliance: "Compliance",
  };
  const severityColor: Record<string, string> = {
    critical: "bg-destructive/20 text-destructive border-destructive/30",
    high: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    medium: "bg-warning/20 text-warning border-warning/30",
    low: "bg-success/20 text-success border-success/30",
  };

  if (exerciseComplete) {
    return (
      <div className="rounded-xl border border-border/30 bg-card p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-display font-bold text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-success" /> Triage Complete
          </h4>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={cn("text-xs", sla.isBreached ? "border-destructive/30 text-destructive" : "border-success/30 text-success")}>
              {sla.isBreached ? "SLA BREACHED" : "Within SLA"}
            </Badge>
            <span className="text-xs text-muted-foreground">{Math.floor(sla.elapsed / 60)}m {sla.elapsed % 60}s</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-secondary/20 rounded-lg p-2 border border-border/20">
            <div className="text-xl font-display font-bold text-foreground">{score}/{alerts.length}</div>
            <div className="text-[10px] text-muted-foreground">Correct</div>
          </div>
          <div className="bg-secondary/20 rounded-lg p-2 border border-border/20">
            <div className={cn("text-xl font-display font-bold", score >= 4 ? "text-success" : score >= 3 ? "text-warning" : "text-destructive")}>
              {score >= 4 ? "Strong" : score >= 3 ? "Developing" : "Needs Practice"}
            </div>
            <div className="text-[10px] text-muted-foreground">Assessment</div>
          </div>
          <div className="bg-secondary/20 rounded-lg p-2 border border-border/20">
            <div className="text-xl font-display font-bold text-foreground">{Math.round(sla.elapsed / alerts.length)}s</div>
            <div className="text-[10px] text-muted-foreground">Avg per alert</div>
          </div>
        </div>
        <div className="space-y-1.5 mt-2">
          {alerts.map(a => {
            const isCorrect = decisions[a.id] === a.classification;
            return (
              <div key={a.id} className={cn("rounded-lg border p-2 text-[10px]", isCorrect ? "border-success/20 bg-success/5" : "border-destructive/20 bg-destructive/5")}>
                <div className="flex items-center gap-2">
                  {isCorrect ? <CheckCircle2 className="w-3 h-3 text-success" /> : <XCircle className="w-3 h-3 text-destructive" />}
                  <span className="font-medium">{a.process}</span>
                  <span className="text-muted-foreground">← {a.parentProcess}</span>
                  <Badge variant="outline" className="text-[8px] ml-auto">{a.classification === "true_positive" ? "TP" : "FP"}</Badge>
                </div>
                {!isCorrect && <div className="mt-1 text-muted-foreground pl-5">{a.explanation}</div>}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (!current) return null;

  return (
    <div className="rounded-xl border border-border/30 bg-card overflow-hidden">
      <div className="px-3 py-2 bg-secondary/10 border-b border-border/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Timer className={cn("w-4 h-4", sla.isBreached ? "text-destructive animate-pulse" : sla.remaining < 60 ? "text-warning" : "text-success")} />
          <span className="text-xs font-mono">{Math.floor(sla.remaining / 60)}:{String(sla.remaining % 60).padStart(2, "0")}</span>
          <span className="text-[10px] text-muted-foreground">SLA: 3 min</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-muted-foreground">Alert {currentIndex + 1}/{alerts.length}</span>
          <div className="flex gap-0.5">
            {alerts.map((_, i) => (
              <div key={i} className={cn("w-2 h-2 rounded-full",
                i < currentIndex ? (decisions[alerts[i].id] === alerts[i].classification ? "bg-success" : "bg-destructive")
                : i === currentIndex ? "bg-primary" : "bg-secondary/50"
              )} />
            ))}
          </div>
        </div>
      </div>
      <div className="h-0.5 bg-secondary/30">
        <div className={cn("h-full transition-all duration-1000", sla.isBreached ? "bg-destructive" : sla.progress > 70 ? "bg-warning" : "bg-success")} style={{ width: `${sla.progress}%` }} />
      </div>

      <div className="p-3 space-y-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className={cn("text-[9px]", severityColor[current.severity])}>{current.severity.toUpperCase()}</Badge>
          <Badge variant="outline" className="text-[9px] border-primary/30 text-primary">{typeLabel[current.type] || current.type}</Badge>
          <span className="text-[10px] font-mono text-muted-foreground">{current.id}</span>
          {current.mitre && <Badge variant="outline" className="text-[9px] border-primary/30 text-primary">{current.mitre}</Badge>}
        </div>

        <div className="bg-background/50 rounded-lg p-3 border border-border/20 font-mono text-xs space-y-1.5">
          <div className="flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-primary flex-shrink-0" />
            <span className="text-muted-foreground">Source:</span>
            <span className="text-foreground font-semibold">{current.process}</span>
          </div>
          <div className="flex items-center gap-2 pl-5">
            <span className="text-muted-foreground">Origin:</span>
            <span className="text-foreground">{current.parentProcess}</span>
          </div>
          <div className="flex items-center gap-2 pl-5">
            <span className="text-muted-foreground">Host:</span>
            <span className="text-foreground">{current.hostname}</span>
            <span className="text-muted-foreground ml-2">User:</span>
            <span className="text-foreground">{current.user}</span>
          </div>
          <div className="mt-1.5 pt-1.5 border-t border-border/20 text-muted-foreground">
            {current.description}
          </div>
        </div>

        {!showResult ? (
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              className="border-destructive/30 text-destructive hover:bg-destructive/10 h-auto py-2.5"
              onClick={() => makeDecision("true_positive")}
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              <div className="text-left">
                <div className="text-xs font-semibold">True Positive</div>
                <div className="text-[9px] opacity-70">Real threat — investigate</div>
              </div>
            </Button>
            <Button
              variant="outline"
              className="border-success/30 text-success hover:bg-success/10 h-auto py-2.5"
              onClick={() => makeDecision("false_positive")}
            >
              <Shield className="w-4 h-4 mr-2" />
              <div className="text-left">
                <div className="text-xs font-semibold">False Positive</div>
                <div className="text-[9px] opacity-70">Benign activity</div>
              </div>
            </Button>
          </div>
        ) : (
          <div className={cn(
            "rounded-lg border p-3 space-y-2",
            decision === current.classification ? "border-success/30 bg-success/5" : "border-destructive/30 bg-destructive/5"
          )}>
            <div className="flex items-center gap-2">
              {decision === current.classification
                ? <CheckCircle2 className="w-4 h-4 text-success" />
                : <XCircle className="w-4 h-4 text-destructive" />
              }
              <span className="text-xs font-semibold">
                {decision === current.classification ? "Correct" : `Incorrect — This is a ${current.classification === "true_positive" ? "True Positive" : "False Positive"}`}
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">{current.explanation}</p>
            <Button size="sm" className="text-[10px] h-7 mt-1" onClick={nextAlert}>
              {currentIndex < alerts.length - 1 ? "Next Alert" : "View Results"}
              <ChevronRight className="w-3 h-3 ml-1" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Exercise 2: Escalation Decision ──────────────────────────────────────────

function EscalationExercise({ scenarios }: { scenarios: EscalationScenario[] }) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [decision, setDecision] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [completed, setCompleted] = useState<boolean[]>([]);

  const scenario = scenarios[scenarioIdx];
  if (!scenario) return null;

  const indicatorColor = { normal: "border-success/30 bg-success/5", suspicious: "border-warning/30 bg-warning/5", malicious: "border-destructive/30 bg-destructive/5" };
  const indicatorBadge = { normal: "border-success/30 text-success", suspicious: "border-warning/30 text-warning", malicious: "border-destructive/30 text-destructive" };

  const handleDecision = (shouldEscalate: boolean) => {
    setDecision(shouldEscalate);
    setShowResult(true);
  };

  const next = () => {
    setCompleted(prev => [...prev, decision === scenario.shouldEscalate]);
    setDecision(null);
    setShowResult(false);
    if (scenarioIdx < scenarios.length - 1) {
      setScenarioIdx(prev => prev + 1);
    }
  };

  return (
    <div className="rounded-xl border border-border/30 bg-card overflow-hidden">
      <div className="px-3 py-2 bg-secondary/10 border-b border-border/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ArrowUpRight className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold">Escalation Decision</span>
        </div>
        <span className="text-[10px] text-muted-foreground">Scenario {scenarioIdx + 1}/{scenarios.length}</span>
      </div>

      <div className="p-3 space-y-3">
        <h4 className="font-display font-bold text-sm">{scenario.title}</h4>

        <div className="space-y-1">
          {scenario.chain.map((step, i) => (
            <div key={i} className={cn("rounded-lg border p-2 flex items-start gap-2", indicatorColor[step.indicator])}>
              <div className="w-5 h-5 rounded-full bg-background/50 flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5">{i + 1}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-semibold">{step.process}</span>
                  <Badge variant="outline" className={cn("text-[8px]", indicatorBadge[step.indicator])}>{step.indicator.toUpperCase()}</Badge>
                </div>
                <div className="text-[10px] text-muted-foreground">{step.action}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-background/50 rounded-lg p-2.5 border border-border/20 text-[10px] text-muted-foreground">
          <div className="font-semibold text-foreground mb-0.5 text-[11px]">Operational Context</div>
          {scenario.context}
        </div>

        {scenario.conflictingSignal && (
          <div className="bg-warning/5 border border-warning/20 rounded-lg p-2.5 text-[10px]">
            <div className="flex items-center gap-1.5 mb-1">
              <HelpCircle className="w-3.5 h-3.5 text-warning" />
              <span className="font-semibold text-warning text-[11px]">Conflicting Signal</span>
            </div>
            <div className="text-muted-foreground">{scenario.conflictingSignal}</div>
          </div>
        )}

        {!showResult ? (
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              className="border-destructive/30 text-destructive hover:bg-destructive/10 h-auto py-2.5"
              onClick={() => handleDecision(true)}
            >
              <ArrowUpRight className="w-4 h-4 mr-2" />
              <div className="text-left">
                <div className="text-xs font-semibold">Escalate to L2/L3</div>
                <div className="text-[9px] opacity-70">Confirmed threat</div>
              </div>
            </Button>
            <Button
              variant="outline"
              className="border-success/30 text-success hover:bg-success/10 h-auto py-2.5"
              onClick={() => handleDecision(false)}
            >
              <Shield className="w-4 h-4 mr-2" />
              <div className="text-left">
                <div className="text-xs font-semibold">Handle at L1</div>
                <div className="text-[9px] opacity-70">Document &amp; close</div>
              </div>
            </Button>
          </div>
        ) : (
          <div className={cn(
            "rounded-lg border p-3 space-y-2",
            decision === scenario.shouldEscalate ? "border-success/30 bg-success/5" : "border-destructive/30 bg-destructive/5"
          )}>
            <div className="flex items-center gap-2">
              {decision === scenario.shouldEscalate
                ? <CheckCircle2 className="w-4 h-4 text-success" />
                : <XCircle className="w-4 h-4 text-destructive" />
              }
              <span className="text-xs font-semibold">
                {decision === scenario.shouldEscalate ? "Correct Decision" : `Incorrect — ${scenario.shouldEscalate ? "This should be escalated" : "This can be handled at L1"}`}
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">{scenario.reasoning}</p>
            {scenarioIdx < scenarios.length - 1 && (
              <Button size="sm" className="text-[10px] h-7 mt-1" onClick={next}>
                Next Scenario <ChevronRight className="w-3 h-3 ml-1" />
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main Practise Exercises Component ────────────────────────────────────────

interface PractiseExercisesProps {
  topic: string;
  className?: string;
}

// ── Exercise 3: OSINT Quick Analysis ─────────────────────────────────────────

function OSINTExercise({ scenarios }: { scenarios: OSINTScenario[] }) {
  const [idx, setIdx] = useState(0);
  const [revealedSources, setRevealedSources] = useState<Set<number>>(new Set());
  const [verdict, setVerdict] = useState<"malicious" | "suspicious" | "clean" | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [completed, setCompleted] = useState<boolean[]>([]);
  const sla = useSLATimer(120, !showResult && idx < scenarios.length);

  const scenario = scenarios[idx];
  if (!scenario) return null;

  const indicatorIcon: Record<string, React.ReactNode> = {
    ip: <Server className="w-4 h-4" />,
    domain: <Globe className="w-4 h-4" />,
    hash: <Hash className="w-4 h-4" />,
    email: <Mail className="w-4 h-4" />,
    url: <Globe className="w-4 h-4" />,
  };

  const verdictColor: Record<string, string> = {
    malicious: "border-destructive/30 text-destructive bg-destructive/10",
    suspicious: "border-warning/30 text-warning bg-warning/10",
    clean: "border-success/30 text-success bg-success/10",
    informational: "border-primary/30 text-primary bg-primary/10",
  };

  const revealSource = (i: number) => setRevealedSources(prev => new Set(prev).add(i));
  const revealAll = () => setRevealedSources(new Set(scenario.osintFindings.map((_, i) => i)));

  const submitVerdict = (v: "malicious" | "suspicious" | "clean") => {
    setVerdict(v);
    setShowResult(true);
  };

  const next = () => {
    setCompleted(prev => [...prev, verdict === scenario.correctVerdict]);
    setVerdict(null);
    setShowResult(false);
    setRevealedSources(new Set());
    if (idx < scenarios.length - 1) setIdx(prev => prev + 1);
  };

  const allRevealed = revealedSources.size === scenario.osintFindings.length;
  const score = completed.filter(Boolean).length;

  if (idx >= scenarios.length - 1 && showResult && completed.length === scenarios.length - 1) {
    const finalCompleted = [...completed, verdict === scenario.correctVerdict];
    const finalScore = finalCompleted.filter(Boolean).length;
    return (
      <div className="rounded-xl border border-border/30 bg-card p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-display font-bold text-sm flex items-center gap-2">
            <Search className="w-4 h-4 text-primary" /> OSINT Analysis Complete
          </h4>
          <Badge variant="outline" className="text-xs">{finalScore}/{scenarios.length} correct</Badge>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-secondary/20 rounded-lg p-2 border border-border/20">
            <div className="text-xl font-display font-bold text-foreground">{finalScore}/{scenarios.length}</div>
            <div className="text-[10px] text-muted-foreground">Correct</div>
          </div>
          <div className="bg-secondary/20 rounded-lg p-2 border border-border/20">
            <div className={cn("text-xl font-display font-bold", finalScore >= scenarios.length - 1 ? "text-success" : finalScore >= scenarios.length / 2 ? "text-warning" : "text-destructive")}>
              {finalScore >= scenarios.length - 1 ? "Strong" : finalScore >= scenarios.length / 2 ? "Developing" : "Needs Practice"}
            </div>
            <div className="text-[10px] text-muted-foreground">Assessment</div>
          </div>
          <div className="bg-secondary/20 rounded-lg p-2 border border-border/20">
            <div className="text-xl font-display font-bold text-foreground">{Math.round(sla.elapsed / scenarios.length)}s</div>
            <div className="text-[10px] text-muted-foreground">Avg per IOC</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border/30 bg-card overflow-hidden">
      <div className="px-3 py-2 bg-secondary/10 border-b border-border/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold">OSINT Quick Analysis</span>
        </div>
        <div className="flex items-center gap-2">
          <Timer className={cn("w-3.5 h-3.5", sla.remaining < 30 ? "text-warning" : "text-muted-foreground")} />
          <span className="text-[10px] font-mono">{Math.floor(sla.remaining / 60)}:{String(sla.remaining % 60).padStart(2, "0")}</span>
          <span className="text-[10px] text-muted-foreground">IOC {idx + 1}/{scenarios.length}</span>
        </div>
      </div>

      <div className="p-3 space-y-3">
        {/* Indicator */}
        <div className="bg-background/50 rounded-lg p-3 border border-border/20">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary">{indicatorIcon[scenario.indicatorType]}</div>
            <div>
              <Badge variant="outline" className="text-[9px] border-primary/30 text-primary mb-0.5">{scenario.indicatorType.toUpperCase()}</Badge>
              <div className="font-mono text-sm font-bold text-foreground break-all">{scenario.indicator}</div>
            </div>
          </div>
          <div className="text-[10px] text-muted-foreground mt-2 pt-2 border-t border-border/20">
            <span className="font-semibold text-foreground">Context: </span>{scenario.context}
          </div>
        </div>

        {/* OSINT Sources — reveal one at a time */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-foreground">OSINT Sources ({revealedSources.size}/{scenario.osintFindings.length})</span>
            {!allRevealed && (
              <Button variant="ghost" size="sm" className="text-[9px] h-5 text-primary" onClick={revealAll}>Reveal All</Button>
            )}
          </div>
          {scenario.osintFindings.map((f, i) => (
            <div key={i} className={cn("rounded-lg border p-2 transition-all", revealedSources.has(i) ? "border-border/30" : "border-border/20 bg-secondary/10 cursor-pointer hover:bg-secondary/20")} onClick={() => !revealedSources.has(i) && revealSource(i)}>
              {revealedSources.has(i) ? (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-semibold text-foreground">{f.source}</span>
                    <Badge variant="outline" className={cn("text-[8px]", verdictColor[f.verdict])}>{f.verdict.toUpperCase()}</Badge>
                  </div>
                  <div className="text-[10px] text-muted-foreground">{f.finding}</div>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Search className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground">Click to query: <span className="font-semibold text-foreground">{f.source}</span></span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Frameworks */}
        {allRevealed && scenario.frameworks.length > 0 && (
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-2">
            <div className="text-[10px] font-semibold text-primary mb-1">Relevant Frameworks</div>
            <div className="flex flex-wrap gap-1">
              {scenario.frameworks.map((fw, i) => (
                <Badge key={i} variant="outline" className="text-[8px] border-primary/20 text-primary/80">{fw}</Badge>
              ))}
            </div>
          </div>
        )}

        {/* Verdict buttons */}
        {!showResult ? (
          <div className="space-y-1.5">
            <div className="text-[10px] font-semibold text-foreground">Your Verdict:</div>
            <div className="grid grid-cols-3 gap-1.5">
              <Button variant="outline" className="border-destructive/30 text-destructive hover:bg-destructive/10 h-auto py-2" onClick={() => submitVerdict("malicious")}>
                <div className="text-center">
                  <AlertTriangle className="w-3.5 h-3.5 mx-auto mb-0.5" />
                  <div className="text-[10px] font-semibold">Malicious</div>
                </div>
              </Button>
              <Button variant="outline" className="border-warning/30 text-warning hover:bg-warning/10 h-auto py-2" onClick={() => submitVerdict("suspicious")}>
                <div className="text-center">
                  <HelpCircle className="w-3.5 h-3.5 mx-auto mb-0.5" />
                  <div className="text-[10px] font-semibold">Suspicious</div>
                </div>
              </Button>
              <Button variant="outline" className="border-success/30 text-success hover:bg-success/10 h-auto py-2" onClick={() => submitVerdict("clean")}>
                <div className="text-center">
                  <Shield className="w-3.5 h-3.5 mx-auto mb-0.5" />
                  <div className="text-[10px] font-semibold">Clean</div>
                </div>
              </Button>
            </div>
          </div>
        ) : (
          <div className={cn("rounded-lg border p-3 space-y-2", verdict === scenario.correctVerdict ? "border-success/30 bg-success/5" : "border-destructive/30 bg-destructive/5")}>
            <div className="flex items-center gap-2">
              {verdict === scenario.correctVerdict ? <CheckCircle2 className="w-4 h-4 text-success" /> : <XCircle className="w-4 h-4 text-destructive" />}
              <span className="text-xs font-semibold">
                {verdict === scenario.correctVerdict ? "Correct Analysis" : `Incorrect — Correct verdict: ${scenario.correctVerdict.toUpperCase()}`}
              </span>
              {scenario.mitre && <Badge variant="outline" className="text-[8px] border-primary/30 text-primary">{scenario.mitre}</Badge>}
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">{scenario.explanation}</p>
            <div className="mt-2">
              <div className="text-[10px] font-semibold text-foreground mb-1">Recommended Actions:</div>
              <ul className="space-y-0.5">
                {scenario.recommended_actions.map((a, i) => (
                  <li key={i} className="text-[10px] text-muted-foreground flex items-start gap-1.5">
                    <ChevronRight className="w-3 h-3 text-primary mt-0.5 shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            {idx < scenarios.length - 1 && (
              <Button size="sm" className="text-[10px] h-7 mt-1" onClick={next}>
                Next IOC <ChevronRight className="w-3 h-3 ml-1" />
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main Practise Exercises Component ────────────────────────────────────────

interface PractiseExercisesProps {
  topic: string;
  className?: string;
}

export function PractiseExercises({ topic, className }: PractiseExercisesProps) {
  const [activeExercise, setActiveExercise] = useState(0);
  const [key, setKey] = useState(0);

  const alertPool = useMemo(() => getAlertsForTopic(topic), [topic]);
  const scenarioPool = useMemo(() => getScenariosForTopic(topic), [topic]);
  const osintPool = useMemo(() => getOSINTForTopic(topic), [topic]);

  const exercises = [
    { label: "SLA Triage", icon: Timer, description: `Classify 5 alerts related to "${topic}" as TP or FP under SLA pressure` },
    { label: "Escalation", icon: ArrowUpRight, description: "Analyze execution chains and decide: escalate or handle at L1?" },
    { label: "OSINT Analysis", icon: Search, description: "Investigate IOCs using OSINT sources — determine verdict from threat intel, WHOIS, VirusTotal, and more" },
  ];

  return (
    <div className={cn("space-y-3 mt-3", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-warning" />
          <span className="text-xs font-semibold text-foreground">Interactive Exercises</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="text-[10px] h-6 text-muted-foreground"
          onClick={() => setKey(prev => prev + 1)}
        >
          <RotateCcw className="w-3 h-3 mr-1" /> Reset
        </Button>
      </div>

      <div className="flex gap-1.5 flex-wrap">
        {exercises.map((ex, i) => {
          const Icon = ex.icon;
          return (
            <button
              key={i}
              onClick={() => setActiveExercise(i)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all",
                activeExercise === i
                  ? "bg-warning/10 border-warning/30 text-warning ring-1 ring-warning/20"
                  : "bg-secondary/30 border-border/50 text-muted-foreground hover:bg-secondary/50"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {ex.label}
            </button>
          );
        })}
      </div>

      <p className="text-[10px] text-muted-foreground">{exercises[activeExercise].description}</p>

      <div key={key}>
        {activeExercise === 0 && <TriageExercise alertPool={alertPool} />}
        {activeExercise === 1 && <EscalationExercise scenarios={scenarioPool} />}
        {activeExercise === 2 && <OSINTExercise scenarios={osintPool} />}
      </div>
    </div>
  );
}
