import React from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { usePortalNavigation } from '@eops/context/PortalNavigationContext';
import { Environment } from '@eops/types/enterprise';
import { cn } from '@/lib/utils';
import { Server, Shield, ShieldAlert, Eye } from 'lucide-react';

export function EnvironmentSwitcher() {
  const { currentEnvironment, setCurrentEnvironment } = useEnterprise();
  const { setActiveView } = usePortalNavigation();

  const environments: { id: Environment; label: string; icon: React.ReactNode; activeClass: string }[] = [
    { 
      id: 'itsm', 
      label: 'ITSM', 
      icon: <Server className="w-3.5 h-3.5" />,
      activeClass: 'bg-info/15 text-info border-info/40',
    },
    { 
      id: 'grc', 
      label: 'GRC', 
      icon: <Shield className="w-3.5 h-3.5" />,
      activeClass: 'bg-success/15 text-success border-success/40',
    },
    { 
      id: 'vapt', 
      label: 'VAPT', 
      icon: <ShieldAlert className="w-3.5 h-3.5" />,
      activeClass: 'bg-warning/15 text-warning border-warning/40',
    },
    { 
      id: 'soc', 
      label: 'SOC', 
      icon: <Eye className="w-3.5 h-3.5" />,
      activeClass: 'bg-destructive/15 text-destructive border-destructive/40',
    },
  ];

  const handleEnvironmentSwitch = (env: Environment) => {
    if (env === currentEnvironment) return;
    setCurrentEnvironment(env);
    setActiveView('dashboard');
  };

  return (
    <div className="flex items-center gap-0.5 p-0.5 bg-muted/60 rounded-md border border-border/50">
      {environments.map((env) => (
        <button
          key={env.id}
          onClick={() => handleEnvironmentSwitch(env.id)}
          className={cn(
            "flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold tracking-wide transition-all border",
            currentEnvironment === env.id
              ? env.activeClass
              : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted"
          )}
        >
          {env.icon}
          <span>{env.label}</span>
        </button>
      ))}
    </div>
  );
}
