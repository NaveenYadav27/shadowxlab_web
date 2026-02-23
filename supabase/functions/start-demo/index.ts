// Start Demo - Initialize demo access with 30-minute timer
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const DEMO_DURATION_SECONDS = 60 * 60;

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

    const { data: profile } = await supabase
      .from("user_profiles")
      .select("email_verified, mobile_verified, is_blocked")
      .eq("user_id", user.id).maybeSingle();

    if (!profile || !profile.email_verified || !profile.mobile_verified) {
      return new Response(JSON.stringify({ error: "Verification required" }), 
        { status: 403, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    if (profile.is_blocked) {
      return new Response(JSON.stringify({ error: "Access denied" }), 
        { status: 403, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const { data: feedback } = await supabase
      .from("visitor_feedback").select("id").eq("user_id", user.id).maybeSingle();

    if (!feedback) {
      return new Response(JSON.stringify({ error: "Feedback required" }), 
        { status: 403, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const { data: invitation } = await supabase
      .from("admin_invitations").select("status")
      .eq("user_id", user.id).eq("status", "accepted").maybeSingle();

    if (invitation) {
      return new Response(JSON.stringify({ error: "User has full access" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const { data: existingDemo } = await supabase
      .from("demo_access").select("*").eq("user_id", user.id).maybeSingle();

    if (existingDemo) {
      const now = new Date();
      const endTime = existingDemo.demo_end_time ? new Date(existingDemo.demo_end_time) : null;
      const isExpired = existingDemo.demo_expired || (endTime && now > endTime);

      if (isExpired && !existingDemo.demo_expired) {
        await supabase.from("demo_access").update({ demo_expired: true }).eq("id", existingDemo.id);
      }

      return new Response(JSON.stringify({
        success: true, demo_start_time: existingDemo.demo_start_time,
        demo_end_time: existingDemo.demo_end_time, demo_expired: isExpired, already_started: true,
      }), { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const now = new Date();
    const endTime = new Date(now.getTime() + DEMO_DURATION_SECONDS * 1000);

    const { error: insertError } = await supabase.from("demo_access").insert({
      user_id: user.id, demo_start_time: now.toISOString(),
      demo_end_time: endTime.toISOString(), demo_time_used_seconds: 0,
      demo_lab_ids_accessed: [], demo_expired: false,
    });

    if (insertError) {
      console.error("Demo insert error:", insertError);
      return new Response(JSON.stringify({ error: "Failed to start demo" }), 
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    await supabase.from("audit_log").insert({ user_id: user.id, event_type: "DEMO_STARTED" });

    return new Response(JSON.stringify({
      success: true, demo_start_time: now.toISOString(),
      demo_end_time: endTime.toISOString(), demo_expired: false, already_started: false,
    }), { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } });
  } catch (error) {
    console.error("Start demo error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), 
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } });
  }
});
