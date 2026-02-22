import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Shield, Home, BookOpen, FlaskConical, Wrench, 
  Target, BarChart3, Info, User, LogOut, ShieldCheck, ChevronDown,
  Briefcase, GraduationCap, Monitor, Headphones
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { useAnalystRole } from "@/hooks/useAnalystRole";

const TIER_COLORS: Record<string, string> = {
  soc_l1: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  soc_l2: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  soc_l3: "bg-orange-500/10 text-orange-400 border-orange-500/30",
  grc_analyst: "bg-violet-500/10 text-violet-400 border-violet-500/30",
  threat_hunter: "bg-rose-500/10 text-rose-400 border-rose-500/30",
  incident_commander: "bg-red-500/10 text-red-400 border-red-500/30",
};

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const publicNavItems = [
  { label: "Platform", path: "/platform-overview", icon: Monitor },
  { label: "Enterprise", path: "/enterprise", icon: Briefcase },
  { label: "Academic", path: "/academic", icon: GraduationCap },
  { label: "Bootcamp", path: "/bootcamp", icon: BookOpen },
  { label: "Free Intro", path: "/free-intro", icon: Info },
];

const primaryAuthNavItems = [
  { label: "Dashboard", path: "/dashboard", icon: Home },
  { label: "Curriculum", path: "/curriculum", icon: BookOpen },
  { label: "Labs", path: "/labs", icon: FlaskConical },
  { label: "CyberOPS", path: "/cyberops", icon: Shield },
  { label: "Assessment", path: "/assessment", icon: BarChart3 },
  { label: "Support", path: "/support", icon: Headphones },
];

const secondaryAuthNavItems = [
  { label: "Cyber Range", path: "/cyber-range", icon: Target },
  { label: "Tool Explorer", path: "/tool-explorer", icon: Wrench },
  { label: "Tool Modules", path: "/tool-modules", icon: Wrench },
  { label: "SOC Tools", path: "/soc-tools", icon: Shield },
  { label: "Enterprise Sim", path: "/enterprise-sim", icon: Target },
  { label: "Mentor Guide", path: "/mentor-guide", icon: User },
  { label: "Mentor", path: "/mentor", icon: User },
  { label: "Live Labs", path: "/live-labs", icon: FlaskConical },
];

export const MobileNavDrawer = ({ isOpen, onClose }: MobileNavDrawerProps) => {
  const location = useLocation();
  const { user, isAdmin, signOut } = useAuth();
  const { tier, tierLabel, loading: roleLoading } = useAnalystRole();
  const [moreOpen, setMoreOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    onClose();
  };

  const navItems = user ? primaryAuthNavItems : publicNavItems;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-background border-l border-border shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border/50">
              <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-primary" />
                <span className="font-display font-bold text-lg">
                  SHADOW<span className="text-primary">X</span>LAB
                </span>
              </div>
              {user && !roleLoading && tier && (
                <span className={cn(
                  "flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border",
                  TIER_COLORS[tier] || ""
                )}>
                  <Shield className="w-3 h-3" />
                  {tierLabel.split('—')[0].trim()}
                </span>
              )}
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-muted/50 transition-colors touch-manipulation"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4 px-2">
              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={cn(
                        "flex items-center gap-4 px-4 py-4 rounded-xl transition-all touch-manipulation",
                        "active:scale-[0.98] active:bg-primary/20",
                        isActive
                          ? "bg-primary/10 text-primary border border-primary/30"
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                      )}
                    >
                      <Icon className={cn("w-5 h-5", isActive && "text-primary")} />
                      <span className="font-medium text-base">{item.label}</span>
                    </Link>
                  );
                })}
              </div>

              {/* More section for authenticated users */}
              {user && (
                <div className="mt-4 pt-4 border-t border-border/50">
                  <button
                    onClick={() => setMoreOpen((v) => !v)}
                    className="flex items-center justify-between w-full px-4 py-3 text-muted-foreground hover:text-foreground transition-colors touch-manipulation"
                  >
                    <span className="font-medium text-sm uppercase tracking-wider">More</span>
                    <ChevronDown className={cn("w-4 h-4 transition-transform", moreOpen && "rotate-180")} />
                  </button>

                  <AnimatePresence>
                    {moreOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden space-y-1"
                      >
                        {secondaryAuthNavItems.map((item) => {
                          const Icon = item.icon;
                          const isActive = location.pathname === item.path;

                          return (
                            <Link
                              key={item.path}
                              to={item.path}
                              onClick={onClose}
                              className={cn(
                                "flex items-center gap-4 px-4 py-3 rounded-xl transition-all touch-manipulation",
                                "active:scale-[0.98]",
                                isActive
                                  ? "bg-primary/10 text-primary border border-primary/30"
                                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                              )}
                            >
                              <Icon className={cn("w-4 h-4", isActive && "text-primary")} />
                              <span className="font-medium text-sm">{item.label}</span>
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Admin Link */}
              {user && isAdmin && (
                <div className="mt-4 pt-4 border-t border-border/50">
                  <Link
                    to="/admin"
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-4 px-4 py-4 rounded-xl transition-all touch-manipulation",
                      "active:scale-[0.98]",
                      location.pathname === "/admin"
                        ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                        : "text-amber-400/70 hover:bg-amber-500/10 hover:text-amber-400"
                    )}
                  >
                    <ShieldCheck className="w-5 h-5" />
                    <span className="font-medium">Admin Panel</span>
                  </Link>
                </div>
              )}
            </nav>

            {/* Footer Actions */}
            <div className="p-4 border-t border-border/50 space-y-3 pb-safe">
              {user ? (
                <>
                  <Link to="/profile" onClick={onClose} className="block">
                    <Button variant="outline" className="w-full h-12 text-base border-border/50 touch-manipulation">
                      <BarChart3 className="w-5 h-5 mr-2" />
                      My Profile
                    </Button>
                  </Link>
                  <Button 
                    onClick={handleSignOut} 
                    variant="ghost" 
                    className="w-full h-12 text-base text-muted-foreground touch-manipulation"
                  >
                    <LogOut className="w-5 h-5 mr-2" />
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/signin" onClick={onClose} className="block">
                    <Button variant="outline" className="w-full h-12 text-base border-border/50 touch-manipulation">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/contact" onClick={onClose} className="block">
                    <Button className="w-full h-12 text-base bg-primary text-primary-foreground touch-manipulation">
                      Apply Now
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
