import React, { useState } from 'react';
import { networkZones, companyInfo } from '@eops/data/companyData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  Network, Server, Shield, Cloud, Monitor, Database, Wifi,
  AlertTriangle, ArrowDown, Eye, Cpu, Globe
} from 'lucide-react';

const zoneColors: Record<string, { bg: string; border: string; text: string; dot: string }> = {
  internet: { bg: 'bg-destructive/5', border: 'border-destructive/30', text: 'text-destructive', dot: 'bg-destructive' },
  perimeter: { bg: 'bg-warning/5', border: 'border-warning/30', text: 'text-warning', dot: 'bg-warning' },
  dmz: { bg: 'bg-info/5', border: 'border-info/30', text: 'text-info', dot: 'bg-info' },
  internal: { bg: 'bg-success/5', border: 'border-success/30', text: 'text-success', dot: 'bg-success' },
  cloud: { bg: 'bg-info/5', border: 'border-info/30', text: 'text-info', dot: 'bg-info' },
};

const nodeIcons: Record<string, React.ReactNode> = {
  server: <Server className="w-4 h-4" />,
  firewall: <Shield className="w-4 h-4" />,
  gateway: <Wifi className="w-4 h-4" />,
  endpoint: <Monitor className="w-4 h-4" />,
  database: <Database className="w-4 h-4" />,
  cloud: <Cloud className="w-4 h-4" />,
  threat: <AlertTriangle className="w-4 h-4" />,
  network: <Network className="w-4 h-4" />,
  soc: <Eye className="w-4 h-4" />,
};

export function NetworkLab() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const allNodes = networkZones.flatMap(z => z.nodes.map(n => ({ ...n, zone: z.name, zoneType: z.type })));
  const selected = selectedNode ? allNodes.find(n => n.id === selectedNode) : null;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Network className="w-5 h-5 text-primary" />
            Network Lab
          </h2>
          <p className="text-xs text-muted-foreground">{companyInfo.vlanSegments} VLANs · {allNodes.length} nodes · Interactive topology</p>
        </div>
        <div className="flex items-center gap-3 text-[10px]">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success" /> Operational</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-warning" /> Warning</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-destructive" /> Critical</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Topology */}
        <div className="lg:col-span-3 space-y-2">
          {networkZones.map((zone, zoneIdx) => {
            const colors = zoneColors[zone.type];
            return (
              <React.Fragment key={zone.id}>
                <Card className={cn('border', colors.border, colors.bg)}>
                  <CardHeader className="py-2 px-4">
                    <div className="flex items-center gap-2">
                      <span className={cn('w-2.5 h-2.5 rounded-full', colors.dot)} />
                      <span className={cn('font-mono text-[10px] font-bold uppercase tracking-widest', colors.text)}>
                        {zone.name}
                      </span>
                      <span className="text-[10px] text-muted-foreground">— {zone.description}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-3 px-4">
                    <div className="flex flex-wrap gap-2">
                      {zone.nodes.map(node => (
                        <button
                          key={node.id}
                          onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
                          className={cn(
                            "flex items-center gap-2 px-3 py-2 rounded-lg border bg-card/80 hover:bg-card transition-all text-left min-w-[160px]",
                            selectedNode === node.id && "border-primary ring-1 ring-primary/30",
                            node.status === 'warning' && 'border-warning/50',
                            node.status === 'critical' && 'border-destructive/50',
                          )}
                        >
                          <span className={cn(
                            "p-1.5 rounded",
                            node.type === 'threat' ? 'bg-destructive/20 text-destructive' :
                            node.type === 'firewall' ? 'bg-warning/20 text-warning' :
                            node.type === 'soc' ? 'bg-success/20 text-success' :
                            'bg-primary/20 text-primary'
                          )}>
                            {nodeIcons[node.type]}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-medium truncate">{node.name}</div>
                            {node.ip && <div className="font-mono text-[9px] text-muted-foreground">{node.ip}</div>}
                          </div>
                          <span className={cn('w-2 h-2 rounded-full ml-auto shrink-0',
                            node.status === 'operational' ? 'bg-success' :
                            node.status === 'warning' ? 'bg-warning' : 'bg-destructive'
                          )} />
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {zone.connections && zoneIdx < networkZones.length - 1 && (
                  <div className="flex flex-col items-center py-0.5 text-muted-foreground">
                    <ArrowDown className="w-3.5 h-3.5" />
                    <span className="text-[9px] font-mono">{zone.connections[0]?.label}</span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Node Detail Panel */}
        <div>
          {selected ? (
            <Card className="sticky top-4">
              <CardHeader className="py-3">
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "p-1.5 rounded",
                    selected.type === 'threat' ? 'bg-destructive/20 text-destructive' :
                    selected.type === 'firewall' ? 'bg-warning/20 text-warning' :
                    selected.type === 'soc' ? 'bg-success/20 text-success' :
                    'bg-primary/20 text-primary'
                  )}>
                    {nodeIcons[selected.type]}
                  </span>
                  <CardTitle className="text-sm">{selected.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Zone</span>
                    <span className="font-medium">{selected.zone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type</span>
                    <span className="capitalize">{selected.type}</span>
                  </div>
                  {selected.ip && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">IP Address</span>
                      <span className="font-mono">{selected.ip}</span>
                    </div>
                  )}
                  {selected.vlan && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">VLAN</span>
                      <Badge variant="outline" className="text-[9px] px-1 py-0 font-mono">{selected.vlan}</Badge>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status</span>
                    <Badge variant={selected.status === 'operational' ? 'success' : selected.status === 'warning' ? 'warning' : 'critical'} className="text-[9px]">
                      {selected.status}
                    </Badge>
                  </div>
                </div>

                {selected.details && (
                  <div className="p-2.5 bg-muted/30 rounded text-xs text-muted-foreground leading-relaxed">
                    {selected.details}
                  </div>
                )}

                {/* Extended Node Info */}
                {(() => {
                  const nodeInfo = getExtendedNodeInfo(selected.id);
                  if (!nodeInfo) return null;
                  return (
                    <div className="space-y-3 pt-2 border-t border-border">
                      {nodeInfo.protocols && (
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">Protocols</p>
                          <div className="flex flex-wrap gap-1">
                            {nodeInfo.protocols.map(p => (
                              <Badge key={p} variant="outline" className="text-[9px] px-1.5 py-0 font-mono">{p}</Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      {nodeInfo.securityControls && (
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">Security Controls</p>
                          <div className="space-y-1">
                            {nodeInfo.securityControls.map(c => (
                              <div key={c} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                                <Shield className="w-2.5 h-2.5 text-success shrink-0" />
                                {c}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      {nodeInfo.recentEvents && (
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">Recent Events</p>
                          <div className="space-y-1.5">
                            {nodeInfo.recentEvents.map((e, i) => (
                              <div key={i} className={cn(
                                "p-2 rounded text-[11px] border",
                                e.severity === 'critical' ? 'bg-destructive/5 border-destructive/20' :
                                e.severity === 'warning' ? 'bg-warning/5 border-warning/20' :
                                'bg-muted/30 border-border'
                              )}>
                                <div className="flex items-center gap-1.5">
                                  {e.severity === 'critical' && <AlertTriangle className="w-2.5 h-2.5 text-destructive" />}
                                  {e.severity === 'warning' && <AlertTriangle className="w-2.5 h-2.5 text-warning" />}
                                  <span>{e.message}</span>
                                </div>
                                <span className="text-[9px] text-muted-foreground mt-0.5 block">{e.time}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      {nodeInfo.metrics && (
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">Performance</p>
                          <div className="grid grid-cols-2 gap-2">
                            {Object.entries(nodeInfo.metrics).map(([key, value]) => (
                              <div key={key} className="p-2 bg-muted/30 rounded text-center">
                                <div className="text-xs font-bold">{value}</div>
                                <div className="text-[9px] text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </CardContent>
            </Card>
          ) : (
            <Card className="flex items-center justify-center h-[200px]">
              <div className="text-center text-muted-foreground">
                <Cpu className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p className="text-xs">Click a node to inspect</p>
                <p className="text-[10px] text-muted-foreground mt-1">View protocols, security controls, and recent events</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

interface ExtendedNodeInfo {
  protocols?: string[];
  securityControls?: string[];
  recentEvents?: { message: string; time: string; severity: 'info' | 'warning' | 'critical' }[];
  metrics?: Record<string, string>;
}

function getExtendedNodeInfo(nodeId: string): ExtendedNodeInfo | null {
  const info: Record<string, ExtendedNodeInfo> = {
    'peri-1': {
      protocols: ['BGP', 'OSPF', 'SNMP v3', 'NetFlow v9'],
      securityControls: ['ACL filtering', 'uRPF enabled', 'Control plane policing', 'NTP authentication'],
      metrics: { uptime: '99.99%', throughput: '8.2 Gbps', sessions: '24,891' },
      recentEvents: [
        { message: 'BGP peer flap detected with ISP-2', time: '2h ago', severity: 'warning' },
        { message: 'DDoS mitigation triggered — 12Gbps volumetric attack', time: '6h ago', severity: 'critical' },
      ],
    },
    'peri-2': {
      protocols: ['SSL/TLS Inspect', 'IPS', 'URL Filtering', 'WildFire'],
      securityControls: ['Zone-based policy', 'SSL decryption (inbound)', 'Threat Prevention profile', 'Anti-spyware signatures'],
      metrics: { throughput: '6.8 Gbps', blockedThreats: '1,247/day', rules: '342 active' },
      recentEvents: [
        { message: 'Blocked C2 callback to 185.220.101.x', time: '45min ago', severity: 'critical' },
        { message: 'SSL certificate expiry warning — api.orionfs.com (7 days)', time: '3h ago', severity: 'warning' },
      ],
    },
    'dmz-1': {
      protocols: ['HTTPS/443', 'HTTP/80→redirect', 'WebSocket'],
      securityControls: ['ModSecurity WAF rules', 'Rate limiting (100 req/s)', 'CORS strict policy', 'CSP headers'],
      metrics: { requests: '2.1M/day', latency: '23ms p95', uptime: '99.97%' },
    },
    'dmz-2': {
      protocols: ['REST/HTTPS', 'gRPC', 'OAuth 2.0', 'JWT'],
      securityControls: ['API key rotation (90 days)', 'Rate limiting per consumer', 'Request/response validation', 'mTLS for internal services'],
      metrics: { apiCalls: '4.8M/day', latency: '12ms avg', consumers: '47 active' },
    },
    'dmz-3': {
      protocols: ['HTTP/HTTPS Inspection', 'JSON/XML Parsing'],
      securityControls: ['OWASP Top 10 ruleset', 'Bot mitigation', 'Virtual patching', 'IP reputation filtering'],
      metrics: { blockedRequests: '18,400/day', falsePositives: '0.02%' },
      recentEvents: [
        { message: 'SQLi attempt blocked from 103.x.x.x — 12 attempts in 5 min', time: '1h ago', severity: 'warning' },
      ],
    },
    'int-ad': {
      protocols: ['LDAP/636', 'Kerberos', 'DNS/53', 'DHCP', 'NTP'],
      securityControls: ['GPO hardening', 'LAPS enabled', 'Tiered admin model', 'AD audit logging to SIEM'],
      metrics: { users: '1,200', groups: '156', gpoObjects: '47', replicationLag: '< 5s' },
      recentEvents: [
        { message: 'Failed login spike — 23 failures for svc_backup account', time: '30min ago', severity: 'warning' },
        { message: 'New admin group member added: jliu@orionfs.com', time: '2h ago', severity: 'info' },
      ],
    },
    'int-db': {
      protocols: ['Oracle TNS/1521', 'PostgreSQL/5432', 'TDS/1433', 'TLS 1.3'],
      securityControls: ['TDE encryption (AES-256)', 'Row-level security', 'Audit logging enabled', 'Network isolation (VLAN 70)'],
      metrics: { databases: '18', storage: '4.2 TB', connections: '892 active', backupRPO: '15 min' },
      recentEvents: [
        { message: 'Replication lag spike on TRADING-DB-CLUSTER (30s)', time: '4h ago', severity: 'critical' },
      ],
    },
    'int-soc': {
      protocols: ['Syslog/514', 'HTTPS/443', 'CEF', 'STIX/TAXII'],
      securityControls: ['Network isolation (VLAN 100)', 'MFA required for access', 'Session recording', 'No internet access (air-gapped)'],
      metrics: { eventsPerDay: '2.4M', alertsPerDay: '847', MTTD: '4.2 min', MTTR: '38 min' },
    },
    'int-pam': {
      protocols: ['HTTPS/443', 'SSH/22', 'RDP/3389 (proxied)'],
      securityControls: ['Credential vaulting (AES-256)', 'Session recording', 'JIT access provisioning', 'Dual control for critical systems'],
      metrics: { vaultedAccounts: '342', activeSessions: '12', avgSessionDuration: '18 min' },
    },
    'int-mail': {
      protocols: ['SMTP/587', 'IMAP/993', 'EWS/HTTPS', 'SPF/DKIM/DMARC'],
      securityControls: ['Proofpoint email gateway', 'DLP content inspection', 'Attachment sandboxing', 'Phishing simulation training'],
      metrics: { mailVolume: '45K/day', blockedPhishing: '127/day', quarantined: '34 today' },
      recentEvents: [
        { message: 'Outbound delivery delays — queue backlog (2-4h)', time: '6h ago', severity: 'warning' },
        { message: 'CEO spoofing email quarantined — 12 recipients, 0 clicks', time: '3h ago', severity: 'info' },
      ],
    },
    'int-ep': {
      protocols: ['802.1X', 'HTTPS', 'SMB/445 (restricted)'],
      securityControls: ['CrowdStrike EDR', 'Intune MDM', 'BitLocker/FileVault', 'AppLocker whitelisting'],
      metrics: { totalEndpoints: '1,200', compliant: '1,147', patchLevel: '96.2%' },
    },
    'cloud-az': {
      protocols: ['HTTPS/443', 'gRPC', 'AMQP', 'IPSec VPN'],
      securityControls: ['Azure Defender', 'NSG + WAF', 'Azure Key Vault', 'Managed Identity', 'Azure Policy guardrails'],
      metrics: { pods: '12 AKS', vms: '28', storage: '2.1 TB', monthCost: '₹18.5L' },
    },
    'cloud-aws': {
      protocols: ['HTTPS/443', 'S3 API', 'IPSec VPN'],
      securityControls: ['GuardDuty', 'Security Hub', 'KMS encryption', 'VPC flow logs', 'CloudTrail audit'],
      metrics: { instances: '16 EKS', rdsInstances: '4', s3Buckets: '22', monthCost: '₹12.3L' },
    },
    'int-backup': {
      protocols: ['HTTPS/443', 'iSCSI', 'NFS v4'],
      securityControls: ['Immutable backups (WORM)', 'Encryption in transit + at rest', 'Air-gapped copy (weekly)', 'Ransomware detection'],
      metrics: { totalBackupSize: '18 TB', dailyDelta: '240 GB', retention: '90 days', lastDRTest: '2024-01-05' },
    },
  };
  return info[nodeId] || null;
}
