// SHADOWXLAB - Finance Dashboard Panel
import React from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { EntityDetail } from './EntityDetailDrawer';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { DollarSign, AlertTriangle, TrendingUp } from 'lucide-react';

const formatINR = (v: number) => {
  if (v >= 10000000) return `₹${(v / 10000000).toFixed(1)}Cr`;
  if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`;
  if (v >= 1000) return `₹${(v / 1000).toFixed(0)}K`;
  return `₹${v}`;
};

interface FinancePanelProps {
  onEntityClick: (entity: EntityDetail) => void;
}

export const FinancePanel: React.FC<FinancePanelProps> = ({ onEntityClick }) => {
  const { state } = useEnterprise();
  const { transactions, budgets } = state;

  const handleTxClick = (tx: typeof transactions[0]) => {
    onEntityClick({
      type: 'transaction',
      title: `${tx.type.replace(/_/g, ' ')} — ${formatINR(tx.amount)}`,
      subtitle: `${tx.fromAccount} → ${tx.toAccount}`,
      status: tx.status,
      fields: [
        { label: 'Amount', value: formatINR(tx.amount), highlight: tx.amount > 100000 },
        { label: 'Type', value: tx.type.replace(/_/g, ' ') },
        { label: 'Status', value: tx.status },
        { label: 'Approved By', value: tx.approvedBy || 'Pending' },
        { label: 'Fraudulent', value: tx.isFraudulent, highlight: tx.isFraudulent },
        { label: 'Time', value: tx.timestamp.toLocaleTimeString() },
      ],
      linkedEntities: tx.linkedITSMTicketId ? [
        { type: 'ticket', id: tx.linkedITSMTicketId, label: `ITSM Ticket ${tx.linkedITSMTicketId}` },
      ] : [],
    });
  };

  const flaggedCount = transactions.filter(t => t.status === 'flagged').length;
  const fraudCount = transactions.filter(t => t.isFraudulent && t.status === 'completed').length;
  const totalExposure = transactions
    .filter(t => t.isFraudulent && t.status === 'completed')
    .reduce((s, t) => s + t.amount, 0);

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="flex items-center gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <DollarSign className="w-3.5 h-3.5 text-primary" />
          <span className="font-semibold">{transactions.length} Transactions</span>
        </div>
        {flaggedCount > 0 && (
          <Badge variant="outline" className="bg-amber-500/20 text-amber-400 border-amber-500/30 text-xs">
            {flaggedCount} Flagged
          </Badge>
        )}
        {fraudCount > 0 && (
          <Badge variant="outline" className="bg-destructive/20 text-destructive border-destructive/30 text-xs">
            {fraudCount} Fraud · {formatINR(totalExposure)}
          </Badge>
        )}
      </div>

      {/* Budget overview */}
      <div className="space-y-2">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase">Budget Allocation</h4>
        {budgets.map((b, i) => {
          const pct = Math.round((b.spent / b.allocated) * 100);
          return (
            <div key={i} className="p-3 rounded-lg border border-border/50 bg-secondary/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium">{b.department}</span>
                <span className="text-xs font-mono text-muted-foreground">{formatINR(b.spent)} / {formatINR(b.allocated)}</span>
              </div>
              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                <div
                  className={cn('h-full rounded-full', pct > 90 ? 'bg-destructive' : pct > 70 ? 'bg-amber-400' : 'bg-primary')}
                  style={{ width: `${Math.min(pct, 100)}%` }}
                />
              </div>
              {b.securityBudget > 0 && (
                <div className="text-xs text-muted-foreground mt-1">
                  Security: {formatINR(b.securityBudget)} · Insurance: {formatINR(b.insurancePremium)}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Transactions */}
      {transactions.length > 0 ? (
        <div className="space-y-1.5">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase">Recent Transactions</h4>
          {transactions.slice(0, 6).map(tx => (
            <button
              key={tx.id}
              onClick={() => handleTxClick(tx)}
              className={cn(
                'w-full flex items-center gap-2 p-2 rounded border text-left text-xs transition-colors hover:border-primary/30',
                tx.isFraudulent ? 'border-destructive/30 bg-destructive/5' :
                tx.status === 'flagged' ? 'border-amber-500/30 bg-amber-500/5' :
                'border-border/30 bg-secondary/5'
              )}
            >
              <span className="truncate flex-1">{tx.type.replace(/_/g, ' ')}</span>
              <span className="font-mono font-semibold">{formatINR(tx.amount)}</span>
              <Badge variant="outline" className="text-[10px]">{tx.status}</Badge>
            </button>
          ))}
        </div>
      ) : (
        <div className="text-xs text-muted-foreground text-center py-4 border border-dashed border-border/30 rounded-lg">
          <TrendingUp className="w-4 h-4 mx-auto mb-1 opacity-50" />
          No transactions recorded yet
        </div>
      )}
    </div>
  );
};
