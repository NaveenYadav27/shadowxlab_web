// Admin AI Mentor Management — Bulk enable/disable AI Mentor for students
import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useAccess } from "@/hooks/useAccess";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { toggleAIMentorForUser } from "@/hooks/useAIMentorAccess";
import { Bot, Search, RefreshCw, Users, CheckCircle2, XCircle } from "lucide-react";

interface MentorUser {
  user_id: string;
  email: string;
  display_name: string | null;
  is_enabled: boolean;
}

const AdminAIMentor = () => {
  const { user, isAdmin, loading, profileLoading } = useAccess();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [users, setUsers] = useState<MentorUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [toggling, setToggling] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !profileLoading && !isAdmin) navigate("/");
  }, [loading, profileLoading, isAdmin, navigate]);

  useEffect(() => {
    if (isAdmin) fetchUsers();
  }, [isAdmin]);

  const fetchUsers = async () => {
    setIsLoading(true);
    // Get all user profiles + their ai_mentor_access status
    const [profilesRes, accessRes] = await Promise.all([
      supabase.from('user_profiles').select('user_id, email, display_name'),
      supabase.from('ai_mentor_access').select('user_id, is_enabled'),
    ]);

    const accessMap = new Map<string, boolean>();
    (accessRes.data || []).forEach((a: any) => accessMap.set(a.user_id, a.is_enabled));

    const merged: MentorUser[] = (profilesRes.data || []).map((p: any) => ({
      user_id: p.user_id,
      email: p.email || '',
      display_name: p.display_name,
      is_enabled: accessMap.get(p.user_id) ?? false,
    }));

    setUsers(merged);
    setIsLoading(false);
  };

  const handleToggle = async (userId: string, enabled: boolean) => {
    if (!user) return;
    setToggling(userId);
    const result = await toggleAIMentorForUser(userId, enabled, user.id);
    if (result.success) {
      setUsers(prev => prev.map(u => u.user_id === userId ? { ...u, is_enabled: enabled } : u));
      toast({ title: enabled ? "AI Mentor Enabled" : "AI Mentor Disabled", description: `Updated for ${users.find(u => u.user_id === userId)?.email}` });
    } else {
      toast({ title: "Error", description: result.error, variant: "destructive" });
    }
    setToggling(null);
  };

  const handleBulkEnable = async () => {
    if (!user) return;
    const filtered = filteredUsers.filter(u => !u.is_enabled);
    for (const u of filtered) {
      await toggleAIMentorForUser(u.user_id, true, user.id);
    }
    await fetchUsers();
    toast({ title: "Bulk Enabled", description: `AI Mentor enabled for ${filtered.length} users` });
  };

  const handleBulkDisable = async () => {
    if (!user) return;
    const filtered = filteredUsers.filter(u => u.is_enabled);
    for (const u of filtered) {
      await toggleAIMentorForUser(u.user_id, false, user.id);
    }
    await fetchUsers();
    toast({ title: "Bulk Disabled", description: `AI Mentor disabled for ${filtered.length} users` });
  };

  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users;
    const q = searchQuery.toLowerCase();
    return users.filter(u =>
      u.email?.toLowerCase().includes(q) ||
      u.display_name?.toLowerCase().includes(q)
    );
  }, [users, searchQuery]);

  const enabledCount = users.filter(u => u.is_enabled).length;

  if (loading || profileLoading) return null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20 pb-16 max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <Bot className="w-7 h-7 text-primary" />
          <div>
            <h1 className="font-display text-2xl font-bold">AI Mentor Access Management</h1>
            <p className="text-sm text-muted-foreground">Enable or disable AI Mentor for individual students</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="border-primary/20">
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-primary">{users.length}</div>
              <div className="text-sm text-muted-foreground">Total Users</div>
            </CardContent>
          </Card>
          <Card className="border-primary/20">
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-green-500">{enabledCount}</div>
              <div className="text-sm text-muted-foreground">Mentor Enabled</div>
            </CardContent>
          </Card>
          <Card className="border-primary/20">
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-muted-foreground">{users.length - enabledCount}</div>
              <div className="text-sm text-muted-foreground">Mentor Disabled</div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-primary/20 bg-card/80">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" /> Student AI Mentor Access
                </CardTitle>
                <CardDescription>Toggle AI Mentor access per student. Admins always have access.</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleBulkEnable}>
                  <CheckCircle2 className="w-4 h-4 mr-1" /> Enable All Visible
                </Button>
                <Button variant="outline" size="sm" onClick={handleBulkDisable}>
                  <XCircle className="w-4 h-4 mr-1" /> Disable All Visible
                </Button>
                <Button variant="outline" size="sm" onClick={fetchUsers} disabled={isLoading}>
                  <RefreshCw className={`w-4 h-4 mr-1 ${isLoading ? "animate-spin" : ""}`} /> Refresh
                </Button>
              </div>
            </div>
            <div className="relative mt-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search by email or name..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-10" />
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground">Loading users...</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead className="text-center">AI Mentor</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map(u => (
                    <TableRow key={u.user_id}>
                      <TableCell className="font-medium">{u.display_name || "—"}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{u.email}</TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-2">
                          <Switch
                            checked={u.is_enabled}
                            onCheckedChange={val => handleToggle(u.user_id, val)}
                            disabled={toggling === u.user_id}
                          />
                          <Badge variant={u.is_enabled ? "default" : "secondary"} className="text-xs">
                            {u.is_enabled ? "Enabled" : "Disabled"}
                          </Badge>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default AdminAIMentor;
