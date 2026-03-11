import React, { useState, useRef, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { X, Send, Bot, Loader2, AlertCircle, Sparkles, Image as ImageIcon, Download, Globe } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { onMentorQuery } from '@/hooks/useMentorDispatch';

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/soc-mentor-chat`;
const VISUAL_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/soc-mentor-visual`;
const MENTOR_PERSONA = 'Naveen Kumar Yadav';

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
  image?: string; // base64 image data URL
}

interface SOCMentorPanelProps {
  activeTab?: string;
  moduleId?: number;
  moduleTitle?: string;
  stage?: string;
}

async function streamMentorChat({
  messages,
  moduleContext,
  onDelta,
  onDone,
  onError,
}: {
  messages: { role: string; content: string }[];
  moduleContext?: { moduleId?: number; moduleTitle?: string; activeTab?: string; stage?: string; language?: string };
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

// Sub-component for rendering a single message
const ChatMessage: React.FC<{ msg: MentorMessage }> = ({ msg }) => {
  const handleDownload = (imageData: string) => {
    const link = document.createElement('a');
    link.href = imageData;
    link.download = `soc-visual-${Date.now()}.png`;
    link.click();
  };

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
          <p>{msg.content}</p>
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
      </div>
    </div>
  );
};

export const SOCMentorPanel: React.FC<SOCMentorPanelProps> = ({ activeTab, moduleId, moduleTitle, stage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<MentorMessage[]>([
    {
      id: '0',
      role: 'assistant',
      content: `Welcome to your SOC shift. I'm **${MENTOR_PERSONA}**, your senior analyst mentor. I can explain any simulator, walk you through investigation labs, break down cybersecurity concepts, or **generate visual diagrams** for any topic. What would you like to explore?`,
    },
  ]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('en');
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingVisual, setIsGeneratingVisual] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Listen for concept-click dispatches from 5W1H panels
  const handleSendRef = useRef<(text?: string) => Promise<void>>();

  useEffect(() => {
    return onMentorQuery((event) => {
      setIsOpen(true);
      setTimeout(() => {
        handleSendRef.current?.(event.query);
      }, 100);
    });
  }, []);

  const handleGenerateVisual = useCallback(async (concept?: string) => {
    const topic = concept || input.trim();
    if (!topic || isLoading || isGeneratingVisual) return;
    setInput('');
    setError(null);
    setIsGeneratingVisual(true);

    const userMsg: MentorMessage = { id: Date.now().toString(), role: 'user', content: `🎨 Generate visual: ${topic}` };
    setMessages(prev => [...prev, userMsg]);

    // Add a loading placeholder
    const loadingId = 'visual-loading-' + Date.now();
    setMessages(prev => [...prev, { id: loadingId, role: 'assistant', content: '🔄 Generating visual diagram... This may take a few seconds.' }]);

    try {
      const result = await generateVisual({ concept: topic, moduleTitle, context: activeTab });

      if (result.error) {
        setMessages(prev => prev.map(m => m.id === loadingId
          ? { ...m, content: `⚠️ ${result.error}` }
          : m
        ));
      } else {
        setMessages(prev => prev.map(m => m.id === loadingId
          ? { ...m, content: result.text || `Here's the visual diagram for **${topic}**:`, image: result.image }
          : m
        ));
      }
    } catch {
      setMessages(prev => prev.map(m => m.id === loadingId
        ? { ...m, content: '⚠️ Failed to generate visual. Please try again.' }
        : m
      ));
    } finally {
      setIsGeneratingVisual(false);
    }
  }, [input, isLoading, isGeneratingVisual, moduleTitle, activeTab]);

  const handleSend = useCallback(async (text?: string) => {
    const msg = (text || input).trim();
    if (!msg || isLoading) return;

    // Auto-detect visual requests and route to visual generator
    const visualPatterns = /^(generate\s+visual|draw|diagram|visuali[sz]e|show\s+me\s+a\s+(diagram|visual|chart|flow)|create\s+(a\s+)?(visual|diagram))/i;
    if (visualPatterns.test(msg)) {
      const concept = msg.replace(visualPatterns, '').trim() || msg;
      handleGenerateVisual(concept);
      return;
    }

    setInput('');
    setError(null);

    const userMsg: MentorMessage = { id: Date.now().toString(), role: 'user', content: msg };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    let assistantContent = '';
    const allMessages = [...messages, userMsg]
      .filter(m => m.id !== '0')
      .map(m => ({ role: m.role, content: m.content }));

    const upsert = (chunk: string) => {
      assistantContent += chunk;
      setMessages(prev => {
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
        moduleContext: { moduleId, moduleTitle, activeTab, stage, language },
        onDelta: upsert,
        onDone: () => setIsLoading(false),
        onError: (msg) => { setError(msg); setIsLoading(false); },
      });
    } catch {
      setError('Connection failed. Please try again.');
      setIsLoading(false);
    }
  }, [input, isLoading, messages, moduleId, moduleTitle, activeTab, stage, language]);

  // Keep ref updated for dispatch listener
  useEffect(() => {
    handleSendRef.current = handleSend;
  }, [handleSend]);

  const quickPrompts = [
    'Explain the SIEM simulator',
    'How do I investigate alerts?',
    'What should I focus on in this module?',
    activeTab && activeTab !== 'knowledge' && activeTab !== 'mentor'
      ? `Explain the ${activeTab.replace(/-/g, ' ')} tool`
      : null,
  ].filter(Boolean) as string[];

  const visualPrompts = [
    'SOC Triage Workflow',
    'SIEM Architecture',
    'Incident Response Lifecycle',
    moduleTitle ? `${moduleTitle} Overview` : null,
  ].filter(Boolean) as string[];

  const busy = isLoading || isGeneratingVisual;

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-[9999] flex items-center gap-2 px-4 py-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-pulse hover:animate-none"
        >
          <Bot className="w-5 h-5" />
          <span className="text-sm font-medium hidden sm:inline">AI SOC Mentor</span>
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
                <p className="text-[10px] text-muted-foreground">AI SOC Mentor — Text + Visual Generation</p>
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

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map(msg => (
              <ChatMessage key={msg.id} msg={msg} />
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

          {/* Quick prompts — visual */}
          {messages.length <= 2 && !busy && (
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
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                placeholder="Ask about concepts or request visuals..."
                disabled={busy}
                className="flex-1 bg-secondary/30 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/30 disabled:opacity-50"
              />
              <button
                onClick={() => handleGenerateVisual()}
                disabled={!input.trim() || busy}
                title="Generate visual diagram"
                className="p-2 rounded-lg bg-accent/20 text-accent-foreground hover:bg-accent/30 transition-colors disabled:opacity-40"
              >
                {isGeneratingVisual ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
              </button>
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || busy}
                className="p-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition-colors disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[9px] text-muted-foreground mt-1 text-center">
              Press Enter to chat · Click <ImageIcon className="w-2.5 h-2.5 inline" /> to generate visual diagrams
            </p>
          </div>
        </div>
      )}
    </>
  );
};
