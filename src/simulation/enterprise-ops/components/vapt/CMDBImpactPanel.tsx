import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { CMDBImpactNode } from '@eops/types/vulnerable-item';
import { getCMDBImpactChain } from '@eops/data/vrData';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { Server, ArrowDown, ArrowUp, AlertTriangle, Building, Network, ChevronRight } from 'lucide-react';

interface Props {
  ciName: string;
  customChain?: CMDBImpactNode[];
}

export function CMDBImpactPanel({ ciName, customChain }: Props) {
  const { configurationItems } = useEnterprise();
  const chain = customChain || getCMDBImpactChain(ciName, configurationItems);

  const directNode = chain.find(n => n.impactType === 'direct');
  const downstreamNodes = chain.filter(n => n.impactType === 'downstream');
  const upstreamNodes = chain.filter(n => n.impactType === 'upstream');

  if (chain.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          <Network className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p>No CMDB data for {ciName}</p>
        </CardContent>
      </Card>
    );
  }

  const critColor = (c: string) => {
    if (c === 'critical') return 'critical';
    if (c === 'high') return 'warning';
    if (c === 'medium') return 'info';
    return 'muted';
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          <Building className="w-4 h-4 text-primary" />
          CMDB Impact Analysis — {ciName}
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          If this CI fails → which services are impacted
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Upstream Dependencies */}
        {upstreamNodes.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
              <ArrowUp className="w-3 h-3" /> Depends On (Upstream)
            </p>
            {upstreamNodes.map(n => (
              <ImpactNodeCard key={n.ciId} node={n} critColor={critColor} />
            ))}
          </div>
        )}

        {/* Direct Affected CI */}
        {directNode && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-warning uppercase tracking-wider flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> Affected CI
            </p>
            <div className="p-3 rounded-lg border-2 border-warning bg-warning/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
                  <Server className="w-5 h-5 text-warning" />
                </div>
                <div className="flex-1">
                  <p className="font-mono font-bold text-sm">{directNode.ciName}</p>
                  <p className="text-xs text-muted-foreground">{directNode.businessService}</p>
                </div>
                <Badge variant={critColor(directNode.criticality) as any}>{directNode.criticality}</Badge>
              </div>
            </div>
          </div>
        )}

        {/* Downstream Impact */}
        {downstreamNodes.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-critical uppercase tracking-wider flex items-center gap-1">
              <ArrowDown className="w-3 h-3" /> Downstream Impact (Used By)
            </p>
            {downstreamNodes.map(n => (
              <ImpactNodeCard key={n.ciId} node={n} critColor={critColor} />
            ))}
          </div>
        )}

        {/* Impact Summary */}
        <div className="p-3 bg-critical/5 border border-critical/20 rounded-lg">
          <p className="text-xs font-semibold text-critical mb-1">⚠ Impact Summary</p>
          <p className="text-xs text-muted-foreground">
            {downstreamNodes.length > 0
              ? `Failure of ${ciName} directly impacts ${downstreamNodes.length} downstream service${downstreamNodes.length > 1 ? 's' : ''}: ${downstreamNodes.map(n => n.businessService).join(', ')}. ${downstreamNodes.some(n => n.criticality === 'critical') ? 'Includes CRITICAL services — immediate remediation required.' : ''}`
              : `No downstream dependencies detected. Impact is contained to ${directNode?.businessService || ciName}.`}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function ImpactNodeCard({ node, critColor }: { node: CMDBImpactNode; critColor: (c: string) => string }) {
  return (
    <div className={cn(
      "p-2.5 rounded-lg border flex items-center gap-3",
      node.impactType === 'downstream' && "border-critical/20 bg-critical/5",
      node.impactType === 'upstream' && "border-info/20 bg-info/5",
    )}>
      <Server className="w-4 h-4 text-muted-foreground shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="font-mono text-xs font-semibold truncate">{node.ciName}</p>
        <p className="text-[10px] text-muted-foreground">{node.businessService}</p>
      </div>
      <Badge variant={critColor(node.criticality) as any} className="text-[10px] shrink-0">{node.criticality}</Badge>
    </div>
  );
}
