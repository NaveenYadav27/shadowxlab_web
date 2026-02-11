// SHADOWXLAB - IAM/PAM Dashboard Panel
import React from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { EntityDetail } from './EntityDetailDrawer';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Key, AlertTriangle, Shield, Lock } from 'lucide-react';

interface IAMPanelProps {
  onEntityClick: (entity: EntityDetail) => void;
}

export const IAMPanel: React.FC<IAMPanelProps> = ({ onEntityClick }) => {
  const { state } = useEnterprise();
  const { iamAccounts, iamEvents } = state;

  const handleAccountClick = (acct: typeof iamAccounts[0]) => {
    const now = new Date();
    const reviewOverdue = acct.accessReviewDue && acct.accessReviewDue < now;
    onEntityClick({
      type: 'account',
      title: acct.displayName,
      subtitle: `@${acct.username} · ${acct.department}`,
      status: acct.status,
      fields: [
        { label: 'Privilege', value: acct.privilegeLevel, highlight: acct.privilegeLevel === 'admin' || acct.privilegeLevel === 'emergency' },
        { label: 'MFA', value: acct.mfaEnabled, highlight: !acct.mfaEnabled },
        { label: 'Risk Score', value: acct.riskScore, highlight: acct.riskScore > 70 },
        { label: 'Failed Attempts', value: acct.failedAttempts, highlight: acct.failedAttempts > 5 },
        { label: 'Groups', value: acct.groups.join(', ') },
        { label: 'Last Login', value: acct.lastLogin?.toLocaleString() || 'Never' },
        { label: 'Review Due', value: acct.accessReviewDue?.toLocaleDateString() || 'N/A', highlight: !!reviewOverdue },
        { label: 'Emergency Access', value: acct.emergencyAccessActive, highlight: acct.emergencyAccessActive },
      ],
      linkedEntities: acct.linkedHREmployeeId ? [
        { type: 'HR Employee', id: acct.linkedHREmployeeId, label: `Employee: ${acct.linkedHREmployeeId}` },
      ] : [],
    });
  };

  const highRisk = iamAccounts.filter(a => a.riskScore > 70);
  const noMFA = iamAccounts.filter(a => !a.mfaEnabled);

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="flex items-center gap-4 text-xs flex-wrap">
        <div className="flex items-center gap-1.5">
          <Key className="w-3.5 h-3.5 text-primary" />
          <span className="font-semibold">{iamAccounts.length} Accounts</span>
        </div>
        {highRisk.length > 0 && (
          <Badge variant="outline" className="bg-destructive/20 text-destructive border-destructive/30 text-xs">
            {highRisk.length} High Risk
          </Badge>
        )}
        {noMFA.length > 0 && (
          <Badge variant="outline" className="bg-amber-500/20 text-amber-400 border-amber-500/30 text-xs">
            {noMFA.length} No MFA
          </Badge>
        )}
      </div>

      {/* Accounts */}
      <div className="space-y-1.5">
        {iamAccounts.map(acct => {
          const now = new Date();
          const reviewOverdue = acct.accessReviewDue && acct.accessReviewDue < now;
          return (
            <button
              key={acct.id}
              onClick={() => handleAccountClick(acct)}
              className={cn(
                'w-full flex items-center gap-3 p-3 rounded-lg border text-left text-xs transition-colors hover:border-primary/30',
                acct.riskScore > 70 ? 'border-destructive/30 bg-destructive/5' :
                acct.status !== 'active' ? 'border-amber-500/30 bg-amber-500/5' :
                'border-border/30 bg-secondary/10'
              )}
            >
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center',
                acct.privilegeLevel === 'admin' ? 'bg-destructive/20 text-destructive' :
                acct.privilegeLevel === 'service_account' ? 'bg-violet-500/20 text-violet-400' :
                'bg-primary/10 text-primary'
              )}>
                {acct.privilegeLevel === 'service_account' ? <Shield className="w-3.5 h-3.5" /> :
                 acct.privilegeLevel === 'admin' ? <Key className="w-3.5 h-3.5" /> :
                 <Lock className="w-3.5 h-3.5" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{acct.displayName}</div>
                <div className="text-muted-foreground">@{acct.username} · {acct.privilegeLevel}</div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {!acct.mfaEnabled && <span className="text-amber-400 text-[10px]">NO MFA</span>}
                {reviewOverdue && <AlertTriangle className="w-3 h-3 text-amber-400" />}
                <span className={cn('font-mono text-[10px]', acct.riskScore > 70 ? 'text-destructive' : 'text-muted-foreground')}>
                  R:{acct.riskScore}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Recent IAM events */}
      {iamEvents.length > 0 && (
        <div className="space-y-1.5">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase">Recent Events</h4>
          {iamEvents.slice(0, 4).map(evt => (
            <div key={evt.id} className={cn(
              'flex items-center gap-2 p-2 rounded border text-xs',
              evt.isAnomalous ? 'border-destructive/30 bg-destructive/5' : 'border-border/30 bg-secondary/5'
            )}>
              <span className="flex-1">{evt.type.replace(/_/g, ' ')} — {evt.accountId}</span>
              {evt.isAnomalous && <Badge variant="outline" className="text-[10px] bg-destructive/20 text-destructive">Anomalous</Badge>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
