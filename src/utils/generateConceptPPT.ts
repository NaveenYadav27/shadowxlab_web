// Elite PowerPoint Generator for University Program Concepts
// Uses pptxgenjs to produce branded, professional slide decks
import PptxGenJS from "pptxgenjs";
import type { ConceptContent } from "@/data/universityProgramContent";

const BRAND = {
  bg: "0B1120",
  bgAlt: "111B2E",
  primary: "3B82F6",
  accent: "06B6D4",
  gold: "F59E0B",
  rose: "F43F5E",
  emerald: "10B981",
  white: "F8FAFC",
  muted: "94A3B8",
  border: "1E293B",
};

const NOBRAND = {
  bg: "FFFFFF",
  bgAlt: "F1F5F9",
  primary: "1E40AF",
  accent: "0369A1",
  gold: "B45309",
  rose: "BE123C",
  emerald: "047857",
  white: "0F172A",
  muted: "475569",
  border: "CBD5E1",
};

const DAY_COLORS: Record<number, { color: string; label: string; zone: string; zoneVlan: string }> = {
  1: { color: "2DD4BF", label: "Digital & System Foundations", zone: "Employee Workstation", zoneVlan: "VLAN 50 — Endpoints" },
  2: { color: "38BDF8", label: "System Internals & Control", zone: "Endpoint Security", zoneVlan: "VLAN 50 — Endpoints" },
  3: { color: "3B82F6", label: "Networking & Connectivity", zone: "Corporate Network", zoneVlan: "10.10.0.0/16 — Core" },
  4: { color: "60A5FA", label: "Identity & Access Management", zone: "Identity Zone", zoneVlan: "VLAN 5 — Identity" },
  5: { color: "FB7185", label: "Threat Awareness", zone: "SOC Operations", zoneVlan: "VLAN 100 — SOC" },
  6: { color: "FBBF24", label: "Security Operations", zone: "SOC — Incident Response", zoneVlan: "VLAN 100 — SOC" },
};

export interface PPTOptions {
  branded?: boolean;
}

function getTheme(branded: boolean) {
  return branded ? BRAND : NOBRAND;
}

function addBackground(slide: PptxGenJS.Slide, theme: typeof BRAND) {
  slide.background = { color: theme.bg };
}

function addFooter(slide: PptxGenJS.Slide, text: string, theme: typeof BRAND, branded: boolean) {
  if (branded) {
    slide.addText(
      "© ShadowXLab – Proprietary Training Material  |  Unauthorized reproduction or distribution is prohibited.",
      { x: 0.3, y: 7.0, w: 9.4, h: 0.3, fontSize: 7, color: theme.muted, fontFace: "Arial" }
    );
  }
  slide.addText(text, {
    x: 0.3, y: branded ? 6.7 : 7.0, w: 6, h: 0.25, fontSize: 7, color: theme.muted, fontFace: "Arial",
  });
}

function addSlideNumber(slide: PptxGenJS.Slide, num: number, total: number, theme: typeof BRAND) {
  slide.addText(`${num} / ${total}`, {
    x: 8.7, y: 7.0, w: 1, h: 0.3, fontSize: 8, color: theme.muted, fontFace: "Arial", align: "right",
  });
}

// ═══════════════════════════════════════════════════════════
// PER-CONCEPT 14-SLIDE DECK (existing, now with brand toggle)
// ═══════════════════════════════════════════════════════════
export function generateConceptPPT(concept: ConceptContent, opts: PPTOptions = {}) {
  const branded = opts.branded !== false;
  const T = getTheme(branded);
  const pptx = new PptxGenJS();
  if (branded) {
    pptx.author = "ShadowXLab";
    pptx.company = "ShadowXLab – Centre for Cybersecurity Excellence";
    pptx.title = `${concept.title} – ShadowXLab University Program`;
  } else {
    pptx.author = "Instructor";
    pptx.company = "Cybersecurity Foundation Program";
    pptx.title = `${concept.title} – Cybersecurity Foundation Program`;
  }
  pptx.subject = concept.title;
  pptx.layout = "LAYOUT_16x9";

  const dayInfo = DAY_COLORS[concept.day] || { color: T.primary, label: "", zone: "", zoneVlan: "" };
  const TOTAL = 14;

  // S1: Cover
  const s1 = pptx.addSlide();
  addBackground(s1, T);
  s1.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  if (branded) {
    s1.addText("SHADOWXLAB", { x: 0.5, y: 1.2, w: 9, h: 0.5, fontSize: 14, color: T.accent, fontFace: "Arial", bold: true, charSpacing: 8 });
  }
  s1.addText(concept.title.toUpperCase(), { x: 0.5, y: 2.0, w: 9, h: 1.0, fontSize: 36, color: T.white, fontFace: "Arial", bold: true });
  s1.addText(`Day ${concept.day}  ·  ${dayInfo.label}`, { x: 0.5, y: 3.2, w: 9, h: 0.4, fontSize: 14, color: dayInfo.color, fontFace: "Arial" });
  s1.addText("Industry Oriented Cybersecurity Foundation Program", { x: 0.5, y: 3.8, w: 9, h: 0.35, fontSize: 12, color: T.muted, fontFace: "Arial" });
  s1.addText("AstraNova Enterprise — Digital Twin Learning Environment", { x: 0.5, y: 4.2, w: 9, h: 0.35, fontSize: 11, color: T.muted, fontFace: "Arial", italic: true });
  s1.addShape(pptx.ShapeType.rect, { x: 0, y: 7.0, w: 10, h: 0.06, fill: { color: T.border } });
  if (branded) {
    s1.addText("Enterprise-inspired simulation training. No vendor affiliation. No placement guarantees.", { x: 0.3, y: 7.1, w: 9.4, h: 0.3, fontSize: 7, color: T.muted, fontFace: "Arial" });
  }
  addSlideNumber(s1, 1, TOTAL, T);

  // S2: Learning Objectives
  const s2 = pptx.addSlide();
  addBackground(s2, T);
  s2.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  s2.addText("LEARNING OBJECTIVES", { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: T.white, fontFace: "Arial", bold: true });
  s2.addText("After completing this concept, you will be able to:", { x: 0.5, y: 1.1, w: 9, h: 0.35, fontSize: 12, color: T.muted, fontFace: "Arial" });
  const objectives = [
    `Define ${concept.title} and explain its role in enterprise cybersecurity operations`,
    `Apply ${concept.title} knowledge to AstraNova investigation scenarios`,
    `Identify security implications and real-world threat vectors`,
    `Execute hands-on labs and demonstrate practical competency`,
    `Analyze enterprise scenarios using SOC analyst methodology`,
  ];
  objectives.forEach((obj, i) => {
    s2.addText(`${i + 1}.`, { x: 0.5, y: 1.7 + i * 0.7, w: 0.4, h: 0.35, fontSize: 16, color: dayInfo.color, fontFace: "Arial", bold: true });
    s2.addText(obj, { x: 1.0, y: 1.7 + i * 0.7, w: 8.5, h: 0.55, fontSize: 13, color: T.white, fontFace: "Arial" });
  });
  addFooter(s2, concept.title, T, branded);
  addSlideNumber(s2, 2, TOTAL, T);

  // S3: Definition
  const s3 = pptx.addSlide();
  addBackground(s3, T);
  s3.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  s3.addText("WHAT IS IT?", { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: T.white, fontFace: "Arial", bold: true });
  s3.addShape(pptx.ShapeType.roundRect, { x: 0.5, y: 1.2, w: 9, h: 2.5, fill: { color: T.bgAlt }, rectRadius: 0.1, line: { color: T.border, width: 1 } });
  s3.addText(concept.definition, { x: 0.8, y: 1.4, w: 8.4, h: 2.1, fontSize: 15, color: T.white, fontFace: "Arial", lineSpacingMultiple: 1.4 });
  s3.addText("WHY IT MATTERS", { x: 0.5, y: 4.2, w: 9, h: 0.4, fontSize: 14, color: T.gold, fontFace: "Arial", bold: true });
  s3.addShape(pptx.ShapeType.roundRect, { x: 0.5, y: 4.7, w: 9, h: 1.5, fill: { color: T.bgAlt }, rectRadius: 0.1, line: { color: "2D3748", width: 1 } });
  s3.addText(concept.whyItMatters, { x: 0.8, y: 4.9, w: 8.4, h: 1.1, fontSize: 13, color: T.white, fontFace: "Arial", lineSpacingMultiple: 1.3 });
  addFooter(s3, concept.title, T, branded);
  addSlideNumber(s3, 3, TOTAL, T);

  // S4: Key Points
  const s4 = pptx.addSlide();
  addBackground(s4, T);
  s4.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  s4.addText("KEY OBSERVATIONS", { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: T.white, fontFace: "Arial", bold: true });
  concept.keyPoints.forEach((kp, i) => {
    const yPos = 1.3 + i * 1.05;
    s4.addShape(pptx.ShapeType.ellipse, { x: 0.5, y: yPos, w: 0.4, h: 0.4, fill: { color: dayInfo.color } });
    s4.addText(`${i + 1}`, { x: 0.5, y: yPos, w: 0.4, h: 0.4, fontSize: 12, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
    s4.addText(kp, { x: 1.1, y: yPos, w: 8.4, h: 0.45, fontSize: 13, color: T.white, fontFace: "Arial" });
  });
  addFooter(s4, concept.title, T, branded);
  addSlideNumber(s4, 4, TOTAL, T);

  // S5: AstraNova Enterprise Scenario
  const s5 = pptx.addSlide();
  addBackground(s5, T);
  s5.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: T.primary } });
  s5.addText("ASTRANOVA ENTERPRISE SCENARIO", { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: T.white, fontFace: "Arial", bold: true });
  s5.addText("Real-world operational context from AstraNova's 1,200-employee hybrid-cloud enterprise", { x: 0.5, y: 1.0, w: 9, h: 0.35, fontSize: 11, color: T.muted, fontFace: "Arial", italic: true });
  s5.addShape(pptx.ShapeType.roundRect, { x: 0.5, y: 1.6, w: 9, h: 3.5, fill: { color: T.bgAlt }, rectRadius: 0.1, line: { color: T.primary, width: 1.5 } });
  s5.addText(concept.realWorldExample, { x: 0.8, y: 1.8, w: 8.4, h: 3.1, fontSize: 14, color: T.white, fontFace: "Arial", lineSpacingMultiple: 1.5 });
  s5.addShape(pptx.ShapeType.roundRect, { x: 0.5, y: 5.5, w: 9, h: 0.8, fill: { color: branded ? "1A1A2E" : "E2E8F0" }, rectRadius: 0.1 });
  s5.addText("DISCUSSION: What would you do differently as a SOC analyst in this scenario?", { x: 0.8, y: 5.6, w: 8.4, h: 0.6, fontSize: 12, color: T.gold, fontFace: "Arial", italic: true });
  addFooter(s5, concept.title, T, branded);
  addSlideNumber(s5, 5, TOTAL, T);

  // S6: Security Insight
  const s6 = pptx.addSlide();
  addBackground(s6, T);
  s6.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: T.rose } });
  s6.addText("SECURITY INSIGHT", { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: T.rose, fontFace: "Arial", bold: true });
  s6.addText("Critical security relevance for SOC operations", { x: 0.5, y: 1.0, w: 9, h: 0.35, fontSize: 11, color: T.muted, fontFace: "Arial" });
  s6.addShape(pptx.ShapeType.roundRect, { x: 0.5, y: 1.6, w: 9, h: 3.0, fill: { color: branded ? "1C1017" : "FEF2F2" }, rectRadius: 0.1, line: { color: T.rose, width: 1.5 } });
  s6.addText(concept.securityRelevance, { x: 0.8, y: 1.8, w: 8.4, h: 2.6, fontSize: 15, color: T.white, fontFace: "Arial", lineSpacingMultiple: 1.5 });
  addFooter(s6, concept.title, T, branded);
  addSlideNumber(s6, 6, TOTAL, T);

  // S7: 5W1H Analysis
  const s7 = pptx.addSlide();
  addBackground(s7, T);
  s7.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: T.accent } });
  s7.addText("5W1H ANALYSIS", { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: T.white, fontFace: "Arial", bold: true });
  const w5h1 = [
    { q: "WHAT", a: `${concept.title} — ${concept.definition.split('.')[0]}.` },
    { q: "WHY", a: concept.whyItMatters },
    { q: "WHERE", a: `Applied across AstraNova's enterprise zones — Day ${concept.day}: ${dayInfo.label}.` },
    { q: "WHEN", a: "During security monitoring, incident response, and daily SOC operations." },
    { q: "WHO", a: "SOC Analysts (L1–L3), Security Engineers, IR Responders, GRC Analysts." },
    { q: "HOW", a: `Through hands-on simulation in AstraNova's ${dayInfo.label} environment.` },
  ];
  w5h1.forEach((item, i) => {
    const yPos = 1.1 + i * 0.95;
    s7.addShape(pptx.ShapeType.roundRect, { x: 0.5, y: yPos, w: 1.0, h: 0.35, fill: { color: dayInfo.color }, rectRadius: 0.05 });
    s7.addText(item.q, { x: 0.5, y: yPos, w: 1.0, h: 0.35, fontSize: 9, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
    s7.addText(item.a, { x: 1.7, y: yPos, w: 7.8, h: 0.7, fontSize: 11, color: T.white, fontFace: "Arial", lineSpacingMultiple: 1.2 });
  });
  addFooter(s7, concept.title, T, branded);
  addSlideNumber(s7, 7, TOTAL, T);

  // S8: Hands-On Lab Overview
  const s8 = pptx.addSlide();
  addBackground(s8, T);
  s8.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: T.emerald } });
  s8.addText("HANDS-ON LAB", { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: T.emerald, fontFace: "Arial", bold: true });
  s8.addText(concept.project.title, { x: 0.5, y: 1.0, w: 9, h: 0.4, fontSize: 16, color: T.white, fontFace: "Arial", bold: true });
  s8.addText(concept.project.description, { x: 0.5, y: 1.5, w: 9, h: 0.5, fontSize: 12, color: T.muted, fontFace: "Arial", italic: true });
  s8.addText(`Tools: ${concept.project.tools.join("  ·  ")}`, { x: 0.5, y: 2.1, w: 9, h: 0.35, fontSize: 10, color: T.accent, fontFace: "Arial" });
  addFooter(s8, concept.title, T, branded);
  addSlideNumber(s8, 8, TOTAL, T);

  // S9: Lab Steps
  const s9 = pptx.addSlide();
  addBackground(s9, T);
  s9.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: T.emerald } });
  s9.addText("LAB PROCEDURE", { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: T.white, fontFace: "Arial", bold: true });
  concept.project.steps.forEach((step, i) => {
    const yPos = 1.2 + i * 0.95;
    s9.addText(`STEP ${i + 1}`, { x: 0.5, y: yPos, w: 0.9, h: 0.3, fontSize: 9, color: T.emerald, fontFace: "Arial", bold: true });
    s9.addText(step, { x: 1.5, y: yPos, w: 8, h: 0.6, fontSize: 13, color: T.white, fontFace: "Arial" });
    if (i < concept.project.steps.length - 1) {
      s9.addShape(pptx.ShapeType.line, { x: 0.5, y: yPos + 0.7, w: 9, h: 0, line: { color: T.border, width: 0.5 } });
    }
  });
  s9.addShape(pptx.ShapeType.roundRect, { x: 0.5, y: 6.0, w: 9, h: 0.7, fill: { color: branded ? "0D2818" : "ECFDF5" }, rectRadius: 0.08, line: { color: T.emerald, width: 1 } });
  s9.addText(`Expected Outcome: ${concept.project.expectedOutcome}`, { x: 0.8, y: 6.1, w: 8.4, h: 0.5, fontSize: 11, color: T.emerald, fontFace: "Arial" });
  addFooter(s9, concept.title, T, branded);
  addSlideNumber(s9, 9, TOTAL, T);

  // S10: Quiz
  const s10 = pptx.addSlide();
  addBackground(s10, T);
  s10.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: T.gold } });
  s10.addText("ASSESSMENT QUESTIONS", { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: T.white, fontFace: "Arial", bold: true });
  concept.quiz.forEach((q, qi) => {
    const baseY = 1.3 + qi * 2.8;
    s10.addText(`Q${qi + 1}. ${q.question}`, { x: 0.5, y: baseY, w: 9, h: 0.5, fontSize: 14, color: T.white, fontFace: "Arial", bold: true });
    q.options.forEach((opt, oi) => {
      const letter = String.fromCharCode(65 + oi);
      s10.addText(`${letter})  ${opt}`, { x: 1.0, y: baseY + 0.6 + oi * 0.45, w: 8.5, h: 0.35, fontSize: 12, color: T.muted, fontFace: "Arial" });
    });
  });
  addFooter(s10, concept.title, T, branded);
  addSlideNumber(s10, 10, TOTAL, T);

  // S11: Answer Key
  const s11 = pptx.addSlide();
  addBackground(s11, T);
  s11.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: T.gold } });
  s11.addText("ANSWER KEY  (Instructor Only)", { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: T.gold, fontFace: "Arial", bold: true });
  concept.quiz.forEach((q, qi) => {
    const baseY = 1.5 + qi * 2.5;
    s11.addText(`Q${qi + 1}. ${q.question}`, { x: 0.5, y: baseY, w: 9, h: 0.4, fontSize: 13, color: T.white, fontFace: "Arial" });
    const cl = String.fromCharCode(65 + q.correctIndex);
    s11.addText(`${cl}) ${q.options[q.correctIndex]}`, { x: 1.0, y: baseY + 0.5, w: 8.5, h: 0.4, fontSize: 14, color: T.emerald, fontFace: "Arial", bold: true });
  });
  addFooter(s11, concept.title, T, branded);
  addSlideNumber(s11, 11, TOTAL, T);

  // S12: Operational Relevance
  const s12 = pptx.addSlide();
  addBackground(s12, T);
  s12.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  s12.addText("OPERATIONAL RELEVANCE", { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: T.white, fontFace: "Arial", bold: true });
  const rows: [string, string][] = [
    ["SOC L1 (Alert Triage)", `Uses ${concept.title} knowledge to classify and escalate alerts`],
    ["SOC L2 (Investigation)", `Applies ${concept.title} in deep-dive investigation workflows`],
    ["SOC L3 (Threat Hunt)", `Leverages ${concept.title} for proactive threat hunting`],
    ["IR Team", `Critical for incident containment and forensic evidence collection`],
    ["GRC Analyst", `Maps ${concept.title} to compliance frameworks and governance policies`],
  ];
  s12.addShape(pptx.ShapeType.rect, { x: 0.5, y: 1.2, w: 9, h: 0.45, fill: { color: T.bgAlt } });
  s12.addText("ROLE", { x: 0.6, y: 1.25, w: 2.5, h: 0.35, fontSize: 10, color: dayInfo.color, fontFace: "Arial", bold: true });
  s12.addText("APPLICATION", { x: 3.2, y: 1.25, w: 6.2, h: 0.35, fontSize: 10, color: dayInfo.color, fontFace: "Arial", bold: true });
  rows.forEach(([role, app], i) => {
    const y = 1.75 + i * 0.9;
    s12.addShape(pptx.ShapeType.rect, { x: 0.5, y, w: 9, h: 0.45, fill: { color: i % 2 === 0 ? T.bgAlt : T.bg } });
    s12.addText(role, { x: 0.6, y, w: 2.5, h: 0.45, fontSize: 10, color: T.accent, fontFace: "Arial", bold: true, valign: "middle" });
    s12.addText(app, { x: 3.2, y, w: 6.2, h: 0.45, fontSize: 10, color: T.white, fontFace: "Arial", valign: "middle" });
  });
  addFooter(s12, concept.title, T, branded);
  addSlideNumber(s12, 12, TOTAL, T);

  // S13: Summary
  const s13 = pptx.addSlide();
  addBackground(s13, T);
  s13.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  s13.addText("SUMMARY & KEY TAKEAWAYS", { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: T.white, fontFace: "Arial", bold: true });
  const takeaways = [
    concept.definition.split('.')[0] + '.',
    concept.whyItMatters,
    concept.securityRelevance,
    `Hands-on lab: ${concept.project.title}`,
    `Key tools: ${concept.project.tools.join(', ')}`,
  ];
  takeaways.forEach((t, i) => {
    const yPos = 1.3 + i * 1.05;
    s13.addShape(pptx.ShapeType.roundRect, { x: 0.5, y: yPos, w: 0.06, h: 0.6, fill: { color: dayInfo.color }, rectRadius: 0.03 });
    s13.addText(t, { x: 0.8, y: yPos, w: 8.7, h: 0.7, fontSize: 12, color: T.white, fontFace: "Arial", lineSpacingMultiple: 1.3 });
  });
  addFooter(s13, concept.title, T, branded);
  addSlideNumber(s13, 13, TOTAL, T);

  // S14: Closing
  const s14 = pptx.addSlide();
  addBackground(s14, T);
  s14.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  if (branded) {
    s14.addText("SHADOWXLAB", { x: 0.5, y: 2.0, w: 9, h: 0.5, fontSize: 14, color: T.accent, fontFace: "Arial", bold: true, charSpacing: 8, align: "center" });
    s14.addText("Centre for Cybersecurity Excellence", { x: 0.5, y: 2.6, w: 9, h: 0.4, fontSize: 18, color: T.white, fontFace: "Arial", align: "center" });
    s14.addText("Designed & Orchestrated by Naveen Kumar Yadav Loya", { x: 0.5, y: 3.3, w: 9, h: 0.35, fontSize: 11, color: T.muted, fontFace: "Arial", align: "center" });
    s14.addText("support@shadowxlab.com", { x: 0.5, y: 3.8, w: 9, h: 0.3, fontSize: 11, color: T.accent, fontFace: "Arial", align: "center" });
    s14.addShape(pptx.ShapeType.rect, { x: 3.5, y: 4.4, w: 3, h: 0.04, fill: { color: T.border } });
    s14.addText("Enterprise-inspired simulation training.\nNo vendor affiliation. No placement guarantees.", { x: 0.5, y: 4.8, w: 9, h: 0.6, fontSize: 9, color: T.muted, fontFace: "Arial", align: "center", lineSpacingMultiple: 1.5 });
  } else {
    s14.addText("CYBERSECURITY FOUNDATION PROGRAM", { x: 0.5, y: 2.5, w: 9, h: 0.5, fontSize: 16, color: T.accent, fontFace: "Arial", bold: true, align: "center" });
    s14.addText("Thank You", { x: 0.5, y: 3.2, w: 9, h: 0.5, fontSize: 24, color: T.white, fontFace: "Arial", align: "center" });
  }
  addSlideNumber(s14, 14, TOTAL, T);

  return pptx;
}

// ═══════════════════════════════════════════════════════════
// DAY MODULE DECK — 17 slides matching instructor outline
// ═══════════════════════════════════════════════════════════
// Slide 1: Title — Day N: Title
// Slide 2: AstraNova Enterprise Context
// Slides 3–14: One slide per concept (Concept + Diagram layout)
// Slide 15: Lab Walkthrough — Zone Hands-on Lab
// Slide 16: Quiz Questions (all 24 questions)
// Slide 17: Summary & Key Takeaways
// ═══════════════════════════════════════════════════════════
export function generateDayModulePPT(concepts: ConceptContent[], dayNumber: number, opts: PPTOptions = {}) {
  const branded = opts.branded !== false;
  const T = getTheme(branded);
  const dayInfo = DAY_COLORS[dayNumber] || { color: T.primary, label: `Day ${dayNumber}`, zone: "Enterprise", zoneVlan: "" };
  const TOTAL = 17;

  const pptx = new PptxGenJS();
  if (branded) {
    pptx.author = "ShadowXLab";
    pptx.company = "ShadowXLab – Centre for Cybersecurity Excellence";
    pptx.title = `Module ${dayNumber}: Day ${dayNumber}: ${dayInfo.label} – ShadowXLab`;
  } else {
    pptx.author = "Instructor";
    pptx.company = "Cybersecurity Foundation Program";
    pptx.title = `Module ${dayNumber}: Day ${dayNumber}: ${dayInfo.label}`;
  }
  pptx.layout = "LAYOUT_16x9";

  // ════════════════════════════════════════════════
  // SLIDE 1: Title
  // ════════════════════════════════════════════════
  const s1 = pptx.addSlide();
  addBackground(s1, T);
  s1.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: dayInfo.color } });
  s1.addShape(pptx.ShapeType.rect, { x: 0, y: 7.42, w: 10, h: 0.08, fill: { color: dayInfo.color } });

  if (branded) {
    s1.addText("SHADOWXLAB", { x: 0.5, y: 0.8, w: 9, h: 0.5, fontSize: 14, color: T.accent, fontFace: "Arial", bold: true, charSpacing: 8 });
    s1.addText("Centre for Cybersecurity Excellence", { x: 0.5, y: 1.3, w: 9, h: 0.35, fontSize: 11, color: T.muted, fontFace: "Arial" });
  }

  s1.addText(`MODULE ${dayNumber}`, { x: 0.5, y: 2.2, w: 9, h: 0.5, fontSize: 14, color: dayInfo.color, fontFace: "Arial", bold: true, charSpacing: 4 });
  s1.addText(`Day ${dayNumber}: ${dayInfo.label}`, { x: 0.5, y: 2.8, w: 9, h: 1.0, fontSize: 36, color: T.white, fontFace: "Arial", bold: true });
  s1.addText("Industry Oriented Cybersecurity Foundation Program", { x: 0.5, y: 3.9, w: 9, h: 0.4, fontSize: 13, color: T.muted, fontFace: "Arial" });
  s1.addText("AstraNova Enterprise — Digital Twin Learning Environment", { x: 0.5, y: 4.4, w: 9, h: 0.35, fontSize: 11, color: T.muted, fontFace: "Arial", italic: true });

  // Concept count badge
  s1.addShape(pptx.ShapeType.roundRect, { x: 0.5, y: 5.2, w: 2.5, h: 0.45, fill: { color: T.bgAlt }, rectRadius: 0.08, line: { color: dayInfo.color, width: 1 } });
  s1.addText(`${concepts.length} Concepts`, { x: 0.5, y: 5.2, w: 2.5, h: 0.45, fontSize: 11, color: dayInfo.color, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
  s1.addShape(pptx.ShapeType.roundRect, { x: 3.2, y: 5.2, w: 2.5, h: 0.45, fill: { color: T.bgAlt }, rectRadius: 0.08, line: { color: T.emerald, width: 1 } });
  s1.addText(`${concepts.length} Labs`, { x: 3.2, y: 5.2, w: 2.5, h: 0.45, fontSize: 11, color: T.emerald, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
  s1.addShape(pptx.ShapeType.roundRect, { x: 5.9, y: 5.2, w: 2.5, h: 0.45, fill: { color: T.bgAlt }, rectRadius: 0.08, line: { color: T.gold, width: 1 } });
  s1.addText(`${concepts.length * 2} Quiz Qs`, { x: 5.9, y: 5.2, w: 2.5, h: 0.45, fontSize: 11, color: T.gold, fontFace: "Arial", bold: true, align: "center", valign: "middle" });

  if (branded) {
    s1.addText("© ShadowXLab – Proprietary Training Material  |  Unauthorized reproduction prohibited.", { x: 0.3, y: 6.8, w: 9.4, h: 0.3, fontSize: 7, color: T.muted, fontFace: "Arial" });
  }
  addSlideNumber(s1, 1, TOTAL, T);

  // ════════════════════════════════════════════════
  // SLIDE 2: AstraNova Enterprise Context
  // ════════════════════════════════════════════════
  const s2 = pptx.addSlide();
  addBackground(s2, T);
  s2.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: T.primary } });
  s2.addText("ASTRANOVA ENTERPRISE CONTEXT", { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: T.white, fontFace: "Arial", bold: true });
  s2.addText("All concepts are taught through a real enterprise digital twin", { x: 0.5, y: 1.0, w: 9, h: 0.3, fontSize: 11, color: T.muted, fontFace: "Arial", italic: true });

  // Enterprise profile
  const profile = [
    ["Company", "AstraNova Inc. — Hybrid Technology Enterprise"],
    ["Employees", "1,200 across 4 offices + remote workforce"],
    ["Infrastructure", "On-prem data center + Azure + AWS hybrid cloud"],
    ["Network", "10Gbps backbone, VLANs 5/50/100, DMZ, Guest"],
    ["Security Stack", "CrowdStrike EDR, Palo Alto FW, Splunk SIEM, Azure AD"],
    ["SOC", "24/7 SOC with L1/L2/L3 analysts, SOAR, Threat Intel"],
  ];
  profile.forEach(([label, value], i) => {
    const y = 1.6 + i * 0.7;
    s2.addShape(pptx.ShapeType.rect, { x: 0.5, y, w: 9, h: 0.55, fill: { color: i % 2 === 0 ? T.bgAlt : T.bg } });
    s2.addText(label, { x: 0.7, y, w: 2.0, h: 0.55, fontSize: 11, color: dayInfo.color, fontFace: "Arial", bold: true, valign: "middle" });
    s2.addText(value, { x: 2.8, y, w: 6.5, h: 0.55, fontSize: 11, color: T.white, fontFace: "Arial", valign: "middle" });
  });

  // Today's zone
  s2.addShape(pptx.ShapeType.roundRect, { x: 0.5, y: 5.9, w: 9, h: 0.8, fill: { color: T.bgAlt }, rectRadius: 0.1, line: { color: dayInfo.color, width: 1.5 } });
  s2.addText(`TODAY'S ZONE:  ${dayInfo.zone}  —  ${dayInfo.zoneVlan}`, { x: 0.8, y: 5.95, w: 8.4, h: 0.7, fontSize: 14, color: dayInfo.color, fontFace: "Arial", bold: true, valign: "middle" });

  addFooter(s2, `Day ${dayNumber}: ${dayInfo.label}`, T, branded);
  addSlideNumber(s2, 2, TOTAL, T);

  // ════════════════════════════════════════════════
  // SLIDES 3–14: One per concept — Concept + Diagram layout
  // ════════════════════════════════════════════════
  concepts.forEach((concept, ci) => {
    const slideNum = 3 + ci;
    const slide = pptx.addSlide();
    addBackground(slide, T);
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });

    // Slide header
    slide.addText(`${ci + 1}`, { x: 0.3, y: 0.25, w: 0.45, h: 0.45, fontSize: 14, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
    slide.addShape(pptx.ShapeType.ellipse, { x: 0.3, y: 0.25, w: 0.45, h: 0.45, fill: { color: dayInfo.color } });
    slide.addText(`${ci + 1}`, { x: 0.3, y: 0.25, w: 0.45, h: 0.45, fontSize: 14, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
    slide.addText(concept.title.toUpperCase(), { x: 0.9, y: 0.2, w: 8.5, h: 0.5, fontSize: 20, color: T.white, fontFace: "Arial", bold: true });

    // LEFT: Concept content
    // Definition box
    slide.addShape(pptx.ShapeType.roundRect, { x: 0.3, y: 0.9, w: 5.8, h: 1.6, fill: { color: T.bgAlt }, rectRadius: 0.08, line: { color: T.border, width: 0.8 } });
    slide.addText("DEFINITION", { x: 0.5, y: 0.95, w: 2, h: 0.3, fontSize: 8, color: dayInfo.color, fontFace: "Arial", bold: true });
    slide.addText(concept.definition, { x: 0.5, y: 1.25, w: 5.4, h: 1.15, fontSize: 10, color: T.white, fontFace: "Arial", lineSpacingMultiple: 1.3 });

    // Key points (compact)
    slide.addText("KEY POINTS", { x: 0.3, y: 2.65, w: 2, h: 0.3, fontSize: 8, color: dayInfo.color, fontFace: "Arial", bold: true });
    concept.keyPoints.slice(0, 3).forEach((kp, ki) => {
      slide.addText(`▸ ${kp}`, { x: 0.5, y: 2.95 + ki * 0.45, w: 5.6, h: 0.4, fontSize: 9, color: T.white, fontFace: "Arial" });
    });

    // Security relevance
    slide.addShape(pptx.ShapeType.roundRect, { x: 0.3, y: 4.35, w: 5.8, h: 0.8, fill: { color: branded ? "1C1017" : "FEF2F2" }, rectRadius: 0.06, line: { color: T.rose, width: 0.8 } });
    slide.addText("SECURITY RELEVANCE", { x: 0.5, y: 4.38, w: 2, h: 0.25, fontSize: 7, color: T.rose, fontFace: "Arial", bold: true });
    slide.addText(concept.securityRelevance, { x: 0.5, y: 4.6, w: 5.4, h: 0.5, fontSize: 8.5, color: T.white, fontFace: "Arial", lineSpacingMultiple: 1.2 });

    // RIGHT: Diagram area (visual architecture)
    slide.addShape(pptx.ShapeType.roundRect, { x: 6.3, y: 0.9, w: 3.4, h: 4.25, fill: { color: T.bgAlt }, rectRadius: 0.1, line: { color: T.border, width: 1 } });
    slide.addText("CONCEPTUAL DIAGRAM", { x: 6.5, y: 1.0, w: 3, h: 0.3, fontSize: 8, color: dayInfo.color, fontFace: "Arial", bold: true });

    // Build visual diagram from key points
    const diagramItems = concept.keyPoints.slice(0, 5);
    diagramItems.forEach((item, di) => {
      const boxY = 1.5 + di * 0.65;
      const boxColor = di === 0 ? dayInfo.color : di === 1 ? T.accent : di === 2 ? T.primary : di === 3 ? T.gold : T.emerald;
      slide.addShape(pptx.ShapeType.roundRect, { x: 6.5, y: boxY, w: 3.0, h: 0.45, fill: { color: boxColor }, rectRadius: 0.05 });
      slide.addText(item.length > 40 ? item.substring(0, 38) + "…" : item, { x: 6.6, y: boxY, w: 2.8, h: 0.45, fontSize: 8, color: T.bg, fontFace: "Arial", bold: true, valign: "middle" });
      // Connector arrows between boxes
      if (di < diagramItems.length - 1) {
        slide.addText("↓", { x: 7.7, y: boxY + 0.4, w: 0.5, h: 0.25, fontSize: 12, color: T.muted, fontFace: "Arial", align: "center" });
      }
    });

    // AstraNova scenario (bottom)
    slide.addShape(pptx.ShapeType.roundRect, { x: 0.3, y: 5.3, w: 9.4, h: 1.2, fill: { color: T.bgAlt }, rectRadius: 0.08, line: { color: T.primary, width: 0.8 } });
    slide.addText("ASTRANOVA SCENARIO", { x: 0.5, y: 5.35, w: 2.5, h: 0.25, fontSize: 7, color: T.primary, fontFace: "Arial", bold: true });
    slide.addText(concept.realWorldExample, { x: 0.5, y: 5.6, w: 9, h: 0.8, fontSize: 8.5, color: T.white, fontFace: "Arial", lineSpacingMultiple: 1.2 });

    addFooter(slide, concept.title, T, branded);
    addSlideNumber(slide, slideNum, TOTAL, T);
  });

  // ════════════════════════════════════════════════
  // SLIDE 15: Lab Walkthrough
  // ════════════════════════════════════════════════
  const s15 = pptx.addSlide();
  addBackground(s15, T);
  s15.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: T.emerald } });
  s15.addText(`LAB WALKTHROUGH — ${dayInfo.zone}`, { x: 0.5, y: 0.3, w: 9, h: 0.5, fontSize: 20, color: T.emerald, fontFace: "Arial", bold: true });
  s15.addText("Hands-on labs for every concept — AstraNova Enterprise Simulation", { x: 0.5, y: 0.85, w: 9, h: 0.3, fontSize: 10, color: T.muted, fontFace: "Arial", italic: true });

  // 2-column lab listing (6 per column)
  concepts.forEach((concept, ci) => {
    const col = ci < 6 ? 0 : 1;
    const row = ci < 6 ? ci : ci - 6;
    const xBase = col === 0 ? 0.3 : 5.15;
    const yBase = 1.3 + row * 0.9;

    slide_addLabEntry(s15, pptx, xBase, yBase, ci + 1, concept, T, dayInfo.color);
  });

  addFooter(s15, `Day ${dayNumber}: Lab Walkthrough`, T, branded);
  addSlideNumber(s15, 15, TOTAL, T);

  // ════════════════════════════════════════════════
  // SLIDE 16: Quiz Questions
  // ════════════════════════════════════════════════
  const s16 = pptx.addSlide();
  addBackground(s16, T);
  s16.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: T.gold } });
  s16.addText("ASSESSMENT — QUIZ QUESTIONS", { x: 0.5, y: 0.3, w: 9, h: 0.5, fontSize: 20, color: T.white, fontFace: "Arial", bold: true });
  s16.addText(`${concepts.length * 2} questions covering all ${concepts.length} concepts`, { x: 0.5, y: 0.85, w: 9, h: 0.25, fontSize: 10, color: T.muted, fontFace: "Arial" });

  // Compact quiz: 2 columns, first question from each concept
  concepts.forEach((concept, ci) => {
    const col = ci < 6 ? 0 : 1;
    const row = ci < 6 ? ci : ci - 6;
    const xBase = col === 0 ? 0.3 : 5.15;
    const yBase = 1.25 + row * 0.9;
    const q = concept.quiz[0];

    s16.addText(`Q${ci + 1}.`, { x: xBase, y: yBase, w: 0.35, h: 0.25, fontSize: 9, color: T.gold, fontFace: "Arial", bold: true });
    s16.addText(q.question, { x: xBase + 0.35, y: yBase, w: 4.2, h: 0.25, fontSize: 8.5, color: T.white, fontFace: "Arial", bold: true });
    q.options.forEach((opt, oi) => {
      const letter = String.fromCharCode(65 + oi);
      s16.addText(`${letter}) ${opt}`, { x: xBase + 0.4, y: yBase + 0.25 + oi * 0.15, w: 4.1, h: 0.15, fontSize: 7, color: T.muted, fontFace: "Arial" });
    });
  });

  // Answer key footer
  s16.addShape(pptx.ShapeType.roundRect, { x: 0.3, y: 6.6, w: 9.4, h: 0.35, fill: { color: T.bgAlt }, rectRadius: 0.05 });
  const answerKey = concepts.map((c, ci) => `Q${ci + 1}: ${String.fromCharCode(65 + c.quiz[0].correctIndex)}`).join("   ");
  s16.addText(`ANSWER KEY (Instructor):  ${answerKey}`, { x: 0.5, y: 6.62, w: 9, h: 0.3, fontSize: 7, color: T.gold, fontFace: "Arial" });

  addFooter(s16, `Day ${dayNumber}: Assessment`, T, branded);
  addSlideNumber(s16, 16, TOTAL, T);

  // ════════════════════════════════════════════════
  // SLIDE 17: Summary & Key Takeaways
  // ════════════════════════════════════════════════
  const s17 = pptx.addSlide();
  addBackground(s17, T);
  s17.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  s17.addText("SUMMARY & KEY TAKEAWAYS", { x: 0.5, y: 0.3, w: 9, h: 0.5, fontSize: 22, color: T.white, fontFace: "Arial", bold: true });
  s17.addText(`Day ${dayNumber}: ${dayInfo.label}`, { x: 0.5, y: 0.85, w: 9, h: 0.3, fontSize: 12, color: dayInfo.color, fontFace: "Arial" });

  // 2-column concept summary
  concepts.forEach((concept, ci) => {
    const col = ci < 6 ? 0 : 1;
    const row = ci < 6 ? ci : ci - 6;
    const xBase = col === 0 ? 0.3 : 5.15;
    const yBase = 1.3 + row * 0.85;

    slide_addSummaryEntry(s17, pptx, xBase, yBase, ci + 1, concept, T, dayInfo.color);
  });

  // Closing statement
  if (branded) {
    s17.addShape(pptx.ShapeType.roundRect, { x: 0.3, y: 6.5, w: 9.4, h: 0.45, fill: { color: T.bgAlt }, rectRadius: 0.06 });
    s17.addText("SHADOWXLAB  ·  Designed & Orchestrated by Naveen Kumar Yadav Loya  ·  support@shadowxlab.com", { x: 0.5, y: 6.52, w: 9, h: 0.4, fontSize: 8, color: T.accent, fontFace: "Arial", align: "center", valign: "middle" });
  }

  addFooter(s17, `Day ${dayNumber}: Summary`, T, branded);
  addSlideNumber(s17, 17, TOTAL, T);

  return pptx;
}

// Helper: Lab entry for slide 15
function slide_addLabEntry(
  slide: PptxGenJS.Slide, pptx: PptxGenJS, x: number, y: number,
  num: number, concept: ConceptContent, T: typeof BRAND, dayColor: string
) {
  slide.addShape(pptx.ShapeType.roundRect, { x, y, w: 4.55, h: 0.75, fill: { color: T.bgAlt }, rectRadius: 0.06, line: { color: T.border, width: 0.5 } });
  // Number badge
  slide.addShape(pptx.ShapeType.ellipse, { x: x + 0.1, y: y + 0.15, w: 0.35, h: 0.35, fill: { color: T.emerald } });
  slide.addText(`${num}`, { x: x + 0.1, y: y + 0.15, w: 0.35, h: 0.35, fontSize: 9, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
  // Lab title + tools
  slide.addText(concept.project.title, { x: x + 0.55, y: y + 0.05, w: 3.8, h: 0.3, fontSize: 8.5, color: T.white, fontFace: "Arial", bold: true });
  slide.addText(concept.project.tools.join(" · "), { x: x + 0.55, y: y + 0.35, w: 3.8, h: 0.25, fontSize: 7, color: T.accent, fontFace: "Arial" });
  slide.addText(`${concept.project.steps.length} steps`, { x: x + 0.55, y: y + 0.55, w: 1.5, h: 0.2, fontSize: 6.5, color: T.muted, fontFace: "Arial" });
}

// Helper: Summary entry for slide 17
function slide_addSummaryEntry(
  slide: PptxGenJS.Slide, pptx: PptxGenJS, x: number, y: number,
  num: number, concept: ConceptContent, T: typeof BRAND, dayColor: string
) {
  // Accent bar
  slide.addShape(pptx.ShapeType.roundRect, { x, y, w: 0.06, h: 0.7, fill: { color: dayColor }, rectRadius: 0.03 });
  slide.addText(`${num}. ${concept.title}`, { x: x + 0.15, y, w: 4.3, h: 0.3, fontSize: 9, color: T.white, fontFace: "Arial", bold: true });
  slide.addText(concept.definition.split('.')[0] + '.', { x: x + 0.15, y: y + 0.3, w: 4.3, h: 0.4, fontSize: 7.5, color: T.muted, fontFace: "Arial", lineSpacingMultiple: 1.1 });
}

// ═══════════════════════════════════════════════════════════
// Download helpers
// ═══════════════════════════════════════════════════════════
export async function downloadConceptPPT(concept: ConceptContent, opts: PPTOptions = {}) {
  const pptx = generateConceptPPT(concept, opts);
  const branded = opts.branded !== false;
  const prefix = branded ? "ShadowXLab" : "CyberFoundation";
  const fileName = `${prefix}_Day${concept.day}_${concept.title.replace(/[^a-zA-Z0-9]/g, "_")}`;
  await pptx.writeFile({ fileName });
}

export async function downloadDayPPT(concepts: ConceptContent[], dayNumber: number, opts: PPTOptions = {}) {
  const pptx = generateDayModulePPT(concepts, dayNumber, opts);
  const branded = opts.branded !== false;
  const dayInfo = DAY_COLORS[dayNumber] || { color: "", label: `Day ${dayNumber}`, zone: "", zoneVlan: "" };
  const prefix = branded ? "ShadowXLab" : "CyberFoundation";
  const fileName = `${prefix}_Module${dayNumber}_${dayInfo.label.replace(/\s+/g, "_")}`;
  await pptx.writeFile({ fileName });
}
