// Send Mobile OTP - Validates E.164 format, checks rate limits, sends via Twilio
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const MAX_OTP_PER_10_MIN = 3;
const MAX_OTP_PER_24_HR = 5;

function isValidE164(phone: string): boolean {
  return /^\+[1-9]\d{6,14}$/.test(phone);
}

function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Simple hash function for OTP (using Web Crypto API)
async function hashOTP(otp: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(otp);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

async function sendTwilioSMS(to: string, body: string): Promise<{ success: boolean; error?: string }> {
  const accountSid = Deno.env.get("TWILIO_ACCOUNT_SID");
  const authToken = Deno.env.get("TWILIO_AUTH_TOKEN");
  const fromNumber = Deno.env.get("TWILIO_PHONE_NUMBER");

  if (!accountSid || !authToken || !fromNumber) {
    console.error("Twilio credentials not configured");
    return { success: false, error: "SMS service not configured" };
  }

  const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
  const credentials = btoa(`${accountSid}:${authToken}`);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": `Basic ${credentials}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        To: to,
        From: fromNumber,
        Body: body,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Twilio error:", errorData);
      return { success: false, error: errorData.message || "Failed to send SMS" };
    }

    return { success: true };
  } catch (error) {
    console.error("Twilio request failed:", error);
    return { success: false, error: "SMS delivery failed" };
  }
}

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), 
        { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), 
        { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const body = await req.json();

    if (!body.mobile_number || !isValidE164(body.mobile_number)) {
      return new Response(JSON.stringify({ error: "Invalid mobile number format" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    if (!body.country_code?.startsWith("+")) {
      return new Response(JSON.stringify({ error: "Country code required" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const { data: profile } = await supabase
      .from("user_profiles").select("mobile_verified").eq("user_id", user.id).maybeSingle();

    if (profile?.mobile_verified) {
      return new Response(JSON.stringify({ error: "Mobile already verified" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const { data: rateLimit } = await supabase
      .from("otp_rate_limits").select("*").eq("mobile_number", body.mobile_number).maybeSingle();

    const now = new Date();

    if (rateLimit) {
      if (rateLimit.blocked_until && new Date(rateLimit.blocked_until) > now) {
        return new Response(JSON.stringify({ error: "Too many requests" }), 
          { status: 429, headers: { "Content-Type": "application/json", ...corsHeaders } });
      }

      const tenMinAgo = new Date(now.getTime() - 10 * 60 * 1000);
      const lastSent = rateLimit.last_otp_sent_at ? new Date(rateLimit.last_otp_sent_at) : null;
      let count10Min = lastSent && lastSent < tenMinAgo ? 0 : rateLimit.otp_sent_count_10min;

      if (count10Min >= MAX_OTP_PER_10_MIN) {
        return new Response(JSON.stringify({ error: "Too many requests" }), 
          { status: 429, headers: { "Content-Type": "application/json", ...corsHeaders } });
      }

      const twentyFourHrAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      let count24Hr = lastSent && lastSent < twentyFourHrAgo ? 0 : rateLimit.otp_sent_count_24hr;

      if (count24Hr >= MAX_OTP_PER_24_HR) {
        return new Response(JSON.stringify({ error: "Too many requests" }), 
          { status: 429, headers: { "Content-Type": "application/json", ...corsHeaders } });
      }

      await supabase.from("otp_rate_limits").update({
        otp_sent_count_10min: count10Min + 1, otp_sent_count_24hr: count24Hr + 1,
        last_otp_sent_at: now.toISOString(), verification_attempts: 0,
      }).eq("id", rateLimit.id);
    } else {
      await supabase.from("otp_rate_limits").insert({
        mobile_number: body.mobile_number, otp_sent_count_10min: 1, otp_sent_count_24hr: 1,
        last_otp_sent_at: now.toISOString(), verification_attempts: 0,
      });
    }

    const otp = generateOTP();
    const otpExpiry = new Date(now.getTime() + 10 * 60 * 1000);
    const otpHash = await hashOTP(otp);

    // Send SMS via Twilio
    const smsResult = await sendTwilioSMS(
      body.mobile_number,
      `Your SHADOWXLAB verification code is: ${otp}. Valid for 10 minutes.`
    );

    if (!smsResult.success) {
      return new Response(JSON.stringify({ error: smsResult.error || "Failed to send OTP" }), 
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    await supabase.from("user_profiles").update({
      mobile_number: body.mobile_number, mobile_country_code: body.country_code,
    }).eq("user_id", user.id);

    // Delete any existing pending OTP for this user
    await supabase.from("pending_otp_verifications").delete().eq("user_id", user.id);

    // Store hashed OTP in secure table (service-role only access)
    await supabase.from("pending_otp_verifications").insert({
      user_id: user.id,
      mobile_number: body.mobile_number,
      otp_hash: otpHash,
      expires_at: otpExpiry.toISOString(),
    });

    // Log OTP sent event WITHOUT the actual OTP code
    await supabase.from("audit_log").insert({
      user_id: user.id, event_type: "OTP_SENT",
      metadata: { mobile_number: body.mobile_number, expires_at: otpExpiry.toISOString() },
    });

    return new Response(JSON.stringify({ success: true, expires_in_minutes: 10 }), 
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } });
  } catch (error) {
    console.error("Send OTP error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), 
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } });
  }
});
