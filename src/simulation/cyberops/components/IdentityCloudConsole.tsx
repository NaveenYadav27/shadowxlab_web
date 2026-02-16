import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users, Shield, Lock, Unlock, Search, Key, AlertTriangle, Clock,
  CheckCircle2, XCircle, Cloud, Eye, Square, Globe, TrendingUp,
  TrendingDown, Minus, ArrowRight, Zap, UserCheck
} from "lucide-react";
import { idamUsers, accessReviews } from "../data/idamData";
import { cloudResources, securityGroups } from "../data/cloudVmData";
import {
  privilegedAnomalies, dormantAccounts, cloudMisconfigurations,
  policyDriftAlerts, riskHeatmap
} from "../data/identityCloudData";
import type { IDAMUser } from "../data/idamData";

const statusColor: Record<string, string> = {
  active: 'text-success', locked: 'text-destructive', disabled: 'text-muted-foreground', suspended: 'text-warning',
};
const riskBadge: Record<string, string> = {
  low: 'bg-success/20 text-success border-success/30', medium: 'bg-warning/20 text-warning border-warning/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30', critical: 'bg-destructive/20 text-destructive border-destructive/30',
};
const trendIcon = (t: string) => t === 'improving' ? <TrendingDown className="w-3 h-3 text-success" /> : t === 'degrading' ? <TrendingUp className="w-3 h-3 text-destructive" /> : <Minus className="w-3 h-3 text-muted-foreground" />;
const heatColor = (s: number) => s >= 75 ? 'bg-destructive/30 border-destructive/40' : s >= 50 ? 'bg-orange-500/20 border-orange-500/30' : s >= 30 ? 'bg-warning/20 border-warning/30' : 'bg-success/20 border-success/30';

// --- Identity Risk Score ---
const useIdentityRiskScore = () => useMemo(() => {
  const noMfa = idamUsers.filter(u => !u.mfaEnabled && u.status === 'active').length;
  const highRisk = idamUsers.filter(u => u.riskLevel === 'high' || u.riskLevel === 'critical').length;
  const dormant = dormantAccounts.filter(d => d.riskLevel === 'high').length;
  const anomalies = privilegedAnomalies.filter(a => a.status === 'open' || a.status === 'investigating').length;
  const drifts = policyDriftAlerts.filter(d => d.domain === 'identity' && (d.severity === 'critical' || d.severity === 'high')).length;
  const penalty = (noMfa * 12) + (highRisk * 8) + (dormant * 6) + (anomalies * 10) + (drifts * 7);
  return Math.max(0, Math.min(100, 100 - penalty));
}, []);

export const IdentityCloudConsole = () => {
  const [users, setUsers] = useState(idamUsers);
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [reviews, setReviews] = useState(accessReviews);

  const identityRisk = useIdentityRiskScore();

  const toggleLock = (id: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'locked' ? 'active' : 'locked' } : u));
  };
  const handleReview = (id: string, action: 'approved' | 'revoked') => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, reviewStatus: action, reviewer: 'Analyst' } : r));
  };

  const filtered = users.filter(u => !search || u.displayName.toLowerCase().includes(search.toLowerCase()) || u.username.includes(search) || u.department.toLowerCase().includes(search.toLowerCase()));

  const stats = useMemo(() => ({
    totalUsers: users.length,
    privileged: users.filter(u => u.privileged).length,
    noMfa: users.filter(u => !u.mfaEnabled && u.status === 'active').length,
    openAnomalies: privilegedAnomalies.filter(a => a.status === 'open' || a.status === 'investigating').length,
    dormant: dormantAccounts.length,
    cloudMisconfig: cloudMisconfigurations.filter(c => c.status === 'open').length,
    policyDrifts: policyDriftAlerts.length,
    pendingReviews: reviews.filter(r => r.reviewStatus === 'pending').length,
  }), [users, reviews]);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border/50 bg-secondary/10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-display font-bold text-foreground">Identity &amp; Cloud Risk Management</h2>
            <p className="text-[10px] text-muted-foreground">Apex Global Holdings • Unified IAM, PAM &amp; Cloud Security Posture</p>
          </div>
          <div className={cn("text-center px-3 py-1 rounded border",
            identityRisk >= 70 ? 'border-success/30 bg-success/10' :
            identityRisk >= 40 ? 'border-warning/30 bg-warning/10' :
            'border-destructive/30 bg-destructive/10'
          )}>
            <div className={cn("text-lg font-display font-bold",
              identityRisk >= 70 ? 'text-success' : identityRisk >= 40 ? 'text-warning' : 'text-destructive'
            )}>{identityRisk}</div>
            <div className="text-[9px] text-muted-foreground">Identity Risk Score</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-2 p-3 border-b border-border/50">
        {[
          { label: 'Open Anomalies', value: stats.openAnomalies, color: 'text-destructive' },
          { label: 'Dormant Accounts', value: stats.dormant, color: 'text-warning' },
          { label: 'Cloud Misconfigs', value: stats.cloudMisconfig, color: 'text-orange-400' },
          { label: 'Policy Drifts', value: stats.policyDrifts, color: 'text-primary' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-2 border border-border/30 text-center">
            <div className={cn("text-xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-[10px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="heatmap" className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="mx-4 mt-3 bg-secondary/30 border border-border/30 flex-shrink-0 flex-wrap h-auto gap-0.5 p-1">
          <TabsTrigger value="heatmap" className="gap-1 text-[11px] px-2 py-1"><Globe className="w-3 h-3" />Risk Heatmap</TabsTrigger>
          <TabsTrigger value="anomalies" className="gap-1 text-[11px] px-2 py-1"><AlertTriangle className="w-3 h-3" />Anomalies ({stats.openAnomalies})</TabsTrigger>
          <TabsTrigger value="dormant" className="gap-1 text-[11px] px-2 py-1"><Clock className="w-3 h-3" />Dormant</TabsTrigger>
          <TabsTrigger value="misconfig" className="gap-1 text-[11px] px-2 py-1"><Cloud className="w-3 h-3" />Cloud Misconfigs</TabsTrigger>
          <TabsTrigger value="drift" className="gap-1 text-[11px] px-2 py-1"><Zap className="w-3 h-3" />Policy Drift</TabsTrigger>
          <TabsTrigger value="directory" className="gap-1 text-[11px] px-2 py-1"><Users className="w-3 h-3" />Directory</TabsTrigger>
          <TabsTrigger value="reviews" className="gap-1 text-[11px] px-2 py-1"><Shield className="w-3 h-3" />Reviews ({stats.pendingReviews})</TabsTrigger>
        </TabsList>

        {/* RISK HEATMAP */}
        <TabsContent value="heatmap" className="flex-1 overflow-auto px-4 pb-4">
          <div className="mt-3">
            {['Identity', 'Cloud', 'Access'].map(domain => (
              <div key={domain} className="mb-4">
                <div className="text-xs font-medium text-muted-foreground mb-2">{domain}</div>
                <div className="grid grid-cols-2 gap-2">
                  {riskHeatmap.filter(c => c.domain === domain).map(cell => (
                    <div key={cell.category} className={cn("rounded-lg border p-3", heatColor(cell.riskScore))}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm">{cell.category}</span>
                        <div className="flex items-center gap-1.5">
                          {trendIcon(cell.trend)}
                          <span className={cn("text-lg font-display font-bold",
                            cell.riskScore >= 75 ? 'text-destructive' :
                            cell.riskScore >= 50 ? 'text-orange-400' :
                            cell.riskScore >= 30 ? 'text-warning' : 'text-success'
                          )}>{cell.riskScore}</span>
                        </div>
                      </div>
                      <div className="text-[10px] text-muted-foreground">
                        {cell.openFindings} open findings • {cell.trend}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* PRIVILEGED ANOMALIES */}
        <TabsContent value="anomalies" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-1.5 mt-3">
            {privilegedAnomalies.map(a => (
              <div key={a.id} className="rounded-lg border border-border/30 p-2.5 bg-secondary/10">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={cn("text-[9px]", riskBadge[a.severity])}>{a.severity.toUpperCase()}</Badge>
                    <span className="font-mono text-xs">{a.accountName}</span>
                    <Badge variant="outline" className="text-[9px]">{a.anomalyType.replace(/_/g, ' ')}</Badge>
                  </div>
                  <Badge variant="outline" className={cn("text-[9px]",
                    a.status === 'open' ? 'border-destructive/30 text-destructive' :
                    a.status === 'investigating' ? 'border-warning/30 text-warning' :
                    'border-success/30 text-success'
                  )}>{a.status}</Badge>
                </div>
                <div className="text-[10px] text-muted-foreground">{a.description}</div>
                <div className="flex items-center gap-3 mt-1.5 text-[9px] text-muted-foreground">
                  <span>{new Date(a.detectedAt).toLocaleString()}</span>
                  {a.siemCorrelation && (
                    <span className="flex items-center gap-0.5 text-primary">
                      <ArrowRight className="w-2.5 h-2.5" />SIEM: {a.siemCorrelation}
                    </span>
                  )}
                  {a.soarPlaybook && (
                    <span className="flex items-center gap-0.5 text-primary">
                      <ArrowRight className="w-2.5 h-2.5" />SOAR: {a.soarPlaybook}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* DORMANT ACCOUNTS */}
        <TabsContent value="dormant" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-1.5 mt-3">
            {dormantAccounts.map(d => (
              <div key={d.id} className="rounded-lg border border-border/30 p-2.5 bg-secondary/10">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{d.displayName}</span>
                      {d.privileged && <Badge variant="outline" className="text-[9px] border-warning/30 text-warning">PRIVILEGED</Badge>}
                      <Badge variant="outline" className={cn("text-[9px]", riskBadge[d.riskLevel])}>{d.riskLevel}</Badge>
                    </div>
                    <div className="text-[10px] text-muted-foreground">{d.username} • {d.department} • Groups: {d.groups.join(', ')}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-mono font-bold text-destructive">{d.daysDormant}d</div>
                    <div className="text-[9px] text-muted-foreground">dormant</div>
                  </div>
                </div>
                <div className="mt-1.5 flex items-center justify-between">
                  <span className="text-[10px] text-muted-foreground">Last login: {new Date(d.lastLogin).toLocaleDateString()}</span>
                  <Badge variant="outline" className={cn("text-[9px]",
                    d.recommendation === 'delete' ? 'border-destructive/30 text-destructive' :
                    d.recommendation === 'disable' ? 'border-warning/30 text-warning' :
                    'border-muted-foreground/30 text-muted-foreground'
                  )}>Recommend: {d.recommendation}</Badge>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* CLOUD MISCONFIGURATIONS */}
        <TabsContent value="misconfig" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-1.5 mt-3">
            {cloudMisconfigurations.map(cm => (
              <div key={cm.id} className="rounded-lg border border-border/30 p-2.5 bg-secondary/10">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={cn("text-[9px]", riskBadge[cm.severity])}>{cm.severity.toUpperCase()}</Badge>
                    <span className="font-mono text-xs">{cm.resourceName}</span>
                    <Badge variant="outline" className="text-[9px]">{cm.resourceType}</Badge>
                  </div>
                  <Badge variant="outline" className={cn("text-[9px]",
                    cm.status === 'open' ? 'border-destructive/30 text-destructive' :
                    cm.status === 'remediated' ? 'border-success/30 text-success' :
                    cm.status === 'in_progress' ? 'border-warning/30 text-warning' :
                    'border-muted-foreground/30 text-muted-foreground'
                  )}>{cm.status.replace('_', ' ')}</Badge>
                </div>
                <div className="text-[10px] text-foreground">{cm.finding}</div>
                <div className="flex items-center gap-3 mt-1.5 text-[9px] text-muted-foreground">
                  <span>{cm.region}</span>
                  <Badge variant="outline" className="text-[9px] border-primary/30 text-primary">{cm.framework}</Badge>
                  {cm.siemAlert && <span className="text-primary flex items-center gap-0.5"><ArrowRight className="w-2.5 h-2.5" />SIEM alert generated</span>}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* POLICY DRIFT */}
        <TabsContent value="drift" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-1.5 mt-3">
            {policyDriftAlerts.map(pd => (
              <div key={pd.id} className="rounded-lg border border-border/30 p-2.5 bg-secondary/10">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={cn("text-[9px]", riskBadge[pd.severity])}>{pd.severity.toUpperCase()}</Badge>
                    <span className="font-medium text-sm">{pd.policyName}</span>
                    <Badge variant="outline" className="text-[9px]">{pd.domain}</Badge>
                    {pd.autoRemediation && <Badge variant="outline" className="text-[9px] border-primary/30 text-primary">AUTO-REMEDIATE</Badge>}
                  </div>
                  <span className="text-[9px] text-muted-foreground">{pd.affectedResources} affected</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-success/5 border border-success/20 rounded p-1.5">
                    <div className="text-[9px] text-success font-medium mb-0.5">Expected</div>
                    <div className="text-muted-foreground">{pd.expectedState}</div>
                  </div>
                  <div className="bg-destructive/5 border border-destructive/20 rounded p-1.5">
                    <div className="text-[9px] text-destructive font-medium mb-0.5">Current</div>
                    <div className="text-muted-foreground">{pd.currentState}</div>
                  </div>
                </div>
                <div className="text-[9px] text-muted-foreground mt-1.5">Detected: {new Date(pd.driftDetectedAt).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* IDENTITY DIRECTORY */}
        <TabsContent value="directory" className="flex-1 overflow-auto px-4 pb-4">
          <div className="flex gap-2 mt-3 mb-2">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input className="w-full bg-secondary/30 border border-border/30 rounded text-xs pl-7 pr-2 py-1.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="space-y-1.5">
            {filtered.map(u => (
              <div key={u.id} className={cn("rounded-lg border p-2.5 cursor-pointer transition-all hover:bg-secondary/20", selectedUser === u.id ? "border-primary bg-primary/5" : "border-border/30")} onClick={() => setSelectedUser(selectedUser === u.id ? null : u.id)}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={cn("w-2 h-2 rounded-full", u.status === 'active' ? 'bg-success' : u.status === 'locked' ? 'bg-destructive' : 'bg-muted-foreground')} />
                    <div>
                      <span className="font-medium text-sm">{u.displayName}</span>
                      <div className="text-[10px] text-muted-foreground">{u.username} • {u.department} • {u.role}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {u.privileged && <Badge variant="outline" className="text-[9px] border-warning/30 text-warning">PRIV</Badge>}
                    <Badge variant="outline" className={cn("text-[9px]", riskBadge[u.riskLevel])}>{u.riskLevel}</Badge>
                    {!u.mfaEnabled && <AlertTriangle className="w-3 h-3 text-destructive" />}
                  </div>
                </div>
                {selectedUser === u.id && (
                  <div className="mt-2 pt-2 border-t border-border/30">
                    <div className="grid grid-cols-3 gap-2 text-[10px] mb-2">
                      <div><span className="text-muted-foreground">MFA:</span> {u.mfaEnabled ? u.mfaType : 'Disabled'}</div>
                      <div><span className="text-muted-foreground">Pwd Age:</span> {u.passwordAge}d</div>
                      <div><span className="text-muted-foreground">Failed:</span> {u.failedAttempts}</div>
                      <div><span className="text-muted-foreground">Last Login:</span> {u.lastLogin ? new Date(u.lastLogin).toLocaleTimeString() : 'N/A'}</div>
                      <div><span className="text-muted-foreground">Location:</span> {u.loginLocation || 'N/A'}</div>
                      <div><span className="text-muted-foreground">Status:</span> <span className={statusColor[u.status]}>{u.status}</span></div>
                    </div>
                    <div className="text-[10px] text-muted-foreground mb-2">Groups: {u.groups.join(', ')}</div>
                    <Button size="sm" variant="outline" className={cn("text-[10px] h-6", u.status === 'locked' ? "border-success/30 text-success" : "border-destructive/30 text-destructive")} onClick={(e) => { e.stopPropagation(); toggleLock(u.id); }}>
                      {u.status === 'locked' ? <><Unlock className="w-3 h-3 mr-1" />Unlock</> : <><Lock className="w-3 h-3 mr-1" />Lock</>}
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        {/* ACCESS REVIEWS */}
        <TabsContent value="reviews" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-1.5 mt-3">
            {reviews.map(r => (
              <div key={r.id} className={cn("rounded-lg border p-2.5", r.riskFlag ? "border-warning/30 bg-warning/5" : "border-border/30")}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="font-medium text-sm">{r.userName} → {r.resource}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">Permission: {r.permission} • Granted: {r.grantedDate}</div>
                    {r.reason && <div className="text-[10px] text-warning mt-1">{r.reason}</div>}
                  </div>
                  <Badge variant="outline" className="text-[9px]">{r.reviewStatus}</Badge>
                </div>
                {r.reviewStatus === 'pending' && (
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="outline" className="text-[10px] h-6 border-success/30 text-success" onClick={() => handleReview(r.id, 'approved')}><CheckCircle2 className="w-3 h-3 mr-1" />Approve</Button>
                    <Button size="sm" variant="outline" className="text-[10px] h-6 border-destructive/30 text-destructive" onClick={() => handleReview(r.id, 'revoked')}><XCircle className="w-3 h-3 mr-1" />Revoke</Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
