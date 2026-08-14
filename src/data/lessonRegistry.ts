// ================================================================
// Lesson Registry
// Maps roadmap classes (C01..C55) to interactive lesson assets.
// The standalone HTML in /public/lessons is the source of truth;
// the LMS viewer embeds it and layers platform capabilities on top.
// ================================================================
import { roadmapMonths } from "@/data/roadmapCurriculum";

export interface LessonEntry {
  code: string;
  title: string;
  lab: string;
  tools: string[];
  role: string;
  monthLabel: string;
  /** Public path to the self-contained standalone HTML lesson (if authored). */
  htmlPath?: string;
  /** Public path to an interactive standalone simulation lab (if authored). */
  simPath?: string;
  estimatedMinutes?: number;
}

/** Codes that have a fully authored standalone HTML lesson. */
export const LESSON_HTML: Record<string, { path: string; minutes: number }> = {
  C01: { path: "/lessons/c01-cybersecurity-fundamentals.html", minutes: 90 },
  C02: { path: "/lessons/c02-networking-fundamentals.html", minutes: 90 },
};

/** Codes that have an interactive standalone simulation lab. */
export const LESSON_SIM: Record<string, string> = {
  C02: "/lessons/c02-network-simulation-lab.html",
};

export const lessonOrder: LessonEntry[] = roadmapMonths.flatMap((m) =>
  m.classes.map((c) => ({
    code: c.code,
    title: c.title,
    lab: c.lab,
    tools: c.tools,
    role: c.role,
    monthLabel: m.label,
    htmlPath: LESSON_HTML[c.code]?.path,
    simPath: LESSON_SIM[c.code],
    estimatedMinutes: LESSON_HTML[c.code]?.minutes,
  })),
);


export const getLesson = (code?: string) =>
  lessonOrder.find((l) => l.code.toLowerCase() === (code || "").toLowerCase());

export const getLessonNeighbours = (code?: string) => {
  const i = lessonOrder.findIndex((l) => l.code.toLowerCase() === (code || "").toLowerCase());
  return {
    prev: i > 0 ? lessonOrder[i - 1] : null,
    next: i >= 0 && i < lessonOrder.length - 1 ? lessonOrder[i + 1] : null,
    index: i,
    total: lessonOrder.length,
  };
};

/** Section labels emitted by the standalone lesson bridge. */
export const LESSON_SECTION_LABELS: Record<string, string> = {
  timeline: "Class Timeline",
  cia: "CIA Triad",
  osi: "OSI & TCP/IP",
  threats: "Threat Landscape",
  casestudy: "Breach Case Study",
  mitre: "MITRE ATT&CK",
  cve: "CVE / CVSS",
  ports: "Ports & Protocols",
  subnet: "Subnetting",
  labs: "Hands-On Labs",
  quiz: "Knowledge Check",
};

/** Ordered section ids per lesson (matches the standalone HTML bridge). */
export const LESSON_SECTIONS: Record<string, string[]> = {
  C01: ["timeline", "cia", "threats", "casestudy", "mitre", "cve", "labs", "quiz"],
  C02: ["timeline", "osi", "threats", "casestudy", "ports", "subnet", "labs", "quiz"],
};

export const getLessonSections = (code?: string) =>
  LESSON_SECTIONS[(code || "").toUpperCase()] ?? Object.keys(LESSON_SECTION_LABELS);
