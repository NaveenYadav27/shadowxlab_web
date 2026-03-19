import React, { useState } from 'react';
import { socMetrics, socTools, threatFeeds, recentSOCEvents } from '@eops/data/companyData';
import { SmartText, TermTooltip } from '@eops/components/enterprise/TermTooltip';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import {
  Shield, Eye, Activity, Zap, Radio, AlertTriangle,
  CheckCircle, XCircle, Search, Clock, Radar, Network
} from 'lucide-react';

const severityBadge: Record<string, 'critical' | 'warning' | 'info' | 'muted'> = {
  critical: 'critical', high: 'warning', medium: 'info', low: 'muted',
};

const eventIcons: Record<string, React.ReactNode> = {
  alert: <AlertTriangle className="w-3.5 h-3.5 text-warning" />,
  block: <XCircle className="w-3.5 h-3.5 text-destructive" />,
  investigation: <Search className="w-3.5 h-3.5 text-info" />,
  resolved: <CheckCircle className="w-3.5 h-3.5 text-success" />,
};

export function SOCOperations() {
  const [pulse, setPulse] = useState(true);

  React.useEffect(() => {
    const interval = setInterval(() => setPulse(p => !p), 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Radar className="w-6 h-6 text-destructive" />
            <span className={cn(
              "absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success border-2 border-background",
              pulse && "animate-ping"
            )} />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Security Operations Center</h2>
            <p className="text-xs text-muted-foreground">24/7 Monitoring · Orion Financial Services</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[10px] font-mono">
            <Activity className="w-3 h-3 mr-1" />Shift: Alpha Team
          </Badge>
          <Badge variant="outline" className="text-[10px] font-mono">
            <Clock className="w-3 h-3 mr-1" />{new Date().toLocaleTimeString()}
          </Badge>
        </div>
      </div>

      {/* SOC Metrics */}
      <div className="grid grid-cols-4 lg:grid-cols-8 gap-2">
        {socMetrics.map(m => (
          <Card key={m.label} className={cn(
            "p-3",
            m.severity === 'critical' && 'border-destructive/30 bg-destructive/5',
            m.severity === 'warning' && 'border-warning/30 bg-warning/5',
          )}>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{m.label}</div>
            <div className="text-xl font-bold mt-1">{m.value}</div>
            {m.trend && (
              <div className={cn("text-[10px] font-medium", m.trend === 'down' ? 'text-success' : 'text-warning')}>
                {m.trend === 'down' ? '↓' : '↑'} trending
              </div>
            )}
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Live Event Feed */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Radio className="w-4 h-4 text-destructive" />
                Live Event Feed
                <span className={cn("w-2 h-2 rounded-full bg-destructive", pulse && "animate-pulse")} />
              </CardTitle>
              <CardDescription className="text-xs">
                Real-time events from <TermTooltip term="SIEM">SIEM</TermTooltip>, <TermTooltip term="EDR">EDR</TermTooltip>, and network sensors
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[360px]">
                <div className="divide-y divide-border">
                  {recentSOCEvents.map((event, i) => (
                    <div key={i} className={cn(
                      "px-4 py-2.5 hover:bg-muted/30 transition-colors",
                      event.severity === 'critical' && 'border-l-2 border-l-destructive bg-destructive/5',
                      event.severity === 'high' && 'border-l-2 border-l-warning',
                    )}>
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 shrink-0">{eventIcons[event.type]}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs leading-relaxed"><SmartText text={event.message} /></p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] text-muted-foreground font-mono">{event.time}</span>
                            <Badge variant={severityBadge[event.severity]} className="text-[9px] px-1 py-0 h-4">
                              {event.severity}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Threat Intel + Tools */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Zap className="w-4 h-4 text-warning" />
                Threat Intelligence Feeds
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {threatFeeds.map(feed => (
                <div key={feed.name} className="flex items-center justify-between p-2 bg-muted/30 rounded-lg">
                  <div>
                    <p className="text-xs font-medium">{feed.name}</p>
                    <p className="text-[10px] text-muted-foreground">{feed.indicators.toLocaleString()} IOCs · {feed.lastSync}</p>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-success" />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                SOC Tool Stack
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {socTools.slice(0, 6).map(tool => (
                <div key={tool.name} className="flex items-center justify-between p-2 bg-muted/30 rounded-lg">
                  <div>
                    <p className="text-xs font-medium">{tool.name}</p>
                    <p className="text-[10px] text-muted-foreground">{tool.role}</p>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-success" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
