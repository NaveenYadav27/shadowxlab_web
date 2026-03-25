import React from 'react';
import { StageResult } from '@eops/components/enterprise/EOPSInterview';
import { CareerInterviewRole } from '@eops/data/careerInterviewRoles';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, CheckCircle, AlertTriangle, ArrowRight, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ModuleFeedbackProps {
  result: StageResult;
  careerRole: CareerInterviewRole;
}

export function ModuleFeedback({ result, careerRole }: ModuleFeedbackProps) {
  const { weakCategories, pct, passed } = result;

  // Determine which modules to recommend based on weak areas + career role
  const recommendedModules = careerRole.relevantModules.map(mod => {
    // Is this module's area related to a weak category?
    const isWeakArea = weakCategories.some(cat => {
      const catLower = cat.toLowerCase();
      const reasonLower = mod.reason.toLowerCase();
      return reasonLower.includes(catLower) ||
        (catLower === 'technical' && (reasonLower.includes('detection') || reasonLower.includes('fundamentals') || reasonLower.includes('operations'))) ||
        (catLower === 'scenario' && (reasonLower.includes('investigation') || reasonLower.includes('triage') || reasonLower.includes('response'))) ||
        (catLower === 'analytical' && (reasonLower.includes('risk') || reasonLower.includes('assessment'))) ||
        (catLower === 'strategic' && (reasonLower.includes('governance') || reasonLower.includes('architecture'))) ||
        (catLower === 'behavioral' && (reasonLower.includes('communication') || reasonLower.includes('leadership')));
    });

    return { ...mod, isWeakArea, priority: isWeakArea ? 'high' : 'standard' as 'high' | 'standard' };
  });

  // Sort: weak areas first
  const sorted = [...recommendedModules].sort((a, b) => {
    if (a.isWeakArea && !b.isWeakArea) return -1;
    if (!a.isWeakArea && b.isWeakArea) return 1;
    return 0;
  });

  return (
    <Card className={cn("border-border/40", !passed && "border-warning/20 bg-warning/5")}>
      <CardContent className="pt-4 pb-3 px-4 space-y-3">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-primary" />
          <h4 className="text-sm font-semibold">
            {passed ? 'Continue Learning' : 'Modules to Review'}
            <span className="text-muted-foreground font-normal"> — {careerRole.title}</span>
          </h4>
        </div>

        <p className="text-[10px] text-muted-foreground">
          {passed
            ? `Strong performance! Here are modules that will deepen your expertise for the ${careerRole.title} career path.`
            : `Based on your ${pct}% score, focus on these curriculum modules to strengthen weak areas before retrying.`}
        </p>

        <div className="space-y-2">
          {sorted.map(mod => (
            <div
              key={mod.id}
              className={cn(
                "flex items-start gap-3 p-2.5 rounded-lg border",
                mod.isWeakArea
                  ? "border-warning/30 bg-warning/5"
                  : "border-border/30 bg-card/50"
              )}
            >
              <div className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold",
                mod.isWeakArea
                  ? "bg-warning/20 text-warning"
                  : "bg-primary/10 text-primary"
              )}>
                {mod.id}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold">{mod.name}</span>
                  {mod.isWeakArea && (
                    <Badge variant="outline" className="text-[7px] h-3.5 bg-warning/10 text-warning border-warning/20">
                      Priority
                    </Badge>
                  )}
                </div>
                <p className="text-[9px] text-muted-foreground mt-0.5">{mod.reason}</p>
              </div>
              {mod.isWeakArea
                ? <AlertTriangle className="w-3.5 h-3.5 text-warning shrink-0 mt-0.5" />
                : <BookOpen className="w-3.5 h-3.5 text-muted-foreground/50 shrink-0 mt-0.5" />
              }
            </div>
          ))}
        </div>

        {/* Career progression hint */}
        <div className="flex items-start gap-2 pt-2 border-t border-border/20">
          <ArrowRight className="w-3 h-3 text-primary mt-0.5 shrink-0" />
          <div className="text-[9px] text-muted-foreground">
            <span className="font-medium text-primary">Career Path:</span>{' '}
            {careerRole.careerLevels.map((cl, i) => (
              <span key={i}>
                {i > 0 && ' → '}
                <span className="text-foreground/80">{cl.title}</span>
                <span className="text-muted-foreground/60"> ({cl.salary})</span>
              </span>
            ))}
          </div>
        </div>

        {/* Certifications to target */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[9px] text-muted-foreground font-medium">Target Certifications:</span>
          {careerRole.certifications.map(cert => (
            <Badge key={cert} variant="secondary" className="text-[8px] h-4 px-1.5">{cert}</Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
