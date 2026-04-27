import { useMemo, useState } from "react";
import { usePortalRedirect } from "@/portal/usePortalRedirect";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { ProgressTracker } from "@/components/progress/ProgressTracker";
import { UserIdentityPanel } from "@/components/user/UserIdentityPanel";
import { Button } from "@/components/ui/button";
import { 
  Play, BookOpen, Clock, Award, Calendar,
  ChevronRight, Bell, Flame, Loader2, Lock, Shield, Zap, FlaskConical
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { modules } from "@/data/modules";
import { ccnaModules } from "@/data/ccnaModules";
import { msecModules } from "@/data/msecModules";
import { itsmModules } from "@/data/itsmModules";
import { linuxModules } from "@/data/linuxModules";
import { useUserProgress } from "@/hooks/useUserProgress";
import { useUserProfile, getDisplayName } from "@/hooks/useUserProfile";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { useTotalLearningHours } from "@/hooks/useTotalLearningHours";
import { useRBAC } from "@/hooks/useRBAC";
import { UpgradeModal } from "@/components/modals/UpgradeModal";
import { getModuleRoute, getCourseFromModuleId } from "@/lib/moduleRoutes";
import { allModuleLabs } from "@/simulation/labs/allModuleLabs";
import type { LabDefinition } from "@/simulation/labs/LabEngine";

// Curated list of beginner-friendly free preview labs
const FREE_PREVIEW_LAB_IDS = [
  'lab-m1-business-impact-simulation',
  'lab-m1-virtual-company-tour',
  'lab-alert-triage-001',
];

const Dashboard = () => {
  // Portal redirect: if user has a portal role, redirect to their portal
  usePortalRedirect();
  
  const { progress, loading: progressLoading } = useUserProgress();
  const { profile, loading: profileLoading } = useUserProfile();
  const { enrollments, loading: enrollmentLoading } = useCourseEnrollment();
  const { totalHours, lastActiveAt } = useTotalLearningHours();
  const { role, isDemoUser, isBootcampStudent, isAdmin, hasActiveCohort, loading: rbacLoading } = useRBAC();
  const navigate = useNavigate();
  const [showUpgrade, setShowUpgrade] = useState(false);

  const loading = progressLoading || profileLoading || enrollmentLoading || rbacLoading;
  const displayName = getDisplayName(profile);

  const allModules = [...modules, ...ccnaModules, ...msecModules, ...itsmModules, ...linuxModules];
  const findModule = (id: number) => allModules.find(m => m.id === id);

  const activeEnrollments = enrollments.filter(e => e.isActive);
  // Show full dashboard for admin or any user with active course enrollments
  const hasEnrollments = isAdmin || activeEnrollments.length > 0;

  // Pick a random free preview lab (stable per session via useMemo)
  const randomFreeLab = useMemo(() => {
    const allLabsFlat: LabDefinition[] = [];
    const labsRecord = allModuleLabs as Record<number, LabDefinition[]>;
    for (const labs of Object.values(labsRecord)) {
      allLabsFlat.push(...labs);
    }
    const freeLabs = allLabsFlat.filter(l => FREE_PREVIEW_LAB_IDS.includes(l.id));
    if (freeLabs.length === 0) return null;
    return freeLabs[Math.floor(Math.random() * freeLabs.length)];
  }, []);

  // Enrolled user logic
  const activeCourseNames: Record<string, string> = {
    soc: 'SOC L1 analyst',
    ccna: 'CCNA network engineer',
    cissp: 'Microsoft Security specialist',
    itsm: 'ITSM professional',
    ceh: 'ethical hacker',
    linux: 'Linux Security specialist',
  };
  const primaryCourse = activeEnrollments.length > 0 ? activeEnrollments[0].courseCode : 'soc';
  const journeyLabel = activeCourseNames[primaryCourse] || 'cybersecurity professional';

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
        return false;
      })
      .map(m => m.id)
  );

  const enrolledProgress = progress.filter(p => enrolledModuleIds.has(p.moduleId));

  const lastCourse = localStorage.getItem('sx_last_course');
  const courseFilteredProgress = lastCourse
    ? enrolledProgress.filter(p => getCourseFromModuleId(p.moduleId) === lastCourse)
    : enrolledProgress;

  const inProgressModule = courseFilteredProgress.find(p => p.status === "in_progress")
    || enrolledProgress.find(p => p.status === "in_progress");

  const nextAvailableModule = hasEnrollments
    ? (courseFilteredProgress.find(p => p.status === "available")
      || enrolledProgress.find(p => p.status === "available"))
    : undefined;
  const currentModuleId = inProgressModule?.moduleId ?? nextAvailableModule?.moduleId;
  const currentModule = currentModuleId ? findModule(currentModuleId) : undefined;

  const completedModules = enrolledProgress.filter(p => p.status === "completed").length;
  const completedWithScores = enrolledProgress.filter(p => p.status === "completed" && p.score);
  const avgScore = completedWithScores.length > 0
    ? Math.round(completedWithScores.reduce((acc, p) => acc + (p.score || 0), 0) / completedWithScores.length)
    : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // ===== UNENROLLED USER: Platform Overview =====
  if (!hasEnrollments) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          <section className="relative py-12 overflow-hidden">
            <CyberGrid className="absolute inset-0" />
            <GlowOrb className="top-0 right-1/4" size="lg" />
            <div className="container mx-auto px-4 relative z-10">
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
                Welcome, <span className="text-primary">{displayName}</span>
              </h1>
              <p className="text-muted-foreground mb-6">
                Explore the SHADOWXLAB simulation platform.
              </p>
              <UserIdentityPanel className="max-w-md" />
            </div>
          </section>

          <section className="py-8">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Platform Overview */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Free Preview Lab */}
                  {randomFreeLab && (
                    <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/30">
                      <div className="flex items-center gap-2 mb-3">
                        <FlaskConical className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium text-primary">Free Preview Lab</span>
                      </div>
                      <h2 className="font-display text-xl font-bold mb-2">{randomFreeLab.title}</h2>
                      <p className="text-sm text-muted-foreground mb-4">{randomFreeLab.description}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{randomFreeLab.duration} min</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Zap className="w-4 h-4" />
                          <span className="capitalize">{randomFreeLab.difficulty}</span>
                        </div>
                      </div>
                      <Link to={getModuleRoute(randomFreeLab.moduleId)}>
                        <Button className="bg-primary text-primary-foreground glow-primary">
                          <Play className="w-4 h-4 mr-2" />
                          Try Free Lab
                        </Button>
                      </Link>
                    </div>
                  )}

                  {/* Locked Courses Overview */}
                  <div>
                    <h2 className="font-display text-xl font-bold mb-6">Available Courses</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { name: "SOC Analyst Launchpad", modules: 19, icon: Shield, desc: "Alert triage, log analysis, incident response" },
                        { name: "CCNA Foundation", modules: 15, icon: Zap, desc: "Network fundamentals, routing, switching" },
                        { name: "Microsoft Security", modules: 20, icon: Shield, desc: "Entra ID, Defender, Sentinel, Purview" },
                        { name: "ITSM Professional", modules: 10, icon: BookOpen, desc: "Service desk, change management, SLAs" },
                      ].map(course => (
                        <button 
                          key={course.name} 
                          className="p-5 rounded-xl border border-border/50 bg-card/50 text-left blur-[0.5px] hover:blur-0 transition-all cursor-pointer"
                          onClick={() => setShowUpgrade(true)}
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center">
                              <Lock className="w-5 h-5 text-muted-foreground" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-sm">{course.name}</h3>
                              <p className="text-xs text-muted-foreground">{course.modules} Modules</p>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">{course.desc}</p>
                          <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                            <Lock className="w-3 h-3" />
                            <span>Enrollment required. Contact admin for access.</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div className="p-6 rounded-xl bg-card border border-border/50">
                    <h3 className="font-display font-semibold mb-4">Quick Links</h3>
                    <div className="space-y-2">
                      <Link to="/curriculum">
                        <ActionButton icon={BookOpen} label="View Curriculum" />
                      </Link>
                      <Link to="/contact">
                        <ActionButton icon={Bell} label="Request Cohort Access" />
                      </Link>
                      <Link to="/contact">
                        <ActionButton icon={Bell} label="Request Access" />
                      </Link>
                    </div>
                  </div>

                  <div className="p-6 rounded-xl bg-primary/5 border border-primary/20 text-center">
                    <Lock className="w-8 h-8 mx-auto mb-3 text-primary" />
                    <h3 className="font-display font-semibold mb-2">Full Access</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Contact your admin to get enrolled in a course.
                    </p>
                    <Button variant="outline" size="sm" className="border-primary/30 text-primary" onClick={() => setShowUpgrade(true)}>
                      Apply Now
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <UpgradeModal open={showUpgrade} onOpenChange={setShowUpgrade} />
        <Footer />
      </div>
    );
  }

  // ===== ENROLLED USER: Full Dashboard =====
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
              <div className="flex-1">
                <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
                  Welcome back, <span className="text-primary">{displayName}</span>
                </h1>
                <p className="text-muted-foreground mb-6">
                  Continue your journey to becoming a {journeyLabel}.
                </p>
                <UserIdentityPanel className="max-w-md" />
              </div>

              <div className="flex flex-wrap gap-4">
                <QuickStat icon={Clock} value={`${totalHours}h`} label="Learning Time" highlight={totalHours > 0} />
                <QuickStat icon={Flame} value={`${completedModules}/${enrolledModuleIds.size}`} label="Modules" />
                <QuickStat icon={Award} value={avgScore > 0 ? `${avgScore}%` : "—"} label="Avg Score" />
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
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

                <div>
                  <h2 className="font-display text-xl font-bold mb-6">Your Progress</h2>
                  <ProgressTracker 
                    progress={progress} 
                    currentStreak={0}
                    totalHoursSpent={totalHours}
                  />
                </div>
              </div>

              <div className="space-y-6">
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
