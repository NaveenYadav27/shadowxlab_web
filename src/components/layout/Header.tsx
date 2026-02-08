import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Shield, Menu, X, ShieldCheck, User, Play } from "lucide-react";
import { useState, useMemo, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { useUserProgress } from "@/hooks/useUserProgress";
import { getModuleRoute } from "@/lib/moduleRoutes";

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
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Shield className="w-8 h-8 text-primary transition-all duration-300 group-hover:text-glow" />
              <div className="absolute inset-0 blur-lg bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-wider text-foreground">
                SHADOW<span className="text-primary">X</span>LAB
              </span>
              <span className="text-[10px] tracking-[0.2em] text-muted-foreground -mt-1">
                CENTRE FOR CYBERSECURITY EXCELLENCE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-all duration-200",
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
          <div className="hidden md:flex items-center gap-4">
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

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-4 py-3 rounded-md text-sm font-medium transition-all duration-200",
                  location.pathname === item.path
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                {item.label}
              </Link>
            ))}
            {/* Mobile Admin Link */}
            {user && isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2",
                  location.pathname === "/admin"
                    ? "text-amber-400 bg-amber-500/10"
                    : "text-amber-400 hover:bg-amber-500/10"
                )}
              >
                <ShieldCheck className="w-4 h-4" />
                Admin Panel
              </Link>
            )}
            <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border/50">
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" className="w-full border-primary/30 text-primary hover:bg-primary/10">
                  Dashboard
                </Button>
              </Link>
              <Button 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleStartClick();
                }}
              >
                <StartIcon className="w-4 h-4 mr-1" />
                {startButtonConfig.label}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
