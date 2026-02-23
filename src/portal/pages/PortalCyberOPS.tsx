// Portal CyberOPS — Elite role-specific operations console
import { PORTAL_CONFIGS, type SOCRole } from '../types';

interface Props { role: SOCRole; }

export const PortalCyberOPS = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];

  const l1Panels = [
    { title: 'Alert Queue', desc: 'Active alerts sorted by severity and SLA', metrics: ['12 Critical', '28 High', '45 Medium', '89 Low'] },
    { title: 'Ticket Updates', desc: 'Recent ticket actions and pending items', metrics: ['3 Open', '2 Pending Escalation', '5 Closed Today'] },
    { title: 'SLA Timers', desc: 'Active SLA countdowns by severity', metrics: ['Critical: 14m remaining', 'High: 48m remaining'] },
    { title: 'Escalation Actions', desc: 'Pending and completed escalations', metrics: ['1 Pending', '4 Completed Today'] },
  ];

  const l2Panels = [
    { title: 'Investigation Console', desc: 'Active investigations and evidence correlation', metrics: ['3 Active Cases', '2 Awaiting Evidence', '1 Containment Pending'] },
    { title: 'Timeline Analysis', desc: 'Attack timeline reconstruction workspace', metrics: ['Case: INC-2024-042', 'Events: 147', 'Duration: 4h 32m'] },
    { title: 'Evidence Validation', desc: 'Multi-source evidence correlation status', metrics: ['Sources: 4/6 confirmed', 'Confidence: 87%'] },
    { title: 'Case Reviews', desc: 'Completed investigations for review', metrics: ['5 Pending Review', '12 Reviewed This Week'] },
  ];

  const l3Panels = [
    { title: 'SOC Health', desc: 'Overall performance metrics and trends', metrics: ['MTTD: 4.2m ↓', 'MTTR: 18m ↓', 'FP Rate: 23% ↓', 'SLA: 98.2%'] },
    { title: 'SLA Trends', desc: 'SLA compliance trending over time', metrics: ['30d: 97.8%', '90d: 96.4%', 'Target: 98%'] },
    { title: 'Incident Summaries', desc: 'Post-incident review dashboard', metrics: ['3 PIRs Pending', '2 Actions Open', '8 Completed'] },
    { title: 'Detection Coverage', desc: 'ATT&CK technique coverage assessment', metrics: ['Coverage: 68%', 'Gaps: 14', 'Priority: 5 Critical'] },
  ];

  const panels = role === 'soc_l1' ? l1Panels : role === 'soc_l2' ? l2Panels : l3Panels;

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className="rounded-lg border border-border/30 bg-card/30 p-5">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold"
            style={{
              borderColor: `hsl(${config.accentHue} / 0.3)`,
              backgroundColor: `hsl(${config.accentHue} / 0.08)`,
              color: `hsl(${config.accentForeground})`,
            }}
          >
            {config.shortLabel}
          </div>
          <div>
            <h1 className="text-base font-bold text-foreground tracking-tight">{config.label} — Operations</h1>
            <p className="text-[11px] text-muted-foreground">
              {role === 'soc_l1' ? 'Alert queue, ticket management, and escalation workspace.' :
               role === 'soc_l2' ? 'Investigation console, timeline analysis, and evidence validation.' :
               'SOC health metrics, SLA trends, and strategic oversight.'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {panels.map((panel, i) => (
          <div key={i} className="rounded-lg border border-border/30 bg-card/30 p-5 hover:border-border/50 transition-colors">
            <h3 className="text-sm font-semibold text-foreground tracking-tight mb-1">{panel.title}</h3>
            <p className="text-[11px] text-muted-foreground mb-3">{panel.desc}</p>
            <div className="space-y-1">
              {panel.metrics.map((m, j) => (
                <div key={j} className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-muted/10 text-xs text-foreground/80 font-mono border border-border/10">
                  <span
                    className="w-1 h-1 rounded-full flex-shrink-0"
                    style={{ backgroundColor: `hsl(${config.accentHue} / 0.6)` }}
                  />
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
