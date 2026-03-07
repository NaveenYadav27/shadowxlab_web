// Student Research Registration Gate for University Programs
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { GraduationCap, Building2, Mail, Phone, User, Hash, BookOpen } from "lucide-react";
import { toast } from "sonner";

const DEPARTMENTS = [
  "CSE", "AI", "ML", "Cybersecurity", "ECE", "IT", "Data Science"
];

const YEARS = [1, 2, 3, 4, 5];

interface Props {
  userId: string;
  onRegistered: () => void;
}

export const StudentResearchRegistration = ({ userId, onRegistered }: Props) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    student_name: "",
    roll_number: "",
    department: "",
    college_name: "",
    college_email: "",
    alternate_email: "",
    mobile_number: "",
    year_of_study: "",
  });

  const update = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.student_name || !form.roll_number || !form.department || !form.college_name || !form.college_email || !form.mobile_number || !form.year_of_study) {
      toast.error("Please fill all required fields");
      return;
    }

    setLoading(true);
    const { error } = await supabase.from("student_research_registrations" as any).insert({
      user_id: userId,
      student_name: form.student_name,
      roll_number: form.roll_number,
      department: form.department,
      college_name: form.college_name,
      college_email: form.college_email,
      alternate_email: form.alternate_email || null,
      mobile_number: form.mobile_number,
      year_of_study: parseInt(form.year_of_study),
    } as any);

    setLoading(false);
    if (error) {
      console.error("Registration error:", error);
      if (error.code === "23505") toast.error("This roll number is already registered");
      else toast.error(`Registration failed: ${error.message || "Please try again."}`);
      return;
    }
    toast.success("Research registration complete!");
    onRegistered();
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <GraduationCap className="w-7 h-7 text-primary" />
            <h1 className="font-display text-2xl font-bold">AstraNova — Student Registration</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Complete your academic registration to access the AstraNova simulation environment.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 bg-card/80 border border-border/50 rounded-2xl p-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Label className="flex items-center gap-1.5 mb-1.5"><User className="w-3.5 h-3.5" /> Full Name *</Label>
              <Input value={form.student_name} onChange={e => update("student_name", e.target.value)} placeholder="Enter your full name" />
            </div>
            <div>
              <Label className="flex items-center gap-1.5 mb-1.5"><Hash className="w-3.5 h-3.5" /> Roll Number *</Label>
              <Input value={form.roll_number} onChange={e => update("roll_number", e.target.value)} placeholder="e.g. 21CS101" />
            </div>
            <div>
              <Label className="flex items-center gap-1.5 mb-1.5"><BookOpen className="w-3.5 h-3.5" /> Department *</Label>
              <Select value={form.department} onValueChange={v => update("department", v)}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {DEPARTMENTS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2">
              <Label className="flex items-center gap-1.5 mb-1.5"><Building2 className="w-3.5 h-3.5" /> College / Institution *</Label>
              <Input value={form.college_name} onChange={e => update("college_name", e.target.value)} placeholder="Enter college name" />
            </div>
            <div>
              <Label className="flex items-center gap-1.5 mb-1.5"><Mail className="w-3.5 h-3.5" /> College Email *</Label>
              <Input type="email" value={form.college_email} onChange={e => update("college_email", e.target.value)} placeholder="name@college.edu" />
            </div>
            <div>
              <Label className="flex items-center gap-1.5 mb-1.5"><Mail className="w-3.5 h-3.5" /> Alternate Email</Label>
              <Input type="email" value={form.alternate_email} onChange={e => update("alternate_email", e.target.value)} placeholder="Optional" />
            </div>
            <div>
              <Label className="flex items-center gap-1.5 mb-1.5"><Phone className="w-3.5 h-3.5" /> Mobile *</Label>
              <Input value={form.mobile_number} onChange={e => update("mobile_number", e.target.value)} placeholder="+91 XXXXXXXXXX" />
            </div>
            <div>
              <Label className="flex items-center gap-1.5 mb-1.5"><GraduationCap className="w-3.5 h-3.5" /> Year of Study *</Label>
              <Select value={form.year_of_study} onValueChange={v => update("year_of_study", v)}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {YEARS.map(y => <SelectItem key={y} value={String(y)}>Year {y}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Registering..." : "Complete Registration & Access AstraNova"}
          </Button>
          <p className="text-[10px] text-muted-foreground/50 text-center">
            Your data is collected for learning analytics research purposes only.
          </p>
        </form>
      </div>
    </div>
  );
};
