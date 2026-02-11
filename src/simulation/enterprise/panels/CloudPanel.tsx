// SHADOWXLAB - Cloud & DevOps Dashboard Panel
import React from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { EntityDetail } from './EntityDetailDrawer';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Cloud, AlertTriangle, GitBranch, Server } from 'lucide-react';

const formatINR = (v: number) => v >= 1000 ? `₹${(v / 1000).toFixed(1)}K` : `₹${v}`;

interface CloudPanelProps {
  onEntityClick: (entity: EntityDetail) => void;
}

export const CloudPanel: React.FC<CloudPanelProps> = ({ onEntityClick }) => {
  const { state } = useEnterprise();
  const { cloudResources, devOpsEvents } = state;

  const handleResourceClick = (res: typeof cloudResources[0]) => {
    onEntityClick({
      type: 'resource',
      title: res.name,
      subtitle: `${res.provider.toUpperCase()} · ${res.type} · ${res.region}`,
      status: res.status,
      fields: [
        { label: 'Provider', value: res.provider.toUpperCase() },
        { label: 'Type', value: res.type },
        { label: 'Region', value: res.region },
        { label: 'Public', value: res.publiclyAccessible, highlight: res.publiclyAccessible },
        { label: 'Encrypted', value: res.encryptionEnabled, highlight: !res.encryptionEnabled },
        { label: 'Vulns', value: res.vulnerabilities, highlight: res.vulnerabilities > 0 },
        { label: 'Cost/Day', value: formatINR(res.costPerDay) },
        { label: 'Last Scan', value: res.lastScan.toLocaleDateString() },
      ],
    });
  };

  const exposed = cloudResources.filter(r => r.publiclyAccessible);
  const misconfigured = cloudResources.filter(r => r.status === 'misconfigured' || r.status === 'exposed');
  const totalCost = cloudResources.reduce((s, r) => s + r.costPerDay, 0);

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="flex items-center gap-4 text-xs flex-wrap">
        <div className="flex items-center gap-1.5">
          <Cloud className="w-3.5 h-3.5 text-primary" />
          <span className="font-semibold">{cloudResources.length} Resources</span>
        </div>
        <span className="text-muted-foreground">{formatINR(totalCost)}/day</span>
        {exposed.length > 0 && (
          <Badge variant="outline" className="bg-amber-500/20 text-amber-400 border-amber-500/30 text-xs">
            {exposed.length} Public
          </Badge>
        )}
        {misconfigured.length > 0 && (
          <Badge variant="outline" className="bg-destructive/20 text-destructive border-destructive/30 text-xs">
            {misconfigured.length} Misconfigured
          </Badge>
        )}
      </div>

      {/* Resources */}
      <div className="grid grid-cols-2 gap-2">
        {cloudResources.map(res => (
          <button
            key={res.id}
            onClick={() => handleResourceClick(res)}
            className={cn(
              'p-3 rounded-lg border text-left text-xs transition-all hover:border-primary/30',
              res.status === 'misconfigured' || res.status === 'exposed' ? 'border-amber-500/30 bg-amber-500/5' :
              res.status === 'compromised' ? 'border-destructive/30 bg-destructive/5' :
              'border-border/50 bg-secondary/10'
            )}
          >
            <div className="flex items-center gap-1.5 mb-1">
              <span className="font-mono font-medium truncate">{res.name}</span>
            </div>
            <div className="text-muted-foreground">{res.provider.toUpperCase()} · {res.type}</div>
            <div className="flex items-center gap-2 mt-1">
              {res.publiclyAccessible && <span className="text-amber-400">PUBLIC</span>}
              {!res.encryptionEnabled && <span className="text-destructive">NO ENC</span>}
              {res.vulnerabilities > 0 && <span className="text-destructive">{res.vulnerabilities} vulns</span>}
            </div>
          </button>
        ))}
      </div>

      {/* DevOps events */}
      {devOpsEvents.length > 0 ? (
        <div className="space-y-1.5">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase">DevOps Events</h4>
          {devOpsEvents.slice(0, 5).map(evt => (
            <div key={evt.id} className={cn(
              'flex items-center gap-2 p-2 rounded border text-xs',
              evt.severity === 'critical' ? 'border-destructive/30 bg-destructive/5' :
              evt.severity === 'high' ? 'border-amber-500/30 bg-amber-500/5' :
              'border-border/30 bg-secondary/5'
            )}>
              <GitBranch className="w-3 h-3 flex-shrink-0 text-muted-foreground" />
              <span className="truncate flex-1">{evt.description}</span>
              {!evt.securityReviewed && <span className="text-amber-400 text-[10px]">UNREVIEWED</span>}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-xs text-muted-foreground text-center py-4 border border-dashed border-border/30 rounded-lg">
          <GitBranch className="w-4 h-4 mx-auto mb-1 opacity-50" />
          No recent DevOps events
        </div>
      )}
    </div>
  );
};
