import React from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { ITSMRole, GRCRole } from '@eops/types/enterprise';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { User, Shield, Eye, Settings, UserCog, Scale, Lock, Building, AlertTriangle } from 'lucide-react';

const itsmRoleConfig: { role: ITSMRole; label: string; icon: React.ReactNode }[] = [
  { role: 'end_user', label: 'End User', icon: <User className="w-3.5 h-3.5" /> },
  { role: 'it_support_l1', label: 'IT Support L1', icon: <UserCog className="w-3.5 h-3.5" /> },
  { role: 'it_support_l2', label: 'IT Support L2', icon: <UserCog className="w-3.5 h-3.5" /> },
  { role: 'change_manager', label: 'Change Manager', icon: <Settings className="w-3.5 h-3.5" /> },
  { role: 'service_owner', label: 'Service Owner', icon: <Building className="w-3.5 h-3.5" /> },
  { role: 'soc_analyst', label: 'SOC Analyst', icon: <Eye className="w-3.5 h-3.5 text-info" /> },
  { role: 'grc_viewer', label: 'GRC Viewer', icon: <Eye className="w-3.5 h-3.5 text-success" /> },
];

const grcRoleConfig: { role: GRCRole; label: string; icon: React.ReactNode }[] = [
  { role: 'grc_program_manager', label: 'GRC Program Manager', icon: <Shield className="w-3.5 h-3.5" /> },
  { role: 'internal_auditor', label: 'Internal Auditor', icon: <Scale className="w-3.5 h-3.5" /> },
  { role: 'risk_owner', label: 'Risk Owner', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
  { role: 'compliance_officer', label: 'Compliance Officer', icon: <Scale className="w-3.5 h-3.5" /> },
  { role: 'privacy_officer', label: 'Privacy Officer / DPO', icon: <Lock className="w-3.5 h-3.5" /> },
  { role: 'vendor_risk_manager', label: 'Vendor Risk Manager', icon: <Building className="w-3.5 h-3.5" /> },
  { role: 'security_ops_liaison', label: 'Security Ops Liaison', icon: <Eye className="w-3.5 h-3.5" /> },
  { role: 'ciso', label: 'CISO', icon: <Shield className="w-3.5 h-3.5 text-primary" /> },
];

export function RoleSwitcher() {
  const { currentEnvironment, currentRole, setCurrentRole } = useEnterprise();
  
  const roleConfig = currentEnvironment === 'itsm' ? itsmRoleConfig : grcRoleConfig;
  const currentRoleConfig = roleConfig.find(r => r.role === currentRole) || roleConfig[0];

  return (
    <Select value={currentRole} onValueChange={(value) => setCurrentRole(value as ITSMRole | GRCRole)}>
      <SelectTrigger className={cn(
        "w-[180px] h-8 text-xs bg-muted/60 border-border/50",
        currentRole === 'ciso' && "border-primary/50 bg-primary/10"
      )}>
        <div className="flex items-center gap-1.5">
          {currentRoleConfig.icon}
          <SelectValue placeholder="Select role" />
        </div>
      </SelectTrigger>
      <SelectContent>
        {roleConfig.map(({ role, label, icon }) => (
          <SelectItem key={role} value={role}>
            <div className="flex items-center gap-2">
              {icon}
              <span className="text-xs">{label}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
