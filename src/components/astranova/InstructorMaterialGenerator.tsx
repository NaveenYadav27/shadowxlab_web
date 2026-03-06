// Instructor Material Generator — Downloadable teaching resources
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Download, Presentation, Table, BookOpen, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface MaterialConfig {
  moduleId: number;
  moduleName: string;
  concepts: string[];
  labTitle: string;
}

interface Props {
  materials: MaterialConfig[];
  className?: string;
}

type Format = "ppt" | "word" | "pdf" | "excel";

const formatInfo: Record<Format, { icon: React.ElementType; label: string; ext: string; color: string }> = {
  ppt: { icon: Presentation, label: "PowerPoint Deck", ext: ".pptx", color: "text-orange-400" },
  word: { icon: FileText, label: "Instructor Guide", ext: ".docx", color: "text-blue-400" },
  pdf: { icon: BookOpen, label: "Student Handout", ext: ".pdf", color: "text-red-400" },
  excel: { icon: Table, label: "Tracking Sheet", ext: ".xlsx", color: "text-emerald-400" },
};

const generateContent = (material: MaterialConfig, format: Format): string => {
  const header = `© ShadowXLab – Proprietary Training Material\nModule ${material.moduleId}: ${material.moduleName}\n\n`;

  switch (format) {
    case "ppt":
      return header +
        `SLIDE DECK OUTLINE\n\n` +
        `Slide 1: Title — ${material.moduleName}\n` +
        `Slide 2: AstraNova Enterprise Context\n` +
        material.concepts.map((c, i) => `Slide ${i + 3}: ${c} — Concept + Diagram`).join("\n") +
        `\nSlide ${material.concepts.length + 3}: Lab Walkthrough — ${material.labTitle}\n` +
        `Slide ${material.concepts.length + 4}: Quiz Questions\n` +
        `Slide ${material.concepts.length + 5}: Summary & Key Takeaways\n`;

    case "word":
      return header +
        `INSTRUCTOR GUIDE\n\n` +
        `1. Teaching Objectives\n` +
        material.concepts.map((c, i) => `   ${i + 1}.1 ${c}`).join("\n") +
        `\n\n2. Discussion Questions\n` +
        `   - How does this concept apply in AstraNova's infrastructure?\n` +
        `   - What are the real-world implications?\n` +
        `\n3. Lab Instructions\n` +
        `   Lab: ${material.labTitle}\n` +
        `   Duration: 45 minutes\n` +
        `\n4. Concept Summary\n` +
        material.concepts.map(c => `   • ${c}`).join("\n");

    case "pdf":
      return header +
        `STUDENT HANDOUT\n\n` +
        `Module: ${material.moduleName}\n\n` +
        `Key Concepts:\n` +
        material.concepts.map((c, i) => `${i + 1}. ${c}`).join("\n") +
        `\n\nLab Exercise: ${material.labTitle}\n` +
        `\nNotes:\n_________________________________\n_________________________________\n`;

    case "excel":
      return `Student Name\tRoll Number\t` +
        material.concepts.map(c => `${c} (Complete)`).join("\t") +
        `\tLab Status\tQuiz Score\tTime Spent (min)\n` +
        Array(10).fill("").map((_, i) => `Student ${i + 1}\t\t` + material.concepts.map(() => "").join("\t") + `\t\t\t`).join("\n");
  }
};

export const InstructorMaterialGenerator = ({ materials, className }: Props) => {
  const [selectedModule, setSelectedModule] = useState<string>("");
  const [generating, setGenerating] = useState<Format | null>(null);

  const material = materials.find(m => String(m.moduleId) === selectedModule);

  const handleDownload = (format: Format) => {
    if (!material) return;
    setGenerating(format);

    setTimeout(() => {
      const content = generateContent(material, format);
      const blob = new Blob([content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Module_${material.moduleId}_${material.moduleName.replace(/\s+/g, "_")}${formatInfo[format].ext}.txt`;
      a.click();
      URL.revokeObjectURL(url);
      setGenerating(null);
    }, 500);
  };

  return (
    <Card className={cn("border-border/50", className)}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-sm">
          <Download className="w-4 h-4 text-primary" />
          Instructor Material Generator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={selectedModule} onValueChange={setSelectedModule}>
          <SelectTrigger>
            <SelectValue placeholder="Select a module..." />
          </SelectTrigger>
          <SelectContent>
            {materials.map(m => (
              <SelectItem key={m.moduleId} value={String(m.moduleId)}>
                Module {m.moduleId}: {m.moduleName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {material && (
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(formatInfo) as Format[]).map(fmt => {
              const info = formatInfo[fmt];
              const Icon = info.icon;
              return (
                <Button
                  key={fmt}
                  variant="outline"
                  size="sm"
                  className="justify-start gap-2 h-auto py-2.5"
                  onClick={() => handleDownload(fmt)}
                  disabled={generating !== null}
                >
                  {generating === fmt ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Icon className={cn("w-4 h-4", info.color)} />
                  )}
                  <div className="text-left">
                    <p className="text-xs font-medium">{info.label}</p>
                    <p className="text-[9px] text-muted-foreground">{info.ext}</p>
                  </div>
                </Button>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
