// Reusable Sort & Filter Bar for Curriculum, Labs, and CyberOPS views
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Filter, SortAsc, Shield, Target, Crosshair, BarChart3, X
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export type SortOption = 'default' | 'difficulty-asc' | 'difficulty-desc' | 'progress' | 'mitre' | 'severity-desc' | 'severity-asc' | 'sla';
export type RoleTierFilter = 'all' | 'soc_l1' | 'soc_l2' | 'soc_l3' | 'incident_commander';
export type SeverityFilter = 'all' | 'critical' | 'high' | 'medium' | 'low';
export type MitreTacticFilter = string; // 'all' or specific tactic

export interface FilterState {
  roleTier: RoleTierFilter;
  sort: SortOption;
  severity: SeverityFilter;
  mitreTactic: MitreTacticFilter;
}

const ROLE_OPTIONS: { value: RoleTierFilter; label: string; color: string }[] = [
  { value: 'all', label: 'All Tiers', color: 'text-foreground' },
  { value: 'soc_l1', label: 'L1 — Triage', color: 'text-emerald-400' },
  { value: 'soc_l2', label: 'L2 — Investigation', color: 'text-amber-400' },
  { value: 'soc_l3', label: 'L3 / IR', color: 'text-orange-400' },
  { value: 'incident_commander', label: 'Manager / CISO', color: 'text-red-400' },
];

const SEVERITY_OPTIONS: { value: SeverityFilter; label: string; color: string }[] = [
  { value: 'all', label: 'All Severities', color: 'text-foreground' },
  { value: 'critical', label: 'Critical', color: 'text-destructive' },
  { value: 'high', label: 'High', color: 'text-amber-400' },
  { value: 'medium', label: 'Medium', color: 'text-yellow-500' },
  { value: 'low', label: 'Low', color: 'text-muted-foreground' },
];

const MITRE_TACTICS = [
  'all', 'Initial Access', 'Execution', 'Persistence', 'Privilege Escalation',
  'Defense Evasion', 'Credential Access', 'Lateral Movement', 'Exfiltration',
  'Command and Control', 'Impact',
];

interface SortFilterBarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  showRoleTier?: boolean;
  showSeverity?: boolean;
  showMitre?: boolean;
  showDifficulty?: boolean;
  showProgress?: boolean;
  sortOptions?: { value: SortOption; label: string }[];
  className?: string;
  compact?: boolean;
}

const DEFAULT_SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'default', label: 'Default Order' },
  { value: 'difficulty-asc', label: 'Difficulty: Easy → Hard' },
  { value: 'difficulty-desc', label: 'Difficulty: Hard → Easy' },
  { value: 'progress', label: 'Progress: Incomplete First' },
];

const ALERT_SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'default', label: 'Newest First' },
  { value: 'severity-desc', label: 'Severity: Critical → Low' },
  { value: 'severity-asc', label: 'Severity: Low → Critical' },
  { value: 'sla', label: 'SLA: Urgent First' },
  { value: 'mitre', label: 'MITRE Tactic' },
];

export const SortFilterBar: React.FC<SortFilterBarProps> = ({
  filters,
  onChange,
  showRoleTier = true,
  showSeverity = false,
  showMitre = false,
  showDifficulty = true,
  showProgress = true,
  sortOptions,
  className,
  compact = false,
}) => {
  const activeSorts = sortOptions || DEFAULT_SORT_OPTIONS;
  const hasActiveFilters = filters.roleTier !== 'all' || filters.severity !== 'all' || filters.mitreTactic !== 'all' || filters.sort !== 'default';

  return (
    <div className={cn(
      'flex flex-wrap items-center gap-2 px-3 py-2.5 rounded-lg border border-border/40 bg-card/60 backdrop-blur-sm',
      className
    )}>
      <div className="flex items-center gap-1.5 text-muted-foreground mr-1">
        <Filter className="w-3.5 h-3.5" />
        <span className="text-[10px] font-semibold uppercase tracking-wider">Filters</span>
      </div>

      {/* Role Tier Filter */}
      {showRoleTier && (
        <Select
          value={filters.roleTier}
          onValueChange={(v) => onChange({ ...filters, roleTier: v as RoleTierFilter })}
        >
          <SelectTrigger className={cn("h-7 text-[11px] border-border/50 bg-secondary/30", compact ? "w-[110px]" : "w-[140px]")}>
            <Shield className="w-3 h-3 mr-1 text-primary" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-card border-border z-50">
            {ROLE_OPTIONS.map(opt => (
              <SelectItem key={opt.value} value={opt.value} className="text-xs">
                <span className={opt.color}>{opt.label}</span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {/* Severity Filter */}
      {showSeverity && (
        <Select
          value={filters.severity}
          onValueChange={(v) => onChange({ ...filters, severity: v as SeverityFilter })}
        >
          <SelectTrigger className={cn("h-7 text-[11px] border-border/50 bg-secondary/30", compact ? "w-[110px]" : "w-[130px]")}>
            <Target className="w-3 h-3 mr-1 text-destructive" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-card border-border z-50">
            {SEVERITY_OPTIONS.map(opt => (
              <SelectItem key={opt.value} value={opt.value} className="text-xs">
                <span className={opt.color}>{opt.label}</span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {/* MITRE Tactic Filter */}
      {showMitre && (
        <Select
          value={filters.mitreTactic}
          onValueChange={(v) => onChange({ ...filters, mitreTactic: v })}
        >
          <SelectTrigger className={cn("h-7 text-[11px] border-border/50 bg-secondary/30", compact ? "w-[120px]" : "w-[160px]")}>
            <Crosshair className="w-3 h-3 mr-1 text-amber-400" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-card border-border z-50 max-h-[240px]">
            {MITRE_TACTICS.map(tactic => (
              <SelectItem key={tactic} value={tactic} className="text-xs">
                {tactic === 'all' ? 'All MITRE Tactics' : tactic}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {/* Sort */}
      <Select
        value={filters.sort}
        onValueChange={(v) => onChange({ ...filters, sort: v as SortOption })}
      >
        <SelectTrigger className={cn("h-7 text-[11px] border-border/50 bg-secondary/30", compact ? "w-[130px]" : "w-[170px]")}>
          <SortAsc className="w-3 h-3 mr-1 text-primary" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-card border-border z-50">
          {activeSorts.map(opt => (
            <SelectItem key={opt.value} value={opt.value} className="text-xs">
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Active filter count + clear */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-[10px] text-muted-foreground hover:text-foreground"
          onClick={() => onChange({ roleTier: 'all', sort: 'default', severity: 'all', mitreTactic: 'all' })}
        >
          <X className="w-3 h-3 mr-1" />
          Clear
        </Button>
      )}
    </div>
  );
};

export { ALERT_SORT_OPTIONS };
