// Elite PowerPoint Generator for University Program Concepts
// Uses pptxgenjs to produce branded, professional slide decks
import PptxGenJS from "pptxgenjs";
import type { ConceptContent } from "@/data/universityProgramContent";

const BRAND = {
  bg: "0B1120",         // Dark SOC background
  bgAlt: "111B2E",      // Slightly lighter panel
  primary: "3B82F6",    // Blue accent
  accent: "06B6D4",     // Cyan accent
  gold: "F59E0B",       // Gold accent
  rose: "F43F5E",       // Rose for security insight
  emerald: "10B981",    // Green for labs
  white: "F8FAFC",
  muted: "94A3B8",
  border: "1E293B",
};

const DAY_COLORS: Record<number, { color: string; label: string }> = {
  1: { color: "2DD4BF", label: "Digital & System Foundations" },
  2: { color: "38BDF8", label: "System Internals & Control" },
  3: { color: "3B82F6", label: "Networking & Connectivity" },
  4: { color: "60A5FA", label: "Identity & Access Management" },
  5: { color: "FB7185", label: "Threat Awareness" },
  6: { color: "FBBF24", label: "Security Operations" },
};

function addBackground(slide: PptxGenJS.Slide) {
  slide.background = { color: BRAND.bg };
}

function addFooter(slide: PptxGenJS.Slide, conceptTitle: string) {
  slide.addText(
    "© ShadowXLab – Proprietary Training Material  |  Unauthorized reproduction or distribution is prohibited.",
    { x: 0.3, y: 7.0, w: 9.4, h: 0.3, fontSize: 7, color: BRAND.muted, fontFace: "Arial" }
  );
  slide.addText(conceptTitle, {
    x: 0.3, y: 6.7, w: 6, h: 0.25, fontSize: 7, color: BRAND.muted, fontFace: "Arial",
  });
}

function addSlideNumber(slide: PptxGenJS.Slide, num: number, total: number) {
  slide.addText(`${num} / ${total}`, {
    x: 8.7, y: 7.0, w: 1, h: 0.3, fontSize: 8, color: BRAND.muted, fontFace: "Arial", align: "right",
  });
}

export function generateConceptPPT(concept: ConceptContent) {
  const pptx = new PptxGenJS();
  pptx.author = "ShadowXLab";
  pptx.company = "ShadowXLab – Centre for Cybersecurity Excellence";
  pptx.subject = concept.title;
  pptx.title = `${concept.title} – ShadowXLab University Program`;
  pptx.layout = "LAYOUT_16x9";

  const dayInfo = DAY_COLORS[concept.day] || { color: BRAND.primary, label: "" };
  const TOTAL_SLIDES = 14;

  // ════════════════════════════════════════════════
  // SLIDE 1: Cover
  // ════════════════════════════════════════════════
  const s1 = pptx.addSlide();
  addBackground(s1);
  // Top accent bar
  s1.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  // Title block
  s1.addText("SHADOWXLAB", {
    x: 0.5, y: 1.2, w: 9, h: 0.5, fontSize: 14, color: BRAND.accent, fontFace: "Arial", bold: true, charSpacing: 8,
  });
  s1.addText(concept.title.toUpperCase(), {
    x: 0.5, y: 2.0, w: 9, h: 1.0, fontSize: 36, color: BRAND.white, fontFace: "Arial", bold: true,
  });
  s1.addText(`Day ${concept.day}  ·  ${dayInfo.label}`, {
    x: 0.5, y: 3.2, w: 9, h: 0.4, fontSize: 14, color: dayInfo.color, fontFace: "Arial",
  });
  s1.addText("Industry Oriented Cybersecurity Foundation Program", {
    x: 0.5, y: 3.8, w: 9, h: 0.35, fontSize: 12, color: BRAND.muted, fontFace: "Arial",
  });
  s1.addText("AstraNova Enterprise — Digital Twin Learning Environment", {
    x: 0.5, y: 4.2, w: 9, h: 0.35, fontSize: 11, color: BRAND.muted, fontFace: "Arial", italic: true,
  });
  // Bottom bar
  s1.addShape(pptx.ShapeType.rect, { x: 0, y: 7.0, w: 10, h: 0.06, fill: { color: BRAND.border } });
  s1.addText("Enterprise-inspired simulation training. No vendor affiliation. No placement guarantees.", {
    x: 0.3, y: 7.1, w: 9.4, h: 0.3, fontSize: 7, color: BRAND.muted, fontFace: "Arial",
  });
  addSlideNumber(s1, 1, TOTAL_SLIDES);

  // ════════════════════════════════════════════════
  // SLIDE 2: Learning Objectives
  // ════════════════════════════════════════════════
  const s2 = pptx.addSlide();
  addBackground(s2);
  s2.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  s2.addText("LEARNING OBJECTIVES", {
    x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: BRAND.white, fontFace: "Arial", bold: true,
  });
  s2.addText(`After completing this concept, you will be able to:`, {
    x: 0.5, y: 1.1, w: 9, h: 0.35, fontSize: 12, color: BRAND.muted, fontFace: "Arial",
  });
  const objectives = [
    `Define ${concept.title} and explain its role in enterprise cybersecurity operations`,
    `Apply ${concept.title} knowledge to AstraNova investigation scenarios`,
    `Identify security implications and real-world threat vectors`,
    `Execute hands-on labs and demonstrate practical competency`,
    `Analyze enterprise scenarios using SOC analyst methodology`,
  ];
  objectives.forEach((obj, i) => {
    s2.addText(`${i + 1}.`, { x: 0.5, y: 1.7 + i * 0.7, w: 0.4, h: 0.35, fontSize: 16, color: dayInfo.color, fontFace: "Arial", bold: true });
    s2.addText(obj, { x: 1.0, y: 1.7 + i * 0.7, w: 8.5, h: 0.55, fontSize: 13, color: BRAND.white, fontFace: "Arial" });
  });
  addFooter(s2, concept.title);
  addSlideNumber(s2, 2, TOTAL_SLIDES);

  // ════════════════════════════════════════════════
  // SLIDE 3: Definition
  // ════════════════════════════════════════════════
  const s3 = pptx.addSlide();
  addBackground(s3);
  s3.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  s3.addText("WHAT IS IT?", {
    x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: BRAND.white, fontFace: "Arial", bold: true,
  });
  // Definition card
  s3.addShape(pptx.ShapeType.roundRect, {
    x: 0.5, y: 1.2, w: 9, h: 2.5, fill: { color: BRAND.bgAlt }, rectRadius: 0.1,
    line: { color: BRAND.border, width: 1 },
  });
  s3.addText(concept.definition, {
    x: 0.8, y: 1.4, w: 8.4, h: 2.1, fontSize: 15, color: BRAND.white, fontFace: "Arial", lineSpacingMultiple: 1.4,
  });
  // Why it matters
  s3.addText("WHY IT MATTERS", {
    x: 0.5, y: 4.2, w: 9, h: 0.4, fontSize: 14, color: BRAND.gold, fontFace: "Arial", bold: true,
  });
  s3.addShape(pptx.ShapeType.roundRect, {
    x: 0.5, y: 4.7, w: 9, h: 1.5, fill: { color: BRAND.bgAlt }, rectRadius: 0.1,
    line: { color: "2D3748", width: 1 },
  });
  s3.addText(concept.whyItMatters, {
    x: 0.8, y: 4.9, w: 8.4, h: 1.1, fontSize: 13, color: BRAND.white, fontFace: "Arial", lineSpacingMultiple: 1.3,
  });
  addFooter(s3, concept.title);
  addSlideNumber(s3, 3, TOTAL_SLIDES);

  // ════════════════════════════════════════════════
  // SLIDE 4: Key Points (5 bullets)
  // ════════════════════════════════════════════════
  const s4 = pptx.addSlide();
  addBackground(s4);
  s4.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  s4.addText("KEY OBSERVATIONS", {
    x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: BRAND.white, fontFace: "Arial", bold: true,
  });
  concept.keyPoints.forEach((kp, i) => {
    const yPos = 1.3 + i * 1.05;
    // Numbered circle
    s4.addShape(pptx.ShapeType.ellipse, {
      x: 0.5, y: yPos, w: 0.4, h: 0.4, fill: { color: dayInfo.color },
    });
    s4.addText(`${i + 1}`, {
      x: 0.5, y: yPos, w: 0.4, h: 0.4, fontSize: 12, color: BRAND.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle",
    });
    s4.addText(kp, {
      x: 1.1, y: yPos, w: 8.4, h: 0.45, fontSize: 13, color: BRAND.white, fontFace: "Arial",
    });
  });
  addFooter(s4, concept.title);
  addSlideNumber(s4, 4, TOTAL_SLIDES);

  // ════════════════════════════════════════════════
  // SLIDE 5: AstraNova Enterprise Scenario
  // ════════════════════════════════════════════════
  const s5 = pptx.addSlide();
  addBackground(s5);
  s5.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: BRAND.primary } });
  s5.addText("ASTRANOVA ENTERPRISE SCENARIO", {
    x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: BRAND.white, fontFace: "Arial", bold: true,
  });
  s5.addText("Real-world operational context from AstraNova's 1,200-employee hybrid-cloud enterprise", {
    x: 0.5, y: 1.0, w: 9, h: 0.35, fontSize: 11, color: BRAND.muted, fontFace: "Arial", italic: true,
  });
  s5.addShape(pptx.ShapeType.roundRect, {
    x: 0.5, y: 1.6, w: 9, h: 3.5, fill: { color: BRAND.bgAlt }, rectRadius: 0.1,
    line: { color: BRAND.primary, width: 1.5 },
  });
  s5.addText(concept.realWorldExample, {
    x: 0.8, y: 1.8, w: 8.4, h: 3.1, fontSize: 14, color: BRAND.white, fontFace: "Arial", lineSpacingMultiple: 1.5,
  });
  // Discussion prompt
  s5.addShape(pptx.ShapeType.roundRect, {
    x: 0.5, y: 5.5, w: 9, h: 0.8, fill: { color: "1A1A2E" }, rectRadius: 0.1,
  });
  s5.addText("💬  DISCUSSION: What would you do differently as a SOC analyst in this scenario?", {
    x: 0.8, y: 5.6, w: 8.4, h: 0.6, fontSize: 12, color: BRAND.gold, fontFace: "Arial", italic: true,
  });
  addFooter(s5, concept.title);
  addSlideNumber(s5, 5, TOTAL_SLIDES);

  // ════════════════════════════════════════════════
  // SLIDE 6: Security Insight
  // ════════════════════════════════════════════════
  const s6 = pptx.addSlide();
  addBackground(s6);
  s6.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: BRAND.rose } });
  s6.addText("⚡ SECURITY INSIGHT", {
    x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: BRAND.rose, fontFace: "Arial", bold: true,
  });
  s6.addText("Critical security relevance for SOC operations", {
    x: 0.5, y: 1.0, w: 9, h: 0.35, fontSize: 11, color: BRAND.muted, fontFace: "Arial",
  });
  s6.addShape(pptx.ShapeType.roundRect, {
    x: 0.5, y: 1.6, w: 9, h: 3.0, fill: { color: "1C1017" }, rectRadius: 0.1,
    line: { color: BRAND.rose, width: 1.5 },
  });
  s6.addText(concept.securityRelevance, {
    x: 0.8, y: 1.8, w: 8.4, h: 2.6, fontSize: 15, color: BRAND.white, fontFace: "Arial", lineSpacingMultiple: 1.5,
  });
  addFooter(s6, concept.title);
  addSlideNumber(s6, 6, TOTAL_SLIDES);

  // ════════════════════════════════════════════════
  // SLIDE 7: 5W1H Analysis
  // ════════════════════════════════════════════════
  const s7 = pptx.addSlide();
  addBackground(s7);
  s7.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: BRAND.accent } });
  s7.addText("5W1H ANALYSIS", {
    x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: BRAND.white, fontFace: "Arial", bold: true,
  });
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
    s7.addShape(pptx.ShapeType.roundRect, {
      x: 0.5, y: yPos, w: 1.0, h: 0.35, fill: { color: dayInfo.color }, rectRadius: 0.05,
    });
    s7.addText(item.q, {
      x: 0.5, y: yPos, w: 1.0, h: 0.35, fontSize: 9, color: BRAND.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle",
    });
    s7.addText(item.a, {
      x: 1.7, y: yPos, w: 7.8, h: 0.7, fontSize: 11, color: BRAND.white, fontFace: "Arial", lineSpacingMultiple: 1.2,
    });
  });
  addFooter(s7, concept.title);
  addSlideNumber(s7, 7, TOTAL_SLIDES);

  // ════════════════════════════════════════════════
  // SLIDE 8: Hands-On Lab Overview
  // ════════════════════════════════════════════════
  const s8 = pptx.addSlide();
  addBackground(s8);
  s8.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: BRAND.emerald } });
  s8.addText("🧪 HANDS-ON LAB", {
    x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: BRAND.emerald, fontFace: "Arial", bold: true,
  });
  s8.addText(concept.project.title, {
    x: 0.5, y: 1.0, w: 9, h: 0.4, fontSize: 16, color: BRAND.white, fontFace: "Arial", bold: true,
  });
  s8.addText(concept.project.description, {
    x: 0.5, y: 1.5, w: 9, h: 0.5, fontSize: 12, color: BRAND.muted, fontFace: "Arial", italic: true,
  });
  // Tools
  s8.addText(`Tools: ${concept.project.tools.join("  ·  ")}`, {
    x: 0.5, y: 2.1, w: 9, h: 0.35, fontSize: 10, color: BRAND.accent, fontFace: "Arial",
  });
  addFooter(s8, concept.title);
  addSlideNumber(s8, 8, TOTAL_SLIDES);

  // ════════════════════════════════════════════════
  // SLIDE 9: Lab Steps
  // ════════════════════════════════════════════════
  const s9 = pptx.addSlide();
  addBackground(s9);
  s9.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: BRAND.emerald } });
  s9.addText("LAB PROCEDURE", {
    x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: BRAND.white, fontFace: "Arial", bold: true,
  });
  concept.project.steps.forEach((step, i) => {
    const yPos = 1.2 + i * 0.95;
    s9.addText(`STEP ${i + 1}`, {
      x: 0.5, y: yPos, w: 0.9, h: 0.3, fontSize: 9, color: BRAND.emerald, fontFace: "Arial", bold: true,
    });
    s9.addText(step, {
      x: 1.5, y: yPos, w: 8, h: 0.6, fontSize: 13, color: BRAND.white, fontFace: "Arial",
    });
    // Separator line
    if (i < concept.project.steps.length - 1) {
      s9.addShape(pptx.ShapeType.line, {
        x: 0.5, y: yPos + 0.7, w: 9, h: 0, line: { color: BRAND.border, width: 0.5 },
      });
    }
  });
  // Expected outcome
  s9.addShape(pptx.ShapeType.roundRect, {
    x: 0.5, y: 6.0, w: 9, h: 0.7, fill: { color: "0D2818" }, rectRadius: 0.08,
    line: { color: BRAND.emerald, width: 1 },
  });
  s9.addText(`✓ Expected Outcome: ${concept.project.expectedOutcome}`, {
    x: 0.8, y: 6.1, w: 8.4, h: 0.5, fontSize: 11, color: BRAND.emerald, fontFace: "Arial",
  });
  addFooter(s9, concept.title);
  addSlideNumber(s9, 9, TOTAL_SLIDES);

  // ════════════════════════════════════════════════
  // SLIDE 10: Quiz Questions
  // ════════════════════════════════════════════════
  const s10 = pptx.addSlide();
  addBackground(s10);
  s10.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: BRAND.gold } });
  s10.addText("🧠 ASSESSMENT QUESTIONS", {
    x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: BRAND.white, fontFace: "Arial", bold: true,
  });
  concept.quiz.forEach((q, qi) => {
    const baseY = 1.3 + qi * 2.8;
    s10.addText(`Q${qi + 1}. ${q.question}`, {
      x: 0.5, y: baseY, w: 9, h: 0.5, fontSize: 14, color: BRAND.white, fontFace: "Arial", bold: true,
    });
    q.options.forEach((opt, oi) => {
      const optY = baseY + 0.6 + oi * 0.45;
      const letter = String.fromCharCode(65 + oi);
      s10.addText(`${letter})  ${opt}`, {
        x: 1.0, y: optY, w: 8.5, h: 0.35, fontSize: 12, color: BRAND.muted, fontFace: "Arial",
      });
    });
  });
  addFooter(s10, concept.title);
  addSlideNumber(s10, 10, TOTAL_SLIDES);

  // ════════════════════════════════════════════════
  // SLIDE 11: Quiz Answers
  // ════════════════════════════════════════════════
  const s11 = pptx.addSlide();
  addBackground(s11);
  s11.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: BRAND.gold } });
  s11.addText("ANSWER KEY  (Instructor Only)", {
    x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: BRAND.gold, fontFace: "Arial", bold: true,
  });
  concept.quiz.forEach((q, qi) => {
    const baseY = 1.5 + qi * 2.5;
    s11.addText(`Q${qi + 1}. ${q.question}`, {
      x: 0.5, y: baseY, w: 9, h: 0.4, fontSize: 13, color: BRAND.white, fontFace: "Arial",
    });
    const correctLetter = String.fromCharCode(65 + q.correctIndex);
    s11.addText(`✓  ${correctLetter}) ${q.options[q.correctIndex]}`, {
      x: 1.0, y: baseY + 0.5, w: 8.5, h: 0.4, fontSize: 14, color: BRAND.emerald, fontFace: "Arial", bold: true,
    });
  });
  addFooter(s11, concept.title);
  addSlideNumber(s11, 11, TOTAL_SLIDES);

  // ════════════════════════════════════════════════
  // SLIDE 12: Operational Relevance Matrix
  // ════════════════════════════════════════════════
  const s12 = pptx.addSlide();
  addBackground(s12);
  s12.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  s12.addText("OPERATIONAL RELEVANCE", {
    x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: BRAND.white, fontFace: "Arial", bold: true,
  });

  const rows: [string, string][] = [
    ["SOC L1 (Alert Triage)", `Uses ${concept.title} knowledge to classify and escalate alerts`],
    ["SOC L2 (Investigation)", `Applies ${concept.title} in deep-dive investigation workflows`],
    ["SOC L3 (Threat Hunt)", `Leverages ${concept.title} for proactive threat hunting`],
    ["IR Team", `Critical for incident containment and forensic evidence collection`],
    ["GRC Analyst", `Maps ${concept.title} to compliance frameworks and governance policies`],
  ];
  // Table header
  s12.addShape(pptx.ShapeType.rect, { x: 0.5, y: 1.2, w: 9, h: 0.45, fill: { color: BRAND.bgAlt } });
  s12.addText("ROLE", { x: 0.6, y: 1.25, w: 2.5, h: 0.35, fontSize: 10, color: dayInfo.color, fontFace: "Arial", bold: true });
  s12.addText("APPLICATION", { x: 3.2, y: 1.25, w: 6.2, h: 0.35, fontSize: 10, color: dayInfo.color, fontFace: "Arial", bold: true });

  rows.forEach(([role, app], i) => {
    const y = 1.75 + i * 0.9;
    s12.addShape(pptx.ShapeType.rect, { x: 0.5, y, w: 9, h: 0.45, fill: { color: i % 2 === 0 ? BRAND.bgAlt : BRAND.bg } });
    s12.addText(role, { x: 0.6, y, w: 2.5, h: 0.45, fontSize: 10, color: BRAND.accent, fontFace: "Arial", bold: true, valign: "middle" });
    s12.addText(app, { x: 3.2, y, w: 6.2, h: 0.45, fontSize: 10, color: BRAND.white, fontFace: "Arial", valign: "middle" });
  });
  addFooter(s12, concept.title);
  addSlideNumber(s12, 12, TOTAL_SLIDES);

  // ════════════════════════════════════════════════
  // SLIDE 13: Summary & Key Takeaways
  // ════════════════════════════════════════════════
  const s13 = pptx.addSlide();
  addBackground(s13);
  s13.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  s13.addText("SUMMARY & KEY TAKEAWAYS", {
    x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 22, color: BRAND.white, fontFace: "Arial", bold: true,
  });
  const takeaways = [
    concept.definition.split('.')[0] + '.',
    concept.whyItMatters,
    concept.securityRelevance,
    `Hands-on lab: ${concept.project.title}`,
    `Key tools: ${concept.project.tools.join(', ')}`,
  ];
  takeaways.forEach((t, i) => {
    const yPos = 1.3 + i * 1.05;
    s13.addShape(pptx.ShapeType.roundRect, {
      x: 0.5, y: yPos, w: 0.06, h: 0.6, fill: { color: dayInfo.color }, rectRadius: 0.03,
    });
    s13.addText(t, {
      x: 0.8, y: yPos, w: 8.7, h: 0.7, fontSize: 12, color: BRAND.white, fontFace: "Arial", lineSpacingMultiple: 1.3,
    });
  });
  addFooter(s13, concept.title);
  addSlideNumber(s13, 13, TOTAL_SLIDES);

  // ════════════════════════════════════════════════
  // SLIDE 14: Closing
  // ════════════════════════════════════════════════
  const s14 = pptx.addSlide();
  addBackground(s14);
  s14.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  s14.addText("SHADOWXLAB", {
    x: 0.5, y: 2.0, w: 9, h: 0.5, fontSize: 14, color: BRAND.accent, fontFace: "Arial", bold: true, charSpacing: 8, align: "center",
  });
  s14.addText("Centre for Cybersecurity Excellence", {
    x: 0.5, y: 2.6, w: 9, h: 0.4, fontSize: 18, color: BRAND.white, fontFace: "Arial", align: "center",
  });
  s14.addText("Designed & Orchestrated by Naveen Kumar Yadav Loya", {
    x: 0.5, y: 3.3, w: 9, h: 0.35, fontSize: 11, color: BRAND.muted, fontFace: "Arial", align: "center",
  });
  s14.addText("support@shadowxlab.com", {
    x: 0.5, y: 3.8, w: 9, h: 0.3, fontSize: 11, color: BRAND.accent, fontFace: "Arial", align: "center",
  });
  s14.addShape(pptx.ShapeType.rect, { x: 3.5, y: 4.4, w: 3, h: 0.04, fill: { color: BRAND.border } });
  s14.addText("Enterprise-inspired simulation training.\nNo vendor affiliation. No placement guarantees.", {
    x: 0.5, y: 4.8, w: 9, h: 0.6, fontSize: 9, color: BRAND.muted, fontFace: "Arial", align: "center", lineSpacingMultiple: 1.5,
  });
  addSlideNumber(s14, 14, TOTAL_SLIDES);

  return pptx;
}

export async function downloadConceptPPT(concept: ConceptContent) {
  const pptx = generateConceptPPT(concept);
  const fileName = `ShadowXLab_Day${concept.day}_${concept.title.replace(/[^a-zA-Z0-9]/g, "_")}`;
  await pptx.writeFile({ fileName });
}

export async function downloadDayPPT(concepts: ConceptContent[], dayNumber: number) {
  const dayInfo = DAY_COLORS[dayNumber] || { color: BRAND.primary, label: `Day ${dayNumber}` };
  const pptx = new PptxGenJS();
  pptx.author = "ShadowXLab";
  pptx.company = "ShadowXLab – Centre for Cybersecurity Excellence";
  pptx.title = `Day ${dayNumber}: ${dayInfo.label} – ShadowXLab University Program`;
  pptx.layout = "LAYOUT_16x9";

  // Day cover slide
  const cover = pptx.addSlide();
  addBackground(cover);
  cover.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
  cover.addText("SHADOWXLAB UNIVERSITY PROGRAM", {
    x: 0.5, y: 1.5, w: 9, h: 0.5, fontSize: 14, color: BRAND.accent, fontFace: "Arial", bold: true, charSpacing: 6,
  });
  cover.addText(`DAY ${dayNumber}`, {
    x: 0.5, y: 2.3, w: 9, h: 0.8, fontSize: 42, color: BRAND.white, fontFace: "Arial", bold: true,
  });
  cover.addText(dayInfo.label.toUpperCase(), {
    x: 0.5, y: 3.2, w: 9, h: 0.5, fontSize: 20, color: dayInfo.color, fontFace: "Arial", bold: true,
  });
  cover.addText(`${concepts.length} Concepts  ·  12 Labs  ·  AstraNova Enterprise`, {
    x: 0.5, y: 4.0, w: 9, h: 0.4, fontSize: 13, color: BRAND.muted, fontFace: "Arial",
  });
  cover.addText("© ShadowXLab – Proprietary Training Material", {
    x: 0.3, y: 7.0, w: 9.4, h: 0.3, fontSize: 7, color: BRAND.muted, fontFace: "Arial",
  });

  // Generate slides for each concept (simplified — 4 slides per concept for day bundle)
  concepts.forEach((concept) => {
    const fullPptx = generateConceptPPT(concept);
    // We can't merge, so we'll build inline
    // For day bundle, just re-create the key slides
  });

  // Actually, let's build per-concept key slides inline
  concepts.forEach((concept, ci) => {
    // Divider slide
    const divider = pptx.addSlide();
    addBackground(divider);
    divider.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
    divider.addText(`CONCEPT ${ci + 1} / ${concepts.length}`, {
      x: 0.5, y: 2.5, w: 9, h: 0.4, fontSize: 12, color: BRAND.muted, fontFace: "Arial", align: "center",
    });
    divider.addText(concept.title.toUpperCase(), {
      x: 0.5, y: 3.0, w: 9, h: 0.8, fontSize: 32, color: BRAND.white, fontFace: "Arial", bold: true, align: "center",
    });

    // Definition slide
    const def = pptx.addSlide();
    addBackground(def);
    def.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
    def.addText(concept.title.toUpperCase(), { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 20, color: BRAND.white, fontFace: "Arial", bold: true });
    def.addShape(pptx.ShapeType.roundRect, { x: 0.5, y: 1.2, w: 9, h: 2.2, fill: { color: BRAND.bgAlt }, rectRadius: 0.1 });
    def.addText(concept.definition, { x: 0.8, y: 1.4, w: 8.4, h: 1.8, fontSize: 13, color: BRAND.white, fontFace: "Arial", lineSpacingMultiple: 1.4 });
    def.addText("WHY IT MATTERS", { x: 0.5, y: 3.8, w: 9, h: 0.35, fontSize: 12, color: BRAND.gold, fontFace: "Arial", bold: true });
    def.addText(concept.whyItMatters, { x: 0.5, y: 4.3, w: 9, h: 1.0, fontSize: 12, color: BRAND.white, fontFace: "Arial", lineSpacingMultiple: 1.3 });
    def.addText(`⚡ ${concept.securityRelevance}`, { x: 0.5, y: 5.6, w: 9, h: 0.8, fontSize: 11, color: BRAND.rose, fontFace: "Arial", italic: true });
    addFooter(def, concept.title);

    // Key Points slide
    const kp = pptx.addSlide();
    addBackground(kp);
    kp.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: dayInfo.color } });
    kp.addText(`${concept.title} — KEY POINTS`, { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 18, color: BRAND.white, fontFace: "Arial", bold: true });
    concept.keyPoints.forEach((p, i) => {
      kp.addText(`${i + 1}.  ${p}`, { x: 0.5, y: 1.2 + i * 0.95, w: 9, h: 0.55, fontSize: 12, color: BRAND.white, fontFace: "Arial" });
    });
    addFooter(kp, concept.title);

    // Lab + Quiz slide
    const lq = pptx.addSlide();
    addBackground(lq);
    lq.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: BRAND.emerald } });
    lq.addText(`LAB: ${concept.project.title}`, { x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 16, color: BRAND.emerald, fontFace: "Arial", bold: true });
    concept.project.steps.forEach((s, i) => {
      lq.addText(`${i + 1}. ${s}`, { x: 0.5, y: 1.1 + i * 0.55, w: 9, h: 0.45, fontSize: 11, color: BRAND.white, fontFace: "Arial" });
    });
    lq.addText(`Tools: ${concept.project.tools.join(" · ")}`, { x: 0.5, y: 4.0, w: 9, h: 0.3, fontSize: 10, color: BRAND.accent, fontFace: "Arial" });
    // Quiz
    concept.quiz.forEach((q, qi) => {
      lq.addText(`Q${qi + 1}. ${q.question}`, { x: 0.5, y: 4.8 + qi * 1.0, w: 9, h: 0.35, fontSize: 11, color: BRAND.gold, fontFace: "Arial", bold: true });
      q.options.forEach((o, oi) => {
        lq.addText(`${String.fromCharCode(65 + oi)}) ${o}`, { x: 1.0, y: 5.2 + qi * 1.0 + oi * 0.3, w: 8.5, h: 0.25, fontSize: 10, color: BRAND.muted, fontFace: "Arial" });
      });
    });
    addFooter(lq, concept.title);
  });

  // Closing
  const closing = pptx.addSlide();
  addBackground(closing);
  closing.addText("SHADOWXLAB", { x: 0.5, y: 2.5, w: 9, h: 0.5, fontSize: 14, color: BRAND.accent, fontFace: "Arial", bold: true, charSpacing: 8, align: "center" });
  closing.addText(`Day ${dayNumber} Complete`, { x: 0.5, y: 3.2, w: 9, h: 0.5, fontSize: 24, color: BRAND.white, fontFace: "Arial", align: "center" });
  closing.addText("Designed & Orchestrated by Naveen Kumar Yadav Loya", { x: 0.5, y: 4.0, w: 9, h: 0.3, fontSize: 11, color: BRAND.muted, fontFace: "Arial", align: "center" });
  closing.addText("© ShadowXLab – Proprietary Training Material", { x: 0.3, y: 7.0, w: 9.4, h: 0.3, fontSize: 7, color: BRAND.muted, fontFace: "Arial" });

  const fileName = `ShadowXLab_Day${dayNumber}_${dayInfo.label.replace(/\s+/g, "_")}_Complete`;
  await pptx.writeFile({ fileName });
}
