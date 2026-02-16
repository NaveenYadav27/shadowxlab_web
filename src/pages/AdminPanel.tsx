// Admin Panel with User Management, Course Enrollment, Module Assignment, Support, and Audit Log
import { useState, useEffect, useMemo } from "react";
import AdminSupportDashboard from "@/components/support/AdminSupportDashboard";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { modules } from "@/data/modules";
import { ccnaModules } from "@/data/ccnaModules";
import { msecModules } from "@/data/msecModules";
import { itsmModules } from "@/data/itsmModules";
import { courses, getActiveCourses, type CourseCode } from "@/data/courses";
import { assignModuleToUser, removeModuleFromUser } from "@/hooks/useModuleAssignment";
import { 
  UserPlus, Users, Shield, RefreshCw, Send, 
  Clock, CheckCircle2, XCircle, AlertTriangle,
  FileText, Ban, BookOpen, GraduationCap, Search, Filter,
  Trash2, UserX, UserCheck, BarChart3, Activity
} from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

interface UserProfile {
  user_id: string;
  display_name: string | null;
  email_verified: boolean;
  registration_country: string | null;
  is_blocked: boolean;
  created_at: string;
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
  ssid: string; // Short unique ID for display
  profile: UserProfile | null;
  feedback: VisitorFeedback | null;
  demoAccess: DemoAccess | null;
  invitation: AdminInvitation | null;
  enrollments: CourseEnrollment[];
  progress: UserProgress[];
}

const AdminPanel = () => {
  const { user, isAdmin, loading, roleFetched } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [users, setUsers] = useState<EnrichedUser[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [moduleAssignments, setModuleAssignments] = useState<ModuleAssignment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [selectedUser, setSelectedUser] = useState<EnrichedUser | null>(null);
  const [selectedUserForModules, setSelectedUserForModules] = useState<EnrichedUser | null>(null);
  const [assigningModules, setAssigningModules] = useState(false);

  // Create student form - NOW REQUIRES COURSE SELECTION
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
  const [selectedUserForEnrollment, setSelectedUserForEnrollment] = useState<EnrichedUser | null>(null);
  const [enrollingCourse, setEnrollingCourse] = useState(false);

  useEffect(() => {
    // Avoid redirecting before role resolution completes
    if (!loading && roleFetched && !isAdmin) {
      navigate("/");
    }
  }, [loading, roleFetched, isAdmin, navigate]);

  useEffect(() => {
    if (isAdmin) {
      fetchAllData();
    }
  }, [isAdmin]);

  const fetchAllData = async () => {
    setIsLoading(true);
    await Promise.all([fetchUsers(), fetchAuditLogs(), fetchModuleAssignments()]);
    setIsLoading(false);
  };

  const fetchModuleAssignments = async () => {
    const { data } = await supabase
      .from("user_module_assignments")
      .select("*")
      .order("assigned_at", { ascending: false });
    setModuleAssignments(data || []);
  };

  const fetchUsers = async () => {
    // Fetch all user profiles
    const { data: profiles } = await supabase
      .from("user_profiles")
      .select("*")
      .order("created_at", { ascending: false });

    if (!profiles) {
      setUsers([]);
      return;
    }

    const userIds = profiles.map(p => p.user_id);

    // Fetch related data in parallel, including auth emails via edge function
    const [feedbackRes, demoRes, invitationRes, enrollmentRes, progressRes, authUsersRes, studentsRes] = await Promise.all([
      supabase.from("visitor_feedback").select("*").in("user_id", userIds),
      supabase.from("demo_access").select("*").in("user_id", userIds),
      supabase.from("admin_invitations").select("*").in("user_id", userIds),
      supabase.from("course_enrollments").select("*").in("user_id", userIds),
      supabase.from("user_progress").select("*").in("user_id", userIds),
      supabase.functions.invoke("admin-list-users"),
      supabase.from("students").select("user_id, email, full_name").in("user_id", userIds),
    ]);

    // Build auth email map from edge function response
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
    
    // Group enrollments by user
    const enrollmentsByUser = new Map<string, CourseEnrollment[]>();
    (enrollmentRes.data || []).forEach(e => {
      const list = enrollmentsByUser.get(e.user_id) || [];
      list.push(e);
      enrollmentsByUser.set(e.user_id, list);
    });

    // Group progress by user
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
    const { data } = await supabase
      .from("audit_log")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);

    setAuditLogs(data || []);
  };

  // Filtered users based on search and filters
  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesEmail = u.email.toLowerCase().includes(query);
        const matchesName = u.profile?.display_name?.toLowerCase().includes(query);
        const matchesSsid = u.ssid.toLowerCase().includes(query);
        if (!matchesEmail && !matchesName && !matchesSsid) return false;
      }

      // Course filter
      if (courseFilter !== "all") {
        const hasEnrollment = u.enrollments.some(e => e.course_code === courseFilter && e.is_active);
        if (!hasEnrollment) return false;
      }

      // Status filter
      if (statusFilter !== "all") {
        if (statusFilter === "blocked" && !u.profile?.is_blocked) return false;
        if (statusFilter === "verified" && !u.profile?.email_verified) return false;
        if (statusFilter === "demo" && !u.demoAccess?.demo_start_time) return false;
        if (statusFilter === "enrolled" && u.enrollments.filter(e => e.is_active).length === 0) return false;
      }

      return true;
    });
  }, [users, searchQuery, courseFilter, statusFilter]);

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // ENFORCE: Course selection is MANDATORY
    if (selectedCourses.length === 0) {
      toast({
        title: "Course Selection Required",
        description: "You must assign at least one course to the student.",
        variant: "destructive",
      });
      return;
    }

    setIsCreating(true);

    const response = await supabase.functions.invoke("create-student", {
      body: {
        email: newEmail,
        fullName: newFullName || undefined,
        courses: selectedCourses, // Pass selected courses
      },
    });

    if (response.error || response.data?.error) {
      const errorMessage = response.data?.error || response.error?.message || "Failed to invite student";
      const isExisting = response.data?.existing === true;
      toast({
        title: isExisting ? "User Already Exists" : "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Invitation Sent",
        description: `Invitation sent to ${newEmail} with ${selectedCourses.length} course(s) assigned.`,
      });
      setNewEmail("");
      setNewFullName("");
      setSelectedCourses([]);
      fetchUsers();
    }

    setIsCreating(false);
  };

  const handleEnrollInCourse = async (userId: string, courseCode: CourseCode) => {
    setEnrollingCourse(true);
    
    const { error } = await supabase
      .from("course_enrollments")
      .upsert({
        user_id: userId,
        course_code: courseCode,
        enrolled_by: user?.id,
        is_active: true,
      }, {
        onConflict: 'user_id,course_code'
      });

    if (error) {
      toast({
        title: "Enrollment Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Course Enrolled",
        description: `User enrolled in ${courses[courseCode].shortName}`,
      });
      fetchUsers();
    }
    
    setEnrollingCourse(false);
  };

  const handleUnenrollFromCourse = async (userId: string, courseCode: CourseCode) => {
    const { error } = await supabase
      .from("course_enrollments")
      .update({ is_active: false })
      .eq("user_id", userId)
      .eq("course_code", courseCode);

    if (error) {
      toast({
        title: "Unenroll Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Course Removed",
        description: `User unenrolled from ${courseCode.toUpperCase()}`,
      });
      fetchUsers();
    }
  };

  const handleInviteUser = async (targetUserId: string) => {
    const response = await supabase.functions.invoke("admin-invite-user", {
      body: { target_user_id: targetUserId },
    });

    if (response.error || response.data?.error) {
      toast({
        title: "Error",
        description: response.data?.error || "Failed to send invitation",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Invitation Sent",
        description: "User has been invited for full access.",
      });
      fetchUsers();
    }
  };

  const handleUserAction = async (targetUserId: string, action: "delete" | "suspend" | "reactivate") => {
    const response = await supabase.functions.invoke("admin-delete-user", {
      body: { target_user_id: targetUserId, action },
    });

    if (response.error || response.data?.error) {
      toast({
        title: "Error",
        description: response.data?.error || response.error?.message || `Failed to ${action} user`,
        variant: "destructive",
      });
    } else {
      const messages = {
        delete: { title: "User Deleted", desc: "User has been permanently removed from the platform." },
        suspend: { title: "User Suspended", desc: "User can no longer access the platform." },
        reactivate: { title: "User Reactivated", desc: "User access has been restored." },
      };
      toast({ title: messages[action].title, description: messages[action].desc });
      fetchUsers();
      fetchAuditLogs();
    }
  };

  // Fetch learning sessions for reporting
  const [learningSessions, setLearningSessions] = useState<any[]>([]);
  const fetchLearningSessions = async () => {
    const { data } = await supabase
      .from("learning_sessions")
      .select("*")
      .order("started_at", { ascending: false })
      .limit(500);
    setLearningSessions(data || []);
  };

  // Add to fetchAllData
  useEffect(() => {
    if (isAdmin) fetchLearningSessions();
  }, [isAdmin]);

  // Compute user learning hours
  const getUserLearningHours = (userId: string) => {
    const userSessions = learningSessions.filter(s => s.user_id === userId);
    const totalSeconds = userSessions.reduce((acc, s) => acc + (s.duration_seconds || 0), 0);
    return Math.round(totalSeconds / 3600 * 10) / 10; // 1 decimal
  };

  const getLastActive = (userId: string) => {
    const userSessions = learningSessions.filter(s => s.user_id === userId);
    if (userSessions.length === 0) return null;
    return userSessions[0].started_at;
  };

  const handleSubmitMentorFeedback = async () => {
    if (!selectedUser || !mentorRecommendation) return;

    const response = await supabase.functions.invoke("submit-mentor-feedback", {
      body: {
        target_user_id: selectedUser.user_id,
        struggle_areas: mentorStruggle,
        decision_errors: mentorErrors,
        suitability_assessment: mentorAssessment,
        recommendation: mentorRecommendation,
      },
    });

    if (response.error || response.data?.error) {
      toast({
        title: "Error",
        description: response.data?.error || "Failed to submit feedback",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Feedback Submitted",
        description: "Mentor feedback has been recorded.",
      });
      setSelectedUser(null);
      setMentorStruggle("");
      setMentorErrors("");
      setMentorAssessment("");
      setMentorRecommendation("");
    }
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
    // Calculate total from enrolled courses, not just SOC
    const enrolledCourses = u.enrollments.filter(e => e.is_active).map(e => e.course_code);
    const allCourseModules = [...modules, ...ccnaModules, ...msecModules, ...itsmModules];
    const enrolledModuleCount = enrolledCourses.length > 0
      ? allCourseModules.filter(m => {
          const id = m.id;
          if (id >= 1 && id <= 99 && enrolledCourses.includes('soc')) return true;
          if (id >= 101 && id <= 199 && enrolledCourses.includes('ccna')) return true;
          if (id >= 201 && id <= 299 && enrolledCourses.includes('cissp')) return true;
          if (id >= 401 && id <= 499 && enrolledCourses.includes('itsm')) return true;
          return false;
        }).length
      : 0;
    const total = enrolledModuleCount || u.progress.length || 0;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  const activeCourses = getActiveCourses();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 relative overflow-hidden">
        <CyberGrid className="absolute inset-0" />
        <GlowOrb className="top-0 right-0" size="lg" />

        <div className="container mx-auto px-4 py-8 relative z-10">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-8 h-8 text-primary" />
              <div>
                <h1 className="font-display text-3xl font-bold">Admin Panel</h1>
                <p className="text-xs text-muted-foreground/60 mt-0.5">
                  SHADOWXLAB® Centre for Cybersecurity Excellence
                </p>
              </div>
            </div>
            <p className="text-muted-foreground">
              Manage users, course enrollments, module assignments, reports, and audit trail
            </p>
          </div>

          <Tabs defaultValue="users" className="space-y-6">
            <TabsList className="grid w-full max-w-4xl grid-cols-7">
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="enrollments">Enrollments</TabsTrigger>
              <TabsTrigger value="modules">Modules</TabsTrigger>
              <TabsTrigger value="create">Invite</TabsTrigger>
              <TabsTrigger value="support">Support</TabsTrigger>
              <TabsTrigger value="audit">Audit</TabsTrigger>
            </TabsList>

            {/* Users Tab - ENHANCED with Email, SSID, Courses, Progress */}
            <TabsContent value="users">
              <Card className="border-primary/20 bg-card/80 backdrop-blur">
                <CardHeader>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Users className="w-5 h-5 text-primary" />
                          All Users ({filteredUsers.length})
                        </CardTitle>
                        <CardDescription>
                          Complete user visibility with identity, courses, and progress
                        </CardDescription>
                      </div>
                      <Button variant="outline" size="sm" onClick={fetchAllData} disabled={isLoading}>
                        <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                        Refresh
                      </Button>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-wrap gap-4">
                      <div className="flex-1 min-w-[200px]">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            placeholder="Search by email, name, or SSID..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <Select value={courseFilter} onValueChange={setCourseFilter}>
                        <SelectTrigger className="w-[150px]">
                          <SelectValue placeholder="Course" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Courses</SelectItem>
                          {activeCourses.map(c => (
                            <SelectItem key={c.code} value={c.code}>{c.shortName}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-[150px]">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="enrolled">Enrolled</SelectItem>
                          <SelectItem value="verified">Verified</SelectItem>
                          <SelectItem value="demo">In Demo</SelectItem>
                          <SelectItem value="blocked">Blocked</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="text-center py-8 text-muted-foreground">Loading...</div>
                  ) : filteredUsers.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">No users match your filters.</div>
                  ) : (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>User</TableHead>
                            <TableHead>SSID</TableHead>
                            <TableHead>Courses</TableHead>
                            <TableHead>Progress</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Last Active</TableHead>
                            <TableHead>Hours</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredUsers.map((u) => {
                            const progressSummary = getUserProgressSummary(u);
                            return (
                              <TableRow key={u.user_id}>
                                <TableCell>
                                  <div className="flex flex-col">
                                    <span className="font-medium text-sm" title={u.profile?.display_name || undefined}>
                                      {u.profile?.display_name || "—"}
                                    </span>
                                    <span className="text-xs text-muted-foreground">{u.email}</span>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <Badge variant="outline" className="font-mono text-xs">
                                    {u.ssid}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <div className="flex flex-wrap gap-1">
                                    {u.enrollments.filter(e => e.is_active).length === 0 ? (
                                      <span className="text-xs text-muted-foreground">None</span>
                                    ) : (
                                      u.enrollments.filter(e => e.is_active).map(e => (
                                        <Badge key={e.course_code} variant="secondary" className="text-xs">
                                          {e.course_code.toUpperCase()}
                                        </Badge>
                                      ))
                                    )}
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                                      <div 
                                        className="h-full bg-primary rounded-full transition-all"
                                        style={{ width: `${progressSummary.percentage}%` }}
                                      />
                                    </div>
                                    <span className="text-xs text-muted-foreground">
                                      {progressSummary.percentage}%
                                    </span>
                                  </div>
                                </TableCell>
                                <TableCell>{getStatusBadge(u)}</TableCell>
                                <TableCell className="text-xs text-muted-foreground">
                                  {(() => {
                                    const lastActive = getLastActive(u.user_id);
                                    return lastActive 
                                      ? new Date(lastActive).toLocaleDateString()
                                      : u.profile?.created_at 
                                        ? new Date(u.profile.created_at).toLocaleDateString()
                                        : "—";
                                  })()}
                                </TableCell>
                                <TableCell className="text-xs text-muted-foreground">
                                  {getUserLearningHours(u.user_id)}h
                                </TableCell>
                                <TableCell>
                                  <div className="flex gap-1">
                                    {/* Enrollment Dialog */}
                                    <Dialog>
                                      <DialogTrigger asChild>
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => setSelectedUserForEnrollment(u)}
                                        >
                                          <GraduationCap className="w-3 h-3" />
                                        </Button>
                                      </DialogTrigger>
                                      <DialogContent>
                                        <DialogHeader>
                                          <DialogTitle>Manage Course Enrollment</DialogTitle>
                                          <DialogDescription>
                                            {u.profile?.display_name || u.email} ({u.ssid})
                                          </DialogDescription>
                                        </DialogHeader>
                                        <div className="space-y-4">
                                          {activeCourses.map(course => {
                                            const isEnrolled = u.enrollments.some(
                                              e => e.course_code === course.code && e.is_active
                                            );
                                            return (
                                              <div 
                                                key={course.code}
                                                className={`flex items-center justify-between p-3 rounded-lg border ${
                                                  isEnrolled ? 'bg-primary/10 border-primary' : 'border-border'
                                                }`}
                                              >
                                                <div>
                                                  <div className="font-medium">{course.name}</div>
                                                  <div className="text-xs text-muted-foreground">
                                                    {course.moduleCount} modules • {course.labCount} labs
                                                  </div>
                                                </div>
                                                {isEnrolled ? (
                                                  <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => handleUnenrollFromCourse(u.user_id, course.code as CourseCode)}
                                                  >
                                                    <XCircle className="w-3 h-3 mr-1" />
                                                    Remove
                                                  </Button>
                                                ) : (
                                                  <Button
                                                    size="sm"
                                                    onClick={() => handleEnrollInCourse(u.user_id, course.code as CourseCode)}
                                                    disabled={enrollingCourse}
                                                  >
                                                    <CheckCircle2 className="w-3 h-3 mr-1" />
                                                    Enroll
                                                  </Button>
                                                )}
                                              </div>
                                            );
                                          })}
                                        </div>
                                      </DialogContent>
                                    </Dialog>
                                    
                                    {/* Approve / Invite - show for ALL non-invited users */}
                                    {!u.invitation && (
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        title="Approve & Invite user"
                                        onClick={() => handleInviteUser(u.user_id)}
                                      >
                                        <Send className="w-3 h-3" />
                                      </Button>
                                    )}
                                    <Dialog>
                                      <DialogTrigger asChild>
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => setSelectedUser(u)}
                                        >
                                          <FileText className="w-3 h-3" />
                                        </Button>
                                      </DialogTrigger>
                                      <DialogContent>
                                        <DialogHeader>
                                          <DialogTitle>Mentor Feedback</DialogTitle>
                                          <DialogDescription>
                                            Submit assessment for {u.profile?.display_name || u.email}
                                          </DialogDescription>
                                        </DialogHeader>
                                        <div className="space-y-4">
                                          <div>
                                            <Label>Struggle Areas</Label>
                                            <Textarea
                                              value={mentorStruggle}
                                              onChange={(e) => setMentorStruggle(e.target.value)}
                                              placeholder="Where did the learner struggle?"
                                            />
                                          </div>
                                          <div>
                                            <Label>Decision Errors</Label>
                                            <Textarea
                                              value={mentorErrors}
                                              onChange={(e) => setMentorErrors(e.target.value)}
                                              placeholder="What decision errors occurred?"
                                            />
                                          </div>
                                          <div>
                                            <Label>Suitability Assessment</Label>
                                            <Textarea
                                              value={mentorAssessment}
                                              onChange={(e) => setMentorAssessment(e.target.value)}
                                              placeholder="Is the learner suitable for full access?"
                                            />
                                          </div>
                                          <div>
                                            <Label>Recommendation</Label>
                                            <Select
                                              value={mentorRecommendation}
                                              onValueChange={setMentorRecommendation}
                                            >
                                              <SelectTrigger>
                                                <SelectValue placeholder="Select recommendation" />
                                              </SelectTrigger>
                                              <SelectContent>
                                                <SelectItem value="invite">Invite</SelectItem>
                                                <SelectItem value="reject">Reject</SelectItem>
                                                <SelectItem value="needs_review">Needs Review</SelectItem>
                                              </SelectContent>
                                            </Select>
                                          </div>
                                          <Button onClick={handleSubmitMentorFeedback} className="w-full">
                                            Submit Feedback
                                          </Button>
                                        </div>
                                      </DialogContent>
                                    </Dialog>
                                    {/* Suspend / Reactivate */}
                                    {u.profile?.is_blocked ? (
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        title="Reactivate user"
                                        onClick={() => handleUserAction(u.user_id, "reactivate")}
                                      >
                                        <UserCheck className="w-3 h-3 text-success" />
                                      </Button>
                                    ) : (
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        title="Suspend user"
                                        onClick={() => handleUserAction(u.user_id, "suspend")}
                                      >
                                        <UserX className="w-3 h-3 text-warning" />
                                      </Button>
                                    )}
                                    {/* Delete User */}
                                    <AlertDialog>
                                      <AlertDialogTrigger asChild>
                                        <Button variant="ghost" size="sm" title="Delete user permanently">
                                          <Trash2 className="w-3 h-3 text-destructive" />
                                        </Button>
                                      </AlertDialogTrigger>
                                      <AlertDialogContent>
                                        <AlertDialogHeader>
                                          <AlertDialogTitle>Delete User Permanently?</AlertDialogTitle>
                                          <AlertDialogDescription>
                                            This will permanently delete <strong>{u.profile?.display_name || u.email}</strong> ({u.ssid}).
                                            All enrollments, progress, and access will be removed. This action cannot be undone.
                                          </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                                          <AlertDialogAction
                                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                            onClick={() => handleUserAction(u.user_id, "delete")}
                                          >
                                            Delete Permanently
                                          </AlertDialogAction>
                                        </AlertDialogFooter>
                                      </AlertDialogContent>
                                    </AlertDialog>
                                  </div>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Reports Tab */}
            <TabsContent value="reports">
              <div className="space-y-6">
                {/* Overview Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card className="border-primary/20 bg-card/80">
                    <CardContent className="pt-6">
                      <div className="text-3xl font-bold text-primary">{users.length}</div>
                      <div className="text-sm text-muted-foreground">Total Users</div>
                    </CardContent>
                  </Card>
                  <Card className="border-primary/20 bg-card/80">
                    <CardContent className="pt-6">
                      <div className="text-3xl font-bold text-success">
                        {users.filter(u => u.enrollments.some(e => e.is_active)).length}
                      </div>
                      <div className="text-sm text-muted-foreground">Active Learners</div>
                    </CardContent>
                  </Card>
                  <Card className="border-primary/20 bg-card/80">
                    <CardContent className="pt-6">
                      <div className="text-3xl font-bold text-warning">
                        {Math.round(learningSessions.reduce((a, s) => a + (s.duration_seconds || 0), 0) / 3600)}h
                      </div>
                      <div className="text-sm text-muted-foreground">Total Learning Hours</div>
                    </CardContent>
                  </Card>
                  <Card className="border-primary/20 bg-card/80">
                    <CardContent className="pt-6">
                      <div className="text-3xl font-bold text-destructive">
                        {users.filter(u => u.profile?.is_blocked).length}
                      </div>
                      <div className="text-sm text-muted-foreground">Suspended</div>
                    </CardContent>
                  </Card>
                </div>

                {/* User Learning Report */}
                <Card className="border-primary/20 bg-card/80 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-primary" />
                      Learner Performance Report
                    </CardTitle>
                    <CardDescription>
                      User-wise learning hours, completion status, and activity
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Learner</TableHead>
                            <TableHead>SSID</TableHead>
                            <TableHead>Courses</TableHead>
                            <TableHead>Completed</TableHead>
                            <TableHead>In Progress</TableHead>
                            <TableHead>Learning Hours</TableHead>
                            <TableHead>Labs Done</TableHead>
                            <TableHead>Last Active</TableHead>
                            <TableHead>Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredUsers
                            .filter(u => u.enrollments.some(e => e.is_active))
                            .map(u => {
                              const completed = u.progress.filter(p => p.status === "completed").length;
                              const inProg = u.progress.filter(p => p.status === "in_progress").length;
                              const totalLabs = u.progress.reduce((a, p) => a + p.completed_labs, 0);
                              const hours = getUserLearningHours(u.user_id);
                              const lastActive = getLastActive(u.user_id);
                              return (
                                <TableRow key={u.user_id}>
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
                                    <div className="flex gap-1">
                                      {u.enrollments.filter(e => e.is_active).map(e => (
                                        <Badge key={e.course_code} variant="secondary" className="text-xs">
                                          {e.course_code.toUpperCase()}
                                        </Badge>
                                      ))}
                                    </div>
                                  </TableCell>
                                  <TableCell className="text-sm font-medium text-success">{completed}</TableCell>
                                  <TableCell className="text-sm text-warning">{inProg}</TableCell>
                                  <TableCell className="text-sm font-medium">{hours}h</TableCell>
                                  <TableCell className="text-sm">{totalLabs}</TableCell>
                                  <TableCell className="text-xs text-muted-foreground">
                                    {lastActive ? new Date(lastActive).toLocaleDateString() : "—"}
                                  </TableCell>
                                  <TableCell>
                                    {u.profile?.is_blocked ? (
                                      <Badge variant="destructive" className="text-xs">Suspended</Badge>
                                    ) : inProg > 0 ? (
                                      <Badge className="bg-success text-xs">Active</Badge>
                                    ) : completed > 0 ? (
                                      <Badge variant="secondary" className="text-xs">Idle</Badge>
                                    ) : (
                                      <Badge variant="outline" className="text-xs">Not Started</Badge>
                                    )}
                                  </TableCell>
                                </TableRow>
                              );
                            })}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>

                {/* Course Completion Summary */}
                <Card className="border-primary/20 bg-card/80 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-primary" />
                      Course Completion Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {activeCourses.map(course => {
                        const enrolledUsers = users.filter(u =>
                          u.enrollments.some(e => e.course_code === course.code && e.is_active)
                        );
                        const completedAll = enrolledUsers.filter(u => {
                          const summary = getUserProgressSummary(u);
                          return summary.percentage === 100;
                        }).length;
                        return (
                          <div key={course.code} className="p-4 rounded-lg bg-muted/30 border border-border">
                            <div className="font-semibold text-sm mb-2">{course.shortName}</div>
                            <div className="text-2xl font-bold text-primary">{enrolledUsers.length}</div>
                            <div className="text-xs text-muted-foreground">enrolled</div>
                            <div className="mt-2 text-sm">
                              <span className="text-success font-medium">{completedAll}</span>
                              <span className="text-muted-foreground"> completed</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Future-Ready Placeholders */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="border-dashed border-border/50 bg-card/30">
                    <CardContent className="pt-6 text-center">
                      <div className="text-2xl mb-2">📝</div>
                      <div className="font-medium text-sm">Quizzes</div>
                      <div className="text-xs text-muted-foreground mt-1">Coming Soon</div>
                    </CardContent>
                  </Card>
                  <Card className="border-dashed border-border/50 bg-card/30">
                    <CardContent className="pt-6 text-center">
                      <div className="text-2xl mb-2">🎯</div>
                      <div className="font-medium text-sm">Assessments</div>
                      <div className="text-xs text-muted-foreground mt-1">Coming Soon</div>
                    </CardContent>
                  </Card>
                  <Card className="border-dashed border-border/50 bg-card/30">
                    <CardContent className="pt-6 text-center">
                      <div className="text-2xl mb-2">🏆</div>
                      <div className="font-medium text-sm">Capstone Projects</div>
                      <div className="text-xs text-muted-foreground mt-1">Coming Soon</div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* NEW: Enrollments Tab */}
            <TabsContent value="enrollments">
              <Card className="border-primary/20 bg-card/80 backdrop-blur">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-primary" />
                        Course Enrollments
                      </CardTitle>
                      <CardDescription>
                        Manage which users have access to which courses
                      </CardDescription>
                    </div>
                    <Button variant="outline" size="sm" onClick={fetchAllData} disabled={isLoading}>
                      <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                      Refresh
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {activeCourses.map(course => {
                      const enrolledCount = users.filter(u => 
                        u.enrollments.some(e => e.course_code === course.code && e.is_active)
                      ).length;
                      return (
                        <div key={course.code} className="p-4 rounded-lg bg-muted/50 border border-border">
                          <div className="text-2xl font-bold text-primary">{enrolledCount}</div>
                          <div className="text-sm text-muted-foreground">{course.shortName} Students</div>
                        </div>
                      );
                    })}
                  </div>

                  {/* User Enrollment Manager */}
                  <div className="space-y-4">
                    <Label>Quick Enroll User</Label>
                    <div className="flex gap-4">
                      <Select
                        value={selectedUserForEnrollment?.user_id || ""}
                        onValueChange={(val) => {
                          const u = users.find(u => u.user_id === val);
                          setSelectedUserForEnrollment(u || null);
                        }}
                      >
                        <SelectTrigger className="flex-1">
                          <SelectValue placeholder="Select a user" />
                        </SelectTrigger>
                        <SelectContent>
                          {users.map(u => (
                            <SelectItem key={u.user_id} value={u.user_id}>
                              {u.profile?.display_name || u.email} ({u.ssid})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {selectedUserForEnrollment && (
                      <div className="p-4 rounded-lg border border-primary/30 bg-primary/5">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <div className="font-medium">{selectedUserForEnrollment.profile?.display_name || selectedUserForEnrollment.email}</div>
                            <div className="text-xs text-muted-foreground">{selectedUserForEnrollment.ssid}</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          {activeCourses.map(course => {
                            const isEnrolled = selectedUserForEnrollment.enrollments.some(
                              e => e.course_code === course.code && e.is_active
                            );
                            return (
                              <Button
                                key={course.code}
                                variant={isEnrolled ? "default" : "outline"}
                                className="justify-start"
                                onClick={() => {
                                  if (isEnrolled) {
                handleUnenrollFromCourse(selectedUserForEnrollment.user_id, course.code as CourseCode);
                                  } else {
                                    handleEnrollInCourse(selectedUserForEnrollment.user_id, course.code as CourseCode);
                                  }
                                }}
                                disabled={enrollingCourse}
                              >
                                {isEnrolled ? (
                                  <CheckCircle2 className="w-4 h-4 mr-2" />
                                ) : (
                                  <XCircle className="w-4 h-4 mr-2 opacity-50" />
                                )}
                                {course.shortName}
                              </Button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Module Assignment Tab */}
            <TabsContent value="modules">
              <Card className="border-primary/20 bg-card/80 backdrop-blur">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-primary" />
                        Module Assignments
                      </CardTitle>
                      <CardDescription>
                        Assign specific modules to users (granular access control)
                      </CardDescription>
                    </div>
                    <Button variant="outline" size="sm" onClick={fetchAllData} disabled={isLoading}>
                      <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                      Refresh
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* User Selection for Module Assignment */}
                  <div className="space-y-4">
                    <Label>Select User to Assign Modules</Label>
                    <Select
                      value={selectedUserForModules?.user_id || ""}
                      onValueChange={(val) => {
                        const u = users.find(u => u.user_id === val);
                        setSelectedUserForModules(u || null);
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a user" />
                      </SelectTrigger>
                      <SelectContent>
                        {users.map(u => (
                          <SelectItem key={u.user_id} value={u.user_id}>
                            {u.profile?.display_name || u.email} ({u.ssid})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedUserForModules && (
                    <div className="space-y-6">
                      {/* SOC Modules */}
                      <div className="space-y-3">
                        <h3 className="font-semibold flex items-center gap-2">
                          <GraduationCap className="w-4 h-4" />
                          SOC L1 Analyst Modules
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                          {modules.map(mod => {
                            const isAssigned = moduleAssignments.some(
                              a => a.user_id === selectedUserForModules.user_id &&
                                   a.module_id === mod.id &&
                                   a.course_code === 'soc' &&
                                   a.is_active
                            );
                            return (
                              <label
                                key={mod.id}
                                className={`flex items-center gap-2 p-2 rounded border cursor-pointer transition-colors ${
                                  isAssigned ? 'bg-primary/10 border-primary' : 'border-border hover:bg-muted/50'
                                }`}
                              >
                                <Checkbox
                                  checked={isAssigned}
                                  disabled={assigningModules}
                                  onCheckedChange={async (checked) => {
                                    setAssigningModules(true);
                                    if (checked) {
                                      await assignModuleToUser(
                                        selectedUserForModules.user_id,
                                        mod.id,
                                        'soc' as CourseCode,
                                        user?.id || ''
                                      );
                                    } else {
                                      await removeModuleFromUser(
                                        selectedUserForModules.user_id,
                                        mod.id,
                                        'soc' as CourseCode
                                      );
                                    }
                                    await fetchModuleAssignments();
                                    setAssigningModules(false);
                                    toast({
                                      title: checked ? "Module Assigned" : "Module Removed",
                                      description: `${mod.title} ${checked ? 'assigned to' : 'removed from'} user.`,
                                    });
                                  }}
                                />
                                <span className="text-sm">
                                  {mod.id}. {mod.title}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      {/* CCNA Modules */}
                      <div className="space-y-3">
                        <h3 className="font-semibold flex items-center gap-2">
                          <GraduationCap className="w-4 h-4" />
                          CCNA 200-301 Modules
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                          {ccnaModules.map(mod => {
                            const isAssigned = moduleAssignments.some(
                              a => a.user_id === selectedUserForModules.user_id &&
                                   a.module_id === mod.id &&
                                   a.course_code === 'ccna' &&
                                   a.is_active
                            );
                            return (
                              <label
                                key={mod.id}
                                className={`flex items-center gap-2 p-2 rounded border cursor-pointer transition-colors ${
                                  isAssigned ? 'bg-primary/10 border-primary' : 'border-border hover:bg-muted/50'
                                }`}
                              >
                                <Checkbox
                                  checked={isAssigned}
                                  disabled={assigningModules}
                                  onCheckedChange={async (checked) => {
                                    setAssigningModules(true);
                                    if (checked) {
                                      await assignModuleToUser(
                                        selectedUserForModules.user_id,
                                        mod.id,
                                        'ccna' as CourseCode,
                                        user?.id || ''
                                      );
                                    } else {
                                      await removeModuleFromUser(
                                        selectedUserForModules.user_id,
                                        mod.id,
                                        'ccna' as CourseCode
                                      );
                                    }
                                    await fetchModuleAssignments();
                                    setAssigningModules(false);
                                    toast({
                                      title: checked ? "Module Assigned" : "Module Removed",
                                      description: `${mod.title} ${checked ? 'assigned to' : 'removed from'} user.`,
                                    });
                                  }}
                                />
                                <span className="text-sm">
                                  {mod.id}. {mod.title}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      {/* ITSM Modules */}
                      <div className="space-y-3">
                        <h3 className="font-semibold flex items-center gap-2">
                          <GraduationCap className="w-4 h-4" />
                          ITSM Foundation Modules
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                          {itsmModules.map(mod => {
                            const isAssigned = moduleAssignments.some(
                              a => a.user_id === selectedUserForModules.user_id &&
                                   a.module_id === mod.id &&
                                   a.course_code === 'itsm' &&
                                   a.is_active
                            );
                            return (
                              <label
                                key={mod.id}
                                className={`flex items-center gap-2 p-2 rounded border cursor-pointer transition-colors ${
                                  isAssigned ? 'bg-primary/10 border-primary' : 'border-border hover:bg-muted/50'
                                }`}
                              >
                                <Checkbox
                                  checked={isAssigned}
                                  disabled={assigningModules}
                                  onCheckedChange={async (checked) => {
                                    setAssigningModules(true);
                                    if (checked) {
                                      await assignModuleToUser(
                                        selectedUserForModules.user_id,
                                        mod.id,
                                        'itsm' as CourseCode,
                                        user?.id || ''
                                      );
                                    } else {
                                      await removeModuleFromUser(
                                        selectedUserForModules.user_id,
                                        mod.id,
                                        'itsm' as CourseCode
                                      );
                                    }
                                    await fetchModuleAssignments();
                                    setAssigningModules(false);
                                    toast({
                                      title: checked ? "Module Assigned" : "Module Removed",
                                      description: `${mod.title} ${checked ? 'assigned to' : 'removed from'} user.`,
                                    });
                                  }}
                                />
                                <span className="text-sm">
                                  {mod.id}. {mod.title}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Current Assignments Table */}
                  <div className="space-y-3 pt-4 border-t">
                    <h3 className="font-semibold">Current Module Assignments</h3>
                    {moduleAssignments.filter(a => a.is_active).length === 0 ? (
                      <p className="text-sm text-muted-foreground">No module assignments yet.</p>
                    ) : (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>User</TableHead>
                              <TableHead>Course</TableHead>
                              <TableHead>Module</TableHead>
                              <TableHead>Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {moduleAssignments.filter(a => a.is_active).map(a => {
                              const userDisplay = users.find(u => u.user_id === a.user_id);
                              const modName = 
                                a.course_code === 'soc' ? modules.find(m => m.id === a.module_id)?.title :
                                a.course_code === 'ccna' ? ccnaModules.find(m => m.id === a.module_id)?.title :
                                a.course_code === 'itsm' ? itsmModules.find(m => m.id === a.module_id)?.title :
                                `Module ${a.module_id}`;
                              return (
                                <TableRow key={a.id}>
                                  <TableCell>
                                    <div className="flex flex-col">
                                      <span className="text-sm">{userDisplay?.profile?.display_name || userDisplay?.email}</span>
                                      <span className="text-xs text-muted-foreground">{userDisplay?.ssid}</span>
                                    </div>
                                  </TableCell>
                                  <TableCell>
                                    <Badge variant="outline">{a.course_code.toUpperCase()}</Badge>
                                  </TableCell>
                                  <TableCell className="text-sm">
                                    {a.module_id}. {modName}
                                  </TableCell>
                                  <TableCell>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={async () => {
                                        await removeModuleFromUser(a.user_id, a.module_id, a.course_code as CourseCode);
                                        await fetchModuleAssignments();
                                        toast({
                                          title: "Module Removed",
                                          description: "Assignment has been deactivated.",
                                        });
                                      }}
                                    >
                                      <XCircle className="w-4 h-4 text-destructive" />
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
                </CardContent>
              </Card>
            </TabsContent>

            {/* Create Tab - NOW REQUIRES COURSE SELECTION */}
            <TabsContent value="create">
              <Card className="max-w-lg border-primary/20 bg-card/80 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserPlus className="w-5 h-5 text-primary" />
                    Invite Student
                  </CardTitle>
                  <CardDescription>
                    Send an invitation email - student will set their own password.
                    <span className="block text-warning mt-1">
                      Course assignment is MANDATORY.
                    </span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleCreateStudent} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        placeholder="John Doe"
                        value={newFullName}
                        onChange={(e) => setNewFullName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="student@example.com"
                        value={newEmail}
                        onChange={(e) => setNewEmail(e.target.value)}
                        required
                      />
                    </div>
                    
                    {/* MANDATORY: Course Selection */}
                    <div className="space-y-3">
                      <Label className="flex items-center gap-2">
                        Assign Course(s) *
                        <Badge variant="destructive" className="text-xs">Required</Badge>
                      </Label>
                      <div className="space-y-2">
                        {activeCourses.map(course => (
                          <label
                            key={course.code}
                            className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                              selectedCourses.includes(course.code) 
                                ? 'bg-primary/10 border-primary' 
                                : 'border-border hover:bg-muted/50'
                            }`}
                          >
                            <Checkbox
                              checked={selectedCourses.includes(course.code)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setSelectedCourses([...selectedCourses, course.code]);
                                } else {
                                  setSelectedCourses(selectedCourses.filter(c => c !== course.code));
                                }
                              }}
                            />
                            <div className="flex-1">
                              <div className="font-medium">{course.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {course.moduleCount} modules • {course.estimatedHours}h
                              </div>
                            </div>
                          </label>
                        ))}
                      </div>
                      {selectedCourses.length === 0 && (
                        <p className="text-xs text-destructive">
                          Select at least one course to continue
                        </p>
                      )}
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={isCreating || selectedCourses.length === 0}
                    >
                      {isCreating ? "Sending Invitation..." : "Send Invitation"}
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">
                      Student will receive an email to set their password and access assigned courses
                    </p>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Audit Log Tab */}
            <TabsContent value="audit">
              <Card className="border-primary/20 bg-card/80 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Audit Log
                  </CardTitle>
                  <CardDescription>
                    Immutable event history (last 100 entries)
                  </CardDescription>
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
                              <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                                {new Date(log.created_at).toLocaleString()}
                              </TableCell>
                              <TableCell>
                                <Badge variant="outline" className="text-xs">
                                  {log.event_type.replace(/_/g, " ")}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex flex-col">
                                  <span className="text-xs">{logUser?.email || "—"}</span>
                                  <span className="text-xs text-muted-foreground">{logUser?.ssid || log.user_id?.slice(0, 8)}</span>
                                </div>
                              </TableCell>
                              <TableCell className="text-xs text-muted-foreground max-w-[200px] truncate">
                                {log.reason || JSON.stringify(log.metadata).slice(0, 50)}
                              </TableCell>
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
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AdminPanel;
