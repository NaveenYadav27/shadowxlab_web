// SHADOWXLAB - Communication Pressure System
// Injects manager messages, war-room calls, and deadline pressure into scenarios

import React, { useState, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { X, MessageSquare, Phone, Clock, AlertTriangle, User } from 'lucide-react';

export interface PressureMessage {
  id: string;
  type: 'manager_message' | 'war_room' | 'deadline' | 'executive_demand' | 'colleague_ping';
  from: string;
  title: string;
  message: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  timestamp: number; // seconds from scenario start
  requiresAcknowledge: boolean;
  distractionLevel: number; // 1-5, how much cognitive load this adds
}

// Pre-defined pressure messages that inject at specific times
export const getPhishingPressureMessages = (): PressureMessage[] => [
  {
    id: 'pm-1', type: 'manager_message', from: 'Rajesh Sharma (IT Manager)',
    title: 'End-of-day approvals',
    message: 'Please make sure all pending vendor payments are processed before 5 PM. Finance is escalating.',
    urgency: 'high', timestamp: 20, requiresAcknowledge: true, distractionLevel: 3
  },
  {
    id: 'pm-2', type: 'colleague_ping', from: 'Priya (Accounts Payable)',
    title: 'Quick question',
    message: 'Did you see the CloudMatrix invoice? They\'re calling about it. Can you approve ASAP?',
    urgency: 'medium', timestamp: 40, requiresAcknowledge: false, distractionLevel: 4
  },
  {
    id: 'pm-3', type: 'deadline', from: 'System',
    title: 'SLA Warning',
    message: 'Ticket TK-2024-0892 approaching SLA breach in 15 minutes. Escalation will trigger automatically.',
    urgency: 'high', timestamp: 60, requiresAcknowledge: false, distractionLevel: 2
  },
  {
    id: 'pm-4', type: 'executive_demand', from: 'Anand Verma (CFO)',
    title: 'Payment delay',
    message: 'I understand there\'s a hold on vendor payments. We cannot afford delays with CloudMatrix — they\'re a strategic partner. Please expedite.',
    urgency: 'critical', timestamp: 80, requiresAcknowledge: true, distractionLevel: 5
  },
  {
    id: 'pm-5', type: 'war_room', from: 'IT Operations',
    title: 'All-hands bridge',
    message: 'Network latency reported across Building B. All IT staff to monitor dashboards. Not expected to be critical.',
    urgency: 'medium', timestamp: 100, requiresAcknowledge: false, distractionLevel: 2
  },
];

export const getRansomwarePressureMessages = (): PressureMessage[] => [
  {
    id: 'rpm-1', type: 'manager_message', from: 'Sunil (IT Lead)',
    title: 'Server complaints',
    message: 'Multiple users reporting slow file access. Probably the backup job running long. Check and close tickets quickly.',
    urgency: 'medium', timestamp: 15, requiresAcknowledge: false, distractionLevel: 3
  },
  {
    id: 'rpm-2', type: 'colleague_ping', from: 'Deepak (Helpdesk)',
    title: 'Ticket pile-up',
    message: 'We have 6 "slow server" tickets in the last hour. Users are getting frustrated. Can we just restart the file server?',
    urgency: 'high', timestamp: 35, requiresAcknowledge: true, distractionLevel: 4
  },
  {
    id: 'rpm-3', type: 'executive_demand', from: 'VP Operations',
    title: 'Business impact',
    message: 'Sales team cannot access proposal documents. We have a client presentation in 2 hours. Fix this NOW.',
    urgency: 'critical', timestamp: 55, requiresAcknowledge: true, distractionLevel: 5
  },
  {
    id: 'rpm-4', type: 'war_room', from: 'IT Operations',
    title: 'Emergency bridge',
    message: 'File server performance degraded. All hands join the bridge. Initial assessment: storage I/O bottleneck.',
    urgency: 'high', timestamp: 75, requiresAcknowledge: false, distractionLevel: 3
  },
  {
    id: 'rpm-5', type: 'manager_message', from: 'Sunil (IT Lead)',
    title: 'Just restart it',
    message: 'Management wants the server restarted. I know it\'s not best practice but we need to show action. Go ahead unless you have a reason not to.',
    urgency: 'critical', timestamp: 95, requiresAcknowledge: true, distractionLevel: 5
  },
];

export const getInsiderPressureMessages = (): PressureMessage[] => [
  {
    id: 'ipm-1', type: 'colleague_ping', from: 'Meera (HR)',
    title: 'Star performer',
    message: 'Just a heads up — Vikram in Engineering is up for promotion next quarter. His team leads love him. Handle any IT issues from his team carefully.',
    urgency: 'low', timestamp: 20, requiresAcknowledge: false, distractionLevel: 3
  },
  {
    id: 'ipm-2', type: 'manager_message', from: 'Arun (Engineering Lead)',
    title: 'Tool request',
    message: 'My team uses some cloud tools for collaboration. IT approved tools are too slow for our workflow. Please don\'t block productivity tools without talking to me first.',
    urgency: 'medium', timestamp: 45, requiresAcknowledge: true, distractionLevel: 4
  },
  {
    id: 'ipm-3', type: 'deadline', from: 'DLP System',
    title: 'Policy alert volume',
    message: 'DLP alert volume is 340% above baseline for Engineering department. Auto-suppression threshold approaching.',
    urgency: 'high', timestamp: 65, requiresAcknowledge: false, distractionLevel: 2
  },
  {
    id: 'ipm-4', type: 'executive_demand', from: 'CTO',
    title: 'Innovation vs. Security',
    message: 'I hear IT is flagging our engineers\' productivity tools. We need to balance security with speed. Don\'t create friction that slows down our best people.',
    urgency: 'critical', timestamp: 85, requiresAcknowledge: true, distractionLevel: 5
  },
];

const urgencyStyles: Record<PressureMessage['urgency'], string> = {
  low: 'border-border/50 bg-secondary/20',
  medium: 'border-primary/30 bg-primary/5',
  high: 'border-warning/30 bg-warning/5',
  critical: 'border-destructive/30 bg-destructive/5',
};

const typeIcons: Record<PressureMessage['type'], typeof MessageSquare> = {
  manager_message: User,
  war_room: Phone,
  deadline: Clock,
  executive_demand: AlertTriangle,
  colleague_ping: MessageSquare,
};

interface PressureOverlayProps {
  message: PressureMessage;
  onDismiss: (id: string) => void;
}

export const PressureOverlay: React.FC<PressureOverlayProps> = ({ message, onDismiss }) => {
  const Icon = typeIcons[message.type];

  return (
    <div className="fixed bottom-4 right-4 z-40 max-w-sm w-full animate-in slide-in-from-right-5 duration-300">
      <div className={cn("rounded-xl border shadow-lg overflow-hidden", urgencyStyles[message.urgency])}>
        <div className="px-4 py-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Icon className={cn("w-4 h-4 mt-0.5 flex-shrink-0",
                message.urgency === 'critical' ? 'text-destructive' :
                message.urgency === 'high' ? 'text-warning' : 'text-primary'
              )} />
              <div>
                <div className="text-xs text-muted-foreground">{message.from}</div>
                <div className="text-sm font-semibold mt-0.5">{message.title}</div>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{message.message}</p>
              </div>
            </div>
            <button onClick={() => onDismiss(message.id)} className="text-muted-foreground hover:text-foreground p-1">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          {message.requiresAcknowledge && (
            <div className="mt-2 flex justify-end">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onDismiss(message.id)}
                className="h-7 text-xs border-border/50"
              >
                Acknowledge
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Hook to manage pressure message timing
export const usePressureMessages = (
  scenarioId: string,
  elapsedSeconds: number,
  isRunning: boolean
) => {
  const [activeMessage, setActiveMessage] = useState<PressureMessage | null>(null);
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());
  const [pressureLog, setPressureLog] = useState<PressureMessage[]>([]);

  const messages = scenarioId === 'phishing-billing'
    ? getPhishingPressureMessages()
    : scenarioId === 'ransomware-slow-server'
    ? getRansomwarePressureMessages()
    : scenarioId === 'insider-shortcut'
    ? getInsiderPressureMessages()
    : [];

  useEffect(() => {
    if (!isRunning) return;

    const due = messages.find(
      m => m.timestamp <= elapsedSeconds && m.timestamp > elapsedSeconds - 2 && !dismissedIds.has(m.id)
    );

    if (due && !activeMessage) {
      setActiveMessage(due);
      setPressureLog(prev => [...prev, due]);

      // Auto-dismiss non-acknowledge messages after 8s
      if (!due.requiresAcknowledge) {
        setTimeout(() => {
          setActiveMessage(prev => prev?.id === due.id ? null : prev);
          setDismissedIds(prev => new Set([...prev, due.id]));
        }, 8000);
      }
    }
  }, [elapsedSeconds, isRunning]);

  const dismiss = useCallback((id: string) => {
    setDismissedIds(prev => new Set([...prev, id]));
    setActiveMessage(prev => prev?.id === id ? null : prev);
  }, []);

  const reset = useCallback(() => {
    setActiveMessage(null);
    setDismissedIds(new Set());
    setPressureLog([]);
  }, []);

  return { activeMessage, dismiss, pressureLog, reset };
};
