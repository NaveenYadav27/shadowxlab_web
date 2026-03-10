import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { MessageSquare, X, Send, Shield, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

// ─── Rule-based SOC Mentor (Zero-AI, deterministic) ───

interface MentorMessage {
  id: string;
  role: 'mentor' | 'student';
  content: string;
  timestamp: Date;
}

const MENTOR_PERSONA = 'Naveen Kumar Yadav';

// Knowledge base keyed by topic keywords
const MENTOR_KNOWLEDGE: Record<string, string> = {
  // Module 1 concepts
  'asset': `In a SOC, every device, server, and application is an "asset." Your first job as an L1 analyst is to know *what you are protecting*. If you cannot identify the asset behind an alert, you cannot assess its business impact. Start by reviewing the Enterprise Asset Inventory — filter by criticality and ask: "If this system went down for 4 hours, what business process stops?"`,
  'classification': `Data classification determines how aggressively you respond to an incident. A breach involving "Restricted" data (PII, financial records) triggers mandatory regulatory reporting under CERT-In (6 hours) and DPDP Act (72 hours). "Internal" data loss is serious but won't trigger the same legal consequences. Always check data classification *before* you escalate — it directly affects the urgency and who gets notified.`,
  'impact': `Business impact analysis is what separates a technician from an analyst. When you see an alert, don't just think "is this malicious?" — think "what is the *consequence* if this succeeds?" A compromised web server costs revenue. A breached customer database costs lawsuits. A ransomware attack on finance stops payroll. The Business Impact Console helps you practice this thinking.`,
  'soc role': `The SOC operates in tiers. L1 analysts monitor, triage, and escalate. L2 analysts investigate deeply — they correlate logs, hunt for IOCs, and confirm incidents. L3 analysts are threat hunters and architects. Incident Responders execute containment and recovery. The SOC Manager coordinates across all tiers and communicates with executives. Know your boundaries — if you're L1, escalate when the situation exceeds your playbook.`,
  'escalation': `Escalation is not failure — it is professional judgment. You escalate when: (1) The alert matches a known critical pattern but you cannot confirm, (2) Multiple systems are affected, (3) The asset is business-critical, (4) You suspect data exfiltration. Always document *what you observed* and *why you are escalating* — this is your professional credibility.`,
  'investigation': `Every SOC investigation follows a pattern: Observe → Correlate → Hypothesize → Validate → Report. Start with the raw log. Identify the source IP, timestamp, and action. Cross-reference with known-good baselines. Ask: "Is this normal for this user, at this time, from this location?" If the answer is no, you have a lead. Follow it.`,
  'brute force': `Brute-force attacks show a pattern: multiple failed authentication attempts from a single source, often followed by a successful login. In logs, look for repeated 4625 (Windows) or "Failed password" (Linux) events. If a successful login follows, check: Was it the same source IP? Was MFA bypassed? What did the account access after login? This is your investigation trail.`,
  'log': `Logs are the foundation of all SOC work. Authentication logs show who accessed what. Network logs show data movement. Application logs show what happened inside systems. SIEM aggregates all of these. As an L1 analyst, your skill is reading logs quickly and identifying anomalies — timestamps that don't match business hours, IP addresses from unexpected geolocations, actions that deviate from the user's normal behavior.`,
  'siem': `SIEM (Security Information and Event Management) is your primary tool. It collects logs from across the enterprise, normalizes them, and generates alerts based on correlation rules. As an L1, you will spend most of your shift in the SIEM — reviewing alerts, investigating offenses, and documenting findings. The SIEM doesn't think for you — it surfaces patterns. Your job is to apply judgment.`,
  'noc': `SOC and NOC are different teams with different missions. NOC monitors network *availability* — uptime, bandwidth, performance. SOC monitors network *security* — threats, intrusions, data breaches. Sometimes their work overlaps: a DDoS attack affects both availability and security. The key difference is intent: NOC asks "Is the network working?" SOC asks "Is the network compromised?"`,
  'governance': `Governance, Risk, and Compliance (GRC) sets the rules SOC operates within. Compliance frameworks like ISO 27001, NIST CSF, and PCI DSS define what must be monitored, how incidents must be reported, and what evidence must be retained. SOC analysts don't write policies — but they enforce them through detection, investigation, and documentation.`,
  'shift': `SOC operates 24/7 in shifts. A shift handover is critical — the incoming analyst must know: What incidents are open? What is being investigated? Are there any pending escalations? A poor handover means threats slip through the gap. Treat every handover as a professional briefing, not a casual conversation.`,
  'help': `I'm here to guide your thinking, not give you answers. In a real SOC, you won't have someone handing you conclusions — you'll have logs, tools, and your judgment. Ask me about: asset identification, data classification, business impact, SOC team structure, investigation methodology, escalation criteria, or any concept from Module 1. I'll help you think through it like an analyst.`,
  'hello': `Welcome to your SOC shift. I'm ${MENTOR_PERSONA}, your senior analyst mentor. In this module, you're building the foundation every SOC analyst needs — understanding the enterprise you protect, the data you safeguard, and the team you work with. What would you like to explore?`,
  'hi': `Welcome to your SOC shift. I'm ${MENTOR_PERSONA}, your senior analyst mentor. In this module, you're building the foundation every SOC analyst needs — understanding the enterprise you protect, the data you safeguard, and the team you work with. What would you like to explore?`,
};

// Context-specific responses based on active tab
const TAB_CONTEXT: Record<string, string> = {
  'knowledge': `You're in the Knowledge Base. This section uses the 5W1H investigative framework — What, Why, Who, When, Where, How. Don't just read the content — challenge yourself to answer each dimension before expanding the section. If you can explain the "Why" and "Who" for any concept, you're thinking like an analyst, not memorizing like a student.`,
  'assets': `You're exploring the Enterprise Asset Inventory. This is your first operational task — mapping the infrastructure you protect. Focus on: Which assets are business-critical? Which ones handle restricted data? Which have monitoring gaps? An attacker will target the highest-value asset with the weakest monitoring. Can you identify that asset?`,
  'impact': `You're in the Business Impact Console. Select a scenario and analyze the consequences. Don't just look at the financial numbers — consider operational disruption, regulatory exposure, and reputation damage. Ask yourself: "If I were briefing the CISO on this incident, what three facts would I lead with?"`,
  'roles': `You're in the SOC Role Simulator. Understand each role's responsibilities and decision points. As an L1 analyst, your job is triage and escalation — not deep investigation or containment. But understanding what L2, L3, and IR do helps you write better escalation reports and ask better questions.`,
  'classification': `You're in the Data Classification Engine. Practice classifying datasets accurately — in a real SOC, misclassifying data can mean the difference between a routine incident and a regulatory violation. Think about: Who should access this data? What happens if it's leaked? What laws govern it?`,
  'investigation': `You're in your first SOC Investigation Lab. This is where theory meets practice. Review the authentication logs carefully. Look for patterns — timestamps, IP addresses, success/failure sequences. Don't rush to conclusions. Document what you observe before you assess.`,
};

function findBestResponse(input: string, activeTab?: string): string {
  const lower = input.toLowerCase().trim();
  
  // Check for keyword matches
  const keywords = Object.keys(MENTOR_KNOWLEDGE);
  let bestMatch = '';
  let bestScore = 0;
  
  for (const keyword of keywords) {
    const parts = keyword.split(' ');
    let score = 0;
    for (const part of parts) {
      if (lower.includes(part)) score += part.length;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = keyword;
    }
  }
  
  if (bestScore >= 3 && bestMatch) {
    return MENTOR_KNOWLEDGE[bestMatch];
  }
  
  // If no keyword match, provide context-aware response
  if (activeTab && TAB_CONTEXT[activeTab]) {
    return TAB_CONTEXT[activeTab] + `\n\nWhat specific concept are you working through? I can help you think deeper about assets, data classification, business impact, SOC roles, investigation methodology, or escalation criteria.`;
  }
  
  return `Good question. In a SOC, the answer depends on context — what system is involved, what data is at risk, and what the business impact would be. Can you be more specific about what you're investigating? Try asking about: asset identification, data classification, business impact, SOC team roles, investigation steps, or escalation criteria.`;
}

interface SOCMentorPanelProps {
  activeTab?: string;
}

export const SOCMentorPanel: React.FC<SOCMentorPanelProps> = ({ activeTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<MentorMessage[]>([
    {
      id: '0',
      role: 'mentor',
      content: `Welcome to your SOC shift. I'm ${MENTOR_PERSONA}, your senior analyst mentor. I'll guide your thinking throughout Module 1 — ask me about any concept, tool, or investigation scenario. What would you like to explore?`,
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const studentMsg: MentorMessage = {
      id: Date.now().toString(),
      role: 'student',
      content: input.trim(),
      timestamp: new Date(),
    };
    const response = findBestResponse(input, activeTab);
    const mentorMsg: MentorMessage = {
      id: (Date.now() + 1).toString(),
      role: 'mentor',
      content: response,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, studentMsg, mentorMsg]);
    setInput('');
  };

  // Quick prompts based on active tab
  const quickPrompts = activeTab ? [
    activeTab === 'knowledge' ? 'What is 5W1H?' : null,
    activeTab === 'assets' ? 'How do I identify critical assets?' : null,
    activeTab === 'impact' ? 'Why does business impact matter?' : null,
    activeTab === 'roles' ? 'What does an L1 analyst do?' : null,
    activeTab === 'classification' ? 'How do I classify data?' : null,
    activeTab === 'investigation' ? 'How do I investigate brute force?' : null,
  ].filter(Boolean) as string[] : ['What should I learn first?', 'Help me understand SOC roles'];

  return (
    <>
      {/* Floating trigger */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-105"
        >
          <Shield className="w-5 h-5" />
          <span className="text-sm font-medium hidden sm:inline">SOC Mentor</span>
          <MessageSquare className="w-4 h-4 sm:hidden" />
        </button>
      )}

      {/* Panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-4rem)] flex flex-col rounded-xl border border-primary/30 bg-card shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-primary/10 border-b border-primary/20">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm font-semibold text-foreground">{MENTOR_PERSONA}</p>
                <p className="text-[10px] text-muted-foreground">Senior SOC Analyst — Mentor</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 rounded hover:bg-secondary/50 transition-colors">
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map(msg => (
              <div key={msg.id} className={cn('flex', msg.role === 'student' ? 'justify-end' : 'justify-start')}>
                <div className={cn(
                  'max-w-[85%] rounded-lg px-3 py-2 text-sm leading-relaxed',
                  msg.role === 'student'
                    ? 'bg-primary/20 text-foreground'
                    : 'bg-secondary/50 text-foreground border border-border/30'
                )}>
                  {msg.content.split('\n').map((line, i) => (
                    <p key={i} className={i > 0 ? 'mt-2' : ''}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Quick prompts */}
          {messages.length <= 2 && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {quickPrompts.map(prompt => (
                <button
                  key={prompt}
                  onClick={() => { setInput(prompt); }}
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
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Ask your senior analyst..."
                className="flex-1 bg-secondary/30 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/30"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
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
