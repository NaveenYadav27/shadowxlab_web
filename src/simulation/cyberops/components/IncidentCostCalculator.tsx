// Incident Cost Calculator — interactive breach cost estimator using IBM/Ponemon India benchmarks
// All figures in Indian Rupees (₹)

import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { BadgeIndianRupee, Calculator, TrendingUp, AlertTriangle } from 'lucide-react';

interface CostCalculatorProps {
  severity: 'critical' | 'high' | 'medium' | 'low';
  affectedAssets: string[];
}

const SECTOR_MULTIPLIERS: Record<string, number> = {
  'BFSI (Banking/Finance)': 1.8,
  'Healthcare': 1.6,
  'Technology': 1.3,
  'Manufacturing': 1.1,
  'Retail/E-commerce': 1.2,
  'Government/PSU': 0.9,
  'Education': 0.7,
};

const SEVERITY_BASE: Record<string, number> = {
  critical: 50,
  high: 25,
  medium: 10,
  low: 3,
};

export const IncidentCostCalculator = ({ severity, affectedAssets }: CostCalculatorProps) => {
  const [recordsExposed, setRecordsExposed] = useState(1000);
  const [downtimeHours, setDowntimeHours] = useState(8);
  const [sector, setSector] = useState('Technology');
  const [employeeCount, setEmployeeCount] = useState(500);

  const costs = useMemo(() => {
    const sectorMult = SECTOR_MULTIPLIERS[sector] || 1;
    const sevBase = SEVERITY_BASE[severity] || 10;
    const perRecordCost = 6500 * sectorMult; // ₹6,500 avg per record (IBM India 2024)
    const detectionCost = sevBase * 1.2 * sectorMult; // in lakhs
    const containmentCost = sevBase * 1.8 * sectorMult;
    const notificationCost = Math.ceil(recordsExposed / 1000) * 2.5 * sectorMult;
    const lostBusinessCost = downtimeHours * (employeeCount * 250 / 100000) * sectorMult; // productivity loss in lakhs
    const regulatoryPenalty = severity === 'critical' ? 250 * sectorMult : severity === 'high' ? 50 * sectorMult : 10;
    const reputationCost = sevBase * 3 * sectorMult;
    const totalPerRecord = recordsExposed * perRecordCost / 100000;

    return {
      perRecordCost,
      detection: Math.round(detectionCost * 10) / 10,
      containment: Math.round(containmentCost * 10) / 10,
      notification: Math.round(notificationCost * 10) / 10,
      lostBusiness: Math.round(lostBusinessCost * 10) / 10,
      regulatory: Math.round(regulatoryPenalty * 10) / 10,
      reputation: Math.round(reputationCost * 10) / 10,
      totalPerRecord: Math.round(totalPerRecord * 10) / 10,
      total: Math.round((detectionCost + containmentCost + notificationCost + lostBusinessCost + regulatoryPenalty + reputationCost + totalPerRecord) * 10) / 10,
    };
  }, [recordsExposed, downtimeHours, sector, employeeCount, severity]);

  return (
    <div className="space-y-3">
      {/* Inputs */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[8px] text-muted-foreground block mb-0.5">Records Exposed</label>
          <input
            type="number" min={0} value={recordsExposed}
            onChange={e => setRecordsExposed(Number(e.target.value))}
            className="w-full h-6 px-2 text-[10px] font-mono bg-secondary/20 border border-border/30 rounded text-foreground"
          />
        </div>
        <div>
          <label className="text-[8px] text-muted-foreground block mb-0.5">Downtime (hours)</label>
          <input
            type="number" min={0} value={downtimeHours}
            onChange={e => setDowntimeHours(Number(e.target.value))}
            className="w-full h-6 px-2 text-[10px] font-mono bg-secondary/20 border border-border/30 rounded text-foreground"
          />
        </div>
        <div>
          <label className="text-[8px] text-muted-foreground block mb-0.5">Industry Sector</label>
          <select
            value={sector} onChange={e => setSector(e.target.value)}
            className="w-full h-6 px-1 text-[10px] bg-secondary/20 border border-border/30 rounded text-foreground"
          >
            {Object.keys(SECTOR_MULTIPLIERS).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="text-[8px] text-muted-foreground block mb-0.5">Employee Count</label>
          <input
            type="number" min={1} value={employeeCount}
            onChange={e => setEmployeeCount(Number(e.target.value))}
            className="w-full h-6 px-2 text-[10px] font-mono bg-secondary/20 border border-border/30 rounded text-foreground"
          />
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="rounded border border-border/20 overflow-hidden">
        <table className="w-full text-[9px]">
          <thead>
            <tr className="bg-secondary/20">
              <th className="text-left px-2 py-1 font-medium text-muted-foreground">Cost Category</th>
              <th className="text-right px-2 py-1 font-medium text-muted-foreground">₹ (Lakhs)</th>
              <th className="text-left px-2 py-1 font-medium text-muted-foreground">Benchmark</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/10">
            {[
              { cat: 'Detection & Escalation', val: costs.detection, bench: 'MTTD-driven, SIEM/EDR cost' },
              { cat: 'Containment & Recovery', val: costs.containment, bench: 'IR team, forensics, remediation' },
              { cat: 'Notification', val: costs.notification, bench: 'DPDP Act data principal notice' },
              { cat: 'Lost Business', val: costs.lostBusiness, bench: `${downtimeHours}h × ${employeeCount} employees` },
              { cat: 'Data Exposure (per-record)', val: costs.totalPerRecord, bench: `₹${costs.perRecordCost.toLocaleString('en-IN')}/record × ${recordsExposed.toLocaleString('en-IN')}` },
              { cat: 'Regulatory Penalty Risk', val: costs.regulatory, bench: 'DPDP/CERT-In/RBI exposure' },
              { cat: 'Reputation & Brand', val: costs.reputation, bench: 'CLV erosion, NPS impact' },
            ].map(r => (
              <tr key={r.cat} className="hover:bg-secondary/5">
                <td className="px-2 py-1 text-foreground/80">{r.cat}</td>
                <td className="px-2 py-1 text-right font-mono text-warning">₹{r.val}L</td>
                <td className="px-2 py-1 text-muted-foreground">{r.bench}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-destructive/10 font-semibold">
              <td className="px-2 py-1.5 text-foreground">TOTAL ESTIMATED IMPACT</td>
              <td className="px-2 py-1.5 text-right font-mono text-destructive">₹{costs.total}L</td>
              <td className="px-2 py-1.5 text-[8px] text-muted-foreground">IBM Cost of Data Breach India 2024 methodology</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="flex items-center gap-1.5 text-[8px] text-muted-foreground">
        <AlertTriangle className="w-3 h-3 text-warning" />
        Estimates based on IBM/Ponemon India 2024 benchmarks. Actual costs vary significantly by organization maturity, insurance coverage, and regulatory outcome.
      </div>
    </div>
  );
};
