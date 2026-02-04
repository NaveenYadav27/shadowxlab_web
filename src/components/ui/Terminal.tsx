import { cn } from "@/lib/utils";

interface TerminalProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export const Terminal = ({ title = "terminal", children, className }: TerminalProps) => {
  return (
    <div className={cn("terminal overflow-hidden", className)}>
      <div className="terminal-header">
        <div className="terminal-dot bg-destructive" />
        <div className="terminal-dot bg-warning" />
        <div className="terminal-dot bg-success" />
        <span className="ml-2 text-xs text-muted-foreground font-mono">{title}</span>
      </div>
      <div className="p-4">
        {children}
      </div>
    </div>
  );
};

export const TerminalLine = ({ 
  prompt = "$", 
  command, 
  output,
  typing = false 
}: { 
  prompt?: string; 
  command?: string; 
  output?: string;
  typing?: boolean;
}) => {
  return (
    <div className="font-mono text-sm">
      {command && (
        <div className="flex items-center gap-2">
          <span className="text-primary">{prompt}</span>
          <span className={cn("text-foreground", typing && "typing-cursor")}>{command}</span>
        </div>
      )}
      {output && (
        <div className="text-muted-foreground mt-1 pl-4">{output}</div>
      )}
    </div>
  );
};
