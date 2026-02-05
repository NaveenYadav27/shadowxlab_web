// Send Mobile OTP - Validates E.164 format, checks rate limits, sends OTP
// NOTE: Requires SMS provider integration (Twilio connector)
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// Rate limit constants
const MAX_OTP_PER_10_MIN = 3;
const MAX_OTP_PER_24_HR = 5;
const OTP_EXPIRY_MINUTES = 10;

interface SendOTPRequest {
  mobile_number: string; // E.164 format: +[country][number]
  country_code: string; // e.g., "+1", "+91"
}

// Validate E.164 format
function isValidE164(phone: string): boolean {
  const e164Regex = /^\+[1-9]\d{6,14}$/;
  return e164Regex.test(phone);
}

// Generate 6-digit OTP
function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseAuth = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } }
    );

    const token = authHeader.replace("Bearer ", "");
    const { data: claims, error: claimsError } = await supabaseAuth.auth.getClaims(token);
    if (claimsError || !claims?.claims) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const userId = claims.claims.sub as string;

    const body: SendOTPRequest = await req.json();

    // Validate E.164 format
    if (!body.mobile_number || !isValidE164(body.mobile_number)) {
      return new Response(
        JSON.stringify({ error: "Invalid mobile number format. Use E.164 format (e.g., +1234567890)" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!body.country_code || !body.country_code.startsWith("+")) {
      return new Response(
        JSON.stringify({ error: "Country code is required (e.g., +1, +91)" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Check if user is already mobile verified
    const { data: profile } = await supabase
      .from("user_profiles")
      .select("mobile_verified")
      .eq("user_id", userId)
      .maybeSingle();

    if (profile?.mobile_verified) {
      return new Response(
        JSON.stringify({ error: "Mobile already verified" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check rate limits
    const { data: rateLimit } = await supabase
      .from("otp_rate_limits")
      .select("*")
      .eq("mobile_number", body.mobile_number)
      .maybeSingle();

    const now = new Date();

    if (rateLimit) {
      // Check if blocked
      if (rateLimit.blocked_until && new Date(rateLimit.blocked_until) > now) {
        await supabase.from("audit_log").insert({
          user_id: userId,
          event_type: "OTP_RATE_LIMIT_TRIGGERED",
          metadata: { mobile_number: body.mobile_number, reason: "blocked" },
        });

        return new Response(
          JSON.stringify({ error: "Too many requests. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Check 10-minute limit
      const tenMinAgo = new Date(now.getTime() - 10 * 60 * 1000);
      const lastSent = rateLimit.last_otp_sent_at ? new Date(rateLimit.last_otp_sent_at) : null;
      
      let count10Min = rateLimit.otp_sent_count_10min;
      if (lastSent && lastSent < tenMinAgo) {
        count10Min = 0; // Reset 10-min counter
      }

      if (count10Min >= MAX_OTP_PER_10_MIN) {
        await supabase.from("audit_log").insert({
          user_id: userId,
          event_type: "OTP_RATE_LIMIT_TRIGGERED",
          metadata: { mobile_number: body.mobile_number, reason: "10min_limit" },
        });

        return new Response(
          JSON.stringify({ error: "Too many requests. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Check 24-hour limit
      const twentyFourHrAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      let count24Hr = rateLimit.otp_sent_count_24hr;
      if (lastSent && lastSent < twentyFourHrAgo) {
        count24Hr = 0; // Reset 24-hr counter
      }

      if (count24Hr >= MAX_OTP_PER_24_HR) {
        await supabase.from("audit_log").insert({
          user_id: userId,
          event_type: "OTP_RATE_LIMIT_TRIGGERED",
          metadata: { mobile_number: body.mobile_number, reason: "24hr_limit" },
        });

        return new Response(
          JSON.stringify({ error: "Too many requests. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Update counters
      await supabase
        .from("otp_rate_limits")
        .update({
          otp_sent_count_10min: count10Min + 1,
          otp_sent_count_24hr: count24Hr + 1,
          last_otp_sent_at: now.toISOString(),
          verification_attempts: 0, // Reset attempts for new OTP
        })
        .eq("id", rateLimit.id);
    } else {
      // Create new rate limit record
      await supabase.from("otp_rate_limits").insert({
        mobile_number: body.mobile_number,
        otp_sent_count_10min: 1,
        otp_sent_count_24hr: 1,
        last_otp_sent_at: now.toISOString(),
        verification_attempts: 0,
      });
    }

    // Generate OTP
    const otp = generateOTP();
    const otpExpiry = new Date(now.getTime() + OTP_EXPIRY_MINUTES * 60 * 1000);

    // Store OTP in user profile (temporarily - for verification)
    await supabase
      .from("user_profiles")
      .update({
        mobile_number: body.mobile_number,
        mobile_country_code: body.country_code,
      })
      .eq("user_id", userId);

    // TODO: Send OTP via SMS provider (Twilio)
    // For now, we'll store the OTP in metadata for testing
    // In production, this should be sent via SMS and stored securely
    
    // Store OTP hash in audit log (for development/testing only)
    // In production, use a separate secure OTP storage with TTL
    await supabase.from("audit_log").insert({
      user_id: userId,
      event_type: "OTP_SENT",
      metadata: { 
        mobile_number: body.mobile_number,
        country_code: body.country_code,
        expires_at: otpExpiry.toISOString(),
        // WARNING: In production, never store OTP in logs!
        // This is for development only - implement proper SMS sending
        _dev_otp: otp,
      },
    });

    // Log for development - in production, send via SMS
    console.log(`[DEV] OTP for ${body.mobile_number}: ${otp}`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "OTP sent successfully",
        expires_in_minutes: OTP_EXPIRY_MINUTES,
        // Remove this in production!
        _dev_note: "SMS integration pending. Check logs for OTP.",
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Send OTP error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
