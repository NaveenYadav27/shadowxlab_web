// Mobile Navigation Drawer - Full-screen touch-friendly navigation
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Shield, Home, BookOpen, FlaskConical, Wrench, 
  Target, BarChart3, Info, User, LogOut, ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const publicNavItems = [
  { label: "Home", path: "/", icon: Home },
  { label: "Bootcamp", path: "/bootcamp", icon: BookOpen },
  { label: "Free Intro", path: "/free-intro", icon: Info },
  { label: "Live Labs", path: "/live-labs", icon: FlaskConical },
  { label: "Mentor", path: "/mentor", icon: User },
  { label: "Reviews", path: "/reviews", icon: BarChart3 },
  { label: "About", path: "/about", icon: Info },
];

const authenticatedNavItems = [
  { label: "Dashboard", path: "/dashboard", icon: Home },
  { label: "Curriculum", path: "/curriculum", icon: BookOpen },
  { label: "Labs", path: "/labs", icon: FlaskConical },
  { label: "Cyber Range", path: "/cyber-range", icon: Target },
  { label: "Tool Explorer", path: "/tool-explorer", icon: Wrench },
  { label: "SOC Tools", path: "/soc-tools", icon: Shield },
  { label: "Assessment", path: "/assessment", icon: BarChart3 },
  { label: "Enterprise Sim", path: "/enterprise-sim", icon: Target },
  { label: "Mentor", path: "/mentor", icon: User },
  { label: "Support", path: "/support", icon: Info },
  { label: "Live Labs", path: "/live-labs", icon: FlaskConical },
  { label: "About", path: "/about", icon: Info },
];

export const MobileNavDrawer = ({ isOpen, onClose }: MobileNavDrawerProps) => {
  const location = useLocation();
  const { user, isAdmin, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    onClose();
  };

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
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-background border-l border-border shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border/50">
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-primary" />
                <span className="font-display font-bold text-lg">
                  SHADOW<span className="text-primary">X</span>LAB
                </span>
              </div>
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
                {(user ? authenticatedNavItems : publicNavItems).map((item) => {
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
                  <Link to="/dashboard" onClick={onClose} className="block">
                    <Button variant="outline" className="w-full h-12 text-base border-primary/30 touch-manipulation">
                      <User className="w-5 h-5 mr-2" />
                      Dashboard
                    </Button>
                  </Link>
                  <Link to="/profile" onClick={onClose} className="block">
                    <Button variant="outline" className="w-full h-12 text-base border-border/50 touch-manipulation">
                      <BarChart3 className="w-5 h-5 mr-2" />
                      My Performance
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
                <Link to="/login" onClick={onClose} className="block">
                  <Button className="w-full h-12 text-base bg-primary text-primary-foreground touch-manipulation">
                    Sign In
                  </Button>
                </Link>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
