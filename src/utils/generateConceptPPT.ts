// Academic PowerPoint Generator for University Cybersecurity Program
// Produces clean, instructor-ready slide decks with structured teaching format
// SLIDE DIMENSIONS: 10" × 7.5" (16:9) — Safe content: y 0.1–6.6, footer: y 6.8–7.2
import PptxGenJS from "pptxgenjs";
import type { ConceptContent } from "@/data/universityProgramContent";
import { socGlossary } from "@/data/socGlossary";

// ═══════════════════════════════════════════════════════════
// Theme definitions
// ═══════════════════════════════════════════════════════════

const BRAND = {
  bg: "0B1120",      bgAlt: "111B2E",     bgCard: "151F38",
  primary: "3B82F6",  accent: "06B6D4",    gold: "F59E0B",
  rose: "F43F5E",     emerald: "10B981",   purple: "8B5CF6",
  white: "F8FAFC",    muted: "94A3B8",     border: "1E293B",
  cardBorder: "253552",
};

const NOBRAND = {
  bg: "FFFFFF",       bgAlt: "F8FAFC",     bgCard: "F1F5F9",
  primary: "1E40AF",  accent: "0369A1",    gold: "B45309",
  rose: "BE123C",     emerald: "047857",   purple: "6D28D9",
  white: "0F172A",    muted: "475569",     border: "E2E8F0",
  cardBorder: "CBD5E1",
};

const DAY_COLORS: Record<number, { color: string; label: string; zone: string; zoneVlan: string }> = {
  1: { color: "2DD4BF", label: "Digital & System Foundations", zone: "Employee Workstation", zoneVlan: "VLAN 50 — Endpoints" },
  2: { color: "38BDF8", label: "System Internals & Control", zone: "Endpoint Security", zoneVlan: "VLAN 50 — Endpoints" },
  3: { color: "3B82F6", label: "Networking & Connectivity", zone: "Corporate Network", zoneVlan: "10.10.0.0/16 — Core" },
  4: { color: "60A5FA", label: "Identity & Access Management", zone: "Identity Zone", zoneVlan: "VLAN 5 — Identity" },
  5: { color: "FB7185", label: "Threat Awareness", zone: "SOC Operations", zoneVlan: "VLAN 100 — SOC" },
  6: { color: "FBBF24", label: "Security Operations", zone: "SOC — Incident Response", zoneVlan: "VLAN 100 — SOC" },
};

export interface PPTOptions { branded?: boolean; }
type Theme = typeof BRAND;

// Slide safe zones
const SZ = {
  W: 10,        // slide width
  H: 7.5,       // slide height
  MARGIN: 0.5,  // left/right margin
  CW: 9.0,      // content width (10 - 2×0.5)
  TOP: 0.15,    // top content start (below top bar)
  TITLE_Y: 0.25,
  TITLE_H: 0.55,
  SUB_Y: 0.85,
  SUB_H: 0.3,
  BODY_TOP: 1.25,  // where body content starts
  BODY_BOT: 6.5,   // where body content must end
  FOOTER_Y: 6.75,
  SLIDE_NUM_Y: 6.75,
};

// ═══════════════════════════════════════════════════════════
// Text processing utilities
// ═══════════════════════════════════════════════════════════

function toBullets(text: string, maxBullets = 5): string[] {
  const sentences = text.replace(/\.\s+/g, ".|").split("|").map(s => s.trim()).filter(s => s.length > 3);
  const bullets: string[] = [];
  for (const sentence of sentences) {
    if (bullets.length >= maxBullets) break;
    const words = sentence.replace(/\.$/, "").split(/\s+/);
    bullets.push(words.length <= 12 ? words.join(" ") : words.slice(0, 12).join(" ") + "…");
  }
  return bullets;
}

function shortenTo(text: string, maxWords: number): string {
  const words = text.split(/\s+/);
  return words.length <= maxWords ? text : words.slice(0, maxWords).join(" ") + "…";
}

function extractGlossaryTerms(concept: ConceptContent, count = 10): { term: string; definition: string }[] {
  const allText = [concept.definition, concept.whyItMatters, concept.securityRelevance, concept.realWorldExample, ...concept.keyPoints].join(" ").toLowerCase();
  const found: { term: string; definition: string }[] = [];

  for (const key of Object.keys(socGlossary)) {
    if (found.length >= count) break;
    if (allText.includes(key)) {
      const entry = socGlossary[key];
      found.push({ term: entry.term, definition: entry.definition.split(".")[0] + "." });
    }
  }

  // Supplement from key points if not enough
  if (found.length < 6) {
    for (const kp of concept.keyPoints) {
      if (found.length >= count) break;
      const m = kp.match(/^([^—–:]+)[—–:]\s*(.+)$/);
      if (m && m[1].trim().length < 35 && m[1].trim().length > 2) {
        const t = m[1].trim();
        if (!found.some(f => f.term.toLowerCase() === t.toLowerCase())) {
          found.push({ term: t, definition: m[2].trim().split(".")[0] + "." });
        }
      }
    }
  }
  return found.slice(0, count);
}

// ═══════════════════════════════════════════════════════════
// Slide construction helpers — all within safe zones
// ═══════════════════════════════════════════════════════════

function addBg(slide: PptxGenJS.Slide, T: Theme) {
  slide.background = { color: T.bg };
}

function addTopBar(slide: PptxGenJS.Slide, color: string, T: Theme) {
  // Thick accent bar at top
  slide.addShape("rect" as any, { x: 0, y: 0, w: SZ.W, h: 0.08, fill: { color } });
}

function addBottomAccent(slide: PptxGenJS.Slide, color: string) {
  slide.addShape("rect" as any, { x: 0, y: SZ.H - 0.04, w: SZ.W, h: 0.04, fill: { color } });
}

function addSlideNum(slide: PptxGenJS.Slide, num: number, total: number, T: Theme) {
  slide.addText(`${num} / ${total}`, {
    x: 8.5, y: SZ.SLIDE_NUM_Y, w: 1.2, h: 0.3, fontSize: 9, color: T.muted, fontFace: "Arial", align: "right",
  });
}

function addFooter(slide: PptxGenJS.Slide, footerText: string, T: Theme, branded: boolean) {
  // Thin separator line
  slide.addShape("rect" as any, { x: SZ.MARGIN, y: SZ.FOOTER_Y - 0.08, w: SZ.CW, h: 0.01, fill: { color: T.border } });
  if (branded) {
    slide.addText("© ShadowXLab – Proprietary Training Material", {
      x: SZ.MARGIN, y: SZ.FOOTER_Y, w: 4.5, h: 0.2, fontSize: 7, color: T.muted, fontFace: "Arial",
    });
    slide.addText(footerText, {
      x: 5, y: SZ.FOOTER_Y, w: 3.5, h: 0.2, fontSize: 7, color: T.muted, fontFace: "Arial", align: "right",
    });
  } else {
    slide.addText(footerText, {
      x: SZ.MARGIN, y: SZ.FOOTER_Y, w: SZ.CW, h: 0.2, fontSize: 7, color: T.muted, fontFace: "Arial",
    });
  }
}

function addTitle(slide: PptxGenJS.Slide, title: string, T: Theme, accentColor?: string) {
  // Left accent bar beside title
  if (accentColor) {
    slide.addShape("rect" as any, { x: SZ.MARGIN - 0.15, y: SZ.TITLE_Y, w: 0.06, h: SZ.TITLE_H, fill: { color: accentColor } });
  }
  slide.addText(title, {
    x: SZ.MARGIN, y: SZ.TITLE_Y, w: SZ.CW, h: SZ.TITLE_H,
    fontSize: 26, color: T.white, fontFace: "Arial", bold: true, valign: "middle",
  });
}

function addSubtitle(slide: PptxGenJS.Slide, text: string, T: Theme) {
  slide.addText(text, {
    x: SZ.MARGIN, y: SZ.SUB_Y, w: SZ.CW, h: SZ.SUB_H,
    fontSize: 13, color: T.muted, fontFace: "Arial", italic: true, valign: "middle",
  });
}

/** Bullet list within safe body zone. Auto-calculates spacing to fit. */
function addBullets(
  slide: PptxGenJS.Slide, items: string[], T: Theme,
  opts: { startY?: number; maxY?: number; fontSize?: number; color?: string; bullet?: string; w?: number; x?: number } = {}
) {
  const { startY = SZ.BODY_TOP, maxY = SZ.BODY_BOT, fontSize = 22, color = T.white, bullet = "•", w = SZ.CW, x = SZ.MARGIN } = opts;
  const safeItems = items.slice(0, 6);
  const availH = maxY - startY;
  const spacing = Math.min(0.85, availH / safeItems.length);

  safeItems.forEach((item, i) => {
    slide.addText(`${bullet}  ${shortenTo(item, 12)}`, {
      x, y: startY + i * spacing, w, h: spacing * 0.9,
      fontSize, color, fontFace: "Arial", valign: "middle",
    });
  });
}

/** Card box with optional left accent bar */
function addCard(
  slide: PptxGenJS.Slide, x: number, y: number, w: number, h: number,
  T: Theme, accentColor?: string
) {
  slide.addShape("roundRect" as any, {
    x, y, w, h, fill: { color: T.bgCard }, rectRadius: 0.1,
    line: { color: T.cardBorder, width: 0.8 },
  });
  if (accentColor) {
    slide.addShape("rect" as any, { x: x + 0.02, y: y + 0.15, w: 0.06, h: h - 0.3, fill: { color: accentColor } });
  }
}

// ═══════════════════════════════════════════════════════════
// PER-CONCEPT ACADEMIC DECK — 14 slides
// ═══════════════════════════════════════════════════════════

export function generateConceptPPT(concept: ConceptContent, opts: PPTOptions = {}) {
  const branded = opts.branded !== false;
  const T = branded ? BRAND : NOBRAND;
  const pptx = new PptxGenJS();
  const programName = branded ? "ShadowXLab — Industry Oriented Cybersecurity Foundation Program" : "Industry Oriented Cybersecurity Foundation Program";

  pptx.author = branded ? "ShadowXLab" : "Instructor";
  pptx.company = branded ? "ShadowXLab – Centre for Cybersecurity Excellence" : "Cybersecurity Foundation Program";
  pptx.title = `${concept.title} – ${programName}`;
  pptx.subject = concept.title;
  pptx.layout = "LAYOUT_16x9";

  const dayInfo = DAY_COLORS[concept.day] || { color: T.primary, label: "", zone: "", zoneVlan: "" };
  const TOTAL = 14;
  const glossaryTerms = extractGlossaryTerms(concept, 10);
  const ftr = `Module ${concept.day}: ${dayInfo.label}  |  ${concept.title}`;

  // ── S1: TITLE SLIDE ──────────────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, dayInfo.color, T);
    addBottomAccent(s, dayInfo.color);

    // Decorative side accent
    s.addShape("rect" as any, { x: 0, y: 0.08, w: 0.08, h: 7.38, fill: { color: dayInfo.color + "40" } });

    if (branded) {
      s.addText("SHADOWXLAB", { x: 0.6, y: 1.2, w: 8.8, h: 0.4, fontSize: 12, color: T.accent, fontFace: "Arial", bold: true, charSpacing: 6 });
      s.addText("Centre for Cybersecurity Excellence", { x: 0.6, y: 1.6, w: 8.8, h: 0.3, fontSize: 10, color: T.muted, fontFace: "Arial" });
    }

    s.addText(concept.title, { x: 0.6, y: 2.4, w: 8.8, h: 1.0, fontSize: 36, color: T.white, fontFace: "Arial", bold: true });
    s.addShape("rect" as any, { x: 0.6, y: 3.5, w: 2.0, h: 0.04, fill: { color: dayInfo.color } });
    s.addText(`Module ${concept.day}  ·  ${dayInfo.label}`, { x: 0.6, y: 3.7, w: 8.8, h: 0.4, fontSize: 16, color: dayInfo.color, fontFace: "Arial" });
    s.addText(programName, { x: 0.6, y: 4.3, w: 8.8, h: 0.35, fontSize: 12, color: T.muted, fontFace: "Arial" });

    // Metadata badges
    const badges = [`14 Slides`, `1 Lab`, `${concept.quiz.length} Quiz Qs`];
    badges.forEach((badge, i) => {
      s.addShape("roundRect" as any, { x: 0.6 + i * 1.8, y: 5.2, w: 1.6, h: 0.4, fill: { color: T.bgCard }, rectRadius: 0.06, line: { color: T.cardBorder, width: 0.6 } });
      s.addText(badge, { x: 0.6 + i * 1.8, y: 5.2, w: 1.6, h: 0.4, fontSize: 10, color: T.accent, fontFace: "Arial", align: "center", valign: "middle" });
    });

    addSlideNum(s, 1, TOTAL, T);
    addFooter(s, "", T, branded);
    s.addNotes(`Introduce: ${concept.title}\nPart of Day ${concept.day}: ${dayInfo.label}\nAstraNova zone: ${dayInfo.zone}`);
  }

  // ── S2: LEARNING OBJECTIVES ──────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, dayInfo.color, T);
    addTitle(s, "Learning Objectives", T, dayInfo.color);
    addSubtitle(s, "After completing this concept, students will be able to:", T);

    const objectives = [
      `Define ${concept.title} in a cybersecurity context`,
      "Identify and explain key terminology",
      "Understand the core mechanism and process",
      "Recognize cybersecurity implications",
      "Apply knowledge in enterprise environments",
    ];

    addCard(s, SZ.MARGIN, SZ.BODY_TOP, SZ.CW, 4.8, T, dayInfo.color);
    objectives.forEach((obj, i) => {
      s.addText(`${i + 1}`, {
        x: 0.75, y: SZ.BODY_TOP + 0.25 + i * 0.85, w: 0.4, h: 0.4,
        fontSize: 14, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle",
      });
      s.addShape("ellipse" as any, { x: 0.75, y: SZ.BODY_TOP + 0.25 + i * 0.85, w: 0.4, h: 0.4, fill: { color: dayInfo.color } });
      s.addText(`${i + 1}`, { x: 0.75, y: SZ.BODY_TOP + 0.25 + i * 0.85, w: 0.4, h: 0.4, fontSize: 14, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
      s.addText(obj, { x: 1.35, y: SZ.BODY_TOP + 0.25 + i * 0.85, w: 7.8, h: 0.4, fontSize: 20, color: T.white, fontFace: "Arial", valign: "middle" });
    });

    addSlideNum(s, 2, TOTAL, T);
    addFooter(s, ftr, T, branded);
    s.addNotes(`Learning objectives for ${concept.title}.\nMap each objective to assessment at the end.`);
  }

  // ── S3: FORMAL DEFINITION ────────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, dayInfo.color, T);
    addTitle(s, "Formal Definition", T, dayInfo.color);

    const defBullets = toBullets(concept.definition, 3);
    const defCardH = Math.min(defBullets.length * 0.75 + 0.5, 2.8);
    addCard(s, SZ.MARGIN, SZ.BODY_TOP, SZ.CW, defCardH, T, dayInfo.color);
    const defSpacing = Math.min(0.7, (defCardH - 0.4) / defBullets.length);
    defBullets.forEach((b, i) => {
      s.addText(`•  ${b}`, { x: 0.85, y: SZ.BODY_TOP + 0.3 + i * defSpacing, w: 8.3, h: 0.55, fontSize: 22, color: T.white, fontFace: "Arial" });
    });

    // Why it matters section — clamped to safe zone
    const whyY = Math.min(SZ.BODY_TOP + defCardH + 0.4, 4.2);
    if (whyY + 1.4 <= SZ.BODY_BOT) {
      s.addShape("rect" as any, { x: SZ.MARGIN, y: whyY, w: 0.06, h: 0.5, fill: { color: T.gold } });
      s.addText("Why It Matters", { x: 0.7, y: whyY, w: 8.5, h: 0.4, fontSize: 18, color: T.gold, fontFace: "Arial", bold: true });
      const whyBullets = toBullets(concept.whyItMatters, 2);
      whyBullets.forEach((b, i) => {
        const bY = whyY + 0.45 + i * 0.55;
        if (bY + 0.5 <= SZ.BODY_BOT) {
          s.addText(`•  ${b}`, { x: 0.7, y: bY, w: 8.5, h: 0.5, fontSize: 20, color: T.white, fontFace: "Arial" });
        }
      });
    }

    addSlideNum(s, 3, TOTAL, T);
    addFooter(s, ftr, T, branded);
    s.addNotes(`Full definition:\n${concept.definition}\n\nWhy it matters:\n${concept.whyItMatters}`);
  }

  // ── S4: KEY TERMINOLOGY ──────────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, dayInfo.color, T);
    addTitle(s, "Key Terminology", T, T.accent);
    addSubtitle(s, "Important terms used in this concept", T);

    const terms = glossaryTerms.slice(0, 6);
    const termSpacing = Math.min(0.82, (SZ.BODY_BOT - SZ.BODY_TOP) / terms.length);

    terms.forEach((t, i) => {
      const yPos = SZ.BODY_TOP + i * termSpacing;
      // Term badge
      s.addShape("roundRect" as any, { x: SZ.MARGIN, y: yPos, w: 2.6, h: termSpacing * 0.7, fill: { color: T.bgCard }, rectRadius: 0.06, line: { color: dayInfo.color, width: 0.8 } });
      s.addText(t.term, { x: SZ.MARGIN + 0.1, y: yPos, w: 2.4, h: termSpacing * 0.7, fontSize: 18, color: dayInfo.color, fontFace: "Arial", bold: true, valign: "middle" });
      // Definition
      s.addText(shortenTo(t.definition, 12), { x: 3.3, y: yPos, w: 6.2, h: termSpacing * 0.7, fontSize: 18, color: T.white, fontFace: "Arial", valign: "middle" });
      // Separator
      if (i < terms.length - 1) {
        s.addShape("rect" as any, { x: 3.3, y: yPos + termSpacing * 0.75, w: 6.2, h: 0.005, fill: { color: T.border } });
      }
    });

    addSlideNum(s, 4, TOTAL, T);
    addFooter(s, ftr, T, branded);
    s.addNotes(`Terminology:\n${terms.map(t => `${t.term}: ${t.definition}`).join("\n")}`);
  }

  // ── S5: CORE CONCEPT ─────────────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, dayInfo.color, T);
    addTitle(s, "Core Concept", T, dayInfo.color);

    const kps = concept.keyPoints.slice(0, 5);
    const kpSpacing = Math.min(0.95, (SZ.BODY_BOT - SZ.BODY_TOP) / kps.length);

    kps.forEach((kp, i) => {
      const yPos = SZ.BODY_TOP + i * kpSpacing;
      const colors = [dayInfo.color, T.accent, T.primary, T.emerald, T.gold];
      // Numbered circle
      s.addShape("ellipse" as any, { x: SZ.MARGIN, y: yPos + 0.05, w: 0.4, h: 0.4, fill: { color: colors[i] } });
      s.addText(`${i + 1}`, { x: SZ.MARGIN, y: yPos + 0.05, w: 0.4, h: 0.4, fontSize: 14, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
      // Text
      s.addText(shortenTo(kp, 12), { x: 1.1, y: yPos, w: 8.4, h: 0.5, fontSize: 22, color: T.white, fontFace: "Arial", valign: "middle" });
    });

    addSlideNum(s, 5, TOTAL, T);
    addFooter(s, ftr, T, branded);
    s.addNotes(`Core concept:\n${concept.keyPoints.map((kp, i) => `${i + 1}. ${kp}`).join("\n")}`);
  }

  // ── S6: VISUAL DIAGRAM ───────────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, dayInfo.color, T);
    addTitle(s, `${concept.title} — Visual Overview`, T, T.purple);

    const items = concept.keyPoints.slice(0, 5);
    const colors = [dayInfo.color, T.accent, T.primary, T.emerald, T.gold];
    const boxW = 6.5;
    const startX = 1.75;
    const availH = SZ.BODY_BOT - SZ.BODY_TOP;
    // Calculate box height and gap to fit within safe zone
    const gap = Math.min(0.35, (availH - items.length * 0.55) / Math.max(items.length, 1));
    const boxH = Math.min(0.65, (availH - (items.length - 1) * gap) / items.length);
    const totalH = items.length * boxH + (items.length - 1) * gap;
    const startY = Math.max(SZ.BODY_TOP, SZ.BODY_TOP + (availH - totalH) / 2);

    items.forEach((item, di) => {
      const yPos = startY + di * (boxH + gap);
      if (yPos + boxH > SZ.BODY_BOT) return; // Safety guard
      // Shadow effect
      s.addShape("roundRect" as any, { x: startX + 0.05, y: yPos + 0.05, w: boxW, h: boxH, fill: { color: T.border }, rectRadius: 0.1 });
      // Main box
      s.addShape("roundRect" as any, { x: startX, y: yPos, w: boxW, h: boxH, fill: { color: colors[di] }, rectRadius: 0.1 });
      s.addText(shortenTo(item, 10), { x: startX + 0.25, y: yPos, w: boxW - 0.5, h: boxH, fontSize: 18, color: T.bg, fontFace: "Arial", bold: true, valign: "middle" });
      // Step number
      s.addShape("ellipse" as any, { x: startX - 0.45, y: yPos + 0.12, w: 0.35, h: 0.35, fill: { color: colors[di] + "60" } });
      s.addText(`${di + 1}`, { x: startX - 0.45, y: yPos + 0.12, w: 0.35, h: 0.35, fontSize: 11, color: T.white, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
      // Arrow connector
      if (di < items.length - 1) {
        const arrowY = yPos + boxH;
        if (arrowY + gap <= SZ.BODY_BOT) {
          s.addText("▼", { x: startX + boxW / 2 - 0.3, y: arrowY, w: 0.6, h: gap, fontSize: 14, color: T.muted, fontFace: "Arial", align: "center" });
        }
      }
    });

    addSlideNum(s, 6, TOTAL, T);
    addFooter(s, ftr, T, branded);
    s.addNotes(`Visual diagram for ${concept.title}.\nDiscuss each stage and relationships between them.`);
  }

  // ── S7: CYBERSECURITY CONTEXT ────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, T.rose, T);
    addTitle(s, "Cybersecurity Context", T, T.rose);

    const secBullets = toBullets(concept.securityRelevance, 4);
    const secCardH = Math.min(secBullets.length * 0.75 + 0.4, 3.2);
    addCard(s, SZ.MARGIN, SZ.BODY_TOP, SZ.CW, secCardH, T, T.rose);
    const secSpacing = Math.min(0.75, (secCardH - 0.3) / secBullets.length);
    secBullets.forEach((b, i) => {
      s.addText(`•  ${b}`, { x: 0.85, y: SZ.BODY_TOP + 0.25 + i * secSpacing, w: 8.3, h: 0.6, fontSize: 22, color: T.white, fontFace: "Arial" });
    });

    // Callout box — clamped
    const calloutY = Math.min(SZ.BODY_TOP + secCardH + 0.4, SZ.BODY_BOT - 0.75);
    if (calloutY + 0.65 <= SZ.BODY_BOT) {
      addCard(s, SZ.MARGIN, calloutY, SZ.CW, 0.65, T, T.rose);
      s.addText("⚠  Security operations depend on this concept", {
        x: 0.85, y: calloutY + 0.05, w: 8.3, h: 0.55, fontSize: 18, color: T.rose, fontFace: "Arial", bold: true, valign: "middle",
      });
    }

    addSlideNum(s, 7, TOTAL, T);
    addFooter(s, ftr, T, branded);
    s.addNotes(`Security context:\n${concept.securityRelevance}\n\nDiscuss MITRE ATT&CK and NIST CSF relevance.`);
  }

  // ── S8: REAL-WORLD SCENARIO ──────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, T.primary, T);
    addTitle(s, "Real-World Scenario", T, T.primary);
    addSubtitle(s, "AstraNova Enterprise — Operational Example", T);

    const scenarioBullets = toBullets(concept.realWorldExample, 4);
    const scenCardH = Math.min(scenarioBullets.length * 0.7 + 0.5, 3.0);
    addCard(s, SZ.MARGIN, SZ.BODY_TOP, SZ.CW, scenCardH, T, T.primary);
    const scenSpacing = Math.min(0.7, (scenCardH - 0.4) / scenarioBullets.length);
    scenarioBullets.forEach((b, i) => {
      s.addText(`${i + 1}.  ${b}`, { x: 0.85, y: SZ.BODY_TOP + 0.3 + i * scenSpacing, w: 8.3, h: 0.55, fontSize: 22, color: T.white, fontFace: "Arial" });
    });

    // Discussion box — clamped
    const discY = Math.min(SZ.BODY_TOP + scenCardH + 0.4, SZ.BODY_BOT - 0.7);
    if (discY + 0.6 <= SZ.BODY_BOT) {
      addCard(s, SZ.MARGIN, discY, SZ.CW, 0.6, T, T.gold);
      s.addText("💬  Discussion: What would you do in this scenario?", {
        x: 0.85, y: discY + 0.05, w: 8.3, h: 0.5, fontSize: 18, color: T.gold, fontFace: "Arial", italic: true, valign: "middle",
      });
    }

    addSlideNum(s, 8, TOTAL, T);
    addFooter(s, ftr, T, branded);
    s.addNotes(`Scenario:\n${concept.realWorldExample}\n\nDiscussion prompts:\n- What happened?\n- What was the impact?\n- How to prevent?`);
  }

  // ── S9: HANDS-ON LAB ─────────────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, T.emerald, T);
    addTitle(s, "Hands-On Lab", T, T.emerald);

    // Lab title
    s.addText(concept.project.title, { x: SZ.MARGIN, y: SZ.BODY_TOP, w: SZ.CW, h: 0.45, fontSize: 24, color: T.emerald, fontFace: "Arial", bold: true });

    // Description bullets
    const labBullets = toBullets(concept.project.description, 3);
    const labSpacing = Math.min(0.6, (3.5 - 1.8) / Math.max(labBullets.length, 1));
    labBullets.forEach((b, i) => {
      s.addText(`•  ${b}`, { x: SZ.MARGIN, y: 1.8 + i * labSpacing, w: SZ.CW, h: 0.5, fontSize: 20, color: T.white, fontFace: "Arial" });
    });

    // Tools card — clamped
    const toolsY = Math.min(1.8 + labBullets.length * labSpacing + 0.3, SZ.BODY_BOT - 1.8);
    addCard(s, SZ.MARGIN, toolsY, SZ.CW, 0.85, T, T.accent);
    s.addText("Tools Required", { x: 0.85, y: toolsY + 0.05, w: 2.5, h: 0.3, fontSize: 12, color: T.accent, fontFace: "Arial", bold: true });
    s.addText(concept.project.tools.join("  ·  "), { x: 0.85, y: toolsY + 0.35, w: 8.3, h: 0.4, fontSize: 20, color: T.white, fontFace: "Arial" });

    // Expected outcome — clamped
    const outY = Math.min(toolsY + 1.05, SZ.BODY_BOT - 0.65);
    if (outY + 0.6 <= SZ.BODY_BOT) {
      addCard(s, SZ.MARGIN, outY, SZ.CW, 0.6, T, T.emerald);
      s.addText(`✓  Expected: ${shortenTo(concept.project.expectedOutcome, 12)}`, {
        x: 0.85, y: outY + 0.05, w: 8.3, h: 0.5, fontSize: 16, color: T.emerald, fontFace: "Arial", valign: "middle",
      });
    }

    addSlideNum(s, 9, TOTAL, T);
    addFooter(s, ftr, T, branded);
    s.addNotes(`Lab: ${concept.project.title}\n${concept.project.description}\nTools: ${concept.project.tools.join(", ")}\nOutcome: ${concept.project.expectedOutcome}`);
  }

  // ── S10: LAB PROCEDURE ───────────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, T.emerald, T);
    addTitle(s, "Lab Procedure", T, T.emerald);

    const steps = concept.project.steps.slice(0, 5);
    const stepSpacing = Math.min(1.0, (SZ.BODY_BOT - SZ.BODY_TOP) / steps.length);

    steps.forEach((step, i) => {
      const yPos = SZ.BODY_TOP + i * stepSpacing;
      // Step badge
      s.addShape("roundRect" as any, { x: SZ.MARGIN, y: yPos + 0.05, w: 0.85, h: 0.4, fill: { color: T.emerald }, rectRadius: 0.05 });
      s.addText(`Step ${i + 1}`, { x: SZ.MARGIN, y: yPos + 0.05, w: 0.85, h: 0.4, fontSize: 11, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
      // Step text
      s.addText(shortenTo(step, 12), { x: 1.55, y: yPos, w: 7.95, h: 0.5, fontSize: 20, color: T.white, fontFace: "Arial", valign: "middle" });
      // Separator
      if (i < steps.length - 1) {
        s.addShape("rect" as any, { x: 1.55, y: yPos + stepSpacing * 0.85, w: 7.95, h: 0.005, fill: { color: T.border } });
      }
    });

    addSlideNum(s, 10, TOTAL, T);
    addFooter(s, ftr, T, branded);
    s.addNotes(`Full procedure:\n${concept.project.steps.map((st, i) => `Step ${i + 1}: ${st}`).join("\n")}\n\nAllow 5–10 minutes.`);
  }

  // ── S11: ASSESSMENT QUESTIONS ────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, T.gold, T);
    addTitle(s, "Assessment Questions", T, T.gold);

    const quizItems = concept.quiz.slice(0, 2);
    const qAvailH = SZ.BODY_BOT - SZ.BODY_TOP;
    const qCardH = Math.min(2.2, (qAvailH - 0.3) / quizItems.length);
    const qGap = Math.min(0.3, (qAvailH - quizItems.length * qCardH) / Math.max(quizItems.length, 1));

    quizItems.forEach((q, qi) => {
      const baseY = SZ.BODY_TOP + qi * (qCardH + qGap);
      if (baseY + qCardH > SZ.BODY_BOT) return;
      addCard(s, SZ.MARGIN, baseY, SZ.CW, qCardH, T, T.gold);
      s.addText(`Q${qi + 1}.  ${shortenTo(q.question, 12)}`, {
        x: 0.85, y: baseY + 0.15, w: 8.3, h: 0.45, fontSize: 22, color: T.white, fontFace: "Arial", bold: true,
      });
      const optSpacing = Math.min(0.35, (qCardH - 0.7) / q.options.length);
      q.options.forEach((opt, oi) => {
        const optY = baseY + 0.65 + oi * optSpacing;
        if (optY + 0.3 > baseY + qCardH) return;
        const letter = String.fromCharCode(65 + oi);
        s.addText(`${letter})  ${shortenTo(opt, 10)}`, {
          x: 1.2, y: optY, w: 7.9, h: 0.3, fontSize: 18, color: T.muted, fontFace: "Arial",
        });
      });
    });

    addSlideNum(s, 11, TOTAL, T);
    addFooter(s, ftr, T, branded);
    s.addNotes(`ANSWER KEY:\n${concept.quiz.map((q, qi) => `Q${qi + 1}: ${String.fromCharCode(65 + q.correctIndex)}) ${q.options[q.correctIndex]}`).join("\n")}`);
  }

  // ── S12: ROLE RELEVANCE ──────────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, dayInfo.color, T);
    addTitle(s, "Role Relevance", T, dayInfo.color);
    addSubtitle(s, "How this concept applies across cybersecurity roles", T);

    const roles = [
      { role: "SOC Analyst", use: `Monitors ${concept.title} in alerts`, icon: "🔍" },
      { role: "Security Engineer", use: `Implements ${concept.title} controls`, icon: "🛡" },
      { role: "Incident Responder", use: `Investigates ${concept.title} events`, icon: "🚨" },
      { role: "Threat Hunter", use: `Hunts threats via ${concept.title}`, icon: "🎯" },
      { role: "GRC Analyst", use: `Maps ${concept.title} to compliance`, icon: "📋" },
    ];

    const roleSpacing = Math.min(0.95, (SZ.BODY_BOT - SZ.BODY_TOP) / roles.length);
    roles.forEach((r, i) => {
      const yPos = SZ.BODY_TOP + i * roleSpacing;
      const roleColors = [dayInfo.color, T.accent, T.primary, T.emerald, T.gold];
      // Role badge
      s.addShape("roundRect" as any, { x: SZ.MARGIN, y: yPos + 0.05, w: 2.4, h: roleSpacing * 0.65, fill: { color: roleColors[i] }, rectRadius: 0.06 });
      s.addText(r.role, { x: SZ.MARGIN, y: yPos + 0.05, w: 2.4, h: roleSpacing * 0.65, fontSize: 16, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
      // Usage
      s.addText(shortenTo(r.use, 8), { x: 3.2, y: yPos + 0.05, w: 6.3, h: roleSpacing * 0.65, fontSize: 20, color: T.white, fontFace: "Arial", valign: "middle" });
    });

    addSlideNum(s, 12, TOTAL, T);
    addFooter(s, ftr, T, branded);
    s.addNotes(`Role relevance:\n${roles.map(r => `${r.role}: ${r.use}`).join("\n")}`);
  }

  // ── S13: GLOSSARY ────────────────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, T.accent, T);
    addTitle(s, "Glossary", T, T.accent);

    const terms = glossaryTerms.slice(0, 6);
    const termSpacing = Math.min(0.82, (SZ.BODY_BOT - SZ.BODY_TOP) / Math.max(terms.length, 1));

    terms.forEach((g, i) => {
      const yPos = SZ.BODY_TOP + i * termSpacing;
      // Bullet indicator
      s.addShape("ellipse" as any, { x: SZ.MARGIN, y: yPos + 0.12, w: 0.2, h: 0.2, fill: { color: T.accent } });
      s.addText(g.term, { x: 0.85, y: yPos, w: 2.5, h: termSpacing * 0.7, fontSize: 20, color: T.accent, fontFace: "Arial", bold: true, valign: "middle" });
      s.addText(shortenTo(g.definition, 12), { x: 3.5, y: yPos, w: 6.0, h: termSpacing * 0.7, fontSize: 18, color: T.white, fontFace: "Arial", valign: "middle" });
    });

    if (glossaryTerms.length > 6) {
      s.addNotes(`Additional terms:\n${glossaryTerms.slice(6).map(g => `${g.term}: ${g.definition}`).join("\n")}`);
    }

    addSlideNum(s, 13, TOTAL, T);
    addFooter(s, ftr, T, branded);
  }

  // ── S14: KEY TAKEAWAYS (RECAP) ───────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, dayInfo.color, T);
    addBottomAccent(s, dayInfo.color);
    addTitle(s, "Key Takeaways", T, dayInfo.color);

    const takeaways = [
      { label: "Definition", text: shortenTo(concept.definition.split(".")[0], 10) },
      { label: "Key Term", text: glossaryTerms[0]?.term || concept.title },
      { label: "Core Mechanism", text: shortenTo(concept.keyPoints[0] || "", 10) },
      { label: "Security", text: shortenTo(concept.securityRelevance.split(".")[0], 10) },
      { label: "Lab", text: shortenTo(concept.project.title, 8) },
    ];

    const tkSpacing = Math.min(0.95, (SZ.BODY_BOT - SZ.BODY_TOP - 0.3) / takeaways.length);
    takeaways.forEach((tk, i) => {
      const yPos = SZ.BODY_TOP + i * tkSpacing;
      const colors = [dayInfo.color, T.accent, T.primary, T.rose, T.emerald];
      s.addShape("rect" as any, { x: SZ.MARGIN, y: yPos + 0.05, w: 0.06, h: tkSpacing * 0.65, fill: { color: colors[i] } });
      s.addText(tk.label, { x: 0.7, y: yPos, w: 1.8, h: tkSpacing * 0.7, fontSize: 14, color: colors[i], fontFace: "Arial", bold: true, valign: "middle" });
      s.addText(tk.text, { x: 2.6, y: yPos, w: 6.9, h: tkSpacing * 0.7, fontSize: 20, color: T.white, fontFace: "Arial", valign: "middle" });
    });

    // Closing brand
    if (branded) {
      addCard(s, SZ.MARGIN, 6.0, SZ.CW, 0.45, T);
      s.addText("ShadowXLab  ·  Centre for Cybersecurity Excellence", {
        x: SZ.MARGIN, y: 6.0, w: SZ.CW, h: 0.45, fontSize: 11, color: T.accent, fontFace: "Arial", align: "center", valign: "middle",
      });
    }

    addSlideNum(s, 14, TOTAL, T);
    addFooter(s, ftr, T, branded);
    s.addNotes(`Recap:\nDefinition: ${concept.definition}\nKey points: ${concept.keyPoints.join("; ")}\nLab: ${concept.project.title}`);
  }

  return pptx;
}

// ═══════════════════════════════════════════════════════════
// DAY MODULE DECK — 17 slides
// ═══════════════════════════════════════════════════════════

export function generateDayModulePPT(concepts: ConceptContent[], dayNumber: number, opts: PPTOptions = {}) {
  const branded = opts.branded !== false;
  const T = branded ? BRAND : NOBRAND;
  const dayInfo = DAY_COLORS[dayNumber] || { color: T.primary, label: `Day ${dayNumber}`, zone: "Enterprise", zoneVlan: "" };
  const TOTAL = 17;
  const programName = branded ? "ShadowXLab — Industry Oriented Cybersecurity Foundation Program" : "Industry Oriented Cybersecurity Foundation Program";

  const pptx = new PptxGenJS();
  pptx.author = branded ? "ShadowXLab" : "Instructor";
  pptx.company = branded ? "ShadowXLab – Centre for Cybersecurity Excellence" : "Cybersecurity Foundation Program";
  pptx.title = `Module ${dayNumber}: ${dayInfo.label}`;
  pptx.layout = "LAYOUT_16x9";

  // ── S1: TITLE ────────────────────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, dayInfo.color, T);
    addBottomAccent(s, dayInfo.color);
    s.addShape("rect" as any, { x: 0, y: 0.08, w: 0.08, h: 7.34, fill: { color: dayInfo.color + "40" } });

    if (branded) {
      s.addText("SHADOWXLAB", { x: 0.6, y: 0.8, w: 8.8, h: 0.4, fontSize: 12, color: T.accent, fontFace: "Arial", bold: true, charSpacing: 6 });
    }
    s.addText(`MODULE ${dayNumber}`, { x: 0.6, y: 2.0, w: 8.8, h: 0.45, fontSize: 14, color: dayInfo.color, fontFace: "Arial", bold: true, charSpacing: 4 });
    s.addText(`Day ${dayNumber}: ${dayInfo.label}`, { x: 0.6, y: 2.5, w: 8.8, h: 0.9, fontSize: 34, color: T.white, fontFace: "Arial", bold: true });
    s.addShape("rect" as any, { x: 0.6, y: 3.5, w: 2.0, h: 0.04, fill: { color: dayInfo.color } });
    s.addText(programName, { x: 0.6, y: 3.7, w: 8.8, h: 0.35, fontSize: 12, color: T.muted, fontFace: "Arial" });
    s.addText(`${concepts.length} Concepts  ·  ${concepts.length} Labs  ·  ${concepts.length * 2} Quiz Questions`, {
      x: 0.6, y: 4.5, w: 8.8, h: 0.4, fontSize: 16, color: dayInfo.color, fontFace: "Arial",
    });

    addSlideNum(s, 1, TOTAL, T);
    addFooter(s, "", T, branded);
    s.addNotes(`Module ${dayNumber}: ${dayInfo.label}\n${concepts.length} concepts, ${concepts.length} labs.\nZone: ${dayInfo.zone} (${dayInfo.zoneVlan})`);
  }

  // ── S2: ASTRANOVA CONTEXT ────────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, T.primary, T);
    addTitle(s, "AstraNova Enterprise Context", T, T.primary);
    addSubtitle(s, "Digital twin learning environment", T);

    const profile = [
      "AstraNova Inc. — 1,200 employees",
      "Hybrid cloud: Azure + AWS + On-prem",
      "24/7 SOC with L1/L2/L3 analysts",
      "CrowdStrike, Palo Alto, Splunk stack",
      `Today's Zone: ${dayInfo.zone}`,
    ];
    addBullets(s, profile, T, { startY: SZ.BODY_TOP, fontSize: 22 });

    addSlideNum(s, 2, TOTAL, T);
    addFooter(s, `Module ${dayNumber}: ${dayInfo.label}`, T, branded);
    s.addNotes(`AstraNova profile:\n- 1,200 employees, 4 offices\n- On-prem DC + Azure + AWS\n- 10Gbps backbone, VLANs 5/50/100\n- CrowdStrike EDR, Palo Alto FW, Splunk SIEM\n- 24/7 SOC\n\nZone: ${dayInfo.zone} (${dayInfo.zoneVlan})`);
  }

  // ── S3–14: ONE PER CONCEPT ───────────────────────
  concepts.forEach((concept, ci) => {
    const slideNum = 3 + ci;
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, dayInfo.color, T);

    // Number badge + title
    s.addShape("ellipse" as any, { x: 0.3, y: 0.18, w: 0.5, h: 0.5, fill: { color: dayInfo.color } });
    s.addText(`${ci + 1}`, { x: 0.3, y: 0.18, w: 0.5, h: 0.5, fontSize: 16, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
    s.addText(concept.title, { x: 0.95, y: 0.15, w: 8.5, h: 0.55, fontSize: 26, color: T.white, fontFace: "Arial", bold: true, valign: "middle" });

    // LEFT COLUMN: Definition + Key Insight (within y: 0.9 – 4.2)
    const leftW = 5.5;

    // Definition card
    const defBullets = toBullets(concept.definition, 2);
    addCard(s, 0.3, 0.9, leftW, defBullets.length * 0.55 + 0.5, T, dayInfo.color);
    s.addText("DEFINITION", { x: 0.55, y: 0.95, w: 2, h: 0.25, fontSize: 9, color: dayInfo.color, fontFace: "Arial", bold: true });
    defBullets.forEach((b, i) => {
      s.addText(`•  ${b}`, { x: 0.55, y: 1.2 + i * 0.5, w: leftW - 0.45, h: 0.45, fontSize: 16, color: T.white, fontFace: "Arial" });
    });

    // Key points (compact, y: 2.3 – 4.0)
    const kpStartY = 0.9 + defBullets.length * 0.55 + 0.65;
    s.addText("KEY POINTS", { x: 0.3, y: kpStartY, w: 2, h: 0.25, fontSize: 9, color: dayInfo.color, fontFace: "Arial", bold: true });
    concept.keyPoints.slice(0, 3).forEach((kp, ki) => {
      s.addText(`▸ ${shortenTo(kp, 8)}`, { x: 0.45, y: kpStartY + 0.3 + ki * 0.4, w: leftW - 0.15, h: 0.35, fontSize: 14, color: T.white, fontFace: "Arial" });
    });

    // Security insight — clamped to not exceed bottomY area
    const secY = Math.min(kpStartY + 0.3 + 3 * 0.4 + 0.2, 4.0);
    if (secY + 0.65 <= 5.0) {
      addCard(s, 0.3, secY, leftW, 0.65, T, T.rose);
      s.addText("SECURITY", { x: 0.55, y: secY + 0.05, w: 1.5, h: 0.2, fontSize: 8, color: T.rose, fontFace: "Arial", bold: true });
      s.addText(shortenTo(concept.securityRelevance.split(".")[0], 10), {
        x: 0.55, y: secY + 0.25, w: leftW - 0.45, h: 0.35, fontSize: 13, color: T.white, fontFace: "Arial",
      });
    }

    // RIGHT COLUMN: Mini diagram (y: 0.9 – 4.6)
    const rightX = 6.1;
    const rightW = 3.6;
    addCard(s, rightX, 0.9, rightW, secY + 0.65 - 0.9, T);
    s.addText("DIAGRAM", { x: rightX + 0.2, y: 0.95, w: 2, h: 0.25, fontSize: 9, color: dayInfo.color, fontFace: "Arial", bold: true });

    const miniItems = concept.keyPoints.slice(0, 4);
    const diagramH = secY + 0.65 - 0.9 - 0.5;
    const miniSpacing = Math.min(0.7, diagramH / miniItems.length);
    const miniColors = [dayInfo.color, T.accent, T.primary, T.emerald];

    miniItems.forEach((item, di) => {
      const boxY = 1.3 + di * miniSpacing;
      s.addShape("roundRect" as any, { x: rightX + 0.15, y: boxY, w: rightW - 0.3, h: miniSpacing * 0.6, fill: { color: miniColors[di] }, rectRadius: 0.05 });
      s.addText(shortenTo(item, 5), { x: rightX + 0.25, y: boxY, w: rightW - 0.5, h: miniSpacing * 0.6, fontSize: 10, color: T.bg, fontFace: "Arial", bold: true, valign: "middle" });
      if (di < miniItems.length - 1) {
        s.addText("↓", { x: rightX + rightW / 2 - 0.15, y: boxY + miniSpacing * 0.6, w: 0.3, h: miniSpacing * 0.35, fontSize: 12, color: T.muted, fontFace: "Arial", align: "center" });
      }
    });

    // BOTTOM ROW: Lab + Scenario — clamped to safe zone
    const bottomY = Math.min(secY + 0.85, SZ.BODY_BOT - 0.65);

    // Lab card
    addCard(s, 0.3, bottomY, 4.6, 0.55, T, T.emerald);
    s.addText(`Lab: ${shortenTo(concept.project.title, 6)}`, { x: 0.55, y: bottomY + 0.05, w: 4.1, h: 0.2, fontSize: 12, color: T.emerald, fontFace: "Arial", bold: true });
    s.addText(concept.project.tools.join(" · "), { x: 0.55, y: bottomY + 0.28, w: 4.1, h: 0.2, fontSize: 10, color: T.accent, fontFace: "Arial" });

    // Scenario card
    addCard(s, 5.1, bottomY, 4.6, 0.55, T, T.primary);
    s.addText("Scenario", { x: 5.35, y: bottomY + 0.05, w: 2, h: 0.2, fontSize: 10, color: T.primary, fontFace: "Arial", bold: true });
    s.addText(shortenTo(concept.realWorldExample, 8), { x: 5.35, y: bottomY + 0.28, w: 4.1, h: 0.2, fontSize: 10, color: T.white, fontFace: "Arial" });

    addSlideNum(s, slideNum, TOTAL, T);
    addFooter(s, concept.title, T, branded);
    s.addNotes(`${concept.title}\n\nDefinition: ${concept.definition}\nWhy: ${concept.whyItMatters}\nKey points:\n${concept.keyPoints.join("\n")}\nSecurity: ${concept.securityRelevance}\nScenario: ${concept.realWorldExample}\nLab: ${concept.project.title}\n${concept.project.steps.map((st, i) => `Step ${i + 1}: ${st}`).join("\n")}`);
  });

  // ── S15: LAB WALKTHROUGH ─────────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, T.emerald, T);
    addTitle(s, `Lab Walkthrough — ${dayInfo.zone}`, T, T.emerald);
    addSubtitle(s, "Hands-on labs for every concept", T);

    concepts.forEach((concept, ci) => {
      const col = ci < 6 ? 0 : 1;
      const row = ci < 6 ? ci : ci - 6;
      const xBase = col === 0 ? 0.3 : 5.15;
      const yBase = SZ.BODY_TOP + row * 0.85;

      if (yBase + 0.7 > SZ.BODY_BOT) return; // Safety: skip if out of bounds

      addCard(s, xBase, yBase, 4.55, 0.7, T, T.emerald);
      s.addShape("ellipse" as any, { x: xBase + 0.15, y: yBase + 0.17, w: 0.3, h: 0.3, fill: { color: T.emerald } });
      s.addText(`${ci + 1}`, { x: xBase + 0.15, y: yBase + 0.17, w: 0.3, h: 0.3, fontSize: 10, color: T.bg, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
      s.addText(shortenTo(concept.project.title, 6), { x: xBase + 0.55, y: yBase + 0.05, w: 3.8, h: 0.3, fontSize: 11, color: T.white, fontFace: "Arial", bold: true });
      s.addText(concept.project.tools.join(" · "), { x: xBase + 0.55, y: yBase + 0.38, w: 3.8, h: 0.22, fontSize: 8, color: T.accent, fontFace: "Arial" });
    });

    addSlideNum(s, 15, TOTAL, T);
    addFooter(s, `Module ${dayNumber}: Labs`, T, branded);
    s.addNotes(`Labs:\n${concepts.map((c, i) => `${i + 1}. ${c.project.title} — ${c.project.tools.join(", ")}`).join("\n")}`);
  }

  // ── S16: QUIZ QUESTIONS ──────────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, T.gold, T);
    addTitle(s, "Assessment Questions", T, T.gold);

    concepts.forEach((concept, ci) => {
      const col = ci < 6 ? 0 : 1;
      const row = ci < 6 ? ci : ci - 6;
      const xBase = col === 0 ? 0.3 : 5.15;
      const yBase = SZ.BODY_TOP + row * 0.85;

      if (yBase + 0.8 > SZ.BODY_BOT) return;

      const q = concept.quiz[0];
      s.addText(`Q${ci + 1}.`, { x: xBase, y: yBase, w: 0.4, h: 0.22, fontSize: 11, color: T.gold, fontFace: "Arial", bold: true });
      s.addText(shortenTo(q.question, 8), { x: xBase + 0.4, y: yBase, w: 4.1, h: 0.22, fontSize: 10, color: T.white, fontFace: "Arial", bold: true });
      q.options.forEach((opt, oi) => {
        const letter = String.fromCharCode(65 + oi);
        s.addText(`${letter}) ${shortenTo(opt, 6)}`, { x: xBase + 0.4, y: yBase + 0.25 + oi * 0.14, w: 4.1, h: 0.14, fontSize: 8, color: T.muted, fontFace: "Arial" });
      });
    });

    // Answer key bar
    addCard(s, 0.3, SZ.BODY_BOT, 9.4, 0.3, T, T.gold);
    const ansKey = concepts.map((c, ci) => `Q${ci + 1}: ${String.fromCharCode(65 + c.quiz[0].correctIndex)}`).join("   ");
    s.addText(`Answer Key:  ${ansKey}`, { x: 0.55, y: SZ.BODY_BOT + 0.02, w: 9, h: 0.26, fontSize: 8, color: T.gold, fontFace: "Arial" });

    addSlideNum(s, 16, TOTAL, T);
    addFooter(s, `Module ${dayNumber}: Assessment`, T, branded);
    s.addNotes(`Full answer key:\n${concepts.map((c, ci) => c.quiz.map((q, qi) => `Q${ci * 2 + qi + 1}: ${q.question} → ${String.fromCharCode(65 + q.correctIndex)}) ${q.options[q.correctIndex]}`).join("\n")).join("\n")}`);
  }

  // ── S17: SUMMARY ─────────────────────────────────
  {
    const s = pptx.addSlide();
    addBg(s, T);
    addTopBar(s, dayInfo.color, T);
    addBottomAccent(s, dayInfo.color);
    addTitle(s, "Summary & Key Takeaways", T, dayInfo.color);
    s.addText(`Day ${dayNumber}: ${dayInfo.label}`, { x: SZ.MARGIN, y: SZ.SUB_Y, w: SZ.CW, h: 0.25, fontSize: 13, color: dayInfo.color, fontFace: "Arial" });

    concepts.forEach((concept, ci) => {
      const col = ci < 6 ? 0 : 1;
      const row = ci < 6 ? ci : ci - 6;
      const xBase = col === 0 ? 0.3 : 5.15;
      const yBase = SZ.BODY_TOP + row * 0.82;

      if (yBase + 0.7 > SZ.BODY_BOT) return;

      s.addShape("rect" as any, { x: xBase, y: yBase, w: 0.06, h: 0.65, fill: { color: dayInfo.color } });
      s.addText(`${ci + 1}. ${concept.title}`, { x: xBase + 0.15, y: yBase, w: 4.3, h: 0.28, fontSize: 11, color: T.white, fontFace: "Arial", bold: true });
      s.addText(shortenTo(concept.definition.split(".")[0] + ".", 10), { x: xBase + 0.15, y: yBase + 0.3, w: 4.3, h: 0.3, fontSize: 9, color: T.muted, fontFace: "Arial" });
    });

    if (branded) {
      addCard(s, 0.3, 6.2, 9.4, 0.4, T);
      s.addText("ShadowXLab  ·  Centre for Cybersecurity Excellence", { x: 0.3, y: 6.2, w: 9.4, h: 0.4, fontSize: 10, color: T.accent, fontFace: "Arial", align: "center", valign: "middle" });
    }

    addSlideNum(s, 17, TOTAL, T);
    addFooter(s, `Module ${dayNumber}: Summary`, T, branded);
    s.addNotes(`Summary:\n${concepts.map((c, i) => `${i + 1}. ${c.title}: ${c.definition.split(".")[0]}.`).join("\n")}`);
  }

  return pptx;
}

// ═══════════════════════════════════════════════════════════
// Download helpers
// ═══════════════════════════════════════════════════════════

export async function downloadConceptPPT(concept: ConceptContent, opts: PPTOptions = {}) {
  const pptx = generateConceptPPT(concept, opts);
  const prefix = opts.branded !== false ? "ShadowXLab" : "CyberFoundation";
  await pptx.writeFile({ fileName: `${prefix}_Day${concept.day}_${concept.title.replace(/[^a-zA-Z0-9]/g, "_")}` });
}

export async function downloadDayPPT(concepts: ConceptContent[], dayNumber: number, opts: PPTOptions = {}) {
  const pptx = generateDayModulePPT(concepts, dayNumber, opts);
  const dayInfo = DAY_COLORS[dayNumber] || { label: `Day ${dayNumber}` };
  const prefix = opts.branded !== false ? "ShadowXLab" : "CyberFoundation";
  await pptx.writeFile({ fileName: `${prefix}_Module${dayNumber}_${dayInfo.label.replace(/\s+/g, "_")}` });
}
