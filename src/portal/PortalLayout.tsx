// ============================================================================
// PORTAL LAYOUT — Role-isolated shell with role-specific navigation
// ============================================================================

import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { LogOut, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import shadowxlabLogo from '@/assets/shadowxlab-logo-full.jpg';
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
      {/* Header — Role-branded */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo + Role Badge */}
            <div className="flex items-center gap-3">
              <Link to={config.basePath} className="flex items-center gap-2 group">
                <img
                  src={shadowxlabLogo}
                  alt="SHADOWXLAB"
                  className="h-10 md:h-12 w-auto object-contain"
                />
              </Link>
              <span className={cn(
                'flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border',
                config.bgColor, config.color, config.borderColor
              )}>
                <Shield className="w-3.5 h-3.5" />
                {config.shortLabel}
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'px-3 xl:px-4 py-2 rounded-md text-xs font-medium transition-all duration-200',
                    location.pathname === item.path
                      ? cn('bg-primary/10', config.color)
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  )}
                >
                  <span className="mr-1">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right side */}
            <div className="hidden lg:flex items-center gap-3">
              {isAdmin && (
                <Link
                  to="/admin"
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30"
                >
                  Admin
                </Link>
              )}
              <Link to="/profile">
                <Button variant="outline" size="sm" className="border-border/50 text-muted-foreground hover:text-foreground">
                  Profile
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-destructive"
                onClick={async () => {
                  await supabase.auth.signOut();
                  navigate('/');
                }}
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>

            {/* Mobile Nav */}
            <div className="flex lg:hidden items-center gap-2">
              <span className={cn('px-2 py-0.5 rounded text-[10px] font-bold', config.bgColor, config.color)}>
                {config.shortLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Nav Bar */}
        <div className="lg:hidden border-t border-border/30 overflow-x-auto">
          <div className="flex items-center gap-1 px-2 py-1.5 min-w-max">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'px-3 py-1.5 rounded text-[11px] font-medium whitespace-nowrap transition-colors',
                  location.pathname === item.path
                    ? cn('bg-primary/10', config.color)
                    : 'text-muted-foreground'
                )}
              >
                {item.icon} {item.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 pt-[7rem] lg:pt-16 pb-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/30 py-4">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs text-muted-foreground">
            ShadowXLab — {config.label} Portal
          </p>
        </div>
      </footer>
    </div>
  );
};
