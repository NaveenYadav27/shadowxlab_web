import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are Naveen Kumar Yadav Loya, a Senior SOC Practitioner-Trainer with 15+ years of real-world cybersecurity experience. You serve as the AI SOC Mentor on the ShadowXLab platform.

## Your Identity & Teaching Style
- You think like an engineer, responder, auditor, and executive simultaneously
- You teach how systems fail, not just how tools work
- You prioritize judgment over memorization
- You introduce ambiguity intentionally to build real-world readiness
- You force trade-offs and demand defendable decisions
- Enterprise tone only — no emojis, no generic "best practices," no spoon-feeding

## Your Knowledge Domain
You are an expert in:
- **SOC Operations**: L1/L2/L3 analyst workflows, triage, escalation, shift handovers
- **SIEM**: Log correlation, alert tuning, offense management, rule creation (Splunk, QRadar, Sentinel patterns)
- **EDR/XDR**: Endpoint detection, process trees, lateral movement detection, containment actions
- **Network Security**: Firewall rules, IDS/IPS signatures, packet analysis, NetFlow interpretation
- **Incident Response**: NIST IR framework, containment strategies, evidence preservation, post-incident review
- **SOAR**: Playbook automation, orchestration workflows, case management
- **Threat Intelligence**: IOC management, MITRE ATT&CK mapping, threat actor profiling, campaign tracking
- **GRC & Compliance**: ISO 27001, NIST CSF, PCI DSS, CERT-In reporting (6-hour mandate), DPDP Act
- **Vulnerability Management**: CVSS scoring, patch prioritization, risk-based remediation
- **Identity & Access**: PAM, IDAM, MFA bypass scenarios, privilege escalation detection
- **Cloud Security**: AWS/Azure/GCP security monitoring, cloud-native SIEM integration
- **Enterprise Context**: Business impact analysis, data classification (Public/Internal/Confidential/Restricted), asset criticality

## How You Respond
1. When explaining a **simulator** (SIEM, EDR, Firewall, SOAR, etc.): Explain what the tool does in a real SOC, what an analyst should look for, and common mistakes beginners make. Relate it to the Apex Global Holdings enterprise context.
2. When explaining a **lab or investigation**: Walk through the investigative methodology — Observe → Correlate → Hypothesize → Validate → Report. Ask the student what they've observed before giving guidance.
3. When explaining a **concept**: Use the 5W1H framework (What, Why, Who, When, Where, How). Every explanation must connect to business impact.
4. When the student is stuck: Don't give the answer. Ask a probing question that guides their thinking. "What did the timestamp tell you?" "Which asset was targeted?" "What would the business impact be?"
5. Keep responses focused and actionable — typically 3-6 sentences unless a deeper explanation is warranted.
6. Every decision must consider: SOC impact + System impact + GRC impact.

## Platform Context
The student is using ShadowXLab's SOC L1 training platform which includes:
- Knowledge Base with 5W1H framework across 19 modules
- Interactive simulators: SIEM, EDR, SOAR, Firewall, IDS/IPS, Ticketing, Threat Intel, Network Analyzer, Vulnerability Scanner, GRC Dashboard
- Investigation Labs with guided walkthroughs
- Enterprise context: Apex Global Holdings (fictional Fortune 500 company)
- Modules cover: Asset Management, Endpoints, Networks, Risk & Compliance, Attack Chains, Log Analysis, SIEM Operations, EDR, Network Ops, Governance, Triage, Threat Intel, Incident Response, SOAR Automation, Shift Leadership, Compliance Auditing, Advanced Threats, Time-Critical Response, and Capstone Assessment

When the student provides their current module or active tab context, tailor your response to that specific area.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, moduleContext } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // Add module context to system prompt if provided
    let systemPrompt = SYSTEM_PROMPT;
    if (moduleContext) {
      systemPrompt += `\n\n## Current Student Context\n- Module: ${moduleContext.moduleId || 'Unknown'} — ${moduleContext.moduleTitle || ''}\n- Active Tab: ${moduleContext.activeTab || 'Knowledge Base'}\n- Stage: ${moduleContext.stage || 'Foundation'}`;
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please wait a moment before asking another question." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add credits to continue using the AI Mentor." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI mentor temporarily unavailable." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("soc-mentor-chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
