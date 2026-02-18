import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users, Shield, Lock, Unlock, Search, Key, AlertTriangle,
  Clock, CheckCircle2, XCircle, Eye, Activity, Target
} from "lucide-react";
import { idamUsers, accessReviews } from "../data/idamData";
import type { IDAMUser, AccessReview } from "../data/idamData";
import { Alert5W1HPanel } from "./Alert5W1HPanel";

const statusColor: Record<string, string> = {
  active: 'text-success', locked: 'text-destructive', disabled: 'text-muted-foreground', suspended: 'text-warning',
};
const riskColor: Record<string, string> = {
  low: 'bg-success/20 text-success border-success/30', medium: 'bg-warning/20 text-warning border-warning/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30', critical: 'bg-destructive/20 text-destructive border-destructive/30',
};
const reviewStatusColor: Record<string, string> = {
  pending: 'bg-warning/20 text-warning', approved: 'bg-success/20 text-success',
  revoked: 'bg-destructive/20 text-destructive', expired: 'bg-muted text-muted-foreground',
};

function buildAlertContext(review: AccessReview, user?: IDAMUser) {
  return {
    severity: review.riskFlag ? 'high' : 'medium',
    source: 'IAM',
    description: `Access review for ${review.userName}: ${review.permission} on ${review.resource}. ${review.reason || ''}`,
    affectedAssets: [review.resource],
    mitreTactic: review.permission.includes('Admin') || review.permission.includes('Full Control') ? 'Privilege Escalation' : 'Credential Access',
    mitreId: review.permission.includes('Admin') ? 'T1078' : undefined,
    timestamp: review.lastUsed || review.grantedDate,
    user: review.userName,
  };
}

function buildUserAlertContext(user: IDAMUser) {
  return {
    severity: user.riskLevel === 'critical' ? 'critical' : user.riskLevel === 'high' ? 'high' : 'medium',
    source: 'IAM',
    description: `Identity risk investigation: ${user.displayName} (${user.role}) — ${user.riskLevel} risk. ${!user.mfaEnabled ? 'MFA disabled. ' : ''}${user.failedAttempts > 3 ? `${user.failedAttempts} failed login attempts. ` : ''}${user.passwordAge > 90 ? `Password age: ${user.passwordAge} days. ` : ''}`,
    affectedAssets: user.groups,
    mitreTactic: user.failedAttempts > 3 ? 'Credential Access' : user.privileged ? 'Privilege Escalation' : 'Initial Access',
    mitreId: user.failedAttempts > 3 ? 'T1110' : user.privileged ? 'T1078' : undefined,
    timestamp: user.lastLogin,
    user: user.username,
    hostname: user.loginLocation,
  };
}

export const IDAMSimulator = () => {
  const [users, setUsers] = useState(idamUsers);
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [reviews, setReviews] = useState(accessReviews);
  const [selectedReview, setSelectedReview] = useState<string | null>(null);
  const [severityFilter, setSeverityFilter] = useState<string>('all');

  const toggleLock = (id: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'locked' ? 'active' : 'locked' } : u));
  };

  const handleReview = (id: string, action: 'approved' | 'revoked') => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, reviewStatus: action, reviewer: 'Analyst' } : r));
  };

  const filtered = useMemo(() => {
    return users.filter(u => {
      const matchesSearch = !search || u.displayName.toLowerCase().includes(search.toLowerCase()) || u.username.includes(search) || u.department.toLowerCase().includes(search.toLowerCase());
      const matchesRisk = severityFilter === 'all' || u.riskLevel === severityFilter;
      return matchesSearch && matchesRisk;
    });
  }, [users, search, severityFilter]);

  const stats = useMemo(() => ({
    total: users.length,
    privileged: users.filter(u => u.privileged).length,
    highRisk: users.filter(u => u.riskLevel === 'high' || u.riskLevel === 'critical').length,
    noMfa: users.filter(u => !u.mfaEnabled).length,
    locked: users.filter(u => u.status === 'locked').length,
    pendingReviews: reviews.filter(r => r.reviewStatus === 'pending').length,
    riskFlags: reviews.filter(r => r.riskFlag).length,
  }), [users, reviews]);

  return (
    <div className="h-full flex flex-col">
      {/* Enterprise Header */}
      <div className="px-4 py-3 border-b border-border/50 bg-card/40">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-sm font-bold flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              Identity Governance & Access Management
            </h2>
            <p className="text-[10px] text-muted-foreground">AGH-IDAM — Apex Global Holdings | Identity lifecycle, access certification & privilege management</p>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-mono text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{stats.total} identities</span>
            <span>|</span>
            <span>{stats.pendingReviews} pending reviews</span>
          </div>
        </div>
      </div>

      {/* Metrics Strip */}
      <div className="grid grid-cols-5 lg:grid-cols-7 gap-1 px-4 py-2 border-b border-border/30 bg-secondary/10">
        {[
          { label: 'Total', value: stats.total, color: 'text-foreground' },
          { label: 'Privileged', value: stats.privileged, color: 'text-warning' },
          { label: 'High Risk', value: stats.highRisk, color: 'text-destructive' },
          { label: 'No MFA', value: stats.noMfa, color: 'text-amber-400' },
          { label: 'Locked', value: stats.locked, color: 'text-muted-foreground' },
          { label: 'Reviews', value: stats.pendingReviews, color: 'text-primary' },
          { label: 'Risk Flags', value: stats.riskFlags, color: 'text-destructive' },
        ].map(s => (
          <div key={s.label} className="text-center py-1">
            <div className={cn("text-sm font-mono font-bold", s.color)}>{s.value}</div>
            <div className="text-[8px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="users" className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="mx-4 mt-2 bg-secondary/30 border border-border/30">
          <TabsTrigger value="users" className="gap-1.5 text-xs"><Users className="w-3 h-3" />Identity Directory ({filtered.length})</TabsTrigger>
          <TabsTrigger value="reviews" className="gap-1.5 text-xs"><Shield className="w-3 h-3" />Access Reviews ({stats.pendingReviews})</TabsTrigger>
        </TabsList>

        {/* USERS TAB */}
        <TabsContent value="users" className="flex-1 overflow-auto px-4 pb-4">
          <div className="flex gap-2 mt-2 mb-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 h-8 bg-secondary/30 border-border/30 text-xs font-mono" />
            </div>
            <select value={severityFilter} onChange={e => setSeverityFilter(e.target.value)} className="bg-secondary/30 border border-border/30 rounded-md px-2 text-xs text-foreground h-8">
              <option value="all">All Risk</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div className="space-y-1.5">
            {filtered.map(u => (
              <div
                key={u.id}
                className={cn(
                  "rounded-lg border p-2.5 cursor-pointer transition-all hover:bg-secondary/20",
                  selectedUser === u.id ? "border-primary bg-primary/5" : "border-border/30",
                  (u.riskLevel === 'critical' || u.riskLevel === 'high') && selectedUser !== u.id && "border-destructive/20"
                )}
                onClick={() => setSelectedUser(selectedUser === u.id ? null : u.id)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={cn("w-2 h-2 rounded-full flex-shrink-0", u.status === 'active' ? 'bg-success' : u.status === 'locked' ? 'bg-destructive' : 'bg-muted-foreground')} />
                    <div className="min-w-0">
                      <div className="font-medium text-xs">{u.displayName}</div>
                      <div className="text-[10px] text-muted-foreground">{u.username} • {u.department} • {u.role}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0 flex-wrap justify-end">
                    {u.privileged && <Badge variant="outline" className="text-[9px] px-1 py-0 border-warning/30 text-warning">PRIVILEGED</Badge>}
                    <Badge variant="outline" className={cn("text-[9px] px-1 py-0", riskColor[u.riskLevel])}>{u.riskLevel.toUpperCase()}</Badge>
                    {u.mfaEnabled ? <Key className="w-3 h-3 text-success" /> : <AlertTriangle className="w-3 h-3 text-destructive" />}
                  </div>
                </div>

                {selectedUser === u.id && (
                  <div className="mt-2 pt-2 border-t border-border/30 space-y-2" onClick={e => e.stopPropagation()}>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 text-[10px]">
                      <div><span className="text-muted-foreground">MFA:</span> {u.mfaEnabled ? u.mfaType : <span className="text-destructive font-medium">Disabled</span>}</div>
                      <div><span className="text-muted-foreground">Password Age:</span> <span className={u.passwordAge > 90 ? 'text-destructive' : ''}>{u.passwordAge}d</span></div>
                      <div><span className="text-muted-foreground">Failed Attempts:</span> <span className={u.failedAttempts > 3 ? 'text-destructive' : ''}>{u.failedAttempts}</span></div>
                      <div><span className="text-muted-foreground">Last Login:</span> {u.lastLogin ? new Date(u.lastLogin).toLocaleTimeString() : 'N/A'}</div>
                      <div><span className="text-muted-foreground">Location:</span> {u.loginLocation || 'N/A'}</div>
                      <div><span className="text-muted-foreground">Status:</span> <span className={statusColor[u.status]}>{u.status}</span></div>
                    </div>
                    <div className="text-[10px] text-muted-foreground">Groups: {u.groups.join(', ')}</div>

                    {/* 5W1H Investigation for high-risk users */}
                    {(u.riskLevel === 'high' || u.riskLevel === 'critical' || !u.mfaEnabled || u.failedAttempts > 3) && (
                      <Alert5W1HPanel
                        alertId={`idam-user-${u.id}`}
                        alert={buildUserAlertContext(u)}
                      />
                    )}

                    {/* Action buttons */}
                    <div className="flex gap-1.5 pt-1">
                      <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-primary/30 text-primary" onClick={() => {}}>
                        <Eye className="w-3 h-3 mr-1" />Investigate
                      </Button>
                      <Button
                        size="sm" variant="outline"
                        className={cn("text-[10px] h-6 px-2", u.status === 'locked' ? "border-success/30 text-success" : "border-destructive/30 text-destructive")}
                        onClick={() => toggleLock(u.id)}
                      >
                        {u.status === 'locked' ? <><Unlock className="w-3 h-3 mr-1" />Unlock</> : <><Lock className="w-3 h-3 mr-1" />Lock Account</>}
                      </Button>
                      {!u.mfaEnabled && (
                        <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-warning/30 text-warning" onClick={() => {}}>
                          <Key className="w-3 h-3 mr-1" />Enforce MFA
                        </Button>
                      )}
                      <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-warning/30 text-warning" onClick={() => {}}>
                        <AlertTriangle className="w-3 h-3 mr-1" />Escalate
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        {/* ACCESS REVIEWS TAB */}
        <TabsContent value="reviews" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-1.5 mt-2">
            {reviews.map(r => {
              const user = users.find(u => u.id === r.userId);
              return (
                <div
                  key={r.id}
                  className={cn(
                    "rounded-lg border p-2.5 cursor-pointer transition-all hover:bg-secondary/20",
                    selectedReview === r.id ? "border-primary bg-primary/5" : r.riskFlag ? "border-warning/30 bg-warning/5" : "border-border/30"
                  )}
                  onClick={() => setSelectedReview(selectedReview === r.id ? null : r.id)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                        <Badge variant="outline" className={cn("text-[9px] px-1 py-0", r.riskFlag ? 'bg-destructive/20 text-destructive border-destructive/30' : 'bg-info/20 text-info border-info/30')}>
                          {r.riskFlag ? 'HIGH RISK' : 'STANDARD'}
                        </Badge>
                        <Badge variant="outline" className={cn("text-[9px] px-1 py-0", reviewStatusColor[r.reviewStatus])}>
                          {r.reviewStatus.toUpperCase()}
                        </Badge>
                        {r.reviewer && <span className="text-[9px] text-muted-foreground">→ {r.reviewer}</span>}
                      </div>
                      <div className="font-medium text-xs">{r.userName} → {r.resource}</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">Permission: {r.permission} • Granted: {r.grantedDate}</div>
                      {r.reason && <div className="text-[10px] text-warning mt-0.5">{r.reason}</div>}
                    </div>
                    <div className="text-[9px] text-muted-foreground whitespace-nowrap flex items-center gap-1 flex-shrink-0">
                      <Clock className="w-3 h-3" />
                      {r.lastUsed ? new Date(r.lastUsed).toLocaleTimeString() : 'Never'}
                    </div>
                  </div>

                  {selectedReview === r.id && (
                    <div className="mt-2 pt-2 border-t border-border/30 space-y-2" onClick={e => e.stopPropagation()}>
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 text-[10px]">
                        <div><span className="text-muted-foreground">User:</span> {r.userName}</div>
                        <div><span className="text-muted-foreground">Resource:</span> {r.resource}</div>
                        <div><span className="text-muted-foreground">Permission:</span> {r.permission}</div>
                        <div><span className="text-muted-foreground">Last Used:</span> {r.lastUsed ? new Date(r.lastUsed).toLocaleString() : 'Never'}</div>
                      </div>

                      {/* 5W1H Investigation Panel */}
                      <Alert5W1HPanel
                        alertId={`idam-review-${r.id}`}
                        alert={buildAlertContext(r, user)}
                      />

                      {/* Action buttons */}
                      {r.reviewStatus === 'pending' && (
                        <div className="flex gap-1.5 pt-1">
                          <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-primary/30 text-primary" onClick={() => {}}>
                            <Eye className="w-3 h-3 mr-1" />Investigate
                          </Button>
                          <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-success/30 text-success" onClick={() => handleReview(r.id, 'approved')}>
                            <CheckCircle2 className="w-3 h-3 mr-1" />Approve
                          </Button>
                          <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-destructive/30 text-destructive" onClick={() => handleReview(r.id, 'revoked')}>
                            <XCircle className="w-3 h-3 mr-1" />Revoke
                          </Button>
                          <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-warning/30 text-warning" onClick={() => {}}>
                            <AlertTriangle className="w-3 h-3 mr-1" />Escalate
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
