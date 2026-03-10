import React, { useState } from 'react';
import { incidentScenarios, type IncidentScenario } from '../data/incidentScenarios';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { AlertTriangle, Clock, DollarSign, Scale, Shield, Users, ChevronDown, ChevronUp } from 'lucide-react';

const severityColors = { low: 'text-green-400', medium: 'text-yellow-400', high: 'text-orange-400', critical: 'text-red-400' };
const priorityColors = { P1: 'bg-red-500/20 text-red-400', P2: 'bg-orange-500/20 text-orange-400', P3: 'bg-yellow-500/20 text-yellow-400', P4: 'bg-green-500/20 text-green-400' };

export const BusinessImpactConsole: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(incidentScenarios[0].id);
  const [expandedSection, setExpandedSection] = useState<string | null>('impacts');
  const selected = incidentScenarios.find(s => s.id === selectedId)!;

  const toggle = (s: string) => setExpandedSection(expandedSection === s ? null : s);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {incidentScenarios.map(s => (
          <button key={s.id} onClick={() => { setSelectedId(s.id); setExpandedSection('impacts'); }}
            className={cn('text-left p-3 rounded-lg border transition-all', selectedId === s.id ? 'border-primary bg-primary/5' : 'border-border/50 bg-card/30 hover:border-primary/30')}>
            <div className="flex items-center gap-2">
              <Badge className={cn('text-[10px]', priorityColors[s.socPriority])}>{s.socPriority}</Badge>
              <span className="text-sm font-semibold truncate">{s.title}</span>
            </div>
            <div className="text-xs text-muted-foreground mt-1">{s.type} — {s.totalFinancialImpact}</div>
          </button>
        ))}
      </div>

      <div className="border border-border/50 rounded-lg bg-card/30 overflow-hidden">
        <div className="p-4 border-b border-border/30">
          <div className="flex items-center gap-2 mb-2">
            <Badge className={cn('text-[10px]', priorityColors[selected.socPriority])}>{selected.socPriority}</Badge>
            <h3 className="font-semibold">{selected.title}</h3>
          </div>
          <p className="text-xs text-muted-foreground">{selected.description}</p>
          <div className="mt-2 text-xs"><span className="text-muted-foreground">Attack Vector:</span> <span className="font-mono text-primary">{selected.attackVector}</span></div>
        </div>

        {/* Timeline */}
        <button onClick={() => toggle('timeline')} className="w-full flex items-center justify-between p-3 border-b border-border/30 hover:bg-secondary/10">
          <span className="text-sm font-semibold flex items-center gap-2"><Clock className="w-4 h-4 text-primary" />Attack Timeline</span>
          {expandedSection === 'timeline' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSection === 'timeline' && (
          <div className="p-4 space-y-2 bg-background/30">
            {selected.timeline.map((t, i) => (
              <div key={i} className="flex gap-3 text-xs">
                <span className="font-mono text-primary w-16 shrink-0">{t.time}</span>
                <span className="text-muted-foreground">{t.event}</span>
              </div>
            ))}
          </div>
        )}

        {/* Impact Assessment */}
        <button onClick={() => toggle('impacts')} className="w-full flex items-center justify-between p-3 border-b border-border/30 hover:bg-secondary/10">
          <span className="text-sm font-semibold flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-yellow-400" />Business Impact Assessment</span>
          {expandedSection === 'impacts' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSection === 'impacts' && (
          <div className="p-4 space-y-3 bg-background/30">
            {selected.impacts.map((imp, i) => (
              <div key={i} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">{imp.category}</span>
                  <span className={cn('text-[10px] font-bold uppercase', severityColors[imp.severity])}>{imp.severity}</span>
                </div>
                <Progress value={imp.value} className="h-2" />
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>{imp.description}</span>
                  <span className="font-mono shrink-0 ml-2">{imp.financialImpact}</span>
                </div>
              </div>
            ))}
            <div className="border-t border-border/30 pt-3 flex items-center justify-between">
              <span className="text-sm font-bold flex items-center gap-2"><DollarSign className="w-4 h-4 text-yellow-400" />Total Estimated Impact</span>
              <span className="font-mono font-bold text-red-400">{selected.totalFinancialImpact}</span>
            </div>
          </div>
        )}

        {/* Regulatory & Escalation */}
        <button onClick={() => toggle('regulatory')} className="w-full flex items-center justify-between p-3 border-b border-border/30 hover:bg-secondary/10">
          <span className="text-sm font-semibold flex items-center gap-2"><Scale className="w-4 h-4 text-blue-400" />Regulatory & Escalation</span>
          {expandedSection === 'regulatory' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSection === 'regulatory' && (
          <div className="p-4 space-y-3 bg-background/30">
            <div><span className="text-xs font-semibold text-muted-foreground">Regulatory Exposure:</span>
              <ul className="mt-1 space-y-1">{selected.regulatoryExposure.map((r, i) => <li key={i} className="text-xs text-yellow-400 flex items-center gap-2"><AlertTriangle className="w-3 h-3 shrink-0" />{r}</li>)}</ul>
            </div>
            <div><span className="text-xs font-semibold text-muted-foreground">Escalation Required:</span>
              <div className="flex flex-wrap gap-1 mt-1">{selected.escalationRequired.map(e => <Badge key={e} variant="outline" className="text-[10px]">{e}</Badge>)}</div>
            </div>
          </div>
        )}

        {/* Lessons Learned */}
        <button onClick={() => toggle('lessons')} className="w-full flex items-center justify-between p-3 hover:bg-secondary/10">
          <span className="text-sm font-semibold flex items-center gap-2"><Shield className="w-4 h-4 text-green-400" />Lessons Learned</span>
          {expandedSection === 'lessons' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSection === 'lessons' && (
          <div className="p-4 bg-background/30">
            <ul className="space-y-2">{selected.lessonsLearned.map((l, i) => <li key={i} className="text-xs text-muted-foreground flex gap-2"><span className="text-primary shrink-0">→</span>{l}</li>)}</ul>
          </div>
        )}
      </div>
    </div>
  );
};
