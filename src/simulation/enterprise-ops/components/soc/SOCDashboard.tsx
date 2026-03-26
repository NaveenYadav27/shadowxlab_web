import React, { useState, useEffect } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { socMetrics, socTools, threatFeeds, recentSOCEvents, networkZones } from '@eops/data/companyData';
import { SmartText, TermTooltip, VendorLinkBadge } from '@eops/components/enterprise/TermTooltip';
import { MetricCard } from '@eops/components/enterprise/MetricCard';
import { AnalystWorkbench } from '@eops/components/enterprise/AnalystWorkbench';
import { socWorkflow } from '@eops/data/analystWorkflows';
import { getSOCMetricCourseLinks } from '@eops/data/courseModuleMapping';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import {
  Shield, Eye, Activity, Zap, Radio, AlertTriangle,
  CheckCircle, XCircle, Search, Clock, TrendingUp, TrendingDown,
  Radar, Server, Layers, Network, Globe, BookOpen
} from 'lucide-react';

const severityBadge: Record<string, 'critical' | 'warning' | 'info' | 'muted'> = {
  critical: 'critical', high: 'warning', medium: 'info', low: 'muted',
};

const eventIcons: Record<string, React.ReactNode> = {
  alert: <AlertTriangle className="w-4 h-4 text-warning" />,
  block: <XCircle className="w-4 h-4 text-critical" />,
  investigation: <Search className="w-4 h-4 text-info" />,
  resolved: <CheckCircle className="w-4 h-4 text-success" />,
};

export function SOCDashboard() {
  const { incidents, vulnerabilities, configurationItems } = useEnterprise();
  const [pulse, setPulse] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<typeof recentSOCEvents[0] | null>(null);
  const [showWorkbench, setShowWorkbench] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setPulse(p => !p), 2000);
    return () => clearInterval(interval);
  }, []);

  const securityIncidents = incidents.filter(i => i.category === 'Security' || i.category === 'Authentication' || i.priority === 1);
  const criticalVulns = vulnerabilities.filter(v => v.severity === 'critical' && v.status !== 'closed' && v.status !== 'remediated');
  const criticalAssets = configurationItems.filter(ci => ci.criticality === 'critical');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* SOC Header */}
      <div className="bg-gradient-to-r from-critical/10 via-critical/5 to-transparent border border-critical/30 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="relative">
                <Radar className="w-7 h-7 text-critical" />
                <span className={cn(
                  "absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-critical border-2 border-background",
                  pulse && "animate-ping"
                )} />
              </div>
              <h1 className="text-2xl font-bold">Security Operations Center</h1>
              <Badge variant="critical" className="ml-2">LIVE</Badge>
            </div>
            <p className="text-muted-foreground">
              24/7 monitoring, detection & response — Orion Financial Services
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono text-xs">
              <Activity className="w-3 h-3 mr-1" />
              Shift: Alpha Team
            </Badge>
            <Badge variant="outline" className="font-mono text-xs">
              <Clock className="w-3 h-3 mr-1" />
              {new Date().toLocaleTimeString()}
            </Badge>
          </div>
        </div>
      </div>

      {/* SOC Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        {socMetrics.map(m => (
          <MetricCard
            key={m.label}
            title={m.label}
            value={m.value}
            variant={m.severity === 'critical' ? 'critical' : m.severity === 'warning' ? 'warning' : 'default'}
            trend={m.trend}
            trendValue={m.trend === 'up' ? '↑' : m.trend === 'down' ? '↓' : undefined}
          />
        ))}
      </div>

      {/* Correlated Alerts Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="critical">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-critical" />
              <span className="text-sm font-semibold">Security Incidents (ITSM)</span>
            </div>
            <div className="text-3xl font-bold">{securityIncidents.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Active P1/Security incidents from ITSM</p>
          </CardContent>
        </Card>
        <Card variant="warning">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-warning" />
              <span className="text-sm font-semibold">Critical Vulns (VAPT)</span>
            </div>
            <div className="text-3xl font-bold">{criticalVulns.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Unpatched critical CVEs from scanners</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Layers className="w-4 h-4 text-info" />
              <span className="text-sm font-semibold">Critical Assets (CMDB)</span>
            </div>
            <div className="text-3xl font-bold">{criticalAssets.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Monitored critical-tier CIs</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Event Feed */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-critical" />
                Live Event Feed
                <span className={cn("w-2 h-2 rounded-full bg-critical ml-1", pulse && "animate-pulse")} />
              </CardTitle>
              <CardDescription>Click an event to open the analyst investigation workbench</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[400px]">
                <div className="divide-y divide-border">
                  {recentSOCEvents.map((event, i) => (
                    <button
                      key={i}
                      onClick={() => { setSelectedEvent(event); setShowWorkbench(true); }}
                      className={cn(
                        "w-full text-left px-4 py-3 hover:bg-muted/50 transition-colors cursor-pointer",
                        event.severity === 'critical' && 'border-l-2 border-l-critical bg-critical/5',
                        event.severity === 'high' && 'border-l-2 border-l-warning',
                        selectedEvent === event && 'bg-primary/5',
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 shrink-0">{eventIcons[event.type]}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm"><SmartText text={event.message} /></p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className="text-[10px] text-muted-foreground font-mono">{event.time}</span>
                            <Badge variant={severityBadge[event.severity]} className="text-[9px] px-1 py-0">
                              {event.severity}
                            </Badge>
                            <Badge variant="outline" className="text-[9px] px-1 py-0">{event.type}</Badge>
                            <BookOpen className="w-3 h-3 text-muted-foreground ml-auto" />
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Investigation Panel / Workbench */}
        <div className="space-y-4">
          {showWorkbench && selectedEvent ? (
            <AnalystWorkbench
              title="SOC Alert Investigation"
              recordId={`SOC-${selectedEvent.time.replace(/[: ]/g, '')}`}
              recordSummary={selectedEvent.message}
              severity={selectedEvent.severity as 'critical' | 'high' | 'medium' | 'low'}
              steps={socWorkflow}
              courseLinks={getSOCMetricCourseLinks(selectedEvent.type === 'alert' ? 'alerts' : 'events')}
              onClose={() => { setShowWorkbench(false); setSelectedEvent(null); }}
              metadata={{
                'Type': selectedEvent.type,
                'Severity': selectedEvent.severity,
                'Time': selectedEvent.time,
              }}
            />
          ) : (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Zap className="w-4 h-4 text-warning" />
                    <TermTooltip term="Threat Intelligence">Threat Intelligence</TermTooltip> Feeds
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {threatFeeds.map(feed => (
                      <div key={feed.name} className="flex items-center justify-between p-2.5 bg-muted/30 rounded-lg">
                        <div>
                          <p className="text-sm font-medium">{feed.name}</p>
                          <p className="text-[10px] text-muted-foreground">{feed.indicators.toLocaleString()} IOCs · {feed.lastSync}</p>
                        </div>
                        <span className="w-2 h-2 rounded-full bg-success" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Network className="w-4 h-4 text-info" />
                    Network Zones
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {networkZones.map(zone => (
                      <div key={zone.id} className="flex items-center justify-between p-2.5 bg-muted/30 rounded-lg">
                        <div>
                          <p className="text-sm font-medium">{zone.name}</p>
                          <p className="text-[10px] text-muted-foreground">{zone.nodes.length} nodes · {zone.description.slice(0, 40)}</p>
                        </div>
                        <Badge variant={zone.color === 'critical' ? 'critical' : zone.color === 'warning' ? 'warning' : 'info'} className="text-[9px]">
                          {zone.type}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* SOC Tool Stack */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            SOC Technology Stack
          </CardTitle>
          <CardDescription>Integrated security tooling deployed across the environment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {socTools.map(tool => (
              <Card key={tool.name} variant="interactive" className="hover:border-primary/40">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm">{tool.name}</span>
                    <span className="w-2 h-2 rounded-full bg-success" />
                  </div>
                  <Badge variant="outline" className="text-[10px] mb-2">{tool.role}</Badge>
                  <p className="text-xs text-muted-foreground">{tool.details}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
