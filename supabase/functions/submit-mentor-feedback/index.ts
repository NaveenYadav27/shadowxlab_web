// Submit Mentor Feedback - Admin submits assessment for a user
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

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
    const { data: { user: adminUser }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !adminUser) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), 
        { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const { data: adminRole } = await supabase
      .from("user_roles").select("role")
      .eq("user_id", adminUser.id).eq("role", "admin").maybeSingle();

    if (!adminRole) {
      return new Response(JSON.stringify({ error: "Admin access required" }), 
        { status: 403, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const body = await req.json();

    const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    if (!body.target_user_id || !UUID_REGEX.test(body.target_user_id)) {
      return new Response(JSON.stringify({ error: "Valid target_user_id (UUID) required" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const validRecommendations = ["invite", "reject", "needs_review"];
    if (!validRecommendations.includes(body.recommendation)) {
      return new Response(JSON.stringify({ error: "Invalid recommendation" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    // Length limits on optional text fields
    const MAX_TEXT_LENGTH = 2000;
    if (body.struggle_areas && (typeof body.struggle_areas !== 'string' || body.struggle_areas.length > MAX_TEXT_LENGTH)) {
      return new Response(JSON.stringify({ error: `struggle_areas must be at most ${MAX_TEXT_LENGTH} characters` }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }
    if (body.decision_errors && (typeof body.decision_errors !== 'string' || body.decision_errors.length > MAX_TEXT_LENGTH)) {
      return new Response(JSON.stringify({ error: `decision_errors must be at most ${MAX_TEXT_LENGTH} characters` }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }
    if (body.suitability_assessment && (typeof body.suitability_assessment !== 'string' || body.suitability_assessment.length > MAX_TEXT_LENGTH)) {
      return new Response(JSON.stringify({ error: `suitability_assessment must be at most ${MAX_TEXT_LENGTH} characters` }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const { data: targetProfile } = await supabase
      .from("user_profiles").select("user_id").eq("user_id", body.target_user_id).maybeSingle();

    if (!targetProfile) {
      return new Response(JSON.stringify({ error: "User not found" }), 
        { status: 404, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const { error: insertError } = await supabase.from("mentor_feedback").insert({
      user_id: body.target_user_id, submitted_by: adminUser.id,
      struggle_areas: body.struggle_areas || null, decision_errors: body.decision_errors || null,
      suitability_assessment: body.suitability_assessment || null, recommendation: body.recommendation,
    });

    if (insertError) {
      console.error("Mentor feedback error:", insertError);
      return new Response(JSON.stringify({ error: "Failed to submit feedback" }), 
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    await supabase.from("audit_log").insert({
      user_id: body.target_user_id, event_type: "MENTOR_FEEDBACK_SUBMITTED",
      metadata: { submitted_by: adminUser.id, recommendation: body.recommendation },
    });

    return new Response(JSON.stringify({ success: true }), 
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } });
  } catch (error) {
    console.error("Submit mentor feedback error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), 
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } });
  }
});
