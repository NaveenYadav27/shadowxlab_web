// Regulatory Timeline Tracker — countdown display for Indian regulatory reporting deadlines
// CERT-In (6h), DPDP Act (72h), RBI (6h BFSI), SEBI (24h listed), PCI-DSS (72h)

import { useState, useEffect, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Clock, AlertTriangle, CheckCircle2, XCircle, Shield } from 'lucide-react';

interface RegulatoryTimelineProps {
  severity: 'critical' | 'high' | 'medium' | 'low';
  incidentTimestamp: string;
}

interface Deadline {
  id: string;
  name: string;
  authority: string;
  hoursFromDetection: number;
  applicableTo: string;
  consequence: string;
  mandatory: boolean;
}

const DEADLINES: Deadline[] = [
  { id: 'certin', name: 'CERT-In Incident Report', authority: 'CERT-In', hoursFromDetection: 6, applicableTo: 'All organizations', consequence: 'IT Act penalty, regulatory scrutiny, potential prosecution', mandatory: true },
  { id: 'rbi', name: 'RBI Cyber Incident Report', authority: 'RBI', hoursFromDetection: 6, applicableTo: 'BFSI sector only', consequence: 'RBI directions, license risk, monetary penalty', mandatory: true },
  { id: 'sebi', name: 'SEBI Material Event Disclosure', authority: 'SEBI', hoursFromDetection: 24, applicableTo: 'Listed companies', consequence: 'SEBI penalty, insider trading implications, stock suspension risk', mandatory: true },
  { id: 'dpdp_dpb', name: 'Data Protection Board Notification', authority: 'DPB (DPDP Act)', hoursFromDetection: 72, applicableTo: 'Significant Data Fiduciaries', consequence: 'Penalty up to ₹250Cr, DPB inquiry, remediation orders', mandatory: true },
  { id: 'dpdp_principal', name: 'Data Principal Notification', authority: 'DPDP Act §8', hoursFromDetection: 72, applicableTo: 'All Data Fiduciaries', consequence: 'DPDP Act penalty, class action risk, reputation damage', mandatory: true },
  { id: 'pcidss', name: 'PCI-DSS Incident Notification', authority: 'PCI SSC', hoursFromDetection: 72, applicableTo: 'Card payment processors', consequence: 'PCI compliance revocation, acquirer penalties, card brand fines', mandatory: false },
  { id: 'insurance', name: 'Cyber Insurance Notification', authority: 'Insurer', hoursFromDetection: 48, applicableTo: 'Insured organizations', consequence: 'Claim denial, coverage dispute, premium increase', mandatory: false },
];

export const RegulatoryTimelineTracker = ({ severity, incidentTimestamp }: RegulatoryTimelineProps) => {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);

  const incidentTime = useMemo(() => new Date(incidentTimestamp).getTime(), [incidentTimestamp]);

  const getStatus = (deadline: Deadline) => {
    const deadlineTime = incidentTime + deadline.hoursFromDetection * 3600000;
    const remaining = deadlineTime - now;
    const remainingHours = remaining / 3600000;
    const totalWindow = deadline.hoursFromDetection * 3600000;
    const elapsed = now - incidentTime;
    const progress = Math.min(100, Math.max(0, (elapsed / totalWindow) * 100));

    if (remaining <= 0) return { status: 'breached' as const, remaining: 0, progress: 100, remainingHours: 0 };
    if (remainingHours < 1) return { status: 'critical' as const, remaining, progress, remainingHours };
    if (remainingHours < deadline.hoursFromDetection * 0.3) return { status: 'warning' as const, remaining, progress, remainingHours };
    return { status: 'ok' as const, remaining, progress, remainingHours };
  };

  const statusColors = {
    ok: 'text-emerald-400 border-emerald-500/30',
    warning: 'text-warning border-warning/30',
    critical: 'text-destructive border-destructive/30',
    breached: 'text-destructive bg-destructive/10 border-destructive/30',
  };

  const progressColors = {
    ok: 'bg-emerald-500',
    warning: 'bg-warning',
    critical: 'bg-destructive',
    breached: 'bg-destructive',
  };

  return (
    <div className="space-y-1.5">
      <div className="text-[8px] text-muted-foreground mb-1">
        Incident detected: {new Date(incidentTimestamp).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
      </div>
      {DEADLINES.map(deadline => {
        const { status, progress, remainingHours } = getStatus(deadline);
        return (
          <div key={deadline.id} className={cn("rounded border p-2 transition-colors", statusColors[status])}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                {status === 'breached' ? <XCircle className="w-3 h-3" /> : status === 'critical' ? <AlertTriangle className="w-3 h-3 animate-pulse" /> : <Clock className="w-3 h-3" />}
                <span className="text-[10px] font-semibold">{deadline.name}</span>
                {deadline.mandatory && <Badge variant="outline" className="text-[6px] px-0.5 py-0 border-destructive/30 text-destructive">MANDATORY</Badge>}
              </div>
              <div className="text-[9px] font-mono">
                {status === 'breached' ? (
                  <span className="text-destructive font-bold">BREACHED</span>
                ) : (
                  <span>{remainingHours < 1 ? `${Math.round(remainingHours * 60)}min` : `${remainingHours.toFixed(1)}h`} remaining</span>
                )}
              </div>
            </div>
            {/* Progress bar */}
            <div className="h-1 bg-secondary/30 rounded-full overflow-hidden mb-1">
              <div className={cn("h-full rounded-full transition-all", progressColors[status])} style={{ width: `${progress}%` }} />
            </div>
            <div className="flex items-center justify-between text-[8px] text-muted-foreground">
              <span>{deadline.authority} • {deadline.hoursFromDetection}h window • {deadline.applicableTo}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
