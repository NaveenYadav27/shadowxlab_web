import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Menu, ShieldCheck, User, Play } from "lucide-react";
import shadowxlabLogo from "@/assets/shadowxlab-logo-full.jpg";
import { useState, useMemo, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { useUserProgress } from "@/hooks/useUserProgress";
import { getModuleRoute } from "@/lib/moduleRoutes";
import { MobileNavDrawer } from "@/components/mobile/MobileNavDrawer";
import { modules } from "@/data/modules";
import { ccnaModules } from "@/data/ccnaModules";
import { msecModules } from "@/data/msecModules";
import { itsmModules } from "@/data/itsmModules";
import { linuxModules } from "@/data/linuxModules";
import { useIsMobile } from "@/hooks/use-mobile";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Curriculum", path: "/curriculum" },
  { label: "Labs", path: "/labs" },
  { label: "Enterprise Sim", path: "/enterprise-sim" },
  { label: "Tool Explorer", path: "/tool-explorer" },
  { label: "SOC Tools", path: "/soc-tools" },
  { label: "Cyber Range", path: "/cyber-range" },
  { label: "Assessment", path: "/assessment" },
  { label: "Mentor", path: "/mentor" },
  { label: "Support", path: "/support" },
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

  // Build enrolled module ID set for filtering
  const enrolledModuleIds = useMemo(() => {
    const activeEnrollments = enrollments.filter(e => e.isActive);
    if (activeEnrollments.length === 0) return null; // no filter
    const codes = new Set(activeEnrollments.map(e => e.courseCode));
    const allModules = [...modules, ...ccnaModules, ...msecModules, ...itsmModules, ...linuxModules];
    return new Set(
      allModules
        .filter(m => {
          const id = m.id;
          if (id >= 1 && id <= 99 && codes.has('soc')) return true;
          if (id >= 101 && id <= 199 && codes.has('ccna')) return true;
          if (id >= 201 && id <= 299 && codes.has('cissp')) return true;
          if (id >= 301 && id <= 399 && codes.has('ceh')) return true;
          if (id >= 401 && id <= 499 && codes.has('itsm')) return true;
          if (id >= 501 && id <= 599 && codes.has('linux')) return true;
          return false;
        })
        .map(m => m.id)
    );
  }, [enrollments]);

  // Detect current course context from URL
  const currentCourseFromUrl = useMemo(() => {
    const path = location.pathname;
    if (path.startsWith('/ccna')) return 'ccna';
    if (path.startsWith('/itsm')) return 'itsm';
    if (path.startsWith('/msec')) return 'cissp';
    if (path.startsWith('/linux')) return 'linux';
    if (path.startsWith('/modules')) return 'soc';
    // Check curriculum query param
    const params = new URLSearchParams(location.search);
    const courseParam = params.get('course');
    if (courseParam) return courseParam;
    // Check localStorage for last selected course
    const lastCourse = localStorage.getItem('sx_last_course');
    if (lastCourse) return lastCourse;
    return null;
  }, [location]);

  // Determine the "Start/Continue" button behavior
  const startButtonConfig = useMemo(() => {
    // Filter progress to enrolled courses only
    const relevantProgress = enrolledModuleIds
      ? progress.filter(p => enrolledModuleIds.has(p.moduleId))
      : progress;

    // Helper: get course code from module ID
    const getCourseForModule = (moduleId: number) => {
      if (moduleId >= 1 && moduleId <= 99) return 'soc';
      if (moduleId >= 101 && moduleId <= 199) return 'ccna';
      if (moduleId >= 201 && moduleId <= 299) return 'cissp';
      if (moduleId >= 301 && moduleId <= 399) return 'ceh';
      if (moduleId >= 401 && moduleId <= 499) return 'itsm';
      if (moduleId >= 501 && moduleId <= 599) return 'linux';
      return 'unknown';
    };

    // Prioritize current course context, then fall back to any enrolled course
    const courseFilteredProgress = currentCourseFromUrl
      ? relevantProgress.filter(p => getCourseForModule(p.moduleId) === currentCourseFromUrl)
      : relevantProgress;

    // Find in-progress module (current course first, then any)
    const inProgressModule = courseFilteredProgress.find(p => p.status === "in_progress")
      || relevantProgress.find(p => p.status === "in_progress");
    if (inProgressModule) {
      return {
        label: "Continue",
        path: getModuleRoute(inProgressModule.moduleId),
        icon: Play,
      };
    }

    // Find next available module — prioritize current course context
    const hasEnrollments = enrollments.some((e) => e.isActive);
    if (hasEnrollments) {
      const nextAvailable = courseFilteredProgress.find(p => p.status === "available")
        || relevantProgress.find(p => p.status === "available");
      if (nextAvailable) {
        return {
          label: "Start Training",
          path: getModuleRoute(nextAvailable.moduleId),
          icon: Play,
        };
      }
    }

    // No enrollments - go to curriculum
    if (!hasEnrollments && user) {
      return {
        label: "View Curriculum",
        path: "/curriculum",
        icon: Play,
      };
    }

    // Default - go to curriculum
    return {
      label: "View Curriculum",
      path: "/curriculum",
      icon: Play,
    };
  }, [progress, enrollments, user, enrolledModuleIds, currentCourseFromUrl]);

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
              <img 
                src={shadowxlabLogo} 
                alt="SHADOWXLAB" 
                className="h-10 md:h-12 w-auto object-contain transition-all duration-300 group-hover:brightness-110"
              />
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
