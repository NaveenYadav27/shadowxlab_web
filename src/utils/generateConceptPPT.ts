// Academic PowerPoint Generator for University Cybersecurity Program
// Produces clean, instructor-ready slide decks with structured teaching format
import PptxGenJS from "pptxgenjs";
import type { ConceptContent } from "@/data/universityProgramContent";
import { socGlossary, type GlossaryEntry } from "@/data/socGlossary";

// ═══════════════════════════════════════════════════════════
// Theme definitions
// ═══════════════════════════════════════════════════════════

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

type Theme = typeof BRAND;

// ═══════════════════════════════════════════════════════════
// Utility: Text processing for academic slides
// ═══════════════════════════════════════════════════════════

/** Convert a paragraph into short bullet points (max 10 words each) */
function toBullets(text: string, maxBullets = 6): string[] {
  // Split on sentences
  const sentences = text
    .replace(/\.\s+/g, ".|")
    .split("|")
    .map(s => s.trim())
    .filter(s => s.length > 3);

  const bullets: string[] = [];
  for (const sentence of sentences) {
    if (bullets.length >= maxBullets) break;
    // Trim to ~10 words
    const words = sentence.replace(/\.$/, "").split(/\s+/);
    if (words.length <= 10) {
      bullets.push(words.join(" "));
    } else {
      bullets.push(words.slice(0, 10).join(" ") + "…");
    }
  }
  return bullets;
}

/** Extract key technical terms from text that match the glossary */
function extractGlossaryTerms(concept: ConceptContent, count = 10): { term: string; definition: string }[] {
  const allText = [
    concept.definition,
    concept.whyItMatters,
    concept.securityRelevance,
    concept.realWorldExample,
    ...concept.keyPoints,
  ].join(" ").toLowerCase();

  const found: { term: string; definition: string }[] = [];
  const glossaryKeys = Object.keys(socGlossary);

  for (const key of glossaryKeys) {
    if (found.length >= count) break;
    if (allText.includes(key)) {
      const entry = socGlossary[key];
      found.push({
        term: entry.term,
        definition: entry.definition.split(".")[0] + ".",
      });
    }
  }

  // If not enough from glossary, generate from key points
  if (found.length < 6) {
    const conceptTerms = extractTermsFromKeyPoints(concept);
    for (const ct of conceptTerms) {
      if (found.length >= count) break;
      if (!found.some(f => f.term.toLowerCase() === ct.term.toLowerCase())) {
        found.push(ct);
      }
    }
  }

  return found.slice(0, count);
}

/** Extract terminology from definition and key points */
function extractTermsFromKeyPoints(concept: ConceptContent): { term: string; definition: string }[] {
  const terms: { term: string; definition: string }[] = [];
  // Extract capitalized terms or terms before colons/dashes
  for (const kp of concept.keyPoints) {
    const colonMatch = kp.match(/^([^—–:]+)[—–:]\s*(.+)$/);
    if (colonMatch) {
      const term = colonMatch[1].trim();
      const def = colonMatch[2].trim();
      if (term.length < 40 && term.length > 2) {
        terms.push({ term, definition: def.split(".")[0] + "." });
      }
    }
  }
  return terms;
}

/** Shorten text to N words */
function shortenTo(text: string, maxWords: number): string {
  const words = text.split(/\s+/);
  if (words.length <= maxWords) return text;
  return words.slice(0, maxWords).join(" ") + "…";
}

// ═══════════════════════════════════════════════════════════
// Slide helpers
// ═══════════════════════════════════════════════════════════

function addBg(slide: PptxGenJS.Slide, T: Theme) {
  slide.background = { color: T.bg };
}

function addTopBar(slide: PptxGenJS.Slide, _pptx: PptxGenJS, color: string) {
  slide.addShape("rect" as any, { x: 0, y: 0, w: 10, h: 0.06, fill: { color } });
}

function addSlideNum(slide: PptxGenJS.Slide, num: number, total: number, T: Theme) {
  slide.addText(`${num} / ${total}`, {
    x: 8.7, y: 7.0, w: 1, h: 0.3, fontSize: 10, color: T.muted, fontFace: "Arial", align: "right",
  });
}

function addFooterBar(slide: PptxGenJS.Slide, footerText: string, T: Theme, branded: boolean) {
  if (branded) {
    slide.addText(
      "© ShadowXLab – Proprietary Training Material",
      { x: 0.3, y: 7.1, w: 5, h: 0.2, fontSize: 7, color: T.muted, fontFace: "Arial" }
    );
    slide.addText(footerText, {
      x: 5.3, y: 7.1, w: 3.4, h: 0.2, fontSize: 7, color: T.muted, fontFace: "Arial", align: "right",
    });
  } else {
    slide.addText(footerText, {
      x: 0.3, y: 7.1, w: 9, h: 0.2, fontSize: 7, color: T.muted, fontFace: "Arial",
    });
  }
}

function slideTitle(slide: PptxGenJS.Slide, title: string, T: Theme) {
  slide.addText(title, {
    x: 0.5, y: 0.3, w: 9, h: 0.6, fontSize: 28, color: T.white, fontFace: "Arial", bold: true,
  });
}

function slideSubtitle(slide: PptxGenJS.Slide, text: string, T: Theme) {
  slide.addText(text, {
    x: 0.5, y: 0.9, w: 9, h: 0.35, fontSize: 14, color: T.muted, fontFace: "Arial", italic: true,
  });
}

/** Add numbered bullet list with large readable font */
function addBulletList(
  slide: PptxGenJS.Slide,
  items: string[],
  T: Theme,
  opts: { x?: number; y?: number; w?: number; fontSize?: number; color?: string; spacing?: number; bullet?: string } = {}
) {
  const { x = 0.5, y = 1.5, w = 9, fontSize = 24, color = T.white, spacing = 0.65, bullet = "•" } = opts;
  items.slice(0, 6).forEach((item, i) => {
    const text = shortenTo(item, 10);
    slide.addText(`${bullet}  ${text}`, {
      x, y: y + i * spacing, w, h: 0.5,
      fontSize, color, fontFace: "Arial",
    });
  });
}

// ═══════════════════════════════════════════════════════════
// PER-CONCEPT ACADEMIC DECK — 14 slides
// ═══════════════════════════════════════════════════════════
// S1:  Title Slide
// S2:  Concept Objectives
// S3:  Formal Definition
// S4:  Terminology Breakdown
// S5:  Core Concept Explanation
// S6:  Concept Diagram / Visual
// S7:  Cybersecurity Context
// S8:  Real-World Scenario
// S9:  Practical Activity / Lab
// S10: Lab Procedure
// S11: Assessment Questions
// S12: Role Relevance
// S13: Glossary
// S14: Concept Recap
// ═══════════════════════════════════════════════════════════

export function generateConceptPPT(concept: ConceptContent, opts: PPTOptions = {}) {
  const branded = opts.branded !== false;
  const T = branded ? BRAND : NOBRAND;
  const pptx = new PptxGenJS();
  const programName = branded
    ? "ShadowXLab — Industry Oriented Cybersecurity Foundation Program"
    : "Industry Oriented Cybersecurity Foundation Program";

  pptx.author = branded ? "ShadowXLab" : "Instructor";
  pptx.company = branded ? "ShadowXLab – Centre for Cybersecurity Excellence" : "Cybersecurity Foundation Program";
  pptx.title = `${concept.title} – ${programName}`;
  pptx.subject = concept.title;
  pptx.layout = "LAYOUT_16x9";

  const dayInfo = DAY_COLORS[concept.day] || { color: T.primary, label: "", zone: "", zoneVlan: "" };
  const TOTAL = 14;
  const glossaryTerms = extractGlossaryTerms(concept, 10);
  const footerText = `Module ${concept.day}: ${dayInfo.label}  |  ${concept.title}`;

  // ═══════════════════════════════════════
  // S1: TITLE SLIDE
  // ═══════════════════════════════════════
  const s1 = pptx.addSlide();
  addBg(s1, T);
  addTopBar(s1, pptx, dayInfo.color);
  s1.addShape("rect" as any, { x: 0, y: 7.44, w: 10, h: 0.06, fill: { color: dayInfo.color } });

  if (branded) {
    s1.addText("SHADOWXLAB", {
      x: 0.5, y: 1.0, w: 9, h: 0.5, fontSize: 14, color: T.accent, fontFace: "Arial", bold: true, charSpacing: 8,
    });
  }
  s1.addText(concept.title, {
    x: 0.5, y: 2.0, w: 9, h: 1.2, fontSize: 40, color: T.white, fontFace: "Arial", bold: true,
  });
  s1.addText(`Module ${concept.day}: ${dayInfo.label}`, {
    x: 0.5, y: 3.4, w: 9, h: 0.5, fontSize: 18, color: dayInfo.color, fontFace: "Arial",
  });
  s1.addText(programName, {
    x: 0.5, y: 4.2, w: 9, h: 0.4, fontSize: 14, color: T.muted, fontFace: "Arial",
  });
  addSlideNum(s1, 1, TOTAL, T);
  addFooterBar(s1, "", T, branded);
  // Speaker notes
  s1.addNotes(`Introduce the concept: ${concept.title}.\nThis concept is part of Day ${concept.day}: ${dayInfo.label}.\nSet context using AstraNova enterprise environment.`);

  // ═══════════════════════════════════════
  // S2: CONCEPT OBJECTIVES
  // ═══════════════════════════════════════
  const s2 = pptx.addSlide();
  addBg(s2, T);
  addTopBar(s2, pptx, dayInfo.color);
  slideTitle(s2, "Learning Objectives", T);
  slideSubtitle(s2, "After completing this concept, students will be able to:", T);

  const objectives = [
    `Define ${shortenTo(concept.title, 5)}`,
    "Understand key terminology",
    `Explain the ${shortenTo(concept.title, 4)} mechanism`,
    "Identify cybersecurity implications",
    "Apply the concept in real environments",
  ];
  addBulletList(s2, objectives, T, { y: 1.6, bullet: "✓", color: T.white });
  addSlideNum(s2, 2, TOTAL, T);
  addFooterBar(s2, footerText, T, branded);
  s2.addNotes(`Learning objectives for ${concept.title}.\nEnsure students understand what they will achieve.\nMap objectives to assessment questions at the end.`);

  // ═══════════════════════════════════════
  // S3: FORMAL DEFINITION
  // ═══════════════════════════════════════
  const s3 = pptx.addSlide();
  addBg(s3, T);
  addTopBar(s3, pptx, dayInfo.color);
  slideTitle(s3, "Formal Definition", T);

  // Definition in a styled box — keep it concise on slide
  const defBullets = toBullets(concept.definition, 4);
  s3.addShape("roundRect" as any, {
    x: 0.5, y: 1.4, w: 9, h: defBullets.length * 0.7 + 0.4,
    fill: { color: T.bgAlt }, rectRadius: 0.1, line: { color: dayInfo.color, width: 1.5 },
  });
  defBullets.forEach((b, i) => {
    s3.addText(`•  ${b}`, {
      x: 0.8, y: 1.6 + i * 0.7, w: 8.4, h: 0.55,
      fontSize: 24, color: T.white, fontFace: "Arial",
    });
  });

  // Why it matters — concise
  const whyBullet = shortenTo(concept.whyItMatters, 10);
  s3.addText("Why It Matters", {
    x: 0.5, y: 4.8, w: 9, h: 0.5, fontSize: 20, color: T.gold, fontFace: "Arial", bold: true,
  });
  s3.addText(`•  ${whyBullet}`, {
    x: 0.8, y: 5.4, w: 8.4, h: 0.5, fontSize: 24, color: T.white, fontFace: "Arial",
  });
  addSlideNum(s3, 3, TOTAL, T);
  addFooterBar(s3, footerText, T, branded);
  s3.addNotes(`Full definition:\n${concept.definition}\n\nWhy it matters:\n${concept.whyItMatters}\n\nExpand on each bullet point during lecture.`);

  // ═══════════════════════════════════════
  // S4: TERMINOLOGY BREAKDOWN
  // ═══════════════════════════════════════
  const s4 = pptx.addSlide();
  addBg(s4, T);
  addTopBar(s4, pptx, dayInfo.color);
  slideTitle(s4, "Key Terminology", T);
  slideSubtitle(s4, "Important terms used in this concept", T);

  const termItems = glossaryTerms.slice(0, 6);
  termItems.forEach((t, i) => {
    const yPos = 1.5 + i * 0.85;
    // Term label
    s4.addText(t.term, {
      x: 0.5, y: yPos, w: 2.5, h: 0.5,
      fontSize: 24, color: dayInfo.color, fontFace: "Arial", bold: true,
    });
    // Short definition
    s4.addText(shortenTo(t.definition, 10), {
      x: 3.2, y: yPos, w: 6.3, h: 0.5,
      fontSize: 20, color: T.white, fontFace: "Arial",
    });
    if (i < termItems.length - 1) {
      s4.addShape("line" as any, { x: 0.5, y: yPos + 0.65, w: 9, h: 0, line: { color: T.border, width: 0.5 } });
    }
  });

  addSlideNum(s4, 4, TOTAL, T);
  addFooterBar(s4, footerText, T, branded);
  s4.addNotes(`Terminology breakdown:\n${termItems.map(t => `${t.term}: ${t.definition}`).join("\n")}\n\nDiscuss each term and ask students for examples.`);

  // ═══════════════════════════════════════
  // S5: CORE CONCEPT EXPLANATION
  // ═══════════════════════════════════════
  const s5 = pptx.addSlide();
  addBg(s5, T);
  addTopBar(s5, pptx, dayInfo.color);
  slideTitle(s5, "Core Concept", T);

  // Convert key points to short bullets
  const coreBullets = concept.keyPoints.slice(0, 6).map(kp => shortenTo(kp, 10));
  addBulletList(s5, coreBullets, T, { y: 1.3, spacing: 0.8 });

  addSlideNum(s5, 5, TOTAL, T);
  addFooterBar(s5, footerText, T, branded);
  s5.addNotes(`Core explanation of ${concept.title}:\n\n${concept.keyPoints.map((kp, i) => `${i + 1}. ${kp}`).join("\n")}\n\nExpand on each point with real examples.`);

  // ═══════════════════════════════════════
  // S6: CONCEPT DIAGRAM / VISUAL
  // ═══════════════════════════════════════
  const s6 = pptx.addSlide();
  addBg(s6, T);
  addTopBar(s6, pptx, dayInfo.color);
  slideTitle(s6, `${concept.title} — Visual Overview`, T);

  // Generate a process/hierarchy diagram from key points
  const diagramItems = concept.keyPoints.slice(0, 5);
  const diagramColors = [dayInfo.color, T.accent, T.primary, T.emerald, T.gold];
  const boxWidth = 7.0;
  const boxHeight = 0.7;
  const startX = 1.5;

  diagramItems.forEach((item, di) => {
    const yPos = 1.5 + di * 1.1;
    // Box
    s6.addShape("roundRect" as any, {
      x: startX, y: yPos, w: boxWidth, h: boxHeight,
      fill: { color: diagramColors[di] }, rectRadius: 0.08,
    });
    // Label (short)
    s6.addText(shortenTo(item, 8), {
      x: startX + 0.2, y: yPos, w: boxWidth - 0.4, h: boxHeight,
      fontSize: 22, color: T.bg, fontFace: "Arial", bold: true, valign: "middle",
    });
    // Arrow between boxes
    if (di < diagramItems.length - 1) {
      s6.addText("▼", {
        x: 4.5, y: yPos + boxHeight, w: 1, h: 0.35,
        fontSize: 18, color: T.muted, fontFace: "Arial", align: "center",
      });
    }
  });

  addSlideNum(s6, 6, TOTAL, T);
  addFooterBar(s6, footerText, T, branded);
  s6.addNotes(`Visual diagram for ${concept.title}.\nWalk through each stage of the process/hierarchy.\nAsk students to identify connections between stages.`);

  // ═══════════════════════════════════════
  // S7: CYBERSECURITY CONTEXT
  // ═══════════════════════════════════════
  const s7 = pptx.addSlide();
  addBg(s7, T);
  addTopBar(s7, pptx, T.rose);
  slideTitle(s7, "Cybersecurity Context", T);

  const secBullets = toBullets(concept.securityRelevance, 4);
  secBullets.forEach((b, i) => {
    s7.addText(`•  ${b}`, {
      x: 0.5, y: 1.3 + i * 0.8, w: 9, h: 0.6,
      fontSize: 24, color: T.white, fontFace: "Arial",
    });
  });

  // Security highlight box
  s7.addShape("roundRect" as any, {
    x: 0.5, y: 5.0, w: 9, h: 0.8,
    fill: { color: branded ? "1C1017" : "FEF2F2" },
    rectRadius: 0.08, line: { color: T.rose, width: 1.5 },
  });
  s7.addText("⚠  Security operations depend on this concept", {
    x: 0.8, y: 5.1, w: 8.4, h: 0.6,
    fontSize: 20, color: T.rose, fontFace: "Arial", bold: true, valign: "middle",
  });

  addSlideNum(s7, 7, TOTAL, T);
  addFooterBar(s7, footerText, T, branded);
  s7.addNotes(`Security context for ${concept.title}:\n\n${concept.securityRelevance}\n\nDiscuss how SOC analysts use this concept daily.\nRelate to MITRE ATT&CK or NIST CSF where applicable.`);

  // ═══════════════════════════════════════
  // S8: REAL-WORLD SCENARIO
  // ═══════════════════════════════════════
  const s8 = pptx.addSlide();
  addBg(s8, T);
  addTopBar(s8, pptx, T.primary);
  slideTitle(s8, "Real-World Scenario", T);
  slideSubtitle(s8, "AstraNova Enterprise — Operational Example", T);

  const scenarioBullets = toBullets(concept.realWorldExample, 5);
  scenarioBullets.forEach((b, i) => {
    s8.addText(`${i + 1}.  ${b}`, {
      x: 0.5, y: 1.5 + i * 0.75, w: 9, h: 0.55,
      fontSize: 24, color: T.white, fontFace: "Arial",
    });
  });

  // Discussion prompt
  s8.addShape("roundRect" as any, {
    x: 0.5, y: 5.6, w: 9, h: 0.7,
    fill: { color: T.bgAlt }, rectRadius: 0.08,
  });
  s8.addText("Discussion: What would you do in this scenario?", {
    x: 0.8, y: 5.7, w: 8.4, h: 0.5,
    fontSize: 20, color: T.gold, fontFace: "Arial", italic: true, valign: "middle",
  });

  addSlideNum(s8, 8, TOTAL, T);
  addFooterBar(s8, footerText, T, branded);
  s8.addNotes(`Real-world scenario:\n\n${concept.realWorldExample}\n\nAsk students to discuss in pairs:\n- What happened?\n- What was the impact?\n- How could it be prevented?`);

  // ═══════════════════════════════════════
  // S9: PRACTICAL ACTIVITY / LAB
  // ═══════════════════════════════════════
  const s9 = pptx.addSlide();
  addBg(s9, T);
  addTopBar(s9, pptx, T.emerald);
  slideTitle(s9, "Hands-On Lab", T);

  s9.addText(concept.project.title, {
    x: 0.5, y: 1.2, w: 9, h: 0.5, fontSize: 26, color: T.emerald, fontFace: "Arial", bold: true,
  });

  const labDescBullets = toBullets(concept.project.description, 3);
  labDescBullets.forEach((b, i) => {
    s9.addText(`•  ${b}`, {
      x: 0.5, y: 2.0 + i * 0.7, w: 9, h: 0.5,
      fontSize: 24, color: T.white, fontFace: "Arial",
    });
  });

  // Tools badge row
  s9.addText("Tools Required", {
    x: 0.5, y: 4.5, w: 9, h: 0.4, fontSize: 18, color: T.accent, fontFace: "Arial", bold: true,
  });
  const toolsText = concept.project.tools.join("  ·  ");
  s9.addText(toolsText, {
    x: 0.5, y: 5.0, w: 9, h: 0.5, fontSize: 22, color: T.white, fontFace: "Arial",
  });

  // Expected outcome
  s9.addShape("roundRect" as any, {
    x: 0.5, y: 5.8, w: 9, h: 0.7,
    fill: { color: branded ? "0D2818" : "ECFDF5" }, rectRadius: 0.08, line: { color: T.emerald, width: 1 },
  });
  s9.addText(`Expected: ${shortenTo(concept.project.expectedOutcome, 10)}`, {
    x: 0.8, y: 5.9, w: 8.4, h: 0.5,
    fontSize: 18, color: T.emerald, fontFace: "Arial", valign: "middle",
  });

  addSlideNum(s9, 9, TOTAL, T);
  addFooterBar(s9, footerText, T, branded);
  s9.addNotes(`Lab: ${concept.project.title}\n\n${concept.project.description}\n\nTools: ${concept.project.tools.join(", ")}\n\nExpected outcome: ${concept.project.expectedOutcome}`);

  // ═══════════════════════════════════════
  // S10: LAB PROCEDURE
  // ═══════════════════════════════════════
  const s10 = pptx.addSlide();
  addBg(s10, T);
  addTopBar(s10, pptx, T.emerald);
  slideTitle(s10, "Lab Procedure", T);

  concept.project.steps.slice(0, 6).forEach((step, i) => {
    s10.addText(`Step ${i + 1}`, {
      x: 0.5, y: 1.3 + i * 0.9, w: 1.0, h: 0.4,
      fontSize: 14, color: T.emerald, fontFace: "Arial", bold: true,
    });
    s10.addText(shortenTo(step, 10), {
      x: 1.6, y: 1.3 + i * 0.9, w: 7.9, h: 0.5,
      fontSize: 24, color: T.white, fontFace: "Arial",
    });
    if (i < Math.min(concept.project.steps.length, 6) - 1) {
      s10.addShape("line" as any, { x: 0.5, y: 1.3 + i * 0.9 + 0.7, w: 9, h: 0, line: { color: T.border, width: 0.5 } });
    }
  });

  addSlideNum(s10, 10, TOTAL, T);
  addFooterBar(s10, footerText, T, branded);
  s10.addNotes(`Full lab procedure:\n\n${concept.project.steps.map((s, i) => `Step ${i + 1}: ${s}`).join("\n")}\n\nGuide students through each step.\nAllow 5–10 minutes for completion.`);

  // ═══════════════════════════════════════
  // S11: ASSESSMENT QUESTIONS (MCQs)
  // ═══════════════════════════════════════
  const s11 = pptx.addSlide();
  addBg(s11, T);
  addTopBar(s11, pptx, T.gold);
  slideTitle(s11, "Assessment Questions", T);

  concept.quiz.slice(0, 3).forEach((q, qi) => {
    const baseY = 1.2 + qi * 1.8;
    s11.addText(`Q${qi + 1}.  ${shortenTo(q.question, 10)}`, {
      x: 0.5, y: baseY, w: 9, h: 0.5,
      fontSize: 24, color: T.white, fontFace: "Arial", bold: true,
    });
    q.options.forEach((opt, oi) => {
      const letter = String.fromCharCode(65 + oi);
      s11.addText(`${letter})  ${shortenTo(opt, 8)}`, {
        x: 1.0, y: baseY + 0.55 + oi * 0.35, w: 8.5, h: 0.3,
        fontSize: 20, color: T.muted, fontFace: "Arial",
      });
    });
  });

  addSlideNum(s11, 11, TOTAL, T);
  addFooterBar(s11, footerText, T, branded);
  // Put answers in speaker notes
  const answerNotes = concept.quiz.map((q, qi) => {
    const letter = String.fromCharCode(65 + q.correctIndex);
    return `Q${qi + 1}: ${q.question}\nAnswer: ${letter}) ${q.options[q.correctIndex]}`;
  }).join("\n\n");
  s11.addNotes(`ANSWER KEY (Instructor Only):\n\n${answerNotes}`);

  // ═══════════════════════════════════════
  // S12: ROLE RELEVANCE
  // ═══════════════════════════════════════
  const s12 = pptx.addSlide();
  addBg(s12, T);
  addTopBar(s12, pptx, dayInfo.color);
  slideTitle(s12, "Role Relevance", T);
  slideSubtitle(s12, "How this concept applies across cybersecurity roles", T);

  const roles = [
    { role: "SOC Analyst", use: `Monitors ${shortenTo(concept.title, 3)} in alerts` },
    { role: "Security Engineer", use: `Implements ${shortenTo(concept.title, 3)} controls` },
    { role: "Incident Responder", use: `Investigates ${shortenTo(concept.title, 3)} events` },
    { role: "Threat Hunter", use: `Hunts threats related to ${shortenTo(concept.title, 3)}` },
    { role: "GRC Analyst", use: `Maps ${shortenTo(concept.title, 3)} to compliance` },
  ];

  roles.forEach((r, i) => {
    const yPos = 1.5 + i * 0.9;
    s12.addShape("roundRect" as any, {
      x: 0.5, y: yPos, w: 2.5, h: 0.6,
      fill: { color: dayInfo.color }, rectRadius: 0.06,
    });
    s12.addText(r.role, {
      x: 0.5, y: yPos, w: 2.5, h: 0.6,
      fontSize: 18, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle",
    });
    s12.addText(r.use, {
      x: 3.3, y: yPos, w: 6.2, h: 0.6,
      fontSize: 22, color: T.white, fontFace: "Arial", valign: "middle",
    });
  });

  addSlideNum(s12, 12, TOTAL, T);
  addFooterBar(s12, footerText, T, branded);
  s12.addNotes(`Role relevance for ${concept.title}:\n\n${roles.map(r => `${r.role}: ${r.use}`).join("\n")}\n\nDiscuss career paths and how this concept builds professional competency.`);

  // ═══════════════════════════════════════
  // S13: GLOSSARY
  // ═══════════════════════════════════════
  const s13 = pptx.addSlide();
  addBg(s13, T);
  addTopBar(s13, pptx, T.accent);
  slideTitle(s13, "Glossary", T);

  const glossarySlice = glossaryTerms.slice(0, 6);
  glossarySlice.forEach((g, i) => {
    const yPos = 1.3 + i * 0.85;
    s13.addText(g.term, {
      x: 0.5, y: yPos, w: 3.0, h: 0.5,
      fontSize: 22, color: T.accent, fontFace: "Arial", bold: true,
    });
    s13.addText(shortenTo(g.definition, 10), {
      x: 3.7, y: yPos, w: 5.8, h: 0.5,
      fontSize: 20, color: T.white, fontFace: "Arial",
    });
  });

  // Remaining terms in speaker notes
  if (glossaryTerms.length > 6) {
    const extraTerms = glossaryTerms.slice(6).map(g => `${g.term}: ${g.definition}`).join("\n");
    s13.addNotes(`Additional glossary terms:\n\n${extraTerms}`);
  }

  addSlideNum(s13, 13, TOTAL, T);
  addFooterBar(s13, footerText, T, branded);

  // ═══════════════════════════════════════
  // S14: CONCEPT RECAP
  // ═══════════════════════════════════════
  const s14 = pptx.addSlide();
  addBg(s14, T);
  addTopBar(s14, pptx, dayInfo.color);
  slideTitle(s14, "Key Takeaways", T);

  const takeaways = [
    `Definition: ${shortenTo(concept.definition.split(".")[0], 8)}`,
    `Key term: ${glossaryTerms[0]?.term || concept.title}`,
    `Mechanism: ${shortenTo(concept.keyPoints[0] || "", 8)}`,
    `Security: ${shortenTo(concept.securityRelevance.split(".")[0], 8)}`,
    `Lab: ${shortenTo(concept.project.title, 8)}`,
  ];
  addBulletList(s14, takeaways, T, { y: 1.3, spacing: 0.9, bullet: "→" });

  // Closing
  if (branded) {
    s14.addShape("roundRect" as any, {
      x: 0.5, y: 6.3, w: 9, h: 0.5, fill: { color: T.bgAlt }, rectRadius: 0.06,
    });
    s14.addText("ShadowXLab  ·  Centre for Cybersecurity Excellence", {
      x: 0.5, y: 6.3, w: 9, h: 0.5,
      fontSize: 12, color: T.accent, fontFace: "Arial", align: "center", valign: "middle",
    });
  }

  addSlideNum(s14, 14, TOTAL, T);
  addFooterBar(s14, footerText, T, branded);
  s14.addNotes(`Recap of ${concept.title}:\n\nDefinition: ${concept.definition}\n\nKey points:\n${concept.keyPoints.join("\n")}\n\nSecurity relevance: ${concept.securityRelevance}\n\nLab: ${concept.project.title}`);

  return pptx;
}

// ═══════════════════════════════════════════════════════════
// DAY MODULE DECK — 17 slides (academic version)
// ═══════════════════════════════════════════════════════════
// S1:  Title
// S2:  AstraNova Enterprise Context
// S3–14: One slide per concept (structured academic format)
// S15: Lab Walkthrough
// S16: Quiz Questions
// S17: Summary & Key Takeaways
// ═══════════════════════════════════════════════════════════

export function generateDayModulePPT(concepts: ConceptContent[], dayNumber: number, opts: PPTOptions = {}) {
  const branded = opts.branded !== false;
  const T = branded ? BRAND : NOBRAND;
  const dayInfo = DAY_COLORS[dayNumber] || { color: T.primary, label: `Day ${dayNumber}`, zone: "Enterprise", zoneVlan: "" };
  const TOTAL = 17;
  const programName = branded
    ? "ShadowXLab — Industry Oriented Cybersecurity Foundation Program"
    : "Industry Oriented Cybersecurity Foundation Program";

  const pptx = new PptxGenJS();
  pptx.author = branded ? "ShadowXLab" : "Instructor";
  pptx.company = branded ? "ShadowXLab – Centre for Cybersecurity Excellence" : "Cybersecurity Foundation Program";
  pptx.title = `Module ${dayNumber}: ${dayInfo.label}`;
  pptx.layout = "LAYOUT_16x9";

  // ═══════════════════════════════
  // SLIDE 1: Title
  // ═══════════════════════════════
  const s1 = pptx.addSlide();
  addBg(s1, T);
  addTopBar(s1, pptx, dayInfo.color);
  s1.addShape("rect" as any, { x: 0, y: 7.44, w: 10, h: 0.06, fill: { color: dayInfo.color } });

  if (branded) {
    s1.addText("SHADOWXLAB", { x: 0.5, y: 0.8, w: 9, h: 0.5, fontSize: 14, color: T.accent, fontFace: "Arial", bold: true, charSpacing: 8 });
  }
  s1.addText(`Module ${dayNumber}`, { x: 0.5, y: 2.0, w: 9, h: 0.5, fontSize: 16, color: dayInfo.color, fontFace: "Arial", bold: true, charSpacing: 4 });
  s1.addText(`Day ${dayNumber}: ${dayInfo.label}`, { x: 0.5, y: 2.6, w: 9, h: 1.0, fontSize: 38, color: T.white, fontFace: "Arial", bold: true });
  s1.addText(programName, { x: 0.5, y: 3.8, w: 9, h: 0.4, fontSize: 14, color: T.muted, fontFace: "Arial" });

  // Stats
  s1.addText(`${concepts.length} Concepts  ·  ${concepts.length} Labs  ·  ${concepts.length * 2} Quiz Questions`, {
    x: 0.5, y: 4.8, w: 9, h: 0.5, fontSize: 18, color: dayInfo.color, fontFace: "Arial",
  });
  addSlideNum(s1, 1, TOTAL, T);
  addFooterBar(s1, "", T, branded);
  s1.addNotes(`Module ${dayNumber}: ${dayInfo.label}\n\nThis module covers ${concepts.length} concepts with hands-on labs and assessments.\nAstraNova zone: ${dayInfo.zone} (${dayInfo.zoneVlan})`);

  // ═══════════════════════════════
  // SLIDE 2: AstraNova Context
  // ═══════════════════════════════
  const s2 = pptx.addSlide();
  addBg(s2, T);
  addTopBar(s2, pptx, T.primary);
  slideTitle(s2, "AstraNova Enterprise Context", T);
  slideSubtitle(s2, "Digital twin learning environment", T);

  const profile = [
    "AstraNova Inc. — 1,200 employees",
    "Hybrid cloud: Azure + AWS + On-prem",
    "24/7 SOC with L1/L2/L3 analysts",
    "CrowdStrike, Palo Alto, Splunk stack",
    `Today's Zone: ${dayInfo.zone}`,
  ];
  addBulletList(s2, profile, T, { y: 1.5, spacing: 0.85 });

  addSlideNum(s2, 2, TOTAL, T);
  addFooterBar(s2, `Module ${dayNumber}: ${dayInfo.label}`, T, branded);
  s2.addNotes(`AstraNova Enterprise Profile:\n- 1,200 employees across 4 offices + remote\n- Infrastructure: On-prem DC + Azure + AWS\n- Network: 10Gbps backbone, VLANs 5/50/100\n- Security: CrowdStrike EDR, Palo Alto FW, Splunk SIEM\n- SOC: 24/7 with L1/L2/L3, SOAR, Threat Intel\n\nToday's zone: ${dayInfo.zone} (${dayInfo.zoneVlan})`);

  // ═══════════════════════════════
  // SLIDES 3–14: One per concept
  // ═══════════════════════════════
  concepts.forEach((concept, ci) => {
    const slideNum = 3 + ci;
    const slide = pptx.addSlide();
    addBg(slide, T);
    addTopBar(slide, pptx, dayInfo.color);

    // Concept number + title
    slide.addShape("ellipse" as any, { x: 0.3, y: 0.2, w: 0.55, h: 0.55, fill: { color: dayInfo.color } });
    slide.addText(`${ci + 1}`, {
      x: 0.3, y: 0.2, w: 0.55, h: 0.55,
      fontSize: 18, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle",
    });
    slide.addText(concept.title, {
      x: 1.0, y: 0.2, w: 8.5, h: 0.55,
      fontSize: 28, color: T.white, fontFace: "Arial", bold: true,
    });

    // Definition (2-3 bullets max)
    const defBullets = toBullets(concept.definition, 3);
    slide.addText("Definition", {
      x: 0.5, y: 1.0, w: 5.5, h: 0.4,
      fontSize: 14, color: dayInfo.color, fontFace: "Arial", bold: true,
    });
    defBullets.forEach((b, i) => {
      slide.addText(`•  ${b}`, {
        x: 0.5, y: 1.4 + i * 0.55, w: 5.5, h: 0.45,
        fontSize: 20, color: T.white, fontFace: "Arial",
      });
    });

    // Key insight
    slide.addText("Key Insight", {
      x: 0.5, y: 3.2, w: 5.5, h: 0.4,
      fontSize: 14, color: T.rose, fontFace: "Arial", bold: true,
    });
    slide.addText(`•  ${shortenTo(concept.securityRelevance.split(".")[0], 10)}`, {
      x: 0.5, y: 3.6, w: 5.5, h: 0.5,
      fontSize: 20, color: T.white, fontFace: "Arial",
    });

    // RIGHT: Mini diagram
    slide.addShape("roundRect" as any, {
      x: 6.3, y: 1.0, w: 3.4, h: 3.2,
      fill: { color: T.bgAlt }, rectRadius: 0.1, line: { color: T.border, width: 0.8 },
    });
    const miniDiagram = concept.keyPoints.slice(0, 4);
    miniDiagram.forEach((item, di) => {
      const boxY = 1.3 + di * 0.7;
      const boxColor = [dayInfo.color, T.accent, T.primary, T.emerald][di];
      slide.addShape("roundRect" as any, {
        x: 6.5, y: boxY, w: 3.0, h: 0.45,
        fill: { color: boxColor }, rectRadius: 0.05,
      });
      slide.addText(shortenTo(item, 6), {
        x: 6.6, y: boxY, w: 2.8, h: 0.45,
        fontSize: 12, color: T.bg, fontFace: "Arial", bold: true, valign: "middle",
      });
      if (di < miniDiagram.length - 1) {
        slide.addText("↓", { x: 7.7, y: boxY + 0.4, w: 0.5, h: 0.25, fontSize: 14, color: T.muted, fontFace: "Arial", align: "center" });
      }
    });

    // Bottom: Lab + scenario in one line
    slide.addShape("roundRect" as any, {
      x: 0.3, y: 4.5, w: 9.4, h: 0.6,
      fill: { color: T.bgAlt }, rectRadius: 0.06,
    });
    slide.addText(`Lab: ${shortenTo(concept.project.title, 8)}`, {
      x: 0.5, y: 4.55, w: 4.5, h: 0.5,
      fontSize: 16, color: T.emerald, fontFace: "Arial", bold: true, valign: "middle",
    });
    slide.addText(`Tools: ${concept.project.tools.join(" · ")}`, {
      x: 5.2, y: 4.55, w: 4.3, h: 0.5,
      fontSize: 14, color: T.accent, fontFace: "Arial", valign: "middle",
    });

    // Scenario snippet
    slide.addText("Scenario", {
      x: 0.5, y: 5.3, w: 9, h: 0.3,
      fontSize: 14, color: T.primary, fontFace: "Arial", bold: true,
    });
    slide.addText(`•  ${shortenTo(concept.realWorldExample, 10)}`, {
      x: 0.5, y: 5.6, w: 9, h: 0.5,
      fontSize: 18, color: T.white, fontFace: "Arial",
    });

    addSlideNum(slide, slideNum, TOTAL, T);
    addFooterBar(slide, concept.title, T, branded);
    // Full content in speaker notes
    slide.addNotes(
      `${concept.title}\n\nDefinition: ${concept.definition}\n\nWhy it matters: ${concept.whyItMatters}\n\nKey points:\n${concept.keyPoints.map((kp, i) => `${i + 1}. ${kp}`).join("\n")}\n\nSecurity relevance: ${concept.securityRelevance}\n\nReal-world scenario: ${concept.realWorldExample}\n\nLab: ${concept.project.title}\n${concept.project.steps.map((s, i) => `Step ${i + 1}: ${s}`).join("\n")}`
    );
  });

  // ═══════════════════════════════
  // SLIDE 15: Lab Walkthrough
  // ═══════════════════════════════
  const s15 = pptx.addSlide();
  addBg(s15, T);
  addTopBar(s15, pptx, T.emerald);
  slideTitle(s15, `Lab Walkthrough — ${dayInfo.zone}`, T);
  slideSubtitle(s15, "Hands-on labs for every concept", T);

  // 2-column lab listing
  concepts.forEach((concept, ci) => {
    const col = ci < 6 ? 0 : 1;
    const row = ci < 6 ? ci : ci - 6;
    const xBase = col === 0 ? 0.3 : 5.15;
    const yBase = 1.4 + row * 0.85;

    slide_addLabEntry(s15, pptx, xBase, yBase, ci + 1, concept, T, dayInfo.color);
  });

  addSlideNum(s15, 15, TOTAL, T);
  addFooterBar(s15, `Module ${dayNumber}: Labs`, T, branded);
  s15.addNotes(`Lab overview for Day ${dayNumber}:\n\n${concepts.map((c, i) => `${i + 1}. ${c.project.title} — Tools: ${c.project.tools.join(", ")} — ${c.project.steps.length} steps`).join("\n")}`);

  // ═══════════════════════════════
  // SLIDE 16: Quiz Questions
  // ═══════════════════════════════
  const s16 = pptx.addSlide();
  addBg(s16, T);
  addTopBar(s16, pptx, T.gold);
  slideTitle(s16, "Assessment Questions", T);
  s16.addText(`${concepts.length * 2} questions covering all concepts`, {
    x: 0.5, y: 0.9, w: 9, h: 0.3, fontSize: 14, color: T.muted, fontFace: "Arial",
  });

  // 2-column compact quiz
  concepts.forEach((concept, ci) => {
    const col = ci < 6 ? 0 : 1;
    const row = ci < 6 ? ci : ci - 6;
    const xBase = col === 0 ? 0.3 : 5.15;
    const yBase = 1.3 + row * 0.9;
    const q = concept.quiz[0];

    s16.addText(`Q${ci + 1}.`, { x: xBase, y: yBase, w: 0.4, h: 0.25, fontSize: 11, color: T.gold, fontFace: "Arial", bold: true });
    s16.addText(shortenTo(q.question, 8), { x: xBase + 0.4, y: yBase, w: 4.1, h: 0.25, fontSize: 10, color: T.white, fontFace: "Arial", bold: true });
    q.options.forEach((opt, oi) => {
      const letter = String.fromCharCode(65 + oi);
      s16.addText(`${letter}) ${shortenTo(opt, 6)}`, { x: xBase + 0.4, y: yBase + 0.28 + oi * 0.15, w: 4.1, h: 0.15, fontSize: 8, color: T.muted, fontFace: "Arial" });
    });
  });

  // Answer key in speaker notes
  const allAnswers = concepts.map((c, ci) => {
    return c.quiz.map((q, qi) => {
      const letter = String.fromCharCode(65 + q.correctIndex);
      return `Q${ci * 2 + qi + 1}: ${q.question} → ${letter}) ${q.options[q.correctIndex]}`;
    }).join("\n");
  }).join("\n");
  s16.addNotes(`ANSWER KEY (Instructor Only):\n\n${allAnswers}`);

  // Compact answer key row on slide
  s16.addShape("roundRect" as any, { x: 0.3, y: 6.6, w: 9.4, h: 0.35, fill: { color: T.bgAlt }, rectRadius: 0.05 });
  const answerKey = concepts.map((c, ci) => `Q${ci + 1}: ${String.fromCharCode(65 + c.quiz[0].correctIndex)}`).join("   ");
  s16.addText(`Answer Key:  ${answerKey}`, { x: 0.5, y: 6.62, w: 9, h: 0.3, fontSize: 8, color: T.gold, fontFace: "Arial" });

  addSlideNum(s16, 16, TOTAL, T);
  addFooterBar(s16, `Module ${dayNumber}: Assessment`, T, branded);

  // ═══════════════════════════════
  // SLIDE 17: Summary
  // ═══════════════════════════════
  const s17 = pptx.addSlide();
  addBg(s17, T);
  addTopBar(s17, pptx, dayInfo.color);
  slideTitle(s17, "Summary & Key Takeaways", T);
  s17.addText(`Day ${dayNumber}: ${dayInfo.label}`, { x: 0.5, y: 0.9, w: 9, h: 0.3, fontSize: 14, color: dayInfo.color, fontFace: "Arial" });

  // 2-column concept summary
  concepts.forEach((concept, ci) => {
    const col = ci < 6 ? 0 : 1;
    const row = ci < 6 ? ci : ci - 6;
    const xBase = col === 0 ? 0.3 : 5.15;
    const yBase = 1.3 + row * 0.85;

    slide_addSummaryEntry(s17, pptx, xBase, yBase, ci + 1, concept, T, dayInfo.color);
  });

  if (branded) {
    s17.addShape("roundRect" as any, { x: 0.3, y: 6.5, w: 9.4, h: 0.45, fill: { color: T.bgAlt }, rectRadius: 0.06 });
    s17.addText("ShadowXLab  ·  Centre for Cybersecurity Excellence", {
      x: 0.5, y: 6.52, w: 9, h: 0.4, fontSize: 10, color: T.accent, fontFace: "Arial", align: "center", valign: "middle",
    });
  }

  addSlideNum(s17, 17, TOTAL, T);
  addFooterBar(s17, `Module ${dayNumber}: Summary`, T, branded);
  s17.addNotes(`Summary of Day ${dayNumber}: ${dayInfo.label}\n\n${concepts.map((c, i) => `${i + 1}. ${c.title}: ${c.definition.split(".")[0]}.`).join("\n")}`);

  return pptx;
}

// ═══════════════════════════════════════════════════════════
// Helpers for Day Module slides
// ═══════════════════════════════════════════════════════════

function slide_addLabEntry(
  slide: PptxGenJS.Slide, pptx: PptxGenJS, x: number, y: number,
  num: number, concept: ConceptContent, T: Theme, dayColor: string
) {
  slide.addShape("roundRect" as any, { x, y, w: 4.55, h: 0.7, fill: { color: T.bgAlt }, rectRadius: 0.06, line: { color: T.border, width: 0.5 } });
  slide.addShape("ellipse" as any, { x: x + 0.1, y: y + 0.15, w: 0.35, h: 0.35, fill: { color: T.emerald } });
  slide.addText(`${num}`, { x: x + 0.1, y: y + 0.15, w: 0.35, h: 0.35, fontSize: 10, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
  slide.addText(shortenTo(concept.project.title, 6), { x: x + 0.55, y: y + 0.05, w: 3.8, h: 0.3, fontSize: 10, color: T.white, fontFace: "Arial", bold: true });
  slide.addText(concept.project.tools.join(" · "), { x: x + 0.55, y: y + 0.35, w: 3.8, h: 0.25, fontSize: 8, color: T.accent, fontFace: "Arial" });
}

function slide_addSummaryEntry(
  slide: PptxGenJS.Slide, _pptx: PptxGenJS, x: number, y: number,
  num: number, concept: ConceptContent, T: Theme, dayColor: string
) {
  slide.addShape("roundRect" as any, { x, y, w: 0.06, h: 0.7, fill: { color: dayColor }, rectRadius: 0.03 });
  slide.addText(`${num}. ${concept.title}`, { x: x + 0.15, y, w: 4.3, h: 0.3, fontSize: 10, color: T.white, fontFace: "Arial", bold: true });
  slide.addText(shortenTo(concept.definition.split(".")[0] + ".", 8), { x: x + 0.15, y: y + 0.3, w: 4.3, h: 0.35, fontSize: 8, color: T.muted, fontFace: "Arial" });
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
