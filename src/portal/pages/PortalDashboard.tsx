// Portal Dashboard — Elite role-specific landing
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { PORTAL_NAV } from '../navigation';
import { Link } from 'react-router-dom';
import { modules } from '@/data/modules';
import { getLabsForRole } from '../labs/roleLabs';
import { ArrowRight } from 'lucide-react';

interface Props { role: SOCRole; }

export const PortalDashboard = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const navItems = PORTAL_NAV[role];
  const labs = getLabsForRole(role);

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Role Header */}
      <div className="relative overflow-hidden rounded-lg border border-border/40 bg-card/50 p-6">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ background: `linear-gradient(135deg, hsl(${config.accentHue}), transparent 70%)` }}
        />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center border font-mono text-xs font-bold"
              style={{
                borderColor: `hsl(${config.accentHue} / 0.4)`,
                backgroundColor: `hsl(${config.accentHue} / 0.1)`,
                color: `hsl(${config.accentForeground})`,
              }}
            >
              {config.shortLabel}
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground tracking-tight">{config.label}</h1>
              <p className="text-xs text-muted-foreground">{config.description}</p>
            </div>
          </div>
          <div className="mt-4 p-3 rounded-md bg-background/60 border border-border/20">
            <p className="text-[11px] text-muted-foreground/80 leading-relaxed font-mono">
              {role === 'soc_l1' && '→ "What do I do when I see an alert related to this topic?"'}
              {role === 'soc_l2' && '→ "How do I investigate and validate this?"'}
              {role === 'soc_l3' && '→ "How do I measure and improve this?"'}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="group rounded-lg border border-border/30 bg-card/30 p-4 hover:border-border/60 hover:bg-card/60 transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-sm font-semibold text-foreground tracking-tight">{item.label}</h3>
              <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-foreground/60 transition-colors" />
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">{item.description}</p>
          </Link>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { value: modules.length, label: 'Modules' },
          { value: labs.length, label: 'Labs' },
          { value: config.tier, label: 'Clearance', isAccent: true },
        ].map((stat, i) => (
          <div key={i} className="rounded-lg border border-border/30 bg-card/30 p-4 text-center">
            <p
              className="text-2xl font-bold font-mono tracking-tight"
              style={stat.isAccent ? { color: `hsl(${config.accentForeground})` } : undefined}
            >
              {stat.value}
            </p>
            <p className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
