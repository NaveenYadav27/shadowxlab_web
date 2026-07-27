// Auth Error Fallback — shown when auth state cannot be resolved
import { Button } from "@/components/ui/button";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { AlertTriangle, RefreshCw, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import shadowxLabLogo from "@/assets/shadowxlab-logo.png";

const AuthError = () => {
  const navigate = useNavigate();

  const handleRetry = () => {
    localStorage.removeItem("sb-elwrmeangdmcorynhguo-auth-token");
    navigate("/signin", { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden gradient-hero">
      <CyberGrid className="absolute inset-0" />
      <GlowOrb className="-top-32 -left-32" size="lg" />

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-8 shadow-2xl text-center">
          <img
            src={shadowxLabLogo}
            alt="SHADOWXLAB"
            className="w-20 h-20 mx-auto mb-6 object-contain"
          />

          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-warning/20 flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-warning" />
          </div>

          <h1 className="font-display text-2xl font-bold text-foreground mb-2">
            Authentication Issue
          </h1>
          <p className="text-muted-foreground text-sm mb-6">
            We couldn't verify your session. This can happen if your session expired or your browser cleared its data.
          </p>

          <div className="space-y-3">
            <Button onClick={handleRetry} className="w-full">
              <RefreshCw className="w-4 h-4 mr-2" />
              Sign In Again
            </Button>

            <Link to="/">
              <Button variant="outline" className="w-full">
                Go to Homepage
              </Button>
            </Link>
          </div>

          <p className="text-xs text-muted-foreground mt-6">
            If this issue persists, contact{" "}
            <a
              href="mailto:support@shadowxlab.com"
              className="text-primary hover:underline inline-flex items-center gap-1"
            >
              <Mail className="w-3 h-3" />
              support@shadowxlab.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthError;
