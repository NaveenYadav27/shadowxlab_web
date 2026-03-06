import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronRight, Copy, Check } from "lucide-react";
import type { LogEntry } from "../socInteractiveData";

const severityColors: Record<string, string> = {
  info: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  warning: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  error: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  critical: 'text-red-400 bg-red-500/10 border-red-500/20',
};

export function LogViewer({ logs, title }: { logs: LogEntry[]; title?: string }) {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const [copied, setCopied] = useState<number | null>(null);

  const handleCopy = (raw: string, idx: number) => {
    navigator.clipboard.writeText(raw);
    setCopied(idx);
    setTimeout(() => setCopied(null), 1500);
  };

  if (!logs.length) return null;

  return (
    <div className="rounded-xl border border-border/50 bg-secondary/20 overflow-hidden">
      {title && (
        <div className="px-4 py-2 border-b border-border/30 bg-secondary/30">
          <span className="text-xs uppercase tracking-wider text-muted-foreground font-mono">{title}</span>
        </div>
      )}
      <div className="divide-y divide-border/20">
        {logs.map((log, idx) => (
          <div key={idx} className="group">
            <button
              onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
              className="w-full text-left px-4 py-2.5 flex items-start gap-3 hover:bg-secondary/30 transition-colors"
            >
              <span className="text-muted-foreground mt-0.5 flex-shrink-0">
                {expandedIdx === idx ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </span>
              <span className="text-[11px] font-mono text-muted-foreground whitespace-nowrap mt-0.5">{log.timestamp.split('T')[1]?.replace('Z', '')}</span>
              <Badge variant="outline" className={`text-[10px] px-1.5 py-0 border ${severityColors[log.severity]}`}>{log.severity}</Badge>
              <span className="text-xs text-muted-foreground font-mono">[{log.source}]</span>
              <span className="text-sm text-foreground/90 leading-tight flex-1">{log.message}</span>
            </button>
            {expandedIdx === idx && (
              <div className="px-4 pb-3 pl-12">
                <div className="relative rounded-lg bg-background/80 border border-border/30 p-3 font-mono text-xs text-muted-foreground whitespace-pre-wrap break-all">
                  <button
                    onClick={() => handleCopy(log.raw, idx)}
                    className="absolute top-2 right-2 p-1 rounded hover:bg-secondary/50 text-muted-foreground"
                  >
                    {copied === idx ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  {log.raw}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
