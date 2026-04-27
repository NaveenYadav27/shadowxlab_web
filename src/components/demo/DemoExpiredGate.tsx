// ============================================================================
// DemoExpiredGate — Full-screen overlay when demo timer runs out
// ============================================================================

import { useDemoAccess } from './DemoAccessProvider';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Shield, LogIn, GraduationCap, RotateCcw } from 'lucide-react';

export const DemoExpiredGate = () => {
  const { isDemoMode, demoExpired, resetDemo } = useDemoAccess();

  if (!isDemoMode || !demoExpired) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex items-center justify-center">
      <div className="max-w-lg text-center p-10 rounded-2xl border border-border bg-card shadow-2xl">
        <Shield className="w-16 h-16 mx-auto mb-5 text-primary" />
        <h2 className="text-2xl font-bold mb-2">Demo Time Expired</h2>
        <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
          Your 10-minute demo session has ended. You've experienced a glimpse of our
          full cybersecurity training platform — SOC operations, ITSM, GRC, Cyber Range,
          Enterprise Ops, and more.
        </p>

        <div className="grid gap-2 sm:grid-cols-2 mb-4">
          <Link to="/signin" className="block">
            <Button className="w-full gap-2" size="lg">
              <LogIn className="w-4 h-4" />
              Sign In
            </Button>
          </Link>
          <Link to="/register" className="block">
            <Button variant="outline" className="w-full gap-2" size="lg">
              <GraduationCap className="w-4 h-4" />
              Create Account
            </Button>
          </Link>
        </div>

        <button
          onClick={resetDemo}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 mx-auto mt-3"
        >
          <RotateCcw className="w-3 h-3" />
          Restart demo
        </button>
      </div>
    </div>
  );
};
