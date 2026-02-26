// Track Demo Time - Heartbeat endpoint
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

    const body = await req.json().catch(() => ({}));

    const { data: demoAccess } = await supabase
      .from("demo_access").select("*").eq("user_id", user.id).maybeSingle();

    if (!demoAccess) {
      return new Response(JSON.stringify({ error: "Demo not started" }), 
        { status: 404, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    if (demoAccess.demo_expired) {
      return new Response(JSON.stringify({ error: "Demo expired", demo_expired: true }), 
        { status: 403, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const now = new Date();
    const endTime = demoAccess.demo_end_time ? new Date(demoAccess.demo_end_time) : null;

    if (endTime && now > endTime) {
      await supabase.from("demo_access").update({ demo_expired: true }).eq("id", demoAccess.id);
      await supabase.from("audit_log").insert({ user_id: user.id, event_type: "DEMO_TIME_EXCEEDED" });
      return new Response(JSON.stringify({ error: "Demo expired", demo_expired: true }), 
        { status: 403, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const rawElapsed = typeof body.elapsed_since_last_heartbeat === 'number' ? body.elapsed_since_last_heartbeat : 30;
    const elapsedSeconds = Math.max(0, Math.min(rawElapsed, 60));
    const newTimeUsed = demoAccess.demo_time_used_seconds + elapsedSeconds;

    // Validate lab_id format if provided
    if (body.lab_id && (typeof body.lab_id !== 'string' || body.lab_id.length > 100)) {
      return new Response(JSON.stringify({ error: "Invalid lab_id" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }
    const isNowExpired = newTimeUsed >= DEMO_DURATION_SECONDS;

    let labIds = demoAccess.demo_lab_ids_accessed || [];
    if (body.lab_id && !labIds.includes(body.lab_id)) {
      labIds = [...labIds, body.lab_id];
    }

    await supabase.from("demo_access").update({
      demo_time_used_seconds: Math.min(newTimeUsed, DEMO_DURATION_SECONDS),
      demo_lab_ids_accessed: labIds, demo_expired: isNowExpired,
    }).eq("id", demoAccess.id);

    if (isNowExpired) {
      await supabase.from("audit_log").insert({ user_id: user.id, event_type: "DEMO_TIME_EXCEEDED" });
    }

    return new Response(JSON.stringify({
      success: true, demo_time_used_seconds: Math.min(newTimeUsed, DEMO_DURATION_SECONDS),
      remaining_seconds: Math.max(0, DEMO_DURATION_SECONDS - newTimeUsed), demo_expired: isNowExpired,
    }), { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } });
  } catch (error) {
    console.error("Track demo error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), 
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } });
  }
});
