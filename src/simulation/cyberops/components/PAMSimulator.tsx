import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, Key, Clock, Eye, Shield, Play, Square, AlertTriangle } from "lucide-react";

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

export const PAMSimulator = () => {
  const [creds, setCreds] = useState(credentials);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);

  const handleCheckout = (id: string) => {
    setCreds(prev => prev.map(c => c.id === id ? { ...c, status: c.status === 'checked_out' ? 'available' : 'checked_out' as const, checkedOutBy: c.status === 'checked_out' ? undefined : 'Analyst', checkoutTime: c.status === 'checked_out' ? undefined : new Date().toISOString() } : c));
  };

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-4 gap-3 p-4 border-b border-border/50">
        {[
          { label: 'Credentials', value: creds.length, color: 'text-foreground' },
          { label: 'Checked Out', value: creds.filter(c => c.status === 'checked_out').length, color: 'text-warning' },
          { label: 'Expired', value: creds.filter(c => c.status === 'expired').length, color: 'text-destructive' },
          { label: 'Active Sessions', value: sessions.filter(s => s.status === 'active').length, color: 'text-primary' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
            <div className={cn("text-2xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="vault" className="flex-1 flex flex-col">
        <TabsList className="mx-4 mt-3 bg-secondary/30 border border-border/30">
          <TabsTrigger value="vault" className="gap-1.5"><Key className="w-3.5 h-3.5" />Credential Vault</TabsTrigger>
          <TabsTrigger value="sessions" className="gap-1.5"><Eye className="w-3.5 h-3.5" />Session Recording</TabsTrigger>
        </TabsList>

        <TabsContent value="vault" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-2 mt-3">
            {creds.map(c => (
              <div key={c.id} className="rounded-lg border border-border/30 p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Lock className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium text-sm font-mono">{c.account}@{c.system}</div>
                      <div className="text-xs text-muted-foreground">Rotated: {c.lastRotated} • Policy: {c.rotationPolicy}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={cn("text-[10px]", typeColor[c.type])}>{c.type}</Badge>
                    <span className={cn("text-xs font-medium", statusColor[c.status])}>{c.status.replace('_', ' ')}</span>
                  </div>
                </div>
                {c.checkedOutBy && (
                  <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1"><Clock className="w-3 h-3" />Checked out by {c.checkedOutBy} at {c.checkoutTime ? new Date(c.checkoutTime).toLocaleTimeString() : ''}</div>
                )}
                <div className="flex gap-2 mt-2">
                  <Button size="sm" variant="outline" className="text-xs h-7 border-primary/30 text-primary" onClick={() => handleCheckout(c.id)}>
                    {c.status === 'checked_out' ? <><Lock className="w-3 h-3 mr-1" />Check In</> : <><Key className="w-3 h-3 mr-1" />Check Out</>}
                  </Button>
                  {c.status === 'expired' && <Button size="sm" variant="outline" className="text-xs h-7 border-warning/30 text-warning"><AlertTriangle className="w-3 h-3 mr-1" />Rotate Now</Button>}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="sessions" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-2 mt-3">
            {sessions.map(s => (
              <div key={s.id} className={cn("rounded-lg border p-3 cursor-pointer transition-all hover:bg-secondary/20", selectedSession === s.id ? "border-primary bg-primary/5" : "border-border/30", s.status === 'terminated' && "border-destructive/30")} onClick={() => setSelectedSession(selectedSession === s.id ? null : s.id)}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-sm">{s.user} → {s.account}@{s.targetSystem}</div>
                    <div className="text-xs text-muted-foreground">{new Date(s.startTime).toLocaleTimeString()} • {s.duration} • {s.keystrokeCount} keystrokes</div>
                  </div>
                  <Badge variant="outline" className={cn("text-[10px]", s.status === 'active' ? 'border-success/30 text-success' : s.status === 'terminated' ? 'border-destructive/30 text-destructive' : 'border-muted-foreground/30 text-muted-foreground')}>{s.status}</Badge>
                </div>
                {selectedSession === s.id && (
                  <div className="mt-3 pt-3 border-t border-border/30">
                    <div className="text-xs font-medium mb-1">Command History:</div>
                    <div className="bg-background/50 rounded p-2 font-mono text-[10px] space-y-0.5">
                      {s.commandsRun.map((cmd, i) => (
                        <div key={i} className="flex gap-2"><span className="text-success">$</span><span className={cmd.includes('public-read') ? 'text-destructive' : 'text-foreground'}>{cmd}</span></div>
                      ))}
                    </div>
                    {s.status === 'active' && <Button size="sm" variant="outline" className="text-xs h-7 border-destructive/30 text-destructive mt-2"><Square className="w-3 h-3 mr-1" />Terminate Session</Button>}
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
