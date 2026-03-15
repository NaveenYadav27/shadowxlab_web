// Platform-wide page view tracker
// Logs each page navigation to platform_traffic table
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

const SESSION_KEY = "sxl_session_id";

function getSessionId(): string {
  let sid = sessionStorage.getItem(SESSION_KEY);
  if (!sid) {
    sid = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, sid);
  }
  return sid;
}

function getDeviceType(): string {
  const ua = navigator.userAgent;
  if (/Mobi|Android/i.test(ua)) return "Mobile";
  if (/Tablet|iPad/i.test(ua)) return "Tablet";
  return "Desktop";
}

function getBrowser(): string {
  const ua = navigator.userAgent;
  if (ua.includes("Firefox")) return "Firefox";
  if (ua.includes("Edg")) return "Edge";
  if (ua.includes("Chrome")) return "Chrome";
  if (ua.includes("Safari")) return "Safari";
  if (ua.includes("Opera") || ua.includes("OPR")) return "Opera";
  return "Other";
}

function getOS(): string {
  const ua = navigator.userAgent;
  if (ua.includes("Win")) return "Windows";
  if (ua.includes("Mac")) return "macOS";
  if (ua.includes("Linux")) return "Linux";
  if (ua.includes("Android")) return "Android";
  if (/iPhone|iPad|iPod/.test(ua)) return "iOS";
  return "Other";
}

function getUTMParams(): { utm_source: string | null; utm_medium: string | null; utm_campaign: string | null } {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source"),
    utm_medium: params.get("utm_medium"),
    utm_campaign: params.get("utm_campaign"),
  };
}

export const usePageTracker = () => {
  const location = useLocation();
  const lastPathRef = useRef<string>("");
  const pageEntryRef = useRef<number>(Date.now());

  useEffect(() => {
    const currentPath = location.pathname;

    // Don't track admin pages or duplicate same-path navigations
    if (currentPath.startsWith("/admin")) return;
    if (currentPath === lastPathRef.current) return;

    // Log duration for previous page
    if (lastPathRef.current) {
      const duration = Math.round((Date.now() - pageEntryRef.current) / 1000);
      if (duration > 1) {
        supabase
          .from("platform_traffic" as any)
          .update({ duration_seconds: duration } as any)
          .eq("session_id", getSessionId())
          .eq("page_path", lastPathRef.current)
          .order("created_at", { ascending: false })
          .limit(1)
          .then(() => {});
      }
    }

    lastPathRef.current = currentPath;
    pageEntryRef.current = Date.now();

    // Log the page view
    const logPageView = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      const utm = getUTMParams();

      await supabase.from("platform_traffic" as any).insert({
        session_id: getSessionId(),
        user_id: user?.id || null,
        page_path: currentPath,
        page_title: document.title,
        referrer: document.referrer || null,
        utm_source: utm.utm_source,
        utm_medium: utm.utm_medium,
        utm_campaign: utm.utm_campaign,
        device_type: getDeviceType(),
        browser: getBrowser(),
        operating_system: getOS(),
        screen_resolution: `${screen.width}x${screen.height}`,
        language: navigator.language,
        is_authenticated: !!user,
      } as any);
    };

    logPageView();
  }, [location.pathname]);
};
