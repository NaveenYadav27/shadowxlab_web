import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Crosshair, Shield, AlertTriangle, Clock, Target, Activity,
  ChevronDown, ChevronRight, Download, Skull, Eye, Zap,
  TrendingDown, CheckCircle2, XCircle, ArrowRight
} from "lucide-react";
import {
  activeCampaigns, getCampaignStabilityDelta, getAllCampaignAlerts,
  type AdversaryCampaign, type CampaignStage
} from "@/simulation/cyberops/data/campaignData";

const sevColor: Record<string, string> = {
  low: 'text-muted-foreground', medium: 'text-warning',
  high: 'text-orange-400', critical: 'text-destructive',
};
const sevBg: Record<string, string> = {
  low: 'bg-muted/20 border-muted/30', medium: 'bg-warning/10 border-warning/30',
  high: 'bg-orange-500/10 border-orange-500/30', critical: 'bg-destructive/10 border-destructive/30',
};

const statusColor: Record<string, string> = {
  pending: 'border-muted-foreground/30 text-muted-foreground',
  active: 'border-destructive/40 text-destructive animate-pulse',
  detected: 'border-warning/40 text-warning',
  missed: 'border-destructive/40 text-destructive',
  contained: 'border-success/40 text-success',
  dormant: 'border-muted-foreground/30 text-muted-foreground',
  eradicated: 'border-success/40 text-success',
};

const stageIcon: Record<string, typeof Shield> = {
  pending: Clock, active: Zap, detected: Eye, missed: XCircle, contained: CheckCircle2,
};

// ===== Campaign Impact Summary Export =====
const exportCampaignSummary = (campaign: AdversaryCampaign) => {
  const m = campaign.analystMetrics;
  const report = `
═══════════════════════════════════════════════════════════════
  ADVERSARY CAMPAIGN IMPACT SUMMARY
  ${campaign.codename.toUpperCase()} — ${campaign.threatActor}
  Classification: CONFIDENTIAL — IR Team Only
  Generated: ${new Date().toISOString().split('T')[0]}
═══════════════════════════════════════════════════════════════

CAMPAIGN OVERVIEW
  Threat Actor:        ${campaign.threatActor} (${campaign.threatActorType})
  Objective:           ${campaign.objective}
  Target:              ${campaign.targetOrg}
  Status:              ${campaign.status.toUpperCase()}
  Duration:            ${campaign.campaignDurationHours}h
  Stability Impact:    ${campaign.totalStabilityImpact} points

KILL CHAIN PROGRESSION
${campaign.stages.map((s, i) => `  Stage ${i + 1}: ${s.name}
    Tactic:     ${s.tactic} (${s.mitreTechnique})
    Status:     ${s.status.toUpperCase()}
    Targets:    ${s.targetSystems.join(', ')}
    Detection:  ${s.detectionWindow}
    Impact:     ${s.stabilityImpact} stability points
    IOCs:       ${s.iocs.join(' | ')}
`).join('\n')}

ANALYST PERFORMANCE
  Alerts Generated:    ${m.alertsGenerated}
  Alerts Actioned:     ${m.alertsActioned} (${Math.round((m.alertsActioned / m.alertsGenerated) * 100)}%)
  Avg Response Time:   ${m.avgResponseTime}
  Missed Detections:   ${m.missedDetections}
  Correct Escalations: ${m.correctEscalations}
  False Positives:     ${m.falsePositives}
  Stages Detected:     ${m.stagesDetected}/${m.stagesTotal}
  Overall Score:       ${m.overallScore}/100

INDICATORS OF COMPROMISE (FULL LIST)
${campaign.stages.flatMap(s => s.iocs).map(ioc => `  • ${ioc}`).join('\n')}

RECOMMENDATIONS
  • Block all identified C2 domains at perimeter and DNS
  • Rotate credentials for all compromised accounts
  • Conduct forensic imaging of affected endpoints
  • Update detection rules for identified TTPs
  • Schedule tabletop exercise based on campaign findings

═══════════════════════════════════════════════════════════════
  END OF REPORT — Apex Global Holdings IR Team
═══════════════════════════════════════════════════════════════
`.trim();

  const blob = new Blob([report], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${campaign.codename.replace(/\s+/g, '-')}-Impact-Report.txt`;
  a.click();
  URL.revokeObjectURL(url);
};

// ===== Stability Delta Indicator =====
const StabilityImpact = () => {
  const delta = getCampaignStabilityDelta();
  const activeCampaignCount = activeCampaigns.filter(c => c.status === 'active').length;
  return (
    <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <TrendingDown className="w-4 h-4 text-destructive" />
        <div>
          <div className="text-xs font-medium">Active Campaign Stability Impact</div>
          <div className="text-[10px] text-muted-foreground">{activeCampaignCount} active campaign{activeCampaignCount !== 1 ? 's' : ''} degrading enterprise posture</div>
        </div>
      </div>
      <div className="text-xl font-display font-bold text-destructive">{delta}</div>
    </div>
  );
};

// ===== Stage Visualization =====
const StageTimeline = ({ stages }: { stages: CampaignStage[] }) => {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="space-y-0">
      {stages.map((stage, i) => {
        const Icon = stageIcon[stage.status] || Clock;
        const isExpanded = expanded === stage.id;
        return (
          <div key={stage.id}>
            {/* Connector line */}
            {i > 0 && (
              <div className="flex items-center gap-2 pl-4 py-0">
                <div className={cn("w-px h-4 ml-[7px]",
                  stage.status === 'pending' ? 'bg-border/30' : 'bg-primary/40'
                )} />
              </div>
            )}
            <div
              className={cn(
                "rounded-lg border p-2.5 cursor-pointer transition-all hover:bg-secondary/10",
                stage.status === 'active' && "border-destructive/30 bg-destructive/5",
                stage.status === 'detected' && "border-warning/30",
                stage.status === 'contained' && "border-success/30",
                stage.status === 'pending' && "border-border/20 opacity-60",
                isExpanded && "ring-1 ring-primary/20"
              )}
              onClick={() => setExpanded(isExpanded ? null : stage.id)}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2 flex-1 min-w-0">
                  <Icon className={cn("w-4 h-4 mt-0.5 flex-shrink-0",
                    stage.status === 'active' ? 'text-destructive' :
                    stage.status === 'detected' ? 'text-warning' :
                    stage.status === 'contained' ? 'text-success' : 'text-muted-foreground'
                  )} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-mono text-muted-foreground">Stage {stage.id}</span>
                      <span className="text-xs font-medium">{stage.name}</span>
                      <Badge variant="outline" className={cn("text-[8px]", statusColor[stage.status])}>{stage.status}</Badge>
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">
                      {stage.tactic} · {stage.mitreTechnique} · Detection: {stage.detectionWindow} · Impact: {stage.stabilityImpact}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="text-[9px] text-muted-foreground">{stage.alerts.length} alerts</span>
                  {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                </div>
              </div>

              {isExpanded && (
                <div className="mt-2.5 pt-2.5 border-t border-border/30 space-y-2">
                  <div className="text-[11px] text-muted-foreground">{stage.description}</div>

                  {/* Targets */}
                  <div className="flex flex-wrap gap-1">
                    <span className="text-[9px] text-muted-foreground mr-1">Targets:</span>
                    {stage.targetSystems.map(t => (
                      <Badge key={t} variant="outline" className="text-[8px] bg-secondary/20">{t}</Badge>
                    ))}
                  </div>

                  {/* IOCs */}
                  <div>
                    <span className="text-[9px] font-medium">IOCs:</span>
                    <div className="mt-0.5 space-y-0.5">
                      {stage.iocs.map((ioc, j) => (
                        <div key={j} className="text-[9px] font-mono text-muted-foreground bg-secondary/10 rounded px-1.5 py-0.5">{ioc}</div>
                      ))}
                    </div>
                  </div>

                  {/* Alerts */}
                  <div>
                    <span className="text-[9px] font-medium">Cross-Tool Alerts:</span>
                    <div className="mt-1 space-y-0.5">
                      {stage.alerts.map(a => (
                        <div key={a.id} className={cn("flex items-start gap-1.5 text-[10px] rounded px-2 py-1 border", sevBg[a.severity])}>
                          <span className="font-mono text-muted-foreground w-14 flex-shrink-0">{a.time}</span>
                          <span className={cn("font-medium flex-shrink-0", sevColor[a.severity])}>{a.source}</span>
                          <span className="text-foreground/80 flex-1">{a.message}</span>
                          {a.actionTaken && (
                            <Badge variant="outline" className="text-[7px] border-success/30 text-success flex-shrink-0">{a.actionTaken}</Badge>
                          )}
                          {a.requiresAction && !a.actionTaken && (
                            <Badge variant="outline" className="text-[7px] border-warning/30 text-warning animate-pulse flex-shrink-0">ACTION REQUIRED</Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tools triggered */}
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="text-[9px] text-muted-foreground">Tools:</span>
                    {stage.toolsTriggered.map(t => (
                      <span key={t} className="text-[8px] px-1.5 py-0.5 rounded bg-primary/10 text-primary">{t}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ===== Analyst Metrics =====
const AnalystScorecard = ({ metrics }: { metrics: AdversaryCampaign['analystMetrics'] }) => {
  const actionRate = Math.round((metrics.alertsActioned / metrics.alertsGenerated) * 100);
  const detectionRate = Math.round((metrics.stagesDetected / metrics.stagesTotal) * 100);

  return (
    <div className="bg-secondary/20 rounded-lg p-3 border border-border/30">
      <div className="flex items-center gap-1.5 mb-2">
        <Activity className="w-3.5 h-3.5 text-primary" />
        <span className="text-xs font-medium">Analyst Performance</span>
      </div>
      <div className="grid grid-cols-4 gap-2 mb-2">
        <div className="text-center">
          <div className={cn("text-lg font-display font-bold",
            metrics.overallScore >= 80 ? 'text-success' : metrics.overallScore >= 60 ? 'text-warning' : 'text-destructive'
          )}>{metrics.overallScore}</div>
          <div className="text-[8px] text-muted-foreground">Score</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-display font-bold text-foreground">{metrics.avgResponseTime}</div>
          <div className="text-[8px] text-muted-foreground">Avg Response</div>
        </div>
        <div className="text-center">
          <div className={cn("text-lg font-display font-bold", actionRate >= 80 ? 'text-success' : 'text-warning')}>{actionRate}%</div>
          <div className="text-[8px] text-muted-foreground">Action Rate</div>
        </div>
        <div className="text-center">
          <div className={cn("text-lg font-display font-bold", detectionRate >= 80 ? 'text-success' : 'text-warning')}>{detectionRate}%</div>
          <div className="text-[8px] text-muted-foreground">Detection</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-[10px]">
        <div className="flex justify-between"><span className="text-muted-foreground">Alerts Generated</span><span>{metrics.alertsGenerated}</span></div>
        <div className="flex justify-between"><span className="text-muted-foreground">Correct Escalations</span><span className="text-success">{metrics.correctEscalations}</span></div>
        <div className="flex justify-between"><span className="text-muted-foreground">Alerts Actioned</span><span>{metrics.alertsActioned}</span></div>
        <div className="flex justify-between"><span className="text-muted-foreground">False Positives</span><span className={metrics.falsePositives > 2 ? 'text-warning' : ''}>{metrics.falsePositives}</span></div>
        <div className="flex justify-between"><span className="text-muted-foreground">Missed Detections</span><span className={metrics.missedDetections > 0 ? 'text-destructive' : 'text-success'}>{metrics.missedDetections}</span></div>
        <div className="flex justify-between"><span className="text-muted-foreground">Stages Detected</span><span>{metrics.stagesDetected}/{metrics.stagesTotal}</span></div>
      </div>
    </div>
  );
};

// ===== MAIN COMPONENT =====
export const CampaignTracker = () => {
  const [selectedCampaign, setSelectedCampaign] = useState<string>(activeCampaigns[0].id);
  const [activeAlertCount, setActiveAlertCount] = useState(0);

  const campaign = activeCampaigns.find(c => c.id === selectedCampaign) || activeCampaigns[0];

  // Simulate progressive alert injection
  useEffect(() => {
    const totalAlerts = campaign.stages.reduce((a, s) => a + s.alerts.length, 0);
    if (activeAlertCount < totalAlerts) {
      const timer = setTimeout(() => setActiveAlertCount(c => c + 1), 3000);
      return () => clearTimeout(timer);
    }
  }, [activeAlertCount, campaign]);

  const activeStages = campaign.stages.filter(s => s.status === 'active').length;
  const detectedStages = campaign.stages.filter(s => s.status === 'detected' || s.status === 'contained').length;

  return (
    <div className="h-full flex flex-col">
      {/* Header metrics */}
      <div className="grid grid-cols-5 gap-2 p-3 border-b border-border/50">
        {[
          { label: 'Active Campaigns', value: activeCampaigns.filter(c => c.status === 'active').length, color: 'text-destructive' },
          { label: 'Active Stages', value: activeStages, color: activeStages > 0 ? 'text-destructive' : 'text-success' },
          { label: 'Total Alerts', value: campaign.analystMetrics.alertsGenerated, color: 'text-warning' },
          { label: 'Stability Delta', value: campaign.totalStabilityImpact, color: 'text-destructive' },
          { label: 'Analyst Score', value: campaign.analystMetrics.overallScore, color: campaign.analystMetrics.overallScore >= 80 ? 'text-success' : 'text-warning' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-2.5 border border-border/30">
            <div className={cn("text-xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-[10px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex-1 overflow-auto px-3 pb-3">
        {/* Campaign selector */}
        <div className="flex gap-1.5 mt-2 mb-2">
          {activeCampaigns.map(c => (
            <Button key={c.id} variant={selectedCampaign === c.id ? "default" : "outline"} size="sm"
              className="text-[10px] h-7 gap-1" onClick={() => { setSelectedCampaign(c.id); setActiveAlertCount(0); }}>
              <Skull className="w-3 h-3" />
              {c.codename}
              <Badge variant="outline" className={cn("text-[7px] ml-0.5", statusColor[c.status])}>{c.status}</Badge>
            </Button>
          ))}
          <Button variant="outline" size="sm" className="text-[10px] h-7 gap-1 ml-auto"
            onClick={() => exportCampaignSummary(campaign)}>
            <Download className="w-3 h-3" /> Export Report
          </Button>
        </div>

        {/* Campaign header */}
        <div className="bg-card/60 rounded-lg border border-border/30 p-3 mb-3">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Crosshair className={cn("w-4 h-4", campaign.status === 'active' ? 'text-destructive animate-pulse' : 'text-warning')} />
                <span className="font-display font-bold text-sm">{campaign.codename}</span>
                <Badge variant="outline" className={cn("text-[9px]", statusColor[campaign.status])}>{campaign.status}</Badge>
              </div>
              <div className="text-[10px] text-muted-foreground mt-1">
                <span className="text-destructive font-medium">{campaign.threatActor}</span> · {campaign.threatActorType}
              </div>
              <div className="text-[10px] text-muted-foreground mt-0.5">{campaign.objective}</div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-[10px] text-muted-foreground">Duration</div>
              <div className="text-sm font-mono font-bold">{campaign.campaignDurationHours}h</div>
            </div>
          </div>

          {/* Kill chain progress */}
          <div className="mt-2 flex items-center gap-1">
            {campaign.stages.map((s, i) => (
              <div key={s.id} className="flex items-center gap-1 flex-1">
                <div className={cn("h-1.5 rounded-full flex-1",
                  s.status === 'active' ? 'bg-destructive animate-pulse' :
                  s.status === 'detected' ? 'bg-warning' :
                  s.status === 'contained' ? 'bg-success' :
                  s.status === 'missed' ? 'bg-destructive' : 'bg-border/30'
                )} />
                {i < campaign.stages.length - 1 && <ArrowRight className="w-2.5 h-2.5 text-muted-foreground/40 flex-shrink-0" />}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-1 text-[8px] text-muted-foreground">
            {campaign.stages.map(s => (
              <span key={s.id} className="truncate flex-1 text-center">{s.tactic}</span>
            ))}
          </div>
        </div>

        {/* Stability impact */}
        <StabilityImpact />

        {/* Stage timeline */}
        <div className="mt-3 mb-3">
          <div className="text-xs font-medium mb-2 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-primary" />
            Kill Chain — Stage Progression
          </div>
          <StageTimeline stages={campaign.stages} />
        </div>

        {/* Analyst scorecard */}
        <AnalystScorecard metrics={campaign.analystMetrics} />

        {/* Campaign summary */}
        <div className="mt-3 bg-secondary/10 rounded-lg p-2.5 border border-border/20">
          <div className="text-[10px] font-medium mb-1">Campaign Intelligence Summary</div>
          <div className="text-[10px] text-muted-foreground leading-relaxed">{campaign.summary}</div>
        </div>
      </div>
    </div>
  );
};
