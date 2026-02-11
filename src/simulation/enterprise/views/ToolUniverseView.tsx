// SHADOWXLAB - Tool Universe View
// Directory of all security tools available in the simulation

import React from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Shield, Search, Activity, Eye, Lock, Cloud, FileCheck, Terminal, Wifi, Database } from 'lucide-react';

interface ToolEntry {
  name: string;
  category: string;
  description: string;
  icon: typeof Shield;
  status: 'available' | 'integrated' | 'coming_soon';
  link?: string;
}

const TOOLS: ToolEntry[] = [
  { name: 'Microsoft Sentinel', category: 'SIEM', description: 'Cloud-native SIEM with KQL-based hunting and automated incident response', icon: Search, status: 'available', link: '/tool-explorer' },
  { name: 'Microsoft Defender XDR', category: 'XDR', description: 'Extended detection and response across endpoints, email, identity, and cloud', icon: Shield, status: 'available', link: '/tool-explorer' },
  { name: 'Microsoft Entra ID', category: 'IAM', description: 'Identity and access management with Conditional Access, MFA, and risk-based policies', icon: Lock, status: 'available', link: '/tool-explorer' },
  { name: 'Microsoft Purview', category: 'DLP', description: 'Data loss prevention, sensitivity labels, and compliance management', icon: Eye, status: 'available', link: '/tool-explorer' },
  { name: 'SOC Dashboard', category: 'SOC', description: 'Enterprise SOC operations center with live alert queue and SIEM integration', icon: Activity, status: 'integrated' },
  { name: 'GRC Suite', category: 'GRC', description: 'Risk Register, Compliance Dashboard, DPDP workflow, CERT-In reporting', icon: FileCheck, status: 'integrated' },
  { name: 'Network Monitor', category: 'NOC', description: 'Real-time infrastructure health, uptime tracking, and outage management', icon: Wifi, status: 'integrated' },
  { name: 'IAM Console', category: 'IAM', description: 'Account management, access reviews, privilege monitoring, and MFA enforcement', icon: Lock, status: 'integrated' },
  { name: 'Cloud Security', category: 'Cloud', description: 'AWS/Azure resource monitoring, misconfiguration detection, and cost tracking', icon: Cloud, status: 'integrated' },
  { name: 'Log Analyzer', category: 'Forensics', description: 'Deep-dive log analysis with pattern matching and anomaly detection', icon: Terminal, status: 'coming_soon' },
  { name: 'Threat Intel Platform', category: 'TI', description: 'Threat intelligence feeds, IOC correlation, and campaign tracking', icon: Database, status: 'coming_soon' },
];

const statusLabels: Record<string, { text: string; class: string }> = {
  available: { text: 'Available', class: 'text-primary border-primary/30' },
  integrated: { text: 'Live in Sim', class: 'text-emerald-400 border-emerald-400/30' },
  coming_soon: { text: 'Coming Soon', class: 'text-muted-foreground border-border/50' },
};

export const ToolUniverseView: React.FC = () => {
  const categories = [...new Set(TOOLS.map(t => t.category))];

  return (
    <div className="p-6 overflow-y-auto h-full space-y-6">
      <div>
        <h1 className="text-xl font-bold mb-1">Tool Universe</h1>
        <p className="text-xs text-muted-foreground">
          Complete directory of security tools available across the simulation platform
        </p>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <Badge key={cat} variant="outline" className="text-xs">{cat}</Badge>
        ))}
      </div>

      {/* Tool grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {TOOLS.map(tool => {
          const Icon = tool.icon;
          const st = statusLabels[tool.status];
          const content = (
            <div
              className={cn(
                'p-4 rounded-xl border transition-all h-full',
                tool.status !== 'coming_soon'
                  ? 'border-border/50 bg-card/30 hover:border-primary/30 cursor-pointer'
                  : 'border-border/30 bg-secondary/5 opacity-60'
              )}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold">{tool.name}</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{tool.description}</p>
              <div className="flex items-center justify-between">
                <Badge variant="outline" className={cn('text-[10px]', st.class)}>{st.text}</Badge>
                <span className="text-[10px] text-muted-foreground">{tool.category}</span>
              </div>
            </div>
          );

          return tool.link ? (
            <Link key={tool.name} to={tool.link}>{content}</Link>
          ) : (
            <div key={tool.name}>{content}</div>
          );
        })}
      </div>
    </div>
  );
};
