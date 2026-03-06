import { useState } from "react";
import { Terminal as TerminalIcon, Play, ChevronRight } from "lucide-react";

interface TerminalCommand {
  command: string;
  output: string;
}

export function TerminalPanel({ commands }: { commands: TerminalCommand[] }) {
  const [executed, setExecuted] = useState<Set<number>>(new Set());
  const [activeCmd, setActiveCmd] = useState<number | null>(null);

  if (!commands?.length) return null;

  const handleExecute = (idx: number) => {
    setActiveCmd(idx);
    setTimeout(() => {
      setExecuted(prev => new Set([...prev, idx]));
    }, 600);
  };

  return (
    <div className="rounded-xl border border-border/50 overflow-hidden bg-background/90">
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border/30 bg-secondary/40">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-destructive/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
        </div>
        <TerminalIcon className="w-3.5 h-3.5 text-muted-foreground ml-1" />
        <span className="text-xs font-mono text-muted-foreground">analyst@astranova-soc:~</span>
      </div>
      <div className="p-4 space-y-3 font-mono text-sm max-h-[300px] overflow-y-auto">
        {commands.map((cmd, idx) => (
          <div key={idx}>
            {executed.has(idx) ? (
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-primary">$</span>
                  <span className="text-foreground">{cmd.command}</span>
                </div>
                <pre className="text-muted-foreground text-xs pl-4 whitespace-pre-wrap">{cmd.output}</pre>
              </div>
            ) : (
              <button
                onClick={() => handleExecute(idx)}
                className="group flex items-center gap-2 w-full text-left hover:bg-primary/5 rounded px-1 py-0.5 transition-colors"
              >
                <span className="text-primary">$</span>
                <span className={`text-foreground/70 ${activeCmd === idx ? 'animate-pulse' : ''}`}>{cmd.command}</span>
                <Play className="w-3.5 h-3.5 text-primary opacity-0 group-hover:opacity-100 transition-opacity ml-auto flex-shrink-0" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
