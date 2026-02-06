// Verify Mobile OTP - Validates OTP and marks mobile as verified
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const MAX_VERIFICATION_ATTEMPTS = 5;

// Simple hash function for OTP (using Web Crypto API)
async function hashOTP(otp: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(otp);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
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

    if (!body.otp || !/^\d{6}$/.test(body.otp)) {
      return new Response(JSON.stringify({ error: "Invalid OTP format" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const { data: profile } = await supabase
      .from("user_profiles").select("mobile_number, mobile_verified").eq("user_id", user.id).maybeSingle();

    if (!profile) {
      return new Response(JSON.stringify({ error: "Profile not found" }), 
        { status: 404, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    if (profile.mobile_verified) {
      return new Response(JSON.stringify({ error: "Mobile already verified" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    if (!profile.mobile_number) {
      return new Response(JSON.stringify({ error: "No mobile pending verification" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const { data: rateLimit } = await supabase
      .from("otp_rate_limits").select("*").eq("mobile_number", profile.mobile_number).maybeSingle();

    if (rateLimit && rateLimit.verification_attempts >= MAX_VERIFICATION_ATTEMPTS) {
      return new Response(JSON.stringify({ error: "Too many attempts" }), 
        { status: 429, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    // Get pending OTP from secure table
    const { data: pendingOtp } = await supabase
      .from("pending_otp_verifications")
      .select("otp_hash, expires_at")
      .eq("user_id", user.id)
      .maybeSingle();

    if (!pendingOtp) {
      return new Response(JSON.stringify({ error: "No OTP found" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    if (new Date() > new Date(pendingOtp.expires_at)) {
      // Clean up expired OTP
      await supabase.from("pending_otp_verifications").delete().eq("user_id", user.id);
      return new Response(JSON.stringify({ error: "OTP expired" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    if (rateLimit) {
      await supabase.from("otp_rate_limits")
        .update({ verification_attempts: rateLimit.verification_attempts + 1 }).eq("id", rateLimit.id);
    }

    // Hash the provided OTP and compare with stored hash
    const providedOtpHash = await hashOTP(body.otp);
    if (providedOtpHash !== pendingOtp.otp_hash) {
      return new Response(JSON.stringify({ error: "Invalid OTP" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    // OTP verified - clean up and mark mobile as verified
    await supabase.from("pending_otp_verifications").delete().eq("user_id", user.id);
    await supabase.from("user_profiles").update({ mobile_verified: true }).eq("user_id", user.id);

    await supabase.from("audit_log").insert({
      user_id: user.id, event_type: "MOBILE_VERIFIED", metadata: { mobile_number: profile.mobile_number },
    });

    return new Response(JSON.stringify({ success: true }), 
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } });
  } catch (error) {
    console.error("Verify OTP error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), 
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } });
  }
});
