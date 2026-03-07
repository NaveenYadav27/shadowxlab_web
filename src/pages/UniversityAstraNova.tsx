// University AstraNova — Full simulation instance for university program
// Reuses the main AstraNova infrastructure without simplification
import { useAuth } from "@/hooks/useAuth";
import { useUniversityAccess } from "@/hooks/useUniversityAccess";
import { isRootSuperAdmin } from "@/lib/rootAccess";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AstraNovaCompany from "@/pages/AstraNovaCompany";

export default function UniversityAstraNova() {
  const { user } = useAuth();
  const { hasAccess, isLoading } = useUniversityAccess();
  const isAdmin = isRootSuperAdmin(user?.email);

  if (!user) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-20 pb-16 flex items-center justify-center">
          <div className="text-center p-6 rounded-xl border border-primary/30 bg-primary/5 max-w-md">
            <Lock className="w-8 h-8 mx-auto mb-3 text-primary/60" />
            <h3 className="font-display text-lg font-bold mb-2">University AstraNova</h3>
            <p className="text-sm text-muted-foreground mb-4">Sign in to access the simulation environment.</p>
            <Link to="/signin"><Button>Sign In</Button></Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-20 pb-16 flex items-center justify-center">
          <p className="text-muted-foreground animate-pulse">Verifying access...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!hasAccess && !isAdmin) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-20 pb-16 flex items-center justify-center">
          <div className="text-center p-6 rounded-xl border border-destructive/30 bg-destructive/5 max-w-md">
            <Lock className="w-8 h-8 mx-auto mb-3 text-destructive/60" />
            <h3 className="font-display text-lg font-bold mb-2">Access Restricted</h3>
            <p className="text-sm text-muted-foreground">This simulation is available only to authorized university students.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Full AstraNova instance — same as main, no simplification
  return <AstraNovaCompany />;
}
