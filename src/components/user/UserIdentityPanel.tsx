// ================================================================
// UserIdentityPanel - Persistent user identity display
// Shows: Name, SSID, Active Course(s), Progress, Last Activity
// Required by governance: Must persist across refresh, navigation, reconnect
// ================================================================

import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useUserProfile, getDisplayName } from "@/hooks/useUserProfile";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { useUserProgress } from "@/hooks/useUserProgress";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { courses, type CourseCode } from "@/data/courses";
import { User, BookOpen, Activity, Clock, Shield, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface UserIdentityPanelProps {
  className?: string;
  compact?: boolean;
}

export const UserIdentityPanel = ({ className, compact = false }: UserIdentityPanelProps) => {
  const navigate = useNavigate();
  const { user, isAdmin, roleLoading } = useAuth();
  const { profile, loading: profileLoading } = useUserProfile();
  const { enrollments, loading: enrollmentLoading } = useCourseEnrollment();
  const { progress, loading: progressLoading } = useUserProgress();

  const loading = profileLoading || enrollmentLoading || progressLoading || roleLoading;

  // Generate User SSID from user ID
  const ssid = useMemo(() => {
    if (!user?.id) return "—";
    return `SX-${user.id.slice(0, 6).toUpperCase()}`;
  }, [user?.id]);

  // Get display name
  const displayName = getDisplayName(profile);

  // Get active course enrollments
  const activeEnrollments = useMemo(() => {
    return enrollments.filter(e => e.isActive);
  }, [enrollments]);

  // Calculate overall progress
  const progressSummary = useMemo(() => {
    if (!progress || progress.length === 0) {
      return { completed: 0, inProgress: 0, total: 0, percentage: 0 };
    }
    const completed = progress.filter(p => p.status === "completed").length;
    const inProgress = progress.filter(p => p.status === "in_progress").length;
    const total = progress.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, inProgress, total, percentage };
  }, [progress]);

  // Last activity timestamp (based on completed modules)
  const lastActivity = useMemo(() => {
    if (!progress || progress.length === 0) return null;
    const sorted = [...progress]
      .filter(p => p.completedAt)
      .sort((a, b) => {
        const aTime = a.completedAt || "";
        const bTime = b.completedAt || "";
        return new Date(bTime).getTime() - new Date(aTime).getTime();
      });
    if (sorted.length === 0) return null;
    const latest = sorted[0].completedAt;
    if (!latest) return null;
    return new Date(latest);
  }, [progress]);

  if (!user) return null;

  if (loading) {
    return (
      <div className={cn("p-4 rounded-xl border border-border/50 bg-card/50", className)}>
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm">Loading profile...</span>
        </div>
      </div>
    );
  }

  if (compact) {
    return (
      <div className={cn("flex items-center gap-4 p-3 rounded-lg border border-border/50 bg-card/50", className)}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-4 h-4 text-primary" />
          </div>
          <div>
            <div className="font-medium text-sm">{displayName}</div>
            <div className="text-xs text-muted-foreground font-mono">{ssid}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {activeEnrollments.slice(0, 2).map(e => (
            <Badge key={e.courseCode} variant="secondary" className="text-xs">
              {e.courseCode.toUpperCase()}
            </Badge>
          ))}
          {activeEnrollments.length > 2 && (
            <Badge variant="outline" className="text-xs">+{activeEnrollments.length - 2}</Badge>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Activity className="w-3 h-3" />
          {progressSummary.percentage}%
        </div>
      </div>
    );
  }

  return (
    <div className={cn("p-6 rounded-xl border border-primary/20 bg-gradient-to-br from-card to-card/50", className)}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
            {isAdmin ? (
              <Shield className="w-6 h-6 text-amber-400" />
            ) : (
              <User className="w-6 h-6 text-primary" />
            )}
          </div>
          <div>
            <div className="font-display font-bold text-lg">{displayName}</div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="font-mono text-xs">
                {ssid}
              </Badge>
              {isAdmin && (
                <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 text-xs">
                  Admin
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Active Courses */}
      <div className="mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <BookOpen className="w-4 h-4" />
          <span>Enrolled Courses</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {activeEnrollments.length === 0 ? (
            <span className="text-sm text-muted-foreground">No courses assigned</span>
          ) : (
            activeEnrollments.map(enrollment => {
              const course = courses[enrollment.courseCode as CourseCode];
              return (
                <Badge 
                  key={enrollment.courseCode} 
                  variant="secondary"
                  className="px-3 py-1 cursor-pointer hover:bg-primary/20 hover:text-primary transition-colors"
                  onClick={() => navigate(`/curriculum?course=${enrollment.courseCode}`)}
                >
                  {course?.shortName || enrollment.courseCode.toUpperCase()}
                </Badge>
              );
            })
          )}
        </div>
      </div>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-muted-foreground flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Overall Progress
          </span>
          <span className="font-medium">{progressSummary.percentage}%</span>
        </div>
        <Progress value={progressSummary.percentage} className="h-2" />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>{progressSummary.completed} completed</span>
          <span>{progressSummary.inProgress} in progress</span>
        </div>
      </div>

      {/* Last Activity */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Clock className="w-4 h-4" />
        <span>Last Activity:</span>
        <span className="text-foreground">
          {lastActivity 
            ? lastActivity.toLocaleDateString(undefined, { 
                month: 'short', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })
            : "No activity yet"
          }
        </span>
      </div>
    </div>
  );
};

export default UserIdentityPanel;
