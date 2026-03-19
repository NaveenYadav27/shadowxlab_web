import React from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { Environment } from '@eops/types/enterprise';
import { cn } from '@/lib/utils';
import { Server, Shield, ShieldAlert, Eye } from 'lucide-react';

export function EnvironmentSwitcher() {
  const { currentEnvironment, setCurrentEnvironment } = useEnterprise();

  const environments: { id: Environment; label: string; icon: React.ReactNode; color: string; activeClass: string }[] = [
    { 
      id: 'itsm', 
      label: 'ITSM', 
      icon: <Server className="w-4 h-4" />,
      color: 'info',
      activeClass: 'bg-info/20 text-info border border-info/30',
    },
    { 
      id: 'grc', 
      label: 'GRC', 
      icon: <Shield className="w-4 h-4" />,
      color: 'success',
      activeClass: 'bg-success/20 text-success border border-success/30',
    },
    { 
      id: 'vapt', 
      label: 'VAPT', 
      icon: <ShieldAlert className="w-4 h-4" />,
      color: 'warning',
      activeClass: 'bg-warning/20 text-warning border border-warning/30',
    },
    { 
      id: 'soc', 
      label: 'SOC', 
      icon: <Eye className="w-4 h-4" />,
      color: 'critical',
      activeClass: 'bg-critical/20 text-critical border border-critical/30',
    },
  ];

  return (
    <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
      {environments.map((env) => (
        <button
          key={env.id}
          onClick={() => setCurrentEnvironment(env.id)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all",
            currentEnvironment === env.id
              ? `${env.activeClass} shadow-sm`
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          )}
        >
          {env.icon}
          <span className="hidden md:inline">{env.label}</span>
        </button>
      ))}
    </div>
  );
}
