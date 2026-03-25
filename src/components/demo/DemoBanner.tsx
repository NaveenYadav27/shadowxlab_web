// ============================================================================
// DemoBanner — Persistent top banner showing demo countdown + CTAs
// Only visible for unauthenticated demo users.
// ============================================================================

import { useDemoAccess } from './DemoAccessProvider';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Clock, LogIn, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export const DemoBanner = () => {
  const { isDemoMode, demoExpired, demoTimeLeft, demoProgress } = useDemoAccess();

  if (!isDemoMode) return null;

  const minutes = Math.floor(demoTimeLeft / 60000);
  const seconds = Math.floor((demoTimeLeft % 60000) / 1000);
  const timeStr = `${minutes}:${seconds.toString().padStart(2, '0')}`;
  const isLow = demoTimeLeft < 2 * 60 * 1000; // < 2 min

  if (demoExpired) return null; // DemoExpiredGate handles this

  return (
    <div className={cn(
      "sticky top-0 z-[60] flex items-center justify-between px-4 py-1.5 text-xs border-b transition-colors",
      isLow
        ? "bg-destructive/10 border-destructive/20 text-destructive"
        : "bg-primary/5 border-primary/15 text-primary"
    )}>
      <div className="flex items-center gap-2">
        <Zap className="w-3.5 h-3.5" />
        <span className="font-semibold">Demo Mode</span>
        <span className="text-muted-foreground">— Full platform access</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <Clock className={cn("w-3.5 h-3.5", isLow && "animate-pulse")} />
          <span className="font-mono font-semibold tabular-nums">{timeStr}</span>
          <span className="text-muted-foreground">remaining</span>
        </div>

        {/* Progress bar */}
        <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden hidden sm:block">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-1000",
              isLow ? "bg-destructive" : "bg-primary"
            )}
            style={{ width: `${100 - demoProgress}%` }}
          />
        </div>

        <div className="flex items-center gap-1.5">
          <Link to="/signin">
            <Button size="sm" variant="outline" className="h-6 text-[11px] gap-1 px-2">
              <LogIn className="w-3 h-3" />
              Sign In
            </Button>
          </Link>
          <Link to="/bootcamp">
            <Button size="sm" className="h-6 text-[11px] gap-1 px-2">
              Get Full Access
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
