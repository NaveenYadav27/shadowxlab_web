// SHADOWXLAB - NOC Dashboard Panel
import React from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { EntityDetail } from './EntityDetailDrawer';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Wifi, Server, Shield, Activity, AlertTriangle } from 'lucide-react';

const statusIcon: Record<string, string> = {
  healthy: '🟢', degraded: '🟡', down: '🔴', maintenance: '🔵',
};

interface NOCPanelProps {
  onEntityClick: (entity: EntityDetail) => void;
}

export const NOCPanel: React.FC<NOCPanelProps> = ({ onEntityClick }) => {
  const { state } = useEnterprise();
  const { nocAssets, nocEvents } = state;

  const handleAssetClick = (asset: typeof nocAssets[0]) => {
    onEntityClick({
      type: 'asset',
      title: asset.hostname,
      subtitle: `${asset.type} · ${asset.zone} zone`,
      status: asset.status,
      fields: [
        { label: 'Type', value: asset.type },
        { label: 'Zone', value: asset.zone },
        { label: 'Uptime', value: `${asset.uptimePercent}%`, highlight: asset.uptimePercent < 99.9 },
        { label: 'Status', value: asset.status },
        { label: 'Dependent Services', value: asset.dependentServices.join(', ') },
      ],
      linkedEntities: asset.dependentServices.map(s => ({
        type: 'service', id: s, label: s,
      })),
    });
  };

  const handleEventClick = (event: typeof nocEvents[0]) => {
    onEntityClick({
      type: 'event',
      title: event.description,
      subtitle: `${event.type} · ${event.severity}`,
      status: event.severity,
      fields: [
        { label: 'Type', value: event.type },
        { label: 'Severity', value: event.severity, highlight: event.severity === 'critical' },
        { label: 'Affected Users', value: event.affectedUsers, highlight: event.affectedUsers > 50 },
        { label: 'Asset', value: event.assetId },
        { label: 'Time', value: event.timestamp.toLocaleTimeString() },
      ],
    });
  };

  const downCount = nocAssets.filter(a => a.status === 'down').length;
  const degradedCount = nocAssets.filter(a => a.status === 'degraded').length;

  return (
    <div className="space-y-4">
      {/* Summary bar */}
      <div className="flex items-center gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <Wifi className="w-3.5 h-3.5 text-primary" />
          <span className="font-semibold">{nocAssets.length} Assets</span>
        </div>
        {downCount > 0 && (
          <Badge variant="outline" className="bg-destructive/20 text-destructive border-destructive/30 text-xs">
            {downCount} Down
          </Badge>
        )}
        {degradedCount > 0 && (
          <Badge variant="outline" className="bg-amber-500/20 text-amber-400 border-amber-500/30 text-xs">
            {degradedCount} Degraded
          </Badge>
        )}
        <span className="text-muted-foreground">{nocEvents.length} events</span>
      </div>

      {/* Assets grid */}
      <div className="grid grid-cols-2 gap-2">
        {nocAssets.map(asset => (
          <button
            key={asset.id}
            onClick={() => handleAssetClick(asset)}
            className={cn(
              'p-3 rounded-lg border text-left transition-all hover:border-primary/30',
              asset.status === 'down' ? 'border-destructive/30 bg-destructive/5' :
              asset.status === 'degraded' ? 'border-amber-500/30 bg-amber-500/5' :
              'border-border/50 bg-secondary/10'
            )}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs">{statusIcon[asset.status] || '⚪'}</span>
              <span className="text-xs font-mono font-medium truncate">{asset.hostname}</span>
            </div>
            <div className="text-xs text-muted-foreground">{asset.type} · {asset.zone}</div>
            <div className="text-xs font-mono mt-1">{asset.uptimePercent}% uptime</div>
          </button>
        ))}
      </div>

      {/* Recent events */}
      {nocEvents.length > 0 && (
        <div className="space-y-1.5">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase">Recent Events</h4>
          {nocEvents.slice(0, 5).map(event => (
            <button
              key={event.id}
              onClick={() => handleEventClick(event)}
              className="w-full flex items-center gap-2 p-2 rounded border border-border/30 bg-secondary/5 hover:border-primary/30 text-left text-xs transition-colors"
            >
              <AlertTriangle className={cn('w-3 h-3 flex-shrink-0',
                event.severity === 'critical' ? 'text-destructive' :
                event.severity === 'warning' ? 'text-amber-400' : 'text-muted-foreground'
              )} />
              <span className="truncate flex-1">{event.description}</span>
              <span className="text-muted-foreground flex-shrink-0">{event.affectedUsers} users</span>
            </button>
          ))}
        </div>
      )}
      {nocEvents.length === 0 && (
        <div className="text-xs text-muted-foreground text-center py-4 border border-dashed border-border/30 rounded-lg">
          <Activity className="w-4 h-4 mx-auto mb-1 opacity-50" />
          No active NOC events — all systems operational
        </div>
      )}
    </div>
  );
};
