import React, { useState, useCallback } from 'react';
import { interactiveAlerts, threatHuntQueries, SOCAlert, AlertStatus } from '@eops/data/socAlertData';
import { socMetrics, socTools, threatFeeds } from '@eops/data/companyData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import {
  Shield, Activity, Zap, Radio, AlertTriangle, CheckCircle, XCircle,
  Search, Clock, Radar, ChevronRight, ChevronDown, Eye, Target,
  Terminal, Play, Copy, FileText, ArrowRight, X, Crosshair,
  ExternalLink, RefreshCw, Globe, Server, Lock, Wifi, Database,
  MonitorSmartphone, Fingerprint, BarChart3, TrendingUp, Hash
} from 'lucide-react';

const severityColors: Record<string, string> = {
  critical: 'text-destructive border-destructive/30 bg-destructive/5',
  high: 'text-warning border-warning/30 bg-warning/5',
  medium: 'text-info border-info/30 bg-info/5',
  low: 'text-muted-foreground border-border bg-muted/20',
};

const statusColors: Record<AlertStatus, string> = {
  new: 'bg-destructive/20 text-destructive',
  acknowledged: 'bg-warning/20 text-warning',
  investigating: 'bg-info/20 text-info',
  escalated: 'bg-amber-500/20 text-amber-400',
  resolved: 'bg-success/20 text-success',
  false_positive: 'bg-muted text-muted-foreground',
};

const eventIcons: Record<string, React.ReactNode> = {
  alert: <AlertTriangle className="w-4 h-4 text-warning" />,
  block: <XCircle className="w-4 h-4 text-destructive" />,
  investigation: <Search className="w-4 h-4 text-info" />,
  resolved: <CheckCircle className="w-4 h-4 text-success" />,
};

// Tool deep-dive data
function getToolDeepDive(name: string) {
  const toolData: Record<string, { icon: React.ReactNode; eventsPerDay: string; avgLatency: string; workflowRole: string; capabilities: string[]; integrations: string[]; mitreCoverage: string[] }> = {
    'Splunk Enterprise': {
      icon: <Database className="w-4 h-4 text-primary" />,
      eventsPerDay: '2.4M', avgLatency: '< 200ms',
      workflowRole: 'Central SIEM platform for log aggregation, real-time correlation, alerting, and forensic search. Primary tool for L1 triage and L2 investigation.',
      capabilities: ['Real-time log correlation', 'Custom detection rules (SPL)', 'Dashboard & visualization', 'Automated alerting pipelines', 'Forensic timeline analysis', 'Compliance reporting'],
      integrations: ['CrowdStrike Falcon', 'Palo Alto NGFW', 'Cisco Umbrella', 'Cortex XSOAR', 'Okta', 'CyberArk'],
      mitreCoverage: ['T1078 Valid Accounts', 'T1110 Brute Force', 'T1059 Command Scripting', 'T1021 Remote Services', 'T1071 Application Layer Protocol'],
    },
    'CrowdStrike Falcon': {
      icon: <MonitorSmartphone className="w-4 h-4 text-primary" />,
      eventsPerDay: '1.8M', avgLatency: '< 50ms',
      workflowRole: 'EDR platform for endpoint detection, response, and threat hunting. Provides process-level visibility and real-time containment capabilities.',
      capabilities: ['Process tree visualization', 'Real-time endpoint isolation', 'IOC sweep across fleet', 'Behavioral detection (ML)', 'Threat graph analysis', 'Automated containment'],
      integrations: ['Splunk Enterprise', 'Cortex XSOAR', 'VirusTotal', 'MITRE ATT&CK', 'ServiceNow'],
      mitreCoverage: ['T1059.001 PowerShell', 'T1053 Scheduled Tasks', 'T1003 Credential Dumping', 'T1547 Boot Autostart', 'T1055 Process Injection'],
    },
    'Palo Alto Cortex XSOAR': {
      icon: <Zap className="w-4 h-4 text-warning" />,
      eventsPerDay: '450K', avgLatency: '< 300ms',
      workflowRole: 'SOAR platform for automated incident response playbooks, case management, and cross-tool orchestration.',
      capabilities: ['Visual playbook builder', 'Automated enrichment', 'Case management', 'War room collaboration', 'Cross-tool orchestration', 'SLA tracking'],
      integrations: ['Splunk', 'CrowdStrike', 'VirusTotal', 'Qualys', 'Okta', 'ServiceNow', 'Jira'],
      mitreCoverage: ['Automated response across all tactics', 'Playbook-driven containment', 'Enrichment for any technique'],
    },
    'Palo Alto PA-5260': {
      icon: <Wifi className="w-4 h-4 text-primary" />,
      eventsPerDay: '3.1M', avgLatency: '< 5ms',
      workflowRole: 'Next-generation firewall at network perimeter. Provides deep packet inspection, SSL decryption, URL filtering, and threat prevention.',
      capabilities: ['Deep packet inspection', 'SSL/TLS decryption', 'URL filtering', 'IPS/IDS signatures', 'DNS sinkholing', 'Zone-based segmentation'],
      integrations: ['Splunk Enterprise', 'Cortex XSOAR', 'Panorama', 'WildFire', 'AutoFocus'],
      mitreCoverage: ['T1071 App Layer Protocol', 'T1572 Protocol Tunneling', 'T1090 Proxy', 'T1567 Exfiltration Over Web'],
    },
    'Cisco Umbrella': {
      icon: <Globe className="w-4 h-4 text-info" />,
      eventsPerDay: '890K', avgLatency: '< 15ms',
      workflowRole: 'DNS-layer security providing threat blocking before connections are established. First line of defense against phishing and C2 callbacks.',
      capabilities: ['DNS-layer blocking', 'Web content filtering', 'Cloud firewall', 'Intelligent proxy', 'Roaming client protection', 'API-based threat intel'],
      integrations: ['Splunk', 'Cortex XSOAR', 'CrowdStrike', 'SecureX'],
      mitreCoverage: ['T1566 Phishing', 'T1071.001 Web Protocols', 'T1568 Dynamic Resolution', 'T1102 Web Service C2'],
    },
    'Qualys VMDR': {
      icon: <Target className="w-4 h-4 text-destructive" />,
      eventsPerDay: '120K', avgLatency: '< 500ms',
      workflowRole: 'Vulnerability management platform for continuous scanning, prioritization, and remediation tracking across all assets.',
      capabilities: ['Agent & agentless scanning', 'CVSS-based prioritization', 'Patch correlation', 'Asset inventory', 'Compliance scanning', 'Remediation tracking'],
      integrations: ['Splunk', 'ServiceNow', 'Cortex XSOAR', 'Jira', 'CMDB'],
      mitreCoverage: ['T1190 Exploit Public Apps', 'T1210 Exploitation of Remote Services', 'T1203 Exploitation for Client Execution'],
    },
    'CyberArk PAS': {
      icon: <Lock className="w-4 h-4 text-primary" />,
      eventsPerDay: '85K', avgLatency: '< 100ms',
      workflowRole: 'Privileged Access Management platform securing admin credentials, recording sessions, and enforcing least privilege.',
      capabilities: ['Credential vaulting', 'Session recording', 'Just-in-time access', 'Password rotation', 'Privileged threat analytics', 'SSH key management'],
      integrations: ['Splunk', 'Okta', 'ServiceNow', 'CrowdStrike', 'Active Directory'],
      mitreCoverage: ['T1078 Valid Accounts', 'T1098 Account Manipulation', 'T1003 OS Credential Dumping'],
    },
    'Okta': {
      icon: <Fingerprint className="w-4 h-4 text-primary" />,
      eventsPerDay: '320K', avgLatency: '< 80ms',
      workflowRole: 'Identity & Access Management platform providing SSO, MFA, and lifecycle management for all enterprise applications.',
      capabilities: ['Single sign-on (SSO)', 'Adaptive MFA', 'Lifecycle management', 'Universal Directory', 'API access management', 'Risk-based auth'],
      integrations: ['Splunk', 'CyberArk', 'CrowdStrike', 'ServiceNow', 'Cortex XSOAR', 'Azure AD'],
      mitreCoverage: ['T1078 Valid Accounts', 'T1110 Brute Force', 'T1556 Modify Auth Process', 'T1621 MFA Request Generation'],
    },
  };
  return toolData[name] || toolData['Splunk Enterprise'];
}

function getFeedDeepDive(name: string) {
  const feedData: Record<string, { description: string; breakdown: { type: string; count: number }[]; recentIOCs: { value: string; type: string; reputation: 'malicious' | 'suspicious' }[] }> = {
    'MITRE ATT&CK': {
      description: 'Curated knowledge base of adversary tactics, techniques, and procedures (TTPs) based on real-world observations.',
      breakdown: [{ type: 'Techniques', count: 624 }, { type: 'Sub-techniques', count: 423 }, { type: 'Groups', count: 143 }, { type: 'Software', count: 657 }],
      recentIOCs: [
        { value: 'APT29 — SVR (Russia)', type: 'Group', reputation: 'malicious' },
        { value: 'T1059.001 PowerShell', type: 'Technique', reputation: 'malicious' },
        { value: 'Cobalt Strike', type: 'Software', reputation: 'malicious' },
        { value: 'T1566.001 Spearphishing', type: 'Technique', reputation: 'malicious' },
      ],
    },
    'AlienVault OTX': {
      description: 'Open Threat Exchange — community-driven threat intel sharing platform with crowd-sourced IOCs.',
      breakdown: [{ type: 'IPv4', count: 3420 }, { type: 'Domains', count: 2891 }, { type: 'URLs', count: 1456 }, { type: 'File Hashes', count: 1167 }],
      recentIOCs: [
        { value: '185.220.101.34', type: 'IPv4', reputation: 'malicious' },
        { value: 'evil-finance[.]com', type: 'Domain', reputation: 'malicious' },
        { value: 'a3f2b8c1d4e5...', type: 'SHA256', reputation: 'suspicious' },
        { value: '94.232.45.78', type: 'IPv4', reputation: 'malicious' },
      ],
    },
    'VirusTotal': {
      description: 'Multi-engine file and URL analysis aggregating results from 70+ antivirus engines.',
      breakdown: [{ type: 'File Hashes', count: 1890 }, { type: 'URLs', count: 782 }, { type: 'Domains', count: 345 }, { type: 'IPs', count: 184 }],
      recentIOCs: [
        { value: 'invoice_q4_2024.xlsm', type: 'File', reputation: 'malicious' },
        { value: 'update-service[.]xyz', type: 'Domain', reputation: 'malicious' },
        { value: '7b3d9f1e2a4c...', type: 'SHA256', reputation: 'suspicious' },
        { value: 'chrome_update.exe', type: 'File', reputation: 'malicious' },
      ],
    },
    'Abuse.ch': {
      description: 'Community-driven malware and botnet tracking. Specializes in C2 infrastructure and malware distribution.',
      breakdown: [{ type: 'Malware URLs', count: 2345 }, { type: 'Botnet C2s', count: 1890 }, { type: 'SSL Certs', count: 987 }, { type: 'Payloads', count: 450 }],
      recentIOCs: [
        { value: 'emotet-c2[.]xyz', type: 'C2 Domain', reputation: 'malicious' },
        { value: '192.168.45.100', type: 'C2 IP', reputation: 'malicious' },
        { value: 'qakbot_loader.dll', type: 'Payload', reputation: 'malicious' },
        { value: 'cert:SHA1:ab12cd...', type: 'SSL Cert', reputation: 'suspicious' },
      ],
    },
    'CERT-In Advisories': {
      description: 'Indian CERT — national-level advisories on vulnerabilities and threats relevant to Indian organizations.',
      breakdown: [{ type: 'CVE Advisories', count: 45 }, { type: 'Threat Alerts', count: 23 }, { type: 'Best Practices', count: 12 }, { type: 'Incident Reports', count: 9 }],
      recentIOCs: [
        { value: 'CVE-2024-21887', type: 'CVE', reputation: 'malicious' },
        { value: 'CVE-2024-3400', type: 'CVE', reputation: 'malicious' },
        { value: 'UPI phishing campaign', type: 'Advisory', reputation: 'suspicious' },
        { value: 'RBI compliance update', type: 'Directive', reputation: 'suspicious' },
      ],
    },
    'FS-ISAC': {
      description: 'Financial Services ISAC — sector-specific threat intel for banking and financial institutions.',
      breakdown: [{ type: 'Threat Briefs', count: 178 }, { type: 'IOCs', count: 156 }, { type: 'TTPs', count: 67 }, { type: 'Advisories', count: 44 }],
      recentIOCs: [
        { value: 'banking-trojan[.]com', type: 'Domain', reputation: 'malicious' },
        { value: 'SWIFT fraud attempt', type: 'Alert', reputation: 'malicious' },
        { value: 'ATM jackpotting kit', type: 'Malware', reputation: 'malicious' },
        { value: 'FIN7 campaign update', type: 'TTP', reputation: 'suspicious' },
      ],
    },
  };
  return feedData[name] || feedData['MITRE ATT&CK'];
}

function generateIOCResults(query: string, feedName: string) {
  const q = query.trim().toLowerCase();
  if (/^\d+\.\d+/.test(q) || q.includes('185') || q.includes('ip')) {
    return [
      { indicator: '185.220.101.34', type: 'IPv4', reputation: 'malicious' as const, context: 'Known Tor exit node — credential stuffing attacks targeting financial services.', firstSeen: '2024-01-15', confidence: 95, mitreId: 'T1110' },
      { indicator: '185.220.101.42', type: 'IPv4', reputation: 'malicious' as const, context: 'Same Tor cluster. Brute force campaigns against VPN gateways.', firstSeen: '2024-01-18', confidence: 92, mitreId: 'T1110' },
      { indicator: '94.232.45.78', type: 'IPv4', reputation: 'suspicious' as const, context: 'Bulletproof hosting IP, reconnaissance scanning against APAC financial targets.', firstSeen: '2024-02-03', confidence: 78, mitreId: 'T1595' },
    ];
  }
  if (q.includes('.') || q.includes('domain') || q.includes('evil') || q.includes('phish')) {
    return [
      { indicator: 'evil-finance[.]com', type: 'Domain', reputation: 'malicious' as const, context: 'Active phishing domain mimicking Orion Financial Services.', firstSeen: '2024-03-22', confidence: 98, mitreId: 'T1566' },
      { indicator: '0rion-finance[.]com', type: 'Domain', reputation: 'malicious' as const, context: 'Typosquatting domain used in BEC campaign targeting finance dept.', firstSeen: '2024-03-20', confidence: 96, mitreId: 'T1566.002' },
      { indicator: 'update-service[.]xyz', type: 'Domain', reputation: 'suspicious' as const, context: 'Suspected C2 domain for commodity malware dropper.', firstSeen: '2024-03-01', confidence: 72, mitreId: 'T1071' },
    ];
  }
  if (q.includes('hash') || q.includes('sha') || q.includes('md5') || q.includes('file')) {
    return [
      { indicator: 'a3f2b8c1d4e5f6a7...', type: 'SHA256', reputation: 'malicious' as const, context: 'Cobalt Strike beacon payload — calls back to 94.232.45.78.', firstSeen: '2024-03-18', confidence: 99, mitreId: 'T1059.003' },
      { indicator: '7b3d9f1e2a4c5b6d...', type: 'SHA256', reputation: 'suspicious' as const, context: 'Modified PowerShell downloader, initial access broker tooling.', firstSeen: '2024-03-15', confidence: 85, mitreId: 'T1059.001' },
    ];
  }
  return [
    { indicator: q, type: 'Search Term', reputation: 'suspicious' as const, context: `No exact match in ${feedName}. Partial matches suggest monitoring.`, firstSeen: 'N/A', confidence: 45, mitreId: '' },
    { indicator: '185.220.101.34', type: 'IPv4', reputation: 'malicious' as const, context: 'Related IOC — Tor exit node used in brute force attacks.', firstSeen: '2024-01-15', confidence: 95, mitreId: 'T1110' },
  ];
}

// Simulated query results generator
function generateQueryResults(queryId: string) {
  const results: Record<string, { logs: { timestamp: string; host: string; source: string; message: string; severity: 'critical' | 'high' | 'medium' | 'low' }[]; summary: string; matchCount: number; timeRange: string }> = {
    'hunt-brute-force': {
      summary: 'Detected 3 source IPs exceeding failed authentication threshold',
      matchCount: 847,
      timeRange: 'Last 24 hours',
      logs: [
        { timestamp: '2024-03-25T14:32:18.442Z', host: 'vpn-gw-01', source: 'auth_log', message: 'Failed password for admin from 185.220.101.34 port 44821 ssh2 (attempt 142/150)', severity: 'critical' },
        { timestamp: '2024-03-25T14:32:16.118Z', host: 'vpn-gw-01', source: 'auth_log', message: 'Failed password for admin from 185.220.101.34 port 44820 ssh2 (attempt 141/150)', severity: 'critical' },
        { timestamp: '2024-03-25T14:31:55.891Z', host: 'dc-prod-01', source: 'Security', message: 'EventID 4625: Logon failure - Account: svc_backup, Source: 94.232.45.78, Reason: Bad password', severity: 'high' },
        { timestamp: '2024-03-25T14:31:42.003Z', host: 'dc-prod-01', source: 'Security', message: 'EventID 4625: Logon failure - Account: administrator, Source: 94.232.45.78, Reason: Bad password', severity: 'high' },
        { timestamp: '2024-03-25T14:30:11.556Z', host: 'exchange-01', source: 'OWA_log', message: 'HTTP 401 POST /owa/auth.owa from 103.45.67.89 - User: finance_admin@orion.com', severity: 'medium' },
        { timestamp: '2024-03-25T14:29:58.221Z', host: 'vpn-gw-01', source: 'auth_log', message: 'Failed password for root from 185.220.101.42 port 33201 ssh2 (attempt 89/150)', severity: 'critical' },
      ],
    },
    'hunt-lateral-movement': {
      summary: 'Detected rapid RDP connections from WKS-FIN-042 to 4 internal hosts within 12 minutes',
      matchCount: 23,
      timeRange: 'Last 6 hours',
      logs: [
        { timestamp: '2024-03-25T13:45:22.001Z', host: 'dc-prod-01', source: 'Security', message: 'EventID 4624: Logon Type 10 (RDP) - Account: svc_deploy, Source: 10.10.5.42 (WKS-FIN-042)', severity: 'critical' },
        { timestamp: '2024-03-25T13:42:18.332Z', host: 'srv-app-03', source: 'Security', message: 'EventID 4624: Logon Type 10 (RDP) - Account: svc_deploy, Source: 10.10.5.42 (WKS-FIN-042)', severity: 'high' },
        { timestamp: '2024-03-25T13:39:05.118Z', host: 'srv-db-01', source: 'Security', message: 'EventID 4624: Logon Type 10 (RDP) - Account: svc_deploy, Source: 10.10.5.42 (WKS-FIN-042)', severity: 'high' },
        { timestamp: '2024-03-25T13:36:44.890Z', host: 'srv-file-02', source: 'Security', message: 'EventID 4624: Logon Type 10 (RDP) - Account: svc_deploy, Source: 10.10.5.42 (WKS-FIN-042)', severity: 'high' },
        { timestamp: '2024-03-25T13:33:12.445Z', host: 'WKS-FIN-042', source: 'Sysmon', message: 'Process Create: mstsc.exe /v:srv-db-01 - User: ORION\\svc_deploy, ParentProcess: cmd.exe', severity: 'medium' },
      ],
    },
    'hunt-data-exfil': {
      summary: 'Large outbound transfers detected to cloud storage endpoints from 2 workstations',
      matchCount: 156,
      timeRange: 'Last 12 hours',
      logs: [
        { timestamp: '2024-03-25T11:22:33.001Z', host: 'proxy-01', source: 'squid_access', message: 'CONNECT drive.google.com:443 200 - WKS-FIN-042 (10.10.5.42) - bytes_out: 2.4GB in 45min', severity: 'critical' },
        { timestamp: '2024-03-25T10:45:18.556Z', host: 'fw-edge-01', source: 'traffic', message: 'ALLOW TCP 10.10.5.42 → 142.250.195.110:443 (googleapis.com) bytes=1847293440 duration=2712s', severity: 'critical' },
        { timestamp: '2024-03-25T10:12:05.221Z', host: 'proxy-01', source: 'squid_access', message: 'CONNECT dropbox.com:443 200 - WKS-HR-015 (10.10.3.15) - bytes_out: 890MB in 22min', severity: 'high' },
        { timestamp: '2024-03-25T09:58:44.112Z', host: 'dlp-01', source: 'dlp_events', message: 'DLP ALERT: Sensitive file "Q4_Financial_Report_CONFIDENTIAL.xlsx" uploaded to external cloud', severity: 'critical' },
      ],
    },
    'hunt-encoded-ps': {
      summary: 'Base64-encoded PowerShell execution detected on 2 endpoints',
      matchCount: 12,
      timeRange: 'Last 48 hours',
      logs: [
        { timestamp: '2024-03-25T08:15:33.778Z', host: 'WKS-FIN-042', source: 'Sysmon', message: 'Process Create: powershell.exe -enc SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoAZQBj... ParentProcess: WINWORD.EXE', severity: 'critical' },
        { timestamp: '2024-03-25T08:15:34.001Z', host: 'WKS-FIN-042', source: 'Sysmon', message: 'Network Connect: powershell.exe → 94.232.45.78:443 (TLS) - Decoded: IEX (New-Object Net.WebClient).DownloadString()', severity: 'critical' },
        { timestamp: '2024-03-25T07:44:12.556Z', host: 'srv-app-03', source: 'Security', message: 'EventID 4688: Process Create: powershell.exe -encodedcommand JABzAD0... User: ORION\\svc_deploy', severity: 'high' },
      ],
    },
    'hunt-dns-tunneling': {
      summary: 'High-volume DNS queries to suspicious subdomain patterns detected',
      matchCount: 4521,
      timeRange: 'Last 24 hours',
      logs: [
        { timestamp: '2024-03-25T14:28:01.112Z', host: 'dns-int-01', source: 'dns_query', message: 'Query: aGVsbG8gd29ybGQ.data.evil-finance.com TXT from 10.10.5.42 (142 queries/min)', severity: 'critical' },
        { timestamp: '2024-03-25T14:27:58.334Z', host: 'dns-int-01', source: 'dns_query', message: 'Query: dXBsb2FkIGNvbXBs.data.evil-finance.com TXT from 10.10.5.42 (142 queries/min)', severity: 'critical' },
        { timestamp: '2024-03-25T14:25:44.001Z', host: 'fw-edge-01', source: 'traffic', message: 'DNS query spike: 10.10.5.42 → dns-int-01 — 4521 queries in 24h (baseline: 120)', severity: 'high' },
        { timestamp: '2024-03-25T14:20:12.889Z', host: 'umbrella-proxy', source: 'dns_security', message: 'BLOCK: evil-finance.com categorized as "Newly Seen Domain + DGA Pattern" — Confidence: 94%', severity: 'high' },
      ],
    },
    'hunt-impossible-travel': {
      summary: 'Impossible travel detected for 1 user account across 2 locations',
      matchCount: 3,
      timeRange: 'Last 72 hours',
      logs: [
        { timestamp: '2024-03-25T13:15:00.001Z', host: 'okta-sso', source: 'okta_syslog', message: 'Login SUCCESS: user=cfo@orion.com, IP=94.232.45.78, Location=Moscow, Russia, Client=Chrome/Linux', severity: 'critical' },
        { timestamp: '2024-03-25T13:00:00.556Z', host: 'okta-sso', source: 'okta_syslog', message: 'Login SUCCESS: user=cfo@orion.com, IP=49.36.128.42, Location=Mumbai, India, Client=Edge/Windows', severity: 'high' },
        { timestamp: '2024-03-25T12:58:22.112Z', host: 'okta-sso', source: 'okta_syslog', message: 'MFA Challenge PASSED: user=cfo@orion.com — Push notification approved from Mumbai device', severity: 'medium' },
      ],
    },
    'hunt-credential-dump': {
      summary: 'LSASS memory access detected from non-standard process',
      matchCount: 5,
      timeRange: 'Last 24 hours',
      logs: [
        { timestamp: '2024-03-25T09:22:11.445Z', host: 'dc-prod-01', source: 'Sysmon', message: 'Process Access: rundll32.exe accessed lsass.exe (PID: 672) — GrantedAccess: 0x1010 (PROCESS_QUERY_LIMITED_INFORMATION|PROCESS_VM_READ)', severity: 'critical' },
        { timestamp: '2024-03-25T09:22:10.112Z', host: 'dc-prod-01', source: 'Sysmon', message: 'Process Create: rundll32.exe comsvcs.dll MiniDump 672 C:\\temp\\debug.dmp full — User: ORION\\svc_deploy', severity: 'critical' },
        { timestamp: '2024-03-25T09:22:15.778Z', host: 'dc-prod-01', source: 'CrowdStrike', message: 'HIGH SEVERITY: Credential theft — LSASS dump via comsvcs.dll MiniDump technique detected on dc-prod-01', severity: 'critical' },
      ],
    },
    'hunt-suspicious-schtask': {
      summary: 'Scheduled task created for persistence with encoded payload',
      matchCount: 2,
      timeRange: 'Last 48 hours',
      logs: [
        { timestamp: '2024-03-25T06:30:45.001Z', host: 'srv-app-03', source: 'Security', message: 'EventID 4698: Scheduled Task Created: \\Microsoft\\Windows\\Maintenance\\SystemCheck — Action: powershell.exe -enc JABz...', severity: 'critical' },
        { timestamp: '2024-03-25T06:30:44.112Z', host: 'srv-app-03', source: 'Sysmon', message: 'Process Create: schtasks.exe /create /tn "SystemCheck" /tr "powershell -enc JABz..." /sc DAILY /st 02:00 — User: ORION\\svc_deploy', severity: 'high' },
      ],
    },
  };
  return results[queryId] || {
    summary: 'Query executed — no significant anomalies detected in current time range',
    matchCount: 0,
    timeRange: 'Last 24 hours',
    logs: [
      { timestamp: new Date().toISOString(), host: 'splunk-search-head', source: 'search_audit', message: 'Search completed: 0 results matching criteria. Consider broadening time range or adjusting thresholds.', severity: 'low' as const },
    ],
  };
}

// Metric drill-down data
function getMetricDrillDown(label: string) {
  const data: Record<string, { title: string; details: { label: string; value: string; trend?: string }[]; description: string }> = {
    'EVENTS/DAY': { title: 'Event Volume Analytics', description: 'Total events ingested from all log sources across the enterprise in the last 24 hours.', details: [
      { label: 'Firewall Logs', value: '1.1M', trend: 'up' }, { label: 'EDR Telemetry', value: '680K', trend: 'up' }, { label: 'Auth Logs', value: '320K' }, { label: 'DNS Queries', value: '180K', trend: 'down' }, { label: 'Proxy Logs', value: '120K' },
    ]},
    'ALERTS/DAY': { title: 'Alert Volume Breakdown', description: 'Alerts generated by correlation rules and detection signatures.', details: [
      { label: 'Critical', value: '12', trend: 'up' }, { label: 'High', value: '45', trend: 'up' }, { label: 'Medium', value: '234' }, { label: 'Low', value: '556', trend: 'down' }, { label: 'Auto-closed', value: '412' },
    ]},
    'OPEN INVESTIGATIONS': { title: 'Active Investigations', description: 'Currently open investigation cases assigned to SOC analysts.', details: [
      { label: 'L1 Triage', value: '5' }, { label: 'L2 Deep Dive', value: '4' }, { label: 'L3 Threat Hunt', value: '2' }, { label: 'Pending Escalation', value: '1', trend: 'up' },
    ]},
    'ACTIVE THREATS': { title: 'Active Threat Actors', description: 'Confirmed or suspected threat activity currently under monitoring.', details: [
      { label: 'APT Activity', value: '1', trend: 'up' }, { label: 'Commodity Malware', value: '1' }, { label: 'Insider Threat', value: '1' },
    ]},
    'MTTD': { title: 'Mean Time to Detect', description: 'Average time from threat inception to detection across all alert categories.', details: [
      { label: 'Critical Alerts', value: '1.2 min' }, { label: 'High Alerts', value: '3.8 min' }, { label: 'Medium Alerts', value: '8.5 min' }, { label: 'Industry Avg', value: '24 min' },
    ]},
    'MTTR': { title: 'Mean Time to Respond', description: 'Average time from detection to containment/resolution.', details: [
      { label: 'Critical', value: '12 min' }, { label: 'High', value: '28 min' }, { label: 'Medium', value: '1.2 hr' }, { label: 'SLA Target', value: '45 min' },
    ]},
    'IOC FEEDS': { title: 'Threat Intelligence Feeds', description: 'Active threat intel feeds providing IOC data to detection engines.', details: [
      { label: 'MITRE ATT&CK', value: 'Active' }, { label: 'AlienVault OTX', value: 'Active' }, { label: 'VirusTotal', value: 'Active' }, { label: 'Abuse.ch', value: 'Active' }, { label: 'Total IOCs', value: '8,934' },
    ]},
    'BLOCKED IPS (24H)': { title: 'Blocked IP Addresses', description: 'IPs blocked by firewall and IPS in the last 24 hours.', details: [
      { label: 'Tor Exit Nodes', value: '423' }, { label: 'Known C2 IPs', value: '156' }, { label: 'Brute Force Sources', value: '891' }, { label: 'Geo-blocked', value: '377' },
    ]},
  };
  return data[label.toUpperCase()] || { title: label, description: 'Metric details', details: [] };
}

export function InteractiveSOCOperations() {
  const [alerts, setAlerts] = useState<SOCAlert[]>(interactiveAlerts);
  const [selectedAlert, setSelectedAlert] = useState<SOCAlert | null>(null);
  const [activeTab, setActiveTab] = useState<'alerts' | 'hunting' | 'tools'>('alerts');
  const [analystNote, setAnalystNote] = useState('');
  const [selectedQuery, setSelectedQuery] = useState<string | null>(null);
  const [pulse, setPulse] = useState(true);
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [selectedFeed, setSelectedFeed] = useState<string | null>(null);
  const [iocSearch, setIocSearch] = useState('');
  const [iocResults, setIocResults] = useState<any[] | null>(null);
  const [toolHealthRefreshing, setToolHealthRefreshing] = useState<string | null>(null);
  const [queryResults, setQueryResults] = useState<ReturnType<typeof generateQueryResults> | null>(null);
  const [queryRunning, setQueryRunning] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  React.useEffect(() => {
    const interval = setInterval(() => setPulse(p => !p), 2000);
    return () => clearInterval(interval);
  }, []);

  const updateAlertStatus = useCallback((alertId: string, newStatus: AlertStatus) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, status: newStatus } : a));
    if (selectedAlert?.id === alertId) {
      setSelectedAlert(prev => prev ? { ...prev, status: newStatus } : null);
    }
  }, [selectedAlert]);

  const addNote = useCallback((alertId: string, note: string) => {
    if (!note.trim()) return;
    const timestamp = new Date().toLocaleTimeString();
    const fullNote = `[${timestamp}] ${note}`;
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, analystNotes: [...a.analystNotes, fullNote] } : a));
    if (selectedAlert?.id === alertId) {
      setSelectedAlert(prev => prev ? { ...prev, analystNotes: [...prev.analystNotes, fullNote] } : null);
    }
    setAnalystNote('');
  }, [selectedAlert]);

  const triageStats = {
    total: alerts.length,
    new: alerts.filter(a => a.status === 'new').length,
    investigating: alerts.filter(a => a.status === 'investigating').length,
    escalated: alerts.filter(a => a.status === 'escalated').length,
    resolved: alerts.filter(a => a.status === 'resolved' || a.status === 'false_positive').length,
  };

  return (
    <div className="space-y-4 animate-fade-in h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Radar className="w-6 h-6 text-destructive" />
            <span className={cn("absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success border-2 border-background", pulse && "animate-ping")} />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Interactive SOC Operations</h2>
            <p className="text-xs text-muted-foreground">24/7 Monitoring · Orion Financial Services · Live Triage Mode</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[10px] font-mono"><Activity className="w-3 h-3 mr-1" />Shift: Alpha</Badge>
          <Badge variant="outline" className="text-[10px] font-mono"><Clock className="w-3 h-3 mr-1" />{new Date().toLocaleTimeString()}</Badge>
        </div>
      </div>

      {/* Triage Stats Bar */}
      <div className="grid grid-cols-5 gap-2 flex-shrink-0">
        <Card className="p-2.5 text-center"><div className="text-[10px] text-muted-foreground">Total</div><div className="text-lg font-bold">{triageStats.total}</div></Card>
        <Card className="p-2.5 text-center border-destructive/30 bg-destructive/5"><div className="text-[10px] text-destructive">New</div><div className="text-lg font-bold text-destructive">{triageStats.new}</div></Card>
        <Card className="p-2.5 text-center border-info/30 bg-info/5"><div className="text-[10px] text-info">Investigating</div><div className="text-lg font-bold text-info">{triageStats.investigating}</div></Card>
        <Card className="p-2.5 text-center border-amber-500/30 bg-amber-500/5"><div className="text-[10px] text-amber-400">Escalated</div><div className="text-lg font-bold text-amber-400">{triageStats.escalated}</div></Card>
        <Card className="p-2.5 text-center border-success/30 bg-success/5"><div className="text-[10px] text-success">Resolved</div><div className="text-lg font-bold text-success">{triageStats.resolved}</div></Card>
      </div>

      {/* SOC Metrics Row — Clickable */}
      <div className="grid grid-cols-4 lg:grid-cols-8 gap-2 flex-shrink-0">
        {socMetrics.map(m => (
          <Card
            key={m.label}
            onClick={() => setSelectedMetric(selectedMetric === m.label ? null : m.label)}
            className={cn(
              "p-2.5 cursor-pointer hover:ring-1 hover:ring-primary/30 transition-all",
              m.severity === 'critical' && 'border-destructive/30 bg-destructive/5',
              m.severity === 'warning' && 'border-warning/30 bg-warning/5',
              selectedMetric === m.label && 'ring-2 ring-primary/50 bg-primary/5'
            )}
          >
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{m.label}</div>
            <div className="text-lg font-bold mt-0.5">{m.value}</div>
            {m.trend && <div className={cn("text-[10px] font-medium", m.trend === 'down' ? 'text-success' : 'text-warning')}>{m.trend === 'down' ? '↓' : '↑'}</div>}
          </Card>
        ))}
      </div>

      {/* Metric Drill-Down Panel */}
      {selectedMetric && (() => {
        const drillDown = getMetricDrillDown(selectedMetric);
        return (
          <Card className="flex-shrink-0 p-4 border-primary/20 bg-primary/5 animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="text-sm font-bold flex items-center gap-2"><BarChart3 className="w-4 h-4 text-primary" />{drillDown.title}</h4>
                <p className="text-xs text-muted-foreground mt-0.5">{drillDown.description}</p>
              </div>
              <Button size="sm" variant="ghost" className="h-7" onClick={() => setSelectedMetric(null)}><X className="w-3.5 h-3.5" /></Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {drillDown.details.map((d, i) => (
                <div key={i} className="p-2.5 bg-background/60 rounded-lg border border-border/30 text-center">
                  <p className="text-[10px] text-muted-foreground">{d.label}</p>
                  <p className="text-sm font-bold mt-0.5">{d.value}</p>
                  {d.trend && <span className={cn("text-[9px]", d.trend === 'up' ? 'text-warning' : 'text-success')}>{d.trend === 'up' ? '↑' : '↓'}</span>}
                </div>
              ))}
            </div>
          </Card>
        );
      })()}

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={v => setActiveTab(v as any)} className="flex-1 flex flex-col min-h-0">
        <TabsList className="flex-shrink-0">
          <TabsTrigger value="alerts" className="gap-1.5"><Radio className="w-3.5 h-3.5" />Live Alert Feed</TabsTrigger>
          <TabsTrigger value="hunting" className="gap-1.5"><Crosshair className="w-3.5 h-3.5" />Threat Hunting</TabsTrigger>
          <TabsTrigger value="tools" className="gap-1.5"><Shield className="w-3.5 h-3.5" />Tools & Intel</TabsTrigger>
        </TabsList>

        {/* ALERTS TAB */}
        <TabsContent value="alerts" className="flex-1 min-h-0 mt-3">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
            {/* Alert List */}
            <Card className="flex flex-col">
              <CardHeader className="py-3 flex-shrink-0">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Radio className="w-4 h-4 text-destructive" />Live Event Feed
                  <span className={cn("w-2 h-2 rounded-full bg-destructive", pulse && "animate-pulse")} />
                </CardTitle>
                <CardDescription className="text-xs">Click any alert to open investigation panel</CardDescription>
              </CardHeader>
              <CardContent className="p-0 flex-1 min-h-0">
                <ScrollArea className="h-[420px]">
                  <div className="divide-y divide-border">
                    {alerts.map(alert => (
                      <button
                        key={alert.id}
                        onClick={() => setSelectedAlert(alert)}
                        className={cn(
                          "w-full text-left px-4 py-3 hover:bg-muted/30 transition-colors",
                          alert.severity === 'critical' && 'border-l-2 border-l-destructive bg-destructive/5',
                          alert.severity === 'high' && 'border-l-2 border-l-warning',
                          selectedAlert?.id === alert.id && 'bg-primary/5 ring-1 ring-primary/20',
                        )}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 shrink-0">{eventIcons[alert.type]}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge className={cn("text-[9px] px-1.5 py-0 h-4", statusColors[alert.status])}>{alert.status.replace('_', ' ')}</Badge>
                              <span className="text-[10px] font-mono text-muted-foreground">{alert.id}</span>
                            </div>
                            <p className="text-xs leading-relaxed line-clamp-2">{alert.message}</p>
                            <div className="flex items-center gap-2 mt-1.5">
                              <span className="text-[10px] text-muted-foreground font-mono">{alert.time}</span>
                              <Badge variant="outline" className="text-[9px] px-1 py-0 h-4">{alert.severity}</Badge>
                              <span className="text-[10px] text-muted-foreground">{alert.source.split('(')[0].trim()}</span>
                            </div>
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground mt-1 shrink-0" />
                        </div>
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Investigation Panel */}
            <Card className="flex flex-col">
              {selectedAlert ? (
                <>
                  <CardHeader className="py-3 flex-shrink-0 border-b border-border/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-sm flex items-center gap-2">
                          <Eye className="w-4 h-4 text-primary" />
                          Investigation: {selectedAlert.id}
                        </CardTitle>
                        <CardDescription className="text-xs mt-1">{selectedAlert.affectedAsset} · {selectedAlert.source}</CardDescription>
                      </div>
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setSelectedAlert(null)}><X className="w-4 h-4" /></Button>
                    </div>
                    {/* Triage Actions */}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <Button size="sm" variant="outline" className="h-7 text-[11px]" onClick={() => updateAlertStatus(selectedAlert.id, 'acknowledged')}>Acknowledge</Button>
                      <Button size="sm" variant="outline" className="h-7 text-[11px] text-info border-info/30" onClick={() => updateAlertStatus(selectedAlert.id, 'investigating')}>
                        <Search className="w-3 h-3 mr-1" />Investigate
                      </Button>
                      <Button size="sm" variant="outline" className="h-7 text-[11px] text-amber-400 border-amber-500/30" onClick={() => updateAlertStatus(selectedAlert.id, 'escalated')}>
                        <ArrowRight className="w-3 h-3 mr-1" />Escalate
                      </Button>
                      <Button size="sm" variant="outline" className="h-7 text-[11px] text-success border-success/30" onClick={() => updateAlertStatus(selectedAlert.id, 'resolved')}>
                        <CheckCircle className="w-3 h-3 mr-1" />Resolve
                      </Button>
                      <Button size="sm" variant="outline" className="h-7 text-[11px] text-muted-foreground" onClick={() => updateAlertStatus(selectedAlert.id, 'false_positive')}>Mark FP</Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0 flex-1 min-h-0">
                    <ScrollArea className="h-[360px]">
                      <div className="p-4 space-y-4">
                        {/* 5W1H Panel */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5"><Target className="w-3.5 h-3.5" />5W1H Investigation</h4>
                          {[
                            { label: 'WHAT', value: selectedAlert.what, color: 'text-destructive' },
                            { label: 'WHY', value: selectedAlert.why, color: 'text-warning' },
                            { label: 'WHO', value: selectedAlert.who, color: 'text-info' },
                            { label: 'WHEN', value: selectedAlert.when, color: 'text-success' },
                            { label: 'WHERE', value: selectedAlert.where, color: 'text-amber-400' },
                            { label: 'HOW', value: selectedAlert.how, color: 'text-primary' },
                          ].map(item => (
                            <div key={item.label} className="bg-muted/20 rounded-lg p-3 border border-border/30">
                              <span className={cn("text-[10px] font-bold uppercase tracking-wider", item.color)}>{item.label}</span>
                              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.value}</p>
                            </div>
                          ))}
                        </div>

                        {/* IOCs */}
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-warning" />Indicators of Compromise</h4>
                          <div className="space-y-1.5">
                            {selectedAlert.iocs.map((ioc, i) => (
                              <div key={i} className="flex items-center justify-between bg-muted/20 rounded-lg px-3 py-2 border border-border/30">
                                <div>
                                  <span className="text-[10px] text-muted-foreground">{ioc.type}</span>
                                  <p className="text-xs font-mono">{ioc.value}</p>
                                </div>
                                <Badge className={cn("text-[9px]",
                                  ioc.reputation === 'malicious' && 'bg-destructive/20 text-destructive',
                                  ioc.reputation === 'suspicious' && 'bg-warning/20 text-warning',
                                  ioc.reputation === 'clean' && 'bg-success/20 text-success',
                                  ioc.reputation === 'unknown' && 'bg-muted text-muted-foreground',
                                )}>{ioc.reputation}</Badge>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* MITRE ATT&CK */}
                        <div className="bg-primary/5 rounded-lg p-3 border border-primary/20">
                          <h4 className="text-[10px] font-bold text-primary uppercase tracking-wider">MITRE ATT&CK</h4>
                          <div className="mt-1.5 space-y-1">
                            <p className="text-xs"><span className="text-muted-foreground">Tactic:</span> {selectedAlert.mitreTactic}</p>
                            <p className="text-xs"><span className="text-muted-foreground">Technique:</span> {selectedAlert.mitreTechnique}</p>
                            <p className="text-xs font-mono"><span className="text-muted-foreground">ID:</span> {selectedAlert.mitreId}</p>
                          </div>
                        </div>

                        {/* Recommended Actions */}
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider mb-2">Recommended Actions</h4>
                          <div className="space-y-1.5">
                            {selectedAlert.recommendedActions.map((action, i) => (
                              <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                                <span className="text-primary font-bold mt-0.5">{i + 1}.</span>
                                <span>{action}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Analyst Notes */}
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5"><FileText className="w-3.5 h-3.5" />Analyst Notes</h4>
                          {selectedAlert.analystNotes.length > 0 && (
                            <div className="space-y-1 mb-2">
                              {selectedAlert.analystNotes.map((note, i) => (
                                <p key={i} className="text-xs text-muted-foreground bg-muted/20 rounded px-2 py-1 font-mono">{note}</p>
                              ))}
                            </div>
                          )}
                          <div className="flex gap-2">
                            <input
                              value={analystNote}
                              onChange={e => setAnalystNote(e.target.value)}
                              onKeyDown={e => e.key === 'Enter' && addNote(selectedAlert.id, analystNote)}
                              placeholder="Add investigation note..."
                              className="flex-1 bg-muted/30 border border-border/50 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                            <Button size="sm" className="h-7" onClick={() => addNote(selectedAlert.id, analystNote)}>Add</Button>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </CardContent>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Eye className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm font-medium">Select an alert to investigate</p>
                    <p className="text-xs mt-1">Click any alert from the feed to open the 5W1H investigation panel</p>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </TabsContent>

        {/* THREAT HUNTING TAB */}
        <TabsContent value="hunting" className="flex-1 min-h-0 mt-3">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
            {/* Query Library */}
            <Card className="flex flex-col">
              <CardHeader className="py-3 flex-shrink-0">
                <CardTitle className="text-sm flex items-center gap-2"><Crosshair className="w-4 h-4 text-primary" />Hunt Query Library</CardTitle>
                <CardDescription className="text-xs">{threatHuntQueries.length} detection queries</CardDescription>
              </CardHeader>
              <CardContent className="p-0 flex-1 min-h-0">
                <ScrollArea className="h-[420px]">
                  <div className="divide-y divide-border">
                    {threatHuntQueries.map(q => (
                      <button
                        key={q.id}
                        onClick={() => { setSelectedQuery(q.id); setQueryResults(null); }}
                        className={cn(
                          "w-full text-left px-4 py-3 hover:bg-muted/30 transition-colors",
                          selectedQuery === q.id && 'bg-primary/5 ring-1 ring-primary/20'
                        )}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-[9px] px-1 py-0 h-4">{q.language}</Badge>
                          <Badge variant="outline" className="text-[9px] px-1 py-0 h-4">{q.category.replace('_', ' ')}</Badge>
                        </div>
                        <p className="text-xs font-medium">{q.name}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{q.description}</p>
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Query Detail */}
            <Card className="lg:col-span-2 flex flex-col">
              {selectedQuery ? (() => {
                const q = threatHuntQueries.find(x => x.id === selectedQuery)!;
                return (
                  <>
                    <CardHeader className="py-3 flex-shrink-0 border-b border-border/50">
                      <CardTitle className="text-sm">{q.name}</CardTitle>
                      <CardDescription className="text-xs">{q.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 p-4 space-y-4">
                      {/* Query */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-primary" />{q.language} Query</h4>
                          <Button size="sm" variant="ghost" className="h-6 text-[10px] gap-1" onClick={() => navigator.clipboard.writeText(q.query)}>
                            <Copy className="w-3 h-3" />Copy
                          </Button>
                        </div>
                        <pre className="bg-background/80 border border-border/50 rounded-lg p-4 text-xs font-mono text-primary overflow-x-auto whitespace-pre-wrap">{q.query}</pre>
                      </div>

                      {/* MITRE Mapping */}
                      <div className="bg-primary/5 rounded-lg p-3 border border-primary/20">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-wider">MITRE ATT&CK</span>
                        <p className="text-xs mt-1">{q.mitreTechnique}</p>
                      </div>

                      {/* Expected Results */}
                      <div className="bg-muted/20 rounded-lg p-3 border border-border/30">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Expected Results</span>
                        <p className="text-xs mt-1 text-muted-foreground">{q.expectedResults}</p>
                      </div>

                      {/* Simulated Run */}
                      <Button
                        className="w-full gap-2"
                        variant={queryResults ? "secondary" : "outline"}
                        disabled={queryRunning}
                        onClick={() => {
                          setQueryRunning(true);
                          setQueryResults(null);
                          setTimeout(() => {
                            setQueryResults(generateQueryResults(q.id));
                            setQueryRunning(false);
                          }, 1500);
                        }}
                      >
                        {queryRunning ? (
                          <><RefreshCw className="w-4 h-4 animate-spin" />Executing Query...</>
                        ) : (
                          <><Play className="w-4 h-4" />Run Query (Simulated)</>
                        )}
                      </Button>

                      {/* Query Results */}
                      {queryResults && (
                        <div className="space-y-3 animate-fade-in mt-2">
                          {/* Summary */}
                          <div className="bg-primary/5 rounded-lg p-3 border border-primary/20">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Query Results</span>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-[9px] h-4">{queryResults.matchCount.toLocaleString()} matches</Badge>
                                <Badge variant="outline" className="text-[9px] h-4">{queryResults.timeRange}</Badge>
                              </div>
                            </div>
                            <p className="text-xs mt-1">{queryResults.summary}</p>
                          </div>

                          {/* Log Output */}
                          <div>
                            <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                              <Terminal className="w-3.5 h-3.5" />Raw Log Output
                            </h4>
                            <div className="bg-background/90 border border-border/50 rounded-lg overflow-hidden">
                              <ScrollArea className="max-h-[300px]">
                                <div className="divide-y divide-border/30">
                                  {queryResults.logs.map((log, i) => (
                                    <div key={i} className={cn(
                                      "px-3 py-2 font-mono text-[11px] hover:bg-muted/20 transition-colors",
                                      log.severity === 'critical' && 'border-l-2 border-l-destructive bg-destructive/5',
                                      log.severity === 'high' && 'border-l-2 border-l-warning',
                                    )}>
                                      <div className="flex items-center gap-2 mb-0.5">
                                        <span className="text-muted-foreground">{log.timestamp}</span>
                                        <Badge className={cn("text-[8px] h-3.5 px-1",
                                          log.severity === 'critical' && 'bg-destructive/20 text-destructive',
                                          log.severity === 'high' && 'bg-warning/20 text-warning',
                                          log.severity === 'medium' && 'bg-info/20 text-info',
                                          log.severity === 'low' && 'bg-muted text-muted-foreground',
                                        )}>{log.severity}</Badge>
                                        <span className="text-primary">{log.host}</span>
                                        <span className="text-muted-foreground">({log.source})</span>
                                      </div>
                                      <p className="text-foreground/80 break-all leading-relaxed">{log.message}</p>
                                    </div>
                                  ))}
                                </div>
                              </ScrollArea>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </>
                );
              })() : (
                <div className="flex-1 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Crosshair className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm font-medium">Select a hunt query</p>
                    <p className="text-xs mt-1">Browse the query library to explore detection techniques</p>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </TabsContent>

        {/* TOOLS & INTEL TAB */}
        <TabsContent value="tools" className="flex-1 min-h-0 mt-3">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
            {/* Left: Tool Stack + Threat Feeds */}
            <div className="space-y-4 flex flex-col">
              {/* SOC Tool Stack */}
              <Card className="flex flex-col flex-1">
                <CardHeader className="py-3 flex-shrink-0">
                  <CardTitle className="text-sm flex items-center gap-2"><Shield className="w-4 h-4 text-primary" />SOC Tool Stack</CardTitle>
                  <CardDescription className="text-xs">Click any tool to inspect</CardDescription>
                </CardHeader>
                <CardContent className="p-0 flex-1 min-h-0">
                  <ScrollArea className="h-[200px]">
                    <div className="divide-y divide-border">
                      {socTools.map(tool => (
                        <button
                          key={tool.name}
                          onClick={() => { setSelectedTool(tool.name); setSelectedFeed(null); }}
                          className={cn(
                            "w-full text-left px-4 py-2.5 hover:bg-muted/30 transition-colors flex items-center gap-3",
                            selectedTool === tool.name && 'bg-primary/5 ring-1 ring-primary/20'
                          )}
                        >
                          <span className="w-2 h-2 rounded-full bg-success shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium truncate">{tool.name}</p>
                            <p className="text-[10px] text-muted-foreground">{tool.role}</p>
                          </div>
                          <ChevronRight className="w-3 h-3 text-muted-foreground shrink-0" />
                        </button>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Threat Intel Feeds */}
              <Card className="flex flex-col flex-1">
                <CardHeader className="py-3 flex-shrink-0">
                  <CardTitle className="text-sm flex items-center gap-2"><Zap className="w-4 h-4 text-warning" />Threat Intel Feeds</CardTitle>
                  <CardDescription className="text-xs">Click feed to explore IOCs</CardDescription>
                </CardHeader>
                <CardContent className="p-0 flex-1 min-h-0">
                  <ScrollArea className="h-[200px]">
                    <div className="divide-y divide-border">
                      {threatFeeds.map(feed => (
                        <button
                          key={feed.name}
                          onClick={() => { setSelectedFeed(feed.name); setSelectedTool(null); }}
                          className={cn(
                            "w-full text-left px-4 py-2.5 hover:bg-muted/30 transition-colors flex items-center gap-3",
                            selectedFeed === feed.name && 'bg-warning/5 ring-1 ring-warning/20'
                          )}
                        >
                          <span className="w-2 h-2 rounded-full bg-success shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium">{feed.name}</p>
                            <p className="text-[10px] text-muted-foreground">{feed.indicators.toLocaleString()} IOCs · {feed.lastSync}</p>
                          </div>
                          <ChevronRight className="w-3 h-3 text-muted-foreground shrink-0" />
                        </button>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            {/* Right: Detail Panel */}
            <Card className="lg:col-span-2 flex flex-col">
              {selectedTool ? (() => {
                const tool = socTools.find(t => t.name === selectedTool)!;
                const toolDetails = getToolDeepDive(tool.name);
                return (
                  <>
                    <CardHeader className="py-3 flex-shrink-0 border-b border-border/50">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-sm flex items-center gap-2">
                            {toolDetails.icon}
                            {tool.name}
                            <Badge variant="outline" className="text-[9px] h-4 px-1.5">{tool.role}</Badge>
                          </CardTitle>
                          <CardDescription className="text-xs mt-0.5">{tool.details}</CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm" variant="ghost" className="h-7 text-[10px] gap-1"
                            onClick={() => {
                              setToolHealthRefreshing(tool.name);
                              setTimeout(() => setToolHealthRefreshing(null), 1500);
                            }}
                          >
                            <RefreshCw className={cn("w-3 h-3", toolHealthRefreshing === tool.name && "animate-spin")} />
                            Health Check
                          </Button>
                          <Button size="sm" variant="ghost" className="h-7 text-[10px]" onClick={() => setSelectedTool(null)}>
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 p-4 space-y-4 overflow-y-auto">
                      {/* Status & Health */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-success/10 border border-success/20 rounded-lg p-3 text-center">
                          <CheckCircle className="w-5 h-5 text-success mx-auto mb-1" />
                          <p className="text-[10px] font-bold text-success uppercase">Operational</p>
                          <p className="text-[9px] text-muted-foreground mt-0.5">99.97% uptime</p>
                        </div>
                        <div className="bg-muted/20 border border-border/30 rounded-lg p-3 text-center">
                          <BarChart3 className="w-5 h-5 text-primary mx-auto mb-1" />
                          <p className="text-xs font-bold">{toolDetails.eventsPerDay}</p>
                          <p className="text-[9px] text-muted-foreground">Events/Day</p>
                        </div>
                        <div className="bg-muted/20 border border-border/30 rounded-lg p-3 text-center">
                          <TrendingUp className="w-5 h-5 text-info mx-auto mb-1" />
                          <p className="text-xs font-bold">{toolDetails.avgLatency}</p>
                          <p className="text-[9px] text-muted-foreground">Avg Latency</p>
                        </div>
                      </div>

                      {/* SOC Workflow Role */}
                      <div className="bg-primary/5 rounded-lg p-3 border border-primary/20">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-wider">SOC Workflow Role</span>
                        <p className="text-xs mt-1.5 leading-relaxed">{toolDetails.workflowRole}</p>
                      </div>

                      {/* Key Capabilities */}
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Key Capabilities</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {toolDetails.capabilities.map((cap, i) => (
                            <div key={i} className="flex items-start gap-2 p-2 bg-muted/20 rounded-md border border-border/20">
                              <CheckCircle className="w-3 h-3 text-success mt-0.5 shrink-0" />
                              <span className="text-[11px]">{cap}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Integration Map */}
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Integrations</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {toolDetails.integrations.map((int, i) => (
                            <Badge key={i} variant="outline" className="text-[10px] py-0.5 px-2">{int}</Badge>
                          ))}
                        </div>
                      </div>

                      {/* MITRE Coverage */}
                      <div className="bg-muted/20 rounded-lg p-3 border border-border/30">
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">MITRE ATT&CK Coverage</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {toolDetails.mitreCoverage.map((m, i) => (
                            <Badge key={i} className="text-[9px] py-0.5 px-2 bg-primary/10 text-primary border-primary/20">{m}</Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </>
                );
              })() : selectedFeed ? (() => {
                const feed = threatFeeds.find(f => f.name === selectedFeed)!;
                const feedDetail = getFeedDeepDive(feed.name);
                return (
                  <>
                    <CardHeader className="py-3 flex-shrink-0 border-b border-border/50">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-sm flex items-center gap-2">
                            <Globe className="w-4 h-4 text-warning" />
                            {feed.name}
                            <Badge className="text-[9px] h-4 px-1.5 bg-success/20 text-success">Active</Badge>
                          </CardTitle>
                          <CardDescription className="text-xs mt-0.5">{feed.indicators.toLocaleString()} indicators · Last sync: {feed.lastSync}</CardDescription>
                        </div>
                        <Button size="sm" variant="ghost" className="h-7 text-[10px]" onClick={() => setSelectedFeed(null)}>
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 p-4 space-y-4 overflow-y-auto">
                      {/* IOC Search */}
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">IOC Lookup</h4>
                        <div className="flex gap-2">
                          <Input
                            placeholder="Search IP, domain, hash..."
                            value={iocSearch}
                            onChange={(e) => setIocSearch(e.target.value)}
                            className="h-8 text-xs"
                          />
                          <Button size="sm" className="h-8 gap-1 text-xs" onClick={() => {
                            if (!iocSearch.trim()) return;
                            setIocResults(generateIOCResults(iocSearch, feed.name));
                          }}>
                            <Search className="w-3 h-3" />Search
                          </Button>
                        </div>
                      </div>

                      {/* IOC Results */}
                      {iocResults && (
                        <div className="space-y-2">
                          <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            Results for "{iocSearch}" — {iocResults.length} matches
                          </h4>
                          {iocResults.map((r, i) => (
                            <div key={i} className={cn(
                              "p-3 rounded-lg border",
                              r.reputation === 'malicious' && 'border-destructive/30 bg-destructive/5',
                              r.reputation === 'suspicious' && 'border-warning/30 bg-warning/5',
                              r.reputation === 'clean' && 'border-success/30 bg-success/5'
                            )}>
                              <div className="flex items-center justify-between mb-1.5">
                                <div className="flex items-center gap-2">
                                  <Badge className={cn("text-[9px] h-4 px-1.5",
                                    r.reputation === 'malicious' && 'bg-destructive/20 text-destructive',
                                    r.reputation === 'suspicious' && 'bg-warning/20 text-warning',
                                    r.reputation === 'clean' && 'bg-success/20 text-success'
                                  )}>{r.reputation}</Badge>
                                  <span className="text-xs font-mono font-medium">{r.indicator}</span>
                                </div>
                                <Badge variant="outline" className="text-[9px] h-4 px-1">{r.type}</Badge>
                              </div>
                              <p className="text-[11px] text-muted-foreground">{r.context}</p>
                              <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground">
                                <span>First seen: {r.firstSeen}</span>
                                <span>·</span>
                                <span>Confidence: {r.confidence}%</span>
                                {r.mitreId && <><span>·</span><Badge variant="outline" className="text-[9px] px-1 h-3.5">{r.mitreId}</Badge></>}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Feed Description */}
                      <div className="bg-warning/5 rounded-lg p-3 border border-warning/20">
                        <span className="text-[10px] font-bold text-warning uppercase tracking-wider">Feed Purpose</span>
                        <p className="text-xs mt-1.5 leading-relaxed">{feedDetail.description}</p>
                      </div>

                      {/* Indicator Breakdown */}
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Indicator Breakdown</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {feedDetail.breakdown.map((b, i) => (
                            <div key={i} className="flex items-center justify-between p-2 bg-muted/20 rounded-md border border-border/20">
                              <div className="flex items-center gap-2">
                                <Hash className="w-3 h-3 text-muted-foreground" />
                                <span className="text-[11px]">{b.type}</span>
                              </div>
                              <span className="text-[11px] font-mono font-bold">{b.count.toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Recent IOCs from feed */}
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Recent High-Confidence IOCs</h4>
                        <div className="space-y-1.5">
                          {feedDetail.recentIOCs.map((ioc, i) => (
                            <div key={i} className="flex items-center justify-between px-3 py-2 bg-muted/20 rounded-md border border-border/20">
                              <div className="flex items-center gap-2">
                                <Badge className={cn("text-[8px] h-3.5 px-1",
                                  ioc.reputation === 'malicious' ? 'bg-destructive/20 text-destructive' : 'bg-warning/20 text-warning'
                                )}>{ioc.reputation}</Badge>
                                <span className="text-[11px] font-mono">{ioc.value}</span>
                              </div>
                              <span className="text-[10px] text-muted-foreground">{ioc.type}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </>
                );
              })() : (
                <div className="flex-1 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Shield className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm font-medium">Select a tool or feed</p>
                    <p className="text-xs mt-1">Click any SOC tool or threat intel feed to explore details</p>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
