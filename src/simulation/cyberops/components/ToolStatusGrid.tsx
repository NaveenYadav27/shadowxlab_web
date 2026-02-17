// Tool Status Grid — shows all tools, what they're handling, health, and live metrics
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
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

const healthColor: Record<string, string> = {
  healthy: 'bg-success', degraded: 'bg-warning', critical: 'bg-destructive',
};

interface ToolStatusGridProps {
  className?: string;
  onNavigateToTool?: (toolId: string) => void;
}

export const ToolStatusGrid = ({ className, onNavigateToTool }: ToolStatusGridProps) => {
  const { state } = useCyberOPSState();

  return (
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
            <button
              key={tool.id}
              onClick={() => onNavigateToTool?.(tool.id)}
              className={cn(
                'text-left p-2.5 rounded-lg border transition-all hover:bg-secondary/20 group relative',
                tool.health === 'critical' ? 'border-destructive/30 bg-destructive/5' :
                tool.health === 'degraded' ? 'border-warning/30 bg-warning/5' :
                'border-border/30 bg-card/40'
              )}
            >
              {/* Health dot */}
              <div className={cn('absolute top-2 right-2 w-2 h-2 rounded-full', healthColor[tool.health])} />

              <div className="flex items-center gap-2 mb-1.5">
                <Icon className="w-4 h-4 text-primary" />
                <span className="text-[11px] font-semibold">{tool.name}</span>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[9px]">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Active:</span>
                  <span className={cn('font-mono font-bold', tool.activeAlerts > 5 ? 'text-destructive' : 'text-foreground')}>
                    {tool.activeAlerts}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">EPS:</span>
                  <span className="font-mono text-foreground">{tool.processingRate.toLocaleString()}</span>
                </div>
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
          );
        })}
      </div>
    </div>
  );
};
