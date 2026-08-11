import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { LogOut, Menu, ShieldCheck, ChevronDown, Shield } from "lucide-react";
import shadowxlabLogo from "@/assets/shadowxlab-logo-full.jpg";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useAccess } from "@/hooks/useAccess";
import { supabase } from "@/integrations/supabase/client";
import { MobileNavDrawer } from "@/components/mobile/MobileNavDrawer";
import { ThemeToggle } from "@/components/ThemeToggle";

// Public nav: Home | About | University | Demo | Login
const publicNavItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Roadmap", path: "/roadmap" },
  { label: "University", path: "/university" },
  { label: "SIEM", path: "/siem" },
  { label: "Demo", path: "/demo" },
];

// Authenticated pending: Dashboard | Curriculum | Profile | Logout
const pendingNavItems = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Curriculum", path: "/curriculum" },
  { label: "Roadmap", path: "/roadmap" },
];

// Authenticated approved: Dashboard | Curriculum | CyberOPS | Profile | Logout
const approvedNavItems = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Curriculum", path: "/curriculum" },
  { label: "Roadmap", path: "/roadmap" },
  { label: "University", path: "/university" },
  { label: "Enterprise OPS", path: "/enterprise-ops" },
  { label: "SIEM", path: "/siem" },
  { label: "Interview Ecology", path: "/interview-ecology" },
  { label: "Labs", path: "/labs" },
  { label: "Assessment", path: "/assessment" },
  { label: "Support", path: "/support" },
];

// Admin-only extra pages in More dropdown
const adminExtraNavItems = [
  { label: "── AstraNova ──", path: "", divider: true },
  { label: "AstraNova Company", path: "/astranova" },
  { label: "SOC Ops Center", path: "/astranova/soc" },
  { label: "Network Lab", path: "/astranova/network" },
  { label: "── Tools ──", path: "", divider: true },
  { label: "Cyber Range", path: "/cyber-range" },
  { label: "Tool Explorer", path: "/tool-explorer" },
  { label: "Tool Modules", path: "/tool-modules" },
  { label: "SOC Tools", path: "/soc-tools" },
  { label: "Enterprise Sim", path: "/enterprise-sim" },
  { label: "Enterprise Ops", path: "/enterprise-ops" },
  { label: "Wall Mode", path: "/wall" },
  { label: "── Pages ──", path: "", divider: true },
  { label: "Mentor Guide", path: "/mentor-guide" },
  { label: "Support", path: "/support" },
  { label: "KB Alignment", path: "/kb-alignment" },
  { label: "SOC Curriculum", path: "/soc-curriculum" },
  { label: "Portal L1", path: "/portal/l1" },
  { label: "Portal L2", path: "/portal/l2" },
  { label: "Portal L3", path: "/portal/l3" },
  { label: "Platform Overview", path: "/platform-overview" },
  { label: "Live Labs", path: "/live-labs" },
];

export const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const { user, isAdmin, isRoot, isApproved } = useAccess();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const navItems = !user
    ? publicNavItems
    : isApproved
      ? approvedNavItems
      : pendingNavItems;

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
                className="h-12 md:h-14 lg:h-16 w-auto object-contain transition-all duration-300 group-hover:brightness-110 drop-shadow-[0_0_8px_hsl(var(--primary)/0.3)]"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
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

              {/* More dropdown — admin/root only */}
              {user && (isRoot || isAdmin) && (
                <div ref={moreRef} className="relative">
                  <button
                    onClick={() => setMoreOpen((v) => !v)}
                    className={cn(
                      "flex items-center gap-1 px-3 xl:px-4 py-2 rounded-md text-xs font-medium transition-all duration-200",
                      "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    )}
                  >
                    More
                    <ChevronDown className={cn("w-3 h-3 transition-transform", moreOpen && "rotate-180")} />
                  </button>

                  {moreOpen && (
                    <div className="absolute top-full right-0 mt-1 w-48 max-h-[70vh] overflow-y-auto rounded-lg border border-border bg-background shadow-xl z-50 py-1">
                      {adminExtraNavItems.map((item, i) =>
                        item.divider ? (
                          <div key={i} className="px-4 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60">
                            {item.label.replace(/─/g, "").trim()}
                          </div>
                        ) : (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setMoreOpen(false)}
                            className={cn(
                              "block px-4 py-2 text-xs font-medium transition-colors",
                              location.pathname === item.path
                                ? "text-primary bg-primary/10"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                            )}
                          >
                            {item.label}
                          </Link>
                        )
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
              <ThemeToggle className="mr-1" />
              {user ? (
                <div className="flex items-center gap-2">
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
                      navigate("/");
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
                    <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                      Apply Now
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-2">
              <ThemeToggle />
              {!user && (
                <>
                  <Link to="/signin">
                    <Button variant="outline" size="sm" className="border-border/50 text-muted-foreground h-9 px-3 text-xs">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/contact">
                    <Button size="sm" className="bg-primary text-primary-foreground h-9 px-3 text-xs">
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
