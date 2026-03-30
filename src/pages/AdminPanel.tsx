// Admin Panel with User Management, Course Enrollment, Module Assignment, Support, and Audit Log
import { useState, useEffect, useMemo } from "react";
import AdminSupportDashboard from "@/components/support/AdminSupportDashboard";
import { AstraNovaVisitorAnalytics } from "@/components/astranova/AstraNovaVisitorAnalytics";
import { PlatformTrafficDashboard } from "@/components/admin/PlatformTrafficDashboard";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useAccess } from "@/hooks/useAccess";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { modules } from "@/data/modules";
import { ccnaModules } from "@/data/ccnaModules";
import { msecModules } from "@/data/msecModules";
import { itsmModules } from "@/data/itsmModules";
import { linuxModules } from "@/data/linuxModules";
import { courses, getActiveCourses, type CourseCode } from "@/data/courses";
import { assignModuleToUser, removeModuleFromUser } from "@/hooks/useModuleAssignment";
import { assignAnalystTier, removeAnalystTier, ANALYST_TIER_OPTIONS, type AnalystTier } from "@/hooks/useAnalystRole";
import { toggleAIMentorForUser } from "@/hooks/useAIMentorAccess";
import { PageAccessManager } from "@/components/admin/PageAccessManager";
import { 
  UserPlus, Users, Shield, RefreshCw, Send, 
  CheckCircle2, XCircle,
  FileText, BookOpen, GraduationCap, Search,
  Trash2, UserX, UserCheck, BarChart3, Activity,
  Eye, ChevronDown, ChevronUp, ShieldAlert, KeyRound, Bot, Lock
} from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

interface UserProfile {
  user_id: string;
  display_name: string | null;
  email_verified: boolean;
  registration_country: string | null;
  is_blocked: boolean;
  created_at: string;
  status: string;
}

interface VisitorFeedback {
  user_id: string;
  primary_goal: string;
  experience_level: string;
  commitment_level: string;
  seriousness_score: number;
  submitted_at: string;
}

interface DemoAccess {
  user_id: string;
  demo_start_time: string | null;
  demo_time_used_seconds: number;
  demo_expired: boolean;
}

interface AdminInvitation {
  user_id: string;
  status: string;
  access_level: string;
  invited_at: string;
}

interface AuditLogEntry {
  id: string;
  user_id: string | null;
  event_type: string;
  country: string | null;
  reason: string | null;
  metadata: unknown;
  created_at: string;
}

interface ModuleAssignment {
  id: string;
  user_id: string;
  module_id: number;
  course_code: string;
  is_active: boolean;
}

interface CourseEnrollment {
  id: string;
  user_id: string;
  course_code: string;
  enrolled_at: string;
  is_active: boolean;
}

interface UserProgress {
  user_id: string;
  module_id: number;
  status: string;
  completed_labs: number;
  score: number | null;
}

interface EnrichedUser {
  user_id: string;
  email: string;
  ssid: string;
  profile: UserProfile | null;
  feedback: VisitorFeedback | null;
  demoAccess: DemoAccess | null;
  invitation: AdminInvitation | null;
  enrollments: CourseEnrollment[];
  progress: UserProgress[];
}

// Module data map by course code
const courseModuleMap: Record<string, { id: number; title: string }[]> = {
  soc: modules.map(m => ({ id: m.id, title: m.title })),
  ccna: ccnaModules.map(m => ({ id: m.id, title: m.title })),
  cissp: msecModules.map(m => ({ id: m.id, title: m.title })),
  itsm: itsmModules.map(m => ({ id: m.id, title: m.title })),
  linux: linuxModules.map(m => ({ id: m.id, title: m.title })),
};

const AdminPanel = () => {
  const { user, isAdmin, loading, profileLoading } = useAccess();
  const roleFetched = !profileLoading;
  const navigate = useNavigate();
  const { toast } = useToast();

  const [users, setUsers] = useState<EnrichedUser[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [moduleAssignments, setModuleAssignments] = useState<ModuleAssignment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [assigningModules, setAssigningModules] = useState(false);

  // User detail drawer
  const [detailUser, setDetailUser] = useState<EnrichedUser | null>(null);
  const [detailTab, setDetailTab] = useState<"overview" | "courses" | "modules" | "access" | "assignment" | "mentor">("overview");
  const [expandedCourseModules, setExpandedCourseModules] = useState<string[]>([]);

  // Create student form
  const [newEmail, setNewEmail] = useState("");
  const [newFullName, setNewFullName] = useState("");
  const [selectedCourses, setSelectedCourses] = useState<CourseCode[]>([]);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [courseFilter, setCourseFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Mentor feedback form
  const [mentorStruggle, setMentorStruggle] = useState("");
  const [mentorErrors, setMentorErrors] = useState("");
  const [mentorAssessment, setMentorAssessment] = useState("");
  const [mentorRecommendation, setMentorRecommendation] = useState<string>("");

  // Enrollment management
  const [enrollingCourse, setEnrollingCourse] = useState(false);

  // Learning sessions
  const [learningSessions, setLearningSessions] = useState<any[]>([]);

  // Analyst tier assignments
  const [analystTierMap, setAnalystTierMap] = useState<Record<string, AnalystTier | null>>({});

  // Default course map per user
  const [defaultCourseMap, setDefaultCourseMap] = useState<Record<string, string | null>>({});

  // AI Mentor access map per user
  const [mentorAccessMap, setMentorAccessMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!loading && roleFetched && !isAdmin) {
      navigate("/");
    }
  }, [loading, roleFetched, isAdmin, navigate]);

  useEffect(() => {
    if (isAdmin) {
      fetchAllData();
      fetchLearningSessions();
    }
  }, [isAdmin]);

  const fetchAllData = async () => {
    setIsLoading(true);
    await Promise.all([fetchUsers(), fetchAuditLogs(), fetchModuleAssignments(), fetchAnalystTiers(), fetchDefaultCourses(), fetchMentorAccess()]);
    setIsLoading(false);
  };

  const fetchMentorAccess = async () => {
    const { data } = await supabase.from('ai_mentor_access').select('user_id, is_enabled');
    const map: Record<string, boolean> = {};
    (data || []).forEach((d: any) => { map[d.user_id] = d.is_enabled; });
    setMentorAccessMap(map);
  };

  const handleToggleMentor = async (userId: string, enabled: boolean) => {
    if (!user) return;
    const result = await toggleAIMentorForUser(userId, enabled, user.id);
    if (result.success) {
      setMentorAccessMap(prev => ({ ...prev, [userId]: enabled }));
      toast({ title: enabled ? "AI Mentor Enabled" : "AI Mentor Disabled" });
    } else {
      toast({ title: "Error", description: result.error, variant: "destructive" });
    }
  };

  const fetchAnalystTiers = async () => {
    const { data } = await supabase
      .from('analyst_role_assignments')
      .select('user_id, analyst_tier, is_active');
    const map: Record<string, AnalystTier | null> = {};
    (data || []).forEach(d => {
      if (d.is_active) map[d.user_id] = d.analyst_tier as AnalystTier;
    });
    setAnalystTierMap(map);
  };

  const fetchDefaultCourses = async () => {
    const { data } = await supabase
      .from('user_profiles')
      .select('user_id, default_course');
    const map: Record<string, string | null> = {};
    (data || []).forEach((d: any) => {
      if (d.default_course) map[d.user_id] = d.default_course;
    });
    setDefaultCourseMap(map);
  };

  const handleSetDefaultCourse = async (userId: string, courseCode: string | null) => {
    const { error } = await supabase
      .from('user_profiles')
      .update({ default_course: courseCode } as any)
      .eq('user_id', userId);
    if (error) {
      toast({ title: "Error", description: "Failed to set default course", variant: "destructive" });
      return;
    }
    setDefaultCourseMap(prev => ({ ...prev, [userId]: courseCode }));
    toast({ title: "Default Course Updated", description: courseCode ? `Set to ${courseCode.toUpperCase()}` : "Cleared" });
  };

  const handleAssignAnalystTier = async (userId: string, tier: AnalystTier | 'remove') => {
    if (tier === 'remove') {
      const { error } = await removeAnalystTier(userId);
      if (error) {
        toast({ title: "Error", description: error.message, variant: "destructive" });
      } else {
        toast({ title: "Analyst Tier Removed", description: "SOC role assignment cleared." });
        setAnalystTierMap(prev => ({ ...prev, [userId]: null }));
      }
    } else {
      const { error } = await assignAnalystTier(userId, tier, user?.id || '');
      if (error) {
        toast({ title: "Error", description: error.message, variant: "destructive" });
      } else {
        toast({ title: "Analyst Tier Assigned", description: `User assigned as ${ANALYST_TIER_OPTIONS.find(o => o.value === tier)?.label}` });
        setAnalystTierMap(prev => ({ ...prev, [userId]: tier }));
      }
    }
  };

  const fetchModuleAssignments = async () => {
    const { data } = await supabase
      .from("user_module_assignments")
      .select("*")
      .order("assigned_at", { ascending: false });
    setModuleAssignments(data || []);
  };

  const fetchUsers = async () => {
    const { data: profiles } = await supabase
      .from("user_profiles")
      .select("*")
      .order("created_at", { ascending: false });

    if (!profiles) { setUsers([]); return; }

    const userIds = profiles.map(p => p.user_id);

    const [feedbackRes, demoRes, invitationRes, enrollmentRes, progressRes, authUsersRes, studentsRes] = await Promise.all([
      supabase.from("visitor_feedback").select("*").in("user_id", userIds),
      supabase.from("demo_access").select("*").in("user_id", userIds),
      supabase.from("admin_invitations").select("*").in("user_id", userIds),
      supabase.from("course_enrollments").select("*").in("user_id", userIds),
      supabase.from("user_progress").select("*").in("user_id", userIds),
      supabase.functions.invoke("admin-list-users"),
      supabase.from("students").select("user_id, email, full_name").in("user_id", userIds),
    ]);

    const authEmailMap = new Map<string, string>();
    if (authUsersRes.data?.users) {
      for (const u of authUsersRes.data.users) {
        authEmailMap.set(u.id, u.email);
      }
    }

    const feedbackMap = new Map(feedbackRes.data?.map(f => [f.user_id, f]));
    const demoMap = new Map(demoRes.data?.map(d => [d.user_id, d]));
    const invitationMap = new Map(invitationRes.data?.map(i => [i.user_id, i]));
    const studentMap = new Map(studentsRes.data?.map(s => [s.user_id, s]));
    
    const enrollmentsByUser = new Map<string, CourseEnrollment[]>();
    (enrollmentRes.data || []).forEach(e => {
      const list = enrollmentsByUser.get(e.user_id) || [];
      list.push(e);
      enrollmentsByUser.set(e.user_id, list);
    });

    const progressByUser = new Map<string, UserProgress[]>();
    (progressRes.data || []).forEach(p => {
      const list = progressByUser.get(p.user_id) || [];
      list.push(p);
      progressByUser.set(p.user_id, list);
    });

    const enrichedUsers: EnrichedUser[] = profiles.map(profile => {
      const student = studentMap.get(profile.user_id);
      const authEmail = authEmailMap.get(profile.user_id);
      return {
        user_id: profile.user_id,
        email: authEmail || student?.email || profile.user_id.slice(0, 8),
        ssid: `SX-${profile.user_id.slice(0, 6).toUpperCase()}`,
        profile,
        feedback: feedbackMap.get(profile.user_id) || null,
        demoAccess: demoMap.get(profile.user_id) || null,
        invitation: invitationMap.get(profile.user_id) || null,
        enrollments: enrollmentsByUser.get(profile.user_id) || [],
        progress: progressByUser.get(profile.user_id) || [],
      };
    });

    setUsers(enrichedUsers);
  };

  const fetchAuditLogs = async () => {
    const { data } = await supabase.from("audit_log").select("*").order("created_at", { ascending: false }).limit(100);
    setAuditLogs(data || []);
  };

  const fetchLearningSessions = async () => {
    const { data } = await supabase.from("learning_sessions").select("*").order("started_at", { ascending: false }).limit(500);
    setLearningSessions(data || []);
  };

  // 3-tier user segmentation:
  // Subscribed = has active course enrollments (paid users)
  // Demo Users = approved/invited but no active enrollments (approved, not yet paid)
  // Registered = not approved or invited at all
  const isSubscribedUser = (u: EnrichedUser) => {
    return u.enrollments.some(e => e.is_active);
  };

  const isDemoUser = (u: EnrichedUser) => {
    if (isSubscribedUser(u)) return false;
    return (
      u.invitation?.status === "accepted" ||
      u.invitation?.status === "pending" ||
      u.profile?.status === "approved"
    );
  };

  const isRegisteredUser = (u: EnrichedUser) => {
    return !isSubscribedUser(u) && !isDemoUser(u);
  };

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesEmail = u.email.toLowerCase().includes(query);
        const matchesName = u.profile?.display_name?.toLowerCase().includes(query);
        const matchesSsid = u.ssid.toLowerCase().includes(query);
        if (!matchesEmail && !matchesName && !matchesSsid) return false;
      }
      if (courseFilter !== "all") {
        const hasEnrollment = u.enrollments.some(e => e.course_code === courseFilter && e.is_active);
        if (!hasEnrollment) return false;
      }
      if (statusFilter !== "all") {
        if (statusFilter === "blocked" && !u.profile?.is_blocked) return false;
        if (statusFilter === "verified" && !u.profile?.email_verified) return false;
        if (statusFilter === "demo" && !u.demoAccess?.demo_start_time) return false;
        if (statusFilter === "enrolled" && u.enrollments.filter(e => e.is_active).length === 0) return false;
        if (statusFilter === "registered" && !isRegisteredUser(u)) return false;
        if (statusFilter === "subscribed" && !isSubscribedUser(u)) return false;
        if (statusFilter === "demo_users" && !isDemoUser(u)) return false;
      }
      return true;
    });
  }, [users, searchQuery, courseFilter, statusFilter]);

  const subscribedUsers = useMemo(() => filteredUsers.filter(isSubscribedUser), [filteredUsers]);
  const demoUsers = useMemo(() => filteredUsers.filter(isDemoUser), [filteredUsers]);
  const registeredUsers = useMemo(() => filteredUsers.filter(isRegisteredUser), [filteredUsers]);

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCourses.length === 0) {
      toast({ title: "Course Selection Required", description: "You must assign at least one course.", variant: "destructive" });
      return;
    }
    setIsCreating(true);
    const response = await supabase.functions.invoke("create-student", {
      body: { email: newEmail, fullName: newFullName || undefined, courses: selectedCourses },
    });
    if (response.error || response.data?.error) {
      toast({ title: response.data?.existing ? "User Already Exists" : "Error", description: response.data?.error || response.error?.message || "Failed to invite student", variant: "destructive" });
    } else {
      toast({ title: "Invitation Sent", description: `Invitation sent to ${newEmail} with ${selectedCourses.length} course(s) assigned.` });
      setNewEmail(""); setNewFullName(""); setSelectedCourses([]);
      fetchUsers();
    }
    setIsCreating(false);
  };

  const handleEnrollInCourse = async (userId: string, courseCode: CourseCode) => {
    setEnrollingCourse(true);
    const { error } = await supabase.from("course_enrollments").upsert({
      user_id: userId, course_code: courseCode, enrolled_by: user?.id, is_active: true,
    }, { onConflict: 'user_id,course_code' });
    if (error) {
      toast({ title: "Enrollment Failed", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Course Enrolled", description: `User enrolled in ${courses[courseCode].shortName}` });
      await fetchUsers();
      // Update detail user if open
      if (detailUser?.user_id === userId) {
        setDetailUser(prev => prev ? { ...prev, enrollments: [...prev.enrollments.filter(e => e.course_code !== courseCode), { id: '', user_id: userId, course_code: courseCode, enrolled_at: new Date().toISOString(), is_active: true }] } : prev);
      }
    }
    setEnrollingCourse(false);
  };

  const handleUnenrollFromCourse = async (userId: string, courseCode: CourseCode) => {
    const { error } = await supabase.from("course_enrollments").update({ is_active: false }).eq("user_id", userId).eq("course_code", courseCode);
    if (error) {
      toast({ title: "Unenroll Failed", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Course Removed", description: `User unenrolled from ${courseCode.toUpperCase()}` });
      await fetchUsers();
      if (detailUser?.user_id === userId) {
        setDetailUser(prev => prev ? { ...prev, enrollments: prev.enrollments.map(e => e.course_code === courseCode ? { ...e, is_active: false } : e) } : prev);
      }
    }
  };

  const handleInviteUser = async (targetUserId: string) => {
    const response = await supabase.functions.invoke("admin-invite-user", { body: { target_user_id: targetUserId } });
    if (response.error || response.data?.error) {
      toast({ title: "Error", description: response.data?.error || "Failed to send invitation", variant: "destructive" });
    } else {
      toast({ title: "Invitation Sent", description: "User has been invited for full access." });
      fetchUsers();
    }
  };

  const handleUserAction = async (targetUserId: string, action: "delete" | "suspend" | "reactivate") => {
    const response = await supabase.functions.invoke("admin-delete-user", { body: { target_user_id: targetUserId, action } });
    if (response.error || response.data?.error) {
      toast({ title: "Error", description: response.data?.error || response.error?.message || `Failed to ${action} user`, variant: "destructive" });
    } else {
      const messages = {
        delete: { title: "User Deleted", desc: "User has been permanently removed." },
        suspend: { title: "User Suspended", desc: "User can no longer access the platform." },
        reactivate: { title: "User Reactivated", desc: "User access has been restored." },
      };
      toast({ title: messages[action].title, description: messages[action].desc });
      if (action === "delete") setDetailUser(null);
      fetchUsers(); fetchAuditLogs();
    }
  };

  const handleResetPassword = async (targetUserId: string) => {
    const newPassword = prompt("Enter new password for user (min 8 characters):");
    if (!newPassword || newPassword.length < 8) {
      toast({ title: "Invalid Password", description: "Password must be at least 8 characters.", variant: "destructive" });
      return;
    }
    const response = await supabase.functions.invoke("admin-reset-password", {
      body: { target_user_id: targetUserId, new_password: newPassword },
    });
    if (response.error || response.data?.error) {
      toast({ title: "Error", description: response.data?.error || response.error?.message || "Failed to reset password", variant: "destructive" });
    } else {
      toast({ title: "Password Reset", description: "User password has been updated successfully." });
    }
  };

  const handleSubmitMentorFeedback = async () => {
    if (!detailUser || !mentorRecommendation) return;
    const response = await supabase.functions.invoke("submit-mentor-feedback", {
      body: { target_user_id: detailUser.user_id, struggle_areas: mentorStruggle, decision_errors: mentorErrors, suitability_assessment: mentorAssessment, recommendation: mentorRecommendation },
    });
    if (response.error || response.data?.error) {
      toast({ title: "Error", description: response.data?.error || "Failed to submit feedback", variant: "destructive" });
    } else {
      toast({ title: "Feedback Submitted", description: "Mentor feedback has been recorded." });
      setMentorStruggle(""); setMentorErrors(""); setMentorAssessment(""); setMentorRecommendation("");
    }
  };

  const getUserLearningHours = (userId: string) => {
    const totalSeconds = learningSessions.filter(s => s.user_id === userId).reduce((acc, s) => acc + (s.duration_seconds || 0), 0);
    return Math.round(totalSeconds / 3600 * 10) / 10;
  };

  const getLastActive = (userId: string) => {
    const userSessions = learningSessions.filter(s => s.user_id === userId);
    return userSessions.length > 0 ? userSessions[0].started_at : null;
  };

  const getStatusBadge = (u: EnrichedUser) => {
    if (u.profile?.is_blocked) return <Badge variant="destructive">Blocked</Badge>;
    if (u.invitation?.status === "accepted") return <Badge className="bg-success">Full Access</Badge>;
    if (u.invitation?.status === "pending") return <Badge variant="secondary">Invited</Badge>;
    if (u.demoAccess?.demo_expired) return <Badge variant="outline">Demo Expired</Badge>;
    if (u.demoAccess?.demo_start_time) return <Badge className="bg-warning text-warning-foreground">In Demo</Badge>;
    if (u.feedback) return <Badge variant="outline">Feedback Done</Badge>;
    if (u.profile?.email_verified) return <Badge variant="outline">Email Verified</Badge>;
    return <Badge variant="outline">Registered</Badge>;
  };

  const getUserProgressSummary = (u: EnrichedUser) => {
    const completed = u.progress.filter(p => p.status === "completed").length;
    const enrolledCourses = u.enrollments.filter(e => e.is_active).map(e => e.course_code);
    const allCourseModules = [...modules, ...ccnaModules, ...msecModules, ...itsmModules, ...linuxModules];
    const enrolledModuleCount = enrolledCourses.length > 0
      ? allCourseModules.filter(m => {
          const id = m.id;
          if (id >= 1 && id <= 99 && enrolledCourses.includes('soc')) return true;
          if (id >= 101 && id <= 199 && enrolledCourses.includes('ccna')) return true;
          if (id >= 201 && id <= 299 && enrolledCourses.includes('cissp')) return true;
          if (id >= 401 && id <= 499 && enrolledCourses.includes('itsm')) return true;
          if (id >= 501 && id <= 599 && enrolledCourses.includes('linux')) return true;
          return false;
        }).length
      : 0;
    const total = enrolledModuleCount || u.progress.length || 0;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  };

  const handleModuleToggle = async (userId: string, moduleId: number, courseCode: CourseCode, checked: boolean) => {
    setAssigningModules(true);
    if (checked) {
      await assignModuleToUser(userId, moduleId, courseCode, user?.id || '');
    } else {
      await removeModuleFromUser(userId, moduleId, courseCode);
    }
    await fetchModuleAssignments();
    setAssigningModules(false);
    toast({ title: checked ? "Module Assigned" : "Module Removed", description: `Module ${moduleId} ${checked ? 'assigned' : 'removed'}.` });
  };

  const toggleCourseModuleExpand = (code: string) => {
    setExpandedCourseModules(prev => prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]);
  };

  // Refresh detail user when users list updates
  useEffect(() => {
    if (detailUser) {
      const updated = users.find(u => u.user_id === detailUser.user_id);
      if (updated) setDetailUser(updated);
    }
  }, [users]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-pulse text-primary">Loading...</div></div>;
  }

  if (!isAdmin) return null;

  const activeCourses = getActiveCourses();

  // ===== USER DETAIL DRAWER =====
  const renderUserDetailDialog = () => {
    if (!detailUser) return null;
    const u = detailUser;
    const progressSummary = getUserProgressSummary(u);
    const hours = getUserLearningHours(u.user_id);
    const lastActive = getLastActive(u.user_id);
    const userModuleAssignments = moduleAssignments.filter(a => a.user_id === u.user_id && a.is_active);

    return (
      <Dialog open={!!detailUser} onOpenChange={(open) => { if (!open) setDetailUser(null); }}>
        <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                {(u.profile?.display_name || u.email)[0]?.toUpperCase()}
              </div>
              <div>
                <div className="text-lg">{u.profile?.display_name || "Unnamed User"}</div>
                <div className="text-sm font-normal text-muted-foreground">{u.email}</div>
              </div>
            </DialogTitle>
            <DialogDescription className="flex items-center gap-2 pt-1">
              <Badge variant="outline" className="font-mono text-xs">{u.ssid}</Badge>
              {getStatusBadge(u)}
              <span className="text-xs text-muted-foreground ml-auto">
                Joined {u.profile?.created_at ? new Date(u.profile.created_at).toLocaleDateString() : "—"}
              </span>
            </DialogDescription>
          </DialogHeader>

          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-3 py-2">
            <div className="text-center p-2 rounded bg-muted/50">
              <div className="text-lg font-bold text-primary">{u.enrollments.filter(e => e.is_active).length}</div>
              <div className="text-xs text-muted-foreground">Courses</div>
            </div>
            <div className="text-center p-2 rounded bg-muted/50">
              <div className="text-lg font-bold text-primary">{userModuleAssignments.length}</div>
              <div className="text-xs text-muted-foreground">Modules</div>
            </div>
            <div className="text-center p-2 rounded bg-muted/50">
              <div className="text-lg font-bold text-primary">{hours}h</div>
              <div className="text-xs text-muted-foreground">Learning</div>
            </div>
            <div className="text-center p-2 rounded bg-muted/50">
              <div className="text-lg font-bold text-primary">{progressSummary.percentage}%</div>
              <div className="text-xs text-muted-foreground">Complete</div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-1 border-b">
             {(["overview", "courses", "modules", "access", "assignment", "mentor"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setDetailTab(tab)}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  detailTab === tab ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab === "overview" ? "Overview" : tab === "courses" ? "Courses" : tab === "modules" ? "Modules" : tab === "access" ? "Access" : tab === "assignment" ? "Assignment" : "Mentor"}
              </button>
            ))}
          </div>

          <ScrollArea className="flex-1 min-h-0">
            <div className="py-4 space-y-4">
              {/* OVERVIEW TAB */}
              {detailTab === "overview" && (
                <div className="space-y-4">
                  {/* User Info */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Email Verified:</span>{" "}
                      <span className={u.profile?.email_verified ? "text-success" : "text-destructive"}>
                        {u.profile?.email_verified ? "Yes" : "No"}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Country:</span>{" "}
                      {u.profile?.registration_country || "—"}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Last Active:</span>{" "}
                      {lastActive ? new Date(lastActive).toLocaleString() : "Never"}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Demo Used:</span>{" "}
                      {u.demoAccess ? `${Math.round(u.demoAccess.demo_time_used_seconds / 60)}m` : "N/A"}
                    </div>
                  </div>

                  {/* Feedback */}
                  {u.feedback && (
                    <div className="p-3 rounded-lg bg-muted/30 border border-border">
                      <div className="text-sm font-medium mb-2">Visitor Feedback</div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div><span className="text-muted-foreground">Goal:</span> {u.feedback.primary_goal}</div>
                        <div><span className="text-muted-foreground">Level:</span> {u.feedback.experience_level}</div>
                        <div><span className="text-muted-foreground">Commitment:</span> {u.feedback.commitment_level}</div>
                        <div><span className="text-muted-foreground">Score:</span> <Badge variant="secondary">{u.feedback.seriousness_score}/10</Badge></div>
                      </div>
                    </div>
                  )}

                  <Separator />

                  {/* Quick Actions */}
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Quick Actions</Label>
                    <div className="flex flex-wrap gap-2">
                      {!u.invitation && (
                        <Button size="sm" onClick={() => handleInviteUser(u.user_id)}>
                          <Send className="w-3 h-3 mr-1" /> Approve & Invite
                        </Button>
                      )}
                      {u.profile?.is_blocked ? (
                        <Button size="sm" variant="outline" onClick={() => handleUserAction(u.user_id, "reactivate")}>
                          <UserCheck className="w-3 h-3 mr-1" /> Reactivate
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline" onClick={() => handleUserAction(u.user_id, "suspend")}>
                          <UserX className="w-3 h-3 mr-1" /> Suspend
                        </Button>
                      )}
                      <Button size="sm" variant="outline" onClick={() => handleResetPassword(u.user_id)}>
                        <KeyRound className="w-3 h-3 mr-1" /> Reset Password
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button size="sm" variant="destructive">
                            <Trash2 className="w-3 h-3 mr-1" /> Delete
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete User Permanently?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will permanently delete <strong>{u.profile?.display_name || u.email}</strong>. This cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction className="bg-destructive text-destructive-foreground" onClick={() => handleUserAction(u.user_id, "delete")}>
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>

                  <Separator />

                  {/* CyberOPS Analyst Tier Assignment */}
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 text-primary" /> CyberOPS Analyst Tier
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      Assign a SOC analyst role to control which tools, alerts, and actions this student can access in the CyberOPS platform.
                    </p>
                    <Select
                      value={analystTierMap[u.user_id] || 'none'}
                      onValueChange={(val) => handleAssignAnalystTier(u.user_id, val === 'none' ? 'remove' : val as AnalystTier)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select analyst tier..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">— Not Assigned —</SelectItem>
                        {ANALYST_TIER_OPTIONS.map(opt => (
                          <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {analystTierMap[u.user_id] && (
                      <Badge variant="secondary" className="text-xs">
                        Active: {ANALYST_TIER_OPTIONS.find(o => o.value === analystTierMap[u.user_id])?.label}
                      </Badge>
                    )}
                  </div>

                  <Separator />

                  {/* Default Course (Home Page) */}
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-primary" /> Default Course (Home Page)
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      Set which course this student sees by default when visiting the Curriculum page.
                    </p>
                    <Select
                      value={defaultCourseMap[u.user_id] || 'none'}
                      onValueChange={(val) => handleSetDefaultCourse(u.user_id, val === 'none' ? null : val)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select default course..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">— No Default (SOC) —</SelectItem>
                        {activeCourses.map(c => (
                          <SelectItem key={c.code} value={c.code}>{c.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {defaultCourseMap[u.user_id] && (
                      <Badge variant="secondary" className="text-xs">
                        Default: {activeCourses.find(c => c.code === defaultCourseMap[u.user_id])?.name || defaultCourseMap[u.user_id]}
                      </Badge>
                    )}
                  </div>

                  <Separator />

                  {/* AI Mentor Access */}
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold flex items-center gap-1.5">
                      <Bot className="w-4 h-4 text-primary" /> AI Mentor Access
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      Enable or disable the AI Mentor for this student. Admins always have access.
                    </p>
                    <div className="flex items-center gap-3">
                      <Switch
                        checked={mentorAccessMap[u.user_id] ?? false}
                        onCheckedChange={(val) => handleToggleMentor(u.user_id, val)}
                      />
                      <Badge variant={mentorAccessMap[u.user_id] ? "default" : "secondary"} className="text-xs">
                        {mentorAccessMap[u.user_id] ? "Enabled" : "Disabled"}
                      </Badge>
                    </div>
                  </div>
                </div>
              )}

              {/* COURSES TAB */}
              {detailTab === "courses" && (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">Toggle courses on/off to manage enrollment.</p>
                  {activeCourses.map(course => {
                    const isEnrolled = u.enrollments.some(e => e.course_code === course.code && e.is_active);
                    return (
                      <div
                        key={course.code}
                        className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${
                          isEnrolled ? 'bg-primary/10 border-primary' : 'border-border'
                        }`}
                      >
                        <div>
                          <div className="font-medium">{course.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {course.moduleCount} modules • {course.labCount} labs • {course.estimatedHours}h
                          </div>
                        </div>
                        {isEnrolled ? (
                          <Button variant="outline" size="sm" onClick={() => handleUnenrollFromCourse(u.user_id, course.code as CourseCode)}>
                            <XCircle className="w-3 h-3 mr-1" /> Remove
                          </Button>
                        ) : (
                          <Button size="sm" onClick={() => handleEnrollInCourse(u.user_id, course.code as CourseCode)} disabled={enrollingCourse}>
                            <CheckCircle2 className="w-3 h-3 mr-1" /> Enroll
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* MODULES TAB */}
              {detailTab === "modules" && (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">Assign specific modules for granular access control. Click a course to expand modules.</p>
                  {activeCourses.map(course => {
                    const mods = courseModuleMap[course.code] || [];
                    if (mods.length === 0) return null;
                    const isExpanded = expandedCourseModules.includes(course.code);
                    const assignedCount = moduleAssignments.filter(
                      a => a.user_id === u.user_id && a.course_code === course.code && a.is_active
                    ).length;

                    return (
                      <div key={course.code} className="border rounded-lg overflow-hidden">
                        <button
                          onClick={() => toggleCourseModuleExpand(course.code)}
                          className="w-full flex items-center justify-between p-3 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
                        >
                          <div className="flex items-center gap-2">
                            <GraduationCap className="w-4 h-4 text-primary" />
                            <span className="font-medium text-sm">{course.shortName}</span>
                            <Badge variant="secondary" className="text-xs">{assignedCount}/{mods.length}</Badge>
                          </div>
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                        {isExpanded && (
                          <div className="p-3 space-y-1">
                            {/* Select All / Deselect All */}
                            <div className="flex gap-2 mb-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-xs"
                                disabled={assigningModules}
                                onClick={async () => {
                                  setAssigningModules(true);
                                  for (const mod of mods) {
                                    const isAssigned = moduleAssignments.some(
                                      a => a.user_id === u.user_id && a.module_id === mod.id && a.course_code === course.code && a.is_active
                                    );
                                    if (!isAssigned) {
                                      await assignModuleToUser(u.user_id, mod.id, course.code as CourseCode, user?.id || '');
                                    }
                                  }
                                  await fetchModuleAssignments();
                                  setAssigningModules(false);
                                  toast({ title: "All Modules Assigned", description: `All ${course.shortName} modules assigned.` });
                                }}
                              >
                                Select All
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-xs"
                                disabled={assigningModules}
                                onClick={async () => {
                                  setAssigningModules(true);
                                  for (const mod of mods) {
                                    const isAssigned = moduleAssignments.some(
                                      a => a.user_id === u.user_id && a.module_id === mod.id && a.course_code === course.code && a.is_active
                                    );
                                    if (isAssigned) {
                                      await removeModuleFromUser(u.user_id, mod.id, course.code as CourseCode);
                                    }
                                  }
                                  await fetchModuleAssignments();
                                  setAssigningModules(false);
                                  toast({ title: "All Modules Removed", description: `All ${course.shortName} modules removed.` });
                                }}
                              >
                                Deselect All
                              </Button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                              {mods.map(mod => {
                                const isAssigned = moduleAssignments.some(
                                  a => a.user_id === u.user_id && a.module_id === mod.id && a.course_code === course.code && a.is_active
                                );
                                return (
                                  <label
                                    key={mod.id}
                                    className={`flex items-center gap-2 p-2 rounded border cursor-pointer transition-colors text-sm ${
                                      isAssigned ? 'bg-primary/10 border-primary' : 'border-border hover:bg-muted/50'
                                    }`}
                                  >
                                    <Checkbox
                                      checked={isAssigned}
                                      disabled={assigningModules}
                                      onCheckedChange={(checked) => handleModuleToggle(u.user_id, mod.id, course.code as CourseCode, !!checked)}
                                    />
                                    <span className="truncate">{mod.id}. {mod.title}</span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* ACCESS TAB */}
              {detailTab === "access" && user && (
                <ScrollArea className="h-[420px] pr-2">
                  <PageAccessManager userId={u.user_id} adminId={user.id} />
                </ScrollArea>
              )}

              {/* ASSIGNMENT TAB — Move user to Subscribed by enrolling in courses */}
              {detailTab === "assignment" && (
                <div className="space-y-4">
                  <div className="p-3 rounded-lg bg-muted/30 border border-border">
                    <div className="flex items-center gap-2 mb-1">
                      <GraduationCap className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold">Current Status</span>
                    </div>
                    <div className="text-xs mt-1">
                      {isSubscribedUser(u) ? (
                        <Badge className="bg-success">Subscribed — Has active course enrollments</Badge>
                      ) : isDemoUser(u) ? (
                        <Badge variant="secondary">Demo User — Approved but no active enrollments</Badge>
                      ) : (
                        <Badge variant="outline">Registered — Not yet approved</Badge>
                      )}
                    </div>
                  </div>

                  {!isSubscribedUser(u) && (
                    <div className="p-3 rounded-lg border border-primary/30 bg-primary/5">
                      <div className="text-sm font-semibold mb-1">Promote to Subscribed</div>
                      <p className="text-xs text-muted-foreground mb-3">
                        Once the student has paid, enroll them in courses below to move them to the Subscribed category.
                      </p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Enroll in Courses</Label>
                    <p className="text-xs text-muted-foreground">
                      Enrolling in at least one course will move this user to the Subscribed category.
                    </p>
                    <div className="space-y-2">
                      {activeCourses.map(course => {
                        const isEnrolled = u.enrollments.some(e => e.course_code === course.code && e.is_active);
                        return (
                          <label
                            key={course.code}
                            className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                              isEnrolled ? 'bg-primary/10 border-primary' : 'border-border hover:bg-muted/50'
                            }`}
                          >
                            <Checkbox
                              checked={isEnrolled}
                              disabled={enrollingCourse}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  handleEnrollInCourse(u.user_id, course.code);
                                } else {
                                  handleUnenrollFromCourse(u.user_id, course.code);
                                }
                              }}
                            />
                            <div className="flex-1">
                              <div className="font-medium text-sm">{course.name}</div>
                              <div className="text-xs text-muted-foreground">{course.moduleCount} modules • {course.estimatedHours}h</div>
                            </div>
                            {isEnrolled && <Badge className="bg-success text-xs">Active</Badge>}
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {u.enrollments.filter(e => e.is_active).length > 0 && (
                    <div className="p-3 rounded-lg bg-success/10 border border-success/30">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-success" />
                        <span className="text-sm font-medium text-success">User is Subscribed with {u.enrollments.filter(e => e.is_active).length} active course(s)</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* MENTOR TAB */}
              {detailTab === "mentor" && (
                <div className="space-y-4">
                  <div>
                    <Label>Struggle Areas</Label>
                    <Textarea value={mentorStruggle} onChange={(e) => setMentorStruggle(e.target.value)} placeholder="Where did the learner struggle?" />
                  </div>
                  <div>
                    <Label>Decision Errors</Label>
                    <Textarea value={mentorErrors} onChange={(e) => setMentorErrors(e.target.value)} placeholder="What decision errors occurred?" />
                  </div>
                  <div>
                    <Label>Suitability Assessment</Label>
                    <Textarea value={mentorAssessment} onChange={(e) => setMentorAssessment(e.target.value)} placeholder="Is the learner suitable for full access?" />
                  </div>
                  <div>
                    <Label>Recommendation</Label>
                    <Select value={mentorRecommendation} onValueChange={setMentorRecommendation}>
                      <SelectTrigger><SelectValue placeholder="Select recommendation" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="invite">Invite</SelectItem>
                        <SelectItem value="reject">Reject</SelectItem>
                        <SelectItem value="needs_review">Needs Review</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleSubmitMentorFeedback} className="w-full" disabled={!mentorRecommendation}>
                    Submit Mentor Feedback
                  </Button>
                </div>
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 relative overflow-hidden">
        <CyberGrid className="absolute inset-0" />
        <GlowOrb className="top-0 right-0" size="lg" />

        <div className="container mx-auto px-4 py-8 relative z-10">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-8 h-8 text-primary" />
              <div>
                <h1 className="font-display text-3xl font-bold">Admin Panel</h1>
                <p className="text-xs text-muted-foreground/60 mt-0.5">SHADOWXLAB® Centre for Cybersecurity Excellence</p>
              </div>
            </div>
            <p className="text-muted-foreground">Click on any user to manage courses, modules, and access</p>
          </div>

          <Tabs defaultValue="users" className="space-y-6">
            <TabsList className="grid w-full max-w-5xl grid-cols-7">
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="create">Invite</TabsTrigger>
              <TabsTrigger value="support">Support</TabsTrigger>
              <TabsTrigger value="traffic">Traffic</TabsTrigger>
              <TabsTrigger value="visitors">Visitors</TabsTrigger>
              <TabsTrigger value="audit">Audit</TabsTrigger>
            </TabsList>

            {/* Users Tab */}
            <TabsContent value="users">
              <Card className="border-primary/20 bg-card/80 backdrop-blur">
                <CardHeader>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Users className="w-5 h-5 text-primary" />
                          All Users ({filteredUsers.length})
                          <span className="text-sm font-normal text-muted-foreground ml-2">
                            {subscribedUsers.length} subscribed · {demoUsers.length} demo · {registeredUsers.length} registered
                          </span>
                        </CardTitle>
                        <CardDescription>Click any user row to manage their access, courses, and modules</CardDescription>
                      </div>
                      <Button variant="outline" size="sm" onClick={fetchAllData} disabled={isLoading}>
                        <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                        Refresh
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      <div className="flex-1 min-w-[200px]">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input placeholder="Search by email, name, or SSID..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
                        </div>
                      </div>
                      <Select value={courseFilter} onValueChange={setCourseFilter}>
                        <SelectTrigger className="w-[150px]"><SelectValue placeholder="Course" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Courses</SelectItem>
                          {activeCourses.map(c => <SelectItem key={c.code} value={c.code}>{c.shortName}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-[150px]"><SelectValue placeholder="Status" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="subscribed">Subscribed</SelectItem>
                          <SelectItem value="demo_users">Demo Users</SelectItem>
                          <SelectItem value="registered">Registered</SelectItem>
                          <SelectItem value="enrolled">Enrolled</SelectItem>
                          <SelectItem value="verified">Verified</SelectItem>
                          <SelectItem value="demo">In Demo</SelectItem>
                          <SelectItem value="blocked">Blocked</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-8">
                  {isLoading ? (
                    <div className="text-center py-8 text-muted-foreground">Loading...</div>
                  ) : filteredUsers.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">No users match your filters.</div>
                  ) : (
                    <>
                      {/* Subscribed / Admin-Approved Users */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <UserCheck className="w-5 h-5 text-success" />
                          <h3 className="font-display text-lg font-semibold">Subscribed Users ({subscribedUsers.length})</h3>
                          <span className="text-xs text-muted-foreground ml-1">Active course enrollments (paid users)</span>
                        </div>
                        {subscribedUsers.length === 0 ? (
                          <div className="text-center py-4 text-muted-foreground text-sm border border-dashed border-border rounded-lg">No subscribed users match your filters.</div>
                        ) : (
                          <div className="overflow-x-auto border border-border rounded-lg">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>User</TableHead>
                                  <TableHead>SSID</TableHead>
                                  <TableHead>Courses</TableHead>
                                  <TableHead>Progress</TableHead>
                                  <TableHead>Status</TableHead>
                                  <TableHead>Hours</TableHead>
                                  <TableHead>Manage</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {subscribedUsers.map((u) => {
                                  const progressSummary = getUserProgressSummary(u);
                                  return (
                                    <TableRow
                                      key={u.user_id}
                                      className="cursor-pointer hover:bg-primary/5"
                                      onClick={() => { setDetailUser(u); setDetailTab("overview"); }}
                                    >
                                      <TableCell>
                                        <div className="flex flex-col">
                                          <span className="font-medium text-sm">{u.profile?.display_name || "—"}</span>
                                          <span className="text-xs text-muted-foreground">{u.email}</span>
                                        </div>
                                      </TableCell>
                                      <TableCell>
                                        <Badge variant="outline" className="font-mono text-xs">{u.ssid}</Badge>
                                      </TableCell>
                                      <TableCell>
                                        <div className="flex flex-wrap gap-1">
                                          {u.enrollments.filter(e => e.is_active).length === 0 ? (
                                            <span className="text-xs text-muted-foreground">None</span>
                                          ) : (
                                            u.enrollments.filter(e => e.is_active).map(e => (
                                              <Badge key={e.course_code} variant="secondary" className="text-xs">{e.course_code.toUpperCase()}</Badge>
                                            ))
                                          )}
                                        </div>
                                      </TableCell>
                                      <TableCell>
                                        <div className="flex items-center gap-2">
                                          <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                                            <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${progressSummary.percentage}%` }} />
                                          </div>
                                          <span className="text-xs text-muted-foreground">{progressSummary.percentage}%</span>
                                        </div>
                                      </TableCell>
                                      <TableCell>{getStatusBadge(u)}</TableCell>
                                      <TableCell className="text-xs text-muted-foreground">{getUserLearningHours(u.user_id)}h</TableCell>
                                      <TableCell>
                                        <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setDetailUser(u); setDetailTab("overview"); }}>
                                          <Eye className="w-4 h-4" />
                                        </Button>
                                      </TableCell>
                                    </TableRow>
                                  );
                                })}
                              </TableBody>
                            </Table>
                          </div>
                        )}
                      </div>

                      <Separator />

                      {/* Demo Users (approved but not yet enrolled/paid) */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Eye className="w-5 h-5 text-warning" />
                          <h3 className="font-display text-lg font-semibold">Demo Users ({demoUsers.length})</h3>
                          <span className="text-xs text-muted-foreground ml-1">Approved but not yet enrolled in courses</span>
                        </div>
                        {demoUsers.length === 0 ? (
                          <div className="text-center py-4 text-muted-foreground text-sm border border-dashed border-border rounded-lg">No demo users match your filters.</div>
                        ) : (
                          <div className="overflow-x-auto border border-border rounded-lg">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>User</TableHead>
                                  <TableHead>SSID</TableHead>
                                  <TableHead>Status</TableHead>
                                  <TableHead>Joined</TableHead>
                                  <TableHead>Assign</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {demoUsers.map((u) => (
                                  <TableRow
                                    key={u.user_id}
                                    className="cursor-pointer hover:bg-primary/5"
                                    onClick={() => { setDetailUser(u); setDetailTab("assignment"); }}
                                  >
                                    <TableCell>
                                      <div className="flex flex-col">
                                        <span className="font-medium text-sm">{u.profile?.display_name || "—"}</span>
                                        <span className="text-xs text-muted-foreground">{u.email}</span>
                                      </div>
                                    </TableCell>
                                    <TableCell>
                                      <Badge variant="outline" className="font-mono text-xs">{u.ssid}</Badge>
                                    </TableCell>
                                    <TableCell>{getStatusBadge(u)}</TableCell>
                                    <TableCell className="text-xs text-muted-foreground">
                                      {u.profile?.created_at ? new Date(u.profile.created_at).toLocaleDateString() : "—"}
                                    </TableCell>
                                    <TableCell>
                                      <Button variant="outline" size="sm" className="text-xs" onClick={(e) => { e.stopPropagation(); setDetailUser(u); setDetailTab("assignment"); }}>
                                        <GraduationCap className="w-3 h-3 mr-1" /> Assign
                                      </Button>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                        )}
                      </div>

                      <Separator />

                      {/* Registered Users (not yet approved/enrolled) */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Users className="w-5 h-5 text-muted-foreground" />
                          <h3 className="font-display text-lg font-semibold">Registered Users ({registeredUsers.length})</h3>
                          <span className="text-xs text-muted-foreground ml-1">Signed up but not yet approved — restrict to public pages only</span>
                        </div>
                        {registeredUsers.length === 0 ? (
                          <div className="text-center py-4 text-muted-foreground text-sm border border-dashed border-border rounded-lg">No registered-only users match your filters.</div>
                        ) : (
                          <div className="overflow-x-auto border border-border rounded-lg">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>User</TableHead>
                                  <TableHead>SSID</TableHead>
                                  <TableHead>Status</TableHead>
                                  <TableHead>Joined</TableHead>
                                  <TableHead>Manage</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {registeredUsers.map((u) => (
                                  <TableRow
                                    key={u.user_id}
                                    className="cursor-pointer hover:bg-primary/5"
                                    onClick={() => { setDetailUser(u); setDetailTab("overview"); }}
                                  >
                                    <TableCell>
                                      <div className="flex flex-col">
                                        <span className="font-medium text-sm">{u.profile?.display_name || "—"}</span>
                                        <span className="text-xs text-muted-foreground">{u.email}</span>
                                      </div>
                                    </TableCell>
                                    <TableCell>
                                      <Badge variant="outline" className="font-mono text-xs">{u.ssid}</Badge>
                                    </TableCell>
                                    <TableCell>{getStatusBadge(u)}</TableCell>
                                    <TableCell className="text-xs text-muted-foreground">
                                      {u.profile?.created_at ? new Date(u.profile.created_at).toLocaleDateString() : "—"}
                                    </TableCell>
                                    <TableCell>
                                      <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setDetailUser(u); setDetailTab("overview"); }}>
                                        <Eye className="w-4 h-4" />
                                      </Button>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Reports Tab */}
            <TabsContent value="reports">
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card className="border-primary/20 bg-card/80">
                    <CardContent className="pt-6">
                      <div className="text-3xl font-bold text-primary">{users.length}</div>
                      <div className="text-sm text-muted-foreground">Total Users</div>
                    </CardContent>
                  </Card>
                  <Card className="border-primary/20 bg-card/80">
                    <CardContent className="pt-6">
                      <div className="text-3xl font-bold text-success">{users.filter(u => u.enrollments.some(e => e.is_active)).length}</div>
                      <div className="text-sm text-muted-foreground">Active Learners</div>
                    </CardContent>
                  </Card>
                  <Card className="border-primary/20 bg-card/80">
                    <CardContent className="pt-6">
                      <div className="text-3xl font-bold text-warning">{Math.round(learningSessions.reduce((a, s) => a + (s.duration_seconds || 0), 0) / 3600)}h</div>
                      <div className="text-sm text-muted-foreground">Total Learning Hours</div>
                    </CardContent>
                  </Card>
                  <Card className="border-primary/20 bg-card/80">
                    <CardContent className="pt-6">
                      <div className="text-3xl font-bold text-destructive">{users.filter(u => u.profile?.is_blocked).length}</div>
                      <div className="text-sm text-muted-foreground">Suspended</div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-primary/20 bg-card/80 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BarChart3 className="w-5 h-5 text-primary" /> Learner Performance Report</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Learner</TableHead>
                            <TableHead>Courses</TableHead>
                            <TableHead>Completed</TableHead>
                            <TableHead>Hours</TableHead>
                            <TableHead>Labs</TableHead>
                            <TableHead>Last Active</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredUsers.filter(u => u.enrollments.some(e => e.is_active)).map(u => {
                            const completed = u.progress.filter(p => p.status === "completed").length;
                            const totalLabs = u.progress.reduce((a, p) => a + p.completed_labs, 0);
                            const hours = getUserLearningHours(u.user_id);
                            const lastActive = getLastActive(u.user_id);
                            return (
                              <TableRow key={u.user_id} className="cursor-pointer hover:bg-primary/5" onClick={() => { setDetailUser(u); setDetailTab("overview"); }}>
                                <TableCell>
                                  <div className="flex flex-col">
                                    <span className="font-medium text-sm">{u.profile?.display_name || "—"}</span>
                                    <span className="text-xs text-muted-foreground">{u.email}</span>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="flex gap-1">
                                    {u.enrollments.filter(e => e.is_active).map(e => <Badge key={e.course_code} variant="secondary" className="text-xs">{e.course_code.toUpperCase()}</Badge>)}
                                  </div>
                                </TableCell>
                                <TableCell className="text-sm font-medium text-success">{completed}</TableCell>
                                <TableCell className="text-sm">{hours}h</TableCell>
                                <TableCell className="text-sm">{totalLabs}</TableCell>
                                <TableCell className="text-xs text-muted-foreground">{lastActive ? new Date(lastActive).toLocaleDateString() : "—"}</TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-primary/20 bg-card/80 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Activity className="w-5 h-5 text-primary" /> Course Completion Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {activeCourses.map(course => {
                        const enrolledUsers = users.filter(u => u.enrollments.some(e => e.course_code === course.code && e.is_active));
                        const completedAll = enrolledUsers.filter(u => getUserProgressSummary(u).percentage === 100).length;
                        return (
                          <div key={course.code} className="p-4 rounded-lg bg-muted/30 border border-border">
                            <div className="font-semibold text-sm mb-2">{course.shortName}</div>
                            <div className="text-2xl font-bold text-primary">{enrolledUsers.length}</div>
                            <div className="text-xs text-muted-foreground">enrolled</div>
                            <div className="mt-2 text-sm"><span className="text-success font-medium">{completedAll}</span> <span className="text-muted-foreground">completed</span></div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Create/Invite Tab */}
            <TabsContent value="create">
              <Card className="max-w-lg border-primary/20 bg-card/80 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><UserPlus className="w-5 h-5 text-primary" /> Invite Student</CardTitle>
                  <CardDescription>
                    Send an invitation email - student will set their own password.
                    <span className="block text-warning mt-1">Course assignment is MANDATORY.</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleCreateStudent} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input id="fullName" placeholder="John Doe" value={newFullName} onChange={(e) => setNewFullName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" placeholder="student@example.com" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} required />
                    </div>
                    <div className="space-y-3">
                      <Label className="flex items-center gap-2">Assign Course(s) * <Badge variant="destructive" className="text-xs">Required</Badge></Label>
                      <div className="space-y-2">
                        {activeCourses.map(course => (
                          <label key={course.code} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${selectedCourses.includes(course.code) ? 'bg-primary/10 border-primary' : 'border-border hover:bg-muted/50'}`}>
                            <Checkbox
                              checked={selectedCourses.includes(course.code)}
                              onCheckedChange={(checked) => {
                                if (checked) setSelectedCourses([...selectedCourses, course.code]);
                                else setSelectedCourses(selectedCourses.filter(c => c !== course.code));
                              }}
                            />
                            <div className="flex-1">
                              <div className="font-medium">{course.name}</div>
                              <div className="text-xs text-muted-foreground">{course.moduleCount} modules • {course.estimatedHours}h</div>
                            </div>
                          </label>
                        ))}
                      </div>
                      {selectedCourses.length === 0 && <p className="text-xs text-destructive">Select at least one course to continue</p>}
                    </div>
                    <Button type="submit" className="w-full" disabled={isCreating || selectedCourses.length === 0}>
                      {isCreating ? "Sending Invitation..." : "Send Invitation"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Audit Log Tab */}
            <TabsContent value="audit">
              <Card className="border-primary/20 bg-card/80 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><FileText className="w-5 h-5 text-primary" /> Audit Log</CardTitle>
                  <CardDescription>Immutable event history (last 100 entries)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Time</TableHead>
                          <TableHead>Event</TableHead>
                          <TableHead>User</TableHead>
                          <TableHead>Details</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {auditLogs.map((log) => {
                          const logUser = users.find(u => u.user_id === log.user_id);
                          return (
                            <TableRow key={log.id}>
                              <TableCell className="text-xs text-muted-foreground whitespace-nowrap">{new Date(log.created_at).toLocaleString()}</TableCell>
                              <TableCell><Badge variant="outline" className="text-xs">{log.event_type.replace(/_/g, " ")}</Badge></TableCell>
                              <TableCell>
                                <div className="flex flex-col">
                                  <span className="text-xs">{logUser?.email || "—"}</span>
                                  <span className="text-xs text-muted-foreground">{logUser?.ssid || log.user_id?.slice(0, 8)}</span>
                                </div>
                              </TableCell>
                              <TableCell className="text-xs text-muted-foreground max-w-[200px] truncate">{log.reason || JSON.stringify(log.metadata).slice(0, 50)}</TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Support Tab */}
            <TabsContent value="support">
              <AdminSupportDashboard />
            </TabsContent>

            {/* Platform Traffic Tab */}
            <TabsContent value="traffic">
              <div className="border border-primary/20 rounded-xl p-6 bg-card/80 backdrop-blur">
                <h2 className="text-lg font-bold flex items-center gap-2 mb-1">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Platform Traffic Analytics
                </h2>
                <p className="text-sm text-muted-foreground mb-6">Track all page views and visitor sessions across ShadowXLab</p>
                <PlatformTrafficDashboard />
              </div>
            </TabsContent>

            {/* Visitors Tab */}
            <TabsContent value="visitors">
              <Card className="border-primary/20 bg-card/80 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-5 h-5 text-primary" />
                    AstraNova Visitor Analytics
                  </CardTitle>
                  <CardDescription>Track visitors who accessed the AstraNova simulation environment</CardDescription>
                </CardHeader>
                <CardContent>
                  <AstraNovaVisitorAnalytics />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {renderUserDetailDialog()}
      <Footer />
    </div>
  );
};

export default AdminPanel;
