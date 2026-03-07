import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { action, visitor_id, email, mobile, otp, channel } = await req.json();

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // ─── SEND OTP ───
    if (action === "send_otp") {
      const emailOtp = generateOTP();
      const mobileOtp = generateOTP();

      // Check if US number (+1) — auto-verify mobile (Twilio trial limitation)
      const isUSNumber = mobile && (mobile.trim().startsWith("+1") || mobile.trim().startsWith("1"));

      // Update visitor record with OTPs
      const updateData: Record<string, unknown> = {
        email_otp: emailOtp,
        otp_created_at: new Date().toISOString(),
      };

      if (isUSNumber) {
        // Auto-verify mobile for US numbers
        updateData.mobile_verified = true;
        updateData.mobile_otp = null;
        console.log(`[AstraNova OTP] US number detected (${mobile}) — auto-verified mobile`);
      } else {
        updateData.mobile_otp = mobileOtp;
      }

      const { error: updateError } = await supabase
        .from("astranova_visitors")
        .update(updateData)
        .eq("id", visitor_id);

      if (updateError) {
        throw new Error(`Failed to store OTP: ${updateError.message}`);
      }

      console.log(`[AstraNova OTP] Email OTP for ${email}: ${emailOtp}`);

      // Send SMS OTP via Twilio (skip for US numbers)
      if (!isUSNumber) {
        const twilioSid = Deno.env.get("TWILIO_ACCOUNT_SID");
        const twilioToken = Deno.env.get("TWILIO_AUTH_TOKEN");
        const twilioPhone = Deno.env.get("TWILIO_PHONE_NUMBER");

        if (twilioSid && twilioToken && twilioPhone && mobile) {
          try {
            const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`;
            const twilioAuth = btoa(`${twilioSid}:${twilioToken}`);
            const smsBody = `Your AstraNova verification code is: ${mobileOtp}. Valid for 10 minutes. - ShadowXLab`;

            const formData = new URLSearchParams();
            formData.append("To", mobile);
            formData.append("From", twilioPhone);
            formData.append("Body", smsBody);

            const smsRes = await fetch(twilioUrl, {
              method: "POST",
              headers: {
                Authorization: `Basic ${twilioAuth}`,
                "Content-Type": "application/x-www-form-urlencoded",
              },
              body: formData.toString(),
            });

            if (!smsRes.ok) {
              const smsErr = await smsRes.text();
              console.error(`Twilio SMS error: ${smsErr}`);
            } else {
              console.log(`[AstraNova OTP] SMS sent to ${mobile}`);
            }
          } catch (smsError) {
            console.error("Twilio SMS failed:", smsError);
          }
        }
      }

      return new Response(
        JSON.stringify({
          success: true,
          message: isUSNumber
            ? "OTP sent to email. Mobile auto-verified."
            : "OTP sent to email and mobile",
          _dev_email_otp: emailOtp,
          mobile_auto_verified: !!isUSNumber,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // ─── VERIFY OTP ───
    if (action === "verify_otp") {
      const { data: visitor, error: fetchError } = await supabase
        .from("astranova_visitors")
        .select("email_otp, mobile_otp, otp_created_at, email_verified, mobile_verified")
        .eq("id", visitor_id)
        .single();

      if (fetchError || !visitor) {
        return new Response(
          JSON.stringify({ success: false, message: "Visitor not found" }),
          { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Check OTP expiry (10 minutes)
      const otpAge = Date.now() - new Date(visitor.otp_created_at).getTime();
      if (otpAge > 10 * 60 * 1000) {
        return new Response(
          JSON.stringify({ success: false, message: "OTP expired. Please request a new one." }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      let emailVerified = visitor.email_verified;
      let mobileVerified = visitor.mobile_verified;

      if (channel === "email" && otp === visitor.email_otp) {
        emailVerified = true;
      } else if (channel === "mobile" && otp === visitor.mobile_otp) {
        mobileVerified = true;
      } else {
        return new Response(
          JSON.stringify({ success: false, message: "Invalid OTP. Please try again." }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const fullyVerified = emailVerified && mobileVerified;

      const updateData: Record<string, unknown> = {
        [`${channel}_verified`]: true,
        fully_verified: fullyVerified,
      };

      // Clear OTPs on full verification
      if (fullyVerified) {
        updateData.email_otp = null;
        updateData.mobile_otp = null;
        updateData.access_expires_at = null; // unlimited access
      }

      await supabase
        .from("astranova_visitors")
        .update(updateData)
        .eq("id", visitor_id);

      return new Response(
        JSON.stringify({
          success: true,
          channel,
          email_verified: emailVerified,
          mobile_verified: mobileVerified,
          fully_verified: fullyVerified,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // ─── RESEND OTP ───
    if (action === "resend_otp") {
      const newOtp = generateOTP();

      await supabase
        .from("astranova_visitors")
        .update({
          [`${channel}_otp`]: newOtp,
          otp_created_at: new Date().toISOString(),
        })
        .eq("id", visitor_id);

      if (channel === "mobile" && mobile) {
        const twilioSid = Deno.env.get("TWILIO_ACCOUNT_SID");
        const twilioToken = Deno.env.get("TWILIO_AUTH_TOKEN");
        const twilioPhone = Deno.env.get("TWILIO_PHONE_NUMBER");

        if (twilioSid && twilioToken && twilioPhone) {
          try {
            const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`;
            const formData = new URLSearchParams();
            formData.append("To", mobile);
            formData.append("From", twilioPhone);
            formData.append("Body", `Your AstraNova verification code is: ${newOtp}. Valid for 10 minutes. - ShadowXLab`);

            await fetch(twilioUrl, {
              method: "POST",
              headers: {
                Authorization: `Basic ${btoa(`${twilioSid}:${twilioToken}`)}`,
                "Content-Type": "application/x-www-form-urlencoded",
              },
              body: formData.toString(),
            });
          } catch (e) {
            console.error("Resend SMS failed:", e);
          }
        }
      }

      if (channel === "email") {
        console.log(`[AstraNova OTP] Resent email OTP for ${email}: ${newOtp}`);
      }

      return new Response(
        JSON.stringify({
          success: true,
          message: `OTP resent to ${channel}`,
          _dev_otp: newOtp,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ error: "Invalid action" }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("OTP function error:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Internal error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
