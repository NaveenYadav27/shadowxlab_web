// Verify Email Page - Email verification pending screen
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Mail, RefreshCw, CheckCircle2 } from "lucide-react";
import shadowxLabLogo from "@/assets/shadowxlab-logo.png";

const VerifyEmail = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [isResending, setIsResending] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  // Determine redirect target: where the user was trying to go, or /curriculum
  const redirectTarget = (location.state as any)?.from?.pathname || "/curriculum";

  useEffect(() => {
    if (!loading && !user) {
      navigate("/signin");
      return;
    }

    // Check if already verified
    if (user?.email_confirmed_at) {
      setIsVerified(true);
      // Update profile
      supabase
        .from("user_profiles")
        .update({ email_verified: true })
        .eq("user_id", user.id)
        .then(() => {
          setTimeout(() => navigate(redirectTarget, { replace: true }), 2000);
        });
    }
  }, [user, loading, navigate]);

  const handleResendEmail = async () => {
    if (!user?.email) return;

    setIsResending(true);
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: user.email,
      options: {
        emailRedirectTo: `${window.location.origin}/verify-email`,
      },
    });

    if (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Email Sent",
        description: "Verification email has been resent. Check your inbox.",
      });
    }
    setIsResending(false);
  };

  const handleRefreshStatus = async () => {
    const { data } = await supabase.auth.refreshSession();
    if (data.user?.email_confirmed_at) {
      setIsVerified(true);
      await supabase
        .from("user_profiles")
        .update({ email_verified: true })
        .eq("user_id", data.user.id);
      
      toast({
        title: "Email Verified!",
        description: "Redirecting to dashboard...",
      });
      setTimeout(() => navigate(redirectTarget, { replace: true }), 1500);
    } else {
      toast({
        title: "Not Yet Verified",
        description: "Please click the link in your email to verify.",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden gradient-hero">
      <CyberGrid className="absolute inset-0" animated />
      <GlowOrb className="-top-32 -left-32" size="lg" />
      <GlowOrb className="bottom-0 right-0" size="lg" />

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-8 shadow-2xl text-center">
          <img
            src={shadowxLabLogo}
            alt="SHADOWXLAB"
            className="w-20 h-20 mx-auto mb-6 object-contain"
          />

          {isVerified ? (
            <>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-success/20 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-success" />
              </div>
              <h1 className="font-display text-2xl font-bold text-foreground mb-2">
                Email Verified!
              </h1>
              <p className="text-muted-foreground">
                Redirecting to dashboard...
              </p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <h1 className="font-display text-2xl font-bold text-foreground mb-2">
                Verify Your Email
              </h1>
              <p className="text-muted-foreground mb-6">
                We've sent a verification link to
                <br />
                <span className="text-foreground font-medium">{user?.email}</span>
              </p>

              <div className="space-y-3">
                <Button
                  onClick={handleRefreshStatus}
                  className="w-full"
                  variant="default"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  I've Verified My Email
                </Button>

                <Button
                  onClick={handleResendEmail}
                  variant="outline"
                  className="w-full"
                  disabled={isResending}
                >
                  {isResending ? "Sending..." : "Resend Verification Email"}
                </Button>
              </div>

              <p className="text-xs text-muted-foreground mt-6">
                Can't find the email? Check your spam folder.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
