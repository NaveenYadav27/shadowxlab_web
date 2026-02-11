// SHADOWXLAB - Admin Support Dashboard Component
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useSupportTickets, type SupportTicket, type TicketNote } from "@/hooks/useSupportTickets";
import { useToast } from "@/hooks/use-toast";
import {
  Headphones, Clock, AlertTriangle, CheckCircle2, MessageSquare,
  Send, FileText, Eye, User, Terminal, ArrowUpRight, Timer,
  Download, RefreshCw
} from "lucide-react";

const AdminSupportDashboard = () => {
  const { tickets, loading, updateTicketStatus, addNote, fetchNotes, refetch } = useSupportTickets();
  const { toast } = useToast();
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [ticketNotes, setTicketNotes] = useState<TicketNote[]>([]);
  const [newNote, setNewNote] = useState("");
  const [isInternal, setIsInternal] = useState(true);
  const [resolutionNotes, setResolutionNotes] = useState("");

  const filteredTickets = statusFilter === "all"
    ? tickets
    : tickets.filter(t => t.status === statusFilter);

  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === "open").length,
    inProgress: tickets.filter(t => t.status === "in_progress").length,
    breached: tickets.filter(t => t.sla_breached).length,
    resolved: tickets.filter(t => ["resolved", "closed"].includes(t.status)).length,
  };

  const handleViewTicket = async (ticket: SupportTicket) => {
    setSelectedTicket(ticket);
    const notes = await fetchNotes(ticket.id);
    setTicketNotes(notes);
  };

  const handleAddNote = async () => {
    if (!selectedTicket || !newNote.trim()) return;
    const result = await addNote(selectedTicket.id, newNote, isInternal);
    if (result.error) {
      toast({ title: "Error", description: result.error, variant: "destructive" });
    } else {
      toast({ title: "Note Added" });
      setNewNote("");
      const notes = await fetchNotes(selectedTicket.id);
      setTicketNotes(notes);
    }
  };

  const handleStatusChange = async (ticketId: string, status: string) => {
    const result = await updateTicketStatus(ticketId, status, status === "resolved" ? resolutionNotes : undefined);
    if (result.error) {
      toast({ title: "Error", description: result.error, variant: "destructive" });
    } else {
      toast({ title: "Status Updated", description: `Ticket set to ${status}` });
      setResolutionNotes("");
      if (selectedTicket?.id === ticketId) {
        setSelectedTicket(prev => prev ? { ...prev, status } : null);
      }
    }
  };

  const getSeverityColor = (sev: string) => {
    switch (sev) {
      case "critical": return "bg-destructive/20 text-destructive border-destructive/30";
      case "high": return "bg-amber-400/20 text-amber-400 border-amber-500/30";
      case "medium": return "bg-primary/20 text-primary border-primary/30";
      default: return "bg-muted/20 text-muted-foreground border-border/30";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "bg-primary/20 text-primary";
      case "in_progress": return "bg-amber-400/20 text-amber-400";
      case "waiting_on_user": return "bg-violet-400/20 text-violet-400";
      case "resolved": return "bg-emerald-400/20 text-emerald-400";
      case "closed": return "bg-muted/20 text-muted-foreground";
      default: return "bg-muted/20 text-muted-foreground";
    }
  };

  const getSLAStatus = (ticket: SupportTicket) => {
    if (ticket.sla_breached) return { label: "BREACHED", color: "text-destructive" };
    if (!ticket.sla_response_due) return { label: "—", color: "text-muted-foreground" };
    const due = new Date(ticket.sla_response_due);
    const now = new Date();
    const hoursLeft = (due.getTime() - now.getTime()) / (1000 * 60 * 60);
    if (hoursLeft < 0) return { label: "OVERDUE", color: "text-destructive" };
    if (hoursLeft < 1) return { label: `${Math.round(hoursLeft * 60)}m`, color: "text-amber-400" };
    return { label: `${Math.round(hoursLeft)}h`, color: "text-emerald-400" };
  };

  const exportCSV = () => {
    const headers = ["Ticket#", "Status", "Severity", "Category", "Subject", "User", "Created", "SLA Breached"];
    const rows = tickets.map(t => [
      t.ticket_number, t.status, t.severity, t.category, t.subject,
      t.user_email, new Date(t.created_at).toLocaleString(), t.sla_breached ? "Yes" : "No"
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `support-tickets-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-5 gap-4">
        {[
          { label: "Total", value: stats.total, icon: FileText, color: "text-foreground" },
          { label: "Open", value: stats.open, icon: AlertTriangle, color: "text-primary" },
          { label: "In Progress", value: stats.inProgress, icon: Clock, color: "text-amber-400" },
          { label: "SLA Breached", value: stats.breached, icon: Timer, color: "text-destructive" },
          { label: "Resolved", value: stats.resolved, icon: CheckCircle2, color: "text-emerald-400" },
        ].map((stat) => (
          <Card key={stat.label} className="border-border/40 bg-card/80">
            <CardContent className="p-4 flex items-center gap-3">
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
              <div>
                <div className={`text-2xl font-mono font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]"><SelectValue placeholder="Filter by status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Tickets</SelectItem>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="waiting_on_user">Waiting on User</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="closed">Closed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={refetch}><RefreshCw className="w-4 h-4 mr-1" /> Refresh</Button>
          <Button variant="outline" size="sm" onClick={exportCSV}><Download className="w-4 h-4 mr-1" /> Export CSV</Button>
        </div>
      </div>

      {/* Tickets Table */}
      <Card className="border-border/40 bg-card/80 backdrop-blur">
        <CardContent className="p-0">
          <ScrollArea className="max-h-[500px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Ticket #</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                  <TableHead className="text-xs">Severity</TableHead>
                  <TableHead className="text-xs">Subject</TableHead>
                  <TableHead className="text-xs">User</TableHead>
                  <TableHead className="text-xs">SLA</TableHead>
                  <TableHead className="text-xs">Created</TableHead>
                  <TableHead className="text-xs">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTickets.length === 0 ? (
                  <TableRow><TableCell colSpan={8} className="text-center py-8 text-muted-foreground">No tickets found</TableCell></TableRow>
                ) : (
                  filteredTickets.map((ticket) => {
                    const sla = getSLAStatus(ticket);
                    return (
                      <TableRow key={ticket.id}>
                        <TableCell className="font-mono text-xs text-primary">{ticket.ticket_number}</TableCell>
                        <TableCell><Badge className={getStatusColor(ticket.status)} variant="outline">{ticket.status.replace("_", " ")}</Badge></TableCell>
                        <TableCell><Badge className={getSeverityColor(ticket.severity)} variant="outline">{ticket.severity}</Badge></TableCell>
                        <TableCell className="text-xs max-w-[200px] truncate">{ticket.subject}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">{ticket.user_email}</TableCell>
                        <TableCell className={`font-mono text-xs ${sla.color}`}>{sla.label}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">{new Date(ticket.created_at).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="sm" onClick={() => handleViewTicket(ticket)}>
                                  <Eye className="w-3.5 h-3.5" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                                <DialogHeader>
                                  <DialogTitle className="flex items-center gap-2">
                                    <span className="font-mono text-primary">{ticket.ticket_number}</span>
                                    <Badge className={getSeverityColor(ticket.severity)} variant="outline">{ticket.severity}</Badge>
                                  </DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div>
                                    <h3 className="font-medium">{ticket.subject}</h3>
                                    <p className="text-sm text-muted-foreground mt-1">{ticket.description}</p>
                                  </div>

                                  {/* Context */}
                                  <div className="grid grid-cols-2 gap-3 p-3 rounded-lg border border-border/30 bg-background/50 text-xs">
                                    <div><span className="text-muted-foreground">User:</span> {ticket.user_email}</div>
                                    <div><span className="text-muted-foreground">Category:</span> {ticket.category}</div>
                                    {ticket.simulator_type && <div><span className="text-muted-foreground">Simulator:</span> {ticket.simulator_type}</div>}
                                    {ticket.incident_id && <div><span className="text-muted-foreground">Incident:</span> {ticket.incident_id}</div>}
                                    {ticket.selected_device && <div><span className="text-muted-foreground">Device:</span> {ticket.selected_device}</div>}
                                    {ticket.last_cli_command && <div><span className="text-muted-foreground">CLI:</span> <code className="font-mono">{ticket.last_cli_command}</code></div>}
                                  </div>

                                  {/* Status Change */}
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs text-muted-foreground">Set Status:</span>
                                    {["in_progress", "waiting_on_user", "resolved", "closed"].map((s) => (
                                      <Button key={s} variant="outline" size="sm" className="text-xs"
                                        onClick={() => handleStatusChange(ticket.id, s)}
                                        disabled={ticket.status === s}>
                                        {s.replace("_", " ")}
                                      </Button>
                                    ))}
                                  </div>

                                  {/* Resolution Notes */}
                                  {ticket.status !== "resolved" && ticket.status !== "closed" && (
                                    <div className="space-y-2">
                                      <label className="text-xs font-medium">Resolution Notes</label>
                                      <Textarea value={resolutionNotes} onChange={(e) => setResolutionNotes(e.target.value)} placeholder="Add resolution notes before marking as resolved" rows={2} />
                                    </div>
                                  )}

                                  {/* Notes */}
                                  <div className="space-y-3">
                                    <h4 className="text-sm font-semibold flex items-center gap-1.5">
                                      <MessageSquare className="w-4 h-4 text-primary" /> Notes & Communication
                                    </h4>
                                    {ticketNotes.length === 0 ? (
                                      <p className="text-xs text-muted-foreground">No notes yet.</p>
                                    ) : (
                                      <div className="space-y-2">
                                        {ticketNotes.map((note) => (
                                          <div key={note.id} className={`p-2 rounded text-xs border ${note.is_internal ? "border-amber-500/20 bg-amber-500/5" : "border-border/30 bg-background/50"}`}>
                                            <div className="flex items-center gap-2 mb-1">
                                              {note.is_internal && <Badge variant="outline" className="text-[9px] text-amber-400">INTERNAL</Badge>}
                                              <span className="text-muted-foreground">{new Date(note.created_at).toLocaleString()}</span>
                                            </div>
                                            <p>{note.content}</p>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                    <div className="flex gap-2">
                                      <Textarea value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder="Add a note..." rows={2} className="flex-1" />
                                      <div className="flex flex-col gap-1">
                                        <Button size="sm" onClick={handleAddNote} disabled={!newNote.trim()}>
                                          <Send className="w-3.5 h-3.5" />
                                        </Button>
                                        <Button size="sm" variant={isInternal ? "secondary" : "outline"} onClick={() => setIsInternal(!isInternal)} className="text-[9px]">
                                          {isInternal ? "Internal" : "Public"}
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminSupportDashboard;
