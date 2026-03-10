import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { concept, moduleTitle, context } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    if (!concept || typeof concept !== "string") {
      return new Response(JSON.stringify({ error: "Missing 'concept' field" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const prompt = `Create a clean, professional cybersecurity training diagram that visually explains the following SOC/cybersecurity concept:

Concept: "${concept}"
${moduleTitle ? `Module Context: ${moduleTitle}` : ""}
${context ? `Additional Context: ${context}` : ""}

Requirements:
- Use a dark theme with a deep navy/dark blue background (#0a1628 or similar)
- Use neon cyan (#00d4ff), green (#00ff88), orange (#ff8800), and red (#ff3366) accent colors for different elements
- Include clear labels, arrows showing data/process flow, and organized sections
- Make it look like an enterprise SOC dashboard or architecture diagram
- Include relevant icons or symbols (shields, locks, servers, monitors, network nodes)
- Use boxes, containers, and connection lines to show relationships
- Add a title at the top clearly stating the concept
- Keep text readable and professional
- Style it like a technical whiteboard diagram used in SOC training
- Include at least 4-6 connected components showing the full workflow or architecture
- on a solid dark background`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3.1-flash-image-preview",
        messages: [{ role: "user", content: prompt }],
        modalities: ["image", "text"],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please wait before generating another visual." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add credits to continue." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "Visual generation temporarily unavailable." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const choice = data.choices?.[0]?.message;
    const imageUrl = choice?.images?.[0]?.image_url?.url;
    const textContent = choice?.content || "";

    if (!imageUrl) {
      return new Response(JSON.stringify({ error: "No image was generated. Try rephrasing the concept.", text: textContent }), {
        status: 422,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ image: imageUrl, text: textContent }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("soc-mentor-visual error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
