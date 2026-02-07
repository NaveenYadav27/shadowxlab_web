// SHADOWXLAB - SOC View Panel
// Displays the "SOC VIEW" for any lab, showing what the SOC sees

import React from 'react';
import { cn } from '@/lib/utils';
import { 
  Eye, AlertTriangle, Shield, Activity, Clock, 
  Users, ChevronRight, ExternalLink, Database,
  Network, Terminal, FileText, TrendingUp
} from 'lucide-react';
import { 
  SOCViewContext, 
  SOCObservableEvent, 
  SOCToolType, 
  EscalationTrigger,
  SOC_TOOLS 
} from './types';

// ============================================================================
// SOC VIEW PANEL - Shows what the SOC sees for any activity
// ============================================================================
interface SOCViewPanelProps {
  context: SOCViewContext;
  isExpanded?: boolean;
  onToggle?: () => void;
  className?: string;
}

export const SOCViewPanel: React.FC<SOCViewPanelProps> = ({
  context,
  isExpanded = false,
  onToggle,
  className
}) => {
  const getToolInfo = (toolId: SOCToolType) => {
    return SOC_TOOLS.find(t => t.id === toolId);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-destructive bg-destructive/10 border-destructive/30';
      case 'high': return 'text-warning bg-warning/10 border-warning/30';
      case 'medium': return 'text-info bg-info/10 border-info/30';
      case 'low': return 'text-muted-foreground bg-secondary/30 border-border/30';
      default: return 'text-foreground bg-secondary/30 border-border/30';
    }
  };

  const getToolIcon = (toolId: SOCToolType) => {
    switch (toolId) {
      case 'siem': return Database;
      case 'edr': return Shield;
      case 'ndr': return Network;
      case 'soar': return Activity;
      case 'asset_mgmt': return FileText;
      case 'threat_intel': return Eye;
      case 'compliance': return TrendingUp;
      default: return Terminal;
    }
  };

  return (
    <div className={cn(
      "border rounded-xl overflow-hidden transition-all",
      "bg-gradient-to-br from-primary/5 to-transparent",
      "border-primary/30",
      className
    )}>
      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 hover:bg-primary/5 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <Eye className="w-5 h-5 text-primary" />
          </div>
          <div className="text-left">
            <h3 className="font-display font-semibold text-primary">SOC VIEW</h3>
            <p className="text-xs text-muted-foreground">What the Security Operations Center sees</p>
          </div>
        </div>
        <ChevronRight className={cn(
          "w-5 h-5 text-muted-foreground transition-transform",
          isExpanded && "rotate-90"
        )} />
      </button>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-4 pb-4 space-y-4">
          {/* Observable Events */}
          {context.observableEvents.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-semibold flex items-center gap-2">
                <Activity className="w-4 h-4 text-primary" />
                Observable Events
              </h4>
              <div className="space-y-2">
                {context.observableEvents.slice(0, 5).map((event, idx) => (
                  <EventCard key={idx} event={event} />
                ))}
              </div>
            </div>
          )}

          {/* Detecting Tools */}
          {context.detectingTools.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-semibold flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                Detecting Tools
              </h4>
              <div className="flex flex-wrap gap-2">
                {context.detectingTools.map(toolId => {
                  const tool = getToolInfo(toolId);
                  const Icon = getToolIcon(toolId);
                  return (
                    <div
                      key={toolId}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50 border border-border/50"
                    >
                      <Icon className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">{tool?.name || toolId}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Significance */}
          {context.significance && (
            <div className="space-y-2">
              <h4 className="text-sm font-semibold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-warning" />
                Why It Matters
              </h4>
              <p className="text-sm text-muted-foreground bg-secondary/30 p-3 rounded-lg border border-border/50">
                {context.significance}
              </p>
            </div>
          )}

          {/* Analyst Actions */}
          {context.analystActions.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-semibold flex items-center gap-2">
                <Users className="w-4 h-4 text-info" />
                Analyst Actions
              </h4>
              <div className="space-y-1">
                {context.analystActions.map((action, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="text-primary font-mono">{idx + 1}.</span>
                    <span>{action}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Escalation Triggers */}
          {context.escalationTriggers.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-semibold flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-destructive" />
                Escalation Triggers
              </h4>
              <div className="space-y-2">
                {context.escalationTriggers.map((trigger, idx) => (
                  <EscalationCard key={idx} trigger={trigger} />
                ))}
              </div>
            </div>
          )}

          {/* MITRE ATT&CK Mapping */}
          {context.mitreMapping && (
            <div className="space-y-2">
              <h4 className="text-sm font-semibold flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-primary" />
                MITRE ATT&CK
              </h4>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10 border border-primary/30">
                <div className="text-xs font-mono text-primary bg-primary/20 px-2 py-1 rounded">
                  {context.mitreMapping.techniqueId}
                </div>
                <div>
                  <div className="text-sm font-medium">{context.mitreMapping.technique}</div>
                  <div className="text-xs text-muted-foreground">{context.mitreMapping.tactic}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// EVENT CARD - Individual observable event display
// ============================================================================
interface EventCardProps {
  event: SOCObservableEvent;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-l-destructive bg-destructive/5';
      case 'high': return 'border-l-warning bg-warning/5';
      case 'medium': return 'border-l-info bg-info/5';
      case 'low': return 'border-l-muted-foreground bg-secondary/30';
      default: return 'border-l-border bg-secondary/20';
    }
  };

  return (
    <div className={cn(
      "p-3 rounded-lg border-l-4 border border-border/50",
      getSeverityColor(event.severity)
    )}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono text-muted-foreground">{event.source}</span>
            <span className="text-xs text-muted-foreground">→</span>
            <span className="text-xs font-mono text-primary">{event.tool}</span>
          </div>
          <div className="text-sm font-medium">{event.eventType}</div>
          <div className="text-xs text-muted-foreground mt-1">{event.description}</div>
        </div>
        <div className={cn(
          "text-xs px-2 py-1 rounded capitalize",
          event.severity === 'critical' && "bg-destructive/20 text-destructive",
          event.severity === 'high' && "bg-warning/20 text-warning",
          event.severity === 'medium' && "bg-info/20 text-info",
          event.severity === 'low' && "bg-secondary text-muted-foreground"
        )}>
          {event.severity}
        </div>
      </div>
      
      {/* Raw Log Preview */}
      {event.rawLog && (
        <div className="mt-2 p-2 rounded bg-background/50 font-mono text-xs text-muted-foreground overflow-x-auto">
          {event.rawLog.length > 100 ? `${event.rawLog.substring(0, 100)}...` : event.rawLog}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// ESCALATION CARD - Shows escalation trigger information
// ============================================================================
interface EscalationCardProps {
  trigger: EscalationTrigger;
}

const EscalationCard: React.FC<EscalationCardProps> = ({ trigger }) => {
  const getRoleName = (role: string) => {
    switch (role) {
      case 'l1_analyst': return 'L1 Analyst';
      case 'l2_analyst': return 'L2 Analyst';
      case 'incident_responder': return 'Incident Responder';
      case 'soc_manager': return 'SOC Manager';
      default: return role;
    }
  };

  return (
    <div className={cn(
      "p-3 rounded-lg border",
      trigger.priority === 'critical' && "bg-destructive/10 border-destructive/30",
      trigger.priority === 'urgent' && "bg-warning/10 border-warning/30",
      trigger.priority === 'normal' && "bg-secondary/30 border-border/50"
    )}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium">{getRoleName(trigger.fromRole)}</span>
          <ChevronRight className="w-3 h-3 text-muted-foreground" />
          <span className="text-xs font-medium">{getRoleName(trigger.toRole)}</span>
        </div>
        <div className="flex items-center gap-1 text-xs">
          <Clock className="w-3 h-3" />
          <span>{trigger.slaMinutes} min SLA</span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">{trigger.condition}</p>
    </div>
  );
};

// ============================================================================
// COMPACT SOC BADGE - Small indicator for lab cards
// ============================================================================
interface SOCBadgeProps {
  tools: SOCToolType[];
  className?: string;
}

export const SOCBadge: React.FC<SOCBadgeProps> = ({ tools, className }) => {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <Eye className="w-3 h-3 text-primary" />
      <span className="text-xs text-muted-foreground">
        {tools.length} SOC tool{tools.length !== 1 ? 's' : ''}
      </span>
    </div>
  );
};

export default SOCViewPanel;
