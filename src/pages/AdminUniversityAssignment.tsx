// Admin University Course Assignment Page
import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { supabase } from "@/integrations/supabase/client";
import { useAccess } from "@/hooks/useAccess";
import { toast } from "sonner";
import { GraduationCap, UserPlus, Users, Building2, Search, CheckCircle2, XCircle, Calendar } from "lucide-react";
import { isRootSuperAdmin } from "@/lib/rootAccess";

const DEPARTMENTS = ["CSE", "AI", "ML", "Cybersecurity", "ECE", "IT", "Data Science"];

interface Registration {
  id: string;
  user_id: string;
  student_name: string;
  roll_number: string;
  department: string;
  college_name: string;
  college_email: string;
  year_of_study: number;
  registered_at: string;
}

interface Assignment {
  id: string;
  user_id: string | null;
  department: string | null;
  college_name: string | null;
  assignment_type: string;
  start_date: string;
  end_date: string;
  is_active: boolean;
  created_at: string;
}

export default function AdminUniversityAssignment() {
  const { user, isAdmin } = useAccess();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Assignment form
  const [assignType, setAssignType] = useState<"individual" | "department" | "college">("individual");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [selectedDept, setSelectedDept] = useState("");
  const [selectedCollege, setSelectedCollege] = useState("");
  const [startDate, setStartDate] = useState(new Date().toISOString().split("T")[0]);
  const [endDate, setEndDate] = useState(new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0]);

  const isRoot = isRootSuperAdmin(user?.email);

  useEffect(() => {
    if (!isAdmin && !isRoot) return;
    fetchData();
  }, [isAdmin, isRoot]);

  const fetchData = async () => {
    setLoading(true);
    const [regRes, assignRes] = await Promise.all([
      supabase.from("student_research_registrations" as any).select("*").order("registered_at", { ascending: false }),
      supabase.from("university_assignments" as any).select("*").order("created_at", { ascending: false }),
    ]);
    if (regRes.data) setRegistrations(regRes.data as any);
    if (assignRes.data) setAssignments(assignRes.data as any);
    setLoading(false);
  };

  const assignCourse = async () => {
    if (!user) return;

    if (assignType === "individual" && !selectedUserId) {
      toast.error("Select a student to assign");
      return;
    }

    const payload: any = {
      assigned_by: user.id,
      start_date: startDate,
      end_date: endDate,
      is_active: true,
      assignment_type: assignType,
    };

    if (assignType === "individual") {
      payload.user_id = selectedUserId;
      // Also add role and enrollment
      await supabase.from("user_roles").insert({ user_id: selectedUserId, role: "university_student" as any } as any);
      await supabase.from("course_enrollments").insert({ user_id: selectedUserId, course_code: "university" as any } as any);
    } else if (assignType === "department") {
      payload.department = selectedDept;
      // Assign all students in department
      const deptStudents = registrations.filter(r => r.department === selectedDept);
      for (const s of deptStudents) {
        await supabase.from("user_roles").insert({ user_id: s.user_id, role: "university_student" as any } as any);
        await supabase.from("course_enrollments").insert({ user_id: s.user_id, course_code: "university" as any } as any);
      }
    } else {
      payload.college_name = selectedCollege;
      const collegeStudents = registrations.filter(r => r.college_name === selectedCollege);
      for (const s of collegeStudents) {
        await supabase.from("user_roles").insert({ user_id: s.user_id, role: "university_student" as any } as any);
        await supabase.from("course_enrollments").insert({ user_id: s.user_id, course_code: "university" as any } as any);
      }
    }

    const { error } = await supabase.from("university_assignments" as any).insert(payload as any);
    if (error) {
      toast.error("Assignment failed");
    } else {
      toast.success("University course assigned successfully");
      fetchData();
    }
  };

  const toggleAssignment = async (id: string, isActive: boolean) => {
    await supabase.from("university_assignments" as any).update({ is_active: !isActive } as any).eq("id", id);
    fetchData();
  };

  if (!isAdmin && !isRoot) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-20 pb-16 flex items-center justify-center">
          <p className="text-muted-foreground">Access restricted to administrators.</p>
        </main>
        <Footer />
      </div>
    );
  }

  const filtered = registrations.filter(r =>
    r.student_name.toLowerCase().includes(search.toLowerCase()) ||
    r.roll_number.toLowerCase().includes(search.toLowerCase()) ||
    r.college_name.toLowerCase().includes(search.toLowerCase())
  );

  const colleges = [...new Set(registrations.map(r => r.college_name))];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="w-7 h-7 text-primary" />
            <h1 className="font-display text-2xl font-bold">University Course Assignment</h1>
          </div>

          <Tabs defaultValue="assign">
            <TabsList>
              <TabsTrigger value="assign">Assign Course</TabsTrigger>
              <TabsTrigger value="students">Registered Students ({registrations.length})</TabsTrigger>
              <TabsTrigger value="active">Active Assignments ({assignments.filter(a => a.is_active).length})</TabsTrigger>
            </TabsList>

            {/* Assign Tab */}
            <TabsContent value="assign" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><UserPlus className="w-5 h-5" /> New Assignment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Assignment Type</Label>
                    <Select value={assignType} onValueChange={(v: any) => setAssignType(v)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="individual">Individual Student</SelectItem>
                        <SelectItem value="department">Entire Department</SelectItem>
                        <SelectItem value="college">Entire College</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {assignType === "individual" && (
                    <div>
                      <Label>Select Student</Label>
                      <Select value={selectedUserId} onValueChange={setSelectedUserId}>
                        <SelectTrigger><SelectValue placeholder="Choose student..." /></SelectTrigger>
                        <SelectContent>
                          {registrations.map(r => (
                            <SelectItem key={r.user_id} value={r.user_id}>
                              {r.student_name} ({r.roll_number}) — {r.college_name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {assignType === "department" && (
                    <div>
                      <Label>Select Department</Label>
                      <Select value={selectedDept} onValueChange={setSelectedDept}>
                        <SelectTrigger><SelectValue placeholder="Choose department..." /></SelectTrigger>
                        <SelectContent>
                          {DEPARTMENTS.map(d => (
                            <SelectItem key={d} value={d}>{d} ({registrations.filter(r => r.department === d).length} students)</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {assignType === "college" && (
                    <div>
                      <Label>Select College</Label>
                      <Select value={selectedCollege} onValueChange={setSelectedCollege}>
                        <SelectTrigger><SelectValue placeholder="Choose college..." /></SelectTrigger>
                        <SelectContent>
                          {colleges.map(c => (
                            <SelectItem key={c} value={c}>{c} ({registrations.filter(r => r.college_name === c).length} students)</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Start Date</Label>
                      <Input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
                    </div>
                    <div>
                      <Label className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> End Date</Label>
                      <Input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
                    </div>
                  </div>

                  <Button onClick={assignCourse} className="w-full gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Assign University Course
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Students Tab */}
            <TabsContent value="students" className="mt-4">
              <div className="flex items-center gap-2 mb-4">
                <Search className="w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search students..." value={search} onChange={e => setSearch(e.target.value)} className="max-w-sm" />
              </div>
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Roll Number</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>College</TableHead>
                        <TableHead>Year</TableHead>
                        <TableHead>Registered</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filtered.map(r => (
                        <TableRow key={r.id}>
                          <TableCell className="font-medium">{r.student_name}</TableCell>
                          <TableCell><Badge variant="outline" className="font-mono text-[10px]">{r.roll_number}</Badge></TableCell>
                          <TableCell>{r.department}</TableCell>
                          <TableCell className="text-xs">{r.college_name}</TableCell>
                          <TableCell>Year {r.year_of_study}</TableCell>
                          <TableCell className="text-xs text-muted-foreground">{new Date(r.registered_at).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setAssignType("individual");
                                setSelectedUserId(r.user_id);
                              }}
                              className="text-xs"
                            >
                              Assign
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Active Assignments Tab */}
            <TabsContent value="active" className="mt-4">
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Type</TableHead>
                        <TableHead>Target</TableHead>
                        <TableHead>Start</TableHead>
                        <TableHead>End</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {assignments.map(a => (
                        <TableRow key={a.id}>
                          <TableCell><Badge variant="outline">{a.assignment_type}</Badge></TableCell>
                          <TableCell className="text-sm">
                            {a.assignment_type === "individual" ? registrations.find(r => r.user_id === a.user_id)?.student_name || a.user_id?.slice(0, 8)
                              : a.assignment_type === "department" ? a.department
                              : a.college_name}
                          </TableCell>
                          <TableCell className="text-xs">{new Date(a.start_date).toLocaleDateString()}</TableCell>
                          <TableCell className="text-xs">{new Date(a.end_date).toLocaleDateString()}</TableCell>
                          <TableCell>
                            {a.is_active
                              ? <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30">Active</Badge>
                              : <Badge variant="outline" className="text-muted-foreground">Disabled</Badge>}
                          </TableCell>
                          <TableCell>
                            <Switch checked={a.is_active} onCheckedChange={() => toggleAssignment(a.id, a.is_active)} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}
