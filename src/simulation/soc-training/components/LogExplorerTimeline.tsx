import React, { useState, useMemo } from 'react';
import { LOG_SOURCES, INVESTIGATION_LOGS, TIMELINE_EVENTS, type LogEntry, type TimelineEvent } from '@/simulation/soc-training/data/module6Data';
import { cn } from '@/lib/utils';
import { FileText, Clock, Database, Search, AlertTriangle, ChevronDown, ChevronUp, Eye, EyeOff } from 'lucide-react';

export const LogExplorerTimeline: React.FC = () => {
  const [view, setView] = useState<'sources' | 'logs' | 'timeline'>('sources');
  const [searchTerm, setSearchTerm] = useState('');
  const [showSignificantOnly, setShowSignificantOnly] = useState(false);
  const [showAttackOnly, setShowAttackOnly] = useState(false);
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);
  const [selectedSourceType, setSelectedSourceType] = useState<string>('all');

  const filteredLogs = useMemo(() => INVESTIGATION_LOGS.filter(l => {
    if (showSignificantOnly && !l.isSignificant) return false;
    if (selectedSourceType !== 'all' && l.sourceType !== selectedSourceType) return false;
    if (searchTerm) {
      const s = searchTerm.toLowerCase();
      return l.message.toLowerCase().includes(s) || l.source.toLowerCase().includes(s) || l.rawLog.toLowerCase().includes(s);
    }
    return true;
  }), [showSignificantOnly, selectedSourceType, searchTerm]);

  const filteredTimeline = TIMELINE_EVENTS.filter(e => !showAttackOnly || e.isPartOfAttack);

  const sevColors = { info: 'text-info border-info/30 bg-info/10', warning: 'text-amber-400 border-amber-500/30 bg-amber-500/10', error: 'text-orange-400 border-orange-500/30 bg-orange-500/10', critical: 'text-red-400 border-red-500/30 bg-red-500/10' };
  const typeColors: Record<string, string> = { authentication: 'bg-info/10 text-info', process: 'bg-primary/10 text-primary', network: 'bg-amber-500/10 text-amber-400', file: 'bg-emerald-500/10 text-emerald-400', registry: 'bg-orange-500/10 text-orange-400', service: 'bg-violet-500/10 text-violet-400', alert: 'bg-red-500/10 text-red-400' };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {[
          { id: 'sources' as const, label: 'Log Sources', icon: Database },
          { id: 'logs' as const, label: 'Log Explorer', icon: FileText },
          { id: 'timeline' as const, label: 'Timeline Builder', icon: Clock },
        ].map(tab => (
          <button key={tab.id} onClick={() => setView(tab.id)} className={cn('flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all', view === tab.id ? 'bg-primary/10 text-primary border border-primary/30' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30')}>
            <tab.icon className="w-3.5 h-3.5" /> {tab.label}
          </button>
        ))}
      </div>

      {view === 'sources' && (
        <div className="space-y-3">
          <div className="text-[10px] text-muted-foreground">{LOG_SOURCES.length} log sources integrated</div>
          {LOG_SOURCES.map(src => (
            <div key={src.id} className="p-4 rounded-lg bg-card/50 border border-border/30 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground">{src.name}</span>
                </div>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="text-muted-foreground">{src.eventsPerDay.toLocaleString()} events/day</span>
                  <span className={cn('px-1.5 py-0.5 rounded', src.siemIntegrated ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400')}>{src.siemIntegrated ? 'SIEM ✓' : 'Not Integrated'}</span>
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground">{src.description}</p>
              <div className="text-[10px] text-muted-foreground">Format: <span className="font-mono text-foreground">{src.format}</span> • Retention: {src.retentionDays} days</div>
              <div className="space-y-1 mt-2">
                <div className="text-[10px] font-medium text-foreground">Key Security Events</div>
                {src.keyEventIds.map((evt, i) => (
                  <div key={i} className="flex items-start gap-2 p-1.5 rounded bg-secondary/10">
                    <span className="text-[9px] font-mono text-primary min-w-[60px]">{evt.id}</span>
                    <div>
                      <span className="text-[10px] text-foreground">{evt.description}</span>
                      <span className="text-[10px] text-muted-foreground ml-2">— {evt.securityRelevance}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {view === 'logs' && (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input type="text" placeholder="Search logs..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-8 pr-3 py-2 rounded-lg bg-card/50 border border-border/30 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50" />
            </div>
            <select value={selectedSourceType} onChange={e => setSelectedSourceType(e.target.value)} className="px-2 py-2 rounded-lg bg-card/50 border border-border/30 text-xs text-foreground">
              <option value="all">All Sources</option>
              <option value="windows_event">Windows Event</option>
              <option value="edr">EDR</option>
              <option value="firewall">Firewall</option>
              <option value="dns">DNS</option>
            </select>
            <button onClick={() => setShowSignificantOnly(!showSignificantOnly)} className={cn('flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-all', showSignificantOnly ? 'bg-red-500/10 text-red-400 border-red-500/30' : 'text-muted-foreground border-border/30')}>
              {showSignificantOnly ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {showSignificantOnly ? 'Key Events' : 'All Events'}
            </button>
          </div>
          <div className="text-[10px] text-muted-foreground">{filteredLogs.length} log entries</div>
          <div className="space-y-1.5">
            {filteredLogs.map(log => (
              <div key={log.id} className={cn('rounded-lg border transition-all', log.isSignificant ? 'bg-warning/5 border-warning/20' : 'bg-card/50 border-border/30')}>
                <button onClick={() => setExpandedLogId(expandedLogId === log.id ? null : log.id)} className="w-full text-left p-3">
                  <div className="flex items-center justify-between mb-0.5">
                    <div className="flex items-center gap-2">
                      {log.isSignificant && <AlertTriangle className="w-3 h-3 text-warning" />}
                      <span className="text-[10px] font-mono text-muted-foreground">{log.timestamp.replace('T', ' ').replace('Z', '')}</span>
                      <span className={cn('text-[9px] px-1.5 py-0.5 rounded-full border', sevColors[log.severity])}>{log.severity}</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-secondary/30 text-muted-foreground">{log.sourceType}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-foreground">{log.source}</span>
                      {log.eventId && <span className="text-[9px] text-primary">ID:{log.eventId}</span>}
                      {expandedLogId === log.id ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </div>
                  </div>
                  <p className="text-xs text-foreground">{log.message}</p>
                </button>
                {expandedLogId === log.id && (
                  <div className="px-3 pb-3 space-y-2">
                    <div className="p-2 rounded bg-secondary/10">
                      <div className="text-[9px] text-muted-foreground mb-0.5">Raw Log</div>
                      <div className="text-[10px] font-mono text-foreground break-all">{log.rawLog}</div>
                    </div>
                    {log.significanceNote && (
                      <div className="p-2 rounded bg-warning/5 border border-warning/20">
                        <div className="text-[9px] text-warning font-medium">Analysis</div>
                        <p className="text-[10px] text-muted-foreground">{log.significanceNote}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'timeline' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-[10px] text-muted-foreground">Incident Timeline — {filteredTimeline.length} events</div>
            <button onClick={() => setShowAttackOnly(!showAttackOnly)} className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded text-[10px] font-medium border transition-all', showAttackOnly ? 'bg-red-500/10 text-red-400 border-red-500/30' : 'text-muted-foreground border-border/30')}>
              {showAttackOnly ? 'Attack Events Only' : 'All Events'}
            </button>
          </div>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-border/30" />
            <div className="space-y-3">
              {filteredTimeline.map(evt => (
                <div key={evt.id} className="relative pl-10">
                  <div className={cn('absolute left-2.5 top-2 w-3 h-3 rounded-full border-2', evt.isPartOfAttack ? (evt.severity === 'critical' ? 'bg-red-400 border-red-500' : 'bg-amber-400 border-amber-500') : 'bg-secondary border-border')} />
                  <div className={cn('p-3 rounded-lg border', evt.isPartOfAttack ? 'bg-red-500/5 border-red-500/20' : 'bg-card/50 border-border/30')}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-muted-foreground">{evt.timestamp.replace('T', ' ').replace('Z', '')}</span>
                        <span className={cn('text-[9px] px-1.5 py-0.5 rounded', typeColors[evt.type] || 'bg-secondary/30 text-muted-foreground')}>{evt.type}</span>
                        {evt.attackPhase && <span className="text-[9px] px-1.5 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">{evt.attackPhase}</span>}
                      </div>
                      <span className="text-[10px] font-mono text-muted-foreground">{evt.source}</span>
                    </div>
                    <p className="text-xs text-foreground">{evt.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
