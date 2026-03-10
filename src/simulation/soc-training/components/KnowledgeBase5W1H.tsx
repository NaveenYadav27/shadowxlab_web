import React, { useState, useMemo } from 'react';
import { module1KnowledgeTopics, type KnowledgeTopic } from '../data/knowledgeBaseModule1';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { enrichTextWithGlossary } from '@/lib/glossaryEnricher';
import { dispatchMentorQuery } from '@/hooks/useMentorDispatch';
import {
  HelpCircle, CheckCircle, XCircle, Lightbulb, Search,
  ArrowRight, Users, MapPin, Clock, Workflow, Server, Shield,
  Monitor, Database, Network, Globe, Lock, AlertTriangle, Building2,
  User, Laptop, Cloud, Eye, Bot, Sparkles
} from 'lucide-react';

const dimensionLabels = [
  { key: 'what' as const, label: 'WHAT', color: 'text-blue-400', description: 'Definition & Context', icon: Eye },
  { key: 'why' as const, label: 'WHY', color: 'text-yellow-400', description: 'Business Impact', icon: AlertTriangle },
  { key: 'who' as const, label: 'WHO', color: 'text-green-400', description: 'Responsible Teams', icon: Users },
  { key: 'when' as const, label: 'WHEN', color: 'text-purple-400', description: 'Operational Timing', icon: Clock },
  { key: 'where' as const, label: 'WHERE', color: 'text-cyan-400', description: 'Systems & Infrastructure', icon: MapPin },
  { key: 'how' as const, label: 'HOW', color: 'text-orange-400', description: 'Procedures', icon: Workflow },
];

type DimensionKey = 'what' | 'why' | 'who' | 'when' | 'where' | 'how';

interface KBProps {
  topics?: { title: string; what: string; why: string; who: string; when: string; where: string; how: string }[];
}

// ============================================================================
// AUTO-VISUAL EXTRACTORS — parse text to generate structured visuals
// ============================================================================

const iconKeywords: Record<string, React.ElementType> = {
  'soc': Shield, 'analyst': Monitor, 'server': Server, 'database': Database,
  'network': Network, 'firewall': Lock, 'cloud': Cloud, 'endpoint': Laptop,
  'siem': Database, 'it': Server, 'hr': Building2, 'compliance': Shield,
  'management': Building2, 'operations': Server, 'engineering': Laptop,
  'security': Shield, 'admin': User, 'data': Database, 'noc': Network,
  'incident': AlertTriangle, 'threat': AlertTriangle, 'audit': Eye,
  'external': Globe, 'internet': Globe, 'vpn': Lock, 'dmz': Network,
  'user': User, 'team': Users, 'department': Building2, 'owner': User,
};

function getIconForText(text: string): React.ElementType {
  const lower = text.toLowerCase();
  for (const [keyword, icon] of Object.entries(iconKeywords)) {
    if (lower.includes(keyword)) return icon;
  }
  return Server;
}

/** Extract process flow steps from HOW text */
function extractFlowSteps(text: string): string[] {
  // Try arrow-separated: "Step → Step → Step"
  if (text.includes('→')) {
    return text.split('→').map(s => s.trim()).filter(s => s.length > 3 && s.length < 120);
  }
  // Try numbered steps or sentence-separated with action verbs
  const sentences = text.split(/[.;]/).map(s => s.trim()).filter(s => s.length > 10);
  if (sentences.length >= 3) {
    return sentences.slice(0, 7).map(s => {
      // Truncate long sentences to key phrase
      if (s.length > 80) return s.slice(0, 77) + '…';
      return s;
    });
  }
  return [];
}

/** Extract entity/role cards from WHO text */
function extractEntities(text: string): { name: string; role: string; icon: React.ElementType }[] {
  const entities: { name: string; role: string; icon: React.ElementType }[] = [];
  // Match patterns like "Role (description)" or "Role — description"
  const patterns = [
    /([A-Z][A-Za-z\s\/]+?)(?:\s*\(([^)]+)\))/g,
    /([A-Z][A-Za-z\s\/]+?)(?:\s*—\s*([^.;,]+))/g,
  ];
  
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      const name = match[1].trim();
      const role = match[2].trim();
      if (name.length > 2 && name.length < 50 && !entities.find(e => e.name === name)) {
        entities.push({ name, role, icon: getIconForText(name) });
      }
    }
  }
  
  // Fallback: split by commas/periods and look for role-like phrases
  if (entities.length === 0) {
    const segments = text.split(/[,.]/).map(s => s.trim()).filter(s => s.length > 5 && s.length < 80);
    for (const seg of segments.slice(0, 6)) {
      const cleaned = seg.replace(/^(and|or|the|by|from)\s+/i, '').trim();
      if (cleaned.length > 3) {
        entities.push({ name: cleaned, role: '', icon: getIconForText(cleaned) });
      }
    }
  }
  
  return entities.slice(0, 6);
}

/** Extract location/system nodes from WHERE text */
function extractLocations(text: string): { name: string; detail: string; icon: React.ElementType }[] {
  const locations: { name: string; detail: string; icon: React.ElementType }[] = [];
  
  // Match patterns like "system (detail)" or "location — detail"
  const patterns = [
    /([A-Za-z\s-]+?)(?:\s*\(([^)]+)\))/g,
  ];
  
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      const name = match[1].trim();
      const detail = match[2].trim();
      if (name.length > 2 && name.length < 50) {
        locations.push({ name, detail, icon: getIconForText(name) });
      }
    }
  }
  
  // Fallback: split by commas and create location cards
  if (locations.length === 0) {
    const segments = text.split(/[,.]/).map(s => s.trim()).filter(s => s.length > 5 && s.length < 60);
    for (const seg of segments.slice(0, 6)) {
      const cleaned = seg.replace(/^(and|or|the|in|at|on|via|across|from)\s+/i, '').trim();
      if (cleaned.length > 3) {
        locations.push({ name: cleaned, detail: '', icon: getIconForText(cleaned) });
      }
    }
  }
  
  return locations.slice(0, 8);
}

/** Extract timing phases from WHEN text */
function extractTimeline(text: string): { phase: string; detail: string }[] {
  const phases: { phase: string; detail: string }[] = [];
  const segments = text.split(/[.;]/).map(s => s.trim()).filter(s => s.length > 10);
  
  for (const seg of segments.slice(0, 5)) {
    if (seg.length > 80) {
      phases.push({ phase: seg.slice(0, 40) + '…', detail: seg.slice(40, 80) + '…' });
    } else {
      phases.push({ phase: seg, detail: '' });
    }
  }
  return phases;
}

/** Extract key concepts from WHAT text */
function extractKeyConcepts(text: string): string[] {
  const concepts: string[] = [];
  // Find parenthetical definitions
  const matches = text.match(/([A-Z][A-Za-z\s\/]+?)(?:\s*\([^)]+\))/g);
  if (matches) {
    for (const m of matches.slice(0, 6)) {
      concepts.push(m.replace(/\([^)]+\)/, '').trim());
    }
  }
  // Find key terms in bold-like patterns or capitalized phrases
  const capMatches = text.match(/\b[A-Z][A-Z]+(?:\s+[A-Z][A-Z]+)*/g);
  if (capMatches) {
    for (const m of capMatches.slice(0, 4)) {
      if (m.length > 2 && m.length < 30 && !concepts.includes(m)) {
        concepts.push(m);
      }
    }
  }
  return concepts.slice(0, 6);
}

/** Extract impact points from WHY text */
function extractImpactPoints(text: string): string[] {
  const points = text.split(/[.;]/).map(s => s.trim()).filter(s => s.length > 15 && s.length < 120);
  return points.slice(0, 5);
}

// ============================================================================
// VISUAL COMPONENTS
// ============================================================================

const FlowVisual: React.FC<{ steps: string[] }> = ({ steps }) => {
  if (steps.length === 0) return null;
  return (
    <div className="mt-4 p-4 rounded-xl bg-secondary/10 border border-border/40">
      <div className="flex items-center gap-2 mb-3">
        <Workflow className="w-4 h-4 text-orange-400" />
        <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">Process Flow</span>
        <span className="text-[10px] text-muted-foreground ml-auto flex items-center gap-1"><Bot className="w-3 h-3" /> Click any step to explore</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((step, i) => (
          <React.Fragment key={i}>
            <button
              onClick={() => dispatchMentorQuery(`Explain this SOC process step in detail: "${step}". What are common mistakes analysts make here? What should I verify before moving to the next step?`)}
              className="px-3 py-2 rounded-lg bg-card/80 border border-border/50 text-xs text-foreground font-medium max-w-[200px] leading-relaxed hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group text-left"
            >
              <span className="text-orange-400 font-bold mr-1.5">{i + 1}.</span>
              {step}
              <Sparkles className="w-3 h-3 text-primary/40 group-hover:text-primary inline ml-1.5 transition-colors" />
            </button>
            {i < steps.length - 1 && (
              <ArrowRight className="w-4 h-4 text-orange-400/50 shrink-0" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

const EntityVisual: React.FC<{ entities: { name: string; role: string; icon: React.ElementType }[] }> = ({ entities }) => {
  if (entities.length === 0) return null;
  return (
    <div className="mt-4 p-4 rounded-xl bg-secondary/10 border border-border/40">
      <div className="flex items-center gap-2 mb-3">
        <Users className="w-4 h-4 text-green-400" />
        <span className="text-xs font-bold text-green-400 uppercase tracking-wider">Key Stakeholders</span>
        <span className="text-[10px] text-muted-foreground ml-auto flex items-center gap-1"><Bot className="w-3 h-3" /> Click to learn more</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {entities.map((entity, i) => {
          const Icon = entity.icon;
          return (
            <button key={i}
              onClick={() => dispatchMentorQuery(`Explain the role of "${entity.name}" in a SOC environment. What are their daily responsibilities? How do they interact with L1 analysts? ${entity.role ? `Context: ${entity.role}` : ''}`)}
              className="flex items-start gap-2.5 px-3 py-2.5 rounded-lg bg-card/80 border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group text-left"
            >
              <div className="w-7 h-7 rounded-lg bg-green-500/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary/10 transition-colors">
                <Icon className="w-3.5 h-3.5 text-green-400 group-hover:text-primary transition-colors" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-foreground leading-tight truncate">{entity.name}</div>
                {entity.role && <div className="text-[10px] text-muted-foreground leading-tight mt-0.5 line-clamp-2">{entity.role}</div>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const LocationVisual: React.FC<{ locations: { name: string; detail: string; icon: React.ElementType }[] }> = ({ locations }) => {
  if (locations.length === 0) return null;
  return (
    <div className="mt-4 p-4 rounded-xl bg-secondary/10 border border-border/40">
      <div className="flex items-center gap-2 mb-3">
        <MapPin className="w-4 h-4 text-cyan-400" />
        <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Systems & Locations</span>
        <span className="text-[10px] text-muted-foreground ml-auto flex items-center gap-1"><Bot className="w-3 h-3" /> Click to explore</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {locations.map((loc, i) => {
          const Icon = loc.icon;
          return (
            <button key={i}
              onClick={() => dispatchMentorQuery(`Explain "${loc.name}" in enterprise security architecture. Where does it sit in the network? What logs does it generate? How does a SOC analyst interact with it? ${loc.detail ? `Detail: ${loc.detail}` : ''}`)}
              className="px-3 py-2.5 rounded-lg bg-card/80 border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group text-left"
            >
              <div className="flex items-center gap-2 mb-1">
                <Icon className="w-3.5 h-3.5 text-cyan-400 group-hover:text-primary transition-colors" />
                <span className="text-xs font-semibold text-foreground truncate">{loc.name}</span>
              </div>
              {loc.detail && <div className="text-[10px] text-muted-foreground line-clamp-2">{loc.detail}</div>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const TimelineVisual: React.FC<{ phases: { phase: string; detail: string }[] }> = ({ phases }) => {
  if (phases.length === 0) return null;
  return (
    <div className="mt-4 p-4 rounded-xl bg-secondary/10 border border-border/40">
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-4 h-4 text-purple-400" />
        <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Timing & Phases</span>
        <span className="text-[10px] text-muted-foreground ml-auto flex items-center gap-1"><Bot className="w-3 h-3" /> Click to explore</span>
      </div>
      <div className="space-y-2">
        {phases.map((phase, i) => (
          <button key={i}
            onClick={() => dispatchMentorQuery(`Explain the timing and significance of this operational phase: "${phase.phase}". What SLAs apply? What happens if this is delayed? ${phase.detail ? `Detail: ${phase.detail}` : ''}`)}
            className="flex items-start gap-3 w-full text-left hover:bg-primary/5 rounded-lg px-2 py-1 transition-all cursor-pointer group"
          >
            <div className="flex flex-col items-center shrink-0">
              <div className="w-3 h-3 rounded-full bg-purple-500/30 border-2 border-purple-400 group-hover:border-primary transition-colors" />
              {i < phases.length - 1 && <div className="w-0.5 h-6 bg-purple-500/20" />}
            </div>
            <div className="min-w-0 pb-1">
              <div className="text-xs text-foreground font-medium leading-relaxed">{phase.phase}</div>
              {phase.detail && <div className="text-[10px] text-muted-foreground mt-0.5">{phase.detail}</div>}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

const ConceptVisual: React.FC<{ concepts: string[]; topicTitle?: string }> = ({ concepts, topicTitle }) => {
  if (concepts.length === 0) return null;
  return (
    <div className="mt-4 p-4 rounded-xl bg-secondary/10 border border-border/40">
      <div className="flex items-center gap-2 mb-3">
        <Eye className="w-4 h-4 text-blue-400" />
        <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Key Concepts</span>
        <span className="text-[10px] text-muted-foreground ml-auto flex items-center gap-1"><Bot className="w-3 h-3" /> Click to ask AI Mentor</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {concepts.map((concept, i) => (
          <button key={i}
            onClick={() => dispatchMentorQuery(`Explain "${concept}" in the context of ${topicTitle || 'SOC operations'}. What is it? Why is it important for SOC analysts? Give me a practical example of how it's used in investigation.`)}
            className="px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 hover:bg-primary/15 hover:border-primary/40 hover:text-primary transition-all cursor-pointer group flex items-center gap-1.5"
          >
            {concept}
            <Sparkles className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        ))}
      </div>
    </div>
  );
};

const ImpactVisual: React.FC<{ points: string[] }> = ({ points }) => {
  if (points.length === 0) return null;
  return (
    <div className="mt-4 p-4 rounded-xl bg-secondary/10 border border-border/40">
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle className="w-4 h-4 text-yellow-400" />
        <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider">Impact Analysis</span>
        <span className="text-[10px] text-muted-foreground ml-auto flex items-center gap-1"><Bot className="w-3 h-3" /> Click to analyze</span>
      </div>
      <div className="space-y-2">
        {points.map((point, i) => (
          <button key={i}
            onClick={() => dispatchMentorQuery(`Analyze this business impact in detail: "${point}". What are the financial, legal, and reputational consequences? How should a SOC analyst prioritize this?`)}
            className="flex items-start gap-2.5 px-3 py-2 rounded-lg bg-card/80 border border-border/50 w-full text-left hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group"
          >
            <div className="w-5 h-5 rounded-full bg-yellow-500/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary/10 transition-colors">
              <span className="text-[10px] font-bold text-yellow-400">{i + 1}</span>
            </div>
            <span className="text-xs text-foreground/90 leading-relaxed">{point}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// Dimension Visual Router — picks the right visual for each dimension
// ============================================================================

const DimensionVisual: React.FC<{ dimension: DimensionKey; text: string; topicTitle?: string }> = ({ dimension, text, topicTitle }) => {
  const visual = useMemo(() => {
    switch (dimension) {
      case 'what':
        return <ConceptVisual concepts={extractKeyConcepts(text)} topicTitle={topicTitle} />;
      case 'why':
        return <ImpactVisual points={extractImpactPoints(text)} />;
      case 'who':
        return <EntityVisual entities={extractEntities(text)} />;
      case 'when':
        return <TimelineVisual phases={extractTimeline(text)} />;
      case 'where':
        return <LocationVisual locations={extractLocations(text)} />;
      case 'how':
        return <FlowVisual steps={extractFlowSteps(text)} />;
      default:
        return null;
    }
  }, [dimension, text, topicTitle]);

  return visual;
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export const KnowledgeBase5W1H: React.FC<KBProps> = ({ topics: externalTopics }) => {
  const effectiveTopics: KnowledgeTopic[] = externalTopics
    ? externalTopics.map((t, i) => ({
        id: `ext-${i}`,
        title: t.title,
        category: 'Module Topic',
        what: t.what,
        why: t.why,
        who: t.who,
        when: t.when,
        where: t.where,
        how: t.how,
        realExample: '',
        investigationScenario: '',
        knowledgeCheck: { question: '', options: [], correctIndex: 0, explanation: '' },
      }))
    : module1KnowledgeTopics;

  const [selectedTopic, setSelectedTopic] = useState<string>(effectiveTopics[0]?.id || '');
  const [activeDimension, setActiveDimension] = useState<DimensionKey>('what');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number | null>>({});
  const [quizRevealed, setQuizRevealed] = useState<Record<string, boolean>>({});

  const topic = effectiveTopics.find(t => t.id === selectedTopic) || effectiveTopics[0];

  const handleQuizAnswer = (topicId: string, index: number) => {
    if (quizRevealed[topicId]) return;
    setQuizAnswers(prev => ({ ...prev, [topicId]: index }));
    setQuizRevealed(prev => ({ ...prev, [topicId]: true }));
  };

  const hasQuiz = topic.knowledgeCheck.question.length > 0;
  const hasExample = topic.realExample.length > 0;
  const hasScenario = topic.investigationScenario.length > 0;

  const activeDimensionMeta = dimensionLabels.find(d => d.key === activeDimension)!;
  const ActiveDimensionIcon = activeDimensionMeta.icon;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {effectiveTopics.map(t => (
          <button key={t.id} onClick={() => { setSelectedTopic(t.id); setActiveDimension('what'); }}
            className={cn('px-3 py-2 rounded-lg border text-xs font-medium transition-all', selectedTopic === t.id ? 'border-primary bg-primary/5 text-primary' : 'border-border/50 text-muted-foreground hover:border-primary/30')}>
            {t.title}
          </button>
        ))}
      </div>

      <div className="border border-border/50 rounded-lg bg-card/30 overflow-hidden">
        <div className="p-4 border-b border-border/30">
          <Badge variant="outline" className="text-[10px] mb-2">{topic.category}</Badge>
          <h3 className="font-semibold text-lg">{topic.title}</h3>
        </div>

        <div className="flex items-center gap-1 p-2 border-b border-border/30 overflow-x-auto bg-secondary/5">
          {dimensionLabels.map(d => {
            const DIcon = d.icon;
            return (
              <button key={d.key} onClick={() => setActiveDimension(d.key)}
                className={cn('px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap flex items-center gap-1.5', activeDimension === d.key ? `bg-primary/10 border border-primary/30 ${d.color}` : 'text-muted-foreground hover:text-foreground')}>
                <DIcon className="w-3 h-3" />
                {d.label}
              </button>
            );
          })}
        </div>

        <div className="p-5 space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ActiveDimensionIcon className={cn('w-4 h-4', activeDimensionMeta.color)} />
              <span className={cn('text-xs font-bold', activeDimensionMeta.color)}>
                {activeDimensionMeta.label}
              </span>
              <span className="text-xs text-muted-foreground">— {activeDimensionMeta.description}</span>
            </div>
            <p className="text-sm text-foreground/90 leading-relaxed">{enrichTextWithGlossary(topic[activeDimension])}</p>
          </div>

          {/* Auto-generated visual for the active dimension */}
          <DimensionVisual dimension={activeDimension} text={topic[activeDimension]} topicTitle={topic.title} />

          {hasExample && (
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
              <div className="flex items-center gap-2 mb-1"><Lightbulb className="w-4 h-4 text-yellow-400" /><span className="text-xs font-semibold">Real Enterprise Example</span></div>
              <p className="text-xs text-muted-foreground">{enrichTextWithGlossary(topic.realExample)}</p>
            </div>
          )}

          {hasScenario && (
            <div className="p-3 rounded-lg bg-secondary/20 border border-border/30">
              <div className="flex items-center gap-2 mb-1"><Search className="w-4 h-4 text-primary" /><span className="text-xs font-semibold">Investigation Scenario</span></div>
              <p className="text-xs text-muted-foreground">{enrichTextWithGlossary(topic.investigationScenario)}</p>
            </div>
          )}

          {hasQuiz && (
            <div className="p-3 rounded-lg border border-border/30 bg-background/30">
              <div className="flex items-center gap-2 mb-2"><HelpCircle className="w-4 h-4 text-blue-400" /><span className="text-xs font-semibold">Knowledge Check</span></div>
              <p className="text-sm font-medium mb-3">{topic.knowledgeCheck.question}</p>
              <div className="space-y-2">
                {topic.knowledgeCheck.options.map((opt, i) => {
                  const isRevealed = quizRevealed[topic.id];
                  const isSelected = quizAnswers[topic.id] === i;
                  const isCorrect = topic.knowledgeCheck.correctIndex === i;
                  return (
                    <button key={i} onClick={() => handleQuizAnswer(topic.id, i)} disabled={isRevealed}
                      className={cn('w-full text-left px-3 py-2 rounded-md text-xs border transition-all flex items-center gap-2',
                        isRevealed && isCorrect ? 'border-green-500 bg-green-500/10 text-green-400' :
                        isRevealed && isSelected && !isCorrect ? 'border-red-500 bg-red-500/10 text-red-400' :
                        !isRevealed ? 'border-border/50 hover:border-primary/50 text-muted-foreground hover:text-foreground' : 'border-border/30 text-muted-foreground/50')}>
                      {isRevealed && isCorrect && <CheckCircle className="w-3.5 h-3.5 shrink-0" />}
                      {isRevealed && isSelected && !isCorrect && <XCircle className="w-3.5 h-3.5 shrink-0" />}
                      {!isRevealed && <span className="w-4 h-4 rounded-full border border-border/50 shrink-0 flex items-center justify-center text-[10px]">{String.fromCharCode(65 + i)}</span>}
                      {opt}
                    </button>
                  );
                })}
              </div>
              {quizRevealed[topic.id] && (
                <div className="mt-3 p-2 rounded bg-secondary/20 text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Explanation: </span>{topic.knowledgeCheck.explanation}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
