// SHADOWXLAB - GRC Dashboard Panel
import React from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { EntityDetail } from './EntityDetailDrawer';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { FileCheck, AlertTriangle, Shield } from 'lucide-react';

interface GRCPanelProps {
  onEntityClick: (entity: EntityDetail) => void;
}

export const GRCPanel: React.FC<GRCPanelProps> = ({ onEntityClick }) => {
  const { state } = useEnterprise();
  const { controls, auditFindings } = state;

  const handleControlClick = (ctl: typeof controls[0]) => {
    onEntityClick({
      type: 'control',
      title: ctl.title,
      subtitle: `${ctl.framework.toUpperCase()} · ${ctl.controlId}`,
      status: ctl.status,
      fields: [
        { label: 'Framework', value: ctl.framework.toUpperCase() },
        { label: 'Control ID', value: ctl.controlId },
        { label: 'Status', value: ctl.status, highlight: ctl.status !== 'compliant' },
        { label: 'Risk Level', value: ctl.riskLevel, highlight: ctl.riskLevel === 'critical' || ctl.riskLevel === 'high' },
        { label: 'Owner', value: ctl.owner },
        { label: 'Last Assessed', value: ctl.lastAssessed.toLocaleDateString() },
        { label: 'Evidence', value: ctl.evidence.length > 0 ? ctl.evidence.join(', ') : 'None', highlight: ctl.evidence.length === 0 },
      ],
    });
  };

  const compliant = controls.filter(c => c.status === 'compliant').length;
  const nonCompliant = controls.filter(c => c.status === 'non_compliant').length;
  const partial = controls.filter(c => c.status === 'partial').length;
  const pct = controls.length > 0 ? Math.round((compliant / controls.length) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="flex items-center gap-4 text-xs flex-wrap">
        <div className="flex items-center gap-1.5">
          <FileCheck className="w-3.5 h-3.5 text-primary" />
          <span className="font-semibold">{controls.length} Controls</span>
        </div>
        <span className={cn('font-mono font-semibold', pct >= 80 ? 'text-emerald-400' : pct >= 60 ? 'text-amber-400' : 'text-destructive')}>
          {pct}% Compliant
        </span>
        {nonCompliant > 0 && (
          <Badge variant="outline" className="bg-destructive/20 text-destructive border-destructive/30 text-xs">
            {nonCompliant} Non-Compliant
          </Badge>
        )}
        {partial > 0 && (
          <Badge variant="outline" className="bg-amber-500/20 text-amber-400 border-amber-500/30 text-xs">
            {partial} Partial
          </Badge>
        )}
      </div>

      {/* Controls by framework */}
      <div className="space-y-1.5">
        {controls.map(ctl => (
          <button
            key={ctl.id}
            onClick={() => handleControlClick(ctl)}
            className={cn(
              'w-full flex items-center gap-3 p-3 rounded-lg border text-left text-xs transition-colors hover:border-primary/30',
              ctl.status === 'non_compliant' ? 'border-destructive/30 bg-destructive/5' :
              ctl.status === 'partial' ? 'border-amber-500/30 bg-amber-500/5' :
              'border-border/30 bg-secondary/10'
            )}
          >
            <div className={cn(
              'w-2 h-2 rounded-full flex-shrink-0',
              ctl.status === 'compliant' ? 'bg-emerald-400' :
              ctl.status === 'partial' ? 'bg-amber-400' :
              ctl.status === 'non_compliant' ? 'bg-destructive' : 'bg-muted-foreground'
            )} />
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate">{ctl.title}</div>
              <div className="text-muted-foreground">{ctl.framework.toUpperCase()} · {ctl.controlId}</div>
            </div>
            <Badge variant="outline" className="text-[10px]">{ctl.riskLevel}</Badge>
          </button>
        ))}
      </div>

      {/* Audit findings */}
      {auditFindings.length > 0 && (
        <div className="space-y-1.5">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase">Audit Findings</h4>
          {auditFindings.slice(0, 4).map(finding => (
            <div key={finding.id} className={cn(
              'flex items-center gap-2 p-2 rounded border text-xs',
              finding.type === 'critical' ? 'border-destructive/30 bg-destructive/5' :
              finding.type === 'major' ? 'border-amber-500/30 bg-amber-500/5' :
              'border-border/30 bg-secondary/5'
            )}>
              <AlertTriangle className={cn('w-3 h-3 flex-shrink-0',
                finding.type === 'critical' ? 'text-destructive' : 'text-amber-400'
              )} />
              <span className="truncate flex-1">{finding.title}</span>
              <Badge variant="outline" className="text-[10px]">{finding.status}</Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
