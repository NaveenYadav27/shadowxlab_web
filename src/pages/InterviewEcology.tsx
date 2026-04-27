import { useState, useEffect } from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import InterviewEcologyApp from "@/interview-ecology/InterviewEcologyApp";
import { useAuth } from '@/hooks/useAuth';
import { isRootSuperAdmin } from '@/lib/rootAccess';
import { motion } from 'framer-motion';
import { Shield, Zap, Trophy, Users, ArrowRight, Lock, LogIn, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

const DEMO_LIMIT = 5;
const DEMO_KEY = 'sxl-interview-demo-count';

const getDemoCount = (): number => {
  try { return parseInt(localStorage.getItem(DEMO_KEY) || '0', 10); } catch { return 0; }
};

const InterviewEcology = () => {
  const { user, isAdmin, loading } = useAuth();
  const isRoot = isRootSuperAdmin(user?.email);
  const hasFullAccess = !loading && (!!user || isAdmin || isRoot);

  const [demoCount, setDemoCount] = useState(getDemoCount);
  const [showGate, setShowGate] = useState(false);

  // Track demo interactions for unauthenticated users
  useEffect(() => {
    if (hasFullAccess) return;
    const handler = () => {
      const count = getDemoCount() + 1;
      localStorage.setItem(DEMO_KEY, String(count));
      setDemoCount(count);
      if (count >= DEMO_LIMIT) {
        setShowGate(true);
      }
    };
    // Listen for answer submissions in the practice engine
    window.addEventListener('sxl-demo-answer', handler);
    return () => window.removeEventListener('sxl-demo-answer', handler);
  }, [hasFullAccess]);

  useEffect(() => {
    if (!hasFullAccess && demoCount >= DEMO_LIMIT) setShowGate(true);
  }, [hasFullAccess, demoCount]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Marketing CTA Banner */}
        {!hasFullAccess && (
          <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-b border-primary/20">
            <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">
                    SOC Analyst Interview Simulator
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {DEMO_LIMIT - demoCount > 0 
                      ? `${DEMO_LIMIT - demoCount} free practice questions remaining`
                      : 'Sign up to unlock unlimited practice & full interview pipeline'
                    }
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link to="/signin">
                  <Button size="sm" variant="outline" className="h-8 text-xs gap-1.5">
                    <LogIn className="w-3 h-3" />
                    Sign In
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm" className="h-8 text-xs gap-1.5 bg-primary hover:bg-primary/90">
                    <Zap className="w-3 h-3" />
                    Create Account
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Demo Gate Overlay */}
        {showGate && !hasFullAccess ? (
          <DemoGateOverlay />
        ) : (
          <InterviewEcologyApp />
        )}
      </main>
      <Footer />
    </div>
  );
};

function DemoGateOverlay() {
  const features = [
    { icon: Zap, label: 'Unlimited Practice', desc: 'MCQ questions across all categories' },
    { icon: Trophy, label: 'Full Interview Pipeline', desc: '5-stage progression: Panel → CISO → HR' },
    { icon: Users, label: '19 Module Interviews', desc: 'Aligned to SOC curriculum modules' },
    { icon: Star, label: 'Adaptive Difficulty', desc: 'AI-driven difficulty based on your performance' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="max-w-lg mx-auto px-4 py-12 space-y-8"
    >
      <div className="text-center space-y-3">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto">
          <Lock className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">Demo Complete</h2>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
          You've completed your free practice questions. Sign up to unlock the full interview simulator with 500+ questions, scenario labs, and the complete 5-stage interview pipeline.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {features.map((f, i) => (
          <motion.div 
            key={f.label} 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: i * 0.1 }}
            className="p-4 rounded-xl border border-border bg-card space-y-2"
          >
            <f.icon className="w-5 h-5 text-primary" />
            <div className="text-xs font-semibold text-foreground">{f.label}</div>
            <div className="text-[10px] text-muted-foreground">{f.desc}</div>
          </motion.div>
        ))}
      </div>

      <div className="space-y-3">
        <Link to="/register" className="block">
          <Button className="w-full gap-2 h-12 text-sm">
            <Zap className="w-4 h-4" />
            Create Free Account
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
        <Link to="/bootcamp" className="block">
          <Button variant="outline" className="w-full gap-2 h-10 text-xs border-primary/30 hover:bg-primary/5">
            <Trophy className="w-4 h-4 text-primary" />
            Join 8-Week SOC Bootcamp
          </Button>
        </Link>
        <div className="text-center">
          <Link to="/signin" className="text-xs text-muted-foreground hover:text-primary transition-colors">
            Already have an account? Sign in
          </Link>
        </div>
      </div>

      <div className="text-center">
        <Badge variant="outline" className="text-[10px] text-muted-foreground">
          500+ ISC2-style questions · 19 modules · 5-stage pipeline · Adaptive AI
        </Badge>
      </div>
    </motion.div>
  );
}

export default InterviewEcology;
