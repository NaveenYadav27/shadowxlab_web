// Submit Visitor Feedback - Lead qualification with seriousness score calculation
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface FeedbackInput {
  primary_goal: "job_ready" | "certification" | "career_switch" | "upskilling";
  experience_level: "student" | "fresher" | "professional" | "lead_manager";
  biggest_challenge: string;
  commitment_level: "exploring" | "serious" | "actively_preparing";
}

function calculateSeriousnessScore(input: FeedbackInput): number {
  let score = 0;

  // Primary Goal scoring
  const goalScores: Record<string, number> = {
    job_ready: 30,
    career_switch: 25,
    certification: 20,
    upskilling: 15,
  };
  score += goalScores[input.primary_goal] || 0;

  // Experience Level scoring
  const experienceScores: Record<string, number> = {
    professional: 25,
    lead_manager: 20,
    fresher: 15,
    student: 10,
  };
  score += experienceScores[input.experience_level] || 0;

  // Commitment Level scoring
  const commitmentScores: Record<string, number> = {
    actively_preparing: 30,
    serious: 20,
    exploring: 5,
  };
  score += commitmentScores[input.commitment_level] || 0;

  // Challenge Length Bonus
  const challengeLength = input.biggest_challenge?.length || 0;
  if (challengeLength >= 100) {
    score += 15;
  } else if (challengeLength >= 51) {
    score += 10;
  } else if (challengeLength >= 20) {
    score += 5;
  }

  return Math.min(score, 100);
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

    const body: FeedbackInput = await req.json();

    // Validate input
    const validGoals = ["job_ready", "certification", "career_switch", "upskilling"];
    const validExperience = ["student", "fresher", "professional", "lead_manager"];
    const validCommitment = ["exploring", "serious", "actively_preparing"];

    if (!validGoals.includes(body.primary_goal)) {
      return new Response(
        JSON.stringify({ error: "Invalid primary_goal" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!validExperience.includes(body.experience_level)) {
      return new Response(
        JSON.stringify({ error: "Invalid experience_level" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!validCommitment.includes(body.commitment_level)) {
      return new Response(
        JSON.stringify({ error: "Invalid commitment_level" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!body.biggest_challenge || body.biggest_challenge.trim().length < 20) {
      return new Response(
        JSON.stringify({ error: "biggest_challenge must be at least 20 characters" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Use service role for insert
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Check if feedback already exists
    const { data: existing } = await supabase
      .from("visitor_feedback")
      .select("id")
      .eq("user_id", userId)
      .maybeSingle();

    if (existing) {
      return new Response(
        JSON.stringify({ error: "Feedback already submitted" }),
        { status: 409, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const seriousnessScore = calculateSeriousnessScore(body);

    // Insert feedback
    const { error: insertError } = await supabase.from("visitor_feedback").insert({
      user_id: userId,
      primary_goal: body.primary_goal,
      experience_level: body.experience_level,
      biggest_challenge: body.biggest_challenge.trim(),
      commitment_level: body.commitment_level,
      seriousness_score: seriousnessScore,
    });

    if (insertError) {
      console.error("Feedback insert error:", insertError);
      return new Response(
        JSON.stringify({ error: "Failed to submit feedback" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Log audit events
    await supabase.from("audit_log").insert([
      {
        user_id: userId,
        event_type: "VISITOR_FEEDBACK_SUBMITTED",
        metadata: { primary_goal: body.primary_goal, experience_level: body.experience_level },
      },
      {
        user_id: userId,
        event_type: "SERIOUSNESS_SCORE_CALCULATED",
        metadata: { score: seriousnessScore },
      },
    ]);

    return new Response(
      JSON.stringify({ success: true, score_calculated: true }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Submit feedback error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
