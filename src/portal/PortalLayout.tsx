// ============================================================================
// PORTAL LAYOUT — Elite command-center shell with role-specific navigation
// ============================================================================

import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { LogOut, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { PORTAL_CONFIGS, type SOCRole } from './types';
import { PORTAL_NAV } from './navigation';

interface PortalLayoutProps {
  role: SOCRole;
}

export const PortalLayout = ({ role }: PortalLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const config = PORTAL_CONFIGS[role];
  const navItems = PORTAL_NAV[role];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/90 backdrop-blur-xl">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            {/* Left — Brand + Tier */}
            <div className="flex items-center gap-3">
              <Link to={config.basePath} className="flex items-center gap-2.5 group">
                <div className="w-8 h-8 rounded-md flex items-center justify-center border border-border/60 bg-muted/30 group-hover:border-primary/40 transition-colors">
                  <span className="text-[10px] font-bold font-mono tracking-tight" style={{ color: `hsl(${config.accentForeground})` }}>
                    SX
                  </span>
                </div>
                <span className="hidden sm:block text-xs font-semibold text-foreground/80 tracking-wide uppercase">
                  ShadowXLab
                </span>
              </Link>

              <ChevronRight className="w-3 h-3 text-muted-foreground/40" />

              <div
                className="flex items-center gap-2 px-2.5 py-1 rounded-md border text-[10px] font-bold font-mono uppercase tracking-widest"
                style={{
                  borderColor: `hsl(${config.accentHue} / 0.3)`,
                  backgroundColor: `hsl(${config.accentHue} / 0.08)`,
                  color: `hsl(${config.accentForeground})`,
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: `hsl(${config.accentHue})` }}
                />
                {config.tier}
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'px-3 py-1.5 rounded-md text-[11px] font-medium tracking-wide transition-all duration-150',
                      isActive
                        ? 'text-foreground bg-muted/60'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
                    )}
                    style={isActive ? { borderBottom: `2px solid hsl(${config.accentHue})` } : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right side */}
            <div className="hidden lg:flex items-center gap-2">
              {isAdmin && (
                <Link
                  to="/admin"
                  className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400/80 border border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/10 transition-colors"
                >
                  Admin
                </Link>
              )}
              <Link to="/profile">
                <Button variant="ghost" size="sm" className="text-[11px] text-muted-foreground hover:text-foreground h-7 px-2">
                  Profile
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-destructive h-7 w-7 p-0"
                onClick={async () => {
                  await supabase.auth.signOut();
                  navigate('/');
                }}
              >
                <LogOut className="w-3.5 h-3.5" />
              </Button>
            </div>

            {/* Mobile Tier Badge */}
            <div className="flex lg:hidden items-center gap-2">
              <span
                className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-widest"
                style={{
                  backgroundColor: `hsl(${config.accentHue} / 0.1)`,
                  color: `hsl(${config.accentForeground})`,
                }}
              >
                {config.tier}
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="lg:hidden border-t border-border/20 overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-0.5 px-3 py-1.5 min-w-max">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'px-3 py-1.5 rounded text-[10px] font-medium whitespace-nowrap transition-colors',
                    isActive
                      ? 'text-foreground bg-muted/50'
                      : 'text-muted-foreground'
                  )}
                  style={isActive ? { borderBottom: `1.5px solid hsl(${config.accentHue})` } : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 pt-[6.5rem] lg:pt-14 pb-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/20 py-3">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <p className="text-[10px] text-muted-foreground/60 font-mono tracking-wider">
            SHADOWXLAB · {config.label}
          </p>
          <span
            className="text-[9px] font-mono font-bold tracking-widest"
            style={{ color: `hsl(${config.accentHue} / 0.5)` }}
          >
            {config.tier}
          </span>
        </div>
      </footer>
    </div>
  );
};
