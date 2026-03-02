// Pending Approval Page - RangeForce-style "request under review"
import { useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useUserProfile, getDisplayName } from "@/hooks/useUserProfile";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Button } from "@/components/ui/button";
import { Clock, Shield, Mail, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import shadowxLabLogo from "@/assets/shadowxlab-logo.png";

const PendingApproval = () => {
  const { user, signOut } = useAuth();
  const { profile } = useUserProfile();
  const displayName = getDisplayName(profile);
  const navigate = useNavigate();
  const { enrollments, loading: enrollmentLoading, refetch } = useCourseEnrollment();

  // Auto-redirect if user becomes approved (enrollment appears)
  const checkApproval = useCallback(() => {
    if (refetch) refetch();
  }, [refetch]);

  useEffect(() => {
    if (!enrollmentLoading && enrollments.some(e => e.isActive)) {
      navigate("/curriculum", { replace: true });
    }
  }, [enrollments, enrollmentLoading, navigate]);

  // Re-check on window focus
  useEffect(() => {
    const onFocus = () => checkApproval();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [checkApproval]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <section className="relative py-20 overflow-hidden">
          <CyberGrid className="absolute inset-0" />
          <GlowOrb className="top-0 right-1/4" size="lg" />

          <div className="container mx-auto px-4 relative z-10 max-w-2xl">
            <div className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-10 shadow-2xl text-center">
              {/* Logo */}
              <img
                src={shadowxLabLogo}
                alt="SHADOWXLAB"
                className="w-20 h-20 mx-auto mb-6 object-contain"
              />

              {/* Status Icon */}
              <div className="w-16 h-16 rounded-full bg-warning/10 border border-warning/30 flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-warning" />
              </div>

              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
                Access Request Under Review
              </h1>

              <p className="text-muted-foreground mb-2">
                Welcome, <span className="text-primary font-medium">{displayName}</span>
              </p>

              <p className="text-muted-foreground text-sm mb-8 max-w-md mx-auto">
                Your registration has been received. Our team is reviewing your request and will grant platform access shortly. You will receive an email notification once approved.
              </p>

              {/* Status Steps */}
              <div className="bg-background/50 rounded-xl p-6 mb-8 text-left">
                <h3 className="font-display font-semibold text-sm mb-4 text-foreground">Registration Status</h3>
                <div className="space-y-4">
                  <StatusStep
                    icon={Mail}
                    label="Account Created"
                    description={user?.email || ""}
                    completed
                  />
                  <StatusStep
                    icon={Shield}
                    label="Email Verified"
                    description="Identity confirmed"
                    completed
                  />
                  <StatusStep
                    icon={Clock}
                    label="Admin Review"
                    description="Pending — access will be granted by admin"
                    active
                  />
                </div>
              </div>

              <p className="text-xs text-muted-foreground mb-6">
                Need immediate access? Contact{" "}
                <a href="mailto:support@shadowxlab.com" className="text-primary hover:underline">
                  support@shadowxlab.com
                </a>
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/bootcamp">
                  <Button variant="outline" size="sm">
                    View Bootcamp Details
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => signOut()}
                  className="text-muted-foreground"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

const StatusStep = ({
  icon: Icon,
  label,
  description,
  completed,
  active,
}: {
  icon: React.ElementType;
  label: string;
  description: string;
  completed?: boolean;
  active?: boolean;
}) => (
  <div className="flex items-start gap-3">
    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
        completed
          ? "bg-success/20 text-success"
          : active
          ? "bg-warning/20 text-warning animate-pulse"
          : "bg-muted/30 text-muted-foreground"
      }`}
    >
      <Icon className="w-4 h-4" />
    </div>
    <div>
      <p className={`text-sm font-medium ${completed ? "text-success" : active ? "text-warning" : "text-muted-foreground"}`}>
        {label}
      </p>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  </div>
);

export default PendingApproval;
