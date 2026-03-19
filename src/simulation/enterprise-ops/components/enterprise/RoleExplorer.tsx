import React, { useState } from 'react';
import { careerRoles, CareerRole } from '@eops/data/careerData';
import { CareerInfoPanel } from '@eops/components/enterprise/CareerInfoPanel';
import { VendorLinkBadge, TermTooltip } from '@eops/components/enterprise/TermTooltip';
import { vendorLinks } from '@eops/engine/glossary';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ShieldAlert, Monitor, Shield, Search, GraduationCap, TrendingUp, ExternalLink
} from 'lucide-react';

export function RoleExplorer() {
  const [activeDomain, setActiveDomain] = useState<'all' | 'itsm' | 'grc' | 'vulnerability'>('all');

  const filtered = activeDomain === 'all'
    ? careerRoles
    : careerRoles.filter(r => r.domain === activeDomain);

  const domainColor = (domain: string): 'info' | 'success' | 'critical' => {
    switch (domain) {
      case 'itsm': return 'info';
      case 'grc': return 'success';
      case 'vulnerability': return 'critical';
      default: return 'info';
    }
  };

  const stats = {
    totalRoles: careerRoles.length,
    totalCerts: [...new Set(careerRoles.flatMap(r => r.certifications))].length,
    totalTools: [...new Set(careerRoles.flatMap(r => r.tools))].length,
  };

  const vaptTools = [
    { name: 'Nessus', desc: 'Tenable\'s vulnerability scanner. Industry standard for infrastructure scanning with plugin-based detection.', type: 'Commercial' },
    { name: 'Qualys', desc: 'Cloud-based vulnerability management platform with agent and agentless scanning capabilities.', type: 'Commercial' },
    { name: 'OpenVAS', desc: 'Open-source vulnerability scanner with comprehensive NVT feed for network security auditing.', type: 'Open Source' },
    { name: 'Rapid7 InsightVM', desc: 'Live vulnerability and endpoint analytics with real-time risk prioritization.', type: 'Commercial' },
    { name: 'Tenable.io', desc: 'Cloud-managed vulnerability platform with container, web app, and infrastructure scanning.', type: 'Commercial' },
    { name: 'Nuclei', desc: 'Fast, template-based vulnerability scanner for web applications and infrastructure.', type: 'Open Source' },
    { name: 'Burp Suite', desc: 'Leading web application security testing platform for manual and automated penetration testing.', type: 'Commercial' },
    { name: 'Metasploit', desc: 'Penetration testing framework with exploit modules, payloads, and post-exploitation capabilities.', type: 'Open Source' },
    { name: 'Nmap', desc: 'Network discovery and security auditing tool for host detection, port scanning, and OS fingerprinting.', type: 'Open Source' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/30 rounded-xl p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <GraduationCap className="w-6 h-6 text-primary" />
              <Badge variant="outline" className="border-primary/50 text-primary">Career Intelligence</Badge>
            </div>
            <h1 className="text-2xl font-bold mb-2">Role Explorer</h1>
            <p className="text-muted-foreground max-w-2xl">
              Explore career paths across <TermTooltip term="ITSM">ITSM</TermTooltip>, <TermTooltip term="GRC">GRC</TermTooltip>, and <TermTooltip term="VAPT">Vulnerability Management</TermTooltip>. 
              Discover skills, certifications, salary ranges, and tools for each role.
            </p>
          </div>
          <div className="flex gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">{stats.totalRoles}</div>
              <div className="text-xs text-muted-foreground">Roles</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-warning">{stats.totalCerts}</div>
              <div className="text-xs text-muted-foreground">Certifications</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-info">{stats.totalTools}</div>
              <div className="text-xs text-muted-foreground">Tools</div>
            </div>
          </div>
        </div>
      </div>

      {/* Domain Filter */}
      <Tabs value={activeDomain} onValueChange={(v) => setActiveDomain(v as any)}>
        <TabsList>
          <TabsTrigger value="all" className="gap-1.5"><Search className="w-3.5 h-3.5" />All Domains</TabsTrigger>
          <TabsTrigger value="itsm" className="gap-1.5"><Monitor className="w-3.5 h-3.5" />ITSM</TabsTrigger>
          <TabsTrigger value="grc" className="gap-1.5"><Shield className="w-3.5 h-3.5" />GRC</TabsTrigger>
          <TabsTrigger value="vulnerability" className="gap-1.5"><ShieldAlert className="w-3.5 h-3.5" />Vulnerability</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Role Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map(role => (
          <CareerInfoPanel key={role.id} role={role} accentColor={domainColor(role.domain)} />
        ))}
      </div>

      {/* VAPT Tools Deep Dive - with vendor links */}
      <Card className="border-critical/30 bg-critical/5">
        <CardContent className="p-6">
          <h3 className="font-semibold flex items-center gap-2 mb-4">
            <ShieldAlert className="w-5 h-5 text-critical" />
            <TermTooltip term="VAPT">VAPT</TermTooltip> Tools Reference
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {vaptTools.map(tool => (
              <div key={tool.name} className="p-3 bg-card/80 rounded-lg border border-border hover:border-primary/30 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <VendorLinkBadge name={tool.name} className="font-medium text-sm" />
                  <Badge variant={tool.type === 'Open Source' ? 'success' : 'info'} className="text-[9px]">
                    {tool.type}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{tool.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
