import PptxGenJS from 'pptxgenjs';

const BRAND = {
  title: 'ShadowXLab — AI Mentor',
  copyright: '© ShadowXLab – Designed by Naveen Kumar Yadav Loya. Proprietary Training Material. Unauthorized reproduction or distribution is prohibited.',
  bgColor: '0D1117',
  bgColorDark: '010409',
  titleColor: '00D4FF',
  textColor: 'E6EDF3',
  mutedColor: '8B949E',
  accentBlue: '1F6FEB',
  accentCyan: '00D4FF',
  accentRed: 'DA3633',
  accentGold: 'D29922',
  accentGreen: '3FB950',
  accentPurple: '8957E5',
  cardBg: '161B22',
  borderColor: '30363D',
};

// Slide section accent colors — cycles through for visual variety
const SECTION_COLORS = [
  BRAND.accentCyan,
  BRAND.accentBlue,
  BRAND.accentGold,
  BRAND.accentGreen,
  BRAND.accentPurple,
  BRAND.accentRed,
];

// Numbered icon circles for bullets
const BULLET_ICONS = ['▸', '◆', '●', '■', '◎', '▶'];

interface ParsedSlide {
  heading: string;
  bullets: string[];
  type: 'intro' | 'concept' | 'list' | 'steps' | 'summary';
}

function detectSlideType(heading: string, bullets: string[]): ParsedSlide['type'] {
  const h = heading.toLowerCase();
  if (h.includes('overview') || h.includes('introduction') || h.includes('what')) return 'intro';
  if (h.includes('step') || h.includes('sequence') || h.includes('procedure') || h.includes('how')) return 'steps';
  if (h.includes('summary') || h.includes('recap') || h.includes('conclusion') || h.includes('checkpoint')) return 'summary';
  if (h.includes('concept') || h.includes('key') || h.includes('principle')) return 'concept';
  return 'list';
}

function parseMarkdownToSlides(markdown: string): ParsedSlide[] {
  const lines = markdown.split('\n').filter(l => l.trim());
  const slides: ParsedSlide[] = [];
  let current: { heading: string; bullets: string[] } | null = null;

  for (const line of lines) {
    const trimmed = line.trim();
    const headingMatch = trimmed.match(/^#{1,3}\s+(.+)/);
    if (headingMatch) {
      if (current && (current.heading || current.bullets.length)) {
        slides.push({ ...current, type: detectSlideType(current.heading, current.bullets) });
      }
      current = { heading: headingMatch[1].replace(/\*\*/g, ''), bullets: [] };
      continue;
    }
    const boldMatch = trimmed.match(/^\*\*(.+?)\*\*$/);
    if (boldMatch && !current) {
      current = { heading: boldMatch[1], bullets: [] };
      continue;
    }
    const bulletMatch = trimmed.match(/^[-*•]\s+(.+)/);
    const numberedMatch = trimmed.match(/^\d+[.)]\s+(.+)/);
    const text = bulletMatch?.[1] || numberedMatch?.[1] || trimmed;
    if (!current) current = { heading: '', bullets: [] };
    const clean = text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1').replace(/`(.+?)`/g, '$1');
    if (clean.length > 0) current.bullets.push(clean);
  }
  if (current && (current.heading || current.bullets.length)) {
    slides.push({ ...current, type: detectSlideType(current.heading, current.bullets) });
  }

  // Chunk large slides
  const result: ParsedSlide[] = [];
  for (const slide of slides) {
    if (slide.bullets.length <= 6) {
      result.push(slide);
    } else {
      const chunks = chunkArray(slide.bullets, 5);
      chunks.forEach((chunk, i) => {
        result.push({
          heading: chunks.length > 1 ? `${slide.heading}${i > 0 ? ` (cont.)` : ''}` : slide.heading,
          bullets: chunk,
          type: slide.type,
        });
      });
    }
  }
  return result.length > 0 ? result : [{ heading: 'AI Mentor Response', bullets: [markdown.replace(/[#*`]/g, '').slice(0, 300)], type: 'list' }];
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) result.push(arr.slice(i, i + size));
  return result;
}

function addSlideFooter(slide: PptxGenJS.Slide, slideNum: number, totalSlides: number) {
  // Bottom gradient bar
  slide.addShape('rect' as any, {
    x: 0, y: 7.0, w: 13.34, h: 0.5,
    fill: { color: BRAND.cardBg },
  });
  // Progress indicator
  const progress = slideNum / totalSlides;
  slide.addShape('rect' as any, {
    x: 0, y: 7.0, w: 13.34 * progress, h: 0.04,
    fill: { color: BRAND.accentCyan },
  });
  slide.addText(BRAND.copyright, {
    x: 0.5, y: 7.05, w: 9, h: 0.35,
    fontSize: 7, fontFace: 'Arial',
    color: BRAND.mutedColor,
  });
  slide.addText(`${slideNum} / ${totalSlides}`, {
    x: 10.5, y: 7.05, w: 2.5, h: 0.35,
    fontSize: 8, fontFace: 'Arial',
    color: BRAND.mutedColor, align: 'right',
  });
}

function addDecorativeElements(slide: PptxGenJS.Slide, color: string) {
  // Top-right decorative circle (large, faded)
  slide.addShape('ellipse' as any, {
    x: 11.0, y: -1.5, w: 4.0, h: 4.0,
    fill: { color, transparency: 92 },
  });
  // Small accent dot
  slide.addShape('ellipse' as any, {
    x: 12.2, y: 0.3, w: 0.15, h: 0.15,
    fill: { color },
  });
  // Top accent line
  slide.addShape('rect' as any, {
    x: 0, y: 0, w: 13.34, h: 0.04,
    fill: { color },
  });
}

export async function exportToPPT(content: string, title?: string) {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'Naveen Kumar Yadav Loya — ShadowXLab';
  pptx.title = title || 'AI Mentor Response';

  const sections = parseMarkdownToSlides(content);
  const totalSlides = sections.length + 2; // +title +closing

  // ━━━ TITLE SLIDE ━━━
  const titleSlide = pptx.addSlide();
  titleSlide.background = { color: BRAND.bgColorDark };

  // Large decorative gradient circle
  titleSlide.addShape('ellipse' as any, {
    x: 8.5, y: -2.0, w: 8.0, h: 8.0,
    fill: { color: BRAND.accentBlue, transparency: 88 },
  });
  titleSlide.addShape('ellipse' as any, {
    x: 9.5, y: -1.0, w: 5.0, h: 5.0,
    fill: { color: BRAND.accentCyan, transparency: 90 },
  });

  // Left accent bar
  titleSlide.addShape('rect' as any, {
    x: 0.6, y: 1.5, w: 0.06, h: 2.5,
    fill: { color: BRAND.accentCyan },
  });

  // Brand badge
  titleSlide.addShape('roundRect' as any, {
    x: 0.9, y: 1.0, w: 2.6, h: 0.35,
    fill: { color: BRAND.accentCyan, transparency: 85 },
    rectRadius: 0.05,
  });
  titleSlide.addText('SHADOWXLAB AI MENTOR', {
    x: 0.9, y: 1.0, w: 2.6, h: 0.35,
    fontSize: 9, fontFace: 'Arial',
    color: BRAND.accentCyan, bold: true, align: 'center',
  });

  // Designer credentials block
  titleSlide.addText('Designed by Naveen Kumar Yadav Loya', {
    x: 0.9, y: 4.3, w: 8.5, h: 0.35,
    fontSize: 12, fontFace: 'Arial',
    color: BRAND.textColor, bold: true,
  });
  titleSlide.addText('M.Tech, B.Tech | MCP | CSA | CEH | CompTIA Security+', {
    x: 0.9, y: 4.65, w: 8.5, h: 0.3,
    fontSize: 10, fontFace: 'Arial',
    color: BRAND.accentCyan,
  });
  titleSlide.addText('Certified Cybersecurity Trainer', {
    x: 0.9, y: 4.95, w: 8.5, h: 0.3,
    fontSize: 10, fontFace: 'Arial',
    color: BRAND.mutedColor, italic: true,
  });

  // Title
  titleSlide.addText(title || 'AI Mentor Response', {
    x: 0.9, y: 1.6, w: 8.5, h: 1.8,
    fontSize: 38, fontFace: 'Arial',
    color: BRAND.textColor, bold: true, lineSpacing: 44,
  });

  // Subtitle
  titleSlide.addText('AI-Generated Learning Material', {
    x: 0.9, y: 3.6, w: 8.5, h: 0.5,
    fontSize: 18, fontFace: 'Arial',
    color: BRAND.accentCyan,
  });

  // Metadata line
  const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  titleSlide.addText(`${dateStr}  ·  ${sections.length} sections`, {
    x: 0.9, y: 5.3, w: 8.5, h: 0.3,
    fontSize: 10, fontFace: 'Arial',
    color: BRAND.mutedColor,
  });

  // Separator line
  titleSlide.addShape('rect' as any, {
    x: 0.9, y: 5.0, w: 4.0, h: 0.02,
    fill: { color: BRAND.borderColor },
  });

  // Table of contents preview
  const tocText = sections.slice(0, 5).map((s, i) => `${i + 1}. ${s.heading || 'Content'}`).join('\n');
  titleSlide.addText(tocText, {
    x: 0.9, y: 5.2, w: 6.0, h: 1.5,
    fontSize: 10, fontFace: 'Arial',
    color: BRAND.mutedColor, lineSpacing: 18,
  });

  addSlideFooter(titleSlide, 1, totalSlides);

  // ━━━ CONTENT SLIDES ━━━
  sections.forEach((section, idx) => {
    const slide = pptx.addSlide();
    slide.background = { color: BRAND.bgColor };
    const sectionColor = SECTION_COLORS[idx % SECTION_COLORS.length];

    addDecorativeElements(slide, sectionColor);

    // Section number badge
    slide.addShape('roundRect' as any, {
      x: 0.5, y: 0.3, w: 0.6, h: 0.5,
      fill: { color: sectionColor, transparency: 80 },
      rectRadius: 0.08,
    });
    slide.addText(`${String(idx + 1).padStart(2, '0')}`, {
      x: 0.5, y: 0.3, w: 0.6, h: 0.5,
      fontSize: 16, fontFace: 'Arial',
      color: sectionColor, bold: true, align: 'center', valign: 'middle',
    });

    // Heading
    if (section.heading) {
      slide.addText(section.heading, {
        x: 1.3, y: 0.25, w: 10.5, h: 0.6,
        fontSize: 24, fontFace: 'Arial',
        color: BRAND.textColor, bold: true,
      });
      // Underline accent
      slide.addShape('rect' as any, {
        x: 1.3, y: 0.9, w: 2.0, h: 0.03,
        fill: { color: sectionColor },
      });
    }

    // Content — different layouts based on type
    const contentY = section.heading ? 1.2 : 0.5;

    if (section.type === 'steps' && section.bullets.length <= 6) {
      // Numbered step cards
      section.bullets.forEach((bullet, bi) => {
        const cardY = contentY + bi * 0.9;
        // Card background
        slide.addShape('roundRect' as any, {
          x: 0.6, y: cardY, w: 12.0, h: 0.75,
          fill: { color: BRAND.cardBg },
          rectRadius: 0.06,
        });
        // Step number circle
        slide.addShape('ellipse' as any, {
          x: 0.8, y: cardY + 0.12, w: 0.5, h: 0.5,
          fill: { color: sectionColor, transparency: 75 },
        });
        slide.addText(`${bi + 1}`, {
          x: 0.8, y: cardY + 0.12, w: 0.5, h: 0.5,
          fontSize: 14, fontFace: 'Arial',
          color: sectionColor, bold: true, align: 'center', valign: 'middle',
        });
        // Step text
        slide.addText(bullet, {
          x: 1.5, y: cardY + 0.05, w: 10.8, h: 0.65,
          fontSize: 14, fontFace: 'Arial',
          color: BRAND.textColor, valign: 'middle',
        });
      });
    } else if (section.type === 'concept' && section.bullets.length <= 4) {
      // 2-column concept cards
      section.bullets.forEach((bullet, bi) => {
        const col = bi % 2;
        const row = Math.floor(bi / 2);
        const cx = 0.5 + col * 6.2;
        const cy = contentY + row * 2.4;
        // Card
        slide.addShape('roundRect' as any, {
          x: cx, y: cy, w: 5.9, h: 2.1,
          fill: { color: BRAND.cardBg },
          rectRadius: 0.08,
          line: { color: sectionColor, width: 0.5, transparency: 70 },
        });
        // Icon indicator
        slide.addText(BULLET_ICONS[bi % BULLET_ICONS.length], {
          x: cx + 0.3, y: cy + 0.2, w: 0.5, h: 0.5,
          fontSize: 18, color: sectionColor,
        });
        // Text
        slide.addText(bullet, {
          x: cx + 0.3, y: cy + 0.7, w: 5.3, h: 1.2,
          fontSize: 13, fontFace: 'Arial',
          color: BRAND.textColor, valign: 'top', lineSpacing: 20,
        });
      });
    } else {
      // Standard bullet list with accent markers
      const bulletRows = section.bullets.map((b, bi) => ({
        text: b,
        options: {
          fontSize: 15,
          fontFace: 'Arial' as const,
          color: BRAND.textColor,
          bullet: { code: '25B8', color: SECTION_COLORS[(idx + bi) % SECTION_COLORS.length] },
          lineSpacing: 30,
          paraSpaceAfter: 8,
        },
      }));
      slide.addText(bulletRows as PptxGenJS.TextProps[], {
        x: 0.8, y: contentY, w: 11.5, h: 5.5,
        valign: 'top',
      });
    }

    addSlideFooter(slide, idx + 2, totalSlides);
  });

  // ━━━ CLOSING SLIDE ━━━
  const closingSlide = pptx.addSlide();
  closingSlide.background = { color: BRAND.bgColorDark };

  closingSlide.addShape('ellipse' as any, {
    x: -2.0, y: 2.0, w: 7.0, h: 7.0,
    fill: { color: BRAND.accentBlue, transparency: 90 },
  });
  closingSlide.addShape('ellipse' as any, {
    x: 8.0, y: -1.0, w: 6.0, h: 6.0,
    fill: { color: BRAND.accentCyan, transparency: 92 },
  });

  closingSlide.addText('Thank You', {
    x: 0, y: 2.0, w: 13.34, h: 1.2,
    fontSize: 44, fontFace: 'Arial',
    color: BRAND.textColor, bold: true, align: 'center',
  });
  closingSlide.addText('Designed by Naveen Kumar Yadav Loya', {
    x: 0, y: 3.3, w: 13.34, h: 0.5,
    fontSize: 16, fontFace: 'Arial',
    color: BRAND.accentCyan, bold: true, align: 'center',
  });
  closingSlide.addText('M.Tech, B.Tech | MCP | CSA | CEH | CompTIA Security+\nCertified Cybersecurity Trainer', {
    x: 0, y: 3.9, w: 13.34, h: 0.8,
    fontSize: 12, fontFace: 'Arial',
    color: BRAND.mutedColor, align: 'center', lineSpacing: 20,
  });
  closingSlide.addText('ShadowXLab — Professional Cybersecurity Training', {
    x: 0, y: 4.9, w: 13.34, h: 0.5,
    fontSize: 13, fontFace: 'Arial',
    color: BRAND.accentGold, italic: true, align: 'center',
  });

  addSlideFooter(closingSlide, totalSlides, totalSlides);

  const cleanTitle = (title || 'response').replace(/jai\s*shri\s*ram|radhe\s*radhe|jai\s*shyama?\s*sundar/gi, '').trim();
  const fileName = `ShadowXLab-${(cleanTitle || 'response').replace(/[^a-zA-Z0-9]/g, '-').replace(/-+/g, '-').slice(0, 50)}-${Date.now()}.pptx`;
  await pptx.writeFile({ fileName });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  PDF EXPORT — Magazine-style layout
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function exportToPDF(content: string, title?: string) {
  const htmlContent = markdownToHtml(content);
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow popups to download PDF.');
    return;
  }

  const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  printWindow.document.write(`<!DOCTYPE html>
<html>
<head>
  <title>${title || 'AI Mentor Response'}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
    @page { size: A4; margin: 16mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
      background: #0D1117; color: #E6EDF3;
      line-height: 1.8; font-size: 13px;
    }

    /* ─── Cover Header ─── */
    .cover {
      position: relative;
      padding: 48px 40px 40px;
      margin-bottom: 32px;
      background: linear-gradient(135deg, #0D1117 0%, #161B22 50%, #0D1117 100%);
      border-radius: 16px;
      border: 1px solid #30363D;
      overflow: hidden;
    }
    .cover::before {
      content: '';
      position: absolute;
      top: -60px; right: -60px;
      width: 220px; height: 220px;
      background: radial-gradient(circle, rgba(0,212,255,0.12) 0%, transparent 70%);
      border-radius: 50%;
    }
    .cover::after {
      content: '';
      position: absolute;
      bottom: -40px; left: -40px;
      width: 160px; height: 160px;
      background: radial-gradient(circle, rgba(31,111,235,0.1) 0%, transparent 70%);
      border-radius: 50%;
    }
    .cover .badge {
      display: inline-block;
      background: rgba(0,212,255,0.1);
      border: 1px solid rgba(0,212,255,0.25);
      color: #00D4FF;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      padding: 4px 14px;
      border-radius: 20px;
      margin-bottom: 16px;
    }
    .cover h1 {
      color: #E6EDF3;
      font-size: 32px;
      font-weight: 700;
      line-height: 1.3;
      margin-bottom: 12px;
      position: relative;
    }
    .cover .meta {
      color: #8B949E;
      font-size: 11px;
      display: flex;
      gap: 20px;
      align-items: center;
    }
    .cover .meta span {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .cover .meta .dot {
      width: 4px; height: 4px;
      background: #30363D;
      border-radius: 50%;
      display: inline-block;
    }
    .cover .accent-line {
      width: 60px; height: 3px;
      background: linear-gradient(90deg, #00D4FF, #1F6FEB);
      border-radius: 2px;
      margin: 16px 0 0;
    }

    /* ─── Content Sections ─── */
    .content { padding: 0 8px; }

    .content h1 {
      color: #00D4FF;
      font-size: 22px;
      font-weight: 700;
      margin: 36px 0 12px;
      padding-bottom: 8px;
      border-bottom: 2px solid rgba(0,212,255,0.15);
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .content h1::before {
      content: '◆';
      color: #00D4FF;
      font-size: 10px;
    }

    .content h2 {
      color: #58A6FF;
      font-size: 18px;
      font-weight: 600;
      margin: 28px 0 10px;
      padding-left: 14px;
      border-left: 3px solid #1F6FEB;
    }

    .content h3 {
      color: #D29922;
      font-size: 15px;
      font-weight: 600;
      margin: 20px 0 8px;
    }

    .content p {
      margin-bottom: 14px;
      font-size: 13px;
      color: #C9D1D9;
    }

    .content ul {
      margin: 10px 0 16px 0;
      padding: 0;
      list-style: none;
    }
    .content ul li {
      position: relative;
      padding: 8px 12px 8px 28px;
      margin-bottom: 4px;
      background: rgba(22,27,34,0.6);
      border-radius: 8px;
      border-left: 3px solid #1F6FEB;
      font-size: 13px;
    }
    .content ul li::before {
      content: '▸';
      position: absolute;
      left: 10px;
      color: #00D4FF;
      font-weight: bold;
    }

    .content ol {
      margin: 10px 0 16px 0;
      padding: 0;
      list-style: none;
      counter-reset: step-counter;
    }
    .content ol li {
      counter-increment: step-counter;
      position: relative;
      padding: 10px 12px 10px 44px;
      margin-bottom: 8px;
      background: rgba(22,27,34,0.6);
      border-radius: 10px;
      border: 1px solid #30363D;
    }
    .content ol li::before {
      content: counter(step-counter);
      position: absolute;
      left: 10px; top: 8px;
      width: 24px; height: 24px;
      background: rgba(0,212,255,0.12);
      border: 1px solid rgba(0,212,255,0.3);
      border-radius: 50%;
      color: #00D4FF;
      font-size: 11px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .content strong { color: #58A6FF; font-weight: 600; }
    .content em { color: #D29922; font-style: italic; }

    .content code {
      background: #1A1F2B;
      color: #79C0FF;
      padding: 2px 8px;
      border-radius: 5px;
      font-size: 12px;
      font-family: 'Cascadia Code', 'Fira Code', monospace;
      border: 1px solid #30363D;
    }
    .content pre {
      background: #161B22;
      padding: 20px;
      border-radius: 12px;
      overflow-x: auto;
      margin: 16px 0;
      border: 1px solid #30363D;
      position: relative;
    }
    .content pre::before {
      content: 'CODE';
      position: absolute;
      top: 8px; right: 12px;
      font-size: 9px;
      color: #484F58;
      font-weight: 600;
      letter-spacing: 1px;
    }
    .content pre code {
      background: none; padding: 0; border: none;
      font-size: 12px; color: #C9D1D9;
    }

    /* ─── Callout boxes ─── */
    .callout {
      background: rgba(0,212,255,0.05);
      border: 1px solid rgba(0,212,255,0.15);
      border-radius: 10px;
      padding: 16px 20px;
      margin: 16px 0;
    }
    .callout.warning {
      background: rgba(210,153,34,0.05);
      border-color: rgba(210,153,34,0.2);
    }

    /* ─── Footer ─── */
    .footer {
      margin-top: 48px;
      padding: 20px;
      border-top: 1px solid #30363D;
      text-align: center;
      color: #8B949E;
      font-size: 9px;
    }
    .footer .closing {
      color: #D29922;
      font-style: italic;
      font-size: 11px;
      margin-bottom: 8px;
    }

    @media print {
      body { background: #0D1117 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .cover { break-after: page; }
    }
  </style>
</head>
<body>
  <div class="cover">
    <div class="badge">ShadowXLab AI Mentor</div>
    <h1>${title || 'AI Mentor Response'}</h1>
    <div class="meta">
      <span>Designed by <strong style="color:#E6EDF3">Naveen Kumar Yadav Loya</strong></span>
      <span class="dot"></span>
      <span>M.Tech, B.Tech | MCP | CSA | CEH | CompTIA Security+</span>
    </div>
    <div class="meta" style="margin-top:6px;">
      <span>Certified Cybersecurity Trainer</span>
      <span class="dot"></span>
      <span>${dateStr}</span>
    </div>
    <div class="accent-line"></div>
  </div>
  <div class="content">${htmlContent}</div>
  <div class="footer">
    <div class="closing">ShadowXLab — Professional Cybersecurity Training</div>
    ${BRAND.copyright}
  </div>
</body>
</html>`);
  printWindow.document.close();
  setTimeout(() => printWindow.print(), 600);
}

function markdownToHtml(md: string): string {
  let html = md
    .replace(/```[\w]*\n([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^[-*•] (.+)$/gm, '<li>$1</li>')
    .replace(/^\d+[.)]\s+(.+)$/gm, '<li class="ordered">$1</li>');

  html = html.replace(/((?:<li>.*<\/li>\n?)+)/g, '<ul>$1</ul>');
  html = html.replace(/((?:<li class="ordered">.*<\/li>\n?)+)/g, (match) => {
    return '<ol>' + match.replace(/ class="ordered"/g, '') + '</ol>';
  });

  html = html.split('\n').map(line => {
    const trimmed = line.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('<')) return trimmed;
    return `<p>${trimmed}</p>`;
  }).join('\n');

  return html;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  TXT EXPORT — Clean plaintext document
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function exportToTXT(content: string, title?: string) {
  const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  
  // Strip markdown formatting to clean plaintext
  let plainText = content
    .replace(/^#{1,6}\s+/gm, '')           // Remove heading markers
    .replace(/\*\*(.+?)\*\*/g, '$1')       // Bold → plain
    .replace(/\*(.+?)\*/g, '$1')           // Italic → plain
    .replace(/`{3}[\w]*\n([\s\S]*?)`{3}/g, '$1') // Code blocks → content only
    .replace(/`([^`]+)`/g, '$1')           // Inline code → plain
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Links → text only
    .replace(/^[-*•]\s+/gm, '  • ')        // Bullets → indented bullets
    .replace(/^\d+[.)]\s+/gm, (m) => '  ' + m) // Numbered lists → indented
    .replace(/^---+$/gm, '────────────────────────────────────────')
    .replace(/^\|.*\|$/gm, (row) => {
      return row.replace(/\|/g, '  ').replace(/[-:]+/g, '').trim();
    })
    .trim();

  const header = [
    '════════════════════════════════════════════════════════════',
    `  ${(title || 'AI Mentor Response').toUpperCase()}`,
    '════════════════════════════════════════════════════════════',
    `  Platform    : ShadowXLab`,
    `  Prepared by : AI Mentor — Naveen Kumar Yadav Loya`,
    `  Date        : ${dateStr}`,
    '════════════════════════════════════════════════════════════',
    '',
  ].join('\n');

  const footer = [
    '',
    '────────────────────────────────────────',
    '  © ShadowXLab — Confidential & Proprietary',
    '  This document is generated by the ShadowXLab AI Mentor.',
    '  Unauthorized distribution is prohibited.',
    '────────────────────────────────────────',
  ].join('\n');

  const fullContent = header + plainText + footer;

  const blob = new Blob([fullContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const cleanTitle = (title || 'response').replace(/[^a-zA-Z0-9]/g, '-').replace(/-+/g, '-').slice(0, 50);
  link.href = url;
  link.download = `ShadowXLab-${cleanTitle}-${Date.now()}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}
