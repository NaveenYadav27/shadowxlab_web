// SHADOWXLAB - Clickable Entity Detail Drawer
// Drill-down panel for any enterprise entity

import React from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface EntityDetail {
  type: 'asset' | 'employee' | 'transaction' | 'account' | 'resource' | 'control' | 'event' | 'pressure';
  title: string;
  subtitle?: string;
  status?: string;
  statusColor?: string;
  fields: { label: string; value: string | number | boolean; highlight?: boolean }[];
  linkedEntities?: { type: string; id: string; label: string }[];
  timeline?: { time: string; action: string; severity?: 'info' | 'warning' | 'critical' }[];
}

interface EntityDetailDrawerProps {
  entity: EntityDetail | null;
  open: boolean;
  onClose: () => void;
  onNavigate?: (type: string, id: string) => void;
}

const statusColors: Record<string, string> = {
  healthy: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  active: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  running: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  compliant: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  completed: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  degraded: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  partial: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  pending: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  flagged: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  misconfigured: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  down: 'bg-destructive/20 text-destructive border-destructive/30',
  compromised: 'bg-destructive/20 text-destructive border-destructive/30',
  locked: 'bg-destructive/20 text-destructive border-destructive/30',
  non_compliant: 'bg-destructive/20 text-destructive border-destructive/30',
  critical: 'bg-destructive/20 text-destructive border-destructive/30',
  terminated: 'bg-destructive/20 text-destructive border-destructive/30',
  offboarding: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  dormant: 'bg-muted text-muted-foreground border-border',
};

export const EntityDetailDrawer: React.FC<EntityDetailDrawerProps> = ({
  entity,
  open,
  onClose,
  onNavigate,
}) => {
  if (!entity) return null;

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-[420px] sm:w-[480px] overflow-y-auto bg-card border-border">
        <SheetHeader>
          <div className="flex items-center gap-2">
            <SheetTitle className="text-foreground">{entity.title}</SheetTitle>
            {entity.status && (
              <Badge
                variant="outline"
                className={cn('text-xs', statusColors[entity.status] || 'bg-muted text-muted-foreground')}
              >
                {entity.status.replace(/_/g, ' ')}
              </Badge>
            )}
          </div>
          {entity.subtitle && (
            <SheetDescription>{entity.subtitle}</SheetDescription>
          )}
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Fields */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Details</h4>
            <div className="grid grid-cols-2 gap-3">
              {entity.fields.map((field, i) => (
                <div
                  key={i}
                  className={cn(
                    'p-3 rounded-lg border border-border/50 bg-secondary/20',
                    field.highlight && 'border-primary/30 bg-primary/5'
                  )}
                >
                  <div className="text-xs text-muted-foreground mb-1">{field.label}</div>
                  <div className={cn('text-sm font-medium font-mono', field.highlight && 'text-primary')}>
                    {typeof field.value === 'boolean' ? (field.value ? 'Yes' : 'No') : String(field.value)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Linked Entities */}
          {entity.linkedEntities && entity.linkedEntities.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Linked Entities</h4>
              <div className="space-y-2">
                {entity.linkedEntities.map((link, i) => (
                  <button
                    key={i}
                    onClick={() => onNavigate?.(link.type, link.id)}
                    className="w-full flex items-center justify-between p-3 rounded-lg border border-border/50 bg-secondary/10 hover:bg-secondary/30 hover:border-primary/30 transition-colors text-left"
                  >
                    <div>
                      <span className="text-xs text-muted-foreground">{link.type}</span>
                      <div className="text-sm font-medium">{link.label}</div>
                    </div>
                    <span className="text-xs text-primary">→</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Timeline */}
          {entity.timeline && entity.timeline.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Activity</h4>
              <div className="space-y-2">
                {entity.timeline.map((entry, i) => (
                  <div key={i} className="flex items-start gap-3 p-2">
                    <div
                      className={cn(
                        'w-2 h-2 rounded-full mt-1.5 flex-shrink-0',
                        entry.severity === 'critical'
                          ? 'bg-destructive'
                          : entry.severity === 'warning'
                          ? 'bg-amber-400'
                          : 'bg-muted-foreground'
                      )}
                    />
                    <div>
                      <div className="text-xs text-muted-foreground">{entry.time}</div>
                      <div className="text-sm">{entry.action}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
