// Track Demo Time - Heartbeat endpoint for demo time tracking
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const DEMO_DURATION_SECONDS = 30 * 60; // 30 minutes

interface TrackRequest {
  lab_id?: string;
  elapsed_since_last_heartbeat?: number; // seconds since last heartbeat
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

    const body: TrackRequest = await req.json().catch(() => ({}));

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Get current demo access
    const { data: demoAccess } = await supabase
      .from("demo_access")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (!demoAccess) {
      return new Response(
        JSON.stringify({ error: "Demo not started" }),
        { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (demoAccess.demo_expired) {
      return new Response(
        JSON.stringify({ 
          error: "Demo expired",
          demo_expired: true,
          demo_time_used_seconds: demoAccess.demo_time_used_seconds,
        }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const now = new Date();
    const endTime = demoAccess.demo_end_time ? new Date(demoAccess.demo_end_time) : null;

    // Check if expired by time
    if (endTime && now > endTime) {
      await supabase
        .from("demo_access")
        .update({ demo_expired: true })
        .eq("id", demoAccess.id);

      // Log expiry
      await supabase.from("audit_log").insert({
        user_id: userId,
        event_type: "DEMO_TIME_EXCEEDED",
        metadata: { 
          demo_time_used_seconds: demoAccess.demo_time_used_seconds,
          demo_end_time: demoAccess.demo_end_time,
        },
      });

      return new Response(
        JSON.stringify({ 
          error: "Demo expired",
          demo_expired: true,
          demo_time_used_seconds: demoAccess.demo_time_used_seconds,
        }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Update time used (add elapsed time, max 60 seconds per heartbeat to prevent abuse)
    const elapsedSeconds = Math.min(body.elapsed_since_last_heartbeat || 30, 60);
    const newTimeUsed = demoAccess.demo_time_used_seconds + elapsedSeconds;

    // Check if exceeds limit
    const isNowExpired = newTimeUsed >= DEMO_DURATION_SECONDS;

    // Update lab IDs accessed if provided
    let labIds = demoAccess.demo_lab_ids_accessed || [];
    if (body.lab_id && !labIds.includes(body.lab_id)) {
      labIds = [...labIds, body.lab_id];
    }

    await supabase
      .from("demo_access")
      .update({
        demo_time_used_seconds: Math.min(newTimeUsed, DEMO_DURATION_SECONDS),
        demo_lab_ids_accessed: labIds,
        demo_expired: isNowExpired,
      })
      .eq("id", demoAccess.id);

    if (isNowExpired) {
      await supabase.from("audit_log").insert({
        user_id: userId,
        event_type: "DEMO_TIME_EXCEEDED",
        metadata: { 
          demo_time_used_seconds: newTimeUsed,
          lab_ids_accessed: labIds,
        },
      });
    }

    const remainingSeconds = Math.max(0, DEMO_DURATION_SECONDS - newTimeUsed);

    return new Response(
      JSON.stringify({
        success: true,
        demo_time_used_seconds: Math.min(newTimeUsed, DEMO_DURATION_SECONDS),
        remaining_seconds: remainingSeconds,
        demo_expired: isNowExpired,
        demo_end_time: demoAccess.demo_end_time,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Track demo time error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
