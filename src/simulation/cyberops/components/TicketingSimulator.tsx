import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Ticket, Search, Clock, AlertTriangle, CheckCircle2, MessageSquare } from "lucide-react";

interface SupportTicket {
  id: string; number: string; subject: string; description: string;
  severity: 'low' | 'medium' | 'high' | 'critical'; status: 'open' | 'in_progress' | 'pending' | 'resolved';
  category: string; assignee: string; requester: string; createdAt: string; slaTarget: string; slaBreach: boolean;
  updates: { time: string; author: string; text: string }[];
}

const tickets: SupportTicket[] = [
  { id: 'TK-001', number: 'INC-20260216-001', subject: 'Ransomware encryption detected on HR workstation', description: 'WKS-HR-07 showing mass file encryption activity. User reports all files renamed to .encrypted', severity: 'critical', status: 'in_progress', category: 'Security Incident', assignee: 'IR Lead', requester: 'm.patel', createdAt: '2026-02-16T08:18:35Z', slaTarget: '30min', slaBreach: false,
    updates: [
      { time: '08:18:40', author: 'SOAR Engine', text: 'Endpoint auto-isolated. Encryption process terminated.' },
      { time: '08:19:00', author: 'IR Lead', text: 'Investigating scope. Checking for lateral movement.' },
    ]},
  { id: 'TK-002', number: 'INC-20260216-002', subject: 'S3 bucket exposed to public - customer PII at risk', description: 'prod-customer-data bucket ACL changed to public-read by dev-intern', severity: 'critical', status: 'open', category: 'Cloud Security', assignee: 'Cloud Team', requester: 'System', createdAt: '2026-02-16T08:18:05Z', slaTarget: '15min', slaBreach: true,
    updates: [
      { time: '08:18:05', author: 'CSPM', text: 'Alert: S3 bucket ACL changed to public-read' },
    ]},
  { id: 'TK-003', number: 'INC-20260216-003', subject: 'SQL injection campaign against customer portal', description: 'Multiple SQLi attempts from 198.51.100.78 targeting web application', severity: 'high', status: 'in_progress', category: 'Application Security', assignee: 'L1 Analyst', requester: 'IDS/IPS', createdAt: '2026-02-16T08:16:50Z', slaTarget: '1h', slaBreach: false,
    updates: [
      { time: '08:16:50', author: 'IDS', text: 'Blocked 5 SQL injection attempts' },
      { time: '08:17:00', author: 'L1 Analyst', text: 'Reviewing web application logs for successful injections' },
    ]},
  { id: 'TK-004', number: 'INC-20260216-004', subject: 'VPN login from unusual location - possible credential theft', description: 'a.kumar logged in from Brazil while badge shows Mumbai', severity: 'medium', status: 'open', category: 'Identity', assignee: 'L1 Analyst', requester: 'UEBA', createdAt: '2026-02-16T08:19:05Z', slaTarget: '2h', slaBreach: false,
    updates: [
      { time: '08:19:05', author: 'UEBA', text: 'Impossible travel detected: Mumbai → São Paulo in 2h' },
    ]},
  { id: 'TK-005', number: 'REQ-20260216-001', subject: 'Password reset request for service account', description: 'svc_backup locked after 5 failed attempts', severity: 'low', status: 'resolved', category: 'Access Request', assignee: 'IT Admin', requester: 'admin.jones', createdAt: '2026-02-16T08:13:10Z', slaTarget: '4h', slaBreach: false,
    updates: [
      { time: '08:13:10', author: 'SOAR', text: 'Account auto-locked. Password rotated via PAM.' },
      { time: '08:15:00', author: 'IT Admin', text: 'Confirmed no compromise. Account unlocked with new credentials.' },
    ]},
];

const sevColor: Record<string, string> = {
  low: 'bg-success/20 text-success border-success/30', medium: 'bg-warning/20 text-warning border-warning/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30', critical: 'bg-destructive/20 text-destructive border-destructive/30',
};

export const TicketingSimulator = () => {
  const [search, setSearch] = useState('');
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);

  const filtered = tickets.filter(t => !search || t.subject.toLowerCase().includes(search.toLowerCase()) || t.number.includes(search));

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-4 gap-3 p-4 border-b border-border/50">
        {[
          { label: 'Total Tickets', value: tickets.length, color: 'text-foreground' },
          { label: 'Open', value: tickets.filter(t => t.status === 'open').length, color: 'text-warning' },
          { label: 'SLA Breach', value: tickets.filter(t => t.slaBreach).length, color: 'text-destructive' },
          { label: 'Resolved', value: tickets.filter(t => t.status === 'resolved').length, color: 'text-success' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
            <div className={cn("text-2xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex-1 overflow-auto px-4 pb-4">
        <div className="flex gap-2 mt-3 mb-3">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search tickets..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 bg-secondary/30 border-border/30 text-sm" />
          </div>
        </div>
        <div className="space-y-2">
          {filtered.map(t => (
            <div key={t.id} className={cn("rounded-lg border p-3 cursor-pointer transition-all hover:bg-secondary/20", selectedTicket === t.id ? "border-primary bg-primary/5" : "border-border/30", t.slaBreach && "border-destructive/30")} onClick={() => setSelectedTicket(selectedTicket === t.id ? null : t.id)}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className={cn("text-[10px]", sevColor[t.severity])}>{t.severity}</Badge>
                    <span className="text-[10px] text-muted-foreground font-mono">{t.number}</span>
                    {t.slaBreach && <Badge variant="outline" className="text-[10px] border-destructive/30 text-destructive animate-pulse">SLA BREACH</Badge>}
                  </div>
                  <div className="font-medium text-sm">{t.subject}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{t.category} • Assignee: {t.assignee} • SLA: {t.slaTarget}</div>
                </div>
                <Badge variant="outline" className="text-[10px]">{t.status.replace('_', ' ')}</Badge>
              </div>

              {selectedTicket === t.id && (
                <div className="mt-3 pt-3 border-t border-border/30 space-y-2">
                  <div className="text-xs text-muted-foreground">{t.description}</div>
                  <div className="text-xs font-medium">Activity Log:</div>
                  <div className="space-y-1">
                    {t.updates.map((u, i) => (
                      <div key={i} className="flex items-start gap-2 text-[11px] bg-secondary/10 rounded px-2 py-1.5">
                        <span className="text-muted-foreground w-12 flex-shrink-0">{u.time}</span>
                        <span className="text-primary font-medium flex-shrink-0">{u.author}</span>
                        <span className="text-muted-foreground">{u.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
