// Per-concept and per-day PPT download buttons with brand toggle
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Presentation, Download, Loader2, FileDown, Shield, ShieldOff } from "lucide-react";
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
  const [branded, setBranded] = useState(true);

  const handleConceptDownload = async (concept: ConceptContent) => {
    setGenerating(concept.id);
    try {
      await downloadConceptPPT(concept, { branded });
    } catch (e) {
      console.error("PPT generation failed:", e);
    } finally {
      setGenerating(null);
    }
  };

  const handleDayDownload = async () => {
    setGenerating("day-all");
    try {
      await downloadDayPPT(concepts, dayNumber, { branded });
    } catch (e) {
      console.error("PPT generation failed:", e);
    } finally {
      setGenerating(null);
    }
  };

  return (
    <Card className={cn("border-border/50", className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Presentation className="w-4 h-4 text-primary" />
            Slide Deck Generator
          </CardTitle>
          <div className="flex items-center gap-4">
            {/* Brand toggle */}
            <div className="flex items-center gap-2">
              {branded ? (
                <Shield className="w-3.5 h-3.5 text-primary" />
              ) : (
                <ShieldOff className="w-3.5 h-3.5 text-muted-foreground" />
              )}
              <Label htmlFor="brand-toggle" className="text-[10px] cursor-pointer select-none">
                {branded ? "ShadowXLab Branded" : "No Branding"}
              </Label>
              <Switch
                id="brand-toggle"
                checked={branded}
                onCheckedChange={setBranded}
                className="scale-75"
              />
            </div>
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
              Module {dayNumber} Deck (17 slides)
            </Button>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          {branded
            ? "Academic structure · Speaker notes · Glossary · Role relevance · Assessment"
            : "Clean academic theme · No branding · Speaker notes · Instructor-ready"}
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
                <p className="text-[9px] text-muted-foreground">.pptx · 14 academic slides</p>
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
