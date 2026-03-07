// ============================================================================
// AstraNova Visitor Gate — Lead capture + OTP verification
// - Mandatory: name, email, mobile
// - Both email + mobile must be OTP-verified for unlimited access
// - Unverified = 1 hour limited access
// - Authenticated platform users bypass entirely
// ============================================================================

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useAccess } from "@/hooks/useAccess";
import {
  Building2, Shield, Network, Eye, ArrowRight, Loader2,
  Mail, Phone, CheckCircle2, Clock, AlertTriangle, RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const STORAGE_KEY = "astranova_visitor_access";

interface StoredAccess {
  granted: boolean;
  timestamp: number;
  visitorId?: string;
  fullyVerified?: boolean;
  expiresAt?: number; // epoch ms — 1hr for unverified
}

function getStoredAccess(): StoredAccess | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    const parsed: StoredAccess = JSON.parse(stored);
    if (!parsed.granted) return null;
    // Fully verified = 30 day access
    if (parsed.fullyVerified) {
      if (Date.now() - parsed.timestamp < 30 * 24 * 60 * 60 * 1000) return parsed;
      return null;
    }
    // Unverified = 1 hour access
    if (parsed.expiresAt && Date.now() < parsed.expiresAt) return parsed;
    // Expired
    return null;
  } catch { return null; }
}

function setStoredAccess(data: StoredAccess) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

interface VisitorTelemetry {
  ip_address?: string;
  country?: string;
  city?: string;
  region?: string;
  latitude?: number;
  longitude?: number;
  timezone?: string;
  isp?: string;
}

async function fetchTelemetry(): Promise<VisitorTelemetry> {
  try {
    const res = await fetch("https://ipapi.co/json/");
    if (!res.ok) return {};
    const data = await res.json();
    return {
      ip_address: data.ip, country: data.country_name, city: data.city,
      region: data.region, latitude: data.latitude, longitude: data.longitude,
      timezone: data.timezone, isp: data.org,
    };
  } catch { return {}; }
}

function getDeviceTelemetry() {
  const ua = navigator.userAgent;
  const isMobile = /Mobi|Android|iPhone|iPad/i.test(ua);
  const isTablet = /iPad|Tablet/i.test(ua);
  let browser = "Unknown", browserVersion = "";
  if (ua.includes("Chrome") && !ua.includes("Edg")) { browser = "Chrome"; browserVersion = ua.match(/Chrome\/([\d.]+)/)?.[1] || ""; }
  else if (ua.includes("Firefox")) { browser = "Firefox"; browserVersion = ua.match(/Firefox\/([\d.]+)/)?.[1] || ""; }
  else if (ua.includes("Safari") && !ua.includes("Chrome")) { browser = "Safari"; browserVersion = ua.match(/Version\/([\d.]+)/)?.[1] || ""; }
  else if (ua.includes("Edg")) { browser = "Edge"; browserVersion = ua.match(/Edg\/([\d.]+)/)?.[1] || ""; }
  let os = "Unknown";
  if (ua.includes("Windows")) os = "Windows"; else if (ua.includes("Mac OS")) os = "macOS";
  else if (ua.includes("Linux")) os = "Linux"; else if (ua.includes("Android")) os = "Android";
  else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";
  return {
    device_type: isTablet ? "Tablet" : isMobile ? "Mobile" : "Desktop",
    browser, browser_version: browserVersion, operating_system: os,
    screen_resolution: `${window.screen.width}x${window.screen.height}`,
    language: navigator.language, referrer: document.referrer || null,
  };
}

function getUTMParams() {
  const p = new URLSearchParams(window.location.search);
  return { utm_source: p.get("utm_source"), utm_medium: p.get("utm_medium"), utm_campaign: p.get("utm_campaign") };
}

interface AstraNovaVisitorGateProps {
  onAccessGranted: () => void;
}

type Step = "form" | "verify" | "limited";

export const AstraNovaVisitorGate = ({ onAccessGranted }: AstraNovaVisitorGateProps) => {
  // Auth check — verified platform users bypass
  const { user, loading: authLoading } = useAccess();

  const [step, setStep] = useState<Step>("form");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // OTP state
  const [visitorId, setVisitorId] = useState<string | null>(null);
  const [emailOtp, setEmailOtp] = useState("");
  const [mobileOtp, setMobileOtp] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);
  const [mobileVerified, setMobileVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [devEmailOtp, setDevEmailOtp] = useState<string | null>(null);

  // Timer for limited access
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);

  // Bypass for authenticated users
  useEffect(() => {
    if (!authLoading && user) {
      onAccessGranted();
    }
  }, [user, authLoading, onAccessGranted]);

  // Check stored access on mount
  useEffect(() => {
    const stored = getStoredAccess();
    if (stored) {
      if (stored.fullyVerified) {
        onAccessGranted();
      } else if (stored.expiresAt && Date.now() < stored.expiresAt) {
        setTimeRemaining(Math.floor((stored.expiresAt - Date.now()) / 1000));
        setVisitorId(stored.visitorId || null);
        onAccessGranted();
      }
    }
  }, [onAccessGranted]);

  // Countdown timer
  useEffect(() => {
    if (timeRemaining === null || timeRemaining <= 0) return;
    const interval = setInterval(() => {
      const stored = getStoredAccess();
      if (!stored || (stored.expiresAt && Date.now() >= stored.expiresAt)) {
        setTimeRemaining(0);
        localStorage.removeItem(STORAGE_KEY);
        window.location.reload();
        return;
      }
      setTimeRemaining(Math.floor((stored.expiresAt! - Date.now()) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [timeRemaining]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = "Name is required";
    else if (fullName.trim().length > 100) errs.fullName = "Name too long";
    if (!email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = "Invalid email address";
    else if (email.trim().length > 255) errs.email = "Email too long";
    if (!mobile.trim()) errs.mobile = "Mobile number is required";
    else if (!/^\+?[\d\s\-()]{7,20}$/.test(mobile.trim())) errs.mobile = "Invalid mobile number (include country code e.g. +91)";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    try {
      const telemetry = await fetchTelemetry();
      const device = getDeviceTelemetry();
      const utm = getUTMParams();
      const oneHourFromNow = new Date(Date.now() + 60 * 60 * 1000).toISOString();

      const { data, error } = await supabase.from("astranova_visitors" as any).insert({
        full_name: fullName.trim(),
        email: email.trim().toLowerCase(),
        mobile: mobile.trim(),
        page_visited: window.location.pathname,
        access_expires_at: oneHourFromNow,
        ...telemetry, ...device, ...utm,
      }).select("id").single();

      if (error) throw error;
      const newVisitorId = (data as any).id;
      setVisitorId(newVisitorId);

      // Send OTPs
      const { data: otpResult } = await supabase.functions.invoke("astranova-otp", {
        body: {
          action: "send_otp",
          visitor_id: newVisitorId,
          email: email.trim().toLowerCase(),
          mobile: mobile.trim(),
        },
      });

      if (otpResult?._dev_email_otp) {
        setDevEmailOtp(otpResult._dev_email_otp);
      }

      // Auto-verify mobile for US numbers
      if (otpResult?.mobile_auto_verified) {
        setMobileVerified(true);
      }

      // Grant 1-hour limited access immediately
      const expiresAt = Date.now() + 60 * 60 * 1000;
      setStoredAccess({
        granted: true, timestamp: Date.now(),
        visitorId: newVisitorId, fullyVerified: false, expiresAt,
      });

      setStep("verify");
      toast.success(otpResult?.mobile_auto_verified
        ? "Verification code sent to your email. Mobile auto-verified!"
        : "Verification codes sent to your email and mobile");
    } catch (err) {
      console.error("Visitor submission error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOtp = async (channel: "email" | "mobile") => {
    const otp = channel === "email" ? emailOtp : mobileOtp;
    if (!otp || otp.length !== 6) {
      toast.error("Please enter a 6-digit code");
      return;
    }
    setVerifying(true);

    try {
      const { data, error } = await supabase.functions.invoke("astranova-otp", {
        body: { action: "verify_otp", visitor_id: visitorId, otp, channel },
      });

      if (error || !data?.success) {
        toast.error(data?.message || "Verification failed");
        return;
      }

      if (channel === "email") setEmailVerified(true);
      if (channel === "mobile") setMobileVerified(true);

      if (data.fully_verified) {
        setStoredAccess({
          granted: true, timestamp: Date.now(),
          visitorId: visitorId!, fullyVerified: true,
        });
        toast.success("🎉 Fully verified! You now have unlimited access to AstraNova.");
        onAccessGranted();
      } else {
        toast.success(`${channel === "email" ? "Email" : "Mobile"} verified! Verify the other to get unlimited access.`);
      }
    } catch (err) {
      console.error("OTP verify error:", err);
      toast.error("Verification failed. Please try again.");
    } finally {
      setVerifying(false);
    }
  };

  const handleResendOtp = async (channel: "email" | "mobile") => {
    setResending(true);
    try {
      await supabase.functions.invoke("astranova-otp", {
        body: {
          action: "resend_otp", visitor_id: visitorId, channel,
          email: email.trim().toLowerCase(), mobile: mobile.trim(),
        },
      });
      toast.success(`New code sent to your ${channel}`);
    } catch {
      toast.error("Failed to resend. Try again.");
    } finally {
      setResending(false);
    }
  };

  const handleSkipVerification = () => {
    onAccessGranted();
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Authenticated users — already handled via useEffect
  if (user) return null;

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Building2 className="w-8 h-8 text-primary" />
            <h1 className="font-display text-2xl md:text-3xl font-bold">AstraNova</h1>
          </div>
          <p className="text-muted-foreground text-sm">Enterprise Security Simulation Environment</p>
          <div className="flex items-center justify-center gap-3 mt-3">
            {[
              { icon: Shield, label: "SOC Operations" },
              { icon: Network, label: "Network Lab" },
              { icon: Eye, label: "Live Monitoring" },
            ].map((item, i) => (
              <Badge key={i} variant="outline" className="text-[10px] gap-1 border-border/50">
                <item.icon className="w-3 h-3" /> {item.label}
              </Badge>
            ))}
          </div>
        </div>

        {/* ═══ STEP 1: FORM ═══ */}
        {step === "form" && (
          <form onSubmit={handleSubmit} className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-6 space-y-4">
            <div className="text-center mb-2">
              <h2 className="font-display text-lg font-semibold">Access the Simulation</h2>
              <p className="text-xs text-muted-foreground mt-1">
                Verify your email &amp; mobile for unlimited access, or explore for 1 hour
              </p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="fullName" className="text-xs">Full Name <span className="text-destructive">*</span></Label>
              <Input id="fullName" value={fullName} onChange={e => setFullName(e.target.value)}
                placeholder="Enter your full name" className={cn("bg-background/50", errors.fullName && "border-destructive")} maxLength={100} />
              {errors.fullName && <p className="text-[10px] text-destructive">{errors.fullName}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs">Email Address <span className="text-destructive">*</span></Label>
              <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@company.com" className={cn("bg-background/50", errors.email && "border-destructive")} maxLength={255} />
              {errors.email && <p className="text-[10px] text-destructive">{errors.email}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="mobile" className="text-xs">Mobile Number <span className="text-destructive">*</span></Label>
              <Input id="mobile" type="tel" value={mobile} onChange={e => setMobile(e.target.value)}
                placeholder="+91 98765 43210" className={cn("bg-background/50", errors.mobile && "border-destructive")} maxLength={20} />
              {errors.mobile && <p className="text-[10px] text-destructive">{errors.mobile}</p>}
            </div>

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending verification...</> :
                <>Get Access <ArrowRight className="w-4 h-4 ml-2" /></>}
            </Button>

            <p className="text-[9px] text-muted-foreground/60 text-center">
              Verification codes will be sent to your email and mobile. Both must be verified for unlimited access.
            </p>
          </form>
        )}

        {/* ═══ STEP 2: OTP VERIFICATION ═══ */}
        {step === "verify" && (
          <div className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-6 space-y-5">
            <div className="text-center mb-2">
              <h2 className="font-display text-lg font-semibold">Verify Your Identity</h2>
              <p className="text-xs text-muted-foreground mt-1">
                Enter the 6-digit codes sent to your email and mobile
              </p>
            </div>

            {/* Limited access notice */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <p className="text-[11px] text-amber-300">
                You have <strong>1 hour</strong> of limited access. Verify both to unlock unlimited access.
              </p>
            </div>

            {/* Email OTP */}
            <div className={cn("p-4 rounded-xl border", emailVerified ? "border-emerald-500/40 bg-emerald-500/5" : "border-border/50 bg-secondary/10")}>
              <div className="flex items-center gap-2 mb-2">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold">Email Verification</span>
                {emailVerified && <CheckCircle2 className="w-4 h-4 text-emerald-400 ml-auto" />}
              </div>
              {emailVerified ? (
                <p className="text-xs text-emerald-400">✓ Email verified</p>
              ) : (
                <div className="space-y-2">
                  <p className="text-[10px] text-muted-foreground">Code sent to {email}</p>
                  {devEmailOtp && (
                    <p className="text-[10px] text-amber-400/80 font-mono bg-amber-500/10 px-2 py-1 rounded">
                      Dev mode — Email OTP: {devEmailOtp}
                    </p>
                  )}
                  <div className="flex gap-2">
                    <Input value={emailOtp} onChange={e => setEmailOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      placeholder="Enter 6-digit code" className="bg-background/50 font-mono tracking-widest" maxLength={6} />
                    <Button size="sm" onClick={() => handleVerifyOtp("email")} disabled={verifying || emailOtp.length !== 6}>
                      {verifying ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Verify"}
                    </Button>
                  </div>
                  <button onClick={() => handleResendOtp("email")} disabled={resending}
                    className="text-[10px] text-primary hover:underline flex items-center gap-1">
                    <RefreshCw className={cn("w-3 h-3", resending && "animate-spin")} /> Resend code
                  </button>
                </div>
              )}
            </div>

            {/* Mobile OTP */}
            <div className={cn("p-4 rounded-xl border", mobileVerified ? "border-emerald-500/40 bg-emerald-500/5" : "border-border/50 bg-secondary/10")}>
              <div className="flex items-center gap-2 mb-2">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold">Mobile Verification</span>
                {mobileVerified && <CheckCircle2 className="w-4 h-4 text-emerald-400 ml-auto" />}
              </div>
              {mobileVerified ? (
                <p className="text-xs text-emerald-400">✓ Mobile verified</p>
              ) : (
                <div className="space-y-2">
                  <p className="text-[10px] text-muted-foreground">SMS sent to {mobile}</p>
                  <div className="flex gap-2">
                    <Input value={mobileOtp} onChange={e => setMobileOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      placeholder="Enter 6-digit code" className="bg-background/50 font-mono tracking-widest" maxLength={6} />
                    <Button size="sm" onClick={() => handleVerifyOtp("mobile")} disabled={verifying || mobileOtp.length !== 6}>
                      {verifying ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Verify"}
                    </Button>
                  </div>
                  <button onClick={() => handleResendOtp("mobile")} disabled={resending}
                    className="text-[10px] text-primary hover:underline flex items-center gap-1">
                    <RefreshCw className={cn("w-3 h-3", resending && "animate-spin")} /> Resend SMS
                  </button>
                </div>
              )}
            </div>

            {/* Skip / Continue */}
            <div className="flex items-center justify-between pt-2">
              <button onClick={handleSkipVerification} className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Continue with 1-hour access
              </button>
              {emailVerified && mobileVerified && (
                <Button size="sm" onClick={onAccessGranted} className="gap-1.5">
                  Enter AstraNova <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Timer Banner for limited access ───
export const AstraNovaAccessTimer = () => {
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = getStoredAccess();
    if (stored && !stored.fullyVerified && stored.expiresAt) {
      const remaining = Math.floor((stored.expiresAt - Date.now()) / 1000);
      if (remaining > 0) {
        setTimeRemaining(remaining);
        setVisible(true);
      }
    }
  }, []);

  useEffect(() => {
    if (!visible || timeRemaining === null) return;
    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev === null || prev <= 1) {
          localStorage.removeItem(STORAGE_KEY);
          window.location.reload();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [visible, timeRemaining]);

  if (!visible || timeRemaining === null || timeRemaining <= 0) return null;

  const mins = Math.floor(timeRemaining / 60);
  const secs = timeRemaining % 60;

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-card/90 backdrop-blur-xl border border-amber-500/30 rounded-xl px-4 py-3 shadow-lg max-w-xs">
      <div className="flex items-center gap-2 mb-1">
        <AlertTriangle className="w-4 h-4 text-amber-400" />
        <span className="text-xs font-semibold text-amber-300">Limited Access</span>
      </div>
      <p className="text-[10px] text-muted-foreground">
        {mins}:{secs.toString().padStart(2, "0")} remaining. Verify email &amp; mobile for unlimited access.
      </p>
    </div>
  );
};
