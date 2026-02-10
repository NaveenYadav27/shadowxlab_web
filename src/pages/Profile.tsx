// Learner Profile Report Page
import { useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/hooks/useAuth";
import { useUserProfile, getDisplayName } from "@/hooks/useUserProfile";
import { useUserProgress } from "@/hooks/useUserProgress";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { modules } from "@/data/modules";
import { ccnaModules } from "@/data/ccnaModules";
import { msecModules } from "@/data/msecModules";
import { itsmModules } from "@/data/itsmModules";
import { Progress } from "@/components/ui/progress";
import { 
  User, BookOpen, Clock, Award, FlaskConical, Shield, Network, 
  ShieldCheck, Headset, Loader2, BarChart3, Target, TrendingUp
} from "lucide-react";

const courseConfig: Record<string, { name: string; icon: React.ReactNode; color: string }> = {
  soc: { name: "SOC Analyst L1", icon: <Shield className="w-5 h-5" />, color: "text-primary" },
  ccna: { name: "CCNA Networking", icon: <Network className="w-5 h-5" />, color: "text-cyan-400" },
  cissp: { name: "Microsoft Security", icon: <ShieldCheck className="w-5 h-5" />, color: "text-amber-400" },
  itsm: { name: "IT Service Management", icon: <Headset className="w-5 h-5" />, color: "text-violet-400" },
};

function getModulesForCourse(code: string) {
  switch (code) {
    case "soc": return modules;
    case "ccna": return ccnaModules;
    case "cissp": return msecModules;
    case "itsm": return itsmModules;
    default: return [];
  }
}

function getModuleIdRange(code: string): [number, number] {
  switch (code) {
    case "soc": return [1, 99];
    case "ccna": return [101, 199];
    case "cissp": return [201, 299];
    case "itsm": return [401, 499];
    default: return [0, 0];
  }
}

export default function Profile() {
  const { user } = useAuth();
  const { profile, loading: profileLoading } = useUserProfile();
  const { progress, loading: progressLoading } = useUserProgress();
  const { enrollments, loading: enrollLoading } = useCourseEnrollment();
  const displayName = getDisplayName(profile);

  // Fetch total learning hours
  const { data: sessionData } = useQuery({
    queryKey: ["learning-hours", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("learning_sessions")
        .select("course_code, duration_seconds")
        .eq("user_id", user!.id);
      return data || [];
    },
  });

  const totalHours = useMemo(() => {
    if (!sessionData) return 0;
    const totalSeconds = sessionData.reduce((sum, s) => sum + (s.duration_seconds || 0), 0);
    return Math.round((totalSeconds / 3600) * 10) / 10;
  }, [sessionData]);

  const hoursByCourse = useMemo(() => {
    if (!sessionData) return {};
    const map: Record<string, number> = {};
    sessionData.forEach((s) => {
      map[s.course_code] = (map[s.course_code] || 0) + (s.duration_seconds || 0);
    });
    Object.keys(map).forEach((k) => { map[k] = Math.round((map[k] / 3600) * 10) / 10; });
    return map;
  }, [sessionData]);

  const activeEnrollments = enrollments.filter((e) => e.isActive);

  const loading = profileLoading || progressLoading || enrollLoading;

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
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Profile Header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold">{displayName}</h1>
              <p className="text-muted-foreground text-sm">{user?.email}</p>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatCard icon={BookOpen} label="Courses Enrolled" value={String(activeEnrollments.length)} />
            <StatCard icon={Target} label="Modules Completed" value={String(progress.filter(p => p.status === "completed").length)} />
            <StatCard icon={FlaskConical} label="Labs Completed" value={String(progress.reduce((sum, p) => sum + p.completedLabs, 0))} />
            <StatCard icon={Clock} label="Total Hours" value={totalHours > 0 ? `${totalHours}h` : "—"} />
          </div>

          {/* Course-wise Breakdown */}
          <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            Course Performance
          </h2>

          {activeEnrollments.length === 0 ? (
            <div className="p-8 rounded-xl bg-card border border-border/50 text-center text-muted-foreground">
              No active enrollments. Contact your administrator to get enrolled in a course.
            </div>
          ) : (
            <div className="space-y-6 mb-10">
              {activeEnrollments.map((enrollment) => {
                const code = enrollment.courseCode;
                const config = courseConfig[code];
                if (!config) return null;
                const courseModules = getModulesForCourse(code);
                const [minId, maxId] = getModuleIdRange(code);
                const courseProgress = progress.filter(
                  (p) => p.moduleId >= minId && p.moduleId <= maxId
                );
                const completed = courseProgress.filter((p) => p.status === "completed").length;
                const pct = courseModules.length > 0 ? Math.round((completed / courseModules.length) * 100) : 0;
                const labsDone = courseProgress.reduce((s, p) => s + p.completedLabs, 0);
                const totalLabs = courseModules.reduce((s, m) => s + m.labs, 0);
                const hours = hoursByCourse[code] || 0;

                return (
                  <div key={code} className="p-5 rounded-xl bg-card border border-border/50">
                    <div className="flex items-center gap-3 mb-4">
                      <span className={config.color}>{config.icon}</span>
                      <h3 className="font-display font-semibold text-lg">{config.name}</h3>
                      <span className="ml-auto text-sm text-muted-foreground">{hours > 0 ? `${hours}h spent` : ""}</span>
                    </div>
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Module Completion</span>
                        <span className="font-medium">{completed}/{courseModules.length} ({pct}%)</span>
                      </div>
                      <Progress value={pct} className="h-2" />
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Modules</span>
                        <div className="font-semibold">{completed}/{courseModules.length}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Labs</span>
                        <div className="font-semibold">{labsDone}/{totalLabs}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Avg Score</span>
                        <div className="font-semibold">
                          {(() => {
                            const scored = courseProgress.filter(p => p.score);
                            return scored.length > 0
                              ? `${Math.round(scored.reduce((s, p) => s + (p.score || 0), 0) / scored.length)}%`
                              : "—";
                          })()}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Skill Areas */}
          <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Skill Areas Covered
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
            {activeEnrollments.map((e) => {
              const topics = getModulesForCourse(e.courseCode).flatMap((m) => m.topics?.slice(0, 2) || []);
              return topics.slice(0, 4).map((topic, i) => (
                <div key={`${e.courseCode}-${i}`} className="px-3 py-2 rounded-lg bg-secondary/30 text-sm text-foreground">
                  {topic}
                </div>
              ));
            })}
          </div>

          {/* Future-Ready Placeholders */}
          <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            Coming Soon
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <PlaceholderCard title="Quizzes" description="Module-end knowledge checks" />
            <PlaceholderCard title="Assessments" description="Stage-level skill evaluations" />
            <PlaceholderCard title="Capstone Project" description="Final comprehensive project" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="p-4 rounded-xl bg-card border border-border/50 text-center">
      <Icon className="w-5 h-5 text-primary mx-auto mb-2" />
      <div className="font-display text-2xl font-bold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function PlaceholderCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="p-5 rounded-xl bg-card/50 border border-dashed border-border/50 text-center opacity-60">
      <div className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-3">
        <Award className="w-5 h-5 text-muted-foreground" />
      </div>
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-xs text-muted-foreground">{description}</p>
      <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded bg-muted text-muted-foreground">Coming Soon</span>
    </div>
  );
}
