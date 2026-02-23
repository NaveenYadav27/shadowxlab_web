// ============================================================================
// PORTAL LAYOUT — Elite sidebar + minimal header command-center shell
// ============================================================================

import { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { LogOut, Home, ChevronLeft, ChevronRight, Menu, X, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { PORTAL_CONFIGS, type SOCRole } from './types';
import { PORTAL_NAV } from './navigation';
import portalLogo from '@/assets/shadowxlab-logo-x.png';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface PortalLayoutProps {
  role: SOCRole;
}

export const PortalLayout = ({ role }: PortalLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const config = PORTAL_CONFIGS[role];
  const navItems = PORTAL_NAV[role];
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarWidth = collapsed ? 'w-16' : 'w-56';

  const NavContent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className="flex flex-col h-full">
      {/* Logo + Tier */}
      <div className={cn('flex items-center gap-2.5 px-3 py-4 border-b border-border/20', collapsed && !isMobile && 'justify-center px-0')}>
        <Link to={config.basePath} className="flex items-center gap-2 group shrink-0">
          <img src={portalLogo} alt="ShadowXLab" className="w-8 h-8 rounded-md object-cover" />
        </Link>
        {(!collapsed || isMobile) && (
          <div className="flex flex-col min-w-0">
            <span className="text-[11px] font-semibold tracking-wide truncate">
              <span className="text-[hsl(200,90%,70%)]">Shadow</span>
              <span className="text-[hsl(5,85%,65%)]">X</span>
              <span className="text-foreground/70"> Lab</span>
            </span>
            <span
              className="text-[9px] font-mono font-bold tracking-widest uppercase"
              style={{ color: `hsl(${config.accentHue})` }}
            >
              {config.tier}
            </span>
          </div>
        )}
      </div>

      {/* Nav Links */}
      <nav className="flex-1 py-2 px-2 space-y-0.5 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          const link = (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => isMobile && setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-[12px] font-medium transition-all duration-150 group relative',
                isActive
                  ? 'text-foreground bg-muted/60'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
              )}
              style={isActive ? { boxShadow: `inset 3px 0 0 hsl(${config.accentHue})` } : undefined}
            >
              <Icon className={cn('w-4 h-4 shrink-0', isActive && 'text-foreground')} style={isActive ? { color: `hsl(${config.accentHue})` } : undefined} />
              {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
            </Link>
          );

          if (collapsed && !isMobile) {
            return (
              <Tooltip key={item.path} delayDuration={0}>
                <TooltipTrigger asChild>{link}</TooltipTrigger>
                <TooltipContent side="right" className="text-xs font-medium">
                  {item.label}
                  <p className="text-[10px] text-muted-foreground font-normal">{item.description}</p>
                </TooltipContent>
              </Tooltip>
            );
          }
          return link;
        })}
      </nav>

      {/* Bottom Actions */}
      <div className={cn('border-t border-border/20 p-2 space-y-1', collapsed && !isMobile && 'px-1')}>
        <Link to="/">
          <Button variant="ghost" size="sm" className={cn('w-full justify-start gap-3 text-muted-foreground hover:text-foreground text-[12px] h-9', collapsed && !isMobile && 'justify-center px-0')}>
            <Home className="w-4 h-4 shrink-0" />
            {(!collapsed || isMobile) && 'Home'}
          </Button>
        </Link>
        {user && (
          <>
            <Link to="/profile">
              <Button variant="ghost" size="sm" className={cn('w-full justify-start gap-3 text-muted-foreground hover:text-foreground text-[12px] h-9', collapsed && !isMobile && 'justify-center px-0')}>
                <User className="w-4 h-4 shrink-0" />
                {(!collapsed || isMobile) && 'Profile'}
              </Button>
            </Link>
            {isAdmin && (
              <Link to="/admin">
                <Button variant="ghost" size="sm" className={cn('w-full justify-start gap-3 text-[12px] h-9', collapsed && !isMobile && 'justify-center px-0')} style={{ color: `hsl(var(--portal-gold, 38 80% 55%) / 0.85)` }}>
                  <span className="text-[10px] font-mono font-bold">⚙</span>
                  {(!collapsed || isMobile) && 'Admin'}
                </Button>
              </Link>
            )}
            <Button
              variant="ghost"
              size="sm"
              className={cn('w-full justify-start gap-3 text-muted-foreground hover:text-destructive text-[12px] h-9', collapsed && !isMobile && 'justify-center px-0')}
              onClick={async () => {
                await supabase.auth.signOut();
                navigate('/');
              }}
            >
              <LogOut className="w-4 h-4 shrink-0" />
              {(!collapsed || isMobile) && 'Sign Out'}
            </Button>
          </>
        )}
        {!user && (
          <Link to="/signin">
            <Button variant="outline" size="sm" className="w-full text-[12px] h-9">
              Sign In
            </Button>
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden lg:flex flex-col fixed top-0 left-0 h-screen z-40 border-r border-border/20 backdrop-blur-xl transition-all duration-200',
          sidebarWidth
        )}
        style={{
          background: `linear-gradient(180deg, hsl(var(--background)) 0%, hsl(${config.accentHue} / 0.03) 100%)`,
        }}
      >
        <NavContent />
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed((v) => !v)}
          className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-muted border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors z-50"
        >
          {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
        </button>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 h-12 border-b border-border/30 backdrop-blur-xl flex items-center px-4 gap-3"
        style={{ background: `hsl(var(--background) / 0.95)` }}
      >
        <button onClick={() => setMobileOpen(true)} className="text-muted-foreground hover:text-foreground">
          <Menu className="w-5 h-5" />
        </button>
        <Link to={config.basePath} className="flex items-center gap-2">
          <img src={portalLogo} alt="ShadowXLab" className="w-6 h-6 rounded object-cover" />
          <span className="text-[10px] font-mono font-bold tracking-widest" style={{ color: `hsl(${config.accentHue})` }}>
            {config.tier}
          </span>
        </Link>
        <span className="ml-auto text-[10px] font-medium text-muted-foreground">
          {navItems.find(i => location.pathname === i.path)?.label || config.label}
        </span>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <div className="lg:hidden fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="lg:hidden fixed top-0 left-0 h-full w-64 z-50 border-r border-border/20"
            style={{ background: `hsl(var(--background))` }}
          >
            <div className="flex items-center justify-end p-2">
              <button onClick={() => setMobileOpen(false)} className="text-muted-foreground hover:text-foreground p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <NavContent isMobile />
          </aside>
        </>
      )}

      {/* Content */}
      <main className={cn('flex-1 transition-all duration-200', collapsed ? 'lg:ml-16' : 'lg:ml-56', 'pt-12 lg:pt-0')}>
        <div className="p-4 lg:p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
