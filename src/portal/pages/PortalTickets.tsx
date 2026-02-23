// Portal Tickets — Interactive SOC Ticket Queue (L1)
import { useState, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { Button } from '@/components/ui/button';
import {
  AlertTriangle, CheckCircle2, Clock, ChevronRight, XCircle,
  ArrowUp, MessageSquare, FileText, Shield, Eye
} from 'lucide-react';

interface Props { role: SOCRole; }

type TicketStatus = 'open' | 'investigating' | 'escalated' | 'closed';
type Severity = 'critical' | 'high' | 'medium' | 'low';

interface SOCTicket {
  id: string;
  title: string;
  source: string;
  severity: Severity;
  status: TicketStatus;
  asset: string;
  assetCriticality: string;
  slaMinutes: number;
  createdAgo: number;
  indicators: string[];
  notes: string[];
  classification?: 'tp' | 'fp' | 'pending';
}

const SEVERITY_STYLES: Record<Severity, string> = {
  critical: 'text-red-400 bg-red-500/10 border-red-500/20',
  high: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  medium: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  low: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
};

const STATUS_STYLES: Record<TicketStatus, string> = {
  open: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  investigating: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  escalated: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  closed: 'text-muted-foreground bg-muted/10 border-border/20',
};

const INITIAL_TICKETS: SOCTicket[] = [
  { id: 'TKT-2024-001', title: 'Suspicious PowerShell execution on WKSTN-FIN-042', source: 'EDR — CrowdStrike', severity: 'high', status: 'open', asset: 'WKSTN-FIN-042', assetCriticality: 'HIGH — Finance Department', slaMinutes: 45, createdAgo: 12, indicators: ['powershell.exe spawned from winword.exe', 'Base64-encoded command detected', 'Outbound connection to 185.234.72.x'], notes: [], classification: 'pending' },
  { id: 'TKT-2024-002', title: 'Failed authentication spike — SVC-BACKUP account', source: 'SIEM — Sentinel', severity: 'critical', status: 'open', asset: 'DC-PROD-01', assetCriticality: 'CRITICAL — Domain Controller', slaMinutes: 15, createdAgo: 3, indicators: ['47 failed logins in 2 minutes', 'Source: 10.1.5.200 (unknown device)', 'Account: SVC-BACKUP (service account)'], notes: [], classification: 'pending' },
  { id: 'TKT-2024-003', title: 'Unusual outbound traffic volume — SRV-WEB-03', source: 'Firewall — Palo Alto', severity: 'medium', status: 'open', asset: 'SRV-WEB-03', assetCriticality: 'MEDIUM — Public Web Server', slaMinutes: 120, createdAgo: 28, indicators: ['3.2 GB outbound in 15 minutes', 'Destination: 45.33.32.x (Shodan IP)', 'Protocol: HTTPS on non-standard port 8443'], notes: [], classification: 'pending' },
  { id: 'TKT-2024-004', title: 'Scheduled scan — Microsoft Defender weekly', source: 'EDR — Defender', severity: 'low', status: 'open', asset: 'WKSTN-HR-015', assetCriticality: 'LOW — HR Workstation', slaMinutes: 480, createdAgo: 45, indicators: ['Routine weekly full scan', 'No threats detected', 'Scan completed successfully'], notes: [], classification: 'pending' },
  { id: 'TKT-2024-005', title: 'DNS query to known C2 domain — WKSTN-DEV-009', source: 'DNS Firewall', severity: 'high', status: 'open', asset: 'WKSTN-DEV-009', assetCriticality: 'MEDIUM — Developer Workstation', slaMinutes: 45, createdAgo: 8, indicators: ['Query to evil-c2.example[.]com', 'Matched ThreatIntel feed: APT29', 'Single query — no response received'], notes: [], classification: 'pending' },
];

export const PortalTickets = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const [tickets, setTickets] = useState<SOCTicket[]>(INITIAL_TICKETS);
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState('');
  const [filter, setFilter] = useState<TicketStatus | 'all'>('all');

  const activeTicket = tickets.find(t => t.id === selectedTicket);
  const filteredTickets = filter === 'all' ? tickets : tickets.filter(t => t.status === filter);

  const handleClassify = useCallback((ticketId: string, classification: 'tp' | 'fp') => {
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, classification, status: 'investigating', notes: [...t.notes, `[${new Date().toLocaleTimeString()}] Classified as ${classification === 'tp' ? 'TRUE POSITIVE' : 'FALSE POSITIVE'}`] } : t));
  }, []);

  const handleEscalate = useCallback((ticketId: string) => {
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, status: 'escalated', notes: [...t.notes, `[${new Date().toLocaleTimeString()}] Escalated to L2 Investigation`] } : t));
  }, []);

  const handleClose = useCallback((ticketId: string) => {
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, status: 'closed', notes: [...t.notes, `[${new Date().toLocaleTimeString()}] Ticket closed`] } : t));
  }, []);

  const handleAddNote = useCallback((ticketId: string) => {
    if (!noteInput.trim()) return;
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, notes: [...t.notes, `[${new Date().toLocaleTimeString()}] ${noteInput}`] } : t));
    setNoteInput('');
  }, [noteInput]);

  const slaStatus = (ticket: SOCTicket) => {
    const remaining = ticket.slaMinutes - ticket.createdAgo;
    if (remaining <= 0) return { label: 'BREACHED', style: 'text-red-400' };
    if (remaining <= 15) return { label: `${remaining}m — CRITICAL`, style: 'text-red-400 animate-pulse' };
    if (remaining <= 30) return { label: `${remaining}m`, style: 'text-amber-400' };
    return { label: `${remaining}m`, style: 'text-emerald-400' };
  };

  const statusCounts = {
    all: tickets.length,
    open: tickets.filter(t => t.status === 'open').length,
    investigating: tickets.filter(t => t.status === 'investigating').length,
    escalated: tickets.filter(t => t.status === 'escalated').length,
    closed: tickets.filter(t => t.status === 'closed').length,
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-4">
      {/* Header */}
      <div className="rounded-lg border border-border/30 bg-card/30 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold" style={{ borderColor: `hsl(${config.accentHue} / 0.3)`, backgroundColor: `hsl(${config.accentHue} / 0.08)`, color: `hsl(${config.accentForeground})` }}>{config.shortLabel}</div>
            <div>
              <h1 className="text-base font-bold text-foreground tracking-tight">Ticket Queue</h1>
              <p className="text-[11px] text-muted-foreground">Triage alerts. Document findings. Escalate or close.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {(['all', 'open', 'investigating', 'escalated', 'closed'] as const).map(s => (
              <button key={s} onClick={() => setFilter(s)} className={cn('px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase tracking-wider border transition-colors', filter === s ? 'text-foreground bg-muted/40 border-border/40' : 'text-muted-foreground border-transparent hover:text-foreground')}>
                {s} ({statusCounts[s]})
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Ticket List */}
        <div className="lg:col-span-1 space-y-2">
          {filteredTickets.map(ticket => {
            const sla = slaStatus(ticket);
            return (
              <button key={ticket.id} onClick={() => setSelectedTicket(ticket.id)} className={cn('w-full text-left rounded-lg border p-3 transition-all duration-150', selectedTicket === ticket.id ? 'border-border/60 bg-card/60' : 'border-border/20 bg-card/20 hover:border-border/40')}>
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <span className={cn('px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase border', SEVERITY_STYLES[ticket.severity])}>{ticket.severity}</span>
                  <span className={cn('text-[10px] font-mono', sla.style)}>SLA: {sla.label}</span>
                </div>
                <h3 className="text-xs font-semibold text-foreground leading-tight mb-1">{ticket.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-muted-foreground/60 font-mono">{ticket.id}</span>
                  <span className={cn('px-1.5 py-0.5 rounded text-[9px] font-mono border', STATUS_STYLES[ticket.status])}>{ticket.status}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Ticket Detail */}
        <div className="lg:col-span-2">
          {activeTicket ? (
            <div className="rounded-lg border border-border/30 bg-card/30 p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-sm font-bold text-foreground">{activeTicket.title}</h2>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{activeTicket.source} · {activeTicket.createdAgo}m ago</p>
                </div>
                <span className={cn('px-2 py-1 rounded text-[10px] font-mono font-bold uppercase border', SEVERITY_STYLES[activeTicket.severity])}>{activeTicket.severity}</span>
              </div>

              {/* Asset Info */}
              <div className="p-3 rounded-md bg-muted/10 border border-border/15">
                <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1">Affected Asset</p>
                <p className="text-xs font-semibold text-foreground font-mono">{activeTicket.asset}</p>
                <p className="text-[10px] text-muted-foreground">{activeTicket.assetCriticality}</p>
              </div>

              {/* Indicators */}
              <div>
                <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5">Indicators</p>
                <div className="space-y-1">
                  {activeTicket.indicators.map((ind, i) => (
                    <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-muted/5 text-[11px] text-foreground/80 font-mono border border-border/10">
                      <AlertTriangle className="w-3 h-3 text-amber-400/60 flex-shrink-0" />
                      {ind}
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              {activeTicket.status === 'open' && (
                <div>
                  <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2">Triage Actions</p>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" className="text-[11px] h-8 gap-1.5 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/10" onClick={() => handleClassify(activeTicket.id, 'tp')}>
                      <Shield className="w-3 h-3" /> True Positive
                    </Button>
                    <Button size="sm" variant="outline" className="text-[11px] h-8 gap-1.5 text-muted-foreground border-border/30 hover:bg-muted/10" onClick={() => handleClassify(activeTicket.id, 'fp')}>
                      <XCircle className="w-3 h-3" /> False Positive
                    </Button>
                  </div>
                </div>
              )}

              {activeTicket.status === 'investigating' && (
                <div>
                  <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2">Investigation Actions</p>
                  <div className="flex flex-wrap gap-2">
                    {activeTicket.classification === 'tp' && (
                      <Button size="sm" variant="outline" className="text-[11px] h-8 gap-1.5 text-orange-400 border-orange-500/20 hover:bg-orange-500/10" onClick={() => handleEscalate(activeTicket.id)}>
                        <ArrowUp className="w-3 h-3" /> Escalate to L2
                      </Button>
                    )}
                    <Button size="sm" variant="outline" className="text-[11px] h-8 gap-1.5 text-muted-foreground border-border/30 hover:bg-muted/10" onClick={() => handleClose(activeTicket.id)}>
                      <CheckCircle2 className="w-3 h-3" /> Close Ticket
                    </Button>
                  </div>
                </div>
              )}

              {/* Notes */}
              <div>
                <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5">Activity Log</p>
                {activeTicket.notes.length > 0 ? (
                  <div className="space-y-1 mb-2">
                    {activeTicket.notes.map((note, i) => (
                      <p key={i} className="text-[10px] text-muted-foreground font-mono px-2 py-1 rounded bg-muted/5 border border-border/10">{note}</p>
                    ))}
                  </div>
                ) : (
                  <p className="text-[10px] text-muted-foreground/40 mb-2">No notes yet.</p>
                )}
                <div className="flex gap-2">
                  <input type="text" value={noteInput} onChange={e => setNoteInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddNote(activeTicket.id)} placeholder="Add investigation note..." className="flex-1 px-3 py-1.5 rounded-md bg-background border border-border/30 text-xs text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-border/60" />
                  <Button size="sm" variant="ghost" className="text-[11px] h-8" onClick={() => handleAddNote(activeTicket.id)}>
                    <MessageSquare className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-border/20 bg-card/10 p-8 flex items-center justify-center">
              <div className="text-center">
                <Eye className="w-6 h-6 text-muted-foreground/30 mx-auto mb-2" />
                <p className="text-xs text-muted-foreground/50">Select a ticket to begin triage</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
