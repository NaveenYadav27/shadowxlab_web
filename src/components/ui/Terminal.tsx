import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface TerminalProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export const Terminal = forwardRef<HTMLDivElement, TerminalProps>(
  ({ title = "terminal", children, className }, ref) => {
    return (
      <div ref={ref} className={cn("terminal overflow-hidden", className)}>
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
  }
);
Terminal.displayName = "Terminal";

interface TerminalLineProps {
  prompt?: string;
  command?: string;
  output?: string;
  typing?: boolean;
}

export const TerminalLine = forwardRef<HTMLDivElement, TerminalLineProps>(
  ({ prompt = "$", command, output, typing = false }, ref) => {
    return (
      <div ref={ref} className="font-mono text-sm">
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
  }
);
TerminalLine.displayName = "TerminalLine";