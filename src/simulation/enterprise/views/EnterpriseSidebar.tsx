// SHADOWXLAB - Enterprise Digital Twin Sidebar
// Persistent left navigation with role, nav links, and live metrics

import React from 'react';
import { Link } from 'react-router-dom';
import { useEnterprise } from '../EnterpriseContext';
import { ROLE_VISIBILITY } from '../types';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard, Users2, Headset, Wrench, BookOpen,
  Shield, FileText, ChevronDown, Wifi, Radar, GraduationCap
} from 'lucide-react';

export type EnterpriseView = 'dashboard' | 'role_select' | 'service_desk' | 'tool_universe' | 'frameworks' | 'ms_security' | 'ir_reports' | 'noc_sim' | 'soc_ops' | 'soc_course';
interface SidebarProps {
  activeView: EnterpriseView;
  onNavigate: (view: EnterpriseView) => void;
}

const navItems: { id: EnterpriseView; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'role_select', label: 'Role Select', icon: Users2 },
  { id: 'service_desk', label: 'ServiceNow / SAP / ITSM', icon: Headset },
  { id: 'tool_universe', label: 'Tool Universe', icon: Wrench },
  { id: 'frameworks', label: 'Frameworks', icon: BookOpen },
  { id: 'ms_security', label: 'Microsoft Security', icon: Shield },
  { id: 'ir_reports', label: 'IR Reports', icon: FileText },
  { id: 'noc_sim', label: 'NOC Simulator', icon: Wifi },
  { id: 'soc_ops', label: 'SOC Operations', icon: Radar },
  { id: 'soc_course', label: 'SOC Ops Course', icon: GraduationCap },
];

export const EnterpriseSidebar: React.FC<SidebarProps> = ({ activeView, onNavigate }) => {
  const { metrics, activeRole, switchRole, roleVisibility } = useEnterprise();

  const selectableRoles = ROLE_VISIBILITY.filter(r =>
    ['soc_analyst_l1', 'service_desk', 'hr_manager', 'finance_controller', 'ciso', 'ceo', 'board_member'].includes(r.role)
  );

  const riskPct = metrics.riskScore;
  const repPct = metrics.reputationScore;

  return (
    <div className="w-56 flex-shrink-0 h-full flex flex-col border-r border-border/50 bg-card/80 backdrop-blur-sm">
      {/* Brand — clickable to home */}
      <Link to="/" className="block px-4 py-4 border-b border-border/50 group">
        <div className="text-sm font-bold text-primary tracking-wider group-hover:brightness-125 transition-all">SHADOWXLAB®</div>
        <div className="text-[10px] text-muted-foreground mt-0.5">Enterprise Digital Twin Simulator</div>
      </Link>

      {/* Active Role */}
      <div className="px-4 py-3 border-b border-border/50">
        <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1.5">Active Role</div>
        <div className="relative">
          <select
            value={activeRole}
            onChange={(e) => switchRole(e.target.value as any)}
            className="w-full appearance-none bg-secondary/30 border border-border/50 rounded-md px-3 py-2 pr-7 text-xs font-semibold text-foreground cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {selectableRoles.map(r => (
              <option key={r.role} value={r.role}>{r.label}</option>
            ))}
          </select>
          <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-2 overflow-y-auto">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-2.5 text-xs font-medium transition-colors',
                isActive
                  ? 'text-primary bg-primary/5 border-r-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/20'
              )}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Live Metrics */}
      <div className="px-4 py-3 border-t border-border/50 space-y-3">
        {/* Risk */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-muted-foreground">Risk</span>
            <span className={cn('text-xs font-mono font-bold', riskPct > 60 ? 'text-destructive' : riskPct > 35 ? 'text-amber-400' : 'text-emerald-400')}>
              {riskPct}%
            </span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div
              className={cn('h-full rounded-full transition-all', riskPct > 60 ? 'bg-destructive' : riskPct > 35 ? 'bg-amber-400' : 'bg-emerald-400')}
              style={{ width: `${riskPct}%` }}
            />
          </div>
        </div>

        {/* Reputation */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-muted-foreground">Reputation</span>
            <span className={cn('text-xs font-mono font-bold', repPct < 50 ? 'text-destructive' : repPct < 70 ? 'text-amber-400' : 'text-primary')}>
              {repPct}%
            </span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div
              className={cn('h-full rounded-full transition-all', repPct < 50 ? 'bg-destructive' : repPct < 70 ? 'bg-amber-400' : 'bg-primary')}
              style={{ width: `${repPct}%` }}
            />
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 gap-2 text-[10px]">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Skill Level</span>
            <span className="font-semibold">L1</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">IR Maturity</span>
            <span className="font-semibold">M2</span>
          </div>
        </div>
      </div>

      {/* Footer brand */}
      <div className="px-4 py-3 border-t border-border/50 text-center">
        <div className="text-[10px] font-bold text-primary">SHADOWXLAB®</div>
        <div className="text-[8px] text-muted-foreground leading-relaxed mt-0.5">
          Enterprise Digital Twin Cybersecurity Skill Simulator
        </div>
        <div className="text-[8px] text-muted-foreground mt-1">
          Designed by <span className="text-amber-400">Naveen Kumar Yadav Loya</span>
        </div>
        <div className="text-[7px] text-muted-foreground">
          M.Tech, B.Tech | MCP | CSA | CEH | CompTIA Security+
        </div>
      </div>
    </div>
  );
};
