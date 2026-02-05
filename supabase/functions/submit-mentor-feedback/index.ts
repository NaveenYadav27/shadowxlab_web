// Submit Mentor Feedback - Admin submits assessment for a user
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface MentorFeedbackRequest {
  target_user_id: string;
  struggle_areas?: string;
  decision_errors?: string;
  suitability_assessment?: string;
  recommendation: "invite" | "reject" | "needs_review";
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

    const adminUserId = claims.claims.sub as string;

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Verify caller is admin
    const { data: adminRole } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", adminUserId)
      .eq("role", "admin")
      .maybeSingle();

    if (!adminRole) {
      await supabase.from("audit_log").insert({
        user_id: adminUserId,
        event_type: "ACCESS_DENIED",
        reason: "Non-admin attempted to submit mentor feedback",
      });

      return new Response(
        JSON.stringify({ error: "Admin access required" }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const body: MentorFeedbackRequest = await req.json();

    if (!body.target_user_id) {
      return new Response(
        JSON.stringify({ error: "target_user_id is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const validRecommendations = ["invite", "reject", "needs_review"];
    if (!validRecommendations.includes(body.recommendation)) {
      return new Response(
        JSON.stringify({ error: "Invalid recommendation" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check if target user exists
    const { data: targetProfile } = await supabase
      .from("user_profiles")
      .select("user_id")
      .eq("user_id", body.target_user_id)
      .maybeSingle();

    if (!targetProfile) {
      return new Response(
        JSON.stringify({ error: "User not found" }),
        { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Insert mentor feedback
    const { error: insertError } = await supabase.from("mentor_feedback").insert({
      user_id: body.target_user_id,
      submitted_by: adminUserId,
      struggle_areas: body.struggle_areas || null,
      decision_errors: body.decision_errors || null,
      suitability_assessment: body.suitability_assessment || null,
      recommendation: body.recommendation,
    });

    if (insertError) {
      console.error("Mentor feedback insert error:", insertError);
      return new Response(
        JSON.stringify({ error: "Failed to submit feedback" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Log audit event
    await supabase.from("audit_log").insert({
      user_id: body.target_user_id,
      event_type: "MENTOR_FEEDBACK_SUBMITTED",
      metadata: { 
        submitted_by: adminUserId,
        recommendation: body.recommendation,
      },
    });

    return new Response(
      JSON.stringify({ success: true, message: "Mentor feedback submitted" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Submit mentor feedback error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
