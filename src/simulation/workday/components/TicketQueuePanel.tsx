// SHADOWXLAB - Ticket Queue Panel for Workday Simulator

import React from 'react';
import { cn } from '@/lib/utils';
import { ITSMTicket } from '../types';
import { Ticket, ArrowUpCircle, Clock, Flag } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TicketQueuePanelProps {
  tickets: ITSMTicket[];
  selectedId: string | null;
  detectedAnomalies: string[];
  onTicketAction: (ticketId: string, action: 'view' | 'escalate') => void;
}

const priorityColors: Record<string, string> = {
  critical: 'text-red-400 bg-red-500/10',
  high: 'text-orange-400 bg-orange-500/10',
  medium: 'text-yellow-400 bg-yellow-500/10',
  low: 'text-muted-foreground bg-secondary/30'
};

const statusColors: Record<string, string> = {
  new: 'bg-blue-500/20 text-blue-400',
  assigned: 'bg-primary/20 text-primary',
  in_progress: 'bg-yellow-500/20 text-yellow-400',
  pending: 'bg-orange-500/20 text-orange-400',
  resolved: 'bg-green-500/20 text-green-400',
  closed: 'bg-muted text-muted-foreground'
};

export const TicketQueuePanel: React.FC<TicketQueuePanelProps> = ({ tickets, selectedId, detectedAnomalies, onTicketAction }) => {
  const selectedTicket = tickets.find(t => t.id === selectedId);

  if (tickets.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground text-sm p-8">
        <div className="text-center">
          <Ticket className="w-8 h-8 mx-auto mb-3 opacity-40" />
          <p>No tickets in queue yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full">
      {/* Ticket list */}
      <div className={cn("border-r border-border/50 overflow-y-auto", selectedTicket ? "w-1/3" : "w-full")}>
        {tickets.map(ticket => (
          <button
            key={ticket.id}
            onClick={() => onTicketAction(ticket.id, 'view')}
            className={cn(
              "w-full text-left px-4 py-3 border-b border-border/30 transition-colors",
              selectedId === ticket.id ? "bg-primary/10" : "hover:bg-secondary/30",
              detectedAnomalies.includes(ticket.id) && "border-l-2 border-l-warning"
            )}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs text-muted-foreground">{ticket.id}</span>
              <span className={cn("text-xs px-1.5 py-0.5 rounded", priorityColors[ticket.priority])}>
                {ticket.priority}
              </span>
              <span className={cn("text-xs px-1.5 py-0.5 rounded", statusColors[ticket.status])}>
                {ticket.status.replace('_', ' ')}
              </span>
            </div>
            <div className="text-sm truncate font-medium">{ticket.title}</div>
            <div className="text-xs text-muted-foreground mt-1">{ticket.department} — {ticket.requestedBy}</div>
          </button>
        ))}
      </div>

      {/* Ticket detail */}
      {selectedTicket && (
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-sm text-muted-foreground">{selectedTicket.id}</span>
                <span className={cn("text-xs px-2 py-0.5 rounded", priorityColors[selectedTicket.priority])}>
                  {selectedTicket.priority}
                </span>
                <span className={cn("text-xs px-2 py-0.5 rounded", statusColors[selectedTicket.status])}>
                  {selectedTicket.status.replace('_', ' ')}
                </span>
              </div>
              <h3 className="font-semibold text-lg">{selectedTicket.title}</h3>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onTicketAction(selectedTicket.id, 'escalate')}
              className="border-border/50"
            >
              <ArrowUpCircle className="w-3.5 h-3.5 mr-1.5" />
              Escalate
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-sm">
              <span className="text-muted-foreground">Requested by:</span>
              <span className="ml-2">{selectedTicket.requestedBy}</span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">Assigned to:</span>
              <span className="ml-2">{selectedTicket.assignedTo}</span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">Department:</span>
              <span className="ml-2">{selectedTicket.department}</span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">Category:</span>
              <span className="ml-2 capitalize">{selectedTicket.category.replace('_', ' ')}</span>
            </div>
          </div>

          <div className="mb-4">
            <h4 className="text-sm font-medium mb-2">Description</h4>
            <p className="text-sm text-muted-foreground">{selectedTicket.description}</p>
          </div>

          {selectedTicket.notes.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-medium mb-2">Notes</h4>
              {selectedTicket.notes.map((note, i) => (
                <div key={i} className="text-sm text-muted-foreground p-2 rounded bg-secondary/20 mb-1">
                  {note}
                </div>
              ))}
            </div>
          )}

          {/* Anomaly hint for flagged tickets */}
          {selectedTicket.isAnomalous && detectedAnomalies.includes(selectedTicket.id) && selectedTicket.anomalyType && (
            <div className="p-3 rounded-lg bg-warning/5 border border-warning/20">
              <div className="flex items-center gap-2 text-sm font-medium text-warning mb-1">
                <Flag className="w-4 h-4" />
                Anomaly Detected
              </div>
              <p className="text-xs text-warning/80">{selectedTicket.anomalyType}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
