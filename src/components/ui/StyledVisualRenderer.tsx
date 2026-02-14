// Transforms ASCII-style visual data into styled HTML cards, tables, and flow diagrams
// Replaces monospace <pre> blocks with rich, themed visuals

import React from 'react';
import { cn } from '@/lib/utils';
import { Target, ArrowDown, ArrowRight, Server, Shield, Activity, Database, Network, Monitor, Cloud, Lock, AlertTriangle, Layers } from 'lucide-react';

// ============================================================================
// UTILITY: Parse ASCII table rows into structured data
// ============================================================================
function parseTableRows(items: string[]): { headers: string[]; rows: string[][] } | null {
  const dataLines = items.filter(line => {
    const trimmed = line.trim();
    return trimmed.includes('│') && !trimmed.match(/^[┌┐└┘├┤─┬┴┼]+$/);
  });

  if (dataLines.length < 2) return null;

  const parseLine = (line: string) =>
    line.split('│').map(cell => cell.trim()).filter(cell => cell.length > 0);

  const headers = parseLine(dataLines[0]);
  const rows = dataLines.slice(1).map(parseLine).filter(r => r.length === headers.length);

  if (headers.length === 0 || rows.length === 0) return null;
  return { headers, rows };
}

// ============================================================================
// UTILITY: Detect content type from ASCII items
// ============================================================================
type VisualType = 'table' | 'flow' | 'architecture' | 'tree' | 'generic';

function detectVisualType(items: string[]): VisualType {
  const joined = items.join('\n');
  const tableRowCount = items.filter(l => (l.match(/│/g) || []).length >= 3).length;

  if (tableRowCount >= 3) return 'table';
  if (joined.includes('▼') || joined.includes('▲') || (joined.includes('┬') && joined.includes('┴'))) return 'architecture';
  if (joined.includes('→') && !joined.includes('│')) return 'flow';
  if (joined.includes('├──') || joined.includes('└──')) return 'tree';
  return 'generic';
}

// ============================================================================
// UTILITY: Extract architecture blocks from ASCII
// ============================================================================
interface ArchBlock {
  label: string;
  subtitle?: string;
  level: number;
  icon: React.ElementType;
}

function extractArchBlocks(items: string[]): ArchBlock[] {
  const blocks: ArchBlock[] = [];
  const iconMap: Record<string, React.ElementType> = {
    'SIEM': Database, 'LOG': Database, 'PARSER': Layers, 'COLLECTOR': Database,
    'CORRELATION': Activity, 'ENGINE': Activity, 'OFFENSE': AlertTriangle,
    'ANALYST': Monitor, 'TRIAGE': Monitor, 'EDR': Shield, 'ENDPOINT': Monitor,
    'FIREWALL': Lock, 'CLOUD': Cloud, 'NETWORK': Network, 'SERVER': Server,
    'DNS': Network, 'VPN': Lock, 'PROXY': Network, 'SOAR': Activity,
    'PLAYBOOK': Layers, 'THREAT': AlertTriangle, 'INTEL': Target,
    'PROCESS': Activity, 'MEMORY': Database, 'REGISTRY': Database,
    'ALERT': AlertTriangle, 'CONTAIN': Shield, 'RESPONSE': Shield,
    'QUEUE': Layers, 'RULE': Activity, 'BEHAVIORAL': Activity,
  };

  let level = 0;
  for (const line of items) {
    const trimmed = line.replace(/[┌┐└┘├┤─┬┴│┼▼▲◄►]/g, '').trim();
    if (!trimmed || trimmed.match(/^\s*$/)) continue;
    if (line.includes('┌') && !line.includes('│')) level++;

    // Skip pure border lines
    if (trimmed.length < 3) continue;

    // Extract label from boxed content
    const boxMatch = trimmed.match(/^(.+?)(?:\s{2,}(.+))?$/);
    if (boxMatch) {
      const label = boxMatch[1].trim();
      const subtitle = boxMatch[2]?.trim();

      // Skip if it's just dots or symbols
      if (label.match(/^[●•·\s]+$/) || label.length < 2) continue;

      // Find matching icon
      let icon: React.ElementType = Server;
      for (const [key, ic] of Object.entries(iconMap)) {
        if (label.toUpperCase().includes(key)) { icon = ic; break; }
      }

      blocks.push({ label, subtitle, level: Math.min(level, 4), icon });
    }
  }

  return blocks;
}

// ============================================================================
// STYLED TABLE RENDERER
// ============================================================================
const StyledTable: React.FC<{ headers: string[]; rows: string[][]; accent?: string }> = ({ headers, rows, accent }) => {
  const getStatusColor = (cell: string) => {
    if (cell.includes('🟢') || cell.includes('UP') || cell.includes('GOOD') || cell.includes('good')) return 'text-success';
    if (cell.includes('🔴') || cell.includes('DOWN') || cell.includes('ISOL') || cell.includes('CRITICAL') || cell.includes('critical')) return 'text-destructive';
    if (cell.includes('🟡') || cell.includes('🟠') || cell.includes('WARN') || cell.includes('HIGH') || cell.includes('high')) return 'text-warning';
    if (cell.includes('CRIT')) return 'text-destructive font-bold';
    if (cell.includes('MED')) return 'text-warning';
    if (cell.includes('LOW')) return 'text-info';
    return '';
  };

  return (
    <div className="rounded-lg border border-border/50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-secondary/40 border-b border-border/50">
              {headers.map((h, i) => (
                <th key={i} className={cn("px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground", i === 0 && "pl-4")}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {rows.map((row, ri) => (
              <tr key={ri} className="hover:bg-secondary/20 transition-colors">
                {row.map((cell, ci) => {
                  const statusColor = getStatusColor(cell);
                  return (
                    <td key={ci} className={cn("px-3 py-2.5 text-sm", ci === 0 && "pl-4 font-medium text-foreground", ci !== 0 && "text-muted-foreground", statusColor)}>
                      {cell.replace(/🟢|🔴|🟡|🟠/g, '').trim()}
                      {cell.includes('🟢') && <span className="inline-block w-2 h-2 rounded-full bg-success ml-1.5" />}
                      {cell.includes('🔴') && <span className="inline-block w-2 h-2 rounded-full bg-destructive ml-1.5 animate-pulse" />}
                      {cell.includes('🟡') && <span className="inline-block w-2 h-2 rounded-full bg-warning ml-1.5" />}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ============================================================================
// STYLED ARCHITECTURE FLOW
// ============================================================================
const StyledArchitecture: React.FC<{ blocks: ArchBlock[]; title: string }> = ({ blocks, title }) => {
  if (blocks.length === 0) return null;

  // Group blocks by level for flow visualization
  const levelGroups = blocks.reduce<Record<number, ArchBlock[]>>((acc, block) => {
    (acc[block.level] = acc[block.level] || []).push(block);
    return acc;
  }, {});

  const levels = Object.keys(levelGroups).map(Number).sort((a, b) => a - b);

  return (
    <div className="space-y-3">
      {levels.map((level, li) => (
        <React.Fragment key={level}>
          <div className="flex flex-wrap gap-2 justify-center">
            {levelGroups[level].map((block, bi) => {
              const Icon = block.icon;
              return (
                <div key={bi} className={cn(
                  "flex items-center gap-2.5 px-4 py-3 rounded-xl border transition-all",
                  "bg-card/60 border-border/50 hover:border-primary/40 hover:bg-primary/5",
                  level <= 1 && "border-primary/30 bg-primary/5",
                )}>
                  <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                    level <= 1 ? "bg-primary/20" : "bg-secondary/50"
                  )}>
                    <Icon className={cn("w-4 h-4", level <= 1 ? "text-primary" : "text-muted-foreground")} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-foreground leading-tight truncate">{block.label}</div>
                    {block.subtitle && <div className="text-[11px] text-muted-foreground truncate">{block.subtitle}</div>}
                  </div>
                </div>
              );
            })}
          </div>
          {li < levels.length - 1 && (
            <div className="flex justify-center">
              <ArrowDown className="w-5 h-5 text-primary/50" />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// ============================================================================
// STYLED FLOW RENDERER (for → separated flows)
// ============================================================================
const StyledFlow: React.FC<{ items: string[] }> = ({ items }) => {
  const steps = items.flatMap(item =>
    item.split('→').map(s => s.trim()).filter(s => s.length > 0)
  );

  if (steps.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <div className="px-3 py-2 rounded-lg bg-secondary/40 border border-border/50 text-sm font-medium text-foreground whitespace-nowrap">
            {step}
          </div>
          {i < steps.length - 1 && (
            <ArrowRight className="w-4 h-4 text-primary/50 shrink-0" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// ============================================================================
// STYLED TREE RENDERER
// ============================================================================
const StyledTree: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="space-y-1.5">
    {items.map((item, i) => {
      const depth = (item.match(/^[\s│]*/) || [''])[0].length / 2;
      const cleaned = item.replace(/[├└─│┌┐┘┤┬┴┼]/g, '').trim();
      if (!cleaned) return null;
      const isLeaf = item.includes('└') || item.includes('├');

      return (
        <div key={i} className={cn("flex items-center gap-2 text-sm", !isLeaf && depth === 0 && "font-semibold text-foreground")} style={{ paddingLeft: `${depth * 16}px` }}>
          {isLeaf && <div className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />}
          {!isLeaf && depth === 0 && <Layers className="w-3.5 h-3.5 text-primary shrink-0" />}
          <span className={isLeaf ? "text-muted-foreground" : ""}>{cleaned}</span>
        </div>
      );
    })}
  </div>
);

// ============================================================================
// STYLED GENERIC (card-based fallback)
// ============================================================================
const StyledGeneric: React.FC<{ items: string[] }> = ({ items }) => {
  const cleaned = items
    .map(item => item.replace(/[┌┐└┘├┤─┬┴│┼]/g, '').trim())
    .filter(item => item.length > 0);

  return (
    <div className="space-y-2">
      {cleaned.map((item, i) => {
        const isBullet = item.startsWith('●') || item.startsWith('•') || item.startsWith('-');
        const isHeader = item === item.toUpperCase() && item.length > 3 && !item.includes(':');
        const hasCount = item.match(/:\s*\d/);

        if (isHeader) {
          return (
            <div key={i} className="text-xs font-bold text-primary uppercase tracking-wider pt-2 first:pt-0">{item}</div>
          );
        }

        if (hasCount) {
          const [label, value] = item.split(/:\s*/);
          return (
            <div key={i} className="flex items-center justify-between px-3 py-2 rounded-lg bg-secondary/30 border border-border/30">
              <span className="text-sm text-muted-foreground">{label?.replace(/[●•-]\s*/, '')}</span>
              <span className={cn("text-sm font-bold font-mono",
                item.includes('Critical') ? 'text-destructive' :
                item.includes('High') ? 'text-warning' : 'text-foreground'
              )}>{value}</span>
            </div>
          );
        }

        return (
          <div key={i} className={cn("text-sm leading-relaxed",
            isBullet ? "text-muted-foreground flex items-start gap-2 pl-1" : "text-foreground"
          )}>
            {isBullet && <span className="text-primary mt-0.5">•</span>}
            <span>{item.replace(/^[●•-]\s*/, '')}</span>
          </div>
        );
      })}
    </div>
  );
};

// ============================================================================
// NETWORK TOPOLOGY VISUAL (replaces NOC ASCII art)
// ============================================================================
interface NetworkNode {
  name: string;
  model?: string;
  details?: string;
  ip?: string;
}

interface TopologyTier {
  label: string;
  nodes: NetworkNode[];
  color: string;
}

export const StyledNetworkTopology: React.FC<{ className?: string }> = ({ className }) => {
  const tiers: TopologyTier[] = [
    {
      label: 'INTERNET / ISP',
      color: 'border-destructive/30 bg-destructive/5',
      nodes: [{ name: 'ISP-EDGE-01', model: 'Edge Router', ip: '203.0.113.1' }]
    },
    {
      label: 'HEADQUARTERS',
      color: 'border-primary/30 bg-primary/5',
      nodes: [
        { name: 'HQ-CORE-RTR', model: 'ISR 4331', details: 'DHCP/NTP' },
        { name: 'HQ-L3-DIST', model: 'Cat 9300', details: 'VLANs 10-99' },
        { name: 'HQ-ACC-SW', model: 'Cat 9200', details: 'PortSec' },
        { name: 'HQ-FW', model: 'ASA 5525', details: 'ACLs' },
      ]
    },
    {
      label: 'BRANCH OFFICES & CLOUD',
      color: 'border-info/30 bg-info/5',
      nodes: [
        { name: 'Branch 1', model: 'ISR 1111', details: '30 users', ip: '10.20.10.0/24' },
        { name: 'Branch 2', model: 'ISR 1111', details: '25 users', ip: '10.30.10.0/24' },
        { name: 'Branch 3', model: 'ISR 1100', details: '15 users', ip: '10.40.10.0/24' },
        { name: 'Azure Cloud', model: 'S2S VPN', details: 'vWAN Hub' },
      ]
    }
  ];

  return (
    <div className={cn("space-y-3", className)}>
      <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Your Network — ShadowX Corp Enterprise</h3>
      {tiers.map((tier, ti) => (
        <React.Fragment key={ti}>
          <div className={cn("rounded-xl border p-4", tier.color)}>
            <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-3">{tier.label}</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {tier.nodes.map((node, ni) => (
                <div key={ni} className="px-3 py-2.5 rounded-lg bg-background/60 border border-border/40 hover:border-primary/40 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-success" />
                    <span className="text-xs font-bold text-foreground">{node.name}</span>
                  </div>
                  {node.model && <div className="text-[10px] text-muted-foreground">{node.model}</div>}
                  {node.details && <div className="text-[10px] text-primary/70">{node.details}</div>}
                  {node.ip && <div className="text-[10px] font-mono text-muted-foreground/70">{node.ip}</div>}
                </div>
              ))}
            </div>
          </div>
          {ti < tiers.length - 1 && (
            <div className="flex justify-center">
              <div className="flex flex-col items-center gap-0.5">
                <div className="w-px h-3 bg-primary/30" />
                <Network className="w-3.5 h-3.5 text-primary/50" />
                <div className="w-px h-3 bg-primary/30" />
              </div>
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// ============================================================================
// MAIN EXPORT: StyledVisualRenderer
// ============================================================================
interface StyledVisualRendererProps {
  items: string[];
  title: string;
  accent?: string;
  className?: string;
}

export const StyledVisualRenderer: React.FC<StyledVisualRendererProps> = ({ items, title, accent, className }) => {
  const visualType = detectVisualType(items);

  // Try table parsing first
  if (visualType === 'table') {
    const parsed = parseTableRows(items);
    if (parsed) {
      return (
        <div className={cn("space-y-3", className)}>
          <h4 className={cn("text-sm font-semibold flex items-center gap-2", accent || "text-primary")}>
            <Target className="w-4 h-4" />
            {title}
          </h4>
          <StyledTable headers={parsed.headers} rows={parsed.rows} accent={accent} />
        </div>
      );
    }
  }

  // Architecture / flow diagrams
  if (visualType === 'architecture') {
    const blocks = extractArchBlocks(items);
    if (blocks.length >= 2) {
      return (
        <div className={cn("space-y-3", className)}>
          <h4 className={cn("text-sm font-semibold flex items-center gap-2", accent || "text-primary")}>
            <Layers className="w-4 h-4" />
            {title}
          </h4>
          <StyledArchitecture blocks={blocks} title={title} />
        </div>
      );
    }
  }

  // Simple flow
  if (visualType === 'flow') {
    return (
      <div className={cn("space-y-3", className)}>
        <h4 className={cn("text-sm font-semibold flex items-center gap-2", accent || "text-primary")}>
          <ArrowRight className="w-4 h-4" />
          {title}
        </h4>
        <StyledFlow items={items} />
      </div>
    );
  }

  // Tree
  if (visualType === 'tree') {
    return (
      <div className={cn("space-y-3", className)}>
        <h4 className={cn("text-sm font-semibold flex items-center gap-2", accent || "text-primary")}>
          <Layers className="w-4 h-4" />
          {title}
        </h4>
        <StyledTree items={items} />
      </div>
    );
  }

  // Generic fallback - styled cards instead of monospace
  return (
    <div className={cn("space-y-3", className)}>
      <h4 className={cn("text-sm font-semibold flex items-center gap-2", accent || "text-primary")}>
        <Target className="w-4 h-4" />
        {title}
      </h4>
      <StyledGeneric items={items} />
    </div>
  );
};

// ============================================================================
// ARCHITECTURE VISUAL FOR SOC TOOLS (replaces ASCII in SOCToolWorkspace)
// ============================================================================
export const StyledArchitectureFromAscii: React.FC<{ asciiText: string; className?: string }> = ({ asciiText, className }) => {
  const lines = asciiText.split('\n').filter(l => l.trim());
  const blocks = extractArchBlocks(lines);

  if (blocks.length < 2) {
    // Fallback: render as styled generic
    return <StyledGeneric items={lines} />;
  }

  return (
    <div className={cn("p-4 rounded-xl bg-card/30 border border-border/50", className)}>
      <StyledArchitecture blocks={blocks} title="" />
    </div>
  );
};

export default StyledVisualRenderer;
