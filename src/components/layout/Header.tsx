import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { LogOut, Menu, ShieldCheck, ChevronDown, Shield } from "lucide-react";
import shadowxlabLogo from "@/assets/shadowxlab-logo-full.jpg";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useAnalystRole } from "@/hooks/useAnalystRole";
import { supabase } from "@/integrations/supabase/client";
import { MobileNavDrawer } from "@/components/mobile/MobileNavDrawer";

const publicNavItems = [
  { label: "Platform", path: "/platform-overview" },
  { label: "Curriculum", path: "/curriculum" },
  { label: "Enterprise", path: "/enterprise" },
  { label: "Academic", path: "/academic" },
  { label: "Bootcamp", path: "/bootcamp" },
  { label: "Free Intro", path: "/free-intro" },
];

const primaryAuthNavItems = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Curriculum", path: "/curriculum" },
  { label: "SOC Curriculum", path: "/soc-curriculum" },
  { label: "Labs", path: "/labs" },
  { label: "CyberOPS", path: "/cyberops" },
  { label: "Assessment", path: "/assessment" },
  { label: "Support", path: "/support" },
];

const secondaryAuthNavItems = [
  { label: "Cyber Range", path: "/cyber-range" },
  { label: "Tool Explorer", path: "/tool-explorer" },
  { label: "Tool Modules", path: "/tool-modules" },
  { label: "SOC Tools", path: "/soc-tools" },
  { label: "Enterprise Sim", path: "/enterprise-sim" },
  { label: "Mentor Guide", path: "/mentor-guide" },
  { label: "Mentor", path: "/mentor" },
  { label: "Live Labs", path: "/live-labs" },
];

// Extra pages visible ONLY to root super-admins / admins
const adminExtraNavItems = [
  { label: "── Portals ──", path: "", divider: true },
  { label: "Portal L1", path: "/portal/l1" },
  { label: "Portal L2", path: "/portal/l2" },
  { label: "Portal L3", path: "/portal/l3" },
  { label: "── Courses ──", path: "", divider: true },
  { label: "Curriculum", path: "/curriculum" },
  { label: "SOC Curriculum", path: "/soc-curriculum" },
  { label: "── Tools ──", path: "", divider: true },
  { label: "CyberOPS", path: "/cyberops" },
  { label: "Wall Mode", path: "/wall" },
  { label: "KB Alignment", path: "/kb-alignment" },
  { label: "── Pages ──", path: "", divider: true },
  { label: "Dashboard", path: "/dashboard" },
  { label: "Profile", path: "/profile" },
  { label: "Assessment", path: "/assessment" },
  { label: "Demo Lab", path: "/demo-lab" },
  { label: "Platform Overview", path: "/platform-overview" },
  { label: "Free Intro", path: "/free-intro" },
  { label: "Bootcamp", path: "/bootcamp" },
  { label: "Enterprise", path: "/enterprise" },
  { label: "Academic", path: "/academic" },
];

export const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const { user, isAdmin, isRoot } = useAuth();
  const { tier, tierLabel, loading: roleLoading } = useAnalystRole();

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isSecondaryActive = secondaryAuthNavItems.some(
    (item) => location.pathname === item.path
  );

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl safe-top">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 md:gap-3 group">
              <img 
                src={shadowxlabLogo} 
                alt="SHADOWXLAB" 
                className="h-10 md:h-12 w-auto object-contain transition-all duration-300 group-hover:brightness-110"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {(user ? primaryAuthNavItems : publicNavItems).map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "px-3 xl:px-4 py-2 rounded-md text-xs font-medium transition-all duration-200",
                    location.pathname === item.path
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  )}
                >
                  {item.label}
                </Link>
              ))}

              {/* More dropdown for authenticated users */}
              {user && (
                <div ref={moreRef} className="relative">
                  <button
                    onClick={() => setMoreOpen((v) => !v)}
                    className={cn(
                      "flex items-center gap-1 px-3 xl:px-4 py-2 rounded-md text-xs font-medium transition-all duration-200",
                      isSecondaryActive
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    )}
                  >
                    More
                    <ChevronDown className={cn("w-3 h-3 transition-transform", moreOpen && "rotate-180")} />
                  </button>

                  {moreOpen && (
                    <div className="absolute top-full right-0 mt-1 w-48 max-h-[70vh] overflow-y-auto rounded-lg border border-border bg-background shadow-xl z-50 py-1">
                      {secondaryAuthNavItems.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setMoreOpen(false)}
                          className={cn(
                            "block px-4 py-2.5 text-xs font-medium transition-colors",
                            location.pathname === item.path
                              ? "text-primary bg-primary/10"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                          )}
                        >
                          {item.label}
                        </Link>
                      ))}

                      {/* Admin/Root-only: all platform pages */}
                      {(isRoot || isAdmin) && (
                        <>
                          <div className="my-1 border-t border-border/50" />
                          {adminExtraNavItems.map((item, i) =>
                            item.divider ? (
                              <div key={i} className="px-4 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60">
                                {item.label.replace(/─/g, '').trim()}
                              </div>
                            ) : (
                              <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setMoreOpen(false)}
                                className={cn(
                                  "block px-4 py-2 text-xs font-medium transition-colors",
                                  location.pathname.startsWith(item.path)
                                    ? "text-primary bg-primary/10"
                                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                                )}
                              >
                                {item.label}
                              </Link>
                            )
                          )}
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}
            </nav>

            {/* Right side */}
            <div className="hidden lg:flex items-center gap-3">
              {user && isAdmin && (
                <Link
                  to="/admin"
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors",
                    "bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30",
                    location.pathname === "/admin" && "bg-amber-500/40"
                  )}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Admin
                </Link>
              )}
              {user ? (
                <div className="flex items-center gap-2">
                  {!roleLoading && tier && (
                    <span className={cn(
                      "flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border",
                      tier === 'soc_l1' && "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
                      tier === 'soc_l2' && "bg-amber-500/10 text-amber-400 border-amber-500/30",
                      tier === 'soc_l3' && "bg-orange-500/10 text-orange-400 border-orange-500/30",
                      tier === 'grc_analyst' && "bg-violet-500/10 text-violet-400 border-violet-500/30",
                      tier === 'threat_hunter' && "bg-rose-500/10 text-rose-400 border-rose-500/30",
                      tier === 'incident_commander' && "bg-red-500/10 text-red-400 border-red-500/30",
                    )}>
                      <Shield className="w-3 h-3" />
                      {tierLabel.split('—')[0].trim()}
                    </span>
                  )}
                  <Link to="/profile">
                    <Button variant="outline" size="sm" className="border-border/50 text-muted-foreground hover:text-foreground hover:bg-muted/50">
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
              ) : (
                <div className="flex items-center gap-2">
                  <Link to="/signin">
                    <Button variant="outline" size="sm" className="border-border/50 text-muted-foreground hover:text-foreground hover:bg-muted/50">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/contact">
                    <Button 
                      size="sm" 
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Apply Now
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-2">
              {!user && (
                <>
                  <Link to="/signin">
                    <Button 
                      variant="outline"
                      size="sm" 
                      className="border-border/50 text-muted-foreground h-9 px-3 text-xs"
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/contact">
                    <Button 
                      size="sm" 
                      className="bg-primary text-primary-foreground h-9 px-3 text-xs"
                    >
                      Apply Now
                    </Button>
                  </Link>
                </>
              )}
              <button
                className="p-2 text-muted-foreground hover:text-foreground touch-manipulation"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNavDrawer 
        isOpen={mobileMenuOpen} 
        onClose={() => setMobileMenuOpen(false)} 
      />
    </>
  );
};
