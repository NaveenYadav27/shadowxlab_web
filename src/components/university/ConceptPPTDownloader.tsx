// Per-concept and per-day PPT download buttons
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Presentation, Download, Loader2, FileDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { downloadConceptPPT, downloadDayPPT } from "@/utils/generateConceptPPT";
import type { ConceptContent } from "@/data/universityProgramContent";

interface Props {
  concepts: ConceptContent[];
  dayNumber: number;
  className?: string;
}

export const ConceptPPTDownloader = ({ concepts, dayNumber, className }: Props) => {
  const [generating, setGenerating] = useState<string | null>(null);

  const handleConceptDownload = async (concept: ConceptContent) => {
    setGenerating(concept.id);
    try {
      await downloadConceptPPT(concept);
    } catch (e) {
      console.error("PPT generation failed:", e);
    } finally {
      setGenerating(null);
    }
  };

  const handleDayDownload = async () => {
    setGenerating("day-all");
    try {
      await downloadDayPPT(concepts, dayNumber);
    } catch (e) {
      console.error("PPT generation failed:", e);
    } finally {
      setGenerating(null);
    }
  };

  return (
    <Card className={cn("border-border/50", className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Presentation className="w-4 h-4 text-primary" />
            Concept Slide Decks
          </CardTitle>
          <Button
            variant="default"
            size="sm"
            className="gap-2"
            onClick={handleDayDownload}
            disabled={generating !== null}
          >
            {generating === "day-all" ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <FileDown className="w-3.5 h-3.5" />
            )}
            Download All Day {dayNumber}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          14-slide branded decks · Dark SOC theme · AstraNova scenarios
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {concepts.map((concept, i) => (
            <Button
              key={concept.id}
              variant="outline"
              size="sm"
              className="justify-start gap-2 h-auto py-2 px-3 text-left"
              onClick={() => handleConceptDownload(concept)}
              disabled={generating !== null}
            >
              {generating === concept.id ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
              ) : (
                <Download className="w-3.5 h-3.5 text-primary shrink-0" />
              )}
              <div className="min-w-0">
                <p className="text-xs font-medium truncate">{concept.title}</p>
                <p className="text-[9px] text-muted-foreground">.pptx · 14 slides</p>
              </div>
              <Badge variant="outline" className="ml-auto text-[9px] shrink-0">
                {i + 1}
              </Badge>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
