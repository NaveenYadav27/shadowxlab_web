// Portal Dashboard — Role-specific landing page
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { PORTAL_NAV } from '../navigation';
import { useCurrentPortalRole } from '../usePortalRedirect';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { modules } from '@/data/modules';
import { getLabsForRole } from '../labs/roleLabs';

interface Props { role: SOCRole; }

export const PortalDashboard = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const navItems = PORTAL_NAV[role];
  const labs = getLabsForRole(role);

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Role Header */}
      <div className={cn('rounded-xl border p-6', config.borderColor, config.bgColor)}>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{config.icon}</span>
          <h1 className={cn('text-2xl font-bold', config.color)}>{config.label}</h1>
        </div>
        <p className="text-sm text-muted-foreground">{config.description}</p>
        <div className="mt-4 p-3 rounded-lg bg-background/50 border border-border/30">
          <p className="text-xs text-muted-foreground italic">
            "A topic is aligned ONLY IF a SOC {role === 'soc_l1' ? 'L1 fresher' : role === 'soc_l2' ? 'L2 analyst' : 'L3 leader'} can answer: 
            '{role === 'soc_l1' ? 'What do I do when I see an alert related to this topic?' : role === 'soc_l2' ? 'How do I investigate and validate this?' : 'How do I measure and improve this?'}' 
            without needing extra explanation."
          </p>
        </div>
      </div>

      {/* Quick Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {navItems.map((item) => (
          <Link key={item.path} to={item.path}
            className="rounded-xl border border-border/50 bg-card p-5 hover:border-primary/30 hover:bg-card/80 transition-all group">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{item.icon}</span>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{item.label}</h3>
            </div>
            <p className="text-xs text-muted-foreground">{item.description}</p>
          </Link>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-border/50 bg-card p-5 text-center">
          <p className="text-3xl font-bold text-foreground">{modules.length}</p>
          <p className="text-xs text-muted-foreground mt-1">Modules</p>
        </div>
        <div className="rounded-xl border border-border/50 bg-card p-5 text-center">
          <p className="text-3xl font-bold text-foreground">{labs.length}</p>
          <p className="text-xs text-muted-foreground mt-1">Labs</p>
        </div>
        <div className="rounded-xl border border-border/50 bg-card p-5 text-center">
          <p className={cn('text-3xl font-bold', config.color)}>{config.shortLabel}</p>
          <p className="text-xs text-muted-foreground mt-1">Your Role</p>
        </div>
      </div>
    </div>
  );
};
