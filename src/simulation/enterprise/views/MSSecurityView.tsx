// SHADOWXLAB - Microsoft Security View
// Quick-access to MS Security tool simulators

import React from 'react';
import { Link } from 'react-router-dom';
import { useEnterprise } from '../EnterpriseContext';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Shield, Search, Lock, Eye, ExternalLink } from 'lucide-react';

const MS_TOOLS = [
  {
    name: 'Microsoft Sentinel',
    icon: Search,
    description: 'Cloud-native SIEM — KQL hunting, incident investigation, automated playbooks',
    features: ['KQL Query Lab', 'Incident Queue', 'Threat Hunting', 'Workbooks'],
    link: '/tool-explorer',
    color: 'text-blue-400',
  },
  {
    name: 'Microsoft Defender XDR',
    icon: Shield,
    description: 'Extended detection and response — attack timeline, alert correlation, automated investigation',
    features: ['Alert Queue', 'Attack Timeline', 'Device Inventory', 'Threat Analytics'],
    link: '/tool-explorer',
    color: 'text-emerald-400',
  },
  {
    name: 'Microsoft Entra ID',
    icon: Lock,
    description: 'Identity & access management — Conditional Access, MFA, risky sign-ins, identity protection',
    features: ['Sign-in Logs', 'Risk Detection', 'Conditional Access', 'Access Reviews'],
    link: '/tool-explorer',
    color: 'text-violet-400',
  },
  {
    name: 'Microsoft Purview',
    icon: Eye,
    description: 'Data governance & compliance — DLP policies, sensitivity labels, data catalog, activity explorer',
    features: ['DLP Policies', 'Sensitivity Labels', 'Data Catalog', 'Activity Explorer'],
    link: '/tool-explorer',
    color: 'text-amber-400',
  },
];

export const MSSecurityView: React.FC = () => {
  const { metrics } = useEnterprise();

  return (
    <div className="p-6 overflow-y-auto h-full space-y-6">
      <div>
        <h1 className="text-xl font-bold mb-1">Microsoft Security Suite</h1>
        <p className="text-xs text-muted-foreground">
          SC-200 / SC-300 / SC-400 aligned simulators — interactive tool training integrated with enterprise state
        </p>
      </div>

      {/* Quick metrics */}
      <div className="flex items-center gap-4 text-xs">
        <div>Risk: <span className={cn('font-mono font-bold', metrics.riskScore > 60 ? 'text-destructive' : 'text-emerald-400')}>{metrics.riskScore}%</span></div>
        <div>Compliance: <span className={cn('font-mono font-bold', metrics.complianceStatus < 70 ? 'text-destructive' : 'text-emerald-400')}>{metrics.complianceStatus}%</span></div>
      </div>

      {/* Tool cards */}
      <div className="grid grid-cols-2 gap-4">
        {MS_TOOLS.map(tool => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.name}
              to={tool.link}
              className="p-5 rounded-xl border border-border/50 bg-card/30 hover:border-primary/30 transition-all group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center bg-secondary/30', tool.color)}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold group-hover:text-primary transition-colors">{tool.name}</h3>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{tool.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {tool.features.map(f => (
                  <Badge key={f} variant="outline" className="text-[10px]">{f}</Badge>
                ))}
              </div>
              <div className="flex items-center gap-1 mt-3 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink className="w-3 h-3" />
                Open in Tool Explorer
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
