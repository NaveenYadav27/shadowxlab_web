// ============================================================================
// AstraNova Visitor Gate — Lead capture form before accessing AstraNova pages
// Collects name, email, mobile + auto-detects IP, location, device telemetry
// ============================================================================

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { Building2, Shield, Network, Eye, ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const STORAGE_KEY = "astranova_visitor_access";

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
      ip_address: data.ip,
      country: data.country_name,
      city: data.city,
      region: data.region,
      latitude: data.latitude,
      longitude: data.longitude,
      timezone: data.timezone,
      isp: data.org,
    };
  } catch {
    return {};
  }
}

function getDeviceTelemetry() {
  const ua = navigator.userAgent;
  const isMobile = /Mobi|Android|iPhone|iPad/i.test(ua);
  const isTablet = /iPad|Tablet/i.test(ua);
  
  let browser = "Unknown";
  let browserVersion = "";
  if (ua.includes("Chrome") && !ua.includes("Edg")) {
    browser = "Chrome";
    browserVersion = ua.match(/Chrome\/([\d.]+)/)?.[1] || "";
  } else if (ua.includes("Firefox")) {
    browser = "Firefox";
    browserVersion = ua.match(/Firefox\/([\d.]+)/)?.[1] || "";
  } else if (ua.includes("Safari") && !ua.includes("Chrome")) {
    browser = "Safari";
    browserVersion = ua.match(/Version\/([\d.]+)/)?.[1] || "";
  } else if (ua.includes("Edg")) {
    browser = "Edge";
    browserVersion = ua.match(/Edg\/([\d.]+)/)?.[1] || "";
  }

  let os = "Unknown";
  if (ua.includes("Windows")) os = "Windows";
  else if (ua.includes("Mac OS")) os = "macOS";
  else if (ua.includes("Linux")) os = "Linux";
  else if (ua.includes("Android")) os = "Android";
  else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";

  return {
    device_type: isTablet ? "Tablet" : isMobile ? "Mobile" : "Desktop",
    browser,
    browser_version: browserVersion,
    operating_system: os,
    screen_resolution: `${window.screen.width}x${window.screen.height}`,
    language: navigator.language,
    referrer: document.referrer || null,
  };
}

function getUTMParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source"),
    utm_medium: params.get("utm_medium"),
    utm_campaign: params.get("utm_campaign"),
  };
}

interface AstraNovaVisitorGateProps {
  onAccessGranted: () => void;
}

export const AstraNovaVisitorGate = ({ onAccessGranted }: AstraNovaVisitorGateProps) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Check if already accessed
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.granted && Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000) {
          onAccessGranted();
        }
      } catch { /* ignore */ }
    }
  }, [onAccessGranted]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = "Name is required";
    else if (fullName.trim().length > 100) errs.fullName = "Name too long";
    
    if (!email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = "Invalid email";
    else if (email.trim().length > 255) errs.email = "Email too long";
    
    if (mobile && !/^[\d\s+\-()]{7,20}$/.test(mobile.trim())) errs.mobile = "Invalid mobile number";
    
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const [telemetry] = await Promise.all([fetchTelemetry()]);
      const device = getDeviceTelemetry();
      const utm = getUTMParams();

      const { error } = await supabase.from("astranova_visitors" as any).insert({
        full_name: fullName.trim(),
        email: email.trim().toLowerCase(),
        mobile: mobile.trim() || null,
        page_visited: window.location.pathname,
        ...telemetry,
        ...device,
        ...utm,
      });

      if (error) throw error;

      localStorage.setItem(STORAGE_KEY, JSON.stringify({ granted: true, timestamp: Date.now() }));
      toast.success("Access granted — Welcome to AstraNova");
      onAccessGranted();
    } catch (err) {
      console.error("Visitor tracking error:", err);
      // Still grant access even if tracking fails
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ granted: true, timestamp: Date.now() }));
      onAccessGranted();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Building2 className="w-8 h-8 text-primary" />
            <h1 className="font-display text-2xl md:text-3xl font-bold">AstraNova</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Enterprise Security Simulation Environment
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            {[
              { icon: Shield, label: "SOC Operations" },
              { icon: Network, label: "Network Lab" },
              { icon: Eye, label: "Live Monitoring" },
            ].map((item, i) => (
              <Badge key={i} variant="outline" className="text-[10px] gap-1 border-border/50">
                <item.icon className="w-3 h-3" />
                {item.label}
              </Badge>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-6 space-y-4">
          <div className="text-center mb-2">
            <h2 className="font-display text-lg font-semibold">Access the Simulation</h2>
            <p className="text-xs text-muted-foreground mt-1">
              Enter your details to explore AstraNova's enterprise infrastructure
            </p>
          </div>

          {/* Full Name */}
          <div className="space-y-1.5">
            <Label htmlFor="fullName" className="text-xs">Full Name <span className="text-destructive">*</span></Label>
            <Input
              id="fullName"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className={cn("bg-background/50", errors.fullName && "border-destructive")}
              maxLength={100}
            />
            {errors.fullName && <p className="text-[10px] text-destructive">{errors.fullName}</p>}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-xs">Email Address <span className="text-destructive">*</span></Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@company.com"
              className={cn("bg-background/50", errors.email && "border-destructive")}
              maxLength={255}
            />
            {errors.email && <p className="text-[10px] text-destructive">{errors.email}</p>}
          </div>

          {/* Mobile */}
          <div className="space-y-1.5">
            <Label htmlFor="mobile" className="text-xs">Mobile Number <span className="text-muted-foreground">(optional)</span></Label>
            <Input
              id="mobile"
              type="tel"
              value={mobile}
              onChange={e => setMobile(e.target.value)}
              placeholder="+91 98765 43210"
              className={cn("bg-background/50", errors.mobile && "border-destructive")}
              maxLength={20}
            />
            {errors.mobile && <p className="text-[10px] text-destructive">{errors.mobile}</p>}
          </div>

          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Verifying...</>
            ) : (
              <>Enter AstraNova <ArrowRight className="w-4 h-4 ml-2" /></>
            )}
          </Button>

          <p className="text-[9px] text-muted-foreground/60 text-center">
            By continuing, you agree to our data collection policy. Your information helps us improve the learning experience.
          </p>
        </form>
      </div>
    </div>
  );
};
