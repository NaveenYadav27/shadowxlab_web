// Tool Status Grid — shows all tools with hover tooltips, health, and live metrics
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useCyberOPSState } from '../state/CyberOPSStateEngine';
import {
  Search, Shield, Workflow, Flame, AlertTriangle, Network,
  Users, Server, GitBranch, FileCheck, Activity, Gauge,
  ArrowRight
} from 'lucide-react';

const toolIcons: Record<string, typeof Search> = {
  'siem': Search, 'edr': Shield, 'soar': Workflow,
  'firewall': Flame, 'ids-ips': AlertTriangle, 'network-analyzer': Network,
  'identity-cloud': Users, 'vm-manager': Server, 'cicd': GitBranch,
  'governance-resilience': FileCheck,
};

const toolTooltips: Record<string, string> = {
  'siem': 'AGH-SIEM — Enterprise Threat Detection Engine. Ingests and correlates logs from all sources. Processes events per second (EPS) and generates alerts using 200+ detection rules mapped to MITRE ATT&CK.',
  'edr': 'AGH-EDR — Endpoint Detection & Response. Monitors 50+ endpoints for malicious behavior, file modifications, process anomalies, and lateral movement indicators.',
  'soar': 'AGH-SOAR — Security Orchestration, Automation & Response. Executes containment playbooks, enriches IOCs, and automates response workflows to reduce MTTR.',
  'firewall': 'Perimeter Gateway — Network firewall managing ingress/egress traffic. Blocks known malicious IPs, enforces network segmentation, and logs all connection attempts.',
  'ids-ips': 'Intrusion Detection & Prevention System — Inspects network traffic for attack signatures. Blocks SQL injection, XSS, and known exploit patterns in real-time.',
  'network-analyzer': 'Network Forensics — Deep packet inspection and traffic analysis. Detects DNS tunneling, data exfiltration, C2 beacons, and anomalous traffic patterns.',
  'identity-cloud': 'Identity & Cloud Risk — Unified IAM/PAM/Cloud security console. Tracks identity risk scores, dormant accounts, cloud misconfigurations, and policy drift.',
  'vm-manager': 'Infrastructure Manager — VM lifecycle management, snapshot control, resource allocation, and infrastructure health monitoring across hybrid cloud.',
  'cicd': 'CI/CD Pipeline Security — DevSecOps pipeline monitoring. Tracks SAST/DAST findings, secret leaks, container vulnerabilities, and deployment approvals.',
  'governance-resilience': 'GRC Console — Governance, Risk & Compliance. Tracks incident-to-control mapping (ISO 27001, NIST, PCI DSS), SLA breach countdowns, and operational maturity.',
};

const healthColor: Record<string, string> = {
  healthy: 'bg-success', degraded: 'bg-warning', critical: 'bg-destructive',
};

const healthTooltip: Record<string, string> = {
  healthy: 'All systems nominal. Processing within expected parameters.',
  degraded: 'Performance degradation detected. Elevated latency or partial data loss. Monitor closely.',
  critical: 'System failure or severe degradation. Immediate attention required — alerts may be missed.',
};

const metricTooltips = {
  active: 'Number of unresolved alerts currently correlated to this tool. High counts may indicate an active attack campaign or detection rule noise.',
  eps: 'Events Per Second — real-time ingestion rate. Sudden spikes may indicate a DDoS, brute force, or mass scanning activity.',
};

interface ToolStatusGridProps {
  className?: string;
  onNavigateToTool?: (toolId: string) => void;
}

export const ToolStatusGrid = ({ className, onNavigateToTool }: ToolStatusGridProps) => {
  const { state } = useCyberOPSState();

  return (
    <TooltipProvider delayDuration={200}>
    <div className={cn('space-y-3', className)}>
      <div className="flex items-center justify-between">
        <h3 className="font-display text-sm font-bold flex items-center gap-2">
          <Gauge className="w-4 h-4 text-primary" />
          Tool Command Overview
        </h3>
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
          <span>{state.tools.filter(t => t.health === 'healthy').length}/{state.tools.length} healthy</span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
        {state.tools.map(tool => {
          const Icon = toolIcons[tool.id] || Activity;
          const timeAgo = Math.round((Date.now() - tool.lastEventTime) / 1000);
          const timeLabel = timeAgo < 60 ? `${timeAgo}s ago` : `${Math.round(timeAgo / 60)}m ago`;
          const relatedAlerts = state.alerts.filter(a =>
            a.involvedTools.includes(tool.id) && a.stage !== 'resolved' && a.stage !== 'closed'
          );

          return (
            <Tooltip key={tool.id}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => onNavigateToTool?.(tool.id)}
                  className={cn(
                    'text-left p-2.5 rounded-lg border transition-all hover:bg-secondary/20 hover:scale-[1.02] hover:shadow-md group relative',
                    tool.health === 'critical' ? 'border-destructive/30 bg-destructive/5' :
                    tool.health === 'degraded' ? 'border-warning/30 bg-warning/5' :
                    'border-border/30 bg-card/40'
                  )}
                >
                  {/* Health dot with tooltip */}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className={cn('absolute top-2 right-2 w-2 h-2 rounded-full cursor-help', healthColor[tool.health])} />
                    </TooltipTrigger>
                    <TooltipContent side="left" className="text-xs max-w-[200px]">
                      <p className="font-semibold capitalize mb-0.5">{tool.health}</p>
                      <p className="text-muted-foreground">{healthTooltip[tool.health]}</p>
                    </TooltipContent>
                  </Tooltip>

                  <div className="flex items-center gap-2 mb-1.5">
                    <Icon className="w-4 h-4 text-primary" />
                    <span className="text-[11px] font-semibold">{tool.name}</span>
                  </div>

                  {/* Metrics with hover explanations */}
                  <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[9px]">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="flex justify-between cursor-help">
                          <span className="text-muted-foreground">Active:</span>
                          <span className={cn('font-mono font-bold', tool.activeAlerts > 5 ? 'text-destructive' : 'text-foreground')}>
                            {tool.activeAlerts}
                          </span>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side="top" className="text-xs max-w-[220px]">
                        {metricTooltips.active}
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="flex justify-between cursor-help">
                          <span className="text-muted-foreground">EPS:</span>
                          <span className="font-mono text-foreground">{tool.processingRate.toLocaleString()}</span>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side="top" className="text-xs max-w-[220px]">
                        {metricTooltips.eps}
                      </TooltipContent>
                    </Tooltip>
                  </div>

                  {/* Last event */}
                  <div className="mt-1.5 pt-1.5 border-t border-border/20">
                    <div className="text-[9px] text-muted-foreground truncate">{tool.lastEvent}</div>
                    <div className="text-[8px] text-muted-foreground/60 font-mono">{timeLabel}</div>
                  </div>

                  {/* Related alerts tags */}
                  {relatedAlerts.length > 0 && (
                    <div className="flex flex-wrap gap-0.5 mt-1">
                      {relatedAlerts.slice(0, 3).map(a => (
                        <Badge key={a.id} variant="outline" className={cn(
                          'text-[7px] px-1 py-0',
                          a.severity === 'critical' ? 'border-destructive/30 text-destructive' :
                          a.severity === 'high' ? 'border-amber-500/30 text-amber-400' : 'border-border/40'
                        )}>
                          {a.id}
                        </Badge>
                      ))}
                      {relatedAlerts.length > 3 && (
                        <span className="text-[7px] text-muted-foreground">+{relatedAlerts.length - 3}</span>
                      )}
                    </div>
                  )}

                  {/* Hover action */}
                  <div className="flex items-center gap-0.5 mt-1 text-[8px] text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Open Console <ArrowRight className="w-2.5 h-2.5" />
                  </div>
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="max-w-[300px] text-xs leading-relaxed">
                <p>{toolTooltips[tool.id] || `${tool.name} operational console.`}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </div>
    </TooltipProvider>
  );
};
