import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Shield, Menu, ShieldCheck, User, Play } from "lucide-react";
import { useState, useMemo, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { useUserProgress } from "@/hooks/useUserProgress";
import { getModuleRoute } from "@/lib/moduleRoutes";
import { MobileNavDrawer } from "@/components/mobile/MobileNavDrawer";
import { useIsMobile } from "@/hooks/use-mobile";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Curriculum", path: "/curriculum" },
  { label: "Labs", path: "/labs" },
  { label: "Tool Explorer", path: "/tool-explorer" },
  { label: "SOC Tools", path: "/soc-tools" },
  { label: "Cyber Range", path: "/cyber-range" },
  { label: "Assessment", path: "/assessment" },
  { label: "About", path: "/about" },
];

export const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAdmin } = useAuth();
  const { enrollments } = useCourseEnrollment();
  const { progress } = useUserProgress();
  const isMobile = useIsMobile();

  // Determine the "Start/Continue" button behavior
  const startButtonConfig = useMemo(() => {
    // Find in-progress module
    const inProgressModule = progress.find((p) => p.status === "in_progress");
    if (inProgressModule) {
      return {
        label: "Continue",
        path: getModuleRoute(inProgressModule.moduleId),
        icon: Play,
      };
    }

    // Find next available module
    const nextAvailable = progress.find((p) => p.status === "available");
    if (nextAvailable) {
      return {
        label: "Start Training",
        path: getModuleRoute(nextAvailable.moduleId),
        icon: Play,
      };
    }

    // No enrollments - go to curriculum
    const hasEnrollments = enrollments.some((e) => e.isActive);
    if (!hasEnrollments && user) {
      return {
        label: "View Curriculum",
        path: "/curriculum",
        icon: Play,
      };
    }

    // Default - go to curriculum (avoid hardcoding SOC module 1)
    return {
      label: "View Curriculum",
      path: "/curriculum",
      icon: Play,
    };
  }, [progress, enrollments, user]);

  const handleStartClick = useCallback(() => {
    navigate(startButtonConfig.path);
  }, [navigate, startButtonConfig.path]);

  const StartIcon = startButtonConfig.icon;


  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl safe-top">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 md:gap-3 group">
              <div className="relative">
                <Shield className="w-7 h-7 md:w-8 md:h-8 text-primary transition-all duration-300 group-hover:text-glow" />
                <div className="absolute inset-0 blur-lg bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-base md:text-lg tracking-wider text-foreground">
                  SHADOW<span className="text-primary">X</span>LAB
                </span>
                <span className="text-[8px] md:text-[10px] tracking-[0.15em] md:tracking-[0.2em] text-muted-foreground -mt-1 hidden sm:block">
                  CENTRE FOR CYBERSECURITY EXCELLENCE
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "px-3 xl:px-4 py-2 rounded-md text-sm font-medium transition-all duration-200",
                    location.pathname === item.path
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Admin Link - clickable for admins */}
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
              {/* Student Badge - non-clickable */}
              {user && !isAdmin && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/30">
                  <User className="w-3.5 h-3.5" />
                  Student
                </div>
              )}
              <Link to="/dashboard">
                <Button variant="outline" size="sm" className="border-primary/30 text-primary hover:bg-primary/10">
                  Dashboard
                </Button>
              </Link>
              <Button 
                size="sm" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary"
                onClick={handleStartClick}
              >
                <StartIcon className="w-4 h-4 mr-1" />
                {startButtonConfig.label}
              </Button>
            </div>

            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-2">
              {/* Quick action on mobile */}
              <Button 
                size="sm" 
                className="bg-primary text-primary-foreground h-9 px-3 text-xs touch-manipulation"
                onClick={handleStartClick}
              >
                <StartIcon className="w-4 h-4 mr-1" />
                <span className="hidden xs:inline">{isMobile ? "Start" : startButtonConfig.label}</span>
              </Button>
              
              {/* Mobile Menu Button */}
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

      {/* Mobile Navigation Drawer */}
      <MobileNavDrawer 
        isOpen={mobileMenuOpen} 
        onClose={() => setMobileMenuOpen(false)} 
      />
    </>
  );
};
