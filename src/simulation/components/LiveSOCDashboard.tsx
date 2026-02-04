// SHADOWXLAB Live SOC Dashboard - Functional Component
import React, { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { useSimulation } from '../state/SimulationContext';
import { 
  Shield, AlertTriangle, CheckCircle, Clock, TrendingUp, 
  TrendingDown, Users, Database, Activity, Bell, Lock,
  Zap, FileText, Scale, Timer, ChevronRight, Eye,
  AlertCircle, Info, XCircle
} from "lucide-react";

// Live Metric Card
interface LiveMetricCardProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  color?: 'success' | 'warning' | 'destructive' | 'info' | 'primary';
  pulse?: boolean;
}

export const LiveMetricCard: React.FC<LiveMetricCardProps> = ({
  icon: Icon,
  label,
  value,
  trend,
  trendDirection = 'neutral',
  color = 'primary',
  pulse = false
}) => {
  const colorClasses = {
    success: 'text-success',
    warning: 'text-warning',
    destructive: 'text-destructive',
    info: 'text-info',
    primary: 'text-primary'
  };

  const bgClasses = {
    success: 'bg-success/10',
    warning: 'bg-warning/10',
    destructive: 'bg-destructive/10',
    info: 'bg-info/10',
    primary: 'bg-primary/10'
  };

  return (
    <div className={cn(
      "p-4 rounded-xl border transition-all",
      bgClasses[color],
      "border-border/50"
    )}>
      <div className="flex items-center justify-between mb-2">
        <Icon className={cn("w-5 h-5", colorClasses[color])} />
        {trend && (
          <div className={cn(
            "flex items-center gap-1 text-xs font-medium",
            trendDirection === 'up' ? "text-success" : 
            trendDirection === 'down' ? "text-destructive" : "text-muted-foreground"
          )}>
            {trendDirection === 'up' && <TrendingUp className="w-3 h-3" />}
            {trendDirection === 'down' && <TrendingDown className="w-3 h-3" />}
            {trend}
          </div>
        )}
      </div>
      <div className={cn(
        "text-2xl font-bold",
        colorClasses[color],
        pulse && "animate-pulse"
      )}>
        {value}
      </div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
};

// SLA Timer Component
interface SLATimerDisplayProps {
  alertId: string;
  severity: string;
  remainingMinutes: number;
  isBreached: boolean;
  onClick?: () => void;
}

export const SLATimerDisplay: React.FC<SLATimerDisplayProps> = ({
  alertId,
  severity,
  remainingMinutes,
  isBreached,
  onClick
}) => {
  const hours = Math.floor(remainingMinutes / 60);
  const mins = remainingMinutes % 60;

  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center justify-between w-full p-3 rounded-lg transition-all",
        isBreached 
          ? "bg-destructive/20 border border-destructive/50" 
          : remainingMinutes <= 15 
            ? "bg-warning/20 border border-warning/50"
            : "bg-secondary/30 border border-border/50",
        "hover:bg-opacity-80"
      )}
    >
      <div className="flex items-center gap-3">
        <Timer className={cn(
          "w-4 h-4",
          isBreached ? "text-destructive" : remainingMinutes <= 15 ? "text-warning" : "text-muted-foreground"
        )} />
        <div className="text-left">
          <div className="text-sm font-medium">{alertId}</div>
          <div className="text-xs text-muted-foreground capitalize">{severity} Priority</div>
        </div>
      </div>
      <div className={cn(
        "font-mono text-sm font-bold",
        isBreached ? "text-destructive" : remainingMinutes <= 15 ? "text-warning" : "text-foreground"
      )}>
        {isBreached ? "BREACHED" : `${hours}h ${mins}m`}
      </div>
    </button>
  );
};

// Alert Queue Item
interface AlertQueueItemProps {
  id: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  source: string;
  time: string;
  status: string;
  onClick?: () => void;
  isSelected?: boolean;
}

export const AlertQueueItem: React.FC<AlertQueueItemProps> = ({
  id,
  severity,
  title,
  source,
  time,
  status,
  onClick,
  isSelected
}) => {
  const severityConfig = {
    critical: { color: 'bg-destructive', textColor: 'text-destructive', icon: XCircle },
    high: { color: 'bg-warning', textColor: 'text-warning', icon: AlertCircle },
    medium: { color: 'bg-info', textColor: 'text-info', icon: AlertTriangle },
    low: { color: 'bg-muted-foreground', textColor: 'text-muted-foreground', icon: Info }
  };

  const config = severityConfig[severity];
  const Icon = config.icon;

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full p-3 rounded-lg text-left transition-all",
        "border hover:bg-secondary/50",
        isSelected 
          ? "border-primary bg-primary/10" 
          : "border-border/50 bg-secondary/20"
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn("w-2 h-2 rounded-full mt-2 flex-shrink-0", config.color)} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono text-muted-foreground">{id}</span>
            <span className="text-xs text-muted-foreground">{time}</span>
          </div>
          <div className="font-medium text-sm truncate">{title}</div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-xs text-muted-foreground">{source}</span>
            <span className={cn(
              "text-xs px-2 py-0.5 rounded-full",
              status === 'new' ? "bg-primary/20 text-primary" :
              status === 'in_progress' ? "bg-warning/20 text-warning" :
              status === 'escalated' ? "bg-destructive/20 text-destructive" :
              "bg-success/20 text-success"
            )}>
              {status}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
};

// Manager Message Component
interface ManagerMessageProps {
  from: string;
  subject: string;
  preview: string;
  time: string;
  priority: 'normal' | 'urgent' | 'critical';
  isRead: boolean;
  onClick?: () => void;
}

export const ManagerMessage: React.FC<ManagerMessageProps> = ({
  from,
  subject,
  preview,
  time,
  priority,
  isRead,
  onClick
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full p-4 rounded-lg text-left transition-all border",
        priority === 'critical' 
          ? "bg-destructive/10 border-destructive/30" 
          : priority === 'urgent' 
            ? "bg-warning/10 border-warning/30"
            : "bg-secondary/20 border-border/50",
        !isRead && "ring-2 ring-primary/50",
        "hover:bg-opacity-80"
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
          priority === 'critical' ? "bg-destructive/20" : 
          priority === 'urgent' ? "bg-warning/20" : "bg-secondary"
        )}>
          <Users className={cn(
            "w-4 h-4",
            priority === 'critical' ? "text-destructive" : 
            priority === 'urgent' ? "text-warning" : "text-muted-foreground"
          )} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span className={cn("text-sm font-medium", !isRead && "font-bold")}>{from}</span>
            <span className="text-xs text-muted-foreground">{time}</span>
          </div>
          <div className={cn("text-sm", !isRead && "font-semibold")}>{subject}</div>
          <div className="text-xs text-muted-foreground truncate mt-1">{preview}</div>
        </div>
        {!isRead && (
          <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
        )}
      </div>
    </button>
  );
};

// Compliance Status Card
interface ComplianceStatusCardProps {
  framework: string;
  requirement: string;
  status: 'compliant' | 'non_compliant' | 'pending_review';
  deadline?: Date;
  onClick?: () => void;
}

export const ComplianceStatusCard: React.FC<ComplianceStatusCardProps> = ({
  framework,
  requirement,
  status,
  deadline,
  onClick
}) => {
  const now = new Date();
  const isUrgent = deadline && deadline.getTime() - now.getTime() < 60 * 60 * 1000; // Less than 1 hour

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full p-4 rounded-lg text-left transition-all border",
        status === 'compliant' 
          ? "bg-success/10 border-success/30" 
          : status === 'non_compliant' 
            ? "bg-destructive/10 border-destructive/30"
            : "bg-warning/10 border-warning/30",
        "hover:bg-opacity-80"
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Scale className={cn(
              "w-4 h-4",
              status === 'compliant' ? "text-success" : 
              status === 'non_compliant' ? "text-destructive" : "text-warning"
            )} />
            <span className="text-xs font-medium text-muted-foreground">{framework}</span>
          </div>
          <div className="text-sm font-medium">{requirement}</div>
        </div>
        {deadline && (
          <div className={cn(
            "text-xs font-mono",
            isUrgent ? "text-destructive animate-pulse" : "text-muted-foreground"
          )}>
            {isUrgent ? "URGENT" : deadline.toLocaleTimeString()}
          </div>
        )}
      </div>
    </button>
  );
};

// Live Activity Feed
export const LiveActivityFeed: React.FC = () => {
  const { state } = useSimulation();
  const [activities, setActivities] = useState<Array<{
    id: string;
    timestamp: Date;
    type: 'alert' | 'auth' | 'network' | 'system';
    message: string;
  }>>([]);

  // Generate live activities from state
  useEffect(() => {
    const newActivities = [
      ...state.alerts.slice(0, 3).map(a => ({
        id: `alert-${a.id}`,
        timestamp: a.timestamp,
        type: 'alert' as const,
        message: `Alert ${a.id}: ${a.name}`
      })),
      ...state.authLogs.slice(0, 2).map(l => ({
        id: `auth-${l.id}`,
        timestamp: l.timestamp,
        type: 'auth' as const,
        message: `${l.eventType}: ${l.username} from ${l.sourceIP}`
      })),
      ...state.networkLogs.slice(0, 2).map(n => ({
        id: `net-${n.id}`,
        timestamp: n.timestamp,
        type: 'network' as const,
        message: `${n.protocol} ${n.sourceIP} → ${n.destIP}:${n.destPort}`
      }))
    ].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()).slice(0, 8);

    setActivities(newActivities);
  }, [state.alerts, state.authLogs, state.networkLogs]);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'alert': return AlertTriangle;
      case 'auth': return Users;
      case 'network': return Activity;
      default: return Info;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'alert': return 'text-warning';
      case 'auth': return 'text-info';
      case 'network': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="space-y-2">
      {activities.map((activity) => {
        const Icon = getActivityIcon(activity.type);
        return (
          <div key={activity.id} className="flex items-start gap-3 p-2 rounded-lg bg-secondary/20">
            <Icon className={cn("w-4 h-4 mt-0.5 flex-shrink-0", getActivityColor(activity.type))} />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-mono text-muted-foreground">
                {activity.timestamp.toLocaleTimeString()}
              </div>
              <div className="text-sm truncate">{activity.message}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Main Live Dashboard Component
export const LiveSOCDashboard: React.FC = () => {
  const { state, triageAlert, acknowledgeMessage } = useSimulation();
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);

  // Format time ago
  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <LiveMetricCard
          icon={AlertTriangle}
          label="Active Alerts"
          value={state.metrics.activeAlerts}
          trend={`${state.metrics.criticalAlerts} critical`}
          color={state.metrics.criticalAlerts > 0 ? 'destructive' : 'warning'}
          pulse={state.metrics.criticalAlerts > 0}
        />
        <LiveMetricCard
          icon={CheckCircle}
          label="Resolved Today"
          value={state.metrics.resolvedToday}
          trend="+8 from yesterday"
          trendDirection="up"
          color="success"
        />
        <LiveMetricCard
          icon={Clock}
          label="Avg MTTR"
          value={`${state.metrics.averageMTTR}m`}
          trend="-5m from avg"
          trendDirection="down"
          color="info"
        />
        <LiveMetricCard
          icon={TrendingUp}
          label="SLA Compliance"
          value={`${state.metrics.slaCompliance}%`}
          color={state.metrics.slaCompliance >= 95 ? 'success' : state.metrics.slaCompliance >= 80 ? 'warning' : 'destructive'}
        />
        <LiveMetricCard
          icon={Users}
          label="Identity Risk"
          value={state.metrics.identityRiskScore}
          color={state.metrics.identityRiskScore > 70 ? 'destructive' : state.metrics.identityRiskScore > 40 ? 'warning' : 'success'}
        />
        <LiveMetricCard
          icon={Scale}
          label="Compliance"
          value={`${state.metrics.complianceScore}%`}
          color={state.metrics.complianceScore >= 90 ? 'success' : state.metrics.complianceScore >= 70 ? 'warning' : 'destructive'}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alert Queue */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              Alert Queue
            </h3>
            <div className="flex items-center gap-2 text-sm">
              <span className="px-2 py-1 rounded bg-destructive/20 text-destructive">
                {state.metrics.criticalAlerts} Critical
              </span>
              <span className="px-2 py-1 rounded bg-warning/20 text-warning">
                {state.metrics.highAlerts} High
              </span>
            </div>
          </div>

          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {state.alerts.map(alert => (
              <AlertQueueItem
                key={alert.id}
                id={alert.id}
                severity={alert.severity}
                title={alert.name}
                source={alert.source}
                time={formatTimeAgo(alert.timestamp)}
                status={alert.status}
                isSelected={selectedAlertId === alert.id}
                onClick={() => setSelectedAlertId(alert.id)}
              />
            ))}
          </div>
        </div>

        {/* Right Panel */}
        <div className="space-y-6">
          {/* SLA Timers */}
          <div>
            <h3 className="font-display font-semibold flex items-center gap-2 mb-4">
              <Timer className="w-5 h-5 text-warning" />
              SLA Timers
            </h3>
            <div className="space-y-2">
              {state.slaTimers.slice(0, 4).map(timer => (
                <SLATimerDisplay
                  key={timer.alertId}
                  alertId={timer.alertId}
                  severity={timer.severity}
                  remainingMinutes={timer.remainingMinutes}
                  isBreached={timer.isBreached}
                  onClick={() => setSelectedAlertId(timer.alertId)}
                />
              ))}
            </div>
          </div>

          {/* Manager Messages */}
          <div>
            <h3 className="font-display font-semibold flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-info" />
              Messages
              {state.managerMessages.filter(m => !m.isRead).length > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs">
                  {state.managerMessages.filter(m => !m.isRead).length}
                </span>
              )}
            </h3>
            <div className="space-y-2">
              {state.managerMessages.slice(0, 3).map(msg => (
                <ManagerMessage
                  key={msg.id}
                  from={msg.from}
                  subject={msg.subject}
                  preview={msg.message.slice(0, 60) + '...'}
                  time={formatTimeAgo(msg.timestamp)}
                  priority={msg.priority}
                  isRead={msg.isRead}
                  onClick={() => acknowledgeMessage(msg.id)}
                />
              ))}
            </div>
          </div>

          {/* Compliance Status */}
          <div>
            <h3 className="font-display font-semibold flex items-center gap-2 mb-4">
              <Scale className="w-5 h-5 text-success" />
              Compliance
            </h3>
            <div className="space-y-2">
              {state.legalNotices.slice(0, 2).map(notice => (
                <ComplianceStatusCard
                  key={notice.id}
                  framework={notice.type.toUpperCase().replace('_', '-')}
                  requirement={notice.title}
                  status={notice.status === 'pending' ? 'pending_review' : notice.status === 'overdue' ? 'non_compliant' : 'compliant'}
                  deadline={notice.deadline}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Live Activity Feed */}
      <div className="rounded-xl bg-card border border-border/50 p-4">
        <h3 className="font-display font-semibold flex items-center gap-2 mb-4">
          <Activity className="w-5 h-5 text-primary" />
          Live Activity Feed
        </h3>
        <LiveActivityFeed />
      </div>
    </div>
  );
};

export default LiveSOCDashboard;
