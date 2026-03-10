import React, { useState } from 'react';
import { classificationDatasets, classificationLevels, type ClassificationLevel, type DatasetItem } from '../data/classificationDatasets';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { CheckCircle, XCircle, HelpCircle, Lock, Eye, FileText, AlertTriangle } from 'lucide-react';

export const DataClassificationEngine: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, ClassificationLevel | null>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [showLevels, setShowLevels] = useState(true);

  const handleClassify = (datasetId: string, level: ClassificationLevel) => {
    if (revealed[datasetId]) return;
    setAnswers(prev => ({ ...prev, [datasetId]: level }));
    setRevealed(prev => ({ ...prev, [datasetId]: true }));
  };

  const totalAnswered = Object.keys(revealed).length;
  const totalCorrect = classificationDatasets.filter(d => answers[d.id] === d.correctClassification).length;

  const levelOrder: ClassificationLevel[] = ['public', 'internal', 'confidential', 'restricted'];

  return (
    <div className="space-y-4">
      {showLevels && (
        <div className="border border-border/50 rounded-lg bg-card/30 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold">Data Classification Reference</h4>
            <button onClick={() => setShowLevels(false)} className="text-xs text-muted-foreground hover:text-foreground">Hide</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {levelOrder.map(level => {
              const l = classificationLevels[level];
              return (
                <div key={level} className="p-3 rounded-md border border-border/30 bg-background/30">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: l.color }} />
                    <span className="text-xs font-bold">{l.label}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground mb-2">{l.description}</p>
                  <div className="space-y-0.5">{l.examples.slice(0, 2).map(e => <div key={e} className="text-[10px] text-muted-foreground">• {e}</div>)}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {totalAnswered > 0 && (
        <div className="flex items-center gap-3 text-sm">
          <span className="text-muted-foreground">Score:</span>
          <span className="font-bold text-primary">{totalCorrect}/{totalAnswered}</span>
          <span className="text-muted-foreground">({Math.round((totalCorrect / totalAnswered) * 100)}% accuracy)</span>
          {!showLevels && <button onClick={() => setShowLevels(true)} className="text-xs text-primary ml-auto">Show Reference</button>}
        </div>
      )}

      <div className="space-y-3">
        {classificationDatasets.map(dataset => {
          const isRevealed = revealed[dataset.id];
          const answer = answers[dataset.id];
          const isCorrect = answer === dataset.correctClassification;

          return (
            <div key={dataset.id} className={cn('border rounded-lg overflow-hidden transition-all', isRevealed ? (isCorrect ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5') : 'border-border/50 bg-card/30')}>
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <FileText className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold">{dataset.name}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{dataset.description}</p>
                    <div className="mt-2 p-2 rounded bg-background/50 border border-border/30">
                      <span className="text-[10px] text-muted-foreground">Sample Fields: </span>
                      <span className="text-[10px] font-mono">{dataset.sampleContent}</span>
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-1">Department: {dataset.department}</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                  {levelOrder.map(level => {
                    const l = classificationLevels[level];
                    const isSelected = answer === level;
                    const isCorrectAnswer = dataset.correctClassification === level;
                    return (
                      <button key={level} onClick={() => handleClassify(dataset.id, level)} disabled={isRevealed}
                        className={cn('px-3 py-1.5 rounded-md text-xs font-medium border transition-all', isRevealed && isCorrectAnswer ? 'border-green-500 bg-green-500/20 text-green-400' : isRevealed && isSelected && !isCorrectAnswer ? 'border-red-500 bg-red-500/20 text-red-400' : !isRevealed ? 'border-border/50 hover:border-primary/50 text-muted-foreground hover:text-foreground' : 'border-border/30 text-muted-foreground/50')}>
                        {isRevealed && isCorrectAnswer && <CheckCircle className="w-3 h-3 inline mr-1" />}
                        {isRevealed && isSelected && !isCorrectAnswer && <XCircle className="w-3 h-3 inline mr-1" />}
                        {l.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {isRevealed && (
                <div className="p-4 border-t border-border/30 bg-background/30 space-y-2">
                  <div className="flex items-center gap-2">
                    {isCorrect ? <CheckCircle className="w-4 h-4 text-green-400" /> : <XCircle className="w-4 h-4 text-red-400" />}
                    <span className="text-xs font-semibold">{isCorrect ? 'Correct!' : `Incorrect — correct answer: ${classificationLevels[dataset.correctClassification].label}`}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{dataset.explanation}</p>
                  <div className="text-xs"><span className="text-red-400 font-semibold">Risk if exposed: </span><span className="text-muted-foreground">{dataset.riskIfExposed}</span></div>
                  <div className="text-xs"><span className="text-blue-400 font-semibold">Regulatory: </span><span className="text-muted-foreground">{dataset.regulatoryImplication}</span></div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
