// SHADOWXLAB - Entra Admin Center Visual Simulator
// Interactive simulation of Microsoft Entra ID admin portal

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { 
  Users, Shield, KeyRound, Settings, Activity, AlertTriangle,
  ChevronRight, Search, Bell, User, Lock, CheckCircle2, XCircle,
  Eye, EyeOff, Clock, Globe, Smartphone, Monitor
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EntraUser {
  id: string;
  displayName: string;
  email: string;
  department: string;
  mfaStatus: 'enabled' | 'disabled' | 'enforced';
  riskLevel: 'low' | 'medium' | 'high' | 'none';
  lastSignIn: string;
  signInStatus: 'success' | 'failed' | 'blocked';
  groups: string[];
}

interface EntraSimulatorProps {
  mode: 'user-review' | 'sign-in-logs' | 'risk-detection' | 'conditional-access';
  users?: EntraUser[];
  onAction?: (action: string, data: unknown) => void;
  highlightedElement?: string;
  className?: string;
}

const defaultUsers: EntraUser[] = [
  {
    id: 'u1',
    displayName: 'Alex Johnson',
    email: 'alex.johnson@contoso.com',
    department: 'Finance',
    mfaStatus: 'disabled',
    riskLevel: 'medium',
    lastSignIn: '45 days ago',
    signInStatus: 'success',
    groups: ['All Employees', 'Finance Team', 'VPN Users']
  },
  {
    id: 'u2',
    displayName: 'Sarah Manager',
    email: 'sarah.manager@contoso.com',
    department: 'Operations',
    mfaStatus: 'enforced',
    riskLevel: 'none',
    lastSignIn: '2 hours ago',
    signInStatus: 'success',
    groups: ['All Employees', 'Global Administrators', 'Executive Team']
  },
  {
    id: 'u3',
    displayName: 'John Doe',
    email: 'john.doe@contoso.com',
    department: 'IT',
    mfaStatus: 'enabled',
    riskLevel: 'high',
    lastSignIn: '1 hour ago',
    signInStatus: 'failed',
    groups: ['All Employees', 'IT Support', 'Admin Portal']
  }
];

export const EntraSimulator: React.FC<EntraSimulatorProps> = ({
  mode,
  users = defaultUsers,
  onAction,
  highlightedElement,
  className
}) => {
  const [selectedUser, setSelectedUser] = useState<EntraUser | null>(null);
  const [selectedNav, setSelectedNav] = useState('users');

  const navItems = [
    { id: 'users', label: 'Users', icon: Users },
    { id: 'groups', label: 'Groups', icon: Users },
    { id: 'protection', label: 'Protection', icon: Shield },
    { id: 'signin-logs', label: 'Sign-in logs', icon: Activity },
    { id: 'audit-logs', label: 'Audit logs', icon: Clock }
  ];

  const handleUserClick = (user: EntraUser) => {
    setSelectedUser(user);
    onAction?.('user-selected', user);
  };

  return (
    <div className={cn("rounded-xl border border-border/50 overflow-hidden bg-background", className)}>
      {/* Entra Header */}
      <div className="bg-[#0078d4] text-white px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-white/20 rounded flex items-center justify-center">
              <Shield className="w-4 h-4" />
            </div>
            <span className="font-semibold text-sm">Microsoft Entra admin center</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Search className="w-4 h-4 opacity-70" />
          <Bell className="w-4 h-4 opacity-70" />
          <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
            <User className="w-3 h-3" />
          </div>
        </div>
      </div>

      <div className="flex min-h-[400px]">
        {/* Sidebar Navigation */}
        <div className="w-48 border-r border-border/50 bg-secondary/20 p-2">
          <div className="text-xs text-muted-foreground uppercase tracking-wider px-3 py-2">Identity</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedNav(item.id)}
                className={cn(
                  "w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors",
                  selectedNav === item.id 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-secondary/50",
                  highlightedElement === item.id && "ring-2 ring-warning ring-offset-2 ring-offset-background animate-pulse"
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4">
          {mode === 'user-review' && (
            <UserListView 
              users={users} 
              selectedUser={selectedUser}
              onSelectUser={handleUserClick}
              highlightedElement={highlightedElement}
            />
          )}
          {mode === 'sign-in-logs' && (
            <SignInLogsView users={users} />
          )}
          {mode === 'risk-detection' && (
            <RiskDetectionView users={users} />
          )}
        </div>

        {/* User Detail Panel */}
        {selectedUser && (
          <UserDetailPanel 
            user={selectedUser} 
            onClose={() => setSelectedUser(null)}
            onAction={onAction}
          />
        )}
      </div>
    </div>
  );
};

// User List View Component
const UserListView: React.FC<{
  users: EntraUser[];
  selectedUser: EntraUser | null;
  onSelectUser: (user: EntraUser) => void;
  highlightedElement?: string;
}> = ({ users, selectedUser, onSelectUser, highlightedElement }) => (
  <div>
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg font-semibold">All users</h2>
      <Button size="sm" variant="outline" className="gap-2">
        <Users className="w-4 h-4" />
        New user
      </Button>
    </div>
    
    <div className="border border-border/50 rounded-lg overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-secondary/30 border-b border-border/50">
          <tr>
            <th className="text-left px-4 py-2 font-medium">Display name</th>
            <th className="text-left px-4 py-2 font-medium">MFA</th>
            <th className="text-left px-4 py-2 font-medium">Risk</th>
            <th className="text-left px-4 py-2 font-medium">Last sign-in</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr 
              key={user.id}
              onClick={() => onSelectUser(user)}
              className={cn(
                "border-b border-border/30 cursor-pointer transition-colors",
                selectedUser?.id === user.id ? "bg-primary/10" : "hover:bg-secondary/30",
                highlightedElement === user.id && "ring-2 ring-warning ring-inset animate-pulse"
              )}
            >
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">{user.displayName}</div>
                    <div className="text-xs text-muted-foreground">{user.email}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <MFABadge status={user.mfaStatus} />
              </td>
              <td className="px-4 py-3">
                <RiskBadge level={user.riskLevel} />
              </td>
              <td className="px-4 py-3 text-muted-foreground">{user.lastSignIn}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// Sign-in Logs View
const SignInLogsView: React.FC<{ users: EntraUser[] }> = ({ users }) => {
  const logs = [
    { id: 1, user: 'alex.johnson@contoso.com', status: 'Success', time: '14:32:41', location: 'Mumbai, IN', app: 'Microsoft 365', device: 'Windows 11' },
    { id: 2, user: 'john.doe@contoso.com', status: 'Failure', time: '14:28:15', location: 'Unknown', app: 'Azure Portal', device: 'Unknown' },
    { id: 3, user: 'john.doe@contoso.com', status: 'Failure', time: '14:27:45', location: 'Unknown', app: 'Azure Portal', device: 'Unknown' },
    { id: 4, user: 'sarah.manager@contoso.com', status: 'Success', time: '14:15:22', location: 'Bangalore, IN', app: 'Microsoft Teams', device: 'iOS 17' },
    { id: 5, user: 'john.doe@contoso.com', status: 'Blocked', time: '14:12:01', location: 'Lagos, NG', app: 'Azure Portal', device: 'Linux' }
  ];

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Sign-in logs</h2>
      <div className="border border-border/50 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-secondary/30 border-b border-border/50">
            <tr>
              <th className="text-left px-4 py-2 font-medium">Time</th>
              <th className="text-left px-4 py-2 font-medium">User</th>
              <th className="text-left px-4 py-2 font-medium">Status</th>
              <th className="text-left px-4 py-2 font-medium">Location</th>
              <th className="text-left px-4 py-2 font-medium">Application</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-b border-border/30 hover:bg-secondary/30">
                <td className="px-4 py-3 font-mono text-xs">{log.time}</td>
                <td className="px-4 py-3">{log.user}</td>
                <td className="px-4 py-3">
                  <span className={cn(
                    "inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium",
                    log.status === 'Success' && "bg-success/20 text-success",
                    log.status === 'Failure' && "bg-destructive/20 text-destructive",
                    log.status === 'Blocked' && "bg-warning/20 text-warning"
                  )}>
                    {log.status === 'Success' && <CheckCircle2 className="w-3 h-3" />}
                    {log.status === 'Failure' && <XCircle className="w-3 h-3" />}
                    {log.status === 'Blocked' && <Lock className="w-3 h-3" />}
                    {log.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="flex items-center gap-1">
                    <Globe className="w-3 h-3 text-muted-foreground" />
                    {log.location}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{log.app}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Risk Detection View
const RiskDetectionView: React.FC<{ users: EntraUser[] }> = ({ users }) => {
  const riskEvents = [
    { id: 1, user: 'john.doe@contoso.com', detection: 'Impossible travel', severity: 'high', time: '5 min ago' },
    { id: 2, user: 'john.doe@contoso.com', detection: 'Password spray attack', severity: 'high', time: '15 min ago' },
    { id: 3, user: 'alex.johnson@contoso.com', detection: 'Unfamiliar sign-in properties', severity: 'medium', time: '2 hours ago' }
  ];

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Risk detections</h2>
      <div className="space-y-3">
        {riskEvents.map((event) => (
          <div key={event.id} className={cn(
            "p-4 rounded-lg border",
            event.severity === 'high' && "border-destructive/50 bg-destructive/5",
            event.severity === 'medium' && "border-warning/50 bg-warning/5"
          )}>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle className={cn(
                    "w-4 h-4",
                    event.severity === 'high' && "text-destructive",
                    event.severity === 'medium' && "text-warning"
                  )} />
                  <span className="font-medium">{event.detection}</span>
                </div>
                <div className="text-sm text-muted-foreground">{event.user}</div>
              </div>
              <div className="text-right">
                <span className={cn(
                  "inline-block px-2 py-0.5 rounded text-xs font-medium uppercase",
                  event.severity === 'high' && "bg-destructive/20 text-destructive",
                  event.severity === 'medium' && "bg-warning/20 text-warning"
                )}>
                  {event.severity}
                </span>
                <div className="text-xs text-muted-foreground mt-1">{event.time}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// User Detail Panel
const UserDetailPanel: React.FC<{
  user: EntraUser;
  onClose: () => void;
  onAction?: (action: string, data: unknown) => void;
}> = ({ user, onClose, onAction }) => (
  <div className="w-72 border-l border-border/50 bg-secondary/10 p-4">
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-semibold">User Details</h3>
      <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
        <XCircle className="w-4 h-4" />
      </button>
    </div>

    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
          <User className="w-6 h-6 text-primary" />
        </div>
        <div>
          <div className="font-medium">{user.displayName}</div>
          <div className="text-xs text-muted-foreground">{user.department}</div>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Email</span>
          <span className="font-mono text-xs">{user.email}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">MFA Status</span>
          <MFABadge status={user.mfaStatus} />
        </div>
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">Risk Level</span>
          <RiskBadge level={user.riskLevel} />
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Last Sign-in</span>
          <span>{user.lastSignIn}</span>
        </div>
      </div>

      <div>
        <div className="text-sm font-medium mb-2">Group Memberships</div>
        <div className="space-y-1">
          {user.groups.map((group, i) => (
            <div 
              key={i} 
              className={cn(
                "text-xs px-2 py-1 rounded bg-secondary/50",
                group === 'Global Administrators' && "bg-destructive/20 text-destructive font-medium"
              )}
            >
              {group}
              {group === 'Global Administrators' && (
                <span className="ml-1 text-[10px]">⚠️ HIGH PRIVILEGE</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2 pt-2 border-t border-border/50">
        <Button 
          size="sm" 
          variant="outline" 
          className="w-full justify-start gap-2"
          onClick={() => onAction?.('block-signin', user)}
        >
          <Lock className="w-4 h-4" />
          Block sign-in
        </Button>
        <Button 
          size="sm" 
          variant="outline" 
          className="w-full justify-start gap-2"
          onClick={() => onAction?.('reset-password', user)}
        >
          <KeyRound className="w-4 h-4" />
          Reset password
        </Button>
        <Button 
          size="sm" 
          variant="outline" 
          className="w-full justify-start gap-2 text-destructive hover:text-destructive"
          onClick={() => onAction?.('revoke-sessions', user)}
        >
          <XCircle className="w-4 h-4" />
          Revoke sessions
        </Button>
      </div>
    </div>
  </div>
);

// Helper Components
const MFABadge: React.FC<{ status: EntraUser['mfaStatus'] }> = ({ status }) => (
  <span className={cn(
    "inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium",
    status === 'enforced' && "bg-success/20 text-success",
    status === 'enabled' && "bg-primary/20 text-primary",
    status === 'disabled' && "bg-destructive/20 text-destructive"
  )}>
    {status === 'enforced' && <Shield className="w-3 h-3" />}
    {status === 'enabled' && <CheckCircle2 className="w-3 h-3" />}
    {status === 'disabled' && <XCircle className="w-3 h-3" />}
    {status === 'enforced' ? 'Enforced' : status === 'enabled' ? 'Enabled' : 'Not registered'}
  </span>
);

const RiskBadge: React.FC<{ level: EntraUser['riskLevel'] }> = ({ level }) => (
  <span className={cn(
    "inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium",
    level === 'high' && "bg-destructive/20 text-destructive",
    level === 'medium' && "bg-warning/20 text-warning",
    level === 'low' && "bg-primary/20 text-primary",
    level === 'none' && "bg-secondary text-muted-foreground"
  )}>
    {level === 'none' ? 'None' : level.charAt(0).toUpperCase() + level.slice(1)}
  </span>
);

export default EntraSimulator;
