// validate-access Edge Function
// Server-side access validation for resources
// Returns 403 if user cannot access the requested resource

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: "Unauthorized", allowed: false }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    
    // Client for user auth
    const supabaseClient = createClient(supabaseUrl, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: authHeader } },
    });

    // Service client for admin queries
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    const { data: { user }, error: userError } = await supabaseClient.auth.getUser();
    if (userError || !user) {
      return new Response(
        JSON.stringify({ error: "Unauthorized", allowed: false }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { resource_type, resource_id } = await req.json();
    if (!resource_type || !resource_id || 
        typeof resource_type !== 'string' || typeof resource_id !== 'string' ||
        resource_type.length > 100 || resource_id.length > 200) {
      return new Response(
        JSON.stringify({ error: "Missing or invalid resource_type or resource_id", allowed: false }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Use the database function for access check
    const { data: canAccess, error: accessError } = await supabaseAdmin.rpc(
      "can_access_resource",
      {
        _user_id: user.id,
        _resource_type: resource_type,
        _resource_id: resource_id,
      }
    );

    if (accessError) {
      console.error("Access check error:", accessError);
      return new Response(
        JSON.stringify({ error: "Access check failed", allowed: false }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!canAccess) {
      return new Response(
        JSON.stringify({ 
          error: "Access denied", 
          allowed: false,
          message: "Available in 8-Week SOC Bootcamp. Limited to 25 participants."
        }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ allowed: true }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("validate-access error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error", allowed: false }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
