// Verify Mobile Page - Mobile OTP verification
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Smartphone, Send, CheckCircle2 } from "lucide-react";
import shadowxLabLogo from "@/assets/shadowxlab-logo.png";

const COUNTRY_CODES = [
  { code: "+1", country: "US/CA" },
  { code: "+44", country: "UK" },
  { code: "+91", country: "India" },
  { code: "+61", country: "Australia" },
  { code: "+49", country: "Germany" },
  { code: "+33", country: "France" },
  { code: "+81", country: "Japan" },
  { code: "+86", country: "China" },
  { code: "+971", country: "UAE" },
  { code: "+65", country: "Singapore" },
];

const VerifyMobile = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [step, setStep] = useState<"phone" | "otp" | "verified">("phone");
  const [countryCode, setCountryCode] = useState("+1");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/signin");
    }
  }, [user, loading, navigate]);

  const formatE164 = (code: string, number: string): string => {
    // Remove all non-digits from phone number
    const cleanNumber = number.replace(/\D/g, "");
    return `${code}${cleanNumber}`;
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();

    if (phoneNumber.length < 6) {
      toast({
        title: "Invalid Number",
        description: "Please enter a valid phone number.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const mobileE164 = formatE164(countryCode, phoneNumber);

      const response = await supabase.functions.invoke("send-mobile-otp", {
        body: {
          mobile_number: mobileE164,
          country_code: countryCode,
        },
      });

      if (response.error || response.data?.error) {
        toast({
          title: "Error",
          description: response.data?.error || response.error?.message || "Failed to send OTP",
          variant: "destructive",
        });
      } else {
        toast({
          title: "OTP Sent",
          description: "Check your phone for the verification code.",
        });
        setStep("otp");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
        variant: "destructive",
      });
    }

    setIsLoading(false);
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      toast({
        title: "Invalid OTP",
        description: "Please enter the 6-digit code.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await supabase.functions.invoke("verify-mobile-otp", {
        body: { otp },
      });

      if (response.error || response.data?.error) {
        toast({
          title: "Verification Failed",
          description: response.data?.error || response.error?.message || "Invalid OTP",
          variant: "destructive",
        });
      } else {
        setStep("verified");
        toast({
          title: "Mobile Verified!",
          description: "Redirecting to feedback form...",
        });
        setTimeout(() => navigate("/visitor-feedback"), 2000);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
        variant: "destructive",
      });
    }

    setIsLoading(false);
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
        <div className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-6">
            <img
              src={shadowxLabLogo}
              alt="SHADOWXLAB"
              className="w-20 h-20 mx-auto mb-4 object-contain"
            />
          </div>

          {step === "verified" ? (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-success/20 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-success" />
              </div>
              <h1 className="font-display text-2xl font-bold text-foreground mb-2">
                Mobile Verified!
              </h1>
              <p className="text-muted-foreground">
                Redirecting to feedback form...
              </p>
            </div>
          ) : step === "otp" ? (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                  <Smartphone className="w-7 h-7 text-primary" />
                </div>
                <h1 className="font-display text-xl font-bold text-foreground mb-2">
                  Enter Verification Code
                </h1>
                <p className="text-muted-foreground text-sm">
                  We sent a 6-digit code to
                  <br />
                  <span className="text-foreground">{countryCode} {phoneNumber}</span>
                </p>
              </div>

              <div className="flex justify-center">
                <InputOTP
                  maxLength={6}
                  value={otp}
                  onChange={setOtp}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              <Button
                onClick={handleVerifyOTP}
                className="w-full"
                disabled={isLoading || otp.length !== 6}
              >
                {isLoading ? "Verifying..." : "Verify Code"}
              </Button>

              <Button
                variant="ghost"
                className="w-full text-muted-foreground"
                onClick={() => {
                  setStep("phone");
                  setOtp("");
                }}
              >
                Change Phone Number
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSendOTP} className="space-y-6">
              <div className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                  <Smartphone className="w-7 h-7 text-primary" />
                </div>
                <h1 className="font-display text-xl font-bold text-foreground mb-2">
                  Verify Your Mobile
                </h1>
                <p className="text-muted-foreground text-sm">
                  Enter your phone number to receive a verification code
                </p>
              </div>

              <div className="space-y-2">
                <Label>Country Code</Label>
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} ({c.country})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input
                  type="tel"
                  placeholder="1234567890"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
                  required
                  className="bg-background/50"
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading || phoneNumber.length < 6}
              >
                {isLoading ? (
                  "Sending..."
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Verification Code
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyMobile;
