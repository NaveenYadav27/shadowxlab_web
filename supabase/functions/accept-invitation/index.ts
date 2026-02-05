// Accept Invitation - User accepts admin invitation for full access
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
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), 
        { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const { data: invitation } = await supabase
      .from("admin_invitations").select("*")
      .eq("user_id", user.id).eq("status", "pending").maybeSingle();

    if (!invitation) {
      return new Response(JSON.stringify({ error: "No pending invitation" }), 
        { status: 404, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const { error: updateError } = await supabase
      .from("admin_invitations").update({ status: "accepted", accepted_at: new Date().toISOString() })
      .eq("id", invitation.id);

    if (updateError) {
      console.error("Invitation update error:", updateError);
      return new Response(JSON.stringify({ error: "Failed to accept invitation" }), 
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const { data: existingRole } = await supabase
      .from("user_roles").select("id").eq("user_id", user.id).maybeSingle();

    if (!existingRole) {
      await supabase.from("user_roles").insert({ user_id: user.id, role: "student" });
    }

    await supabase.from("audit_log").insert([
      { user_id: user.id, event_type: "ADMIN_INVITE_ACCEPTED", metadata: { invitation_id: invitation.id } },
      { user_id: user.id, event_type: "FULL_ACCESS_GRANTED", metadata: { access_level: invitation.access_level } },
    ]);

    return new Response(JSON.stringify({ success: true, access_level: invitation.access_level }), 
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } });
  } catch (error) {
    console.error("Accept invitation error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), 
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } });
  }
});
