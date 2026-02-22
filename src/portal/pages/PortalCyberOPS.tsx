// Portal CyberOPS — Role-specific operations screen
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';

interface Props { role: SOCRole; }

export const PortalCyberOPS = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];

  const l1Panels = [
    { title: 'Alert Queue', icon: '🔔', desc: 'Active alerts sorted by severity and SLA', metrics: ['12 Critical', '28 High', '45 Medium', '89 Low'] },
    { title: 'Ticket Updates', icon: '🎫', desc: 'Recent ticket actions and pending items', metrics: ['3 Open', '2 Pending Escalation', '5 Closed Today'] },
    { title: 'SLA Timers', icon: '⏱️', desc: 'Active SLA countdowns by severity', metrics: ['Critical: 14m remaining', 'High: 48m remaining'] },
    { title: 'Escalation Actions', icon: '⬆️', desc: 'Pending and completed escalations', metrics: ['1 Pending', '4 Completed Today'] },
  ];

  const l2Panels = [
    { title: 'Investigation Console', icon: '🔍', desc: 'Active investigations and evidence correlation', metrics: ['3 Active Cases', '2 Awaiting Evidence', '1 Containment Pending'] },
    { title: 'Timeline Analysis', icon: '📊', desc: 'Attack timeline reconstruction workspace', metrics: ['Current Case: INC-2024-042', 'Events: 147', 'Duration: 4h 32m'] },
    { title: 'Evidence Validation', icon: '🧾', desc: 'Multi-source evidence correlation status', metrics: ['Sources: 4/6 confirmed', 'Confidence: 87%'] },
    { title: 'Case Reviews', icon: '📂', desc: 'Completed investigations for review', metrics: ['5 Pending Review', '12 Reviewed This Week'] },
  ];

  const l3Panels = [
    { title: 'SOC Health Dashboard', icon: '📊', desc: 'Overall SOC performance metrics and trends', metrics: ['MTTD: 4.2m ↓', 'MTTR: 18m ↓', 'FP Rate: 23% ↓', 'SLA: 98.2%'] },
    { title: 'SLA Trends', icon: '📈', desc: 'SLA compliance trending over time', metrics: ['30-day: 97.8%', '90-day: 96.4%', 'Target: 98%'] },
    { title: 'Incident Summaries', icon: '📝', desc: 'Post-incident review dashboard', metrics: ['3 PIRs Pending', '2 Action Items Open', '8 Completed This Month'] },
    { title: 'Detection Coverage', icon: '🛡️', desc: 'ATT&CK technique coverage assessment', metrics: ['Coverage: 68%', 'Gaps: 14 techniques', 'Priority: 5 Critical'] },
  ];

  const panels = role === 'soc_l1' ? l1Panels : role === 'soc_l2' ? l2Panels : l3Panels;

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className={cn('rounded-xl border p-5', config.borderColor, config.bgColor)}>
        <h1 className={cn('text-xl font-bold', config.color)}>
          {config.icon} {config.shortLabel} Operations
        </h1>
        <p className="text-xs text-muted-foreground mt-1">
          {role === 'soc_l1' ? 'Alert queue, ticket management, and escalation workspace.' :
           role === 'soc_l2' ? 'Investigation console, timeline analysis, and evidence validation.' :
           'SOC health metrics, SLA trends, and strategic oversight.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {panels.map((panel, i) => (
          <div key={i} className="rounded-xl border border-border/50 bg-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">{panel.icon}</span>
              <h3 className="font-semibold text-foreground text-sm">{panel.title}</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-3">{panel.desc}</p>
            <div className="space-y-1.5">
              {panel.metrics.map((m, j) => (
                <div key={j} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/20 text-xs text-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                  {m}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
