import React, { useState, useRef, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { MessageSquare, X, Send, Shield, Bot, Loader2, AlertCircle, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { onMentorQuery } from '@/hooks/useMentorDispatch';

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/soc-mentor-chat`;
const MENTOR_PERSONA = 'Naveen Kumar Yadav';

interface MentorMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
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
  moduleContext?: { moduleId?: number; moduleTitle?: string; activeTab?: string; stage?: string };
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

export const SOCMentorPanel: React.FC<SOCMentorPanelProps> = ({ activeTab, moduleId, moduleTitle, stage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<MentorMessage[]>([
    {
      id: '0',
      role: 'assistant',
      content: `Welcome to your SOC shift. I'm **${MENTOR_PERSONA}**, your senior analyst mentor. I can explain any simulator, walk you through investigation labs, break down cybersecurity concepts, or guide your thinking on any module topic. What would you like to explore?`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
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
      // Delay slightly to ensure panel is open before sending
      setTimeout(() => {
        handleSendRef.current?.(event.query);
      }, 100);
    });
  }, []);

  const handleSend = useCallback(async (text?: string) => {
    const msg = (text || input).trim();
    if (!msg || isLoading) return;
    setInput('');
    setError(null);

    const userMsg: MentorMessage = { id: Date.now().toString(), role: 'user', content: msg };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    let assistantContent = '';
    const allMessages = [...messages, userMsg]
      .filter(m => m.id !== '0') // skip initial greeting for API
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
        moduleContext: { moduleId, moduleTitle, activeTab, stage },
        onDelta: upsert,
        onDone: () => setIsLoading(false),
        onError: (msg) => { setError(msg); setIsLoading(false); },
      });
    } catch {
      setError('Connection failed. Please try again.');
      setIsLoading(false);
    }
  }, [input, isLoading, messages, moduleId, moduleTitle, activeTab, stage]);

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

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-pulse hover:animate-none"
        >
          <Bot className="w-5 h-5" />
          <span className="text-sm font-medium hidden sm:inline">AI SOC Mentor</span>
          <Sparkles className="w-4 h-4 sm:hidden" />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[420px] max-w-[calc(100vw-2rem)] h-[560px] max-h-[calc(100vh-4rem)] flex flex-col rounded-xl border border-primary/30 bg-card shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-primary/10 border-b border-primary/20">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm font-semibold text-foreground">{MENTOR_PERSONA}</p>
                <p className="text-[10px] text-muted-foreground">AI SOC Mentor — Powered by Lovable AI</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 rounded hover:bg-secondary/50 transition-colors">
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map(msg => (
              <div key={msg.id} className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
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
                </div>
              </div>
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

          {/* Quick prompts */}
          {messages.length <= 2 && !isLoading && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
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
          )}

          {/* Input */}
          <div className="px-3 py-2 border-t border-border/30">
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                placeholder="Ask about simulators, labs, concepts..."
                disabled={isLoading}
                className="flex-1 bg-secondary/30 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/30 disabled:opacity-50"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                className="p-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition-colors disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
