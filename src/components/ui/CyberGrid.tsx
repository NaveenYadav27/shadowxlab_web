import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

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

// Animated floating particles
export const FloatingParticles = ({ className, count = 20 }: { className?: string; count?: number }) => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; duration: number; delay: number }>>([]);

  useEffect(() => {
    const generated = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 10,
    }));
    setParticles(generated);
  }, [count]);

  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-primary/30"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animation: `float-particle ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
};

// Animated hexagon grid
export const HexagonGrid = ({ className }: { className?: string }) => {
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none opacity-10", className)}>
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hexagons" width="50" height="43.4" patternUnits="userSpaceOnUse" patternTransform="scale(2)">
            <polygon 
              points="25,0 50,12.5 50,37.5 25,50 0,37.5 0,12.5" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="0.5"
              className="text-primary"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hexagons)" />
      </svg>
    </div>
  );
};

// Animated data streams
export const DataStreams = ({ className }: { className?: string }) => {
  const streams = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    left: `${10 + i * 12}%`,
    delay: i * 0.5,
    duration: 3 + Math.random() * 2,
  }));

  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {streams.map((stream) => (
        <div
          key={stream.id}
          className="absolute w-px h-32 bg-gradient-to-b from-transparent via-primary/50 to-transparent"
          style={{
            left: stream.left,
            animation: `data-stream ${stream.duration}s linear ${stream.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
};

// Pulsing radar effect
export const RadarPulse = ({ className }: { className?: string }) => {
  return (
    <div className={cn("absolute pointer-events-none", className)}>
      <div className="relative w-96 h-96">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-full border border-primary/20"
            style={{
              animation: `radar-pulse 4s ease-out ${i * 1.3}s infinite`,
            }}
          />
        ))}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        </div>
      </div>
    </div>
  );
};

// Circuit lines decoration
export const CircuitLines = ({ className }: { className?: string }) => {
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none opacity-20", className)}>
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="circuit-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Horizontal lines */}
        <line x1="0" y1="20%" x2="30%" y2="20%" stroke="url(#circuit-gradient)" strokeWidth="1" />
        <line x1="70%" y1="20%" x2="100%" y2="20%" stroke="url(#circuit-gradient)" strokeWidth="1" />
        <line x1="0" y1="80%" x2="40%" y2="80%" stroke="url(#circuit-gradient)" strokeWidth="1" />
        <line x1="60%" y1="80%" x2="100%" y2="80%" stroke="url(#circuit-gradient)" strokeWidth="1" />
        {/* Vertical lines */}
        <line x1="20%" y1="0" x2="20%" y2="30%" stroke="url(#circuit-gradient)" strokeWidth="1" />
        <line x1="80%" y1="70%" x2="80%" y2="100%" stroke="url(#circuit-gradient)" strokeWidth="1" />
        {/* Connection nodes */}
        <circle cx="30%" cy="20%" r="3" fill="hsl(var(--primary))" opacity="0.5" />
        <circle cx="70%" cy="20%" r="3" fill="hsl(var(--primary))" opacity="0.5" />
        <circle cx="40%" cy="80%" r="3" fill="hsl(var(--primary))" opacity="0.5" />
        <circle cx="60%" cy="80%" r="3" fill="hsl(var(--primary))" opacity="0.5" />
        <circle cx="20%" cy="30%" r="3" fill="hsl(var(--primary))" opacity="0.5" />
        <circle cx="80%" cy="70%" r="3" fill="hsl(var(--primary))" opacity="0.5" />
      </svg>
    </div>
  );
};
