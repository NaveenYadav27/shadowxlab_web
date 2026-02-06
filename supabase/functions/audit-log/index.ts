// Audit Log Edge Function - Internal utility for immutable event logging
// SECURITY: This function is restricted to service-role calls only (internal edge functions)
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Valid audit event types (must match database enum)
const VALID_EVENT_TYPES = [
  "USER_REGISTERED",
  "EMAIL_VERIFIED",
  "MOBILE_VERIFIED",
  "OTP_SENT",
  "OTP_RATE_LIMIT_TRIGGERED",
  "VISITOR_FEEDBACK_SUBMITTED",
  "SERIOUSNESS_SCORE_CALCULATED",
  "DEMO_STARTED",
  "DEMO_TIME_EXCEEDED",
  "MENTOR_FEEDBACK_SUBMITTED",
  "ADMIN_INVITE_SENT",
  "ADMIN_INVITE_ACCEPTED",
  "FULL_ACCESS_GRANTED",
  "ACCESS_DENIED",
  "USER_BLOCKED",
];

interface AuditLogEntry {
  user_id?: string;
  event_type: string;
  country?: string;
  reason?: string;
  metadata?: Record<string, unknown>;
}

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // SECURITY: Validate service role authorization
    // This function should only be called by other edge functions using service role
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const token = authHeader.replace("Bearer ", "");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    
    // Only allow service role key (internal calls from other edge functions)
    if (token !== serviceRoleKey) {
      return new Response(
        JSON.stringify({ error: "Forbidden - service role required" }),
        { status: 403, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const body: AuditLogEntry = await req.json();

    // Validate event_type against enum
    if (!body.event_type || !VALID_EVENT_TYPES.includes(body.event_type)) {
      return new Response(
        JSON.stringify({ error: "Invalid or missing event_type" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Validate user_id format if provided
    if (body.user_id && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(body.user_id)) {
      return new Response(
        JSON.stringify({ error: "Invalid user_id format" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const { error } = await supabase.from("audit_log").insert({
      user_id: body.user_id || null,
      event_type: body.event_type,
      country: body.country || null,
      reason: body.reason || null,
      metadata: body.metadata || {},
    });

    if (error) {
      console.error("Audit log insert error:", error);
      return new Response(
        JSON.stringify({ error: "Failed to log event" }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error) {
    console.error("Audit log error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
