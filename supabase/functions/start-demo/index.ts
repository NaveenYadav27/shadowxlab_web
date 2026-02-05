// Start Demo - Initialize demo access with 30-minute timer
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const DEMO_DURATION_SECONDS = 30 * 60; // 30 minutes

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

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Check if user is fully verified and has submitted feedback
    const { data: profile } = await supabase
      .from("user_profiles")
      .select("email_verified, mobile_verified, is_blocked")
      .eq("user_id", userId)
      .maybeSingle();

    if (!profile || !profile.email_verified || !profile.mobile_verified) {
      return new Response(
        JSON.stringify({ error: "Verification required" }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (profile.is_blocked) {
      return new Response(
        JSON.stringify({ error: "Access denied" }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { data: feedback } = await supabase
      .from("visitor_feedback")
      .select("id")
      .eq("user_id", userId)
      .maybeSingle();

    if (!feedback) {
      return new Response(
        JSON.stringify({ error: "Feedback required" }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check if user already has full access
    const { data: invitation } = await supabase
      .from("admin_invitations")
      .select("status, access_level")
      .eq("user_id", userId)
      .eq("status", "accepted")
      .maybeSingle();

    if (invitation) {
      return new Response(
        JSON.stringify({ error: "User has full access - demo not applicable" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check existing demo access
    const { data: existingDemo } = await supabase
      .from("demo_access")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (existingDemo) {
      // Demo already started - return current state
      const now = new Date();
      const endTime = existingDemo.demo_end_time ? new Date(existingDemo.demo_end_time) : null;
      const isExpired = existingDemo.demo_expired || (endTime && now > endTime);

      if (isExpired && !existingDemo.demo_expired) {
        // Update expired status
        await supabase
          .from("demo_access")
          .update({ demo_expired: true })
          .eq("id", existingDemo.id);
      }

      return new Response(
        JSON.stringify({
          success: true,
          demo_start_time: existingDemo.demo_start_time,
          demo_end_time: existingDemo.demo_end_time,
          demo_time_used_seconds: existingDemo.demo_time_used_seconds,
          demo_expired: isExpired,
          already_started: true,
        }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Start new demo
    const now = new Date();
    const endTime = new Date(now.getTime() + DEMO_DURATION_SECONDS * 1000);

    const { error: insertError } = await supabase.from("demo_access").insert({
      user_id: userId,
      demo_start_time: now.toISOString(),
      demo_end_time: endTime.toISOString(),
      demo_time_used_seconds: 0,
      demo_lab_ids_accessed: [],
      demo_expired: false,
    });

    if (insertError) {
      console.error("Demo access insert error:", insertError);
      return new Response(
        JSON.stringify({ error: "Failed to start demo" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Log audit event
    await supabase.from("audit_log").insert({
      user_id: userId,
      event_type: "DEMO_STARTED",
      metadata: { demo_duration_seconds: DEMO_DURATION_SECONDS },
    });

    return new Response(
      JSON.stringify({
        success: true,
        demo_start_time: now.toISOString(),
        demo_end_time: endTime.toISOString(),
        demo_time_used_seconds: 0,
        demo_expired: false,
        already_started: false,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Start demo error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
