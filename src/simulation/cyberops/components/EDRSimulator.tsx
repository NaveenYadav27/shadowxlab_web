import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Monitor, ShieldAlert, GitBranch, Wifi, WifiOff,
  AlertTriangle, Clock, ChevronRight, ChevronDown, Lock,
  Globe, History, Activity, Search, Shield, FileText, BookOpen, Filter
} from "lucide-react";
import { edrEndpoints, edrAlerts, historicalInfections, containmentHistory, suspiciousGeoLogins } from "../data/edrData";
import type { EDREndpoint, EDRProcess, EDRAlert } from "../types";
import type { HistoricalInfection, ContainmentAction, SuspiciousGeoLogin } from "../data/edrData";
import { Alert5W1HPanel } from "./Alert5W1HPanel";
import { WINDOWS_EVENT_LOGS, WINDOWS_EVENT_LOG_REFERENCE, EVENT_ID_CATEGORIES, type WindowsEventLogEntry } from "../data/windowsEventLogData";
import { LINUX_AUTH_LOGS, LINUX_AUTH_LOG_REFERENCE, LINUX_LOG_TYPE_CATEGORIES, type LinuxAuthLogEntry } from "../data/linuxAuthLogData";
import { Terminal } from "lucide-react";

const statusIcon: Record<string, { icon: typeof Monitor; color: string }> = {
  online: { icon: Wifi, color: 'text-success' },
  offline: { icon: WifiOff, color: 'text-muted-foreground' },
  isolated: { icon: Lock, color: 'text-warning' },
  compromised: { icon: ShieldAlert, color: 'text-destructive' },
};

const severityColor: Record<string, string> = {
  low: 'bg-success/20 text-success border-success/30',
  medium: 'bg-warning/20 text-warning border-warning/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  critical: 'bg-destructive/20 text-destructive border-destructive/30',
};

const geoRiskColor: Record<string, string> = {
  low: 'text-success',
  medium: 'text-warning',
  high: 'text-orange-400',
  impossible_travel: 'text-destructive',
};

// --- Process Tree Node ---
const ProcessNode = ({ process, depth = 0 }: { process: EDRProcess; depth?: number }) => {
  const [expanded, setExpanded] = useState(process.isSuspicious);
  const hasChildren = process.children && process.children.length > 0;

  return (
    <div>
      <div
        className={cn(
          "flex items-center gap-2 py-1 px-2 rounded text-xs font-mono cursor-pointer hover:bg-secondary/30 transition-colors",
          process.isSuspicious && "bg-destructive/5 border-l-2 border-destructive"
        )}
        style={{ paddingLeft: `${depth * 20 + 8}px` }}
        onClick={() => hasChildren && setExpanded(!expanded)}
      >
        {hasChildren ? (
          expanded ? <ChevronDown className="w-3 h-3 text-muted-foreground flex-shrink-0" /> : <ChevronRight className="w-3 h-3 text-muted-foreground flex-shrink-0" />
        ) : <span className="w-3" />}
        <span className={cn("font-semibold", process.isSuspicious ? "text-destructive" : "text-foreground")}>{process.name}</span>
        <span className="text-muted-foreground">PID:{process.pid}</span>
        <span className="text-muted-foreground">CPU:{process.cpu}%</span>
        <span className="text-muted-foreground">MEM:{process.memory}MB</span>
        {process.isSuspicious && (
          <div className="flex gap-1 ml-auto flex-wrap">
            {process.threatIndicators?.map((t, i) => (
              <Badge key={i} variant="outline" className="text-[9px] border-destructive/30 text-destructive">{t}</Badge>
            ))}
          </div>
        )}
      </div>
      {process.isSuspicious && process.commandLine && (
        <div className="text-[10px] text-muted-foreground font-mono bg-background/50 rounded p-1.5 mx-2 mb-1 break-all" style={{ marginLeft: `${depth * 20 + 28}px` }}>
          $ {process.commandLine}
        </div>
      )}
      {expanded && process.children?.map(child => (
        <ProcessNode key={child.pid} process={child} depth={depth + 1} />
      ))}
    </div>
  );
};

// --- Endpoint Stability Index ---
const useEndpointStability = (endpoints: EDREndpoint[]) => useMemo(() => {
  const total = endpoints.length;
  if (!total) return 0;
  const compromised = endpoints.filter(e => e.status === 'compromised').length;
  const isolated = endpoints.filter(e => e.status === 'isolated').length;
  const offline = endpoints.filter(e => e.status === 'offline').length;
  const highRisk = endpoints.filter(e => e.riskScore >= 70).length;
  const penalty = (compromised * 15) + (isolated * 8) + (offline * 3) + (highRisk * 5);
  return Math.max(0, Math.min(100, Math.round(100 - (penalty / total) * 10)));
}, [endpoints]);

// --- Device Health Score ---
const deviceHealthScore = (ep: EDREndpoint): number => {
  let score = 100;
  if (ep.status === 'compromised') score -= 50;
  if (ep.status === 'isolated') score -= 25;
  if (ep.status === 'offline') score -= 15;
  score -= Math.min(40, ep.riskScore * 0.4);
  score -= ep.alertCount * 5;
  if (ep.agentVersion < '7.2.0') score -= 10;
  return Math.max(0, Math.round(score));
};

const healthColor = (score: number) =>
  score >= 80 ? 'text-success' : score >= 50 ? 'text-warning' : 'text-destructive';

// --- NIST CSF Phase Mapping ---
const getNISTPhase = (alert: EDRAlert): { phase: string; explanation: string } => {
  const technique = alert.mitreTechnique || '';
  const type = alert.threatType.toLowerCase();
  if (type.includes('exfiltration') || technique === 'T1041') return { phase: 'Respond', explanation: 'Data exfiltration detected — active incident requiring immediate containment and response coordination. NIST Respond (RS): execute response plan, coordinate communications, and perform analysis to ensure adequate response.' };
  if (type.includes('ransomware') || technique === 'T1486') return { phase: 'Respond', explanation: 'Ransomware activity in progress — critical response phase. NIST Respond (RS): contain the impact, mitigate the incident, and communicate with stakeholders. Recovery planning must begin simultaneously.' };
  if (type.includes('credential') || technique.startsWith('T1003') || technique.startsWith('T1558')) return { phase: 'Detect', explanation: 'Credential access technique detected by EDR behavioral analysis. NIST Detect (DE): continuous monitoring identified anomalous credential access patterns. Validate detection and escalate to Respond if confirmed.' };
  if (type.includes('web shell') || technique === 'T1505.003') return { phase: 'Detect', explanation: 'Persistence mechanism detected — web shell creation identified through file integrity monitoring. NIST Detect (DE): detection processes and procedures executed successfully. Transition to Respond for containment.' };
  if (type.includes('living off the land') || technique === 'T1059.001') return { phase: 'Detect', explanation: 'LOLBin abuse detected through behavioral analysis — encoded PowerShell execution flagged. NIST Detect (DE): anomalies and events detected through continuous monitoring of endpoint telemetry.' };
  if (type.includes('policy violation') || technique === 'T1052.001') return { phase: 'Protect', explanation: 'Policy violation indicates a gap in protective controls. NIST Protect (PR): access control and data security policies should prevent unauthorized device connections. Review and strengthen DLP controls.' };
  if (type.includes('outdated') || type.includes('unauthorized')) return { phase: 'Identify', explanation: 'Asset management gap identified — outdated agent or unauthorized software. NIST Identify (ID): asset management and risk assessment functions require attention to maintain security posture.' };
  if (type.includes('suspicious email') || technique === 'T1566.001') return { phase: 'Detect', explanation: 'Phishing attempt detected and quarantined. NIST Detect (DE): email security controls successfully identified malicious content. Verify no payloads executed before quarantine.' };
  return { phase: 'Detect', explanation: 'Anomalous activity detected by EDR telemetry. NIST Detect (DE): security continuous monitoring identified this event for analyst review and triage.' };
};

// --- SANS IRP Lifecycle Mapping ---
const getSANSPhase = (alert: EDRAlert): { phase: string; explanation: string } => {
  const status = alert.status;
  const type = alert.threatType.toLowerCase();
  if (status === 'new') return { phase: 'Identification', explanation: `SANS Phase 2 — Identification: This alert has been generated but not yet triaged. Determine if "${alert.threatType}" represents a genuine security incident or a false positive. Validate IOCs, correlate with other data sources, and document initial findings.` };
  if (status === 'investigating') return { phase: 'Containment', explanation: `SANS Phase 3 — Containment: Investigation is underway for "${alert.threatType}". Short-term containment (isolate affected system) should be implemented while long-term containment strategy is developed. Preserve forensic evidence before any remediation.` };
  if (status === 'contained') return { phase: 'Eradication', explanation: `SANS Phase 4 — Eradication: The threat "${alert.threatType}" has been contained. Remove malware, close vulnerabilities exploited, and verify no persistence mechanisms remain. Scan related systems for indicators of lateral movement.` };
  if (status === 'resolved') return { phase: 'Recovery', explanation: `SANS Phase 5 — Recovery: The incident "${alert.threatType}" has been resolved. Restore affected systems to normal operation, verify system integrity, and monitor for re-infection. Update detection rules based on learned IOCs.` };
  if (type.includes('ransomware') || type.includes('exfiltration')) return { phase: 'Containment', explanation: 'SANS Phase 3 — Containment: Active destructive/exfiltration threat requires immediate short-term containment. Isolate affected endpoints, block C2 communications, and preserve evidence. Do NOT restart affected systems.' };
  return { phase: 'Identification', explanation: 'SANS Phase 2 — Identification: Validate whether this alert represents a true security incident. Correlate with SIEM events, check user activity baselines, and assess business impact before escalating.' };
};

// --- Process Context Explanations ---
const getProcessContext = (alert: EDRAlert): { what: string; whySuspicious: string; legitimate: string } | null => {
  if (!alert.processName) return null;
  const proc = alert.processName.toLowerCase();
  if (proc.includes('powershell')) return {
    what: 'PowerShell is a Windows command-line shell and scripting language built on .NET. It provides full system administration capabilities including file manipulation, registry access, network operations, and WMI queries.',
    whySuspicious: 'Encoded commands (-enc flag) hide the true intent. Spawning child processes (cmd.exe, curl.exe) and making outbound connections indicates potential C2 callback or data staging. This is a classic "Living off the Land" technique.',
    legitimate: 'Legitimate: IT automation scripts, Group Policy scripts, SCCM deployments. Malicious: Encoded payloads, downloading remote scripts (IEX), memory injection, disabling security tools. Key differentiator: check if there is an approved change ticket or scheduled task.'
  };
  if (proc.includes('svchost')) return {
    what: 'svchost.exe (Service Host) is a critical Windows system process that hosts multiple Windows services. Each instance loads one or more DLLs that implement actual service functionality. It ALWAYS runs from C:\\Windows\\System32\\.',
    whySuspicious: 'This instance runs from a Temp folder (AppData\\Local\\Temp) — legitimate svchost NEVER runs from user directories. The process name includes "_update" which is a masquerading technique. File encryption activity confirms ransomware behavior.',
    legitimate: 'Legitimate: Only runs from System32, spawned by services.exe, runs as SYSTEM/LOCAL SERVICE/NETWORK SERVICE. Malicious indicators: wrong path, wrong parent process, user-context execution, unusual resource consumption, file encryption operations.'
  };
  if (proc.includes('curl')) return {
    what: 'curl.exe is a command-line data transfer tool that supports HTTP, HTTPS, FTP, and other protocols. In Windows, it is built into System32 since Windows 10 version 1803.',
    whySuspicious: 'POST request to an uncategorized external domain with a data file (@collected_data.zip) indicates data exfiltration. The domain "update-service-cdn.xyz" uses a CDN-like name to evade casual inspection. The parent process is suspicious PowerShell.',
    legitimate: 'Legitimate: API testing, software updates, health checks by monitoring tools. Malicious indicators: uploading local files to unknown domains, execution chain from suspicious parent, large outbound data transfers, use of non-standard ports.'
  };
  if (proc.includes('apache') || proc.includes('httpd')) return {
    what: 'Apache HTTP Server (apache2/httpd) is the web server process serving HTTP/HTTPS requests. It handles incoming web traffic and executes server-side scripts (PHP, Python, etc.).',
    whySuspicious: 'A PHP file was created in the web root after SQL injection attempts — classic web shell deployment pattern. Web shells allow persistent remote access through the web server, bypassing perimeter defenses.',
    legitimate: 'Legitimate: Creating files via CMS, deployment scripts, log rotation. Malicious: Creating executable files (.php, .jsp) in web-accessible directories, especially after injection attempts. Check Apache access/error logs for the attack vector.'
  };
  if (proc.includes('lsass')) return {
    what: 'LSASS (Local Security Authority Subsystem Service) manages Windows authentication, including password validation, token generation, and Kerberos ticket granting. It stores credential material in memory.',
    whySuspicious: 'Abnormal TGS (Ticket Granting Service) request volume indicates Kerberoasting — requesting service tickets for offline cracking of service account passwords. This is a stealthy credential access technique.',
    legitimate: 'Legitimate: Normal Kerberos authentication generates TGS requests. Malicious indicators: high volume of TGS requests from a single source in short timeframe, requests for SPNs across multiple services, unusual requesting account.'
  };
  if (proc.includes('anydesk')) return {
    what: 'AnyDesk is a commercial remote desktop application that provides remote access to computers over the internet. It creates encrypted tunnels and allows full desktop control.',
    whySuspicious: 'Remote access tool installed without IT approval on a kiosk device. Kiosk devices should have locked-down configurations. Unauthorized remote access tools can be used for persistent backdoor access or data theft.',
    legitimate: 'Legitimate: IT-approved remote support, vendor access with authorization. Malicious: Unauthorized installation, especially on restricted devices. Always verify against software whitelist and change management records.'
  };
  if (proc.includes('edr-agent') || proc.includes('agent')) return {
    what: 'The EDR agent is the endpoint security software that provides behavioral detection, telemetry collection, and response capabilities. It monitors process execution, file changes, network connections, and registry modifications.',
    whySuspicious: 'The agent version is significantly outdated, reducing detection coverage for newer threat techniques. Outdated agents may miss behavioral detections, have unpatched vulnerabilities, or lack updated threat intelligence.',
    legitimate: 'Agent updates should follow IT patch management policy. Outdated agents on offline/remote devices are common but must be remediated. Verify if the device has been unreachable for updates or if updates were blocked.'
  };
  if (proc.includes('explorer')) return {
    what: 'explorer.exe is the Windows shell process providing the desktop, taskbar, and file management UI. It is the default parent process for user-launched applications.',
    whySuspicious: 'USB mass storage connection through explorer.exe violates DLP policy. USB devices can be used for data exfiltration (T1052.001) or to introduce malware. The policy violation indicates a gap in device control enforcement.',
    legitimate: 'Legitimate: Normal file browsing, application launching. In this context: verify if USB use was authorized for a specific business purpose. Check DLP logs for any files copied to the device.'
  };
  if (proc.includes('exchange') || proc.includes('msexchange')) return {
    what: 'Microsoft Exchange Server processes handle email routing, storage, and delivery. msexchange.exe manages mailbox databases, transport rules, and email security filtering.',
    whySuspicious: 'A macro-enabled document (.xlsm) was detected in email — macro-enabled files are a primary delivery mechanism for malware. The document was quarantined, but verification is needed to confirm no user opened it before quarantine.',
    legitimate: 'Legitimate: Normal email processing, spam filtering, quarantine operations. Key concern: did any recipient open the attachment before quarantine? Check email gateway logs for delivery confirmations and endpoint telemetry for file execution events.'
  };
  return {
    what: `${alert.processName} is a process detected on the endpoint. Every running program is a process with its own memory space, permissions, and resource usage.`,
    whySuspicious: `This process was flagged due to: ${alert.description}. EDR behavioral analysis identified activity patterns that deviate from the established baseline for this endpoint and user.`,
    legitimate: 'Investigate: check process hash against threat intel, verify parent process chain, review command-line arguments, and compare against known-good baseline. Consult CMDB for approved software inventory.'
  };
};

interface EDRSimulatorProps {
  defaultTab?: string;
}

export const EDRSimulator = ({ defaultTab }: EDRSimulatorProps = {}) => {
  const [selectedEndpoint, setSelectedEndpoint] = useState<EDREndpoint | null>(null);
  const [selectedAlert, setSelectedAlert] = useState<EDRAlert | null>(null);
  const [endpoints, setEndpoints] = useState(edrEndpoints);
  const [deptFilter, setDeptFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [eventIdFilter, setEventIdFilter] = useState<string>('all');
  const [showSuspiciousEvents, setShowSuspiciousEvents] = useState(false);
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);
  const [showReference, setShowReference] = useState(false);
  const [linuxLogFilter, setLinuxLogFilter] = useState<string>('all');
  const [showSuspiciousLinux, setShowSuspiciousLinux] = useState(false);
  const [expandedLinuxLog, setExpandedLinuxLog] = useState<string | null>(null);
  const [showLinuxReference, setShowLinuxReference] = useState(false);

  const stabilityIndex = useEndpointStability(endpoints);

  const filteredEventLogs = useMemo(() => {
    let result = WINDOWS_EVENT_LOGS;
    if (eventIdFilter !== 'all') result = result.filter(e => e.eventId.toString() === eventIdFilter);
    if (showSuspiciousEvents) result = result.filter(e => e.isSuspicious);
    return result;
  }, [eventIdFilter, showSuspiciousEvents]);

  const filteredLinuxLogs = useMemo(() => {
    let result = LINUX_AUTH_LOGS;
    if (linuxLogFilter !== 'all') result = result.filter(e => e.logType === linuxLogFilter);
    if (showSuspiciousLinux) result = result.filter(e => e.isSuspicious);
    return result;
  }, [linuxLogFilter, showSuspiciousLinux]);

  const handleIsolate = (endpointId: string) => {
    setEndpoints(prev => prev.map(ep =>
      ep.id === endpointId ? { ...ep, status: ep.status === 'isolated' ? 'online' : 'isolated' } : ep
    ));
  };

  const departments = useMemo(() => {
    const depts = new Set(endpoints.map(e => e.department));
    return ['all', ...Array.from(depts).sort()];
  }, [endpoints]);

  const filteredEndpoints = useMemo(() => {
    let result = endpoints;
    if (deptFilter !== 'all') result = result.filter(e => e.department === deptFilter);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(e => e.hostname.toLowerCase().includes(q) || e.user.toLowerCase().includes(q) || e.ip.includes(q));
    }
    return result;
  }, [endpoints, deptFilter, searchQuery]);

  const stats = useMemo(() => ({
    total: endpoints.length,
    online: endpoints.filter(e => e.status === 'online').length,
    compromised: endpoints.filter(e => e.status === 'compromised').length,
    isolated: endpoints.filter(e => e.status === 'isolated').length,
    offline: endpoints.filter(e => e.status === 'offline').length,
  }), [endpoints]);

  const lateralMovementEndpoints = useMemo(() => {
    const ids = new Set(historicalInfections.filter(i => i.lateralMovement).map(i => i.endpointId));
    return ids;
  }, []);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border/50 bg-secondary/10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-display font-bold text-foreground">AGH-EDR — Endpoint Detection &amp; Response Console</h2>
            <p className="text-[10px] text-muted-foreground">Apex Global Holdings • Fleet Coverage: {endpoints.length} endpoints across {departments.length - 1} departments</p>
          </div>
          <div className="flex items-center gap-3">
            <div className={cn("text-center px-3 py-1 rounded border", stabilityIndex >= 80 ? 'border-success/30 bg-success/10' : stabilityIndex >= 50 ? 'border-warning/30 bg-warning/10' : 'border-destructive/30 bg-destructive/10')}>
              <div className={cn("text-lg font-display font-bold", stabilityIndex >= 80 ? 'text-success' : stabilityIndex >= 50 ? 'text-warning' : 'text-destructive')}>{stabilityIndex}%</div>
              <div className="text-[9px] text-muted-foreground">Endpoint Stability Index</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-5 gap-2 p-3 border-b border-border/50">
        {[
          { label: 'Total Fleet', value: stats.total, color: 'text-foreground' },
          { label: 'Online', value: stats.online, color: 'text-success' },
          { label: 'Compromised', value: stats.compromised, color: 'text-destructive' },
          { label: 'Isolated', value: stats.isolated, color: 'text-warning' },
          { label: 'Offline', value: stats.offline, color: 'text-muted-foreground' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-2 border border-border/30 text-center">
            <div className={cn("text-xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-[10px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue={defaultTab || "endpoints"} className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="mx-4 mt-3 bg-secondary/30 border border-border/30 flex-shrink-0">
          <TabsTrigger value="endpoints" className="gap-1.5 text-xs"><Monitor className="w-3.5 h-3.5" />Fleet ({endpoints.length})</TabsTrigger>
          <TabsTrigger value="alerts" className="gap-1.5 text-xs"><ShieldAlert className="w-3.5 h-3.5" />Threats ({edrAlerts.length})</TabsTrigger>
          <TabsTrigger value="process-tree" className="gap-1.5 text-xs"><GitBranch className="w-3.5 h-3.5" />Process Explorer</TabsTrigger>
          <TabsTrigger value="infections" className="gap-1.5 text-xs"><AlertTriangle className="w-3.5 h-3.5" />Infection History</TabsTrigger>
          <TabsTrigger value="containment" className="gap-1.5 text-xs"><History className="w-3.5 h-3.5" />Containment Log</TabsTrigger>
          <TabsTrigger value="geo" className="gap-1.5 text-xs"><Globe className="w-3.5 h-3.5" />Geo Anomalies</TabsTrigger>
          <TabsTrigger value="event-logs" className="gap-1.5 text-xs"><FileText className="w-3.5 h-3.5" />Event Logs ({WINDOWS_EVENT_LOGS.length})</TabsTrigger>
          <TabsTrigger value="linux-logs" className="gap-1.5 text-xs"><Terminal className="w-3.5 h-3.5" />Linux Auth ({LINUX_AUTH_LOGS.length})</TabsTrigger>
        </TabsList>

        {/* ENDPOINTS TAB */}
        <TabsContent value="endpoints" className="flex-1 overflow-auto px-4 pb-4">
          {/* Section Explanation */}
          <div className="mt-3 mb-3 rounded-lg border border-border/30 bg-secondary/10 p-3">
            <div className="text-[11px] font-semibold text-foreground mb-1.5 flex items-center gap-2">
              <Monitor className="w-3.5 h-3.5 text-primary" />
              Fleet Management — Endpoint Inventory &amp; Health Monitoring
            </div>
            <div className="text-[10px] text-muted-foreground leading-relaxed mb-2">
              The Fleet view is the EDR's asset inventory — every managed endpoint across the enterprise. SOC analysts use this to assess device health, identify compromised or isolated hosts, and take containment actions. Each endpoint shows a <span className="text-primary font-medium">Health Score (H)</span> combining agent status, alert count, and patch level, alongside a <span className="text-primary font-medium">Risk Score (R)</span> based on behavioral telemetry.
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[10px]">
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-success mb-0.5">Online</div>
                <div className="text-muted-foreground">Agent connected, reporting telemetry. Normal operational state.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-destructive mb-0.5">Compromised</div>
                <div className="text-muted-foreground">Confirmed malicious activity. Requires immediate investigation and likely isolation.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-warning mb-0.5">Isolated</div>
                <div className="text-muted-foreground">Network quarantined — can't reach other hosts. Used during active incident containment.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-muted-foreground mb-0.5">Offline</div>
                <div className="text-muted-foreground">Agent not reporting. May be powered off, disconnected, or agent tampered with.</div>
              </div>
            </div>
          </div>
          {/* Filters */}
          <div className="flex items-center gap-2 mb-2">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input
                className="w-full bg-secondary/30 border border-border/30 rounded text-xs pl-7 pr-2 py-1.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
                placeholder="Search hostname, user, IP..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <select
              className="bg-secondary/30 border border-border/30 rounded text-xs px-2 py-1.5 text-foreground focus:outline-none"
              value={deptFilter}
              onChange={e => setDeptFilter(e.target.value)}
            >
              {departments.map(d => <option key={d} value={d}>{d === 'all' ? 'All Departments' : d}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            {filteredEndpoints.map(ep => {
              const StatusIcon = statusIcon[ep.status]?.icon || Monitor;
              const health = deviceHealthScore(ep);
              const hasLateral = lateralMovementEndpoints.has(ep.id);
              return (
                <div
                  key={ep.id}
                  className={cn(
                    "rounded-lg border p-2.5 cursor-pointer transition-all hover:bg-secondary/20",
                    selectedEndpoint?.id === ep.id ? "border-primary bg-primary/5" : "border-border/30",
                    ep.status === 'compromised' && "border-destructive/30"
                  )}
                  onClick={() => setSelectedEndpoint(selectedEndpoint?.id === ep.id ? null : ep)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <StatusIcon className={cn("w-4 h-4", statusIcon[ep.status]?.color)} />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm font-mono">{ep.hostname}</span>
                          {hasLateral && <Badge variant="outline" className="text-[9px] border-orange-500/30 text-orange-400">LATERAL MOVEMENT</Badge>}
                        </div>
                        <div className="text-[10px] text-muted-foreground">{ep.os} {ep.osVersion} • {ep.ip} • {ep.user} • {ep.department}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {ep.alertCount > 0 && <Badge variant="outline" className="text-[9px] border-destructive/30 text-destructive">{ep.alertCount} alerts</Badge>}
                      <div className={cn("text-[10px] font-mono", healthColor(health))}>H:{health}</div>
                      <div className={cn(
                        "text-[10px] font-mono px-1.5 py-0.5 rounded",
                        ep.riskScore >= 80 ? 'bg-destructive/20 text-destructive' :
                        ep.riskScore >= 50 ? 'bg-warning/20 text-warning' :
                        'bg-success/20 text-success'
                      )}>R:{ep.riskScore}</div>
                    </div>
                  </div>

                  {selectedEndpoint?.id === ep.id && (
                    <div className="mt-2.5 pt-2.5 border-t border-border/30">
                      <div className="grid grid-cols-4 gap-2 text-[10px] mb-2">
                        <div><span className="text-muted-foreground">Agent:</span> v{ep.agentVersion}</div>
                        <div><span className="text-muted-foreground">Last Seen:</span> {new Date(ep.lastSeen).toLocaleTimeString()}</div>
                        <div><span className="text-muted-foreground">Health:</span> <span className={healthColor(health)}>{health}/100</span></div>
                        <div><span className="text-muted-foreground">Risk:</span> {ep.riskScore}/100</div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm" variant="outline"
                          className={cn("text-[10px] h-6", ep.status === 'isolated' ? "border-success/30 text-success" : "border-destructive/30 text-destructive")}
                          onClick={(e) => { e.stopPropagation(); handleIsolate(ep.id); }}
                        >
                          <Lock className="w-3 h-3 mr-1" />
                          {ep.status === 'isolated' ? 'Release' : 'Isolate'}
                        </Button>
                        <Button size="sm" variant="outline" className="text-[10px] h-6 border-primary/30 text-primary">
                          <GitBranch className="w-3 h-3 mr-1" />Processes
                        </Button>
                        <Button size="sm" variant="outline" className="text-[10px] h-6 border-muted-foreground/30 text-muted-foreground">
                          <Activity className="w-3 h-3 mr-1" />Timeline
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* ALERTS TAB */}
        <TabsContent value="alerts" className="flex-1 overflow-auto px-4 pb-4">
          {/* EDR Context Legend */}
          <div className="mt-3 mb-3 rounded-lg border border-border/30 bg-secondary/10 p-3">
            <div className="text-[11px] font-semibold text-foreground mb-2 flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-primary" />
              EDR Alert Context — Process, Service &amp; Application Definitions
            </div>
            <div className="grid grid-cols-3 gap-3 text-[10px]">
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-primary mb-0.5">Process</div>
                <div className="text-muted-foreground">An executable running in memory (e.g., <span className="font-mono text-foreground">powershell.exe</span>). Each process has a PID, parent process, command-line args, and resource usage. Suspicious processes often have encoded commands, spawn child processes, or connect to external IPs.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-primary mb-0.5">Service</div>
                <div className="text-muted-foreground">A background process managed by the OS (e.g., <span className="font-mono text-foreground">svchost.exe</span>, <span className="font-mono text-foreground">systemd</span>). Services run without user interaction. Attackers masquerade malware as legitimate services for persistence and privilege escalation.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-primary mb-0.5">Application</div>
                <div className="text-muted-foreground">User-facing software (e.g., <span className="font-mono text-foreground">outlook.exe</span>, <span className="font-mono text-foreground">chrome.exe</span>). Applications interact with files, networks, and APIs. Compromised apps may load malicious DLLs, connect to C2 servers, or exfiltrate data through legitimate channels.</div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {edrAlerts.map(alert => {
              const isSelected = selectedAlert?.id === alert.id;
              const nistPhase = getNISTPhase(alert);
              const sansPhase = getSANSPhase(alert);
              const processContext = getProcessContext(alert);

              return (
                <div
                  key={alert.id}
                  className={cn(
                    "rounded-lg border transition-all",
                    isSelected ? "border-primary bg-primary/5" : "border-border/30 hover:bg-secondary/20"
                  )}
                >
                  {/* Alert Header — always visible */}
                  <div
                    className="p-3 cursor-pointer"
                    onClick={() => setSelectedAlert(isSelected ? null : alert)}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <Badge variant="outline" className={cn("text-[9px]", severityColor[alert.severity])}>{alert.severity.toUpperCase()}</Badge>
                          <span className="text-[10px] text-muted-foreground font-mono">{alert.id}</span>
                          <span className="text-[10px] text-muted-foreground font-mono">{alert.hostname}</span>
                          {alert.mitreTechnique && <Badge variant="outline" className="text-[9px] border-primary/30 text-primary">{alert.mitreTechnique}</Badge>}
                          <Badge variant="outline" className={cn("text-[9px]",
                            alert.status === 'new' ? 'border-destructive/30 text-destructive' :
                            alert.status === 'investigating' ? 'border-warning/30 text-warning' :
                            alert.status === 'contained' ? 'border-primary/30 text-primary' :
                            'border-success/30 text-success'
                          )}>{alert.status.toUpperCase()}</Badge>
                        </div>
                        <div className="font-medium text-sm">{alert.threatType}</div>
                        <div className="text-[10px] text-muted-foreground mt-0.5">{alert.description}</div>
                      </div>
                      <div className="flex flex-col items-end gap-1 flex-shrink-0">
                        <div className="text-[9px] text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(alert.timestamp).toLocaleTimeString()}
                        </div>
                        {isSelected ? <ChevronDown className="w-4 h-4 text-muted-foreground" /> : <ChevronRight className="w-4 h-4 text-muted-foreground" />}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Investigation Panel */}
                  {isSelected && (
                    <div className="border-t border-border/30 space-y-0" onClick={e => e.stopPropagation()}>

                      {/* Alert Forensic Details */}
                      <div className="p-3 bg-secondary/10 grid grid-cols-2 md:grid-cols-4 gap-3 text-[10px]">
                        {alert.filePath && (
                          <div>
                            <span className="text-muted-foreground block">File Path</span>
                            <span className="font-mono break-all text-foreground">{alert.filePath}</span>
                          </div>
                        )}
                        {alert.fileHash && (
                          <div>
                            <span className="text-muted-foreground block">File Hash</span>
                            <span className="font-mono text-foreground">{alert.fileHash}</span>
                          </div>
                        )}
                        {alert.processName && (
                          <div>
                            <span className="text-muted-foreground block">Process</span>
                            <span className="font-mono text-foreground">{alert.processName}</span>
                          </div>
                        )}
                        <div>
                          <span className="text-muted-foreground block">Endpoint</span>
                          <span className="font-mono text-foreground">{alert.hostname} ({alert.endpointId})</span>
                        </div>
                      </div>

                      {/* Process Context Explanation */}
                      {processContext && (
                        <div className="px-3 py-2 border-t border-border/20 bg-secondary/5">
                          <div className="flex items-center gap-2 mb-1.5">
                            <Activity className="w-3.5 h-3.5 text-primary" />
                            <span className="text-[10px] font-semibold text-primary">EDR Activity Context</span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[10px]">
                            <div className="bg-background/50 rounded p-2 border border-border/20">
                              <div className="font-semibold text-foreground mb-0.5">What is {alert.processName}?</div>
                              <div className="text-muted-foreground">{processContext.what}</div>
                            </div>
                            <div className="bg-background/50 rounded p-2 border border-border/20">
                              <div className="font-semibold text-foreground mb-0.5">Why is this suspicious?</div>
                              <div className="text-muted-foreground">{processContext.whySuspicious}</div>
                            </div>
                            <div className="bg-background/50 rounded p-2 border border-border/20">
                              <div className="font-semibold text-foreground mb-0.5">Legitimate vs. Malicious</div>
                              <div className="text-muted-foreground">{processContext.legitimate}</div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* NIST CSF & SANS IRP Lifecycle */}
                      <div className="px-3 py-2 border-t border-border/20">
                        <div className="grid grid-cols-2 gap-3">
                          {/* NIST CSF */}
                          <div className="rounded-lg border border-border/30 bg-secondary/10 p-2.5">
                            <div className="flex items-center gap-1.5 mb-2">
                              <Shield className="w-3.5 h-3.5 text-primary" />
                              <span className="text-[10px] font-semibold">NIST CSF Phase</span>
                            </div>
                            <div className="flex gap-1 mb-2">
                              {['Identify', 'Protect', 'Detect', 'Respond', 'Recover'].map(phase => (
                                <div key={phase} className={cn(
                                  "px-1.5 py-0.5 rounded text-[8px] font-medium border",
                                  nistPhase.phase === phase
                                    ? "bg-primary/15 border-primary/40 text-primary"
                                    : "bg-secondary/30 border-border/20 text-muted-foreground/50"
                                )}>
                                  {phase}
                                </div>
                              ))}
                            </div>
                            <div className="text-[10px] text-muted-foreground">{nistPhase.explanation}</div>
                          </div>

                          {/* SANS IRP */}
                          <div className="rounded-lg border border-border/30 bg-secondary/10 p-2.5">
                            <div className="flex items-center gap-1.5 mb-2">
                              <ShieldAlert className="w-3.5 h-3.5 text-primary" />
                              <span className="text-[10px] font-semibold">SANS IRP Lifecycle</span>
                            </div>
                            <div className="flex gap-1 mb-2 flex-wrap">
                              {['Preparation', 'Identification', 'Containment', 'Eradication', 'Recovery', 'Lessons Learned'].map(phase => (
                                <div key={phase} className={cn(
                                  "px-1.5 py-0.5 rounded text-[8px] font-medium border",
                                  sansPhase.phase === phase
                                    ? "bg-primary/15 border-primary/40 text-primary"
                                    : "bg-secondary/30 border-border/20 text-muted-foreground/50"
                                )}>
                                  {phase}
                                </div>
                              ))}
                            </div>
                            <div className="text-[10px] text-muted-foreground">{sansPhase.explanation}</div>
                          </div>
                        </div>
                      </div>

                      {/* 5W1H Investigation Panel */}
                      <div className="px-3 py-2 border-t border-border/20">
                        <Alert5W1HPanel
                          alertId={alert.id}
                          alert={{
                            severity: alert.severity,
                            source: 'EDR',
                            description: alert.description,
                            hostname: alert.hostname,
                            mitreTactic: alert.mitreTechnique,
                            timestamp: alert.timestamp,
                          }}
                        />
                      </div>

                      {/* Recommended Action */}
                      <div className="px-3 py-2 border-t border-border/20">
                        <div className="bg-primary/5 border border-primary/20 rounded p-2.5">
                          <div className="text-[9px] font-medium text-primary mb-0.5">Recommended Action</div>
                          <div className="text-[10px] text-muted-foreground">{alert.recommendation}</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* PROCESS TREE TAB */}
        <TabsContent value="process-tree" className="flex-1 overflow-auto px-4 pb-4">
          {/* Section Explanation */}
          <div className="mt-3 mb-3 rounded-lg border border-border/30 bg-secondary/10 p-3">
            <div className="text-[11px] font-semibold text-foreground mb-1.5 flex items-center gap-2">
              <GitBranch className="w-3.5 h-3.5 text-primary" />
              Process Explorer — Parent-Child Process Tree Analysis
            </div>
            <div className="text-[10px] text-muted-foreground leading-relaxed mb-2">
              Process trees reveal <span className="text-primary font-medium">execution chains</span> — how one process spawned another. This is critical for identifying attack patterns: a Word document spawning PowerShell (macro execution), or svchost.exe running from a temp directory (masquerading). Suspicious processes are highlighted with a <span className="text-destructive font-medium">red border</span> and show threat indicators.
            </div>
            <div className="grid grid-cols-3 gap-2 text-[10px]">
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-foreground mb-0.5">What to Look For</div>
                <div className="text-muted-foreground">Unusual parent→child chains, encoded command lines, high resource usage, processes running from temp/user directories.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-foreground mb-0.5">Key Indicators</div>
                <div className="text-muted-foreground">PID (Process ID), CPU/Memory usage, command-line arguments, and threat indicator badges on suspicious processes.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-foreground mb-0.5">SOC Action</div>
                <div className="text-muted-foreground">Click to expand child processes. Trace the execution chain to determine if the activity is legitimate automation or an attack sequence.</div>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            {endpoints.filter(ep => ep.processes.length > 0).map(ep => (
              <div key={ep.id} className="rounded-lg border border-border/30 overflow-hidden">
                <div className={cn(
                  "px-3 py-2 flex items-center justify-between border-b border-border/30",
                  ep.status === 'compromised' ? "bg-destructive/10" : "bg-secondary/20"
                )}>
                  <div className="flex items-center gap-2">
                    <Monitor className={cn("w-4 h-4", statusIcon[ep.status]?.color)} />
                    <span className="font-medium text-sm font-mono">{ep.hostname}</span>
                    <span className="text-[10px] text-muted-foreground">{ep.ip}</span>
                  </div>
                  <Badge variant="outline" className={cn("text-[9px]", ep.status === 'compromised' ? 'border-destructive/30 text-destructive' : 'border-success/30 text-success')}>{ep.status}</Badge>
                </div>
                <div className="p-2 bg-background/30">
                  {ep.processes.map(proc => (
                    <ProcessNode key={proc.pid} process={proc} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* INFECTION HISTORY TAB */}
        <TabsContent value="infections" className="flex-1 overflow-auto px-4 pb-4">
          {/* Section Explanation */}
          <div className="mt-3 mb-3 rounded-lg border border-border/30 bg-secondary/10 p-3">
            <div className="text-[11px] font-semibold text-foreground mb-1.5 flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-primary" />
              Infection History — Malware Detection &amp; Resolution Timeline
            </div>
            <div className="text-[10px] text-muted-foreground leading-relaxed mb-2">
              Historical record of all malware detections across the fleet. Each entry shows the <span className="text-primary font-medium">malware family</span>, infection vector (how it entered), affected files, and resolution status. The <span className="text-orange-400 font-medium">LATERAL</span> badge indicates the malware attempted or succeeded in spreading to other endpoints — a critical escalation trigger under SANS IRP.
            </div>
            <div className="grid grid-cols-4 gap-2 text-[10px]">
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-destructive mb-0.5">Active</div>
                <div className="text-muted-foreground">Malware still executing. Requires immediate containment.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-warning mb-0.5">Contained</div>
                <div className="text-muted-foreground">Isolated but not fully eradicated. Monitor for persistence.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-orange-400 mb-0.5">Reinfection</div>
                <div className="text-muted-foreground">Previously resolved malware returned. Indicates incomplete eradication.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-success mb-0.5">Resolved</div>
                <div className="text-muted-foreground">Fully eradicated and verified clean. Document lessons learned.</div>
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            {historicalInfections.map(inf => (
              <div key={inf.id} className="rounded-lg border border-border/30 p-2.5 bg-secondary/10">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className={cn("text-[9px]", severityColor[inf.severity])}>{inf.severity.toUpperCase()}</Badge>
                      <span className="font-medium text-sm">{inf.malwareFamily}</span>
                      {inf.lateralMovement && <Badge variant="outline" className="text-[9px] border-orange-500/30 text-orange-400">LATERAL</Badge>}
                      <Badge variant="outline" className={cn("text-[9px]",
                        inf.status === 'active' ? 'border-destructive/30 text-destructive' :
                        inf.status === 'contained' ? 'border-warning/30 text-warning' :
                        inf.status === 'reinfection' ? 'border-orange-500/30 text-orange-400' :
                        'border-success/30 text-success'
                      )}>{inf.status.toUpperCase()}</Badge>
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      {endpoints.find(e => e.id === inf.endpointId)?.hostname || inf.endpointId} • {inf.vector} • {inf.mitreTechnique}
                    </div>
                  </div>
                  <div className="text-right text-[9px] text-muted-foreground">
                    <div>Detected: {new Date(inf.detectedAt).toLocaleDateString()}</div>
                    {inf.resolvedAt && <div>Resolved: {new Date(inf.resolvedAt).toLocaleDateString()}</div>}
                  </div>
                </div>
                <div className="mt-1.5 text-[10px] text-muted-foreground">
                  Files affected: {inf.affectedFiles}
                  {inf.resolvedAt && ` • Time to contain: ${Math.round((new Date(inf.resolvedAt).getTime() - new Date(inf.detectedAt).getTime()) / 3600000)}h`}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* CONTAINMENT LOG TAB */}
        <TabsContent value="containment" className="flex-1 overflow-auto px-4 pb-4">
          {/* Section Explanation */}
          <div className="mt-3 mb-3 rounded-lg border border-border/30 bg-secondary/10 p-3">
            <div className="text-[11px] font-semibold text-foreground mb-1.5 flex items-center gap-2">
              <History className="w-3.5 h-3.5 text-primary" />
              Containment Log — Response Action Audit Trail
            </div>
            <div className="text-[10px] text-muted-foreground leading-relaxed mb-2">
              Every containment action taken on an endpoint is logged here for audit and compliance. This is the <span className="text-primary font-medium">evidence chain</span> required by NIST CSF Respond (RS) and SANS IRP Phase 3 (Containment). Actions include network isolation, process termination, hash blocking, and account disabling. The <span className="text-primary font-medium">rollback</span> badge indicates the action can be reversed.
            </div>
            <div className="grid grid-cols-3 gap-2 text-[10px]">
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-foreground mb-0.5">Why It Matters</div>
                <div className="text-muted-foreground">Regulatory frameworks (CERT-In 6h, DPDP 72h) require documented evidence of containment actions with timestamps and authorization.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-foreground mb-0.5">Action Types</div>
                <div className="text-muted-foreground">Isolate (network quarantine), Kill Process (terminate malicious execution), Block Hash (prevent re-execution), Disable Account.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-foreground mb-0.5">Result Tracking</div>
                <div className="text-muted-foreground">Success = fully executed. Partial = some targets unreachable. Failed = action blocked or endpoint offline.</div>
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            {containmentHistory.map(ca => {
              const ep = endpoints.find(e => e.id === ca.endpointId);
              return (
                <div key={ca.id} className="rounded-lg border border-border/30 p-2.5 bg-secondary/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={cn("text-[9px]",
                        ca.action === 'isolate' ? 'border-warning/30 text-warning' :
                        ca.action === 'release' ? 'border-success/30 text-success' :
                        ca.action === 'kill_process' ? 'border-destructive/30 text-destructive' :
                        ca.action === 'block_hash' ? 'border-primary/30 text-primary' :
                        ca.action === 'disable_account' ? 'border-orange-500/30 text-orange-400' :
                        'border-muted-foreground/30 text-muted-foreground'
                      )}>{ca.action.replace('_', ' ').toUpperCase()}</Badge>
                      <span className="font-mono text-xs">{ep?.hostname || ca.endpointId}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={cn("text-[9px]", ca.result === 'success' ? 'border-success/30 text-success' : ca.result === 'partial' ? 'border-warning/30 text-warning' : 'border-destructive/30 text-destructive')}>{ca.result}</Badge>
                      {ca.rollbackAvailable && <Badge variant="outline" className="text-[9px] border-primary/30 text-primary">rollback</Badge>}
                    </div>
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-1">{ca.reason}</div>
                  <div className="text-[9px] text-muted-foreground mt-1">
                    by {ca.performedBy} • {new Date(ca.performedAt).toLocaleString()}
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* GEO ANOMALIES TAB */}
        <TabsContent value="geo" className="flex-1 overflow-auto px-4 pb-4">
          {/* Section Explanation */}
          <div className="mt-3 mb-3 rounded-lg border border-border/30 bg-secondary/10 p-3">
            <div className="text-[11px] font-semibold text-foreground mb-1.5 flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-primary" />
              Geo Anomalies — Location-Based Login Risk Detection
            </div>
            <div className="text-[10px] text-muted-foreground leading-relaxed mb-2">
              Detects logins from unexpected geographic locations by comparing against each user's baseline. The <span className="text-destructive font-medium">IMPOSSIBLE TRAVEL</span> flag triggers when a user logs in from two locations too far apart to have physically traveled between in the time window — a strong indicator of credential compromise or session hijacking.
            </div>
            <div className="grid grid-cols-4 gap-2 text-[10px]">
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-success mb-0.5">Low Risk</div>
                <div className="text-muted-foreground">Login from known location, within normal patterns.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-warning mb-0.5">Medium Risk</div>
                <div className="text-muted-foreground">Unusual location but plausible (travel, VPN). Verify with user.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-orange-400 mb-0.5">High Risk</div>
                <div className="text-muted-foreground">Login from high-risk region or first-time country. Escalate for verification.</div>
              </div>
              <div className="bg-background/50 rounded p-2 border border-border/20">
                <div className="font-semibold text-destructive mb-0.5">Impossible Travel</div>
                <div className="text-muted-foreground">Physically impossible location change. Assume credential compromise — force password reset + MFA re-enrollment.</div>
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            {suspiciousGeoLogins.map((geo, i) => {
              const ep = endpoints.find(e => e.id === geo.endpointId);
              return (
                <div key={i} className="rounded-lg border border-border/30 p-2.5 bg-secondary/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Globe className={cn("w-4 h-4", geoRiskColor[geo.riskLevel])} />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{geo.user}</span>
                          <Badge variant="outline" className={cn("text-[9px]",
                            geo.riskLevel === 'impossible_travel' ? 'border-destructive/30 text-destructive' :
                            geo.riskLevel === 'high' ? 'border-orange-500/30 text-orange-400' :
                            geo.riskLevel === 'medium' ? 'border-warning/30 text-warning' :
                            'border-success/30 text-success'
                          )}>{geo.riskLevel === 'impossible_travel' ? 'IMPOSSIBLE TRAVEL' : geo.riskLevel.toUpperCase()}</Badge>
                        </div>
                        <div className="text-[10px] text-muted-foreground">{ep?.hostname} • {geo.sourceIP}</div>
                      </div>
                    </div>
                    <div className="text-right text-[10px] text-muted-foreground">
                      {new Date(geo.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <div className="mt-1.5 grid grid-cols-2 gap-2 text-[10px]">
                    <div><span className="text-muted-foreground">Login from:</span> <span className="text-foreground">{geo.city}, {geo.country}</span></div>
                    <div><span className="text-muted-foreground">Normal location:</span> <span className="text-foreground">{geo.normalLocation}</span></div>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* EVENT LOGS TAB */}
        <TabsContent value="event-logs" className="flex-1 overflow-auto px-4 pb-4">
          {/* Reference Panel Toggle */}
          <div className="mt-3 mb-3">
            <button onClick={() => setShowReference(!showReference)} className={cn("flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border transition-all w-full", showReference ? "bg-primary/10 border-primary/30 text-primary" : "bg-secondary/20 border-border/30 text-muted-foreground hover:text-foreground")}>
              <BookOpen className="w-3.5 h-3.5" />
              Windows Event ID Reference Guide — {showReference ? 'Click to collapse' : 'Click to expand'}
            </button>
            {showReference && (
              <div className="mt-2 space-y-2">
                {WINDOWS_EVENT_LOG_REFERENCE.map(ref => (
                  <div key={ref.eventId} className="p-3 rounded-lg bg-secondary/20 border border-border/30">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">{ref.eventId}</span>
                        <span className="text-xs font-semibold text-foreground">{ref.name}</span>
                      </div>
                      <Badge variant="outline" className="text-[9px]">{ref.category}</Badge>
                    </div>
                    <p className="text-[10px] text-muted-foreground leading-relaxed mb-1">{ref.socRelevance}</p>
                    <div className="text-[9px] font-mono text-primary/70">MITRE: {ref.mitre}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <div className="flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-muted-foreground" />
              <select className="bg-secondary/30 border border-border/30 rounded text-xs px-2 py-1.5 text-foreground focus:outline-none" value={eventIdFilter} onChange={e => setEventIdFilter(e.target.value)}>
                {EVENT_ID_CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>
            <button onClick={() => setShowSuspiciousEvents(!showSuspiciousEvents)} className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all", showSuspiciousEvents ? "bg-destructive/10 text-destructive border-destructive/30" : "text-muted-foreground border-border/30 hover:text-foreground")}>
              <AlertTriangle className="w-3.5 h-3.5" />
              {showSuspiciousEvents ? 'Suspicious Only' : 'All Events'}
            </button>
            <span className="text-[10px] text-muted-foreground ml-auto">{filteredEventLogs.length} events shown • Source: APEX-DC-01 Security Log</span>
          </div>

          {/* Event Log Entries */}
          <div className="space-y-2">
            {filteredEventLogs.map(evt => {
              const isExpanded = expandedEvent === evt.id;
              const severityStyles: Record<string, string> = {
                info: 'border-border/30 bg-card/50',
                warning: 'border-warning/30 bg-warning/5',
                error: 'border-orange-500/30 bg-orange-500/5',
                critical: 'border-destructive/30 bg-destructive/5',
              };
              const eventIdColor: Record<number, string> = {
                4624: 'bg-success/10 text-success border-success/30',
                4625: 'bg-destructive/10 text-destructive border-destructive/30',
                4688: 'bg-primary/10 text-primary border-primary/30',
                4720: 'bg-warning/10 text-warning border-warning/30',
                4732: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
              };

              return (
                <div key={evt.id} className={cn("rounded-lg border transition-all cursor-pointer", severityStyles[evt.severity])} onClick={() => setExpandedEvent(isExpanded ? null : evt.id)}>
                  <div className="p-3">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        {evt.isSuspicious && <AlertTriangle className="w-3.5 h-3.5 text-destructive flex-shrink-0" />}
                        <span className={cn("text-[10px] font-mono font-bold px-2 py-0.5 rounded border", eventIdColor[evt.eventId] || 'bg-secondary/30 text-foreground border-border/30')}>{evt.eventId}</span>
                        <span className="text-xs font-semibold text-foreground">{evt.eventName}</span>
                        <span className="text-[10px] text-muted-foreground">on {evt.hostname}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-muted-foreground">{evt.timestamp}</span>
                        {isExpanded ? <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" /> : <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />}
                      </div>
                    </div>
                    <div className="text-[10px] text-muted-foreground">{evt.description}</div>
                    {evt.isSuspicious && !isExpanded && (
                      <div className="mt-1 text-[10px] text-destructive font-medium">⚠ Click to investigate — suspicious indicator detected</div>
                    )}
                  </div>

                  {isExpanded && (
                    <div className="border-t border-border/30 p-3 space-y-3">
                      {/* Raw Log */}
                      <div>
                        <div className="text-[10px] font-semibold text-foreground mb-1">📋 Raw Event Log</div>
                        <pre className="text-[9px] font-mono text-muted-foreground bg-background/80 rounded p-2 overflow-x-auto whitespace-pre-wrap border border-border/20">{evt.rawLog}</pre>
                      </div>

                      {/* Parsed Details */}
                      <div>
                        <div className="text-[10px] font-semibold text-foreground mb-1">🔍 Parsed Fields</div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {Object.entries(evt.details).map(([key, value]) => (
                            <div key={key} className="text-[10px] bg-secondary/20 rounded p-1.5 border border-border/20">
                              <span className="text-muted-foreground">{key}: </span>
                              <span className={cn("font-medium", value.includes('SUSPICIOUS') || value.includes('COMPROMISED') || value.includes('BACKDOOR') || value.includes('TOR') ? 'text-destructive' : 'text-foreground')}>{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* SOC Relevance */}
                      <div className="p-2 rounded bg-primary/5 border border-primary/20">
                        <div className="text-[10px] font-semibold text-primary mb-0.5">🎯 SOC Relevance</div>
                        <div className="text-[10px] text-muted-foreground leading-relaxed">{evt.socRelevance}</div>
                      </div>

                      {/* Suspicious Indicator */}
                      {evt.isSuspicious && evt.suspiciousReason && (
                        <div className="p-2 rounded bg-destructive/5 border border-destructive/20">
                          <div className="text-[10px] font-semibold text-destructive mb-0.5">⚠ SUSPICIOUS INDICATOR</div>
                          <div className="text-[10px] text-muted-foreground leading-relaxed">{evt.suspiciousReason}</div>
                        </div>
                      )}

                      {/* MITRE Mapping */}
                      {evt.mitreMapping && (
                        <div className="text-[10px] font-mono text-primary/70 bg-primary/5 rounded px-2 py-1 border border-primary/10">
                          MITRE ATT&CK: {evt.mitreMapping}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>
        {/* LINUX AUTH LOGS TAB */}
        <TabsContent value="linux-logs" className="flex-1 overflow-auto px-4 pb-4">
          {/* Reference Panel */}
          <div className="mt-3 mb-3">
            <button onClick={() => setShowLinuxReference(!showLinuxReference)} className={cn("flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border transition-all w-full", showLinuxReference ? "bg-primary/10 border-primary/30 text-primary" : "bg-secondary/20 border-border/30 text-muted-foreground hover:text-foreground")}>
              <BookOpen className="w-3.5 h-3.5" />
              Linux Auth Log Reference Guide — {showLinuxReference ? 'Click to collapse' : 'Click to expand'}
            </button>
            {showLinuxReference && (
              <div className="mt-2 space-y-2">
                {LINUX_AUTH_LOG_REFERENCE.map(ref => (
                  <div key={ref.logType} className="p-3 rounded-lg bg-secondary/20 border border-border/30">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">{ref.logType}</span>
                        <span className="text-xs font-semibold text-foreground">{ref.name}</span>
                      </div>
                      <Badge variant="outline" className="text-[9px] font-mono">{ref.file}</Badge>
                    </div>
                    <p className="text-[10px] text-muted-foreground leading-relaxed mb-1">{ref.socRelevance}</p>
                    <div className="text-[9px] font-mono text-primary/70">MITRE: {ref.mitre}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <div className="flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-muted-foreground" />
              <select className="bg-secondary/30 border border-border/30 rounded text-xs px-2 py-1.5 text-foreground focus:outline-none" value={linuxLogFilter} onChange={e => setLinuxLogFilter(e.target.value)}>
                {LINUX_LOG_TYPE_CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>
            <button onClick={() => setShowSuspiciousLinux(!showSuspiciousLinux)} className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all", showSuspiciousLinux ? "bg-destructive/10 text-destructive border-destructive/30" : "text-muted-foreground border-border/30 hover:text-foreground")}>
              <AlertTriangle className="w-3.5 h-3.5" />
              {showSuspiciousLinux ? 'Suspicious Only' : 'All Events'}
            </button>
            <span className="text-[10px] text-muted-foreground ml-auto">{filteredLinuxLogs.length} entries shown • Source: /var/log/auth.log</span>
          </div>

          {/* Attack Chain Summary */}
          <div className="mb-3 rounded-lg border border-destructive/20 bg-destructive/5 p-3">
            <div className="text-[11px] font-semibold text-destructive mb-1.5 flex items-center gap-2">
              <ShieldAlert className="w-3.5 h-3.5" />
              🔗 Attack Chain Detected — db-prod-02 Full Compromise Timeline
            </div>
            <div className="grid grid-cols-5 gap-1.5 text-[9px]">
              {[
                { time: '02:34', label: 'Brute Force', desc: 'SSH brute force from Tor exit node' },
                { time: '03:15', label: 'Web Shell', desc: 'www-data sudo attempt (RCE)' },
                { time: '03:22', label: 'SSH Key Plant', desc: 'Unauthorized key on postgres' },
                { time: '03:25', label: 'Backdoor Account', desc: '"sysupdate" user created' },
                { time: '03:31', label: 'Full Root', desc: 'NOPASSWD sudo + cron persistence' },
              ].map((step, i) => (
                <div key={i} className="bg-background/60 rounded p-1.5 border border-destructive/10 text-center">
                  <div className="font-mono text-destructive font-bold">{step.time}</div>
                  <div className="font-semibold text-foreground">{step.label}</div>
                  <div className="text-muted-foreground">{step.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Log Entries */}
          <div className="space-y-2">
            {filteredLinuxLogs.map(log => {
              const isExpanded = expandedLinuxLog === log.id;
              const severityStyles: Record<string, string> = {
                info: 'border-border/30 bg-card/50',
                warning: 'border-warning/30 bg-warning/5',
                error: 'border-orange-500/30 bg-orange-500/5',
                critical: 'border-destructive/30 bg-destructive/5',
              };
              const logTypeColor: Record<string, string> = {
                auth_success: 'bg-success/10 text-success border-success/30',
                auth_failure: 'bg-destructive/10 text-destructive border-destructive/30',
                sudo: 'bg-primary/10 text-primary border-primary/30',
                ssh_key: 'bg-warning/10 text-warning border-warning/30',
                account_change: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
                privilege_escalation: 'bg-destructive/10 text-destructive border-destructive/30',
                session: 'bg-secondary/30 text-muted-foreground border-border/30',
                pam: 'bg-secondary/30 text-muted-foreground border-border/30',
              };

              return (
                <div key={log.id} className={cn("rounded-lg border transition-all cursor-pointer", severityStyles[log.severity])} onClick={() => setExpandedLinuxLog(isExpanded ? null : log.id)}>
                  <div className="p-3">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        {log.isSuspicious && <AlertTriangle className="w-3.5 h-3.5 text-destructive flex-shrink-0" />}
                        <span className={cn("text-[10px] font-mono font-bold px-2 py-0.5 rounded border", logTypeColor[log.logType] || 'bg-secondary/30 text-foreground border-border/30')}>{log.logType.replace('_', ' ')}</span>
                        <span className="text-xs font-semibold text-foreground">{log.service}[{log.pid}]</span>
                        <span className="text-[10px] text-muted-foreground">on {log.hostname}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-muted-foreground">{log.timestamp}</span>
                        {isExpanded ? <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" /> : <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />}
                      </div>
                    </div>
                    <div className="text-[10px] text-muted-foreground font-mono">{log.message}</div>
                    {log.isSuspicious && !isExpanded && (
                      <div className="mt-1 text-[10px] text-destructive font-medium">⚠ Click to investigate — suspicious indicator detected</div>
                    )}
                  </div>

                  {isExpanded && (
                    <div className="border-t border-border/30 p-3 space-y-3">
                      {/* Raw Log */}
                      <div>
                        <div className="text-[10px] font-semibold text-foreground mb-1">📋 Raw Auth Log Entry</div>
                        <pre className="text-[9px] font-mono text-muted-foreground bg-background/80 rounded p-2 overflow-x-auto whitespace-pre-wrap border border-border/20">{log.rawLog}</pre>
                      </div>

                      {/* Parsed Details */}
                      <div>
                        <div className="text-[10px] font-semibold text-foreground mb-1">🔍 Parsed Fields</div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {Object.entries(log.details).map(([key, value]) => (
                            <div key={key} className="text-[10px] bg-secondary/20 rounded p-1.5 border border-border/20">
                              <span className="text-muted-foreground">{key}: </span>
                              <span className={cn("font-medium", value.includes('SUSPICIOUS') || value.includes('BACKDOOR') || value.includes('UNAUTHORIZED') || value.includes('WEB SHELL') || value.includes('DENIED') || value.includes('MAXIMUM') ? 'text-destructive' : 'text-foreground')}>{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* SOC Relevance */}
                      <div className="p-2 rounded bg-primary/5 border border-primary/20">
                        <div className="text-[10px] font-semibold text-primary mb-0.5">🎯 SOC Relevance</div>
                        <div className="text-[10px] text-muted-foreground leading-relaxed">{log.socRelevance}</div>
                      </div>

                      {/* Suspicious Indicator */}
                      {log.isSuspicious && log.suspiciousReason && (
                        <div className="p-2 rounded bg-destructive/5 border border-destructive/20">
                          <div className="text-[10px] font-semibold text-destructive mb-0.5">⚠ SUSPICIOUS INDICATOR</div>
                          <div className="text-[10px] text-muted-foreground leading-relaxed">{log.suspiciousReason}</div>
                        </div>
                      )}

                      {/* MITRE Mapping */}
                      {log.mitreMapping && (
                        <div className="text-[10px] font-mono text-primary/70 bg-primary/5 rounded px-2 py-1 border border-primary/10">
                          MITRE ATT&CK: {log.mitreMapping}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
