import React from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { getVisibleModules, getPermission } from '@eops/config/rolePermissions';
import { useEnterpriseAccess, PUBLIC_EOPS_VIEWS } from '@eops/components/enterprise/EnterpriseAccessGate';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, AlertTriangle, GitBranch, Server, Users,
  BarChart3, Shield, Scale, FileWarning, Building, Lock,
  Settings, BookOpen, Sparkles, GraduationCap, ShieldAlert,
  Building2, Eye, FileText, Network, Radio, Zap, Search,
  Activity, Layers, Target, Radar, Bug, MessageSquare,
  Globe, Terminal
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
  const { isPublicPreview } = useEnterpriseAccess();
  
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
    itsm: { label: 'ITSM CORE', color: 'text-info' },
    grc: { label: 'GRC CONTROL ROOM', color: 'text-success' },
    vapt: { label: 'VAPT OPERATIONS', color: 'text-warning' },
    soc: { label: 'SOC CENTER', color: 'text-destructive' },
  };

  const envInfo = envLabelMap[currentEnvironment];

  return (
    <aside className="eops-sidebar w-[200px] min-w-[200px] border-r border-border bg-sidebar h-[calc(100vh-var(--eops-header-h,49px))] sticky top-[var(--eops-header-h,49px)] overflow-y-auto scrollbar-hide">
      <nav className="py-3 space-y-0.5">
        {/* Role Info — prominent, no card wrapper */}
        <div className="px-4 pb-3 mb-1 border-b border-sidebar-border">
          <p className="text-sm font-semibold text-foreground leading-tight">
            {rolePermission.displayName}
          </p>
          <p className="text-[11px] text-muted-foreground leading-snug mt-0.5">
            {rolePermission.description.slice(0, 55)}...
          </p>
        </div>

        {/* Company Portal Section */}
        <div className="pb-2 mb-1 border-b border-sidebar-border">
          <SectionLabel color="text-primary">Company Portal</SectionLabel>
          
          <SidebarItem id="company-portal" label="Overview" icon={<Building2 className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} />
          <SidebarItem id="astranova" label="AstraNova" icon={<Globe className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview && !PUBLIC_EOPS_VIEWS.has('astranova')}
            trailing={<Badge variant="outline" className="text-[10px] py-0 px-1 h-4 leading-none text-primary border-primary/30">Digital Twin</Badge>} />
          <SidebarItem id="cyberops-center" label="CyberOPS" icon={<Terminal className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview && !PUBLIC_EOPS_VIEWS.has('cyberops-center')}
            trailing={<Badge variant="outline" className="text-[10px] py-0 px-1 h-4 leading-none text-destructive border-destructive/30">Live</Badge>} />
          <SidebarItem id="soc-operations" label="SOC Operations" icon={<Eye className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview && !PUBLIC_EOPS_VIEWS.has('soc-operations')}
            trailing={<span className="w-2 h-2 rounded-full bg-success animate-pulse" />} />
          <SidebarItem id="interactive-soc" label="Interactive SOC" icon={<Radar className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview && !PUBLIC_EOPS_VIEWS.has('interactive-soc')}
            trailing={<Badge variant="outline" className="text-[10px] py-0 px-1 h-4 leading-none text-warning border-warning/30">Live</Badge>} />
          <SidebarItem id="network-lab" label="Network Lab" icon={<Network className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview && !PUBLIC_EOPS_VIEWS.has('network-lab')} />
          <SidebarItem id="policies" label="Policies" icon={<FileText className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview && !PUBLIC_EOPS_VIEWS.has('policies')}
            trailing={<Badge variant="outline" className="text-[10px] py-0 px-1.5 h-4 leading-none">12</Badge>} />
        </div>

        {/* Environment Module Section */}
        <div className="pb-2 mb-1 border-b border-sidebar-border">
          <SectionLabel color={envInfo.color}>{envInfo.label}</SectionLabel>

          {filteredModules.map(item => {
            const badge = getBadge(item.id);
            const isLocked = isPublicPreview && !PUBLIC_EOPS_VIEWS.has(item.id);
            return (
              <SidebarItem
                key={item.id}
                id={item.id}
                label={item.label}
                icon={item.icon}
                active={activeView}
                onClick={onViewChange}
                locked={isLocked}
                trailing={badge !== undefined && badge > 0 ? (
                  <Badge variant="critical" className="text-[10px] h-4 px-1.5 leading-none font-semibold">
                    {badge}
                  </Badge>
                ) : undefined}
              />
            );
          })}
        </div>

        {/* Learning Section */}
        <div className="pb-2">
          <SectionLabel color="text-muted-foreground">Learning</SectionLabel>
          
          <SidebarItem id="itsm-course" label="ITSM Course" icon={<GraduationCap className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview}
            trailing={<Badge variant="outline" className="text-[10px] py-0 px-1.5 h-4 leading-none">6 modules</Badge>} />
          <SidebarItem id="grc-course" label="GRC Course" icon={<Shield className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview}
            trailing={<Badge variant="outline" className="text-[10px] py-0 px-1.5 h-4 leading-none">5 modules</Badge>} />
          <SidebarItem id="vr-course" label="VR Course" icon={<ShieldAlert className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview}
            trailing={<Badge variant="outline" className="text-[10px] py-0 px-1.5 h-4 leading-none">6 modules</Badge>} />
          <SidebarItem id="vapt-course" label="VAPT Course" icon={<Target className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview}
            trailing={<Badge variant="outline" className="text-[10px] py-0 px-1 h-4 leading-none text-warning border-warning/30">10 mod</Badge>} />
          <SidebarItem id="blockchain-course" label="Blockchain Security" icon={<Layers className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview}
            trailing={<Badge variant="outline" className="text-[10px] py-0 px-1 h-4 leading-none text-warning border-warning/30">18 mod</Badge>} />
          <SidebarItem id="soc-course" label="SOC Ops Course" icon={<Radar className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview}
            trailing={<Badge variant="outline" className="text-[10px] py-0 px-1.5 h-4 leading-none">10 modules</Badge>} />
          <SidebarItem id="labs" label="Quick Labs" icon={<BookOpen className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview}
            trailing={<Sparkles className="w-3 h-3 text-warning" />} />
          <SidebarItem id="role-explorer" label="Role Explorer" icon={<GraduationCap className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview}
            trailing={<Badge variant="outline" className="text-[10px] py-0 px-1 h-4 leading-none text-primary border-primary/30">New</Badge>} />
          <SidebarItem id="interview-ecology" label="Interview Prep" icon={<MessageSquare className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} locked={isPublicPreview}
            trailing={<Badge variant="outline" className="text-[10px] py-0 px-1 h-4 leading-none text-warning border-warning/30">19 mod</Badge>} />
        </div>

        {/* Settings */}
        <div className="pt-1 border-t border-sidebar-border">
          <SidebarItem id="settings" label="Settings" icon={<Settings className="w-4 h-4" />}
            active={activeView} onClick={onViewChange} />
        </div>
      </nav>
    </aside>
  );
}

function SectionLabel({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <div className="px-4 py-1.5">
      <span className={cn("text-[10px] font-bold uppercase tracking-widest", color)}>
        {children}
      </span>
    </div>
  );
}

function SidebarItem({ 
  id, label, icon, active, onClick, trailing, locked 
}: { 
  id: string; label: string; icon: React.ReactNode; 
  active: string; onClick: (id: string) => void;
  trailing?: React.ReactNode;
  locked?: boolean;
}) {
  const isActive = active === id;

  return (
    <button
      onClick={() => onClick(id)}
      className={cn(
        "w-full flex items-center gap-2.5 px-4 py-1.5 text-[13px] font-medium transition-colors border-l-2",
        isActive
          ? "border-l-primary bg-primary/10 text-foreground"
          : "border-l-transparent text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/40",
        locked && "opacity-60"
      )}
    >
      <span className={cn("shrink-0", isActive && "text-primary")}>{icon}</span>
      <span className="flex-1 text-left truncate">{label}</span>
      {locked && <Lock className="w-3 h-3 text-muted-foreground shrink-0" />}
      {!locked && trailing && <span className="ml-auto shrink-0">{trailing}</span>}
    </button>
  );
}
