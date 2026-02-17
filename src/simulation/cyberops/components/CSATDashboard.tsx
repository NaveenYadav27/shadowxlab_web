// CSAT Dashboard — Stakeholder satisfaction tracking with department breakdown and trends

import { useMemo } from "react";
import { csatEntries, csatTrends, departmentScores } from "@/simulation/cyberops/data/csatData";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import { Star, TrendingUp, MessageSquare, Building2, Clock, ThumbsUp, ThumbsDown, Minus } from "lucide-react";

const sentimentIcon = { positive: ThumbsUp, negative: ThumbsDown, neutral: Minus };
const sentimentColor = { positive: 'text-emerald-400', negative: 'text-destructive', neutral: 'text-yellow-400' };

export const CSATDashboard = () => {
  const overallAvg = useMemo(() => {
    const sum = csatEntries.reduce((a, e) => a + e.rating, 0);
    return Math.round(sum / csatEntries.length * 10) / 10;
  }, []);

  const maturityScore = useMemo(() => {
    const avgResponseTime = csatEntries.filter(e => e.responseTimeMinutes).reduce((a, e) => a + (e.responseTimeMinutes || 0), 0) / csatEntries.filter(e => e.responseTimeMinutes).length;
    return Math.round(Math.min(100, (overallAvg / 5) * 50 + (1 - Math.min(avgResponseTime, 360) / 360) * 50));
  }, [overallAvg]);

  return (
    <TooltipProvider>
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Star className="w-5 h-5 text-yellow-400" />
          <h2 className="font-display text-sm font-bold">CSAT & Stakeholder Feedback</h2>
          <Badge variant="outline" className="text-[9px]">{csatEntries.length} Responses</Badge>
        </div>

        {/* Top Metrics */}
        <div className="grid grid-cols-3 gap-2">
          <Tooltip>
            <TooltipTrigger className="text-left">
              <div className="rounded-lg border border-border/40 bg-card/40 p-3 text-center">
                <p className="text-[9px] text-muted-foreground">Overall CSAT</p>
                <div className="flex items-center justify-center gap-1 mt-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-lg font-bold font-mono">{overallAvg}</span>
                  <span className="text-[10px] text-muted-foreground">/5</span>
                </div>
              </div>
            </TooltipTrigger>
            <TooltipContent className="text-[10px]">Average customer satisfaction across all departments</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger className="text-left">
              <div className="rounded-lg border border-border/40 bg-card/40 p-3 text-center">
                <p className="text-[9px] text-muted-foreground">Maturity Score</p>
                <p className={cn("text-lg font-bold font-mono mt-1", maturityScore >= 70 ? "text-emerald-400" : maturityScore >= 50 ? "text-yellow-400" : "text-destructive")}>{maturityScore}%</p>
              </div>
            </TooltipTrigger>
            <TooltipContent className="text-[10px]">Operational Maturity = CSAT weight (50%) + Response Speed (50%)</TooltipContent>
          </Tooltip>
          <div className="rounded-lg border border-border/40 bg-card/40 p-3 text-center">
            <p className="text-[9px] text-muted-foreground">Sentiment</p>
            <div className="flex items-center justify-center gap-2 mt-1">
              <span className="text-[10px] text-emerald-400">{csatEntries.filter(e => e.sentiment === 'positive').length}👍</span>
              <span className="text-[10px] text-yellow-400">{csatEntries.filter(e => e.sentiment === 'neutral').length}➖</span>
              <span className="text-[10px] text-destructive">{csatEntries.filter(e => e.sentiment === 'negative').length}👎</span>
            </div>
          </div>
        </div>

        {/* Department Scores */}
        <div>
          <p className="text-[10px] font-semibold text-muted-foreground mb-2 flex items-center gap-1"><Building2 className="w-3 h-3" /> Satisfaction by Department</p>
          <div className="grid grid-cols-5 gap-1.5">
            {Object.entries(departmentScores).map(([dept, data]) => (
              <Tooltip key={dept}>
                <TooltipTrigger className="text-left">
                  <div className="rounded border border-border/30 bg-card/30 p-2 text-center">
                    <p className="text-[8px] text-muted-foreground truncate">{dept}</p>
                    <div className="flex items-center justify-center gap-0.5 mt-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      <span className={cn("text-sm font-bold font-mono", data.avg >= 4 ? "text-emerald-400" : data.avg >= 3 ? "text-yellow-400" : "text-destructive")}>{data.avg}</span>
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent className="text-[10px]">{dept}: {data.avg}/5 from {data.count} responses</TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>

        {/* Trend */}
        <div>
          <p className="text-[10px] font-semibold text-muted-foreground mb-2 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> CSAT Trend (6 Weeks)</p>
          <div className="flex items-end gap-1 h-16">
            {csatTrends.map((t, i) => {
              const height = (t.avgRating / 5) * 100;
              return (
                <Tooltip key={i}>
                  <TooltipTrigger className="flex-1">
                    <div className="flex flex-col items-center">
                      <div className={cn("w-full rounded-t transition-all", t.avgRating >= 4 ? "bg-emerald-500/50" : t.avgRating >= 3.5 ? "bg-yellow-500/50" : "bg-destructive/50")}
                        style={{ height: `${height}%` }} />
                      <span className="text-[7px] text-muted-foreground mt-0.5">{t.period.replace('Week ', 'W')}</span>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="text-[10px]">{t.period}: {t.avgRating}/5 ({t.totalResponses} responses)</TooltipContent>
                </Tooltip>
              );
            })}
          </div>
        </div>

        {/* Recent Feedback */}
        <div>
          <p className="text-[10px] font-semibold text-muted-foreground mb-2 flex items-center gap-1"><MessageSquare className="w-3 h-3" /> Recent Feedback</p>
          <div className="space-y-1.5 max-h-48 overflow-y-auto">
            {csatEntries.slice(0, 6).map(entry => {
              const SentIcon = sentimentIcon[entry.sentiment];
              return (
                <div key={entry.id} className="px-2.5 py-2 rounded border border-border/20 bg-card/20">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                      <Badge variant="outline" className="text-[8px]">{entry.department}</Badge>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={cn("w-2.5 h-2.5", i < entry.rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground/20")} />
                        ))}
                      </div>
                    </div>
                    <SentIcon className={cn("w-3 h-3", sentimentColor[entry.sentiment])} />
                  </div>
                  <p className="text-[10px] text-muted-foreground">{entry.feedback}</p>
                  <div className="flex justify-between mt-1 text-[8px] text-muted-foreground/60">
                    <span>{new Date(entry.timestamp).toLocaleDateString()}</span>
                    {entry.responseTimeMinutes && <span className="flex items-center gap-0.5"><Clock className="w-2 h-2" /> Response: {entry.responseTimeMinutes}m</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
};
