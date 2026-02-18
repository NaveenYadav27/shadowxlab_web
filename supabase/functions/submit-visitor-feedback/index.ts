// Submit Visitor Feedback - Lead qualification with seriousness score calculation
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface FeedbackInput {
  primary_goal: "job_ready" | "certification" | "career_switch" | "upskilling";
  experience_level: "student" | "fresher" | "professional" | "lead_manager";
  biggest_challenge: string;
  commitment_level: "exploring" | "serious" | "actively_preparing";
}

function calculateSeriousnessScore(input: FeedbackInput): number {
  let score = 0;

  const goalScores: Record<string, number> = {
    job_ready: 30, career_switch: 25, certification: 20, upskilling: 15,
  };
  score += goalScores[input.primary_goal] || 0;

  const experienceScores: Record<string, number> = {
    professional: 25, lead_manager: 20, fresher: 15, student: 10,
  };
  score += experienceScores[input.experience_level] || 0;

  const commitmentScores: Record<string, number> = {
    actively_preparing: 30, serious: 20, exploring: 5,
  };
  score += commitmentScores[input.commitment_level] || 0;

  const challengeLength = input.biggest_challenge?.length || 0;
  if (challengeLength >= 100) score += 15;
  else if (challengeLength >= 51) score += 10;
  else if (challengeLength >= 20) score += 5;

  return Math.min(score, 100);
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

    const body: FeedbackInput = await req.json();

    const validGoals = ["job_ready", "certification", "career_switch", "upskilling"];
    const validExperience = ["student", "fresher", "professional", "lead_manager"];
    const validCommitment = ["exploring", "serious", "actively_preparing"];

    if (!validGoals.includes(body.primary_goal) || 
        !validExperience.includes(body.experience_level) || 
        !validCommitment.includes(body.commitment_level)) {
      return new Response(JSON.stringify({ error: "Invalid input" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    if (!body.biggest_challenge || typeof body.biggest_challenge !== 'string' || body.biggest_challenge.trim().length < 20) {
      return new Response(JSON.stringify({ error: "biggest_challenge must be at least 20 characters" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    if (body.biggest_challenge.length > 5000) {
      return new Response(JSON.stringify({ error: "biggest_challenge must be at most 5000 characters" }), 
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const { data: existing } = await supabase
      .from("visitor_feedback").select("id").eq("user_id", user.id).maybeSingle();

    if (existing) {
      return new Response(JSON.stringify({ error: "Feedback already submitted" }), 
        { status: 409, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const seriousnessScore = calculateSeriousnessScore(body);

    const { error: insertError } = await supabase.from("visitor_feedback").insert({
      user_id: user.id,
      primary_goal: body.primary_goal,
      experience_level: body.experience_level,
      biggest_challenge: body.biggest_challenge.trim(),
      commitment_level: body.commitment_level,
      seriousness_score: seriousnessScore,
    });

    if (insertError) {
      console.error("Feedback insert error:", insertError);
      return new Response(JSON.stringify({ error: "Failed to submit feedback" }), 
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    await supabase.from("audit_log").insert([
      { user_id: user.id, event_type: "VISITOR_FEEDBACK_SUBMITTED", metadata: { primary_goal: body.primary_goal } },
      { user_id: user.id, event_type: "SERIOUSNESS_SCORE_CALCULATED", metadata: { score: seriousnessScore } },
    ]);

    return new Response(JSON.stringify({ success: true }), 
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } });
  } catch (error) {
    console.error("Submit feedback error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), 
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } });
  }
});
