// Simulation Control Panel — Admin controls for pause/resume, difficulty, scenario injection

import { useState } from "react";
import { useCyberOPSState } from "@/simulation/cyberops/state/CyberOPSStateEngine";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import { Settings, Play, Pause, RotateCcw, Zap, AlertTriangle, Shield, FileCheck, Flame, ChevronUp, ChevronDown } from "lucide-react";

interface ScenarioPreset {
  id: string;
  name: string;
  description: string;
  icon: typeof Shield;
  alertCount: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

const scenarioPresets: ScenarioPreset[] = [
  { id: 'normal', name: 'Normal Day', description: 'Standard alert volume — routine monitoring', icon: Shield, alertCount: 2, severity: 'medium' },
  { id: 'breach', name: 'Active Breach', description: 'Multiple critical alerts — incident in progress', icon: Flame, alertCount: 5, severity: 'critical' },
  { id: 'apt', name: 'APT Campaign', description: 'Low-and-slow attack — requires threat hunting', icon: AlertTriangle, alertCount: 4, severity: 'high' },
  { id: 'audit', name: 'Compliance Audit', description: 'GRC-focused — audit documentation required', icon: FileCheck, alertCount: 3, severity: 'medium' },
];

export const SimulationControlPanel = () => {
  const { state, dispatch } = useCyberOPSState();
  const [isExpanded, setIsExpanded] = useState(false);
  const [difficulty, setDifficulty] = useState(50);
  const [injectionLog, setInjectionLog] = useState<{ time: string; text: string }[]>([]);

  const injectScenario = (preset: ScenarioPreset) => {
    // Inject multiple alerts for the scenario
    for (let i = 0; i < preset.alertCount; i++) {
      setTimeout(() => {
        dispatch({
          type: 'LOG_EVENT',
          event: {
            id: `SCN-${Date.now()}-${i}`,
            timestamp: Date.now(),
            source: 'Simulation Control',
            text: `Scenario "${preset.name}" — Alert ${i + 1}/${preset.alertCount} injected`,
            severity: preset.severity === 'critical' ? 'critical' : preset.severity === 'high' ? 'warning' : 'info',
            tools: [],
          },
        });
      }, i * 500);
    }
    setInjectionLog(prev => [{ time: new Date().toLocaleTimeString(), text: `Injected: ${preset.name} (${preset.alertCount} alerts)` }, ...prev].slice(0, 20));
  };

  const handleReset = () => {
    // Reset is handled by refreshing the state — dispatch multiple resolves
    state.alerts.filter(a => a.stage !== 'resolved' && a.stage !== 'closed').forEach(alert => {
      dispatch({ type: 'ADVANCE_ALERT', alertId: alert.id, newStage: 'resolved', analyst: 'System', tool: 'control-panel' });
    });
    setInjectionLog(prev => [{ time: new Date().toLocaleTimeString(), text: 'Simulation reset — all alerts resolved' }, ...prev].slice(0, 20));
  };

  return (
    <TooltipProvider>
      <div className="fixed bottom-4 right-4 z-50">
        <div className={cn("rounded-lg border border-primary/30 bg-card/95 backdrop-blur-sm shadow-xl transition-all", isExpanded ? "w-80" : "w-auto")}>
          {/* Toggle Header */}
          <button onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 px-3 py-2 w-full hover:bg-muted/10 transition-colors cursor-pointer rounded-lg">
            <Settings className="w-4 h-4 text-primary animate-spin" style={{ animationDuration: '8s' }} />
            <span className="text-[11px] font-semibold">Simulation Control</span>
            <div className="flex items-center gap-1 ml-auto">
              <Badge className={cn("text-[8px] border-0", state.isPaused ? "bg-yellow-500/20 text-yellow-400" : "bg-emerald-500/20 text-emerald-400")}>
                {state.isPaused ? 'PAUSED' : 'LIVE'}
              </Badge>
              {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
            </div>
          </button>

          {isExpanded && (
            <div className="px-3 pb-3 space-y-3 border-t border-border/20">
              {/* Playback Controls */}
              <div className="flex items-center gap-2 mt-2">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button size="sm" variant={state.isPaused ? "default" : "outline"} className="h-7 text-[10px]" onClick={() => dispatch({ type: 'TOGGLE_PAUSE' })}>
                      {state.isPaused ? <Play className="w-3 h-3 mr-1" /> : <Pause className="w-3 h-3 mr-1" />}
                      {state.isPaused ? 'Resume' : 'Pause'}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent className="text-[10px]">{state.isPaused ? 'Resume alert injection and auto-progression' : 'Pause all simulation activity'}</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button size="sm" variant="outline" className="h-7 text-[10px]" onClick={handleReset}>
                      <RotateCcw className="w-3 h-3 mr-1" /> Reset
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent className="text-[10px]">Resolve all active alerts and reset metrics</TooltipContent>
                </Tooltip>
                <div className="ml-auto text-[9px] text-muted-foreground font-mono">
                  Tick: {state.tick}
                </div>
              </div>

              {/* Difficulty Slider */}
              <div>
                <div className="flex justify-between text-[9px] text-muted-foreground mb-1">
                  <span>Difficulty</span>
                  <span className={cn("font-mono", difficulty > 70 ? "text-destructive" : difficulty > 40 ? "text-yellow-400" : "text-emerald-400")}>
                    {difficulty < 30 ? 'Easy' : difficulty < 60 ? 'Normal' : difficulty < 80 ? 'Hard' : 'Expert'}
                  </span>
                </div>
                <Slider value={[difficulty]} onValueChange={([v]) => setDifficulty(v)} min={10} max={100} step={10} className="w-full" />
              </div>

              {/* Scenario Presets */}
              <div>
                <p className="text-[9px] font-semibold text-muted-foreground mb-1.5 flex items-center gap-1"><Zap className="w-3 h-3" /> Scenario Presets</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {scenarioPresets.map(preset => {
                    const Icon = preset.icon;
                    return (
                      <Tooltip key={preset.id}>
                        <TooltipTrigger asChild>
                          <button onClick={() => injectScenario(preset)}
                            className="text-left px-2 py-1.5 rounded border border-border/30 bg-card/30 hover:border-primary/40 transition-colors cursor-pointer">
                            <div className="flex items-center gap-1.5">
                              <Icon className="w-3 h-3 text-primary" />
                              <span className="text-[10px] font-semibold">{preset.name}</span>
                            </div>
                            <p className="text-[8px] text-muted-foreground mt-0.5">{preset.alertCount} alerts</p>
                          </button>
                        </TooltipTrigger>
                        <TooltipContent className="text-[10px]">{preset.description}</TooltipContent>
                      </Tooltip>
                    );
                  })}
                </div>
              </div>

              {/* Injection Log */}
              {injectionLog.length > 0 && (
                <div>
                  <p className="text-[9px] font-semibold text-muted-foreground mb-1">Event Log</p>
                  <div className="max-h-20 overflow-y-auto space-y-0.5">
                    {injectionLog.map((log, i) => (
                      <div key={i} className="text-[9px] text-muted-foreground flex gap-1">
                        <span className="font-mono text-primary/60">{log.time}</span>
                        <span>{log.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </TooltipProvider>
  );
};
