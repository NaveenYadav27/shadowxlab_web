import { Link } from "react-router-dom";
import { MailCheck, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import shadowxLabLogo from "@/assets/shadowxlab-logo.png";

const VerifyEmail = () => {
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
            className="w-24 h-24 mx-auto mb-4 object-contain"
          />

          <MailCheck className="w-10 h-10 mx-auto mb-3 text-primary" />
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">Verify your email</h1>
          <p className="text-sm text-muted-foreground mb-6">
            We sent you a verification link. Open your inbox, verify your account, then sign in.
          </p>

          <div className="space-y-3">
            <Link to="/signin" className="block">
              <Button className="w-full">Go to Sign In</Button>
            </Link>
            <Link to="/register" className="block">
              <Button variant="outline" className="w-full">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Register
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
