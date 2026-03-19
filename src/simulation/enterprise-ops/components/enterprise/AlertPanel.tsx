import React from 'react';
import { LiveAlert } from '@eops/engine/alertEngine';
import { usePortalNavigation } from '@eops/context/PortalNavigationContext';
import { getGuideForAlert, getModuleForAlert } from '@eops/data/guideData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import {
  Bell, AlertTriangle, ShieldAlert, Clock, FileWarning, GitBranch, Server, X, Check,
  BookOpen, ArrowRight, ExternalLink
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

interface AlertPanelProps {
  alerts: LiveAlert[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onDismiss: (id: string) => void;
}

const categoryIcons: Record<string, React.ReactNode> = {
  incident: <AlertTriangle className="w-4 h-4" />,
  vulnerability: <ShieldAlert className="w-4 h-4" />,
  sla: <Clock className="w-4 h-4" />,
  compliance: <FileWarning className="w-4 h-4" />,
  change: <GitBranch className="w-4 h-4" />,
  system: <Server className="w-4 h-4" />,
};

const severityStyles: Record<string, string> = {
  critical: 'border-l-critical bg-critical/5',
  high: 'border-l-warning bg-warning/5',
  medium: 'border-l-info bg-info/5',
  info: 'border-l-muted-foreground bg-muted/30',
};

const categoryLabels: Record<string, string> = {
  incident: 'Incidents',
  vulnerability: 'Vulnerabilities',
  sla: 'Incidents',
  compliance: 'Audit Findings',
  change: 'Changes',
  system: 'CMDB',
};

export function AlertPanel({ alerts, onMarkRead, onMarkAllRead, onDismiss }: AlertPanelProps) {
  const unreadCount = alerts.filter(a => !a.read).length;
  const { navigateTo, showGuide } = usePortalNavigation();

  const handleAlertClick = (alert: LiveAlert) => {
    onMarkRead(alert.id);
  };

  const handleNavigate = (alert: LiveAlert, e: React.MouseEvent) => {
    e.stopPropagation();
    onMarkRead(alert.id);
    const module = getModuleForAlert(alert.category);
    navigateTo({ module });
  };

  const handleOpenGuide = (alert: LiveAlert, e: React.MouseEvent) => {
    e.stopPropagation();
    onMarkRead(alert.id);
    const guideId = getGuideForAlert(alert.category, alert.title);
    if (guideId) {
      showGuide(guideId);
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-critical/60"></span>
              <Badge variant="critical" className="relative h-5 w-5 p-0 flex items-center justify-center text-[10px]">
                {unreadCount > 9 ? '9+' : unreadCount}
              </Badge>
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[420px] p-0" align="end">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <Bell className="w-4 h-4" />
            Live Alerts
            {unreadCount > 0 && (
              <Badge variant="critical" className="text-[10px]">{unreadCount} new</Badge>
            )}
          </h3>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" className="text-xs h-7" onClick={onMarkAllRead}>
              <Check className="w-3 h-3 mr-1" />
              Mark all read
            </Button>
          )}
        </div>
        <ScrollArea className="max-h-[500px]">
          {alerts.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground text-sm">
              No alerts at this time
            </div>
          ) : (
            <div className="divide-y divide-border">
              {alerts.map(alert => (
                <div
                  key={alert.id}
                  className={cn(
                    "px-4 py-3 border-l-2 transition-colors cursor-pointer hover:bg-muted/30 group",
                    severityStyles[alert.severity],
                    !alert.read && "bg-card"
                  )}
                  onClick={() => handleAlertClick(alert)}
                >
                  <div className="flex items-start gap-2.5">
                    <span className={cn(
                      "mt-0.5 shrink-0",
                      alert.severity === 'critical' && 'text-critical',
                      alert.severity === 'high' && 'text-warning',
                      alert.severity === 'medium' && 'text-info',
                      alert.severity === 'info' && 'text-muted-foreground',
                    )}>
                      {categoryIcons[alert.category]}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className={cn(
                          "text-sm font-medium truncate",
                          !alert.read && "text-foreground",
                          alert.read && "text-muted-foreground"
                        )}>
                          {alert.title}
                        </p>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-5 w-5 shrink-0 opacity-0 group-hover:opacity-100"
                          onClick={(e) => { e.stopPropagation(); onDismiss(alert.id); }}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                        {alert.message}
                      </p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-[10px] text-muted-foreground">
                          {formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}
                        </span>
                        {alert.actionRequired && (
                          <Badge variant="outline" className="text-[9px] px-1 py-0 border-warning/50 text-warning">
                            Action Required
                          </Badge>
                        )}
                        {!alert.read && (
                          <span className="w-2 h-2 rounded-full bg-primary" />
                        )}
                      </div>
                      {/* Interactive action buttons */}
                      <div className="flex items-center gap-1.5 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-6 text-[10px] px-2 gap-1"
                          onClick={(e) => handleNavigate(alert, e)}
                        >
                          <ArrowRight className="w-3 h-3" />
                          Open {categoryLabels[alert.category] || 'Module'}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-6 text-[10px] px-2 gap-1"
                          onClick={(e) => handleOpenGuide(alert, e)}
                        >
                          <BookOpen className="w-3 h-3" />
                          Guide
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
