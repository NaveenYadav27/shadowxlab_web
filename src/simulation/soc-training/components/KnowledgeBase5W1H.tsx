import React, { useState } from 'react';
import { module1KnowledgeTopics, type KnowledgeTopic } from '../data/knowledgeBaseModule1';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { HelpCircle, CheckCircle, XCircle, Lightbulb, Search } from 'lucide-react';

const dimensionLabels = [
  { key: 'what' as const, label: 'WHAT', color: 'text-blue-400', description: 'Definition & Context' },
  { key: 'why' as const, label: 'WHY', color: 'text-yellow-400', description: 'Business Impact' },
  { key: 'who' as const, label: 'WHO', color: 'text-green-400', description: 'Responsible Teams' },
  { key: 'when' as const, label: 'WHEN', color: 'text-purple-400', description: 'Operational Timing' },
  { key: 'where' as const, label: 'WHERE', color: 'text-cyan-400', description: 'Systems & Infrastructure' },
  { key: 'how' as const, label: 'HOW', color: 'text-orange-400', description: 'Procedures' },
];

type DimensionKey = 'what' | 'why' | 'who' | 'when' | 'where' | 'how';

interface KBProps {
  topics?: { title: string; what: string; why: string; who: string; when: string; where: string; how: string }[];
}

export const KnowledgeBase5W1H: React.FC<KBProps> = ({ topics: externalTopics }) => {
  // Normalize external topics to KnowledgeTopic shape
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
          {dimensionLabels.map(d => (
            <button key={d.key} onClick={() => setActiveDimension(d.key)}
              className={cn('px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap', activeDimension === d.key ? `bg-primary/10 border border-primary/30 ${d.color}` : 'text-muted-foreground hover:text-foreground')}>
              {d.label}
            </button>
          ))}
        </div>

        <div className="p-5 space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={cn('text-xs font-bold', dimensionLabels.find(d => d.key === activeDimension)?.color)}>
                {dimensionLabels.find(d => d.key === activeDimension)?.label}
              </span>
              <span className="text-xs text-muted-foreground">— {dimensionLabels.find(d => d.key === activeDimension)?.description}</span>
            </div>
            <p className="text-sm text-foreground/90 leading-relaxed">{topic[activeDimension]}</p>
          </div>

          {hasExample && (
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
              <div className="flex items-center gap-2 mb-1"><Lightbulb className="w-4 h-4 text-yellow-400" /><span className="text-xs font-semibold">Real Enterprise Example</span></div>
              <p className="text-xs text-muted-foreground">{topic.realExample}</p>
            </div>
          )}

          {hasScenario && (
            <div className="p-3 rounded-lg bg-secondary/20 border border-border/30">
              <div className="flex items-center gap-2 mb-1"><Search className="w-4 h-4 text-primary" /><span className="text-xs font-semibold">Investigation Scenario</span></div>
              <p className="text-xs text-muted-foreground">{topic.investigationScenario}</p>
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
