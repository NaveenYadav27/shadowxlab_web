// Verify Mobile OTP - Validates OTP and marks mobile as verified
// NOTE: This is a simplified version - production should use secure OTP storage
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const MAX_VERIFICATION_ATTEMPTS = 5;

interface VerifyOTPRequest {
  otp: string;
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

    const body: VerifyOTPRequest = await req.json();

    if (!body.otp || !/^\d{6}$/.test(body.otp)) {
      return new Response(
        JSON.stringify({ error: "Invalid OTP format" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Get user profile
    const { data: profile } = await supabase
      .from("user_profiles")
      .select("mobile_number, mobile_verified")
      .eq("user_id", userId)
      .maybeSingle();

    if (!profile) {
      return new Response(
        JSON.stringify({ error: "Profile not found" }),
        { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (profile.mobile_verified) {
      return new Response(
        JSON.stringify({ error: "Mobile already verified" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!profile.mobile_number) {
      return new Response(
        JSON.stringify({ error: "No mobile number pending verification" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check rate limits for verification attempts
    const { data: rateLimit } = await supabase
      .from("otp_rate_limits")
      .select("*")
      .eq("mobile_number", profile.mobile_number)
      .maybeSingle();

    if (rateLimit && rateLimit.verification_attempts >= MAX_VERIFICATION_ATTEMPTS) {
      await supabase.from("audit_log").insert({
        user_id: userId,
        event_type: "OTP_RATE_LIMIT_TRIGGERED",
        metadata: { 
          mobile_number: profile.mobile_number, 
          reason: "max_verification_attempts",
        },
      });

      return new Response(
        JSON.stringify({ error: "Too many attempts. Please request a new OTP." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get the most recent OTP sent event for this user
    const { data: otpEvent } = await supabase
      .from("audit_log")
      .select("metadata, created_at")
      .eq("user_id", userId)
      .eq("event_type", "OTP_SENT")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (!otpEvent) {
      return new Response(
        JSON.stringify({ error: "No OTP found. Please request a new one." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const metadata = otpEvent.metadata as Record<string, unknown>;
    const storedOtp = metadata._dev_otp as string;
    const expiresAt = metadata.expires_at as string;

    // Check expiry
    if (new Date() > new Date(expiresAt)) {
      return new Response(
        JSON.stringify({ error: "OTP expired. Please request a new one." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Increment verification attempts
    if (rateLimit) {
      await supabase
        .from("otp_rate_limits")
        .update({ verification_attempts: rateLimit.verification_attempts + 1 })
        .eq("id", rateLimit.id);
    }

    // Verify OTP
    if (body.otp !== storedOtp) {
      return new Response(
        JSON.stringify({ error: "Invalid OTP" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Mark mobile as verified
    const { error: updateError } = await supabase
      .from("user_profiles")
      .update({ mobile_verified: true })
      .eq("user_id", userId);

    if (updateError) {
      console.error("Profile update error:", updateError);
      return new Response(
        JSON.stringify({ error: "Failed to verify mobile" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Log verification event
    await supabase.from("audit_log").insert({
      user_id: userId,
      event_type: "MOBILE_VERIFIED",
      metadata: { mobile_number: profile.mobile_number },
    });

    return new Response(
      JSON.stringify({ success: true, message: "Mobile verified successfully" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Verify OTP error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
