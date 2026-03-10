import React, { useState } from 'react';
import { PHISHING_CAMPAIGN, MITRE_TECHNIQUES, type AttackStage } from '@/simulation/soc-training/data/module5Data';
import { cn } from '@/lib/utils';
import { Crosshair, ChevronRight, Shield, AlertTriangle, Eye, Target, Zap, Lock } from 'lucide-react';

const stageIcons = [Target, Eye, Zap, AlertTriangle, Lock, Crosshair, Shield];

export const AttackChainSimulator: React.FC = () => {
  const [view, setView] = useState<'killchain' | 'mitre'>('killchain');
  const [activeStage, setActiveStage] = useState(0);
  const [revealedStages, setRevealedStages] = useState<Set<number>>(new Set([0]));

  const campaign = PHISHING_CAMPAIGN;
  const stage = campaign.stages[activeStage];

  const unlockNextStage = () => {
    if (activeStage < campaign.stages.length - 1) {
      const next = activeStage + 1;
      setRevealedStages(prev => new Set([...prev, next]));
      setActiveStage(next);
    }
  };

  const diffColors = { 'easy': 'text-emerald-400 bg-emerald-500/10', 'moderate': 'text-amber-400 bg-amber-500/10', 'hard': 'text-orange-400 bg-orange-500/10', 'very hard': 'text-red-400 bg-red-500/10' };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {[
          { id: 'killchain' as const, label: 'Attack Kill Chain', icon: Crosshair },
          { id: 'mitre' as const, label: 'MITRE ATT&CK Techniques', icon: Target },
        ].map(tab => (
          <button key={tab.id} onClick={() => setView(tab.id)} className={cn('flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all', view === tab.id ? 'bg-primary/10 text-primary border border-primary/30' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30')}>
            <tab.icon className="w-3.5 h-3.5" /> {tab.label}
          </button>
        ))}
      </div>

      {view === 'killchain' && (
        <>
          {/* Campaign Header */}
          <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Crosshair className="w-5 h-5 text-red-400" />
              <h3 className="font-bold text-foreground">{campaign.name}</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[10px]">
              <div><span className="text-muted-foreground">Threat Actor:</span> <span className="text-foreground">{campaign.threatActor}</span></div>
              <div><span className="text-muted-foreground">Target:</span> <span className="text-foreground">{campaign.targetSector}</span></div>
              <div><span className="text-muted-foreground">Duration:</span> <span className="text-foreground">{campaign.totalDuration}</span></div>
              <div><span className="text-muted-foreground">Detection Rate:</span> <span className="text-foreground">{campaign.detectionRate}%</span></div>
            </div>
            <p className="text-[10px] text-red-400 mt-2">{campaign.businessImpact}</p>
          </div>

          {/* Stage Timeline */}
          <div className="flex items-center gap-1 overflow-x-auto pb-2">
            {campaign.stages.map((s, i) => {
              const Icon = stageIcons[i] || Shield;
              const isRevealed = revealedStages.has(i);
              const isActive = activeStage === i;
              return (
                <React.Fragment key={s.id}>
                  <button
                    onClick={() => isRevealed && setActiveStage(i)}
                    disabled={!isRevealed}
                    className={cn('flex flex-col items-center gap-1 px-3 py-2 rounded-lg min-w-[80px] text-center transition-all', isActive ? 'bg-red-500/10 border border-red-500/30' : isRevealed ? 'bg-card/50 border border-border/30 hover:border-primary/30 cursor-pointer' : 'bg-secondary/10 border border-border/20 opacity-40 cursor-not-allowed')}
                  >
                    <Icon className={cn('w-4 h-4', isActive ? 'text-red-400' : 'text-muted-foreground')} />
                    <span className={cn('text-[9px] font-medium', isActive ? 'text-red-400' : 'text-muted-foreground')}>{s.name}</span>
                  </button>
                  {i < campaign.stages.length - 1 && <ChevronRight className="w-3 h-3 text-muted-foreground/30 shrink-0" />}
                </React.Fragment>
              );
            })}
          </div>

          {/* Active Stage Detail */}
          <div className="p-4 rounded-xl bg-card/50 border border-border/30 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-foreground">Stage {stage.stage}: {stage.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-secondary/30 text-muted-foreground">{stage.killChainPhase}</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-info/10 text-info font-mono">{stage.mitrePhase}</span>
                  <span className={cn('text-[9px] px-1.5 py-0.5 rounded', diffColors[stage.difficultyToDetect])}>Detection: {stage.difficultyToDetect}</span>
                  <span className="text-[9px] text-muted-foreground">Window: {stage.timeWindow}</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">{stage.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-red-500/5 border border-red-500/20">
                <div className="text-[10px] font-semibold text-red-400 mb-1.5">🔴 Attacker Actions</div>
                {stage.attackerActions.map((a, i) => <div key={i} className="text-[10px] text-muted-foreground mb-0.5">• {a}</div>)}
              </div>
              <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
                <div className="text-[10px] font-semibold text-emerald-400 mb-1.5">🟢 Defender Actions</div>
                {stage.defenderActions.map((a, i) => <div key={i} className="text-[10px] text-muted-foreground mb-0.5">• {a}</div>)}
              </div>
              <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
                <div className="text-[10px] font-semibold text-amber-400 mb-1.5">🟡 Indicators</div>
                {stage.indicators.map((ind, i) => <div key={i} className="text-[10px] text-muted-foreground mb-0.5">• {ind}</div>)}
              </div>
              <div className="p-3 rounded-lg bg-info/5 border border-info/20">
                <div className="text-[10px] font-semibold text-info mb-1.5">🔵 Detection Opportunities</div>
                {stage.detectionOpportunities.map((d, i) => <div key={i} className="text-[10px] text-muted-foreground mb-0.5">• {d}</div>)}
              </div>
            </div>

            {activeStage < campaign.stages.length - 1 && (
              <button onClick={unlockNextStage} className="w-full py-2 rounded-lg bg-primary/10 text-primary border border-primary/30 text-xs font-medium hover:bg-primary/20 transition-all">
                Advance to Stage {activeStage + 2}: {campaign.stages[activeStage + 1].name} →
              </button>
            )}
          </div>
        </>
      )}

      {view === 'mitre' && (
        <div className="space-y-2">
          <div className="text-[10px] text-muted-foreground mb-2">MITRE ATT&CK techniques observed in this campaign</div>
          {MITRE_TECHNIQUES.map(tech => (
            <div key={tech.id} className="p-3 rounded-lg bg-card/50 border border-border/30">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-primary font-semibold">{tech.id}</span>
                  <span className="text-xs font-semibold text-foreground">{tech.name}</span>
                </div>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">{tech.tactic}</span>
              </div>
              <p className="text-[10px] text-muted-foreground mb-2">{tech.description}</p>
              <div className="space-y-1.5">
                <div className="p-2 rounded bg-secondary/10">
                  <div className="text-[9px] text-info font-medium">Detection</div>
                  <p className="text-[10px] text-muted-foreground">{tech.detection}</p>
                </div>
                <div className="p-2 rounded bg-secondary/10">
                  <div className="text-[9px] text-amber-400 font-medium">Real-World Example</div>
                  <p className="text-[10px] text-muted-foreground">{tech.realWorldExample}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {tech.platforms.map((p, i) => <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-secondary/30 text-muted-foreground">{p}</span>)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
