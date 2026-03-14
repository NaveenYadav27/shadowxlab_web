import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SemesterCapabilitySimulator } from "@/components/university/SemesterCapabilitySimulator";
import { useAuth } from "@/hooks/useAuth";
import { isRootSuperAdmin } from "@/lib/rootAccess";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Lock } from "lucide-react";

export default function UniversitySemester() {
  const { user } = useAuth();
  const isAdmin = isRootSuperAdmin(user?.email);

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-20 pb-16 flex items-center justify-center">
          <div className="text-center p-8 rounded-xl border border-destructive/30 bg-destructive/5 max-w-md">
            <Lock className="w-8 h-8 mx-auto mb-3 text-destructive/60" />
            <h3 className="font-display text-lg font-bold mb-2">Admin Only</h3>
            <p className="text-sm text-muted-foreground mb-4">This page is restricted to administrators.</p>
            <Link to="/university"><Button variant="outline">Back to University</Button></Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <Link to="/university" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to University Program
          </Link>
          <SemesterCapabilitySimulator />
        </div>
      </main>
      <Footer />
    </div>
  );
}
