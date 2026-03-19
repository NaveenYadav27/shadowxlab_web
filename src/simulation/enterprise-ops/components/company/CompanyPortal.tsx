import React from 'react';
import { companyInfo, networkZones } from '@eops/data/companyData';
import { SmartText, TermTooltip, VendorLinkBadge } from '@eops/components/enterprise/TermTooltip';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  Building2, Users, Network, Shield, Cloud, Globe, Server,
  ShieldAlert, Database, Monitor, Wifi, AlertTriangle,
  ArrowDown, Cpu, Lock, Eye
} from 'lucide-react';

const zoneColors: Record<string, { bg: string; border: string; text: string; dot: string }> = {
  internet: { bg: 'bg-critical/5', border: 'border-critical/40', text: 'text-critical', dot: 'bg-critical' },
  perimeter: { bg: 'bg-warning/5', border: 'border-warning/40', text: 'text-warning', dot: 'bg-warning' },
  dmz: { bg: 'bg-info/5', border: 'border-info/40', text: 'text-info', dot: 'bg-info' },
  internal: { bg: 'bg-success/5', border: 'border-success/40', text: 'text-success', dot: 'bg-success' },
  cloud: { bg: 'bg-info/5', border: 'border-info/40', text: 'text-info', dot: 'bg-info' },
};

const nodeIcons: Record<string, React.ReactNode> = {
  server: <Server className="w-5 h-5" />,
  firewall: <Shield className="w-5 h-5" />,
  gateway: <Wifi className="w-5 h-5" />,
  endpoint: <Monitor className="w-5 h-5" />,
  database: <Database className="w-5 h-5" />,
  cloud: <Cloud className="w-5 h-5" />,
  threat: <AlertTriangle className="w-5 h-5" />,
  network: <Network className="w-5 h-5" />,
  soc: <Eye className="w-5 h-5" />,
};

const statusColors: Record<string, string> = {
  operational: 'bg-success',
  warning: 'bg-warning',
  critical: 'bg-critical',
};

export function CompanyPortal() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Company Header */}
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-3">
          <Building2 className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">{companyInfo.name}</h1>
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A mid-size enterprise with {companyInfo.employees.toLocaleString()} employees, hybrid cloud architecture, and a full Security Operations Center.
        </p>
        
        {/* Stats Chips */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <StatChip icon={<Users className="w-3.5 h-3.5" />} label={`${companyInfo.employees} Employees`} sublabel={`${companyInfo.businessUnits} Business Units`} />
          <StatChip icon={<Network className="w-3.5 h-3.5" />} label={`${companyInfo.vlanSegments} VLAN Segments`} sublabel="11 Infrastructure Systems" />
          <StatChip icon={<Shield className="w-3.5 h-3.5" />} label={companyInfo.socType} sublabel={companyInfo.socTools} />
          <StatChip icon={<Cloud className="w-3.5 h-3.5" />} label={companyInfo.cloudType} sublabel={companyInfo.cloudProviders} />
        </div>
      </div>

      {/* Zone Legend */}
      <div className="flex items-center justify-center gap-6 text-xs">
        <span className="font-mono text-muted-foreground uppercase tracking-wider">ZONES:</span>
        {networkZones.map(zone => {
          const colors = zoneColors[zone.type];
          return (
            <span key={zone.id} className="flex items-center gap-1.5">
              <span className={cn('w-2 h-2 rounded-full', colors.dot)} />
              <span className={cn('font-mono uppercase', colors.text)}>{zone.name}</span>
            </span>
          );
        })}
        <span className="ml-4 flex items-center gap-4 text-muted-foreground">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success" /> Operational</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-warning" /> Warning</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-critical" /> Critical</span>
        </span>
      </div>

      {/* Network Topology */}
      <div className="space-y-3">
        {networkZones.map((zone, zoneIdx) => {
          const colors = zoneColors[zone.type];
          return (
            <React.Fragment key={zone.id}>
              <Card className={cn('border-2', colors.border, colors.bg)}>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <span className={cn('w-3 h-3 rounded-full', colors.dot)} />
                    <span className={cn('font-mono text-xs font-bold uppercase tracking-widest', colors.text)}>
                      {zone.name}
                    </span>
                    <span className="text-xs text-muted-foreground">— {zone.description}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className={cn(
                    "flex flex-wrap gap-4 justify-center",
                    zone.nodes.length <= 2 && "justify-center",
                    zone.nodes.length > 3 && "grid grid-cols-3 md:grid-cols-3 lg:grid-cols-6"
                  )}>
                    {zone.nodes.map(node => (
                      <div
                        key={node.id}
                        className={cn(
                          "group relative flex flex-col items-center p-4 rounded-xl border bg-card/80 hover:bg-card transition-all hover:scale-105 hover:shadow-lg cursor-default min-w-[140px]",
                          node.status === 'warning' && 'border-warning/50',
                          node.status === 'critical' && 'border-critical/50',
                          node.status === 'operational' && 'border-border hover:border-primary/50',
                        )}
                      >
                        <div className={cn(
                          "p-2 rounded-lg mb-2",
                          node.type === 'threat' ? 'bg-critical/20 text-critical' :
                          node.type === 'firewall' ? 'bg-warning/20 text-warning' :
                          node.type === 'soc' ? 'bg-success/20 text-success' :
                          'bg-primary/20 text-primary'
                        )}>
                          {nodeIcons[node.type]}
                        </div>
                        <span className="font-semibold text-sm text-center">{node.name}</span>
                        {node.ip && (
                          <span className="font-mono text-[10px] text-muted-foreground mt-1">{node.ip}</span>
                        )}
                        {node.vlan && (
                          <Badge variant="outline" className="mt-1 text-[9px] px-1.5 py-0 font-mono">
                            {node.vlan}
                          </Badge>
                        )}
                        <span className={cn('absolute top-2 right-2 w-2 h-2 rounded-full', statusColors[node.status])} />
                        
                        {/* Hover tooltip */}
                        {node.details && (
                          <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-3 py-2 bg-popover border border-border rounded-lg shadow-lg text-xs text-muted-foreground max-w-[200px] text-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                            {node.details}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Connection Arrow */}
              {zone.connections && zoneIdx < networkZones.length - 1 && (
                <div className="flex flex-col items-center py-1 text-muted-foreground">
                  <ArrowDown className="w-4 h-4" />
                  <span className="text-[10px] font-mono">{zone.connections[0]?.label}</span>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Company Details Grid */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardHeader><CardTitle className="text-sm">Organization Details</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <InfoRow label="Industry" value={companyInfo.industry} />
            <InfoRow label="Headquarters" value={companyInfo.headquarters} />
            <InfoRow label="Founded" value={companyInfo.founded} />
            <InfoRow label="Annual Revenue" value={companyInfo.revenue} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm">Regulatory Landscape</CardTitle></CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-3">
              {companyInfo.regulators.map(r => (
                <Badge key={r} variant="outline" className="text-xs">{r}</Badge>
              ))}
            </div>
            <div className="space-y-1.5 text-xs text-muted-foreground">
              <p>• Mandatory cyber incident reporting within 6 hours (CERT-In)</p>
              <p>• Annual IT audit required by <TermTooltip term="RBI">RBI</TermTooltip></p>
              <p>• <TermTooltip term="GDPR">GDPR</TermTooltip> compliance for EU customer data</p>
              <p>• India <TermTooltip term="DSAR">DPDP Act</TermTooltip> 2023 compliance</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm">Infrastructure Summary</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <InfoRow label="Total Servers" value="142" />
            <InfoRow label="Endpoints" value="1,200+" />
            <InfoRow label="Cloud VMs" value="64 (Azure + AWS)" />
            <InfoRow label="Network Devices" value="38" />
            <InfoRow label="VLAN Segments" value={String(companyInfo.vlanSegments)} />
            <InfoRow label="DR Site" value="Active-Passive (Pune)" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatChip({ icon, label, sublabel }: { icon: React.ReactNode; label: string; sublabel: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full">
      <span className="text-primary">{icon}</span>
      <div className="text-left">
        <div className="text-xs font-semibold">{label}</div>
        <div className="text-[10px] text-muted-foreground">{sublabel}</div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
