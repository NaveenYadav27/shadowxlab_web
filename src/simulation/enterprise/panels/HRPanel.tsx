// SHADOWXLAB - HR Dashboard Panel
import React from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { EntityDetail } from './EntityDetailDrawer';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Users, AlertTriangle, UserMinus, UserPlus } from 'lucide-react';

interface HRPanelProps {
  onEntityClick: (entity: EntityDetail) => void;
}

export const HRPanel: React.FC<HRPanelProps> = ({ onEntityClick }) => {
  const { state } = useEnterprise();
  const { employees, hrActions } = state;

  const handleEmployeeClick = (emp: typeof employees[0]) => {
    onEntityClick({
      type: 'employee',
      title: emp.name,
      subtitle: `${emp.role} · ${emp.department}`,
      status: emp.status,
      fields: [
        { label: 'Department', value: emp.department },
        { label: 'Role', value: emp.role },
        { label: 'Status', value: emp.status, highlight: emp.status !== 'active' },
        { label: 'Access Level', value: emp.accessLevel },
        { label: 'PII Access', value: emp.piiDataAccess, highlight: emp.piiDataAccess },
        { label: 'Hire Date', value: emp.hireDate.toLocaleDateString() },
        { label: 'Risk Flags', value: emp.riskFlags.length > 0 ? emp.riskFlags.join(', ') : 'None', highlight: emp.riskFlags.length > 0 },
        { label: 'Last Review', value: emp.lastReview?.toLocaleDateString() || 'Never' },
      ],
      linkedEntities: [
        { type: 'IAM Account', id: emp.linkedIAMUserId, label: `IAM: ${emp.linkedIAMUserId}` },
      ],
    });
  };

  const atRisk = employees.filter(e => e.riskFlags.length > 0 || e.status === 'offboarding');
  const activeCount = employees.filter(e => e.status === 'active').length;

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="flex items-center gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-primary" />
          <span className="font-semibold">{employees.length} Employees</span>
        </div>
        <span className="text-muted-foreground">{activeCount} active</span>
        {atRisk.length > 0 && (
          <Badge variant="outline" className="bg-amber-500/20 text-amber-400 border-amber-500/30 text-xs">
            {atRisk.length} At Risk
          </Badge>
        )}
      </div>

      {/* Employee list */}
      <div className="space-y-1.5">
        {employees.map(emp => (
          <button
            key={emp.id}
            onClick={() => handleEmployeeClick(emp)}
            className={cn(
              'w-full flex items-center gap-3 p-3 rounded-lg border text-left text-xs transition-colors hover:border-primary/30',
              emp.riskFlags.length > 0 ? 'border-amber-500/30 bg-amber-500/5' :
              emp.status !== 'active' ? 'border-border/50 bg-secondary/5' :
              'border-border/30 bg-secondary/10'
            )}
          >
            <div className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold',
              emp.status === 'offboarding' ? 'bg-amber-500/20 text-amber-400' :
              emp.status === 'terminated' ? 'bg-destructive/20 text-destructive' :
              'bg-primary/10 text-primary'
            )}>
              {emp.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate">{emp.name}</div>
              <div className="text-muted-foreground">{emp.role} · {emp.department}</div>
            </div>
            <Badge variant="outline" className="text-[10px]">{emp.status}</Badge>
            {emp.riskFlags.length > 0 && <AlertTriangle className="w-3 h-3 text-amber-400 flex-shrink-0" />}
          </button>
        ))}
      </div>

      {/* Recent HR actions */}
      {hrActions.length > 0 && (
        <div className="space-y-1.5">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase">Recent Actions</h4>
          {hrActions.slice(0, 4).map(action => (
            <div key={action.id} className="flex items-center gap-2 p-2 rounded border border-border/30 bg-secondary/5 text-xs">
              {action.type === 'offboard' || action.type === 'terminate' ? (
                <UserMinus className="w-3 h-3 text-amber-400" />
              ) : (
                <UserPlus className="w-3 h-3 text-primary" />
              )}
              <span className="flex-1">{action.type} — {action.employeeId}</span>
              <Badge variant="outline" className="text-[10px]">{action.status}</Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
