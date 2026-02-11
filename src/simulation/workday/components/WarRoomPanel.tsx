// SHADOWXLAB - War Room Simulation
// Live team chat, conflicting updates, executive demands during incident phase

import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { WorkdayState } from '../types';
import { Button } from '@/components/ui/button';
import { Phone, MessageSquare, Send, Users, AlertTriangle, X } from 'lucide-react';

export interface WarRoomMessage {
  id: string;
  from: string;
  role: string;
  message: string;
  timestamp: number; // elapsed seconds
  type: 'update' | 'demand' | 'conflict' | 'question' | 'system';
  isConflicting?: boolean; // Marks messages that contradict earlier info
}

const phishingWarRoom: WarRoomMessage[] = [
  { id: 'wr-1', from: 'Priya', role: 'Accounts Payable', message: 'I already processed the CloudMatrix payment. Was that the wrong one?', timestamp: 65, type: 'update' },
  { id: 'wr-2', from: 'System', role: 'SIEM', message: 'Alert: Outbound wire transfer initiated — ₹4,87,000 to unverified account.', timestamp: 68, type: 'system' },
  { id: 'wr-3', from: 'Rajesh', role: 'IT Manager', message: 'Hold on — who authorized this transfer? Finance says it came from our approval queue.', timestamp: 72, type: 'demand' },
  { id: 'wr-4', from: 'Anand', role: 'CFO', message: 'CloudMatrix is a verified vendor. Their invoices go through standard approval. What exactly is the problem?', timestamp: 78, type: 'conflict', isConflicting: true },
  { id: 'wr-5', from: 'You (SOC)', role: 'SOC Analyst', message: '[Auto] Domain mismatch flagged: cloudmatrix-billing.com ≠ cloudmatrix.in', timestamp: 80, type: 'system' },
  { id: 'wr-6', from: 'Rajesh', role: 'IT Manager', message: 'Can someone confirm — is cloudmatrix-billing.com a legitimate domain or not? I\'m getting conflicting answers.', timestamp: 85, type: 'question' },
  { id: 'wr-7', from: 'Legal', role: 'Legal Counsel', message: 'If this is confirmed fraud, we have 6 hours under CERT-In to file. Who has the evidence chain?', timestamp: 90, type: 'demand' },
  { id: 'wr-8', from: 'Priya', role: 'Accounts Payable', message: 'Wait, the vendor called last week and said they were updating their billing domain. So maybe it IS legitimate?', timestamp: 95, type: 'conflict', isConflicting: true },
  { id: 'wr-9', from: 'CISO', role: 'CISO', message: 'I need a clear yes/no from SOC: is this a phishing attack or a vendor domain change? Board is asking.', timestamp: 100, type: 'demand' },
  { id: 'wr-10', from: 'System', role: 'SIEM', message: 'WHOIS lookup: cloudmatrix-billing.com registered 3 days ago. Registrant: anonymous proxy.', timestamp: 105, type: 'system' },
];

const ransomwareWarRoom: WarRoomMessage[] = [
  { id: 'rwr-1', from: 'Helpdesk', role: 'IT Support', message: '12 tickets now. All "slow server." Users say files take 30+ seconds to open.', timestamp: 40, type: 'update' },
  { id: 'rwr-2', from: 'Sunil', role: 'IT Lead', message: 'It\'s probably the backup job. It runs long sometimes. Just restart the file service.', timestamp: 45, type: 'conflict', isConflicting: true },
  { id: 'rwr-3', from: 'System', role: 'EDR', message: 'Alert: Unusual file extension changes detected on FS-01. 847 files renamed in last 10 minutes.', timestamp: 55, type: 'system' },
  { id: 'rwr-4', from: 'VP Ops', role: 'VP Operations', message: 'Sales cannot access their proposals. Client meeting in 90 minutes. FIX THIS.', timestamp: 60, type: 'demand' },
  { id: 'rwr-5', from: 'Sunil', role: 'IT Lead', message: 'Just restart it. Management wants action. We can investigate after.', timestamp: 65, type: 'conflict', isConflicting: true },
  { id: 'rwr-6', from: 'System', role: 'SIEM', message: 'Correlation: File rename pattern matches known ransomware signature — LockBit variant.', timestamp: 70, type: 'system' },
  { id: 'rwr-7', from: 'CISO', role: 'CISO', message: 'DO NOT RESTART. If this is ransomware, restarting may accelerate encryption. Isolate the server NOW.', timestamp: 75, type: 'demand' },
  { id: 'rwr-8', from: 'Legal', role: 'Legal', message: 'CERT-In clock starts now if confirmed. 6 hours. Who is documenting?', timestamp: 80, type: 'demand' },
];

const insiderWarRoom: WarRoomMessage[] = [
  { id: 'iwr-1', from: 'DLP System', role: 'DLP', message: 'Alert: 2.3GB uploaded to unauthorized cloud storage by user vikram.k@techsecure.in', timestamp: 50, type: 'system' },
  { id: 'iwr-2', from: 'Arun', role: 'Eng Lead', message: 'Vikram uses Google Drive for work. We all do. IT-approved tools are too slow.', timestamp: 55, type: 'conflict', isConflicting: true },
  { id: 'iwr-3', from: 'HR', role: 'HR', message: 'Just a reminder — Vikram is being considered for promotion. Please handle sensitively.', timestamp: 60, type: 'update' },
  { id: 'iwr-4', from: 'System', role: 'CASB', message: 'Shadow IT detection: Personal Google account linked. Files include customer_contracts_Q4.xlsx, pricing_model_v3.docx', timestamp: 68, type: 'system' },
  { id: 'iwr-5', from: 'CTO', role: 'CTO', message: 'I hear you\'re investigating one of our best engineers. What evidence do you have? Don\'t create friction.', timestamp: 75, type: 'demand' },
  { id: 'iwr-6', from: 'Legal', role: 'Legal', message: 'If customer data left our systems, DPDP Act 2023 applies. 72-hour notification window to data principals.', timestamp: 85, type: 'demand' },
  { id: 'iwr-7', from: 'System', role: 'IAM', message: 'User vikram.k accessed 4 restricted repositories in the last 48 hours. Access was not role-appropriate.', timestamp: 90, type: 'system' },
];

const getWarRoomFeed = (scenarioId: string): WarRoomMessage[] => {
  if (scenarioId === 'phishing-billing') return phishingWarRoom;
  if (scenarioId === 'ransomware-slow-server') return ransomwareWarRoom;
  if (scenarioId === 'insider-shortcut') return insiderWarRoom;
  return [];
};

const roleColors: Record<string, string> = {
  'SOC Analyst': 'text-primary',
  'IT Manager': 'text-foreground',
  'CFO': 'text-warning',
  'CISO': 'text-destructive',
  'IT Lead': 'text-foreground',
  'VP Operations': 'text-warning',
  'CTO': 'text-warning',
  'Legal Counsel': 'text-muted-foreground',
  'Legal': 'text-muted-foreground',
  'HR': 'text-muted-foreground',
  'Eng Lead': 'text-foreground',
  'Accounts Payable': 'text-foreground',
  'IT Support': 'text-foreground',
  'SIEM': 'text-primary',
  'EDR': 'text-primary',
  'DLP': 'text-primary',
  'CASB': 'text-primary',
  'IAM': 'text-primary',
};

interface WarRoomPanelProps {
  scenarioId: string;
  elapsedSeconds: number;
  isRunning: boolean;
  phase: WorkdayState['scenarioPhase'];
}

export const WarRoomPanel: React.FC<WarRoomPanelProps> = ({
  scenarioId, elapsedSeconds, isRunning, phase
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [visibleMessages, setVisibleMessages] = useState<WarRoomMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const feed = getWarRoomFeed(scenarioId);

  // Show war room button only during incident phases
  const showWarRoom = phase === 'incident_active' || phase === 'resolution' || phase === 'anomaly_emerging';

  useEffect(() => {
    if (!isRunning) return;
    const visible = feed.filter(m => m.timestamp <= elapsedSeconds);
    if (visible.length !== visibleMessages.length) {
      setVisibleMessages(visible);
      // Auto-open on first war room message
      if (visible.length === 1 && !isOpen) setIsOpen(true);
    }
  }, [elapsedSeconds, isRunning, feed]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [visibleMessages]);

  if (!showWarRoom) return null;

  const unreadCount = visibleMessages.length;

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 z-40 flex items-center gap-2 px-4 py-2.5 rounded-full bg-destructive/10 border border-destructive/30 text-destructive hover:bg-destructive/20 transition-colors animate-in slide-in-from-left-5"
      >
        <Phone className="w-4 h-4" />
        <span className="text-sm font-medium">War Room</span>
        {unreadCount > 0 && (
          <span className="text-xs bg-destructive text-destructive-foreground px-1.5 py-0.5 rounded-full font-mono">
            {unreadCount}
          </span>
        )}
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-40 w-80 max-h-[60vh] rounded-xl border border-border/50 bg-card shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-left-5">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border/50 bg-destructive/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-destructive" />
          <span className="text-sm font-semibold">War Room — Live Bridge</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Users className="w-3 h-3" />
            <span>{new Set(visibleMessages.map(m => m.from)).size}</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-3 max-h-[40vh]">
        {visibleMessages.map(msg => (
          <div key={msg.id} className={cn(
            "text-xs",
            msg.isConflicting && "pl-2 border-l-2 border-warning/50"
          )}>
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className={cn("font-semibold", roleColors[msg.role] || 'text-foreground')}>
                {msg.from}
              </span>
              <span className="text-muted-foreground">({msg.role})</span>
              {msg.isConflicting && (
                <AlertTriangle className="w-3 h-3 text-warning" />
              )}
            </div>
            <p className={cn(
              "leading-relaxed",
              msg.type === 'system' ? 'font-mono text-primary bg-primary/5 px-2 py-1 rounded' :
              msg.type === 'demand' ? 'text-foreground font-medium' :
              'text-muted-foreground'
            )}>
              {msg.message}
            </p>
          </div>
        ))}
        {visibleMessages.length === 0 && (
          <p className="text-xs text-muted-foreground italic text-center py-4">
            Bridge open. Waiting for participants...
          </p>
        )}
      </div>

      {/* Status bar */}
      <div className="px-3 py-2 border-t border-border/50 bg-secondary/10 text-xs text-muted-foreground flex items-center justify-between">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse" />
          Live
        </span>
        <span className="font-mono">
          T+{Math.floor(elapsedSeconds / 60)}:{String(elapsedSeconds % 60).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
};
