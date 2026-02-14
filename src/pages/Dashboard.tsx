import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { ProgressTracker } from "@/components/progress/ProgressTracker";
import { UserIdentityPanel } from "@/components/user/UserIdentityPanel";
import { Button } from "@/components/ui/button";
import { 
  Play, BookOpen, Clock, Award, Calendar,
  ChevronRight, Bell, Flame, Loader2
} from "lucide-react";
import { Link } from "react-router-dom";
import { modules } from "@/data/modules";
import { ccnaModules } from "@/data/ccnaModules";
import { msecModules } from "@/data/msecModules";
import { itsmModules } from "@/data/itsmModules";
import { linuxModules } from "@/data/linuxModules";
import { useUserProgress } from "@/hooks/useUserProgress";
import { useUserProfile, getDisplayName } from "@/hooks/useUserProfile";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { useTotalLearningHours } from "@/hooks/useTotalLearningHours";
import { getModuleRoute, getCourseFromModuleId } from "@/lib/moduleRoutes";

const Dashboard = () => {
  const { progress, loading: progressLoading } = useUserProgress();
  const { profile, loading: profileLoading } = useUserProfile();
  const { enrollments, loading: enrollmentLoading } = useCourseEnrollment();
  const { totalHours, lastActiveAt } = useTotalLearningHours();

  const loading = progressLoading || profileLoading || enrollmentLoading;
  const displayName = getDisplayName(profile);

  // Build a unified module lookup for all courses
  const allModules = [...modules, ...ccnaModules, ...msecModules, ...itsmModules, ...linuxModules];
  const findModule = (id: number) => allModules.find(m => m.id === id);

  // Determine primary enrolled course for personalized messaging
  const activeCourseNames: Record<string, string> = {
    soc: 'SOC L1 analyst',
    ccna: 'CCNA network engineer',
    cissp: 'Microsoft Security specialist',
    itsm: 'ITSM professional',
    ceh: 'ethical hacker',
    linux: 'Linux Security specialist',
  };
  const activeEnrollments = enrollments.filter(e => e.isActive);
  const primaryCourse = activeEnrollments.length > 0 ? activeEnrollments[0].courseCode : 'soc';
  const journeyLabel = activeCourseNames[primaryCourse] || 'cybersecurity professional';

  // Filter progress to enrolled courses only
  const enrolledCourseCodes = new Set(activeEnrollments.map(e => e.courseCode));
  const enrolledModuleIds = new Set(
    allModules
      .filter(m => {
        const id = m.id;
        if (id >= 1 && id <= 99 && enrolledCourseCodes.has('soc')) return true;
        if (id >= 101 && id <= 199 && enrolledCourseCodes.has('ccna')) return true;
        if (id >= 201 && id <= 299 && enrolledCourseCodes.has('cissp')) return true;
        if (id >= 301 && id <= 399 && enrolledCourseCodes.has('ceh')) return true;
        if (id >= 401 && id <= 499 && enrolledCourseCodes.has('itsm')) return true;
        if (id >= 501 && id <= 599 && enrolledCourseCodes.has('linux')) return true;
        // If no enrollments, show all
        if (activeEnrollments.length === 0) return true;
        return false;
      })
      .map(m => m.id)
  );

  // Find current/next module based on user's actual progress (filtered to enrolled courses)
  const enrolledProgress = progress.filter(p => enrolledModuleIds.has(p.moduleId));

  // Respect last-selected course context so we don't default to SOC
  const lastCourse = localStorage.getItem('sx_last_course');
  const courseFilteredProgress = lastCourse
    ? enrolledProgress.filter(p => getCourseFromModuleId(p.moduleId) === lastCourse)
    : enrolledProgress;

  // Prioritize current course context, fall back to any enrolled course
  const inProgressModule = courseFilteredProgress.find(p => p.status === "in_progress")
    || enrolledProgress.find(p => p.status === "in_progress");

  // Only suggest "Up Next" if user has active enrollments — prevents defaulting to SOC Module 1
  const nextAvailableModule = activeEnrollments.length > 0
    ? (courseFilteredProgress.find(p => p.status === "available")
      || enrolledProgress.find(p => p.status === "available"))
    : undefined;
  const currentModuleId = inProgressModule?.moduleId ?? nextAvailableModule?.moduleId;
  const currentModule = currentModuleId ? findModule(currentModuleId) : undefined;

  // Calculate real stats from user progress
  const completedModules = enrolledProgress.filter(p => p.status === "completed").length;
  const completedWithScores = enrolledProgress.filter(p => p.status === "completed" && p.score);
  const avgScore = completedWithScores.length > 0
    ? Math.round(completedWithScores.reduce((acc, p) => acc + (p.score || 0), 0) / completedWithScores.length)
    : 0;

  // Show loading state while fetching user data
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Header Section */}
        <section className="relative py-12 overflow-hidden">
          <CyberGrid className="absolute inset-0" />
          <GlowOrb className="top-0 right-1/4" size="lg" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
              {/* Welcome Message */}
              <div className="flex-1">
                <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
                  Welcome back, <span className="text-primary">{displayName}</span>
                </h1>
                <p className="text-muted-foreground mb-6">
                  Continue your journey to becoming a {journeyLabel}.
                </p>
                
                {/* User Identity Panel - Persistent across navigation */}
                <UserIdentityPanel className="max-w-md" />
              </div>

              {/* Quick Stats - Real data from user progress */}
              <div className="flex flex-wrap gap-4">
                <QuickStat icon={Clock} value={`${totalHours}h`} label="Learning Time" highlight={totalHours > 0} />
                <QuickStat icon={Flame} value={`${completedModules}/${allModules.length}`} label="Modules" />
                <QuickStat icon={Award} value={avgScore > 0 ? `${avgScore}%` : "—"} label="Avg Score" />
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Progress & Continue */}
              <div className="lg:col-span-2 space-y-8">
                {/* Continue Learning Card */}
                {currentModule && (
                  <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/30">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-sm text-primary font-medium mb-2">
                          {inProgressModule ? "Continue Learning" : "Up Next"}
                        </div>
                        <h2 className="font-display text-xl font-bold mb-2">
                          Module {currentModule.id}: {currentModule.title}
                        </h2>
                        <p className="text-sm text-muted-foreground mb-4">
                          {currentModule.subtitle}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{currentModule.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4" />
                            <span>{currentModule.labs} Labs</span>
                          </div>
                        </div>
                        <Link to={getModuleRoute(currentModule.id)}>
                          <Button className="bg-primary text-primary-foreground glow-primary">
                            <Play className="w-4 h-4 mr-2" />
                            {inProgressModule ? "Continue" : "Start Module"}
                          </Button>
                        </Link>
                      </div>
                      <div className="hidden md:block">
                        <div className="w-24 h-24 rounded-xl bg-primary/20 flex items-center justify-center">
                          <span className="font-mono text-4xl font-bold text-primary/50">
                            {String(currentModule.id).padStart(2, '0')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Progress Tracker */}
                <div>
                  <h2 className="font-display text-xl font-bold mb-6">Your Progress</h2>
                  <ProgressTracker 
                    progress={progress} 
                    currentStreak={0}
                    totalHoursSpent={totalHours}
                  />
                </div>
              </div>

              {/* Right Column - Activity & Quick Actions */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <h3 className="font-display font-semibold mb-4">Quick Actions</h3>
                  <div className="space-y-2">
                    <Link to="/cyber-range">
                      <ActionButton icon={Play} label="Enter Cyber Range" />
                    </Link>
                    <Link to="/assessment">
                      <ActionButton icon={Award} label="Practice Assessment" />
                    </Link>
                    <Link to="/curriculum">
                      <ActionButton icon={BookOpen} label="View Full Curriculum" />
                    </Link>
                    <Link to="/profile">
                      <ActionButton icon={Award} label="My Performance Report" />
                    </Link>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-semibold">Recent Activity</h3>
                    <Bell className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="space-y-3">
                    {completedModules === 0 ? (
                      <p className="text-sm text-muted-foreground">No activity yet. Start your first module!</p>
                    ) : (
                      progress
                        .filter(p => p.status === "completed" || p.status === "in_progress")
                        .slice(0, 4)
                        .map((p, index) => {
                          const mod = findModule(p.moduleId);
                          return (
                            <ActivityItem 
                              key={index}
                              type={p.status === "completed" ? "completed" : "started"}
                              module={`Module ${p.moduleId}: ${mod?.title || ""}`}
                              time={p.completedAt ? new Date(p.completedAt).toLocaleDateString() : "In progress"}
                            />
                          );
                        })
                    )}
                  </div>
                </div>

                {/* Upcoming */}
                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="w-4 h-4 text-primary" />
                    <h3 className="font-display font-semibold">What's Next</h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30">
                      <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                      <div>
                        <div className="font-medium">Complete Module 4</div>
                        <div className="text-xs text-muted-foreground">2 labs remaining</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30">
                      <div className="w-2 h-2 rounded-full bg-warning mt-1.5" />
                      <div>
                        <div className="font-medium">Stage 1 Assessment</div>
                        <div className="text-xs text-muted-foreground">After Module 6</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

const QuickStat = ({ 
  icon: Icon, 
  value, 
  label, 
  highlight = false 
}: { 
  icon: any; 
  value: string; 
  label: string; 
  highlight?: boolean;
}) => (
  <div className={`flex items-center gap-3 px-4 py-3 rounded-lg border ${
    highlight ? "bg-primary/10 border-primary/30" : "bg-card/50 border-border/50"
  }`}>
    <Icon className={`w-5 h-5 ${highlight ? "text-primary" : "text-muted-foreground"}`} />
    <div>
      <div className={`font-bold ${highlight ? "text-primary" : ""}`}>{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  </div>
);

const ActionButton = ({ icon: Icon, label }: { icon: any; label: string }) => (
  <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors group">
    <div className="flex items-center gap-3">
      <Icon className="w-4 h-4 text-primary" />
      <span className="text-sm font-medium">{label}</span>
    </div>
    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
  </button>
);

const ActivityItem = ({ type, module, time }: { type: string; module: string; time: string }) => {
  const typeConfig = {
    completed: { color: "bg-success", icon: "✓" },
    started: { color: "bg-primary", icon: "▶" },
    lab: { color: "bg-info", icon: "🔬" },
    achievement: { color: "bg-warning", icon: "🏆" }
  };

  const config = typeConfig[type as keyof typeof typeConfig] || typeConfig.completed;

  return (
    <div className="flex items-start gap-3 text-sm">
      <div className={`w-6 h-6 rounded-full ${config.color}/20 flex items-center justify-center flex-shrink-0`}>
        <span className="text-xs">{config.icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium truncate">{module}</div>
        <div className="text-xs text-muted-foreground">{time}</div>
      </div>
    </div>
  );
};

export default Dashboard;
