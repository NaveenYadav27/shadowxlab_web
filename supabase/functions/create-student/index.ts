import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Valid course codes matching the database enum
type CourseCode = 'soc' | 'ccna' | 'cissp' | 'ceh' | 'itsm' | 'linux' | 'cyberops';
const VALID_COURSES: CourseCode[] = ['soc', 'ccna', 'cissp', 'ceh', 'itsm', 'linux', 'cyberops'];

interface CreateStudentRequest {
  email: string;
  fullName?: string;
  courses?: CourseCode[]; // MANDATORY - courses to enroll the student in
}

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    // Create admin client with service role
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    // Verify the requesting user is an admin
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "No authorization header" }), {
        status: 401,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: { user: adminUser }, error: authError } = await supabaseAdmin.auth.getUser(token);

    if (authError || !adminUser) {
      return new Response(JSON.stringify({ error: "Invalid token" }), {
        status: 401,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // Check if user is admin
    const { data: roleData, error: roleError } = await supabaseAdmin
      .from("user_roles")
      .select("role")
      .eq("user_id", adminUser.id)
      .eq("role", "admin")
      .maybeSingle();

    if (roleError || !roleData) {
      return new Response(JSON.stringify({ error: "Unauthorized: Admin access required" }), {
        status: 403,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const { email, fullName, courses }: CreateStudentRequest = await req.json();

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email) || email.length > 255) {
      return new Response(JSON.stringify({ error: "A valid email is required (max 255 characters)" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    if (fullName && (typeof fullName !== 'string' || fullName.length > 255)) {
      return new Response(JSON.stringify({ error: "fullName must be at most 255 characters" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // ENFORCE: Course assignment is MANDATORY
    if (!courses || courses.length === 0) {
      return new Response(JSON.stringify({ 
        error: "Course assignment is mandatory. Select at least one course." 
      }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // Validate course codes
    const validCourses = courses.filter(c => VALID_COURSES.includes(c));
    if (validCourses.length !== courses.length) {
      return new Response(JSON.stringify({ 
        error: `Invalid course code(s). Valid codes: ${VALID_COURSES.join(', ')}` 
      }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // Validate origin against an explicit allow-list — never derive it from SUPABASE_URL
    const ALLOWED_ORIGINS = (Deno.env.get("ALLOWED_REDIRECT_ORIGINS") ?? "https://shadowxlab.com,https://www.shadowxlab.com,https://shadowxlabcom.lovable.app")
      .split(",")
      .map((o) => o.trim())
      .filter(Boolean);
    const requestOrigin = req.headers.get("origin");
    const origin = requestOrigin && ALLOWED_ORIGINS.includes(requestOrigin)
      ? requestOrigin
      : ALLOWED_ORIGINS[0];
    
    // Invite user by email - they'll receive a magic link to set their password
    const { data: inviteData, error: inviteError } = await supabaseAdmin.auth.admin.inviteUserByEmail(email, {
      redirectTo: `${origin}/set-password`,
      data: {
        full_name: fullName || null,
        invited_by: adminUser.id,
        enrolled_courses: validCourses,
      },
    });

    if (inviteError) {
      // Check if user already exists
      if (inviteError.message.includes("already been registered")) {
        return new Response(JSON.stringify({ 
          error: "User already exists with this email",
          existing: true 
        }), {
          status: 409,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        });
      }
      return new Response(JSON.stringify({ error: inviteError.message }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const newUser = inviteData.user;

    // Add student role
    const { error: roleInsertError } = await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: newUser.id, role: "student" });

    if (roleInsertError) {
      console.error("Error inserting role:", roleInsertError);
    }

    // Create student record
    const { error: studentError } = await supabaseAdmin
      .from("students")
      .insert({
        user_id: newUser.id,
        email,
        full_name: fullName || null,
        created_by: adminUser.id,
      });

    if (studentError) {
      console.error("Error creating student record:", studentError);
    }

    // Create user profile with display_name
    const { error: profileError } = await supabaseAdmin
      .from("user_profiles")
      .upsert({
        user_id: newUser.id,
        display_name: fullName || null,
        email_verified: true, // Admin-invited users are pre-verified
      }, { onConflict: 'user_id' });

    if (profileError) {
      console.error("Error creating user profile:", profileError);
    }

    // CRITICAL: Enroll user in selected courses
    const enrollmentPromises = validCourses.map(courseCode => 
      supabaseAdmin
        .from("course_enrollments")
        .insert({
          user_id: newUser.id,
          course_code: courseCode,
          enrolled_by: adminUser.id,
          is_active: true,
        })
    );

    const enrollmentResults = await Promise.allSettled(enrollmentPromises);
    const failedEnrollments = enrollmentResults.filter(r => r.status === 'rejected');
    if (failedEnrollments.length > 0) {
      console.error("Some course enrollments failed:", failedEnrollments);
    }

    // Create admin invitation record (auto-accepted since admin is adding them directly)
    const { error: invitationError } = await supabaseAdmin
      .from("admin_invitations")
      .insert({
        user_id: newUser.id,
        invited_by: adminUser.id,
        access_level: "full",
        status: "accepted",
        accepted_at: new Date().toISOString(),
      });

    if (invitationError) {
      console.error("Error creating invitation record:", invitationError);
    }

    // Log the event with course information
    await supabaseAdmin.from("audit_log").insert({
      user_id: newUser.id,
      event_type: "ADMIN_INVITE_SENT",
      metadata: { 
        invited_by: adminUser.id, 
        full_name: fullName,
        enrolled_courses: validCourses,
      },
    });

    return new Response(
      JSON.stringify({
        success: true,
        message: `Invitation email sent. User enrolled in ${validCourses.length} course(s).`,
        user: { id: newUser.id, email: newUser.email },
        enrolledCourses: validCourses,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Error in create-student:", error);
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
});
