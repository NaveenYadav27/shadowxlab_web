// SHADOWXLAB Labs Page - Functional Interactive Labs with RBAC
import { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { LabEngine } from "@/simulation/labs/LabEngine";
import { allLabs, getLabById, getLabsByModule } from "@/simulation/labs/labDefinitions";
import type { LabDefinition } from "@/simulation/labs/LabEngine";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLabCompletions } from "@/hooks/useLocalStorage";
import { useRBAC } from "@/hooks/useRBAC";
import { UpgradeModal } from "@/components/modals/UpgradeModal";
import { SortFilterBar, type FilterState } from "@/components/filters/SortFilterBar";
import { getRequiredTierForModule } from "@/config/roleTierMapping";
import { 
  Play, Clock, Target, Award, ChevronRight, 
  ArrowLeft, Shield, BookOpen, AlertTriangle, Lock
} from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Labs = () => {
  const [selectedLabId, setSelectedLabId] = useState<string | null>(null);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [lockedLabName, setLockedLabName] = useState("");
  const { toast } = useToast();
  const { isAdmin, isDemoUser, canAccessLab, role } = useRBAC();
  
  // Use persistent state for completions
  const { completedLabs, labScores, markLabComplete } = useLabCompletions();

  // Sort & Filter state
  const [filters, setFilters] = useState<FilterState>({
    roleTier: 'all', sort: 'default', severity: 'all', mitreTactic: 'all',
  });

  const filteredLabs = useMemo(() => {
    let labs = [...allLabs];
    // Filter by role tier
    if (filters.roleTier !== 'all') {
      const tierRanges: Record<string, [number, number]> = {
        soc_l1: [1, 6], soc_l2: [7, 12], soc_l3: [13, 16], incident_commander: [17, 19],
      };
      const range = tierRanges[filters.roleTier];
      if (range) labs = labs.filter(l => l.moduleId >= range[0] && l.moduleId <= range[1]);
    }
    // Sort
    if (filters.sort === 'difficulty-asc') {
      const order = { beginner: 0, intermediate: 1, advanced: 2 };
      labs.sort((a, b) => (order[a.difficulty] ?? 0) - (order[b.difficulty] ?? 0));
    } else if (filters.sort === 'difficulty-desc') {
      const order = { beginner: 0, intermediate: 1, advanced: 2 };
      labs.sort((a, b) => (order[b.difficulty] ?? 0) - (order[a.difficulty] ?? 0));
    } else if (filters.sort === 'progress') {
      labs.sort((a, b) => {
        const ac = completedLabs.has(a.id) ? 1 : 0;
        const bc = completedLabs.has(b.id) ? 1 : 0;
        return ac - bc; // incomplete first
      });
    }
    return labs;
  }, [filters, completedLabs]);

  const selectedLab = selectedLabId ? getLabById(selectedLabId) : null;

  const handleLabComplete = (score: number, timeSpent: number) => {
    // LabEngine already persists completion; enforce “completed = 100%” at the page level too
    if (selectedLabId) {
      markLabComplete(selectedLabId, 100);
    }
  };

  const handleExitLab = () => {
    setSelectedLabId(null);
  };

  // Get next lab in sequence (within the same module)
  const getNextLabInSequence = () => {
    if (!selectedLabId) return null;

    const currentLab = getLabById(selectedLabId);
    if (!currentLab) return null;

    const moduleLabs = getLabsByModule(currentLab.moduleId);

    const currentIndex = moduleLabs.findIndex(l => l.id === selectedLabId);
    if (currentIndex >= 0 && currentIndex < moduleLabs.length - 1) {
      return moduleLabs[currentIndex + 1];
    }

    return null;
  };

  const handleNextLab = () => {
    const nextLab = getNextLabInSequence();
    if (nextLab) setSelectedLabId(nextLab.id);
  };

  // If a lab is selected, show the lab engine
  if (selectedLab) {
    const nextLab = getNextLabInSequence();
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-4">
            <div className="mb-6">
              <Button 
                variant="ghost" 
                onClick={handleExitLab}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Labs
              </Button>
            </div>
            
            <LabEngine 
              lab={selectedLab}
              nextLab={nextLab}
              onComplete={handleLabComplete}
              onNextLab={nextLab ? handleNextLab : undefined}
              onExit={handleExitLab}
            />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Lab selection view
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="relative py-12 overflow-hidden">
          <CyberGrid className="absolute inset-0" animated />
          <GlowOrb className="top-0 left-1/4" size="lg" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm text-primary font-medium">Interactive Labs</span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
                Hands-On <span className="text-primary text-glow">SOC Labs</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Practice real-world SOC scenarios with interactive simulations. 
                Make decisions, see consequences, and build your analyst skills.
              </p>

              {/* Stats */}
              <div className="flex justify-center gap-8 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{allLabs.length}</div>
                  <div className="text-sm text-muted-foreground">Available Labs</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-success">{completedLabs.size}</div>
                  <div className="text-sm text-muted-foreground">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-warning">
                    {Object.values(labScores).length > 0 
                      ? Math.round(Object.values(labScores).reduce((a, b) => a + b, 0) / Object.values(labScores).length)
                      : '-'}%
                  </div>
                  <div className="text-sm text-muted-foreground">Avg Score</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Labs Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <SortFilterBar
              filters={filters}
              onChange={setFilters}
              showRoleTier
              showSeverity={false}
              showMitre={false}
              showDifficulty
              showProgress
              className="mb-6"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLabs.map((lab) => {
                const hasAccess = canAccessLab(lab.id);
                return (
                  <LabCard
                    key={lab.id}
                    lab={lab}
                    isCompleted={completedLabs.has(lab.id)}
                    score={labScores[lab.id]}
                    isLocked={role === null ? false : !hasAccess}
                    onClick={() => {
                      if (role === null) {
                        toast({
                          title: "Sign in required",
                          description: "Please sign in to access labs",
                          variant: "destructive"
                        });
                        return;
                      }
                      if (!hasAccess) {
                        setLockedLabName(lab.title);
                        setShowUpgrade(true);
                        return;
                      }
                      setSelectedLabId(lab.id);
                    }}
                  />
                );
              })}
            </div>

            {/* Coming Soon */}
            <div className="mt-12 text-center">
              <h3 className="font-display text-xl font-semibold mb-4 text-muted-foreground">
                More Labs Coming Soon
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                {['Credential Compromise', 'Ransomware Response', 'SOC Shift Simulation', 'DPDP Breach Workflow'].map((title) => (
                  <div 
                    key={title}
                    className="p-4 rounded-xl border border-dashed border-border/50 bg-card/30 opacity-50"
                  >
                    <Shield className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                    <div className="text-xs text-muted-foreground">{title}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 bg-card/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-2xl font-bold mb-4">
              Ready to Practice <span className="text-primary">More?</span>
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Complete the curriculum modules to unlock more advanced labs and scenarios.
            </p>
            <Link to="/curriculum">
              <Button variant="outline" className="border-primary/30">
                <BookOpen className="w-4 h-4 mr-2" />
                View Curriculum
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <UpgradeModal 
        open={showUpgrade} 
        onOpenChange={setShowUpgrade} 
        resourceType="lab"
        resourceName={lockedLabName}
      />
      <Footer />
    </div>
  );
};

// Lab Card Component
interface LabCardProps {
  lab: LabDefinition;
  isCompleted: boolean;
  score?: number;
  isLocked?: boolean;
  onClick: () => void;
}

const LabCard: React.FC<LabCardProps> = ({ lab, isCompleted, score, isLocked, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left p-6 rounded-xl border transition-all group relative",
        "bg-card hover:bg-card/80",
        isLocked && "opacity-60",
        isCompleted 
          ? "border-success/30 bg-success/5" 
          : "border-border/50 hover:border-primary/30"
      )}
    >
      {/* Lock Overlay */}
      {isLocked && (
        <div className="absolute top-3 right-3">
          <Lock className="w-4 h-4 text-muted-foreground" />
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={cn(
            "px-2 py-1 rounded text-xs font-medium",
            lab.difficulty === 'beginner' && "bg-success/20 text-success",
            lab.difficulty === 'intermediate' && "bg-warning/20 text-warning",
            lab.difficulty === 'advanced' && "bg-destructive/20 text-destructive"
          )}>
            {lab.difficulty.charAt(0).toUpperCase() + lab.difficulty.slice(1)}
          </div>
        </div>
        
        {isCompleted && !isLocked && (
          <div className="flex items-center gap-1 px-2 py-1 rounded bg-success/20 text-success text-xs font-medium">
            <Award className="w-3 h-3" />
            {score}%
          </div>
        )}
      </div>

      {/* Title & Description */}
      <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
        {lab.title}
      </h3>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {lab.description}
      </p>

      {/* Meta */}
      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {lab.duration} min
        </div>
        <div className="flex items-center gap-1">
          <Target className="w-3 h-3" />
          {lab.steps.length} steps
        </div>
        <div className="flex items-center gap-1">
          <BookOpen className="w-3 h-3" />
          Module {lab.moduleId}
        </div>
      </div>

      {/* Objectives Preview */}
      <div className="space-y-1 mb-4">
        {lab.objectives.slice(0, 2).map((obj, i) => (
          <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
            <div className="w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0" />
            <span className="line-clamp-1">{obj}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="flex items-center text-primary text-sm font-medium">
        {isLocked ? (
          <>
            <Lock className="w-4 h-4 mr-1" />
            Enrollment Required
          </>
        ) : isCompleted ? (
          'Retry Lab'
        ) : (
          'Start Lab'
        )}
        {!isLocked && <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />}
      </div>
    </button>
  );
};

export default Labs;
