// SHADOWXLAB - Frameworks View
// Interactive GRC frameworks mapped to enterprise state

import React from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { BookOpen, Shield, AlertTriangle, CheckCircle2, XCircle, HelpCircle } from 'lucide-react';

interface FrameworkDef {
  id: string;
  name: string;
  fullName: string;
  controls: { id: string; title: string; stateKey: string }[];
}

const FRAMEWORKS: FrameworkDef[] = [
  {
    id: 'nist_csf', name: 'NIST CSF', fullName: 'NIST Cybersecurity Framework',
    controls: [
      { id: 'ID.AM', title: 'Asset Management', stateKey: 'nocAssets' },
      { id: 'PR.AC', title: 'Access Control', stateKey: 'iamAccounts' },
      { id: 'PR.DS', title: 'Data Security', stateKey: 'cloudResources' },
      { id: 'DE.AE', title: 'Anomalies & Events', stateKey: 'iamEvents' },
      { id: 'DE.CM', title: 'Continuous Monitoring', stateKey: 'nocEvents' },
      { id: 'RS.RP', title: 'Response Planning', stateKey: 'decisionsLog' },
    ]
  },
  {
    id: 'iso_27001', name: 'ISO 27001', fullName: 'ISO/IEC 27001:2022',
    controls: [
      { id: 'A.5.1', title: 'Information Security Policies', stateKey: 'controls' },
      { id: 'A.8.2', title: 'Privileged Access Rights', stateKey: 'iamAccounts' },
      { id: 'A.8.16', title: 'Monitoring Activities', stateKey: 'nocEvents' },
      { id: 'A.5.24', title: 'Incident Management Planning', stateKey: 'decisionsLog' },
      { id: 'A.5.36', title: 'Compliance with Policies', stateKey: 'controls' },
    ]
  },
  {
    id: 'mitre', name: 'MITRE ATT&CK', fullName: 'MITRE ATT&CK Enterprise',
    controls: [
      { id: 'TA0001', title: 'Initial Access', stateKey: 'iamEvents' },
      { id: 'TA0003', title: 'Persistence', stateKey: 'iamAccounts' },
      { id: 'TA0004', title: 'Privilege Escalation', stateKey: 'iamEvents' },
      { id: 'TA0005', title: 'Defense Evasion', stateKey: 'devOpsEvents' },
      { id: 'TA0006', title: 'Credential Access', stateKey: 'iamEvents' },
      { id: 'TA0040', title: 'Impact', stateKey: 'consequences' },
    ]
  },
  {
    id: 'pci_dss', name: 'PCI DSS', fullName: 'PCI DSS v4.0',
    controls: [
      { id: 'R1', title: 'Network Security Controls', stateKey: 'nocAssets' },
      { id: 'R8', title: 'Identify Users & Authenticate', stateKey: 'iamAccounts' },
      { id: 'R10', title: 'Log & Monitor All Access', stateKey: 'iamEvents' },
      { id: 'R12', title: 'Organizational Policies', stateKey: 'controls' },
    ]
  },
  {
    id: 'dpdp', name: 'DPDP Act', fullName: 'Digital Personal Data Protection Act 2023',
    controls: [
      { id: 'S4', title: 'Data Breach Notification (72h)', stateKey: 'controls' },
      { id: 'S7', title: 'Rights of Data Principals', stateKey: 'employees' },
      { id: 'S8', title: 'Duties of Data Fiduciary', stateKey: 'controls' },
      { id: 'S17', title: 'Cross-Border Data Transfer', stateKey: 'cloudResources' },
    ]
  },
];

export const FrameworksView: React.FC = () => {
  const { state, metrics } = useEnterprise();
  const [expanded, setExpanded] = React.useState<string>(FRAMEWORKS[0].id);

  const getControlStatus = (stateKey: string): 'compliant' | 'partial' | 'non_compliant' => {
    switch (stateKey) {
      case 'iamAccounts': {
        const noMfa = state.iamAccounts.filter(a => !a.mfaEnabled).length;
        return noMfa === 0 ? 'compliant' : noMfa <= 1 ? 'partial' : 'non_compliant';
      }
      case 'iamEvents': {
        const anomalous = state.iamEvents.filter(e => e.isAnomalous).length;
        return anomalous === 0 ? 'compliant' : anomalous <= 2 ? 'partial' : 'non_compliant';
      }
      case 'nocAssets': {
        const down = state.nocAssets.filter(a => a.status === 'down').length;
        return down === 0 ? 'compliant' : 'non_compliant';
      }
      case 'nocEvents': {
        const critical = state.nocEvents.filter(e => e.severity === 'critical').length;
        return critical === 0 ? 'compliant' : critical <= 1 ? 'partial' : 'non_compliant';
      }
      case 'controls': {
        const nonComp = state.controls.filter(c => c.status === 'non_compliant').length;
        return nonComp === 0 ? 'compliant' : nonComp <= 1 ? 'partial' : 'non_compliant';
      }
      case 'cloudResources': {
        const exposed = state.cloudResources.filter(r => r.publiclyAccessible || !r.encryptionEnabled).length;
        return exposed === 0 ? 'compliant' : exposed <= 1 ? 'partial' : 'non_compliant';
      }
      case 'decisionsLog': {
        const incorrect = state.decisionsLog.filter(d => d.outcome === 'incorrect').length;
        return incorrect === 0 ? 'compliant' : 'partial';
      }
      case 'consequences':
        return state.consequences.length === 0 ? 'compliant' : 'partial';
      case 'employees':
        return state.employees.filter(e => e.riskFlags.length > 0).length === 0 ? 'compliant' : 'partial';
      case 'devOpsEvents': {
        const unreviewed = state.devOpsEvents.filter(e => !e.securityReviewed).length;
        return unreviewed === 0 ? 'compliant' : 'non_compliant';
      }
      default:
        return 'partial';
    }
  };

  const statusIcon = (s: string) => {
    if (s === 'compliant') return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />;
    if (s === 'partial') return <HelpCircle className="w-3.5 h-3.5 text-amber-400" />;
    return <XCircle className="w-3.5 h-3.5 text-destructive" />;
  };

  return (
    <div className="p-6 overflow-y-auto h-full space-y-6">
      <div>
        <h1 className="text-xl font-bold mb-1">Governance Frameworks</h1>
        <p className="text-xs text-muted-foreground">
          Live compliance mapping against enterprise state — controls auto-assessed from simulation data
        </p>
      </div>

      {/* Overall compliance score */}
      <div className="grid grid-cols-5 gap-3">
        {FRAMEWORKS.map(fw => {
          const statuses = fw.controls.map(c => getControlStatus(c.stateKey));
          const compliant = statuses.filter(s => s === 'compliant').length;
          const pct = Math.round((compliant / statuses.length) * 100);
          return (
            <button
              key={fw.id}
              onClick={() => setExpanded(fw.id)}
              className={cn(
                'p-3 rounded-xl border text-center transition-all',
                expanded === fw.id ? 'border-primary/50 bg-primary/5' : 'border-border/50 bg-card/30 hover:border-primary/30'
              )}
            >
              <div className="text-xs font-bold mb-1">{fw.name}</div>
              <div className={cn('text-lg font-mono font-bold', pct >= 80 ? 'text-emerald-400' : pct >= 50 ? 'text-amber-400' : 'text-destructive')}>
                {pct}%
              </div>
              <div className="text-[10px] text-muted-foreground">{compliant}/{statuses.length} pass</div>
            </button>
          );
        })}
      </div>

      {/* Expanded framework detail */}
      {FRAMEWORKS.filter(fw => fw.id === expanded).map(fw => (
        <div key={fw.id} className="border border-border/50 rounded-xl bg-card/30 overflow-hidden">
          <div className="px-4 py-3 border-b border-border/30 bg-secondary/10">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold">{fw.fullName}</h3>
            </div>
          </div>
          <div className="p-4 space-y-2">
            {fw.controls.map(ctl => {
              const status = getControlStatus(ctl.stateKey);
              return (
                <div
                  key={ctl.id}
                  className={cn(
                    'flex items-center gap-3 p-3 rounded-lg border text-xs',
                    status === 'non_compliant' ? 'border-destructive/30 bg-destructive/5' :
                    status === 'partial' ? 'border-amber-500/30 bg-amber-500/5' :
                    'border-border/30 bg-secondary/10'
                  )}
                >
                  {statusIcon(status)}
                  <span className="font-mono font-semibold text-muted-foreground w-16">{ctl.id}</span>
                  <span className="flex-1">{ctl.title}</span>
                  <Badge variant="outline" className={cn('text-[10px]',
                    status === 'compliant' ? 'text-emerald-400 border-emerald-400/30' :
                    status === 'partial' ? 'text-amber-400 border-amber-400/30' :
                    'text-destructive border-destructive/30'
                  )}>
                    {status.replace('_', ' ')}
                  </Badge>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};
