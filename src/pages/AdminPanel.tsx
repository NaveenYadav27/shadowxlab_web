// Admin Panel with User Management, Invitations, Module Assignment, and Audit Log
import { useState, useEffect } from "react";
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
import { itsmModules } from "@/data/itsmModules";
import { assignModuleToUser, removeModuleFromUser } from "@/hooks/useModuleAssignment";
import type { CourseCode } from "@/data/courses";
import { 
  UserPlus, Users, Shield, RefreshCw, Send, 
  Clock, CheckCircle2, XCircle, AlertTriangle,
  FileText, Ban, BookOpen, GraduationCap
} from "lucide-react";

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

interface EnrichedUser {
  user_id: string;
  email?: string;
  profile: UserProfile | null;
  feedback: VisitorFeedback | null;
  demoAccess: DemoAccess | null;
  invitation: AdminInvitation | null;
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

  // Create student form
  const [newEmail, setNewEmail] = useState("");
  const [newFullName, setNewFullName] = useState("");

  // Mentor feedback form
  const [mentorStruggle, setMentorStruggle] = useState("");
  const [mentorErrors, setMentorErrors] = useState("");
  const [mentorAssessment, setMentorAssessment] = useState("");
  const [mentorRecommendation, setMentorRecommendation] = useState<string>("");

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

    // Fetch related data
    const userIds = profiles.map(p => p.user_id);

    const [feedbackRes, demoRes, invitationRes] = await Promise.all([
      supabase.from("visitor_feedback").select("*").in("user_id", userIds),
      supabase.from("demo_access").select("*").in("user_id", userIds),
      supabase.from("admin_invitations").select("*").in("user_id", userIds),
    ]);

    const feedbackMap = new Map(feedbackRes.data?.map(f => [f.user_id, f]));
    const demoMap = new Map(demoRes.data?.map(d => [d.user_id, d]));
    const invitationMap = new Map(invitationRes.data?.map(i => [i.user_id, i]));

    const enrichedUsers: EnrichedUser[] = profiles.map(profile => ({
      user_id: profile.user_id,
      profile,
      feedback: feedbackMap.get(profile.user_id) || null,
      demoAccess: demoMap.get(profile.user_id) || null,
      invitation: invitationMap.get(profile.user_id) || null,
    }));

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

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);

    const response = await supabase.functions.invoke("create-student", {
      body: {
        email: newEmail,
        fullName: newFullName || undefined,
      },
    });

    if (response.error || response.data?.error) {
      toast({
        title: "Error",
        description: response.data?.error || response.error?.message || "Failed to invite student",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Invitation Sent",
        description: `Invitation email sent to ${newEmail}. They'll set their own password.`,
      });
      setNewEmail("");
      setNewFullName("");
      fetchUsers();
    }

    setIsCreating(false);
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

  const handleBlockUser = async (targetUserId: string, block: boolean) => {
    const { error } = await supabase
      .from("user_profiles")
      .update({ 
        is_blocked: block,
        blocked_at: block ? new Date().toISOString() : null,
        blocked_reason: block ? "Blocked by admin" : null,
      })
      .eq("user_id", targetUserId);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update user status",
        variant: "destructive",
      });
    } else {
      toast({
        title: block ? "User Blocked" : "User Unblocked",
        description: block ? "User can no longer access the platform." : "User access restored.",
      });
      fetchUsers();
    }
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
              <h1 className="font-display text-3xl font-bold">Admin Panel</h1>
            </div>
            <p className="text-muted-foreground">
              Manage users, module assignments, and view audit logs
            </p>
          </div>

          <Tabs defaultValue="users" className="space-y-6">
            <TabsList className="grid w-full max-w-lg grid-cols-4">
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="modules">Modules</TabsTrigger>
              <TabsTrigger value="create">Create</TabsTrigger>
              <TabsTrigger value="audit">Audit Log</TabsTrigger>
            </TabsList>

            {/* Users Tab */}
            <TabsContent value="users">
              <Card className="border-primary/20 bg-card/80 backdrop-blur">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-primary" />
                        All Users
                      </CardTitle>
                      <CardDescription>
                        {users.length} registered user{users.length !== 1 ? "s" : ""}
                      </CardDescription>
                    </div>
                    <Button variant="outline" size="sm" onClick={fetchAllData} disabled={isLoading}>
                      <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                      Refresh
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="text-center py-8 text-muted-foreground">Loading...</div>
                  ) : users.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">No users yet.</div>
                  ) : (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>User ID</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Score</TableHead>
                            <TableHead>Demo</TableHead>
                            <TableHead>Registered</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {users.map((u) => (
                            <TableRow key={u.user_id}>
                              <TableCell className="font-mono text-xs">
                                {u.user_id.slice(0, 8)}...
                              </TableCell>
                              <TableCell>{getStatusBadge(u)}</TableCell>
                              <TableCell>
                                {u.feedback ? (
                                  <span className={
                                    u.feedback.seriousness_score >= 70 ? "text-success" :
                                    u.feedback.seriousness_score >= 40 ? "text-warning" :
                                    "text-muted-foreground"
                                  }>
                                    {u.feedback.seriousness_score}
                                  </span>
                                ) : "—"}
                              </TableCell>
                              <TableCell>
                                {u.demoAccess ? (
                                  <span className="text-xs">
                                    {Math.floor(u.demoAccess.demo_time_used_seconds / 60)}m
                                  </span>
                                ) : "—"}
                              </TableCell>
                              <TableCell className="text-xs text-muted-foreground">
                                {u.profile?.created_at 
                                  ? new Date(u.profile.created_at).toLocaleDateString()
                                  : "—"}
                              </TableCell>
                              <TableCell>
                                <div className="flex gap-2">
                                  {!u.invitation && u.feedback && (
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => handleInviteUser(u.user_id)}
                                    >
                                      <Send className="w-3 h-3 mr-1" />
                                      Invite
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
                                          Submit assessment for this user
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
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleBlockUser(u.user_id, !u.profile?.is_blocked)}
                                  >
                                    <Ban className={`w-3 h-3 ${u.profile?.is_blocked ? "text-success" : "text-destructive"}`} />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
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
                            {u.profile?.display_name || u.user_id.slice(0, 8)}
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
                                  <TableCell className="font-mono text-xs">
                                    {userDisplay?.profile?.display_name || a.user_id.slice(0, 8)}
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

            {/* Create Tab */}
            <TabsContent value="create">
              <Card className="max-w-md border-primary/20 bg-card/80 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserPlus className="w-5 h-5 text-primary" />
                    Invite Student
                  </CardTitle>
                  <CardDescription>
                    Send an invitation email - student will set their own password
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
                    <Button type="submit" className="w-full" disabled={isCreating}>
                      {isCreating ? "Sending Invitation..." : "Send Invitation"}
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">
                      Student will receive an email to set their password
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
                        {auditLogs.map((log) => (
                          <TableRow key={log.id}>
                            <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                              {new Date(log.created_at).toLocaleString()}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs">
                                {log.event_type.replace(/_/g, " ")}
                              </Badge>
                            </TableCell>
                            <TableCell className="font-mono text-xs">
                              {log.user_id?.slice(0, 8) || "—"}
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground max-w-[200px] truncate">
                              {log.reason || JSON.stringify(log.metadata).slice(0, 50)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AdminPanel;
