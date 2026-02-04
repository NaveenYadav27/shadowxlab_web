import { cn } from "@/lib/utils";

interface CyberGridProps {
  className?: string;
  dense?: boolean;
  animated?: boolean;
  children?: React.ReactNode;
}

export const CyberGrid = ({ className, dense = false, animated = false, children }: CyberGridProps) => {
  return (
    <div className={cn(
      "relative",
      dense ? "cyber-grid-dense" : "cyber-grid",
      animated && "scan-line",
      className
    )}>
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-primary/30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-20 h-20 border-r-2 border-t-2 border-primary/30 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-20 h-20 border-l-2 border-b-2 border-primary/30 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-primary/30 pointer-events-none" />
      {children}
    </div>
  );
};

export const DataLine = ({ className }: { className?: string }) => (
  <div className={cn("h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent", className)} />
);

export const GlowOrb = ({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) => {
  const sizes = {
    sm: "w-32 h-32",
    md: "w-64 h-64",
    lg: "w-96 h-96"
  };
  
  return (
    <div className={cn(
      "absolute rounded-full blur-3xl opacity-20 animate-glow-pulse",
      "bg-gradient-radial from-primary via-primary/50 to-transparent",
      sizes[size],
      className
    )} />
  );
};
