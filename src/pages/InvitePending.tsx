// Invite Pending Page - Shown when demo expired, awaiting admin invitation
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Clock, Mail, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import shadowxLabLogo from "@/assets/shadowxlab-logo.png";

const InvitePending = () => {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [invitationStatus, setInvitationStatus] = useState<"none" | "pending" | "accepted" | "rejected">("none");
  const [isAccepting, setIsAccepting] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/signin");
      return;
    }

    checkInvitationStatus();
  }, [user, loading, navigate]);

  const checkInvitationStatus = async () => {
    if (!user) return;

    setIsChecking(true);
    const { data } = await supabase
      .from("admin_invitations")
      .select("status")
      .eq("user_id", user.id)
      .maybeSingle();

    if (data) {
      setInvitationStatus(data.status as typeof invitationStatus);
      
      if (data.status === "accepted") {
        // User already has full access
        navigate("/curriculum");
      }
    } else {
      setInvitationStatus("none");
    }
    setIsChecking(false);
  };

  const handleAcceptInvitation = async () => {
    setIsAccepting(true);

    try {
      const response = await supabase.functions.invoke("accept-invitation");

      if (response.error || response.data?.error) {
        toast({
          title: "Error",
          description: response.data?.error || "Failed to accept invitation",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Welcome!",
          description: "You now have full access to the platform.",
        });
        navigate("/curriculum");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
        variant: "destructive",
      });
    }

    setIsAccepting(false);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/signin");
  };

  if (loading || isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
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

          {invitationStatus === "pending" ? (
            <>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-success/20 flex items-center justify-center">
                <Mail className="w-8 h-8 text-success" />
              </div>
              <h1 className="font-display text-2xl font-bold text-foreground mb-2">
                You're Invited!
              </h1>
              <p className="text-muted-foreground mb-6">
                An administrator has invited you to access the full platform.
              </p>
              <Button
                onClick={handleAcceptInvitation}
                className="w-full glow-primary"
                disabled={isAccepting}
              >
                {isAccepting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Accepting...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Accept Invitation
                  </>
                )}
              </Button>
            </>
          ) : invitationStatus === "rejected" ? (
            <>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-destructive/20 flex items-center justify-center">
                <XCircle className="w-8 h-8 text-destructive" />
              </div>
              <h1 className="font-display text-2xl font-bold text-foreground mb-2">
                Access Not Granted
              </h1>
              <p className="text-muted-foreground mb-6">
                Unfortunately, your access request was not approved at this time.
                Please contact support for more information.
              </p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-warning/20 flex items-center justify-center">
                <Clock className="w-8 h-8 text-warning" />
              </div>
              <h1 className="font-display text-2xl font-bold text-foreground mb-2">
                Demo Completed
              </h1>
              <p className="text-muted-foreground mb-6">
                Your 30-minute demo has ended. Full access is granted by invitation only.
                Our team will review your profile and may reach out with an invitation.
              </p>
              <div className="bg-muted/50 rounded-lg p-4 text-left mb-6">
                <h3 className="font-medium text-sm mb-2">What happens next?</h3>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Our team reviews your demo performance</li>
                  <li>• Qualified candidates receive an invitation</li>
                  <li>• Accept the invitation for full access</li>
                </ul>
              </div>
            </>
          )}

          <Button
            variant="ghost"
            onClick={checkInvitationStatus}
            className="w-full mt-4"
          >
            Check for Invitation
          </Button>

          <Button
            variant="link"
            onClick={handleSignOut}
            className="w-full mt-2 text-muted-foreground"
          >
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InvitePending;
