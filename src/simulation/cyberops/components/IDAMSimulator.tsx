import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Shield, Lock, Unlock, Search, Key, AlertTriangle, Clock, CheckCircle2, XCircle } from "lucide-react";
import { idamUsers, accessReviews } from "../data/idamData";
import type { IDAMUser } from "../data/idamData";

const statusColor: Record<string, string> = {
  active: 'text-success', locked: 'text-destructive', disabled: 'text-muted-foreground', suspended: 'text-warning',
};
const riskColor: Record<string, string> = {
  low: 'bg-success/20 text-success border-success/30', medium: 'bg-warning/20 text-warning border-warning/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30', critical: 'bg-destructive/20 text-destructive border-destructive/30',
};

export const IDAMSimulator = () => {
  const [users, setUsers] = useState(idamUsers);
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [reviews, setReviews] = useState(accessReviews);

  const toggleLock = (id: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'locked' ? 'active' : 'locked' } : u));
  };

  const handleReview = (id: string, action: 'approved' | 'revoked') => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, reviewStatus: action, reviewer: 'Analyst' } : r));
  };

  const filtered = users.filter(u => !search || u.displayName.toLowerCase().includes(search.toLowerCase()) || u.username.includes(search) || u.department.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-4 gap-3 p-4 border-b border-border/50">
        {[
          { label: 'Total Users', value: users.length, color: 'text-foreground' },
          { label: 'Privileged', value: users.filter(u => u.privileged).length, color: 'text-warning' },
          { label: 'High Risk', value: users.filter(u => u.riskLevel === 'high' || u.riskLevel === 'critical').length, color: 'text-destructive' },
          { label: 'Pending Reviews', value: reviews.filter(r => r.reviewStatus === 'pending').length, color: 'text-primary' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
            <div className={cn("text-2xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="users" className="flex-1 flex flex-col">
        <TabsList className="mx-4 mt-3 bg-secondary/30 border border-border/30">
          <TabsTrigger value="users" className="gap-1.5"><Users className="w-3.5 h-3.5" />Identity Directory</TabsTrigger>
          <TabsTrigger value="reviews" className="gap-1.5"><Shield className="w-3.5 h-3.5" />Access Reviews ({reviews.filter(r => r.reviewStatus === 'pending').length})</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="flex-1 overflow-auto px-4 pb-4">
          <div className="flex gap-2 mt-3 mb-3">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 bg-secondary/30 border-border/30 text-sm" />
            </div>
          </div>
          <div className="space-y-2">
            {filtered.map(u => (
              <div key={u.id} className={cn("rounded-lg border p-3 cursor-pointer transition-all hover:bg-secondary/20", selectedUser === u.id ? "border-primary bg-primary/5" : "border-border/30")} onClick={() => setSelectedUser(selectedUser === u.id ? null : u.id)}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-2 h-2 rounded-full", u.status === 'active' ? 'bg-success' : u.status === 'locked' ? 'bg-destructive' : 'bg-muted-foreground')} />
                    <div>
                      <div className="font-medium text-sm">{u.displayName}</div>
                      <div className="text-xs text-muted-foreground">{u.username} • {u.department} • {u.role}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {u.privileged && <Badge variant="outline" className="text-[10px] border-warning/30 text-warning">PRIVILEGED</Badge>}
                    <Badge variant="outline" className={cn("text-[10px]", riskColor[u.riskLevel])}>{u.riskLevel}</Badge>
                    {u.mfaEnabled ? <Key className="w-3.5 h-3.5 text-success" /> : <AlertTriangle className="w-3.5 h-3.5 text-destructive" />}
                  </div>
                </div>
                {selectedUser === u.id && (
                  <div className="mt-3 pt-3 border-t border-border/30">
                    <div className="grid grid-cols-3 gap-2 text-xs mb-3">
                      <div><span className="text-muted-foreground">MFA:</span> {u.mfaEnabled ? u.mfaType : 'Disabled'}</div>
                      <div><span className="text-muted-foreground">Password Age:</span> {u.passwordAge}d</div>
                      <div><span className="text-muted-foreground">Failed Attempts:</span> {u.failedAttempts}</div>
                      <div><span className="text-muted-foreground">Last Login:</span> {u.lastLogin ? new Date(u.lastLogin).toLocaleTimeString() : 'N/A'}</div>
                      <div><span className="text-muted-foreground">Location:</span> {u.loginLocation || 'N/A'}</div>
                      <div><span className="text-muted-foreground">Status:</span> <span className={statusColor[u.status]}>{u.status}</span></div>
                    </div>
                    <div className="text-xs text-muted-foreground mb-2">Groups: {u.groups.join(', ')}</div>
                    <Button size="sm" variant="outline" className={cn("text-xs h-7", u.status === 'locked' ? "border-success/30 text-success" : "border-destructive/30 text-destructive")} onClick={(e) => { e.stopPropagation(); toggleLock(u.id); }}>
                      {u.status === 'locked' ? <><Unlock className="w-3 h-3 mr-1" />Unlock</> : <><Lock className="w-3 h-3 mr-1" />Lock Account</>}
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="reviews" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-2 mt-3">
            {reviews.map(r => (
              <div key={r.id} className={cn("rounded-lg border p-3", r.riskFlag ? "border-warning/30 bg-warning/5" : "border-border/30")}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="font-medium text-sm">{r.userName} → {r.resource}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">Permission: {r.permission} • Granted: {r.grantedDate}</div>
                    {r.reason && <div className="text-xs text-warning mt-1">{r.reason}</div>}
                  </div>
                  <Badge variant="outline" className="text-[10px]">{r.reviewStatus}</Badge>
                </div>
                {r.reviewStatus === 'pending' && (
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="outline" className="text-xs h-7 border-success/30 text-success" onClick={() => handleReview(r.id, 'approved')}><CheckCircle2 className="w-3 h-3 mr-1" />Approve</Button>
                    <Button size="sm" variant="outline" className="text-xs h-7 border-destructive/30 text-destructive" onClick={() => handleReview(r.id, 'revoked')}><XCircle className="w-3 h-3 mr-1" />Revoke</Button>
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
