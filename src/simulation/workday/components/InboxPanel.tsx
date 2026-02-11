// SHADOWXLAB - Inbox Panel for Workday Simulator

import React from 'react';
import { cn } from '@/lib/utils';
import { WorkdayEmail } from '../types';
import { Mail, Flag, AlertTriangle, Paperclip } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InboxPanelProps {
  emails: WorkdayEmail[];
  selectedId: string | null;
  detectedAnomalies: string[];
  onEmailAction: (emailId: string, action: 'open' | 'flag' | 'reply') => void;
}

export const InboxPanel: React.FC<InboxPanelProps> = ({ emails, selectedId, detectedAnomalies, onEmailAction }) => {
  const selectedEmail = emails.find(e => e.id === selectedId);

  if (emails.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground text-sm p-8">
        <div className="text-center">
          <Mail className="w-8 h-8 mx-auto mb-3 opacity-40" />
          <p>No emails yet. Your inbox will populate as the workday progresses.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full">
      {/* Email list */}
      <div className={cn("border-r border-border/50 overflow-y-auto", selectedEmail ? "w-1/3" : "w-full")}>
        {emails.map(email => (
          <button
            key={email.id}
            onClick={() => onEmailAction(email.id, 'open')}
            className={cn(
              "w-full text-left px-4 py-3 border-b border-border/30 transition-colors",
              selectedId === email.id ? "bg-primary/10" : "hover:bg-secondary/30",
              !email.isRead && "bg-secondary/20",
              detectedAnomalies.includes(email.id) && "border-l-2 border-l-warning"
            )}
          >
            <div className="flex items-center gap-2 mb-1">
              {!email.isRead && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
              <span className={cn("text-sm truncate", !email.isRead && "font-semibold")}>{email.from}</span>
              {detectedAnomalies.includes(email.id) && (
                <Flag className="w-3 h-3 text-warning flex-shrink-0" />
              )}
            </div>
            <div className="text-sm truncate">{email.subject}</div>
            <div className="text-xs text-muted-foreground truncate mt-1">
              {email.body.substring(0, 80)}...
            </div>
          </button>
        ))}
      </div>

      {/* Email detail */}
      {selectedEmail && (
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-semibold text-lg">{selectedEmail.subject}</h3>
              <div className="text-sm text-muted-foreground mt-1">
                From: <span className="text-foreground">{selectedEmail.from}</span>
                <span className="ml-2 text-xs font-mono">{'<'}{selectedEmail.fromEmail}{'>'}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEmailAction(selectedEmail.id, 'flag')}
                className={cn(
                  "border-border/50",
                  detectedAnomalies.includes(selectedEmail.id) && "border-warning text-warning"
                )}
              >
                <Flag className="w-3.5 h-3.5 mr-1.5" />
                {detectedAnomalies.includes(selectedEmail.id) ? 'Flagged' : 'Flag Suspicious'}
              </Button>
            </div>
          </div>

          {/* Red flags hint — only shown for flagged phishing emails */}
          {selectedEmail.isPhishing && detectedAnomalies.includes(selectedEmail.id) && selectedEmail.redFlags && (
            <div className="mb-4 p-3 rounded-lg bg-warning/5 border border-warning/20">
              <div className="flex items-center gap-2 text-sm font-medium text-warning mb-2">
                <AlertTriangle className="w-4 h-4" />
                Red Flags Identified
              </div>
              <ul className="space-y-1">
                {selectedEmail.redFlags.map((flag, i) => (
                  <li key={i} className="text-xs text-warning/80 flex items-start gap-2">
                    <span className="mt-1 w-1 h-1 rounded-full bg-warning flex-shrink-0" />
                    {flag}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="prose prose-sm max-w-none">
            <pre className="whitespace-pre-wrap font-sans text-sm text-foreground/90 leading-relaxed bg-transparent border-0 p-0">
              {selectedEmail.body}
            </pre>
          </div>

          {selectedEmail.attachments && selectedEmail.attachments.length > 0 && (
            <div className="mt-4 pt-4 border-t border-border/30">
              <div className="text-xs text-muted-foreground mb-2">Attachments</div>
              {selectedEmail.attachments.map((att, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Paperclip className="w-3.5 h-3.5" />
                  {att}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
