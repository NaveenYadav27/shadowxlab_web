import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { format, formatDistanceToNow, parseISO } from 'date-fns';

interface DataTableColumn<T> {
  key: keyof T | string;
  header: string;
  width?: string;
  render?: (item: T) => React.ReactNode;
}

interface DataTableProps<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  onRowClick?: (item: T) => void;
  selectedId?: string;
  getRowId: (item: T) => string;
  getRowVariant?: (item: T) => 'default' | 'critical' | 'warning' | 'info';
  emptyMessage?: string;
}

export function DataTable<T>({ 
  data, 
  columns, 
  onRowClick, 
  selectedId,
  getRowId,
  getRowVariant,
  emptyMessage = "No records found"
}: DataTableProps<T>) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center py-12 text-muted-foreground">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border text-left">
            {columns.map((col) => (
              <th 
                key={String(col.key)} 
                className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                style={{ width: col.width }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item) => {
            const id = getRowId(item);
            const variant = getRowVariant?.(item) || 'default';
            
            return (
              <tr 
                key={id}
                onClick={() => onRowClick?.(item)}
                className={cn(
                  "data-row",
                  onRowClick && "cursor-pointer",
                  selectedId === id && "data-row-selected",
                  variant === 'critical' && "urgency-critical",
                  variant === 'warning' && "urgency-high",
                  variant === 'info' && "urgency-medium"
                )}
              >
                {columns.map((col) => (
                  <td key={String(col.key)} className="px-4 py-3 text-sm">
                    {col.render 
                      ? col.render(item) 
                      : String((item as Record<string, unknown>)[String(col.key)] ?? '-')
                    }
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// Common cell renderers
export function RecordIdCell({ id }: { id: string }) {
  return <span className="record-id">{id}</span>;
}

export function PriorityCell({ priority }: { priority: 1 | 2 | 3 | 4 | 5 }) {
  const variants: Record<number, 'p1' | 'p2' | 'p3' | 'p4'> = {
    1: 'p1',
    2: 'p2',
    3: 'p3',
    4: 'p4',
    5: 'p4',
  };
  return <Badge variant={variants[priority]}>P{priority}</Badge>;
}

export function StateCell({ state, variant }: { state: string; variant?: 'critical' | 'warning' | 'success' | 'info' | 'muted' }) {
  return <Badge variant={variant || 'muted'}>{state.replace(/_/g, ' ')}</Badge>;
}

export function SlaCell({ dueAt, breached }: { dueAt?: string; breached?: boolean }) {
  if (!dueAt) return <span className="text-muted-foreground">—</span>;
  
  const due = parseISO(dueAt);
  const isOverdue = breached || due < new Date();
  
  return (
    <span className={cn(
      "sla-counter text-sm",
      isOverdue ? "sla-counter-critical" : "text-muted-foreground"
    )}>
      {isOverdue ? 'BREACHED' : formatDistanceToNow(due, { addSuffix: true })}
    </span>
  );
}

export function DateCell({ date, showRelative = true }: { date: string; showRelative?: boolean }) {
  const parsed = parseISO(date);
  return (
    <div className="flex flex-col">
      <span className="text-sm">{format(parsed, 'MMM d, yyyy')}</span>
      {showRelative && (
        <span className="text-xs text-muted-foreground">
          {formatDistanceToNow(parsed, { addSuffix: true })}
        </span>
      )}
    </div>
  );
}
