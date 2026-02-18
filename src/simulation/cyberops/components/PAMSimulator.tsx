import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, Key, Clock, Eye, Shield, Play, Square, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { Alert5W1HPanel } from "./Alert5W1HPanel";

interface PAMCredential {
  id: string; account: string; system: string; type: 'service' | 'admin' | 'root' | 'shared';
  lastRotated: string; rotationPolicy: string; status: 'available' | 'checked_out' | 'expired';
  checkedOutBy?: string; checkoutTime?: string;
}
interface PAMSession {
  id: string; user: string; targetSystem: string; account: string;
  startTime: string; duration: string; status: 'active' | 'completed' | 'terminated';
  keystrokeCount: number; commandsRun: string[];
}

const credentials: PAMCredential[] = [
  { id: 'PAM-001', account: 'root', system: 'SRV-DB-01', type: 'root', lastRotated: '2026-02-10', rotationPolicy: '30 days', status: 'available' },
  { id: 'PAM-002', account: 'svc_backup', system: 'DC01', type: 'service', lastRotated: '2026-01-15', rotationPolicy: '90 days', status: 'checked_out', checkedOutBy: 'admin.jones', checkoutTime: '2026-02-16T08:00:00Z' },
  { id: 'PAM-003', account: 'sa_db', system: 'SRV-DB-01', type: 'service', lastRotated: '2026-02-01', rotationPolicy: '60 days', status: 'available' },
  { id: 'PAM-004', account: 'Administrator', system: 'SRV-WEB-01', type: 'admin', lastRotated: '2026-02-14', rotationPolicy: '14 days', status: 'available' },
  { id: 'PAM-005', account: 'aws-prod-admin', system: 'AWS Console', type: 'shared', lastRotated: '2025-12-01', rotationPolicy: '30 days', status: 'expired' },
];

const sessions: PAMSession[] = [
  { id: 'PS-001', user: 'admin.jones', targetSystem: 'DC01', account: 'svc_backup', startTime: '2026-02-16T08:00:00Z', duration: '20m', status: 'active', keystrokeCount: 145, commandsRun: ['whoami', 'net user', 'Get-ADUser -Filter *', 'Get-Service | Where Status -eq Running'] },
  { id: 'PS-002', user: 'admin.jones', targetSystem: 'SRV-DB-01', account: 'root', startTime: '2026-02-16T07:30:00Z', duration: '15m', status: 'completed', keystrokeCount: 67, commandsRun: ['systemctl status postgresql', 'pg_dump -U postgres company_db > backup.sql', 'ls -la /var/backups/'] },
  { id: 'PS-003', user: 'a.kumar', targetSystem: 'AWS Console', account: 'aws-prod-admin', startTime: '2026-02-16T08:15:00Z', duration: '5m', status: 'terminated', keystrokeCount: 23, commandsRun: ['aws s3 ls', 'aws s3api put-bucket-acl --bucket prod-customer-data --acl public-read'] },
];

const typeColor: Record<string, string> = {
  root: 'border-destructive/30 text-destructive', admin: 'border-warning/30 text-warning',
  service: 'border-primary/30 text-primary', shared: 'border-orange-500/30 text-orange-400',
};
const statusColor: Record<string, string> = {
  available: 'text-success', checked_out: 'text-warning', expired: 'text-destructive',
};
const sessionStatusColor: Record<string, string> = {
  active: 'border-success/30 text-success', completed: 'border-muted-foreground/30 text-muted-foreground', terminated: 'border-destructive/30 text-destructive',
};

function buildSessionAlertContext(s: PAMSession) {
  const hasSuspiciousCmd = s.commandsRun.some(cmd => cmd.includes('public-read') || cmd.includes('put-bucket-acl') || cmd.includes('net user') || cmd.includes('Get-ADUser'));
  return {
    severity: s.status === 'terminated' ? 'critical' as const : hasSuspiciousCmd ? 'high' as const : 'medium' as const,
    source: 'PAM',
    description: `Privileged session: ${s.user} accessed ${s.account}@${s.targetSystem}. ${s.keystrokeCount} keystrokes, ${s.commandsRun.length} commands. ${s.status === 'terminated' ? 'Session was forcefully terminated.' : ''} ${hasSuspiciousCmd ? 'Suspicious commands detected.' : ''}`,
    affectedAssets: [s.targetSystem],
    mitreTactic: hasSuspiciousCmd ? 'Privilege Escalation' : 'Credential Access',
    mitreId: hasSuspiciousCmd ? 'T1078.003' : 'T1078',
    timestamp: s.startTime,
    user: s.user,
    hostname: s.targetSystem,
  };
}

function buildCredAlertContext(c: PAMCredential) {
  return {
    severity: c.status === 'expired' ? 'high' as const : c.type === 'root' ? 'high' as const : 'medium' as const,
    source: 'PAM',
    description: `Credential vault entry: ${c.account}@${c.system} (${c.type}). ${c.status === 'expired' ? 'Credential has EXPIRED — rotation overdue.' : ''} ${c.checkedOutBy ? `Currently checked out by ${c.checkedOutBy}.` : ''} Last rotated: ${c.lastRotated}. Policy: ${c.rotationPolicy}.`,
    affectedAssets: [c.system],
    mitreTactic: 'Credential Access',
    mitreId: 'T1555',
    timestamp: c.checkoutTime || c.lastRotated,
    user: c.checkedOutBy,
  };
}

export const PAMSimulator = () => {
  const [creds, setCreds] = useState(credentials);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [selectedCred, setSelectedCred] = useState<string | null>(null);

  const handleCheckout = (id: string) => {
    setCreds(prev => prev.map(c => c.id === id ? { ...c, status: c.status === 'checked_out' ? 'available' : 'checked_out' as const, checkedOutBy: c.status === 'checked_out' ? undefined : 'Analyst', checkoutTime: c.status === 'checked_out' ? undefined : new Date().toISOString() } : c));
  };

  const handleRotate = (id: string) => {
    setCreds(prev => prev.map(c => c.id === id ? { ...c, status: 'available' as const, lastRotated: new Date().toISOString().split('T')[0] } : c));
  };

  const stats = useMemo(() => ({
    total: creds.length,
    checkedOut: creds.filter(c => c.status === 'checked_out').length,
    expired: creds.filter(c => c.status === 'expired').length,
    activeSessions: sessions.filter(s => s.status === 'active').length,
    terminated: sessions.filter(s => s.status === 'terminated').length,
  }), [creds]);

  return (
    <div className="h-full flex flex-col">
      {/* Enterprise Header */}
      <div className="px-4 py-3 border-b border-border/50 bg-card/40">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-sm font-bold flex items-center gap-2">
              <Lock className="w-4 h-4 text-primary" />
              Privileged Access Management
            </h2>
            <p className="text-[10px] text-muted-foreground">AGH-PAM — Apex Global Holdings | Credential vault & session recording</p>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-mono text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{stats.total} credentials</span>
            <span>|</span>
            <span>{stats.activeSessions} active sessions</span>
          </div>
        </div>
      </div>

      {/* Metrics Strip */}
      <div className="grid grid-cols-5 gap-1 px-4 py-2 border-b border-border/30 bg-secondary/10">
        {[
          { label: 'Credentials', value: stats.total, color: 'text-foreground' },
          { label: 'Checked Out', value: stats.checkedOut, color: 'text-warning' },
          { label: 'Expired', value: stats.expired, color: 'text-destructive' },
          { label: 'Active Sessions', value: stats.activeSessions, color: 'text-primary' },
          { label: 'Terminated', value: stats.terminated, color: 'text-destructive' },
        ].map(s => (
          <div key={s.label} className="text-center py-1">
            <div className={cn("text-sm font-mono font-bold", s.color)}>{s.value}</div>
            <div className="text-[8px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="vault" className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="mx-4 mt-2 bg-secondary/30 border border-border/30">
          <TabsTrigger value="vault" className="gap-1.5 text-xs"><Key className="w-3 h-3" />Credential Vault ({creds.length})</TabsTrigger>
          <TabsTrigger value="sessions" className="gap-1.5 text-xs"><Eye className="w-3 h-3" />Session Recording ({sessions.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="vault" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-1.5 mt-2">
            {creds.map(c => (
              <div
                key={c.id}
                className={cn(
                  "rounded-lg border p-2.5 cursor-pointer transition-all hover:bg-secondary/20",
                  selectedCred === c.id ? "border-primary bg-primary/5" : "border-border/30",
                  c.status === 'expired' && selectedCred !== c.id && "border-destructive/20"
                )}
                onClick={() => setSelectedCred(selectedCred === c.id ? null : c.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Lock className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium text-xs font-mono">{c.account}@{c.system}</div>
                      <div className="text-[10px] text-muted-foreground">Rotated: {c.lastRotated} • Policy: {c.rotationPolicy}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={cn("text-[9px] px-1 py-0", typeColor[c.type])}>{c.type}</Badge>
                    <span className={cn("text-xs font-medium", statusColor[c.status])}>{c.status.replace('_', ' ')}</span>
                  </div>
                </div>
                {c.checkedOutBy && (
                  <div className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1"><Clock className="w-3 h-3" />Checked out by {c.checkedOutBy} at {c.checkoutTime ? new Date(c.checkoutTime).toLocaleTimeString() : ''}</div>
                )}

                {selectedCred === c.id && (
                  <div className="mt-2 pt-2 border-t border-border/30 space-y-2" onClick={e => e.stopPropagation()}>
                    {/* 5W1H Investigation for expired or high-risk credentials */}
                    {(c.status === 'expired' || c.type === 'root' || c.type === 'shared') && (
                      <Alert5W1HPanel
                        alertId={`pam-cred-${c.id}`}
                        alert={buildCredAlertContext(c)}
                      />
                    )}

                    <div className="flex gap-1.5 pt-1">
                      <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-primary/30 text-primary" onClick={() => handleCheckout(c.id)}>
                        {c.status === 'checked_out' ? <><Lock className="w-3 h-3 mr-1" />Check In</> : <><Key className="w-3 h-3 mr-1" />Check Out</>}
                      </Button>
                      {c.status === 'expired' && (
                        <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-warning/30 text-warning" onClick={() => handleRotate(c.id)}>
                          <AlertTriangle className="w-3 h-3 mr-1" />Rotate Now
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

        <TabsContent value="sessions" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-1.5 mt-2">
            {sessions.map(s => (
              <div
                key={s.id}
                className={cn(
                  "rounded-lg border p-2.5 cursor-pointer transition-all hover:bg-secondary/20",
                  selectedSession === s.id ? "border-primary bg-primary/5" : "border-border/30",
                  s.status === 'terminated' && selectedSession !== s.id && "border-destructive/20"
                )}
                onClick={() => setSelectedSession(selectedSession === s.id ? null : s.id)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-medium text-xs">{s.user} → {s.account}@{s.targetSystem}</div>
                    <div className="text-[10px] text-muted-foreground">{new Date(s.startTime).toLocaleTimeString()} • {s.duration} • {s.keystrokeCount} keystrokes</div>
                  </div>
                  <Badge variant="outline" className={cn("text-[9px] px-1 py-0", sessionStatusColor[s.status])}>{s.status}</Badge>
                </div>

                {selectedSession === s.id && (
                  <div className="mt-2 pt-2 border-t border-border/30 space-y-2" onClick={e => e.stopPropagation()}>
                    <div className="text-xs font-medium mb-1">Command History:</div>
                    <div className="bg-background/50 rounded p-2 font-mono text-[10px] space-y-0.5">
                      {s.commandsRun.map((cmd, i) => (
                        <div key={i} className="flex gap-2"><span className="text-success">$</span><span className={cmd.includes('public-read') || cmd.includes('put-bucket-acl') ? 'text-destructive' : 'text-foreground'}>{cmd}</span></div>
                      ))}
                    </div>

                    {/* 5W1H Investigation Panel */}
                    <Alert5W1HPanel
                      alertId={`pam-session-${s.id}`}
                      alert={buildSessionAlertContext(s)}
                    />

                    {/* Action buttons */}
                    <div className="flex gap-1.5 pt-1">
                      <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-primary/30 text-primary" onClick={() => {}}>
                        <Eye className="w-3 h-3 mr-1" />Investigate
                      </Button>
                      {s.status === 'active' && (
                        <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-destructive/30 text-destructive" onClick={() => {}}>
                          <Square className="w-3 h-3 mr-1" />Terminate
                        </Button>
                      )}
                      <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-warning/30 text-warning" onClick={() => {}}>
                        <AlertTriangle className="w-3 h-3 mr-1" />Escalate
                      </Button>
                      <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-success/30 text-success" onClick={() => {}}>
                        <CheckCircle2 className="w-3 h-3 mr-1" />Clear
                      </Button>
                    </div>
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
