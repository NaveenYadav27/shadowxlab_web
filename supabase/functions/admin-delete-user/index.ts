import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const authHeader = req.headers.get("Authorization")!;

    // Verify caller is admin
    const callerClient = createClient(supabaseUrl, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user: caller } } = await callerClient.auth.getUser();
    if (!caller) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const adminClient = createClient(supabaseUrl, serviceRoleKey);
    const { data: roleData } = await adminClient
      .from("user_roles")
      .select("role")
      .eq("user_id", caller.id)
      .eq("role", "admin")
      .maybeSingle();

    if (!roleData) {
      return new Response(JSON.stringify({ error: "Admin access required" }), {
        status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { target_user_id, action } = await req.json();

    const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!target_user_id || !UUID_REGEX.test(target_user_id)) {
      return new Response(JSON.stringify({ error: "Valid target_user_id (UUID) required" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const validActions = ["delete", "suspend", "reactivate"];
    if (!action || !validActions.includes(action)) {
      return new Response(JSON.stringify({ error: "Invalid action. Use: delete, suspend, reactivate" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Prevent self-deletion
    if (target_user_id === caller.id) {
      return new Response(JSON.stringify({ error: "Cannot delete your own account" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (action === "delete") {
      // Soft-delete: mark profile as deleted
      await adminClient.from("user_profiles").update({
        is_blocked: true,
        blocked_reason: "Account deleted by admin",
        deleted_at: new Date().toISOString(),
        deleted_by: caller.id,
      }).eq("user_id", target_user_id);

      // Deactivate enrollments
      await adminClient.from("course_enrollments")
        .update({ is_active: false })
        .eq("user_id", target_user_id);

      // Deactivate module assignments
      await adminClient.from("user_module_assignments")
        .update({ is_active: false })
        .eq("user_id", target_user_id);

      // Deactivate student record
      await adminClient.from("students")
        .update({ is_active: false })
        .eq("user_id", target_user_id);

      // Nullify created_by references to prevent FK constraint errors
      await adminClient.from("students")
        .update({ created_by: null })
        .eq("created_by", target_user_id);

      // Audit log
      await adminClient.from("audit_log").insert({
        user_id: target_user_id,
        event_type: "USER_BLOCKED",
        reason: "Account deleted by admin",
        metadata: { deleted_by: caller.id, action: "soft_delete" },
      });

      // Delete from auth (hard delete)
      const { error: authDeleteError } = await adminClient.auth.admin.deleteUser(target_user_id);

      if (authDeleteError) {
        console.error("Auth delete error:", authDeleteError);
        // Still return success for soft delete
        return new Response(JSON.stringify({ 
          success: true, 
          warning: "User soft-deleted but auth record could not be removed: " + authDeleteError.message 
        }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      return new Response(JSON.stringify({ success: true, message: "User fully deleted" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });

    } else if (action === "suspend") {
      await adminClient.from("user_profiles").update({
        is_blocked: true,
        blocked_at: new Date().toISOString(),
        blocked_reason: "Suspended by admin",
      }).eq("user_id", target_user_id);

      await adminClient.from("audit_log").insert({
        user_id: target_user_id,
        event_type: "USER_BLOCKED",
        reason: "Account suspended by admin",
        metadata: { suspended_by: caller.id },
      });

      return new Response(JSON.stringify({ success: true, message: "User suspended" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });

    } else if (action === "reactivate") {
      await adminClient.from("user_profiles").update({
        is_blocked: false,
        blocked_at: null,
        blocked_reason: null,
      }).eq("user_id", target_user_id);

      await adminClient.from("audit_log").insert({
        user_id: target_user_id,
        event_type: "FULL_ACCESS_GRANTED",
        reason: "Account reactivated by admin",
        metadata: { reactivated_by: caller.id },
      });

      return new Response(JSON.stringify({ success: true, message: "User reactivated" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "Invalid action. Use: delete, suspend, reactivate" }), {
      status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (err) {
    console.error("Error:", err);
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
