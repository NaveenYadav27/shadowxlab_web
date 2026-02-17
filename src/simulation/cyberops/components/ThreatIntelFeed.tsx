// Threat Intelligence Feed — IOC feed, APT profiles, and auto-correlation with live alerts

import { useState, useMemo } from "react";
import { useCyberOPSState } from "@/simulation/cyberops/state/CyberOPSStateEngine";
import { threatIOCs, threatActors, getMatchingIOCs, type ThreatIOC, type ThreatActor } from "@/simulation/cyberops/data/threatIntelData";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Globe, Hash, AlertTriangle, User, Crosshair, ExternalLink, Zap } from "lucide-react";

const severityColor: Record<string, string> = {
  low: 'border-blue-500/30 text-blue-400',
  medium: 'border-yellow-500/30 text-yellow-400',
  high: 'border-orange-500/30 text-orange-400',
  critical: 'border-red-500/30 text-red-400',
};

const iocIcon: Record<string, typeof Globe> = {
  ip: Globe, domain: Globe, hash: Hash, url: ExternalLink, email: User,
};

export const ThreatIntelFeed = () => {
  const { state } = useCyberOPSState();
  const [selectedActor, setSelectedActor] = useState<string | null>(null);
  const [selectedIOC, setSelectedIOC] = useState<string | null>(null);

  // Auto-correlate IOCs with active alerts
  const correlations = useMemo(() => {
    const matches: { ioc: ThreatIOC; alertIds: string[] }[] = [];
    threatIOCs.forEach(ioc => {
      const matchedAlerts = state.alerts.filter(alert => {
        const iocMatches = getMatchingIOCs(alert.sourceIP, alert.destIP, alert.description);
        return iocMatches.some(m => m.id === ioc.id);
      });
      if (matchedAlerts.length > 0) {
        matches.push({ ioc, alertIds: matchedAlerts.map(a => a.id) });
      }
    });
    return matches;
  }, [state.alerts]);

  const actor = selectedActor ? threatActors.find(a => a.id === selectedActor) : null;

  return (
    <TooltipProvider>
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Crosshair className="w-5 h-5 text-destructive" />
          <h2 className="font-display text-sm font-bold">Threat Intelligence Feed</h2>
          {correlations.length > 0 && (
            <Badge className="bg-destructive/20 text-destructive border-destructive/30 text-[9px] animate-pulse">
              <Zap className="w-2.5 h-2.5 mr-0.5" /> {correlations.length} Active Matches
            </Badge>
          )}
        </div>

        <Tabs defaultValue="iocs" className="space-y-3">
          <TabsList className="bg-card/60 border border-border/40 h-7">
            <TabsTrigger value="iocs" className="text-[10px] h-5 data-[state=active]:bg-primary/10">IOC Feed ({threatIOCs.length})</TabsTrigger>
            <TabsTrigger value="actors" className="text-[10px] h-5 data-[state=active]:bg-destructive/10 data-[state=active]:text-destructive">Threat Actors ({threatActors.length})</TabsTrigger>
            <TabsTrigger value="correlations" className="text-[10px] h-5 data-[state=active]:bg-orange-500/10 data-[state=active]:text-orange-400">
              Live Correlations ({correlations.length})
            </TabsTrigger>
          </TabsList>

          {/* IOC Feed */}
          <TabsContent value="iocs" className="space-y-1 max-h-[500px] overflow-y-auto">
            {threatIOCs.map(ioc => {
              const Icon = iocIcon[ioc.type] || Globe;
              const isCorrelated = correlations.some(c => c.ioc.id === ioc.id);
              return (
                <div key={ioc.id} onClick={() => setSelectedIOC(selectedIOC === ioc.id ? null : ioc.id)}
                  className={cn("p-2.5 rounded-lg border transition-all cursor-pointer", isCorrelated ? "border-destructive/40 bg-destructive/5" : "border-border/30 bg-card/30 hover:border-primary/30")}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className={cn("w-3.5 h-3.5", isCorrelated ? "text-destructive" : "text-muted-foreground")} />
                      <span className="font-mono text-[11px]">{ioc.value}</span>
                      {isCorrelated && <Badge className="bg-destructive/20 text-destructive text-[8px] border-0">MATCHED</Badge>}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Tooltip>
                        <TooltipTrigger>
                          <Badge variant="outline" className={cn("text-[8px]", severityColor[ioc.severity])}>{ioc.severity}</Badge>
                        </TooltipTrigger>
                        <TooltipContent className="text-[10px]">Confidence: {ioc.confidence}%</TooltipContent>
                      </Tooltip>
                      <span className="text-[9px] text-muted-foreground">{ioc.confidence}%</span>
                    </div>
                  </div>
                  {selectedIOC === ioc.id && (
                    <div className="mt-2 pt-2 border-t border-border/20 space-y-1">
                      <p className="text-[10px] text-muted-foreground">{ioc.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {ioc.tags.map(tag => <Badge key={tag} variant="outline" className="text-[8px] font-mono">{tag}</Badge>)}
                      </div>
                      <div className="flex justify-between text-[9px] text-muted-foreground">
                        <span>Source: {ioc.source}</span>
                        <span>First: {ioc.firstSeen} | Last: {ioc.lastSeen}</span>
                      </div>
                      {ioc.relatedActor && <p className="text-[10px] text-destructive">Related Actor: {ioc.relatedActor}</p>}
                    </div>
                  )}
                </div>
              );
            })}
          </TabsContent>

          {/* Threat Actors */}
          <TabsContent value="actors" className="space-y-2">
            {threatActors.map(actor => (
              <div key={actor.id} onClick={() => setSelectedActor(selectedActor === actor.id ? null : actor.id)}
                className="p-3 rounded-lg border border-border/30 bg-card/30 hover:border-destructive/30 transition-all cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-destructive" />
                    <span className="font-display font-bold text-xs">{actor.name}</span>
                  </div>
                  <Badge variant="outline" className={cn("text-[9px]", severityColor[actor.threatLevel])}>{actor.threatLevel}</Badge>
                </div>
                <p className="text-[10px] text-muted-foreground mb-1">{actor.motivation} — Origin: {actor.origin}</p>
                <div className="flex flex-wrap gap-1 mb-1">
                  {actor.targetSectors.map(s => <Badge key={s} variant="outline" className="text-[8px]">{s}</Badge>)}
                </div>
                {selectedActor === actor.id && (
                  <div className="mt-2 pt-2 border-t border-border/20 space-y-2">
                    <p className="text-[10px] text-muted-foreground">{actor.description}</p>
                    <p className="text-[9px] font-semibold text-muted-foreground">Aliases: {actor.aliases.join(', ')}</p>
                    <div>
                      <p className="text-[9px] font-semibold text-muted-foreground mb-1">TTPs (MITRE ATT&CK):</p>
                      <div className="grid grid-cols-2 gap-1">
                        {actor.ttps.map(ttp => (
                          <div key={ttp.id} className="text-[9px] px-1.5 py-0.5 rounded bg-muted/20 border border-border/20">
                            <span className="text-primary font-mono">{ttp.id}</span> — {ttp.technique}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex justify-between text-[9px] text-muted-foreground">
                      <span>Active since: {actor.activeSince}</span>
                      <span>Last activity: {actor.lastActivity}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </TabsContent>

          {/* Live Correlations */}
          <TabsContent value="correlations" className="space-y-2">
            {correlations.length === 0 ? (
              <div className="text-center py-8">
                <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-muted-foreground/30" />
                <p className="text-xs text-muted-foreground">No active IOC matches against current alerts.</p>
              </div>
            ) : (
              correlations.map(({ ioc, alertIds }) => {
                const matchedAlerts = state.alerts.filter(a => alertIds.includes(a.id));
                return (
                  <div key={ioc.id} className="p-3 rounded-lg border border-destructive/30 bg-destructive/5">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-destructive" />
                        <span className="font-mono text-[11px]">{ioc.value}</span>
                        <Badge variant="outline" className={cn("text-[8px]", severityColor[ioc.severity])}>{ioc.severity}</Badge>
                      </div>
                      <span className="text-[9px] text-destructive">{alertIds.length} alert match(es)</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground mb-2">{ioc.description}</p>
                    <div className="space-y-1">
                      {matchedAlerts.map(a => (
                        <div key={a.id} className="text-[10px] flex items-center gap-2 px-2 py-1 rounded bg-card/40 border border-border/20">
                          <span className="font-mono text-primary">{a.id}</span>
                          <span className="truncate">{a.title}</span>
                          <Badge variant="outline" className={cn("text-[8px] ml-auto", severityColor[a.severity])}>{a.severity}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </TabsContent>
        </Tabs>
      </div>
    </TooltipProvider>
  );
};
