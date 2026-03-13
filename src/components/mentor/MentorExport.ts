import PptxGenJS from 'pptxgenjs';

const BRAND = {
  title: 'ShadowXLab — AI Mentor',
  copyright: '© ShadowXLab – Proprietary Training Material. Unauthorized reproduction or distribution is prohibited.',
  bgColor: '0D1117',
  titleColor: '00D4FF',
  textColor: 'E6EDF3',
  mutedColor: '8B949E',
  accentColor: '1F6FEB',
};

/**
 * Parse markdown content into simple slide-friendly blocks.
 * Returns an array of { heading, bullets } objects.
 */
function parseMarkdownToSlides(markdown: string): { heading: string; bullets: string[] }[] {
  const lines = markdown.split('\n').filter(l => l.trim());
  const slides: { heading: string; bullets: string[] }[] = [];
  let current: { heading: string; bullets: string[] } | null = null;

  for (const line of lines) {
    const trimmed = line.trim();

    // Heading detection
    const headingMatch = trimmed.match(/^#{1,3}\s+(.+)/);
    if (headingMatch) {
      if (current && (current.heading || current.bullets.length)) {
        slides.push(current);
      }
      current = { heading: headingMatch[1].replace(/\*\*/g, ''), bullets: [] };
      continue;
    }

    // Bold line as sub-heading → treat as bullet
    const boldMatch = trimmed.match(/^\*\*(.+?)\*\*$/);
    if (boldMatch && !current) {
      current = { heading: boldMatch[1], bullets: [] };
      continue;
    }

    // Bullet or numbered list
    const bulletMatch = trimmed.match(/^[-*•]\s+(.+)/);
    const numberedMatch = trimmed.match(/^\d+[.)]\s+(.+)/);
    const text = bulletMatch?.[1] || numberedMatch?.[1] || trimmed;

    if (!current) {
      current = { heading: '', bullets: [] };
    }
    // Clean markdown formatting
    const clean = text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1').replace(/`(.+?)`/g, '$1');
    if (clean.length > 0) {
      current.bullets.push(clean);
    }
  }
  if (current && (current.heading || current.bullets.length)) {
    slides.push(current);
  }

  // If everything ended up in one slide with too many bullets, chunk it
  const result: { heading: string; bullets: string[] }[] = [];
  for (const slide of slides) {
    if (slide.bullets.length <= 8) {
      result.push(slide);
    } else {
      const chunks = chunkArray(slide.bullets, 6);
      chunks.forEach((chunk, i) => {
        result.push({
          heading: chunks.length > 1 ? `${slide.heading}${i > 0 ? ` (cont.)` : ''}` : slide.heading,
          bullets: chunk,
        });
      });
    }
  }

  return result.length > 0 ? result : [{ heading: 'AI Mentor Response', bullets: [markdown.replace(/[#*`]/g, '').slice(0, 300)] }];
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

/**
 * Generate and download a branded PPT from a mentor response.
 */
export async function exportToPPT(content: string, title?: string) {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'ShadowXLab AI Mentor';
  pptx.title = title || 'AI Mentor Response';

  // Title slide
  const titleSlide = pptx.addSlide();
  titleSlide.background = { color: BRAND.bgColor };
  titleSlide.addText(title || 'AI Mentor Response', {
    x: 0.8, y: 1.5, w: 11.5, h: 1.5,
    fontSize: 36, fontFace: 'Arial',
    color: BRAND.titleColor, bold: true,
  });
  titleSlide.addText(BRAND.title, {
    x: 0.8, y: 3.2, w: 11.5, h: 0.5,
    fontSize: 16, fontFace: 'Arial',
    color: BRAND.mutedColor,
  });
  titleSlide.addText(`Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, {
    x: 0.8, y: 3.8, w: 11.5, h: 0.4,
    fontSize: 12, fontFace: 'Arial',
    color: BRAND.mutedColor,
  });
  titleSlide.addText(BRAND.copyright, {
    x: 0.5, y: 6.8, w: 12, h: 0.3,
    fontSize: 8, fontFace: 'Arial',
    color: BRAND.mutedColor, align: 'center',
  });

  // Content slides
  const sections = parseMarkdownToSlides(content);
  for (const section of sections) {
    const slide = pptx.addSlide();
    slide.background = { color: BRAND.bgColor };

    // Accent bar
    slide.addShape(pptx.ShapeType.rect, {
      x: 0, y: 0, w: 0.08, h: 7.5,
      fill: { color: BRAND.accentColor },
    });

    // Heading
    if (section.heading) {
      slide.addText(section.heading, {
        x: 0.6, y: 0.3, w: 12, h: 0.7,
        fontSize: 24, fontFace: 'Arial',
        color: BRAND.titleColor, bold: true,
      });
    }

    // Bullets
    if (section.bullets.length > 0) {
      const bulletRows = section.bullets.map(b => ({
        text: b,
        options: {
          fontSize: 16,
          fontFace: 'Arial',
          color: BRAND.textColor,
          bullet: { code: '2022', color: BRAND.titleColor },
          lineSpacing: 28,
          paraSpaceAfter: 6,
        },
      }));

      slide.addText(bulletRows as PptxGenJS.TextProps[], {
        x: 0.6, y: section.heading ? 1.2 : 0.5, w: 11.8, h: 5.5,
        valign: 'top',
      });
    }

    // Footer
    slide.addText(BRAND.copyright, {
      x: 0.5, y: 6.8, w: 12, h: 0.3,
      fontSize: 8, fontFace: 'Arial',
      color: BRAND.mutedColor, align: 'center',
    });
  }

  const fileName = `mentor-${(title || 'response').replace(/[^a-zA-Z0-9]/g, '-').slice(0, 40)}-${Date.now()}.pptx`;
  await pptx.writeFile({ fileName });
}

/**
 * Export mentor response as a styled PDF via browser print.
 */
export function exportToPDF(content: string, title?: string) {
  const htmlContent = markdownToHtml(content);
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow popups to download PDF.');
    return;
  }

  printWindow.document.write(`<!DOCTYPE html>
<html>
<head>
  <title>${title || 'AI Mentor Response'}</title>
  <style>
    @page { size: A4; margin: 20mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      background: #0D1117; color: #E6EDF3;
      padding: 40px; line-height: 1.7;
    }
    .header {
      border-bottom: 2px solid #1F6FEB;
      padding-bottom: 16px; margin-bottom: 24px;
    }
    .header h1 { color: #00D4FF; font-size: 28px; margin-bottom: 4px; }
    .header .meta { color: #8B949E; font-size: 12px; }
    .content h1, .content h2, .content h3 {
      color: #00D4FF; margin: 20px 0 8px 0;
    }
    .content h1 { font-size: 22px; }
    .content h2 { font-size: 18px; }
    .content h3 { font-size: 16px; }
    .content p { margin-bottom: 12px; font-size: 14px; }
    .content ul, .content ol {
      margin: 8px 0 12px 24px; font-size: 14px;
    }
    .content li { margin-bottom: 6px; }
    .content strong { color: #58A6FF; }
    .content code {
      background: #161B22; color: #79C0FF;
      padding: 2px 6px; border-radius: 4px; font-size: 13px;
    }
    .content pre {
      background: #161B22; padding: 16px;
      border-radius: 8px; overflow-x: auto;
      margin: 12px 0; font-size: 13px;
    }
    .content pre code { background: none; padding: 0; }
    .footer {
      border-top: 1px solid #30363D;
      margin-top: 32px; padding-top: 12px;
      color: #8B949E; font-size: 10px; text-align: center;
    }
    @media print {
      body { background: #0D1117 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${title || 'AI Mentor Response'}</h1>
    <div class="meta">ShadowXLab AI Mentor — ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
  </div>
  <div class="content">${htmlContent}</div>
  <div class="footer">${BRAND.copyright}</div>
</body>
</html>`);
  printWindow.document.close();
  setTimeout(() => {
    printWindow.print();
  }, 500);
}

/** Simple markdown → HTML converter for PDF export. */
function markdownToHtml(md: string): string {
  let html = md
    // Code blocks
    .replace(/```[\w]*\n([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    // Inline code
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    // Headers
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // Unordered list items
    .replace(/^[-*•] (.+)$/gm, '<li>$1</li>')
    // Numbered list items
    .replace(/^\d+[.)]\s+(.+)$/gm, '<li>$1</li>');

  // Wrap consecutive <li> in <ul>
  html = html.replace(/((?:<li>.*<\/li>\n?)+)/g, '<ul>$1</ul>');

  // Paragraphs: wrap remaining lines
  html = html.split('\n').map(line => {
    const trimmed = line.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('<')) return trimmed;
    return `<p>${trimmed}</p>`;
  }).join('\n');

  return html;
}
