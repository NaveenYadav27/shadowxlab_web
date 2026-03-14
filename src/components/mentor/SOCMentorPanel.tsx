import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { modules } from '@/data/modules';
import { X, Send, Bot, Loader2, AlertCircle, Sparkles, Image as ImageIcon, Download, Globe, Plus, MessageSquare, FileText, Presentation, Lock, Paperclip, XCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { onMentorQuery } from '@/hooks/useMentorDispatch';
import { exportToPPT, exportToPDF, exportToTXT } from './MentorExport';
import { useAuth } from '@/hooks/useAuth';
import { useAIMentorAccess } from '@/hooks/useAIMentorAccess';
import { isRootSuperAdmin } from '@/lib/rootAccess';

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/soc-mentor-chat`;
const VISUAL_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/soc-mentor-visual`;
const MENTOR_PERSONA = 'Naveen Kumar Yadav Loya';
const MENTOR_CREDENTIALS = 'M.Tech, B.Tech | MCP | CSA | CEH | CompTIA Security+';
const MENTOR_TITLE = 'Certified Cybersecurity Trainer';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
  { code: 'ml', label: 'മലയാളം (Malayalam)' },
  { code: 'mr', label: 'मराठी (Marathi)' },
  { code: 'bn', label: 'বাংলা (Bengali)' },
  { code: 'gu', label: 'ગુજરાતી (Gujarati)' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ (Punjabi)' },
  { code: 'ur', label: 'اردو (Urdu)' },
  { code: 'es', label: 'Español (Spanish)' },
  { code: 'fr', label: 'Français (French)' },
  { code: 'de', label: 'Deutsch (German)' },
  { code: 'pt', label: 'Português (Portuguese)' },
  { code: 'ar', label: 'العربية (Arabic)' },
  { code: 'zh', label: '中文 (Chinese)' },
  { code: 'ja', label: '日本語 (Japanese)' },
  { code: 'ko', label: '한국어 (Korean)' },
  { code: 'ru', label: 'Русский (Russian)' },
];

interface MentorMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  image?: string;
  attachedImage?: string; // base64 data URL for user-uploaded screenshots
}

interface ConversationTab {
  id: string;
  label: string;
  messages: MentorMessage[];
}

interface SOCMentorPanelProps {
  activeTab?: string;
  moduleId?: number;
  moduleTitle?: string;
  stage?: string;
}

// --- Page context detection for all routes ---
interface PageContext {
  moduleId?: number;
  pageType: string;
  pageTitle: string;
  pageDescription: string;
  pathname: string;
}

type RouteContextValue = Omit<PageContext, 'pathname'>;

const ROUTE_CONTEXT_MAP: Record<string, RouteContextValue> = {
  '/': { pageType: 'home', pageTitle: 'ShadowXLab Platform', pageDescription: 'Enterprise cybersecurity training platform with AI-powered learning.' },
  '/about': { pageType: 'about', pageTitle: 'About ShadowXLab', pageDescription: 'Learn about the ShadowXLab mission, training philosophy, and platform vision.' },
  '/bootcamp': { pageType: 'bootcamp', pageTitle: 'SOC Analyst Bootcamp', pageDescription: 'Intensive SOC Analyst training bootcamp program.' },
  '/demo': { pageType: 'demo', pageTitle: 'Platform Demo', pageDescription: 'Explore the ShadowXLab platform capabilities with a guided demo.' },
  '/contact': { pageType: 'contact', pageTitle: 'Contact', pageDescription: 'Reach the ShadowXLab team for admissions, support, and collaboration.' },
  '/enterprise': { pageType: 'enterprise', pageTitle: 'Enterprise Training', pageDescription: 'Enterprise cybersecurity training solutions for teams and organizations.' },
  '/academic': { pageType: 'academic', pageTitle: 'Academic Programs', pageDescription: 'Academic collaborations and university-aligned cybersecurity training tracks.' },
  '/platform-overview': { pageType: 'platform-overview', pageTitle: 'Platform Overview', pageDescription: 'End-to-end overview of labs, simulators, curriculum, and learning workflows.' },
  '/free-intro': { pageType: 'free-intro', pageTitle: 'Free Introduction', pageDescription: 'Free introduction to core cybersecurity concepts and SOC workflows.' },
  '/free-lab': { pageType: 'free-lab', pageTitle: 'Free Linux Lab', pageDescription: 'Hands-on Linux lab to practice foundational command-line and troubleshooting skills.' },
  '/live-labs': { pageType: 'live-labs', pageTitle: 'Live Labs', pageDescription: 'Live practical labs for real-world cybersecurity skill development.' },
  '/mentor': { pageType: 'mentor-page', pageTitle: 'AI Mentor', pageDescription: 'Learn how to use the AI Mentor for guided learning and technical problem solving.' },
  '/reviews': { pageType: 'reviews', pageTitle: 'Learner Reviews', pageDescription: 'Student testimonials, outcomes, and platform feedback.' },
  '/soc-analyst-training': { pageType: 'soc-analyst-training', pageTitle: 'SOC Analyst Training', pageDescription: 'Comprehensive SOC Analyst training path from foundations to operations.' },
  '/cybersecurity-labs': { pageType: 'cybersecurity-labs', pageTitle: 'Cybersecurity Labs', pageDescription: 'Practical labs focused on detection, investigation, and incident response.' },
  '/incident-response-training': { pageType: 'incident-response-training', pageTitle: 'Incident Response Training', pageDescription: 'Structured incident response training with investigation methodology and workflows.' },
  '/grc-compliance-training': { pageType: 'grc-compliance-training', pageTitle: 'GRC & Compliance Training', pageDescription: 'Governance, risk, and compliance training aligned to security operations.' },
  '/cybersecurity-career-roadmap': { pageType: 'career-roadmap', pageTitle: 'Cybersecurity Career Roadmap', pageDescription: 'Role-based roadmap for building cybersecurity career progression.' },
  '/why-shadowxlab': { pageType: 'why-shadowxlab', pageTitle: 'Why ShadowXLab', pageDescription: 'Platform differentiators, training outcomes, and enterprise-aligned approach.' },
  '/soc-curriculum': { pageType: 'soc-curriculum', pageTitle: 'SOC Curriculum Viewer', pageDescription: 'Public curriculum explorer with module structure and learning outcomes.' },
  '/dashboard': { pageType: 'dashboard', pageTitle: 'Student Dashboard', pageDescription: 'Your learning progress, module assignments, and performance overview.' },
  '/curriculum': { pageType: 'curriculum', pageTitle: 'SOC L1 Curriculum', pageDescription: '19-module SOC Analyst training curriculum — from foundations to operational readiness.' },
  '/soc-tools': { pageType: 'soc-tools', pageTitle: 'SOC Tools Workspace', pageDescription: 'Interactive SOC tools — SIEM, EDR, NDR, SOAR, Threat Intel, Asset Management, and GRC dashboards.' },
  '/tool-explorer': { pageType: 'tool-explorer', pageTitle: 'Tool Explorer', pageDescription: 'Explore and learn about cybersecurity tools used in SOC operations.' },
  '/tool-modules': { pageType: 'tool-modules', pageTitle: 'Tool Modules', pageDescription: 'Scenario-based modules for mastering individual SOC and enterprise security tools.' },
  '/cyber-range': { pageType: 'cyber-range', pageTitle: 'Cyber Range', pageDescription: 'Practice cybersecurity scenarios in a controlled simulation environment.' },
  '/labs': { pageType: 'labs', pageTitle: 'Hands-On Labs', pageDescription: 'Interactive cybersecurity labs covering detection, investigation, and response.' },
  '/assessment': { pageType: 'assessment', pageTitle: 'Assessment Center', pageDescription: 'Test your cybersecurity knowledge and skills with structured assessments.' },
  '/enterprise-sim': { pageType: 'enterprise-sim', pageTitle: 'Enterprise Simulation', pageDescription: 'Full enterprise security simulation environment.' },
  '/cyberops': { pageType: 'cyberops', pageTitle: 'CyberOps Training', pageDescription: 'Cisco CyberOps aligned training and exercises.' },
  '/mentor-guide': { pageType: 'mentor-guide', pageTitle: 'Mentor Guide', pageDescription: 'Learn how to use the AI Mentor effectively for cybersecurity training.' },
  '/wall': { pageType: 'wall-mode', pageTitle: 'SOC Wall Mode', pageDescription: 'Multi-panel SOC monitoring wall display for real-time operations view.' },
  '/astranova': { pageType: 'astranova', pageTitle: 'AstraNova Enterprise Simulator', pageDescription: 'Enterprise infrastructure visualization — explore departments, systems, and security architecture of AstraNova Corp.' },
  '/astranova/soc': { pageType: 'astranova-soc', pageTitle: 'AstraNova SOC Operations', pageDescription: 'SOC Operations Center — investigate alerts, triage incidents, and perform security operations in the AstraNova enterprise.' },
  '/astranova/network': { pageType: 'astranova-network', pageTitle: 'AstraNova Network Lab', pageDescription: 'Network infrastructure lab — analyze packet flows, routing, and network behavior within AstraNova.' },
  '/astranova/policies': { pageType: 'astranova-policies', pageTitle: 'AstraNova Security Policies', pageDescription: 'Security policies and governance — review and apply organizational security policies for AstraNova.' },
  '/university': { pageType: 'university', pageTitle: 'University Cybersecurity Program', pageDescription: '6-day intensive cybersecurity foundation program integrated with AstraNova Enterprise simulation.' },
  '/university/astranova': { pageType: 'university-astranova', pageTitle: 'University AstraNova Simulation', pageDescription: 'University-specific AstraNova simulation environment for hands-on cybersecurity training.' },
  '/university-program': { pageType: 'university-program', pageTitle: 'University Program Overview', pageDescription: 'Industry-oriented cybersecurity foundation program overview and enrollment.' },
  '/profile': { pageType: 'profile', pageTitle: 'Your Profile', pageDescription: 'Manage your account settings and learning preferences.' },
  '/support': { pageType: 'support', pageTitle: 'Support Center', pageDescription: 'Get help with platform issues and learning questions.' },
  '/signin': { pageType: 'signin', pageTitle: 'Sign In', pageDescription: 'Sign in to access your learning dashboard, curriculum, and labs.' },
  '/login': { pageType: 'signin', pageTitle: 'Sign In', pageDescription: 'Sign in to access your learning dashboard, curriculum, and labs.' },
  '/register': { pageType: 'register', pageTitle: 'Create Account', pageDescription: 'Create your account to access the training platform and learning tools.' },
  '/forgot-password': { pageType: 'forgot-password', pageTitle: 'Forgot Password', pageDescription: 'Recover account access by resetting your password securely.' },
  '/set-password': { pageType: 'set-password', pageTitle: 'Set Password', pageDescription: 'Set or reset your account password to continue securely.' },
  '/verify-email': { pageType: 'verify-email', pageTitle: 'Verify Email', pageDescription: 'Verify your email address to activate secure account access.' },
  '/auth-error': { pageType: 'auth-error', pageTitle: 'Authentication Error', pageDescription: 'Authentication flow issue detected. Resolve this to continue securely.' },
};

function normalizePathname(pathname: string): string {
  const clean = pathname.trim().replace(/\/+$/, '');
  return clean === '' ? '/' : clean.toLowerCase();
}

function toPageTitle(pathname: string): string {
  const segment = pathname.split('/').filter(Boolean).pop();
  if (!segment) return 'Current Page';
  return segment
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function detectPageContext(pathname: string): PageContext {
  const normalizedPath = normalizePathname(pathname);
  const withPath = (context: RouteContextValue): PageContext => ({ ...context, pathname: normalizedPath });

  // SOC Environment modules (hyphenated: 1-6, slash: 7-19)
  const socMatch = normalizedPath.match(/\/soc-environment\/module(?:-|\/)(\d+)/i);
  if (socMatch) {
    const id = Number(socMatch[1]);
    return withPath({ pageType: 'soc-module', moduleId: id, pageTitle: `SOC Module ${id}`, pageDescription: 'SOC training module with integrated concepts, labs, and simulation context.' });
  }

  // Module detail pages
  const moduleMatch = normalizedPath.match(/\/modules\/(\d+)/i);
  if (moduleMatch) {
    const id = Number(moduleMatch[1]);
    return withPath({ pageType: 'module-detail', moduleId: id, pageTitle: `Module ${id}`, pageDescription: 'Course module detail page with guided learning flow and practical exercises.' });
  }

  // Course module detail pages
  const ccnaMatch = normalizedPath.match(/\/ccna\/modules\/(\d+)/i);
  if (ccnaMatch) return withPath({ pageType: 'ccna-module', moduleId: Number(ccnaMatch[1]), pageTitle: `CCNA Module ${ccnaMatch[1]}`, pageDescription: 'CCNA module focused on network engineering and operations skills.' });

  const itsmMatch = normalizedPath.match(/\/itsm\/modules\/(\d+)/i);
  if (itsmMatch) return withPath({ pageType: 'itsm-module', moduleId: Number(itsmMatch[1]), pageTitle: `ITSM Module ${itsmMatch[1]}`, pageDescription: 'IT Service Management module covering service operations, incidents, and governance.' });

  const msecMatch = normalizedPath.match(/\/msec\/modules\/(\d+)/i);
  if (msecMatch) return withPath({ pageType: 'msec-module', moduleId: Number(msecMatch[1]), pageTitle: `MSEC Module ${msecMatch[1]}`, pageDescription: 'Security engineering module with architecture and defensive control design context.' });

  const linuxMatch = normalizedPath.match(/\/linux\/modules\/(\d+)/i);
  if (linuxMatch) return withPath({ pageType: 'linux-module', moduleId: Number(linuxMatch[1]), pageTitle: `Linux Module ${linuxMatch[1]}`, pageDescription: 'Linux module focused on practical administration, troubleshooting, and security operations.' });

  // Prefix-based pages
  if (normalizedPath.startsWith('/portal/l1')) return withPath({ pageType: 'portal-l1', pageTitle: 'SOC L1 Portal', pageDescription: 'SOC Level 1 Analyst operational portal — triage, monitoring, and escalation.' });
  if (normalizedPath.startsWith('/portal/l2')) return withPath({ pageType: 'portal-l2', pageTitle: 'SOC L2 Portal', pageDescription: 'SOC Level 2 Analyst portal — deep investigation and incident analysis.' });
  if (normalizedPath.startsWith('/portal/l3')) return withPath({ pageType: 'portal-l3', pageTitle: 'SOC Level 3 / Threat Hunter Portal', pageDescription: 'SOC Level 3 / Threat Hunter portal — advanced threat hunting and architecture.' });
  if (normalizedPath.startsWith('/admin')) return withPath({ pageType: 'admin', pageTitle: 'Admin Panel', pageDescription: 'Platform administration — user management, enrollments, and analytics.' });

  const exact = ROUTE_CONTEXT_MAP[normalizedPath];
  if (exact) return withPath(exact);

  const prefixMatch = Object.entries(ROUTE_CONTEXT_MAP)
    .filter(([route]) => route !== '/' && normalizedPath.startsWith(`${route}/`))
    .sort((a, b) => b[0].length - a[0].length)[0];
  if (prefixMatch) return withPath(prefixMatch[1]);

  return withPath({
    pageType: 'contextual-page',
    pageTitle: toPageTitle(normalizedPath),
    pageDescription: `Current learning context: ${toPageTitle(normalizedPath)} page.`,
  });
}

function makeWelcomeMessage(moduleId?: number, moduleTitle?: string, activeTab?: string, pageContext?: PageContext): MentorMessage {
  if (moduleId) {
    const resolvedTitle = moduleTitle || `Module ${moduleId}`;
    return {
      id: '0',
      role: 'assistant',
      content: `**Module ${moduleId}: ${resolvedTitle}** detected.\n\nI'm **${MENTOR_PERSONA}**, your AI Mentor. I've identified your current learning context. Click **"Generate Study Plan"** below or ask me anything about this module — concepts, labs, tools, or investigations.`,
    };
  }

  if (pageContext && pageContext.pageType !== 'general') {
    return {
      id: '0',
      role: 'assistant',
      content: `**${pageContext.pageTitle}** detected.\n\nI'm **${MENTOR_PERSONA}** — *${MENTOR_CREDENTIALS}* · ${MENTOR_TITLE}.\n\nI've aligned to your current context: *${pageContext.pageDescription}*\n\nAsk me anything about this environment, or I can **generate visual diagrams** on demand. What would you like to explore?`,
    };
  }

  return {
    id: '0',
    role: 'assistant',
    content: `Welcome. I'm **${MENTOR_PERSONA}** — *${MENTOR_CREDENTIALS}* · ${MENTOR_TITLE}.\n\nI can guide you through any science, engineering, technology, or cybersecurity concept. I also **generate visual diagrams** on demand. What would you like to explore?`,
  };
}

async function streamMentorChat({
  messages,
  moduleContext,
  onDelta,
  onDone,
  onError,
}: {
  messages: { role: string; content: string | Array<{ type: string; text?: string; image_url?: { url: string } }> }[];
  moduleContext?: { moduleId?: number; moduleTitle?: string; activeTab?: string; stage?: string; language?: string; pageType?: string; pageTitle?: string; pageDescription?: string; pathname?: string };
  onDelta: (text: string) => void;
  onDone: () => void;
  onError: (msg: string) => void;
}) {
  const resp = await fetch(CHAT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
    },
    body: JSON.stringify({ messages, moduleContext }),
  });

  if (!resp.ok) {
    const data = await resp.json().catch(() => ({}));
    onError(data.error || `Error ${resp.status}`);
    return;
  }

  if (!resp.body) { onError('No response stream'); return; }

  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let idx: number;
    while ((idx = buffer.indexOf('\n')) !== -1) {
      let line = buffer.slice(0, idx);
      buffer = buffer.slice(idx + 1);
      if (line.endsWith('\r')) line = line.slice(0, -1);
      if (!line.startsWith('data: ')) continue;
      const json = line.slice(6).trim();
      if (json === '[DONE]') { onDone(); return; }
      try {
        const parsed = JSON.parse(json);
        const content = parsed.choices?.[0]?.delta?.content;
        if (content) onDelta(content);
      } catch { /* partial JSON, wait for more */ }
    }
  }
  onDone();
}

async function generateVisual({
  concept,
  moduleTitle,
  context,
}: {
  concept: string;
  moduleTitle?: string;
  context?: string;
}): Promise<{ image?: string; text?: string; error?: string }> {
  const resp = await fetch(VISUAL_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
    },
    body: JSON.stringify({ concept, moduleTitle, context }),
  });

  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    return { error: data.error || `Error ${resp.status}` };
  }
  return data;
}

// --- Sub-components ---

const ChatMessage: React.FC<{ msg: MentorMessage; canExport: boolean }> = ({ msg, canExport }) => {
  const [exporting, setExporting] = useState<'ppt' | 'pdf' | 'txt' | null>(null);

  const handleDownload = (imageData: string) => {
    const link = document.createElement('a');
    link.href = imageData;
    link.download = `soc-visual-${Date.now()}.png`;
    link.click();
  };

  const extractCleanTitle = (content: string): string => {
    const skipPhrases = /jai\s*shri\s*ram|radhe\s*radhe|jai\s*shyama?\s*sundar/i;
    const boldMatches = content.match(/\*\*(.+?)\*\*/g);
    if (boldMatches) {
      for (const m of boldMatches) {
        const text = m.replace(/\*\*/g, '').trim();
        if (text.length > 3 && !skipPhrases.test(text)) return text;
      }
    }
    const headingMatch = content.match(/^#{1,3}\s+(.+)/m);
    if (headingMatch && !skipPhrases.test(headingMatch[1])) return headingMatch[1].trim();
    return 'AI Mentor Response';
  };

  const handleExportPPT = async () => {
    setExporting('ppt');
    try {
      const title = extractCleanTitle(msg.content);
      await exportToPPT(msg.content, title);
    } catch (e) {
      console.error('PPT export failed:', e);
    } finally {
      setExporting(null);
    }
  };

  const handleExportPDF = () => {
    setExporting('pdf');
    try {
      const title = extractCleanTitle(msg.content);
      exportToPDF(msg.content, title);
    } finally {
      setExporting(null);
    }
  };

  const handleExportTXT = () => {
    setExporting('txt');
    try {
      const title = extractCleanTitle(msg.content);
      exportToTXT(msg.content, title);
    } finally {
      setExporting(null);
    }
  };

  const isActivelyStreaming = msg.id.startsWith('visual-loading-');
  const showExport = msg.role === 'assistant' && msg.id !== '0' && !isActivelyStreaming && msg.content.length > 50;
  const showExportLocked = showExport && !canExport;
  const showExportButtons = showExport && canExport;

  return (
    <div className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
      <div className={cn(
        'max-w-[88%] rounded-lg px-3 py-2 text-sm leading-relaxed',
        msg.role === 'user'
          ? 'bg-primary/20 text-foreground'
          : 'bg-secondary/50 text-foreground border border-border/30'
      )}>
        {msg.role === 'assistant' ? (
          <div className="prose prose-sm prose-invert max-w-none [&>p]:mb-2 [&>ul]:mb-2 [&>ol]:mb-2 [&>p:last-child]:mb-0">
            <ReactMarkdown>{msg.content}</ReactMarkdown>
          </div>
        ) : (
          <>
            {msg.attachedImage && (
              <div className="mb-2">
                <img
                  src={msg.attachedImage}
                  alt="Uploaded screenshot"
                  className="rounded-md border border-border/30 max-w-full max-h-48 cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => window.open(msg.attachedImage, '_blank')}
                />
              </div>
            )}
            <p>{msg.content}</p>
          </>
        )}
        {msg.image && (
          <div className="mt-2 relative group">
            <img
              src={msg.image}
              alt="AI-generated concept visual"
              className="rounded-md border border-border/30 w-full cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => window.open(msg.image, '_blank')}
            />
            <button
              onClick={() => handleDownload(msg.image!)}
              className="absolute top-2 right-2 p-1.5 rounded-md bg-background/80 border border-border/30 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
              title="Download visual"
            >
              <Download className="w-3.5 h-3.5 text-foreground" />
            </button>
          </div>
        )}
        {showExportButtons && (
          <div className="flex items-center gap-1.5 mt-2 pt-1.5 border-t border-border/20">
            <button
              onClick={handleExportPPT}
              disabled={exporting === 'ppt'}
              className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors disabled:opacity-50"
              title="Download as PowerPoint"
            >
              {exporting === 'ppt' ? <Loader2 className="w-3 h-3 animate-spin" /> : <Presentation className="w-3 h-3" />}
              PPT
            </button>
            <button
              onClick={handleExportPDF}
              disabled={exporting === 'pdf'}
              className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-md bg-accent/10 text-accent-foreground hover:bg-accent/20 transition-colors disabled:opacity-50"
              title="Download as PDF"
            >
              {exporting === 'pdf' ? <Loader2 className="w-3 h-3 animate-spin" /> : <FileText className="w-3 h-3" />}
              PDF
            </button>
            <button
              onClick={handleExportTXT}
              disabled={exporting === 'txt'}
              className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-md bg-muted/30 text-muted-foreground hover:bg-muted/50 transition-colors disabled:opacity-50"
              title="Download as Text File"
            >
              {exporting === 'txt' ? <Loader2 className="w-3 h-3 animate-spin" /> : <FileText className="w-3 h-3" />}
              TXT
            </button>
          </div>
        )}
        {showExportLocked && (
          <div className="flex items-center gap-1.5 mt-2 pt-1.5 border-t border-border/20">
            <div className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-md bg-muted/50 text-muted-foreground">
              <Lock className="w-3 h-3" />
              <span>PPT/PDF/TXT export — Admin authorized users only</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const TabBar: React.FC<{
  tabs: ConversationTab[];
  activeTabId: string;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onClose: (id: string) => void;
}> = ({ tabs, activeTabId, onSelect, onAdd, onClose }) => (
  <div className="flex items-center gap-0.5 px-2 py-1 bg-secondary/30 border-b border-border/30 overflow-x-auto scrollbar-none">
    {tabs.map(tab => (
      <button
        key={tab.id}
        onClick={() => onSelect(tab.id)}
        className={cn(
          'flex items-center gap-1 px-2.5 py-1 rounded-t-md text-[11px] font-medium transition-colors whitespace-nowrap min-w-0 max-w-[120px] group',
          tab.id === activeTabId
            ? 'bg-card text-foreground border border-border/30 border-b-transparent'
            : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
        )}
      >
        <MessageSquare className="w-3 h-3 flex-shrink-0" />
        <span className="truncate">{tab.label}</span>
        {tabs.length > 1 && (
          <X
            className="w-3 h-3 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity hover:text-destructive"
            onClick={e => { e.stopPropagation(); onClose(tab.id); }}
          />
        )}
      </button>
    ))}
    <button
      onClick={onAdd}
      className="p-1 rounded hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
      title="New topic"
    >
      <Plus className="w-3.5 h-3.5" />
    </button>
  </div>
);

// --- Main component ---

export const SOCMentorPanel: React.FC<SOCMentorPanelProps> = ({ activeTab, moduleId, moduleTitle, stage }) => {
  const location = useLocation();
  const { user, isAdmin, role: authRole } = useAuth();
  const { hasAccess: mentorAccess, loading: mentorAccessLoading } = useAIMentorAccess();
  
  // Export is allowed for: root super-admins, admins, and any user with AI mentor access enabled
  const canExport = useMemo(() => {
    if (!user) return false;
    if (isRootSuperAdmin(user.email)) return true;
    if (isAdmin) return true;
    // Any user with AI mentor access enabled can export
    if (mentorAccess) return true;
    return false;
  }, [user, isAdmin, mentorAccess]);
  const pageContext = useMemo(() => detectPageContext(location.pathname), [location.pathname]);
  const routeModuleId = pageContext.moduleId;
  const resolvedModuleId = moduleId ?? routeModuleId;
  const resolvedModule = useMemo(
    () => (resolvedModuleId ? modules.find((m) => m.id === resolvedModuleId) : undefined),
    [resolvedModuleId]
  );
  const resolvedModuleTitle = moduleTitle ?? resolvedModule?.title ?? (pageContext.pageTitle || undefined);
  const resolvedStage = stage ?? resolvedModule?.stage;
  const resolvedActiveTab = activeTab ?? 'knowledge';

  const [isOpen, setIsOpen] = useState(false);
  const [tabs, setTabs] = useState<ConversationTab[]>([
    {
      id: 'general',
      label: resolvedModuleTitle || pageContext.pageTitle || 'General',
      messages: [makeWelcomeMessage(resolvedModuleId, resolvedModuleTitle, resolvedActiveTab, pageContext)],
    },
  ]);
  const [activeConvId, setActiveConvId] = useState('general');
  const [input, setInput] = useState('');
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [language, setLanguage] = useState('en');
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingVisual, setIsGeneratingVisual] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const tabCounter = useRef(1);

  // Image paste/upload helpers
  const handleImageFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be under 5MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setAttachedImage(reader.result as string);
    reader.readAsDataURL(file);
  }, []);

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of Array.from(items)) {
      if (item.type.startsWith('image/')) {
        e.preventDefault();
        const file = item.getAsFile();
        if (file) handleImageFile(file);
        return;
      }
    }
  }, [handleImageFile]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleImageFile(file);
    if (e.target) e.target.value = '';
  }, [handleImageFile]);

  const activeConv = tabs.find(t => t.id === activeConvId) || tabs[0];
  const messages = activeConv.messages;

  const updateMessages = useCallback((updater: (msgs: MentorMessage[]) => MentorMessage[]) => {
    setTabs(prev => prev.map(t =>
      t.id === activeConvId ? { ...t, messages: updater(t.messages) } : t
    ));
  }, [activeConvId]);

  useEffect(() => {
    setTabs(prev => prev.map(t => {
      if (t.id !== 'general') return t;
      const hasUserMessages = t.messages.some(m => m.role === 'user');
      if (hasUserMessages) return t;
      return {
        ...t,
        label: resolvedModuleTitle || pageContext.pageTitle || 'General',
        messages: [makeWelcomeMessage(resolvedModuleId, resolvedModuleTitle, resolvedActiveTab, pageContext)],
      };
    }));
  }, [resolvedModuleId, resolvedModuleTitle, resolvedActiveTab, pageContext]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleAddTab = useCallback(() => {
    tabCounter.current += 1;
    const newId = `topic-${Date.now()}`;
    const newTab: ConversationTab = {
      id: newId,
      label: `Topic ${tabCounter.current}`,
      messages: [makeWelcomeMessage(resolvedModuleId, resolvedModuleTitle, resolvedActiveTab, pageContext)],
    };
    setTabs(prev => [...prev, newTab]);
    setActiveConvId(newId);
  }, [resolvedModuleId, resolvedModuleTitle, resolvedActiveTab, pageContext]);

  const handleCloseTab = useCallback((tabId: string) => {
    setTabs(prev => {
      const next = prev.filter(t => t.id !== tabId);
      if (next.length === 0) return prev;
      if (activeConvId === tabId) {
        setActiveConvId(next[next.length - 1].id);
      }
      return next;
    });
  }, [activeConvId]);

  // Auto-rename tab based on first user message
  const autoRenameTab = useCallback((msg: string) => {
    setTabs(prev => prev.map(t => {
      if (t.id !== activeConvId) return t;
      // Only rename if still has default name
      if (!t.label.startsWith('Topic') && t.label !== 'General') return t;
      // If the tab only has the welcome message, rename it
      const userMsgCount = t.messages.filter(m => m.role === 'user').length;
      if (userMsgCount > 0) return t;
      const label = msg.length > 20 ? msg.slice(0, 20) + '…' : msg;
      return { ...t, label };
    }));
  }, [activeConvId]);

  // Listen for concept-click dispatches from 5W1H panels
  const handleSendRef = useRef<(text?: string) => Promise<void>>();

  useEffect(() => {
    return onMentorQuery((event) => {
      setIsOpen(true);
      const mergedQuery = event.context ? `${event.query}\n\nContext: ${event.context}` : event.query;
      setTimeout(() => {
        handleSendRef.current?.(mergedQuery);
      }, 100);
    });
  }, []);

  const handleGenerateVisual = useCallback(async (concept?: string) => {
    const topic = concept || input.trim();
    if (!topic || isLoading || isGeneratingVisual) return;
    setInput('');
    setError(null);
    setIsGeneratingVisual(true);
    autoRenameTab(`🎨 ${topic}`);

    const userMsg: MentorMessage = { id: Date.now().toString(), role: 'user', content: `🎨 Generate visual: ${topic}` };
    updateMessages(prev => [...prev, userMsg]);

    const loadingId = 'visual-loading-' + Date.now();
    updateMessages(prev => [...prev, { id: loadingId, role: 'assistant', content: '🔄 Generating visual diagram... This may take a few seconds.' }]);

    try {
      const result = await generateVisual({
        concept: topic,
        moduleTitle: resolvedModuleTitle,
        context: resolvedActiveTab,
      });

      if (result.error) {
        updateMessages(prev => prev.map(m => m.id === loadingId
          ? { ...m, content: `⚠️ ${result.error}` }
          : m
        ));
      } else {
        updateMessages(prev => prev.map(m => m.id === loadingId
          ? { ...m, content: result.text || `Here's the visual diagram for **${topic}**:`, image: result.image }
          : m
        ));
      }
    } catch {
      updateMessages(prev => prev.map(m => m.id === loadingId
        ? { ...m, content: '⚠️ Failed to generate visual. Please try again.' }
        : m
      ));
    } finally {
      setIsGeneratingVisual(false);
    }
  }, [input, isLoading, isGeneratingVisual, resolvedModuleTitle, resolvedActiveTab, updateMessages, autoRenameTab]);

  const handleSend = useCallback(async (text?: string) => {
    const msg = (text || input).trim();
    const currentImage = attachedImage;
    if ((!msg && !currentImage) || isLoading) return;

    const visualPatterns = /^(generate\s+visual|draw|diagram|visuali[sz]e|show\s+me\s+a\s+(diagram|visual|chart|flow)|create\s+(a\s+)?(visual|diagram))/i;
    if (msg && !currentImage && visualPatterns.test(msg)) {
      const concept = msg.replace(visualPatterns, '').trim() || msg;
      handleGenerateVisual(concept);
      return;
    }

    setInput('');
    setAttachedImage(null);
    setError(null);
    const displayMsg = msg || 'Analyze this screenshot';
    autoRenameTab(currentImage ? '📷 ' + displayMsg.slice(0, 18) : displayMsg);

    const userMsg: MentorMessage = { id: Date.now().toString(), role: 'user', content: displayMsg, attachedImage: currentImage || undefined };
    updateMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    let assistantContent = '';
    const contextSystemMessage = {
      role: 'system',
      content: `Runtime context (highest priority):\n- Route: ${pageContext.pathname}\n- Page: ${pageContext.pageTitle || pageContext.pageType}\n- Context: ${pageContext.pageDescription || 'General learning context'}\n- Active Tab: ${resolvedActiveTab || 'general'}${resolvedModuleId ? `\n- Module ID: ${resolvedModuleId}` : ''}${resolvedModuleTitle ? `\n- Module Title: ${resolvedModuleTitle}` : ''}\nIf earlier conversation conflicts with this runtime context, prioritize this context.`
    };
    // Build history messages — convert attached images to multimodal format
    const historyMessages = [...messages, userMsg]
      .filter(m => m.id !== '0')
      .map(m => {
        if (m.attachedImage) {
          // Multimodal message with image
          const contentParts: Array<{ type: string; text?: string; image_url?: { url: string } }> = [];
          if (m.content) contentParts.push({ type: 'text', text: m.content });
          contentParts.push({ type: 'image_url', image_url: { url: m.attachedImage } });
          return { role: m.role, content: contentParts };
        }
        return { role: m.role, content: m.content };
      });
    const allMessages = [contextSystemMessage, ...historyMessages];

    const upsert = (chunk: string) => {
      assistantContent += chunk;
      updateMessages(prev => {
        const last = prev[prev.length - 1];
        if (last?.role === 'assistant' && last.id.startsWith('stream-')) {
          return prev.map((m, i) => i === prev.length - 1 ? { ...m, content: assistantContent } : m);
        }
        return [...prev, { id: 'stream-' + Date.now(), role: 'assistant', content: assistantContent }];
      });
    };

    try {
      await streamMentorChat({
        messages: allMessages,
        moduleContext: {
          moduleId: resolvedModuleId,
          moduleTitle: resolvedModuleTitle,
          activeTab: resolvedActiveTab,
          stage: resolvedStage,
          language,
          pageType: pageContext.pageType,
          pageTitle: pageContext.pageTitle,
          pageDescription: pageContext.pageDescription,
          pathname: pageContext.pathname,
        },
        onDelta: upsert,
        onDone: () => setIsLoading(false),
        onError: (msg) => { setError(msg); setIsLoading(false); },
      });
    } catch {
      setError('Connection failed. Please try again.');
      setIsLoading(false);
    }
  }, [input, attachedImage, isLoading, messages, resolvedModuleId, resolvedModuleTitle, resolvedActiveTab, resolvedStage, language, pageContext, updateMessages, autoRenameTab, handleGenerateVisual]);

  useEffect(() => {
    handleSendRef.current = handleSend;
  }, [handleSend]);

  const quickPrompts = useMemo(() => {
    if (resolvedModuleId && resolvedModuleTitle) {
      return [
        `Generate a study plan for Module ${resolvedModuleId}: ${resolvedModuleTitle}`,
        `What are the key concepts in ${resolvedModuleTitle}?`,
        `What skills will I build in this module?`,
        resolvedActiveTab && resolvedActiveTab !== 'knowledge' && resolvedActiveTab !== 'mentor'
          ? `Explain the ${resolvedActiveTab.replace(/-/g, ' ')} tool`
          : `What labs are in Module ${resolvedModuleId}?`,
      ];
    }

    // Page-specific quick prompts
    const contextPrompts: Record<string, string[]> = {
      'astranova': ['What is AstraNova Enterprise?', 'Explain the enterprise infrastructure', 'How do departments connect to security?', 'What should I explore first?'],
      'astranova-soc': ['How does the SOC Operations Center work?', 'Walk me through alert triage in AstraNova', 'What types of incidents can I investigate?', 'Explain the SOC analyst workflow here'],
      'astranova-network': ['Explain the AstraNova network topology', 'How do VLANs work in this environment?', 'What network tools are available?', 'Analyze a packet flow scenario'],
      'astranova-policies': ['What security policies apply to AstraNova?', 'Explain data classification policies', 'How does compliance affect SOC operations?', 'What governance frameworks are used?'],
      'university': ['What does the 6-day program cover?', 'Explain Day 1 concepts', 'How does the AstraNova simulation integrate?', 'What skills will I build in this program?'],
      'university-astranova': ['How does the university simulation differ?', 'What scenarios are available?', 'Guide me through the first investigation', 'Explain the simulation zones'],
      'university-program': ['What is the cybersecurity foundation program?', 'Who is this program designed for?', 'What are the prerequisites?', 'How is AstraNova used in the program?'],
      'dashboard': ['How do I track my progress?', 'What modules should I focus on?', 'Explain my learning metrics', 'What certifications does this prepare me for?'],
      'curriculum': ['Walk me through the 19-module curriculum', 'What is the learning progression?', 'Which modules are most critical?', 'How long does the full course take?'],
      'soc-tools': ['Explain the SIEM dashboard', 'How do I use the EDR tool?', 'Walk me through SOAR automation', 'What does the Threat Intel panel show?'],
      'tool-explorer': ['What tools are available?', 'Compare SIEM vs EDR capabilities', 'Which tools do L1 analysts use most?', 'Explain how tools connect in a SOC'],
      'cyber-range': ['What scenarios are available?', 'How does the cyber range work?', 'What skills does this develop?', 'Walk me through a scenario'],
      'labs': ['What labs are available?', 'Which lab should I start with?', 'How are labs scored?', 'Explain the investigation methodology'],
      'assessment': ['How are assessments structured?', 'What topics are covered?', 'How do I prepare for the assessment?', 'What score do I need to pass?'],
      'bootcamp': ['What does the bootcamp cover?', 'How long is the bootcamp program?', 'What prerequisites are needed?', 'What career paths does this enable?'],
      'portal-l1': ['What are my L1 analyst responsibilities?', 'How do I triage alerts effectively?', 'When should I escalate to L2?', 'Explain the shift handover process'],
      'portal-l2': ['What does L2 investigation involve?', 'How do I perform deep analysis?', 'When should I escalate to L3?', 'Explain evidence correlation techniques'],
      'portal-l3': ['What advanced hunting techniques should I use?', 'How do I create detection rules?', 'Explain threat modeling approaches', 'What makes a good incident post-mortem?'],
      'wall-mode': ['How does SOC Wall Mode work?', 'What metrics should I monitor?', 'How do I prioritize multiple alerts?', 'Explain the multi-panel layout'],
    };

    return contextPrompts[pageContext.pageType] || [
      'Explain the SIEM simulator',
      'How do I investigate alerts?',
      'What should I focus on first?',
      'Walk me through the SOC analyst workflow',
    ];
  }, [resolvedModuleId, resolvedModuleTitle, resolvedActiveTab, pageContext.pageType]);

  const visualPrompts = useMemo(() => {
    if (resolvedModuleId && resolvedModuleTitle) {
      return [
        `${resolvedModuleTitle} Concept Map`,
        `${resolvedModuleTitle} Learning Path`,
        'Incident Response Lifecycle',
        `${resolvedModuleTitle} Architecture`,
      ];
    }

    const contextVisuals: Record<string, string[]> = {
      'astranova': ['AstraNova Enterprise Architecture', 'Network Topology Map', 'Department Security Layout'],
      'astranova-soc': ['SOC Operations Workflow', 'Alert Triage Decision Tree', 'Incident Escalation Flow'],
      'astranova-network': ['Network Segmentation Diagram', 'VLAN Architecture', 'Packet Flow Visualization'],
      'soc-tools': ['SIEM Architecture', 'SOC Tool Integration Map', 'SOAR Playbook Flow'],
      'curriculum': ['SOC L1 Learning Path', '19-Module Progression Map', 'Skills Development Roadmap'],
      'university': ['6-Day Program Overview', 'Cybersecurity Foundation Map', 'AstraNova Zone Architecture'],
    };

    return contextVisuals[pageContext.pageType] || [
      'SOC Triage Workflow',
      'SIEM Architecture',
      'Incident Response Lifecycle',
    ];
  }, [resolvedModuleId, resolvedModuleTitle, pageContext.pageType]);

  const busy = isLoading || isGeneratingVisual;

  // Gate: don't render if access not granted (and finished loading)
  if (!mentorAccessLoading && !mentorAccess) return null;

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-[9999] flex items-center gap-2 px-4 py-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-pulse hover:animate-none"
        >
          <Bot className="w-5 h-5" />
          <span className="text-sm font-medium hidden sm:inline">AI Mentor</span>
          <Sparkles className="w-4 h-4 sm:hidden" />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 z-[9999] w-[440px] max-w-[calc(100vw-2rem)] h-[600px] max-h-[calc(100vh-4rem)] flex flex-col rounded-xl border border-primary/30 bg-card shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-primary/10 border-b border-primary/20">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm font-semibold text-foreground">{MENTOR_PERSONA}</p>
                <p className="text-[10px] text-muted-foreground">AI Mentor — Text + Visual Generation</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <div className="relative">
                <button
                  onClick={() => setShowLangPicker(prev => !prev)}
                  className="p-1.5 rounded hover:bg-secondary/50 transition-colors flex items-center gap-1 text-muted-foreground hover:text-foreground"
                  title="Change language"
                >
                  <Globe className="w-4 h-4" />
                  <span className="text-[10px] font-medium uppercase">{language}</span>
                </button>
                {showLangPicker && (
                  <div className="absolute right-0 top-full mt-1 w-52 max-h-64 overflow-y-auto rounded-lg border border-border/50 bg-card shadow-xl z-10">
                    {LANGUAGES.map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => { setLanguage(lang.code); setShowLangPicker(false); }}
                        className={cn(
                          'w-full text-left px-3 py-1.5 text-xs hover:bg-primary/10 transition-colors',
                          language === lang.code && 'bg-primary/15 text-primary font-medium'
                        )}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1 rounded hover:bg-secondary/50 transition-colors">
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>

          {/* Topic Tabs */}
          <TabBar
            tabs={tabs}
            activeTabId={activeConvId}
            onSelect={setActiveConvId}
            onAdd={handleAddTab}
            onClose={handleCloseTab}
          />

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map(msg => (
              <ChatMessage key={msg.id} msg={msg} canExport={canExport} />
            ))}
            {isLoading && messages[messages.length - 1]?.role !== 'assistant' && (
              <div className="flex justify-start">
                <div className="bg-secondary/50 border border-border/30 rounded-lg px-3 py-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" /> Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="mx-4 mb-2 px-3 py-2 rounded-lg bg-destructive/10 border border-destructive/20 text-xs text-destructive flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
              {error}
            </div>
          )}

          {/* Quick prompts — text */}
          {messages.length <= 2 && !busy && (
            <div className="px-4 pb-1">
              <p className="text-[10px] text-muted-foreground mb-1 font-medium uppercase tracking-wider">Ask a question</p>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map(prompt => (
                  <button
                    key={prompt}
                    onClick={() => handleSend(prompt)}
                    className="text-[11px] px-2.5 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick prompts — visual (admin only) */}
          {isAdmin && messages.length <= 2 && !busy && (
            <div className="px-4 pb-2">
              <p className="text-[10px] text-muted-foreground mb-1 font-medium uppercase tracking-wider flex items-center gap-1">
                <ImageIcon className="w-3 h-3" /> Generate a Visual
              </p>
              <div className="flex flex-wrap gap-1.5">
                {visualPrompts.map(prompt => (
                  <button
                    key={prompt}
                    onClick={() => handleGenerateVisual(prompt)}
                    className="text-[11px] px-2.5 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent-foreground hover:bg-accent/15 transition-colors flex items-center gap-1"
                  >
                    <ImageIcon className="w-3 h-3" />
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="px-3 py-2 border-t border-border/30">
            {/* Image preview */}
            {attachedImage && (
              <div className="mb-2 relative inline-block">
                <img
                  src={attachedImage}
                  alt="Attached screenshot"
                  className="max-h-24 rounded-md border border-border/30"
                />
                <button
                  onClick={() => setAttachedImage(null)}
                  className="absolute -top-1.5 -right-1.5 p-0.5 rounded-full bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/80"
                  title="Remove image"
                >
                  <XCircle className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            <div className="flex items-center gap-2">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept="image/*"
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={busy}
                title="Upload screenshot"
                className="p-2 rounded-lg bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors disabled:opacity-40"
              >
                <Paperclip className="w-4 h-4" />
              </button>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                onPaste={handlePaste}
                placeholder={attachedImage ? "Describe what to analyze..." : "Ask about concepts, paste screenshots..."}
                disabled={busy}
                className="flex-1 bg-secondary/30 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/30 disabled:opacity-50"
              />
              {isAdmin && (
                <button
                  onClick={() => handleGenerateVisual()}
                  disabled={!input.trim() || busy}
                  title="Generate visual diagram"
                  className="p-2 rounded-lg bg-accent/20 text-accent-foreground hover:bg-accent/30 transition-colors disabled:opacity-40"
                >
                  {isGeneratingVisual ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
                </button>
              )}
              <button
                onClick={() => handleSend()}
                disabled={(!input.trim() && !attachedImage) || busy}
                className="p-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition-colors disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[9px] text-muted-foreground mt-1 text-center">
              Paste screenshots (Ctrl+V) · <Paperclip className="w-2.5 h-2.5 inline" /> Upload{isAdmin && <> · <ImageIcon className="w-2.5 h-2.5 inline" /> Generate visuals</>}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
