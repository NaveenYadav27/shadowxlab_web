import React, { useState } from 'react';
import { companyInfo, networkZones, departments, leadershipTeam, keyContacts, Department, LeadershipMember, KeyContact } from '@eops/data/companyData';
import { SmartText, TermTooltip, VendorLinkBadge } from '@eops/components/enterprise/TermTooltip';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import {
  Building2, Users, Network, Shield, Cloud, Globe, Server,
  ShieldAlert, Database, Monitor, Wifi, AlertTriangle,
  ArrowDown, Cpu, Lock, Eye, Phone, Mail, MapPin, Award,
  Briefcase, GraduationCap, Wrench, DollarSign, ChevronDown,
  ChevronUp, UserCheck, Clock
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
  const [activeTab, setActiveTab] = useState('overview');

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
          <StatChip icon={<Network className="w-3.5 h-3.5" />} label={`${companyInfo.vlanSegments} VLAN Segments`} sublabel="28+ Infrastructure Systems" />
          <StatChip icon={<Shield className="w-3.5 h-3.5" />} label={companyInfo.socType} sublabel={companyInfo.socTools} />
          <StatChip icon={<Cloud className="w-3.5 h-3.5" />} label={companyInfo.cloudType} sublabel={companyInfo.cloudProviders} />
          <StatChip icon={<MapPin className="w-3.5 h-3.5" />} label="4 Offices" sublabel="Mumbai · Pune · Bengaluru · Singapore" />
        </div>
      </div>

      {/* Tab Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full justify-start">
          <TabsTrigger value="overview" className="gap-1.5"><Building2 className="w-3.5 h-3.5" />Overview</TabsTrigger>
          <TabsTrigger value="departments" className="gap-1.5"><Users className="w-3.5 h-3.5" />Departments</TabsTrigger>
          <TabsTrigger value="leadership" className="gap-1.5"><UserCheck className="w-3.5 h-3.5" />Leadership</TabsTrigger>
          <TabsTrigger value="infrastructure" className="gap-1.5"><Network className="w-3.5 h-3.5" />Infrastructure</TabsTrigger>
          <TabsTrigger value="contacts" className="gap-1.5"><Phone className="w-3.5 h-3.5" />Key Contacts</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6 mt-4">
          {/* Company Details Grid */}
          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader><CardTitle className="text-sm">Organization Details</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm">
                <InfoRow label="Industry" value={companyInfo.industry} />
                <InfoRow label="Headquarters" value={companyInfo.headquarters} />
                <InfoRow label="Founded" value={companyInfo.founded} />
                <InfoRow label="Annual Revenue" value={companyInfo.revenue} />
                <InfoRow label="CEO" value={companyInfo.ceo} />
                <InfoRow label="CISO" value={companyInfo.ciso} />
                <InfoRow label="CTO" value={companyInfo.cto} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-sm">Regulatory & Compliance</CardTitle></CardHeader>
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
                  <p>• PCI-DSS v4.0 for payment card processing</p>
                  <p>• SOC 2 Type II annual attestation</p>
                </div>
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">Certifications</p>
                  <div className="flex flex-wrap gap-1.5">
                    {companyInfo.certifications.map(c => (
                      <Badge key={c} variant="outline" className="text-[10px]">{c}</Badge>
                    ))}
                  </div>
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
                <InfoRow label="Cyber Insurance" value={companyInfo.insuranceCoverage} />
              </CardContent>
            </Card>
          </div>

          {/* Office Locations */}
          <Card>
            <CardHeader><CardTitle className="text-sm flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" />Office Locations</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { city: 'Mumbai', role: 'Global Headquarters', teams: 'Executive, IT Ops, Security, GRC, Finance, Legal', employees: 650 },
                  { city: 'Pune', role: 'Disaster Recovery Site', teams: 'DR Operations, Backup Infrastructure', employees: 45 },
                  { city: 'Bengaluru', role: 'Development Center', teams: 'Engineering, Cloud Platform, QA, DevSecOps', employees: 385 },
                  { city: 'Singapore', role: 'APAC Regional Office', teams: 'APAC Operations, Regional Compliance', employees: 120 },
                ].map(office => (
                  <div key={office.city} className="p-3 bg-muted/30 rounded-lg border border-border">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                      <span className="font-semibold text-sm">{office.city}</span>
                    </div>
                    <p className="text-xs text-primary font-medium">{office.role}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">{office.teams}</p>
                    <div className="flex items-center gap-1 mt-2 text-xs">
                      <Users className="w-3 h-3 text-muted-foreground" />
                      <span className="font-medium">{office.employees}</span>
                      <span className="text-muted-foreground">employees</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Network Overview */}
          <NetworkTopology />
        </TabsContent>

        {/* Departments Tab */}
        <TabsContent value="departments" className="mt-4">
          <div className="grid md:grid-cols-2 gap-4">
            {departments.map(dept => (
              <DepartmentCard key={dept.id} department={dept} />
            ))}
          </div>
        </TabsContent>

        {/* Leadership Tab */}
        <TabsContent value="leadership" className="mt-4">
          <div className="grid md:grid-cols-2 gap-4">
            {leadershipTeam.map(member => (
              <LeadershipCard key={member.name} member={member} />
            ))}
          </div>
        </TabsContent>

        {/* Infrastructure Tab */}
        <TabsContent value="infrastructure" className="space-y-4 mt-4">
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
          </div>
          <NetworkTopology />
        </TabsContent>

        {/* Key Contacts Tab */}
        <TabsContent value="contacts" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                Emergency & Operational Contacts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-3">
                {keyContacts.map(contact => (
                  <div key={contact.name} className={cn(
                    "flex items-center gap-3 p-3 rounded-lg border",
                    contact.onCall ? "border-success/30 bg-success/5" : "border-border"
                  )}>
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Phone className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{contact.name}</span>
                        {contact.onCall && (
                          <Badge variant="success" className="text-[9px] px-1 py-0">ON-CALL</Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{contact.role} · {contact.team}</p>
                      <div className="flex items-center gap-3 mt-1 text-[10px] text-muted-foreground">
                        <span className="flex items-center gap-1"><Phone className="w-2.5 h-2.5" />{contact.phone}</span>
                        <span className="flex items-center gap-1"><Mail className="w-2.5 h-2.5" />{contact.email}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function NetworkTopology() {
  return (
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
                  <Badge variant="outline" className="ml-auto text-[10px]">{zone.nodes.length} nodes</Badge>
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
                      
                      {node.details && (
                        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-3 py-2 bg-popover border border-border rounded-lg shadow-lg text-xs text-muted-foreground max-w-[220px] text-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                          {node.details}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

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
  );
}

function DepartmentCard({ department }: { department: Department }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card className="hover:border-primary/30 transition-colors">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-base">{department.name}</CardTitle>
            <p className="text-xs text-primary font-medium mt-0.5">{department.head} — {department.headTitle}</p>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold">{department.headcount}</div>
            <div className="text-[10px] text-muted-foreground">employees</div>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-1">{department.description}</p>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="outline" className="text-[10px]">
            <MapPin className="w-2.5 h-2.5 mr-1" />{department.location}
          </Badge>
          <Badge variant="outline" className="text-[10px]">
            <DollarSign className="w-2.5 h-2.5 mr-1" />{department.budgetAllocation}
          </Badge>
        </div>

        <button onClick={() => setExpanded(!expanded)} className="text-xs text-primary flex items-center gap-1 hover:underline">
          {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          {expanded ? 'Less' : 'More details'}
        </button>

        {expanded && (
          <div className="mt-3 space-y-3 animate-fade-in">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Key Functions</p>
              <div className="space-y-1">
                {department.keyFunctions.map(fn => (
                  <div key={fn} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Briefcase className="w-3 h-3 shrink-0 text-primary" />
                    {fn}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Tools & Platforms</p>
              <div className="flex flex-wrap gap-1">
                {department.tools.map(tool => (
                  <Badge key={tool} variant="secondary" className="text-[10px]">
                    <VendorLinkBadge name={tool} className="text-[10px]" />
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function LeadershipCard({ member }: { member: LeadershipMember }) {
  return (
    <Card className="hover:border-primary/30 transition-colors">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <UserCheck className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm">{member.name}</h4>
            <p className="text-xs text-primary">{member.title}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">{member.department} · {member.yearsAtOrion} years at Orion</p>
            <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{member.bio}</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {member.certifications.map(cert => (
                <Badge key={cert} variant="outline" className="text-[9px] px-1.5 py-0">
                  <Award className="w-2.5 h-2.5 mr-0.5" />{cert}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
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
