// ================================================================
// SHADOWXLAB - Course TOC PDF Generator
// Professional branded Table of Contents for all courses
// ================================================================

import jsPDF from 'jspdf';
import { courses, CourseCode } from '@/data/courses';
import { modules as socModules } from '@/data/modules';
import { ccnaModules } from '@/data/ccnaModules';
import { cehModules } from '@/data/cehModules';
import { itsmModules } from '@/data/itsmModules';
import { linuxModules } from '@/data/linuxModules';
import { blockchainModules } from '@/data/blockchainModules';
import { cyberopsModules } from '@/data/cyberopsModules';
import { eopsModules } from '@/data/enterpriseOpsModules';
import { msecModules } from '@/data/msecModules';
import { vaptModules } from '@/data/vaptModules';

interface TocModule {
  id: number;
  title: string;
  subtitle: string;
  duration: string;
  labs: number;
  topics: string[];
  stage: string;
}

interface TocCourse {
  code: CourseCode;
  name: string;
  shortName: string;
  tagline: string;
  moduleCount: number;
  labCount: number;
  estimatedHours: number;
  certificationAlignment: string[];
  modules: TocModule[];
}

function getAllCoursesWithModules(): TocCourse[] {
  const mapModules = (mods: any[]): TocModule[] =>
    mods.map(m => ({
      id: m.id,
      title: m.title,
      subtitle: m.subtitle,
      duration: m.duration,
      labs: m.labs,
      topics: m.topics || [],
      stage: m.stage,
    }));

  const courseModuleMap: Record<CourseCode, any[]> = {
    soc: socModules,
    ccna: ccnaModules,
    cissp: msecModules,
    ceh: cehModules,
    itsm: itsmModules,
    linux: linuxModules,
    blockchain: blockchainModules,
    cyberops: cyberopsModules,
    enterprise_ops: eopsModules,
  };

  return Object.entries(courses)
    .filter(([, c]) => c.isActive)
    .map(([code, c]) => ({
      code: code as CourseCode,
      name: c.name,
      shortName: c.shortName,
      tagline: c.tagline,
      moduleCount: c.moduleCount,
      labCount: c.labCount,
      estimatedHours: c.estimatedHours,
      certificationAlignment: c.certificationAlignment,
      modules: mapModules(courseModuleMap[code as CourseCode] || []),
    }));
}

// Color palette per course (RGB)
const courseColors: Record<string, [number, number, number]> = {
  soc: [99, 102, 241],      // indigo
  ccna: [6, 182, 212],      // cyan
  cissp: [245, 158, 11],    // amber
  ceh: [239, 68, 68],       // red
  itsm: [139, 92, 246],     // violet
  linux: [16, 185, 129],    // emerald
  blockchain: [251, 191, 36], // amber-gold
  cyberops: [249, 115, 22], // orange
  enterprise_ops: [99, 102, 241], // indigo
};

export function generateCourseTOCPdf(singleCourse?: CourseCode) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pw = 210;
  const ph = 297;
  const margin = 18;
  const contentW = pw - margin * 2;
  let y = 0;

  const allCourses = getAllCoursesWithModules();
  const coursesToRender = singleCourse
    ? allCourses.filter(c => c.code === singleCourse)
    : allCourses;

  // ─── COVER PAGE ───
  drawCoverPage(doc, pw, ph, singleCourse ? coursesToRender[0] : undefined);
  
  // ─── OVERVIEW PAGE (multi-course only) ───
  if (!singleCourse) {
    doc.addPage();
    drawOverviewPage(doc, pw, ph, margin, contentW, coursesToRender);
  }

  // ─── PER-COURSE TOC PAGES ───
  coursesToRender.forEach((course, ci) => {
    doc.addPage();
    y = drawCourseHeader(doc, pw, margin, course);
    
    course.modules.forEach((mod, mi) => {
      const blockH = 12 + Math.ceil(mod.topics.length / 3) * 4;
      if (y + blockH > ph - 25) {
        drawFooter(doc, pw, ph, course.shortName);
        doc.addPage();
        y = margin + 5;
        // continuation header
        doc.setFontSize(8);
        doc.setTextColor(120, 120, 120);
        doc.text(`${course.shortName} — Table of Contents (continued)`, margin, y);
        y += 8;
      }
      y = drawModuleEntry(doc, margin, contentW, y, mod, course.code);
    });

    drawFooter(doc, pw, ph, course.shortName);
  });

  // ─── BACK COVER ───
  doc.addPage();
  drawBackCover(doc, pw, ph);

  const timestamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const suffix = singleCourse ? `-${singleCourse.toUpperCase()}` : '-AllCourses';
  doc.save(`ShadowXLab-TOC${suffix}-${timestamp}.pdf`);
}

// ─── DRAWING HELPERS ───

function drawCoverPage(doc: jsPDF, pw: number, ph: number, singleCourse?: TocCourse) {
  // Dark background
  doc.setFillColor(10, 10, 18);
  doc.rect(0, 0, pw, ph, 'F');

  // Accent bar top
  doc.setFillColor(99, 102, 241);
  doc.rect(0, 0, pw, 3, 'F');

  // Grid pattern (subtle)
  doc.setDrawColor(30, 30, 50);
  doc.setLineWidth(0.1);
  for (let i = 0; i < pw; i += 15) doc.line(i, 0, i, ph);
  for (let j = 0; j < ph; j += 15) doc.line(0, j, pw, j);

  // Logo area
  let y = 80;
  doc.setFontSize(10);
  doc.setTextColor(99, 102, 241);
  doc.text('S H A D O W X L A B', pw / 2, y, { align: 'center' });

  y += 20;
  doc.setFontSize(28);
  doc.setTextColor(255, 255, 255);
  doc.text(singleCourse ? singleCourse.name : 'Complete Course Catalog', pw / 2, y, { align: 'center' });

  y += 12;
  doc.setFontSize(14);
  doc.setTextColor(160, 160, 190);
  doc.text('Table of Contents', pw / 2, y, { align: 'center' });

  if (singleCourse) {
    y += 10;
    doc.setFontSize(10);
    doc.setTextColor(99, 102, 241);
    doc.text(singleCourse.tagline, pw / 2, y, { align: 'center' });

    y += 15;
    doc.setFontSize(9);
    doc.setTextColor(140, 140, 170);
    doc.text(`${singleCourse.moduleCount} Modules  |  ${singleCourse.labCount} Labs  |  ${singleCourse.estimatedHours}h Estimated`, pw / 2, y, { align: 'center' });
  }

  // Bottom info
  doc.setFontSize(8);
  doc.setTextColor(80, 80, 110);
  doc.text('www.shadowxlab.com', pw / 2, ph - 30, { align: 'center' });
  doc.text(`Generated: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}`, pw / 2, ph - 24, { align: 'center' });
  doc.text('CONFIDENTIAL — For Enrolled Students Only', pw / 2, ph - 18, { align: 'center' });

  // Accent bar bottom
  doc.setFillColor(99, 102, 241);
  doc.rect(0, ph - 3, pw, 3, 'F');
}

function drawOverviewPage(doc: jsPDF, pw: number, ph: number, margin: number, contentW: number, allCourses: TocCourse[]) {
  doc.setFillColor(250, 250, 252);
  doc.rect(0, 0, pw, ph, 'F');

  let y = margin + 5;
  doc.setFontSize(16);
  doc.setTextColor(20, 20, 40);
  doc.text('Program Overview', margin, y);

  y += 3;
  doc.setFillColor(99, 102, 241);
  doc.rect(margin, y, 40, 1, 'F');
  y += 10;

  const totalModules = allCourses.reduce((s, c) => s + c.modules.length, 0);
  const totalLabs = allCourses.reduce((s, c) => s + c.labCount, 0);
  const totalHours = allCourses.reduce((s, c) => s + c.estimatedHours, 0);

  doc.setFontSize(9);
  doc.setTextColor(80, 80, 100);
  doc.text(`${allCourses.length} Courses  •  ${totalModules} Modules  •  ${totalLabs} Labs  •  ${totalHours}+ Hours`, margin, y);
  y += 12;

  allCourses.forEach(course => {
    if (y + 18 > ph - 20) {
      drawFooter(doc, pw, ph, 'Overview');
      doc.addPage();
      doc.setFillColor(250, 250, 252);
      doc.rect(0, 0, pw, ph, 'F');
      y = margin;
    }

    const color = courseColors[course.code] || [99, 102, 241];

    // Course card
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(margin, y, contentW, 16, 2, 2, 'F');
    doc.setDrawColor(color[0], color[1], color[2]);
    doc.setLineWidth(0.4);
    doc.roundedRect(margin, y, contentW, 16, 2, 2, 'S');

    // Color accent bar
    doc.setFillColor(color[0], color[1], color[2]);
    doc.rect(margin, y, 3, 16, 'F');

    doc.setFontSize(10);
    doc.setTextColor(20, 20, 40);
    doc.text(course.name, margin + 7, y + 6);

    doc.setFontSize(7);
    doc.setTextColor(100, 100, 130);
    doc.text(`${course.modules.length} Modules  •  ${course.labCount} Labs  •  ${course.estimatedHours}h`, margin + 7, y + 11);

    doc.setFontSize(7);
    doc.setTextColor(color[0], color[1], color[2]);
    doc.text(course.certificationAlignment.slice(0, 3).join(' | '), pw - margin - 3, y + 6, { align: 'right' });

    y += 20;
  });

  drawFooter(doc, pw, ph, 'Overview');
}

function drawCourseHeader(doc: jsPDF, pw: number, margin: number, course: TocCourse): number {
  doc.setFillColor(250, 250, 252);
  doc.rect(0, 0, pw, 297, 'F');

  const color = courseColors[course.code] || [99, 102, 241];

  // Top accent
  doc.setFillColor(color[0], color[1], color[2]);
  doc.rect(0, 0, pw, 2, 'F');

  let y = margin + 5;

  // Course title block
  doc.setFillColor(color[0], color[1], color[2]);
  doc.roundedRect(margin, y - 3, pw - margin * 2, 22, 2, 2, 'F');

  doc.setFontSize(14);
  doc.setTextColor(255, 255, 255);
  doc.text(course.name, margin + 6, y + 6);

  doc.setFontSize(8);
  doc.setTextColor(230, 230, 255);
  doc.text(course.tagline, margin + 6, y + 13);

  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text(`${course.modules.length} Modules  |  ${course.labCount} Labs  |  ${course.estimatedHours}h`, pw - margin - 6, y + 6, { align: 'right' });

  y += 28;

  // Column headers
  doc.setFillColor(240, 240, 245);
  doc.rect(margin, y, pw - margin * 2, 7, 'F');
  doc.setFontSize(7);
  doc.setTextColor(80, 80, 110);
  doc.text('MODULE', margin + 4, y + 5);
  doc.text('TITLE', margin + 22, y + 5);
  doc.text('DURATION', pw - margin - 40, y + 5);
  doc.text('LABS', pw - margin - 15, y + 5);

  y += 11;
  return y;
}

function drawModuleEntry(doc: jsPDF, margin: number, contentW: number, y: number, mod: TocModule, courseCode: string): number {
  const color = courseColors[courseCode] || [99, 102, 241];

  // Module number badge
  doc.setFillColor(color[0], color[1], color[2]);
  doc.roundedRect(margin + 2, y - 3, 14, 6, 1.5, 1.5, 'F');
  doc.setFontSize(7);
  doc.setTextColor(255, 255, 255);
  doc.text(`M${mod.id}`, margin + 9, y + 1, { align: 'center' });

  // Title & subtitle
  doc.setFontSize(9);
  doc.setTextColor(20, 20, 40);
  doc.text(mod.title, margin + 22, y + 1);

  doc.setFontSize(7);
  doc.setTextColor(120, 120, 150);
  doc.text(mod.subtitle.substring(0, 60), margin + 22, y + 5.5);

  // Duration & labs
  doc.setFontSize(8);
  doc.setTextColor(80, 80, 110);
  const pw = 210;
  doc.text(`${mod.duration}h`, pw - margin - 38, y + 1);
  doc.text(`${mod.labs}`, pw - margin - 12, y + 1);

  y += 9;

  // Topics (compact row)
  if (mod.topics.length > 0) {
    doc.setFontSize(6);
    doc.setTextColor(color[0], color[1], color[2]);
    const topicStr = mod.topics.slice(0, 6).join('  •  ');
    const maxW = contentW - 24;
    const lines = doc.splitTextToSize(topicStr, maxW);
    doc.text(lines.slice(0, 2), margin + 22, y);
    y += lines.slice(0, 2).length * 3.5;
  }

  // Separator
  doc.setDrawColor(230, 230, 240);
  doc.setLineWidth(0.2);
  doc.line(margin + 22, y + 1, margin + contentW, y + 1);
  y += 4;

  return y;
}

function drawFooter(doc: jsPDF, pw: number, ph: number, section: string) {
  const pages = doc.getNumberOfPages();
  doc.setFillColor(240, 240, 245);
  doc.rect(0, ph - 12, pw, 12, 'F');

  doc.setFontSize(6);
  doc.setTextColor(120, 120, 140);
  doc.text('ShadowXLab — Cybersecurity Training Platform', 18, ph - 5);
  doc.text(section, pw / 2, ph - 5, { align: 'center' });
  doc.text(`Page ${pages}`, pw - 18, ph - 5, { align: 'right' });
}

function drawBackCover(doc: jsPDF, pw: number, ph: number) {
  doc.setFillColor(10, 10, 18);
  doc.rect(0, 0, pw, ph, 'F');

  doc.setFillColor(99, 102, 241);
  doc.rect(0, 0, pw, 3, 'F');

  let y = ph / 2 - 30;
  doc.setFontSize(10);
  doc.setTextColor(99, 102, 241);
  doc.text('S H A D O W X L A B', pw / 2, y, { align: 'center' });

  y += 15;
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text('Train Like You Are Already On Shift.', pw / 2, y, { align: 'center' });

  y += 12;
  doc.setFontSize(9);
  doc.setTextColor(140, 140, 170);
  doc.text('Enterprise-Grade Cybersecurity Training', pw / 2, y, { align: 'center' });

  y += 20;
  doc.setFontSize(8);
  doc.setTextColor(99, 102, 241);
  doc.text('www.shadowxlab.com', pw / 2, y, { align: 'center' });
  y += 7;
  doc.setTextColor(100, 100, 130);
  doc.text('contact@shadowxlab.com', pw / 2, y, { align: 'center' });

  doc.setFillColor(99, 102, 241);
  doc.rect(0, ph - 3, pw, 3, 'F');
}
