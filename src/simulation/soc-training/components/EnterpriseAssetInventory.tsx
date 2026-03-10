import React, { useState, useMemo } from 'react';
import { enterpriseAssets, type EnterpriseAsset, type DataClassification, type BusinessCriticality } from '../data/enterpriseAssets';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Server, Monitor, Cloud, Shield, Database, Wifi, Search, AlertTriangle, CheckCircle, XCircle, Activity } from 'lucide-react';

const typeIcons: Record<string, typeof Server> = { server: Server, endpoint: Monitor, cloud: Cloud, security: Shield, database: Database, network: Wifi };
const classColors: Record<DataClassification, string> = { public: 'bg-green-500/20 text-green-400 border-green-500/30', internal: 'bg-blue-500/20 text-blue-400 border-blue-500/30', confidential: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30', restricted: 'bg-red-500/20 text-red-400 border-red-500/30' };
const critColors: Record<BusinessCriticality, string> = { low: 'text-muted-foreground', medium: 'text-blue-400', high: 'text-yellow-400', critical: 'text-red-400' };
const statusIcons = { online: CheckCircle, offline: XCircle, degraded: AlertTriangle, maintenance: Activity };

export const EnterpriseAssetInventory: React.FC = () => {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [selected, setSelected] = useState<EnterpriseAsset | null>(null);

  const filtered = useMemo(() => enterpriseAssets.filter(a => {
    if (typeFilter !== 'all' && a.type !== typeFilter) return false;
    if (classFilter !== 'all' && a.dataClassification !== classFilter) return false;
    if (search && !`${a.name} ${a.description} ${a.department} ${a.ipAddress}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, typeFilter, classFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search assets..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 bg-background/50" />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[160px] bg-background/50"><SelectValue placeholder="Asset Type" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="server">Servers</SelectItem>
            <SelectItem value="database">Databases</SelectItem>
            <SelectItem value="endpoint">Endpoints</SelectItem>
            <SelectItem value="cloud">Cloud</SelectItem>
            <SelectItem value="network">Network</SelectItem>
            <SelectItem value="security">Security</SelectItem>
          </SelectContent>
        </Select>
        <Select value={classFilter} onValueChange={setClassFilter}>
          <SelectTrigger className="w-[180px] bg-background/50"><SelectValue placeholder="Classification" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Classifications</SelectItem>
            <SelectItem value="public">Public</SelectItem>
            <SelectItem value="internal">Internal</SelectItem>
            <SelectItem value="confidential">Confidential</SelectItem>
            <SelectItem value="restricted">Restricted</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="text-xs text-muted-foreground">{filtered.length} assets found</div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {filtered.map(asset => {
          const Icon = typeIcons[asset.type] || Server;
          const StatusIcon = statusIcons[asset.status];
          return (
            <button key={asset.id} onClick={() => setSelected(selected?.id === asset.id ? null : asset)}
              className={cn('text-left p-4 rounded-lg border transition-all', selected?.id === asset.id ? 'border-primary bg-primary/5' : 'border-border/50 bg-card/30 hover:border-primary/30')}>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-md bg-secondary/30"><Icon className="w-4 h-4 text-primary" /></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-sm font-semibold">{asset.name}</span>
                    <StatusIcon className={cn('w-3.5 h-3.5', asset.status === 'online' ? 'text-green-400' : 'text-yellow-400')} />
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">{asset.subType} — {asset.department}</div>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <Badge variant="outline" className={cn('text-[10px]', classColors[asset.dataClassification])}>{asset.dataClassification.toUpperCase()}</Badge>
                    <span className={cn('text-[10px] font-semibold', critColors[asset.businessCriticality])}>{asset.businessCriticality.toUpperCase()}</span>
                    <span className="text-[10px] text-muted-foreground font-mono">{asset.ipAddress}</span>
                  </div>
                </div>
                {asset.vulnerabilities > 0 && (
                  <div className="flex items-center gap-1 text-yellow-400"><AlertTriangle className="w-3.5 h-3.5" /><span className="text-xs">{asset.vulnerabilities}</span></div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="border border-primary/30 rounded-lg bg-card/50 p-5 space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg">{selected.name}</h3>
            <button onClick={() => setSelected(null)} className="text-xs text-muted-foreground hover:text-foreground">Close</button>
          </div>
          <p className="text-sm text-muted-foreground">{selected.description}</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
            <div><span className="text-muted-foreground">OS:</span> <span className="font-mono">{selected.operatingSystem}</span></div>
            <div><span className="text-muted-foreground">IP:</span> <span className="font-mono">{selected.ipAddress}</span></div>
            <div><span className="text-muted-foreground">VLAN:</span> <span className="font-mono">{selected.vlan}</span></div>
            <div><span className="text-muted-foreground">Owner:</span> {selected.owner}</div>
            <div><span className="text-muted-foreground">Location:</span> {selected.location}</div>
            <div><span className="text-muted-foreground">Last Patched:</span> {selected.lastPatchDate}</div>
          </div>
          <div><span className="text-xs font-semibold text-muted-foreground">Services:</span><div className="flex flex-wrap gap-1 mt-1">{selected.services.map(s => <Badge key={s} variant="outline" className="text-[10px]">{s}</Badge>)}</div></div>
          <div><span className="text-xs font-semibold text-muted-foreground">Open Ports:</span><span className="text-xs font-mono ml-2">{selected.openPorts.join(', ') || 'None'}</span></div>
          <div className="border-t border-border/30 pt-3">
            <div className="text-xs font-semibold text-red-400 mb-1">⚠ Attacker Value Assessment</div>
            <p className="text-xs text-muted-foreground">{selected.attackerValue}</p>
          </div>
          <div className="border-t border-border/30 pt-3">
            <div className="text-xs font-semibold text-primary mb-1">🔍 SOC Monitoring Relevance</div>
            <p className="text-xs text-muted-foreground">{selected.socRelevance}</p>
          </div>
        </div>
      )}
    </div>
  );
};
