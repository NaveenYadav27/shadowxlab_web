import React from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { getVisibleModules, getPermission } from '@eops/config/rolePermissions';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, AlertTriangle, GitBranch, Server, Users,
  BarChart3, Shield, Scale, FileWarning, Building, Lock,
  Settings, BookOpen, Sparkles, GraduationCap, ShieldAlert,
  Building2, Eye, FileText, Network, Radio, Zap, Search,
  Activity, Layers, Target, Radar, Bug
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

const itsmModules: Record<string, NavItem> = {
  dashboard: { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
  incidents: { id: 'incidents', label: 'Incidents', icon: <AlertTriangle className="w-4 h-4" /> },
  requests: { id: 'requests', label: 'Requests', icon: <FileWarning className="w-4 h-4" /> },
  changes: { id: 'changes', label: 'Changes', icon: <GitBranch className="w-4 h-4" /> },
  cmdb: { id: 'cmdb', label: 'CMDB', icon: <Server className="w-4 h-4" /> },
  vulnerabilities: { id: 'vulnerabilities', label: 'Vulnerabilities', icon: <ShieldAlert className="w-4 h-4" /> },
  users: { id: 'users', label: 'Users & Groups', icon: <Users className="w-4 h-4" /> },
  reports: { id: 'reports', label: 'Reports', icon: <BarChart3 className="w-4 h-4" /> },
};

const grcModules: Record<string, NavItem> = {
  dashboard: { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
  risks: { id: 'risks', label: 'Risk Register', icon: <AlertTriangle className="w-4 h-4" /> },
  audits: { id: 'audits', label: 'Audit Findings', icon: <Scale className="w-4 h-4" /> },
  compliance: { id: 'compliance', label: 'Compliance Cases', icon: <FileWarning className="w-4 h-4" /> },
  privacy: { id: 'privacy', label: 'Privacy / DSAR', icon: <Lock className="w-4 h-4" /> },
  vendors: { id: 'vendors', label: 'Third-Party Risk', icon: <Building className="w-4 h-4" /> },
  controls: { id: 'controls', label: 'Controls', icon: <Shield className="w-4 h-4" /> },
  reports: { id: 'reports', label: 'Reports', icon: <BarChart3 className="w-4 h-4" /> },
};

const vaptModules: Record<string, NavItem> = {
  dashboard: { id: 'dashboard', label: 'VAPT Dashboard', icon: <Target className="w-4 h-4" /> },
  vulnerabilities: { id: 'vulnerabilities', label: 'Vulnerabilities', icon: <Bug className="w-4 h-4" /> },
  'vuln-response': { id: 'vuln-response', label: 'Vuln Response', icon: <Shield className="w-4 h-4" /> },
  cmdb: { id: 'cmdb', label: 'Asset Inventory', icon: <Layers className="w-4 h-4" /> },
};

const socModules: Record<string, NavItem> = {
  dashboard: { id: 'dashboard', label: 'SOC Dashboard', icon: <Radar className="w-4 h-4" /> },
  cmdb: { id: 'cmdb', label: 'Asset Inventory', icon: <Layers className="w-4 h-4" /> },
};

interface SidebarNavProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export function SidebarNav({ activeView, onViewChange }: SidebarNavProps) {
  const { currentEnvironment, currentRole, itsmMetrics, grcMetrics, vulnerabilities, isSuperAdmin } = useEnterprise();
  
  const visibleModuleIds = getVisibleModules(currentRole, isSuperAdmin);
  const rolePermission = getPermission(currentRole);
  
  const getModulesForEnv = () => {
    switch (currentEnvironment) {
      case 'vapt': return vaptModules;
      case 'soc': return socModules;
      case 'grc': return grcModules;
      default: return itsmModules;
    }
  };

  const modules = getModulesForEnv();
  
  const filteredModules = currentEnvironment === 'vapt' || currentEnvironment === 'soc'
    ? Object.values(modules)
    : Object.values(modules).filter(mod => visibleModuleIds.includes(mod.id));

  const getBadge = (moduleId: string): number | undefined => {
    if (currentEnvironment === 'itsm') {
      if (moduleId === 'incidents') return itsmMetrics.criticalIncidents;
      if (moduleId === 'changes') return itsmMetrics.pendingChanges;
      if (moduleId === 'vulnerabilities') return vulnerabilities.filter(v => v.severity === 'critical' && v.status !== 'closed' && v.status !== 'remediated').length;
    } else if (currentEnvironment === 'grc') {
      if (moduleId === 'risks') return grcMetrics.criticalFindings;
      if (moduleId === 'audits') return grcMetrics.openFindings;
      if (moduleId === 'vendors') return grcMetrics.vendorAlerts;
    } else if (currentEnvironment === 'vapt') {
      if (moduleId === 'vulnerabilities') return vulnerabilities.filter(v => v.severity === 'critical' && v.status !== 'closed' && v.status !== 'remediated').length;
    }
    return undefined;
  };

  const envLabelMap: Record<string, { label: string; color: string }> = {
    itsm: { label: 'ITSM Core', color: 'text-info' },
    grc: { label: 'GRC Control Room', color: 'text-success' },
    vapt: { label: 'VAPT / Vulnerability Response', color: 'text-warning' },
    soc: { label: 'Security Operations Center', color: 'text-critical' },
  };

  const envInfo = envLabelMap[currentEnvironment];

  return (
    <aside className="w-56 border-r border-border bg-sidebar h-[calc(100vh-57px)] sticky top-[57px] overflow-y-auto">
      <nav className="p-3 space-y-1">
        {/* Role Info */}
        <div className="px-3 py-3 mb-2 bg-sidebar-accent/30 rounded-lg">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Current Role
          </span>
          <p className="text-sm font-semibold text-foreground mt-1">
            {rolePermission.displayName}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {rolePermission.description.slice(0, 50)}...
          </p>
        </div>

        {/* Company Portal Section */}
        <div className="pb-3 mb-1 border-b border-sidebar-border">
          <div className="px-3 py-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Company Portal
            </span>
          </div>
          
          <NavButton id="company-portal" label="Overview" icon={<Building2 className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} />
          <NavButton id="soc-operations" label="SOC Operations" icon={<Eye className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} badge={<span className="w-2 h-2 rounded-full bg-success animate-pulse" />} />
          <NavButton id="network-lab" label="Network Lab" icon={<Network className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} />
          <NavButton id="policies" label="Policies" icon={<FileText className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} badgeText="12" />
        </div>

        {/* Environment Label */}
        <div className="px-3 py-2 mb-1">
          <span className={cn("text-xs font-semibold uppercase tracking-wider", envInfo.color)}>
            {envInfo.label}
          </span>
        </div>

        {/* Nav Items */}
        {filteredModules.map(item => {
          const badge = getBadge(item.id);
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors",
                activeView === item.id
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
              )}
            >
              <span className="flex items-center gap-3">
                {item.icon}
                {item.label}
              </span>
              {badge !== undefined && badge > 0 && (
                <Badge variant="critical" className="text-xs h-5 px-1.5">
                  {badge}
                </Badge>
              )}
            </button>
          );
        })}

        {/* Learning Section */}
        <div className="pt-4 mt-4 border-t border-sidebar-border">
          <div className="px-3 py-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Learning
            </span>
          </div>
          
          <NavButton id="itsm-course" label="ITSM Course" icon={<GraduationCap className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} activeColor="info" badgeText="6 modules" />
          <NavButton id="grc-course" label="GRC Course" icon={<Shield className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} activeColor="success" badgeText="5 modules" />
          <NavButton id="vr-course" label="VR Course" icon={<ShieldAlert className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} activeColor="critical" badgeText="6 modules" />
          <NavButton id="labs" label="Quick Labs" icon={<BookOpen className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} activeColor="primary"
            badge={<Sparkles className="w-3 h-3 text-warning" />} />
          <NavButton id="role-explorer" label="Role Explorer" icon={<GraduationCap className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} activeColor="warning" badgeText="New" />
        </div>

        {/* Settings */}
        <div className="pt-4 mt-4 border-t border-sidebar-border">
          <NavButton id="settings" label="Settings" icon={<Settings className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} />
        </div>
      </nav>
    </aside>
  );
}

function NavButton({ 
  id, label, icon, active, onClick, activeColor, badge, badgeText 
}: { 
  id: string; label: string; icon: React.ReactNode; 
  active: string; onClick: (id: string) => void;
  activeColor?: string; badge?: React.ReactNode; badgeText?: string;
}) {
  const colorMap: Record<string, string> = {
    info: 'bg-info/20 text-info',
    success: 'bg-success/20 text-success',
    critical: 'bg-critical/20 text-critical',
    warning: 'bg-warning/20 text-warning',
    primary: 'bg-primary/20 text-primary',
  };

  return (
    <button
      onClick={() => onClick(id)}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
        active === id
          ? activeColor ? colorMap[activeColor] : "bg-sidebar-accent text-sidebar-accent-foreground"
          : "text-sidebar-foreground hover:bg-sidebar-accent/50"
      )}
    >
      {icon}
      <span className="flex-1 text-left">{label}</span>
      {badge && <span className="ml-auto">{badge}</span>}
      {badgeText && !badge && (
        <Badge variant="outline" className="ml-auto text-[10px] py-0 px-1.5">{badgeText}</Badge>
      )}
    </button>
  );
}
