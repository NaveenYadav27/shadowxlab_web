// Instructor Material Generator — Elite SOC L1 Curriculum (Modules 1–19)
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Download, Presentation, Table, BookOpen, Loader2, Shield, Layers, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { modules, stageInfo, type Module, type Stage } from "@/data/modules";

type Format = "ppt" | "word" | "pdf" | "excel";

const formatInfo: Record<Format, { icon: React.ElementType; label: string; ext: string; desc: string; colorClass: string }> = {
  ppt:   { icon: Presentation, label: "PowerPoint Deck",   ext: ".pptx", desc: "14-slide trainer-ready deck", colorClass: "text-orange-400" },
  word:  { icon: FileText,     label: "Instructor Guide",  ext: ".docx", desc: "Speaker notes & pedagogy",    colorClass: "text-blue-400" },
  pdf:   { icon: BookOpen,     label: "Student Handout",   ext: ".pdf",  desc: "Concept summary & notes",     colorClass: "text-red-400" },
  excel: { icon: Table,        label: "Tracking Sheet",    ext: ".xlsx", desc: "Progress & assessment grid",   colorClass: "text-emerald-400" },
};

const stageColors: Record<Stage, string> = {
  foundation:  "border-green-500/30 bg-green-500/5",
  controlled:  "border-yellow-500/30 bg-yellow-500/5",
  operational: "border-orange-500/30 bg-orange-500/5",
  readiness:   "border-red-500/30 bg-red-500/5",
};

const stageBadgeColors: Record<Stage, string> = {
  foundation:  "bg-green-500/10 text-green-400 border-green-500/20",
  controlled:  "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  operational: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  readiness:   "bg-red-500/10 text-red-400 border-red-500/20",
};

const generateContent = (mod: Module, format: Format): string => {
  const header = `© ShadowXLab – Proprietary SOC Training Material\nUnauthorized reproduction or distribution is prohibited.\n\nModule ${mod.id}: ${mod.title}\nStage: ${stageInfo[mod.stage].name}\nDuration: ${mod.duration} | Labs: ${mod.labs}\n${"═".repeat(60)}\n\n`;

  switch (format) {
    case "ppt":
      return header +
        `SLIDE DECK — 14-SLIDE STANDARD STRUCTURE\n\n` +
        `Slide 01 │ Cover — Module ${mod.id}: ${mod.title}\n` +
        `Slide 02 │ Overview — ${mod.subtitle}\n` +
        `Slide 03 │ Learning Objectives\n` +
        mod.outcomes.map((o, i) => `           ${i + 1}. ${o}`).join("\n") + "\n" +
        `Slide 04 │ Key Definitions & Terminology\n` +
        `Slide 05 │ 5W1H Analysis — Enterprise Context\n` +
        `Slide 06 │ Architecture & System Mapping\n` +
        `Slide 07 │ Real-World Implementation\n` +
        `Slide 08 │ Tools & Infrastructure\n` +
        mod.tools.map(t => `           • ${t}`).join("\n") + "\n" +
        `Slide 09 │ Operational Flow\n` +
        mod.labFlow.map((l, i) => `           Step ${i + 1}: ${l.step} — ${l.description}`).join("\n") + "\n" +
        `Slide 10 │ Detection / Response Mapping\n` +
        `Slide 11 │ Real Incident Case Study\n` +
        `Slide 12 │ Common Pitfalls & Anti-Patterns\n` +
        `Slide 13 │ Summary & Key Takeaways\n` +
        `Slide 14 │ Transition — Next Module Preview\n`;

    case "word":
      return header +
        `INSTRUCTOR DELIVERY GUIDE\n${"─".repeat(40)}\n\n` +
        `1. PRE-SESSION PREPARATION\n` +
        `   • Review enterprise context: AstraNova scenario alignment\n` +
        `   • Verify lab environment readiness\n` +
        `   • Duration: ${mod.duration}\n\n` +
        `2. TEACHING OBJECTIVES\n` +
        mod.outcomes.map((o, i) => `   ${i + 1}. ${o}`).join("\n") + "\n\n" +
        `3. TOPIC DELIVERY SEQUENCE\n` +
        mod.topics.map((t, i) => `   ${i + 1}. ${t}\n      ↳ Mentor Tip: Connect to real-world SOC operations`).join("\n") + "\n\n" +
        `4. LAB WALKTHROUGH (${mod.labs} exercises)\n` +
        mod.labFlow.map((l, i) => `   Step ${i + 1}: ${l.step}\n   └─ ${l.description}`).join("\n") + "\n\n" +
        `5. TOOLS & SIMULATORS\n` +
        mod.tools.map(t => `   • ${t}`).join("\n") + "\n\n" +
        `6. DISCUSSION PROMPTS\n` +
        `   • How does this concept apply in AstraNova's infrastructure?\n` +
        `   • What are the operational consequences of failure?\n` +
        `   • How would a SOC L1 analyst encounter this in a real shift?\n\n` +
        `7. ASSESSMENT CRITERIA\n` +
        `   • Concept understanding (knowledge base quiz)\n` +
        `   • Lab completion accuracy\n` +
        `   • Decision quality in simulated scenarios\n`;

    case "pdf":
      return header +
        `STUDENT REFERENCE HANDOUT\n${"─".repeat(40)}\n\n` +
        `Module: ${mod.title}\n` +
        `Subtitle: ${mod.subtitle}\n` +
        `Stage: ${stageInfo[mod.stage].name}\n` +
        `Duration: ${mod.duration}\n\n` +
        `DESCRIPTION\n${mod.description}\n\n` +
        `KEY TOPICS\n` +
        mod.topics.map((t, i) => `  ${i + 1}. ${t}`).join("\n") + "\n\n" +
        `LEARNING OUTCOMES\n` +
        mod.outcomes.map((o, i) => `  ${i + 1}. ${o}`).join("\n") + "\n\n" +
        `LAB EXERCISES\n` +
        mod.labFlow.map((l, i) => `  ${i + 1}. ${l.step}: ${l.description}`).join("\n") + "\n\n" +
        `TOOLS COVERED\n` +
        mod.tools.map(t => `  • ${t}`).join("\n") + "\n\n" +
        `NOTES\n${"_".repeat(50)}\n${"_".repeat(50)}\n${"_".repeat(50)}\n`;

    case "excel":
      return `Module ${mod.id}: ${mod.title}\n\n` +
        `Student Name\tRoll Number\t` +
        mod.topics.slice(0, 5).map(t => `${t.slice(0, 30)}…`).join("\t") +
        `\tLab 1\tLab 2\tLab 3\tQuiz Score\tTime (min)\tInstructor Notes\n` +
        Array(20).fill("").map((_, i) =>
          `Student ${i + 1}\t\t` + mod.topics.slice(0, 5).map(() => "☐").join("\t") + `\t☐\t☐\t☐\t\t\t`
        ).join("\n");
  }
};

interface Props {
  /** Optional: pass custom materials. If omitted, uses all 19 SOC L1 modules. */
  materials?: { moduleId: number; moduleName: string; concepts: string[]; labTitle: string }[];
  className?: string;
}

export const InstructorMaterialGenerator = ({ materials, className }: Props) => {
  const [selectedModule, setSelectedModule] = useState<string>("");
  const [generating, setGenerating] = useState<Format | null>(null);

  // Use full 19-module curriculum when no custom materials passed
  const useFullCurriculum = !materials || materials.length === 0;
  const selectedMod = useFullCurriculum
    ? modules.find(m => String(m.id) === selectedModule)
    : null;
  const selectedLegacy = !useFullCurriculum
    ? materials!.find(m => String(m.moduleId) === selectedModule)
    : null;

  const handleDownload = (format: Format) => {
    if (useFullCurriculum && selectedMod) {
      setGenerating(format);
      setTimeout(() => {
        const content = generateContent(selectedMod, format);
        const blob = new Blob([content], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `SXL_Module_${selectedMod.id}_${selectedMod.title.replace(/\s+/g, "_")}${formatInfo[format].ext}.txt`;
        a.click();
        URL.revokeObjectURL(url);
        setGenerating(null);
      }, 600);
    } else if (selectedLegacy) {
      setGenerating(format);
      setTimeout(() => {
        const fakeMod: Module = {
          id: selectedLegacy.moduleId,
          title: selectedLegacy.moduleName,
          subtitle: "",
          description: "",
          stage: "foundation",
          duration: "—",
          labs: 0,
          topics: selectedLegacy.concepts,
          tools: [],
          outcomes: selectedLegacy.concepts,
          labFlow: [{ step: selectedLegacy.labTitle, description: "Hands-on lab exercise" }],
          integrations: { soc: false, grc: false, iam: false, dataSecurity: false, ai: false },
        };
        const content = generateContent(fakeMod, format);
        const blob = new Blob([content], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `SXL_Module_${fakeMod.id}_${fakeMod.title.replace(/\s+/g, "_")}${formatInfo[format].ext}.txt`;
        a.click();
        URL.revokeObjectURL(url);
        setGenerating(null);
      }, 600);
    }
  };

  const hasSelection = useFullCurriculum ? !!selectedMod : !!selectedLegacy;

  // Group modules by stage for the dropdown
  const stageGroups: { stage: Stage; label: string; mods: Module[] }[] = [
    { stage: "foundation", label: "Stage 1 — Visibility & Awareness", mods: modules.filter(m => m.stage === "foundation") },
    { stage: "controlled", label: "Stage 2 — Detection & Triage", mods: modules.filter(m => m.stage === "controlled") },
    { stage: "operational", label: "Stage 3 — Response & Governance", mods: modules.filter(m => m.stage === "operational") },
    { stage: "readiness", label: "Stage 4 — Operational Validation", mods: modules.filter(m => m.stage === "readiness") },
  ];

  return (
    <Card className={cn("border-border/40 bg-card/60 backdrop-blur-sm", className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2.5 text-sm font-semibold tracking-wide">
            <div className="p-1.5 rounded-md bg-primary/10 border border-primary/20">
              <Download className="w-4 h-4 text-primary" />
            </div>
            Instructor Material Generator
          </CardTitle>
          <Badge variant="outline" className="text-[9px] tracking-widest font-mono border-primary/20 text-primary/70">
            {useFullCurriculum ? "19 MODULES" : `${materials!.length} MODULES`}
          </Badge>
        </div>
        <p className="text-[10px] text-muted-foreground mt-1.5 leading-relaxed">
          Trainer-ready assets · 14-slide PPT standard · Speaker notes · Assessment grids · IP-protected
        </p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Module Selector */}
        <Select value={selectedModule} onValueChange={setSelectedModule}>
          <SelectTrigger className="h-11 text-sm border-primary/20 focus:border-primary/50 bg-background/50">
            <SelectValue placeholder="Select a module…" />
          </SelectTrigger>
          <SelectContent className="max-h-[360px]">
            {useFullCurriculum ? (
              stageGroups.map(group => (
                <div key={group.stage}>
                  <div className={cn(
                    "px-3 py-2 text-[10px] font-bold tracking-widest uppercase border-b",
                    stageBadgeColors[group.stage]
                  )}>
                    {group.label}
                  </div>
                  {group.mods.map(m => (
                    <SelectItem key={m.id} value={String(m.id)} className="pl-4">
                      <span className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-muted-foreground w-5 text-right">{m.id}.</span>
                        <span>{m.title}</span>
                      </span>
                    </SelectItem>
                  ))}
                </div>
              ))
            ) : (
              materials!.map(m => (
                <SelectItem key={m.moduleId} value={String(m.moduleId)}>
                  Module {m.moduleId}: {m.moduleName}
                </SelectItem>
              ))
            )}
          </SelectContent>
        </Select>

        {/* Selected Module Info */}
        {useFullCurriculum && selectedMod && (
          <div className={cn(
            "rounded-lg border p-3 space-y-2",
            stageColors[selectedMod.stage]
          )}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-primary/60" />
                <span className="text-xs font-semibold">Module {selectedMod.id}</span>
              </div>
              <Badge variant="outline" className={cn("text-[9px] font-mono", stageBadgeColors[selectedMod.stage])}>
                {stageInfo[selectedMod.stage].name}
              </Badge>
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">{selectedMod.subtitle}</p>
            <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1"><Layers className="w-3 h-3" />{selectedMod.duration}</span>
              <span>•</span>
              <span>{selectedMod.labs} labs</span>
              <span>•</span>
              <span>{selectedMod.topics.length} topics</span>
              <span>•</span>
              <span>{selectedMod.tools.length} tools</span>
            </div>
          </div>
        )}

        {/* Download Buttons */}
        {hasSelection && (
          <div className="grid grid-cols-2 gap-2.5">
            {(Object.keys(formatInfo) as Format[]).map(fmt => {
              const info = formatInfo[fmt];
              const Icon = info.icon;
              return (
                <Button
                  key={fmt}
                  variant="outline"
                  size="sm"
                  className="justify-start gap-3 h-auto py-3 px-3.5 border-border/40 hover:border-primary/30 hover:bg-primary/5 transition-all group"
                  onClick={() => handleDownload(fmt)}
                  disabled={generating !== null}
                >
                  {generating === fmt ? (
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                  ) : (
                    <Icon className={cn("w-4 h-4 shrink-0 transition-colors", info.colorClass)} />
                  )}
                  <div className="text-left min-w-0">
                    <p className="text-xs font-medium">{info.label}</p>
                    <p className="text-[9px] text-muted-foreground">{info.desc}</p>
                  </div>
                  <ChevronRight className="w-3 h-3 ml-auto text-muted-foreground/40 group-hover:text-primary/60 transition-colors shrink-0" />
                </Button>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!hasSelection && (
          <div className="text-center py-6 border border-dashed border-border/30 rounded-lg">
            <Presentation className="w-8 h-8 mx-auto text-muted-foreground/30 mb-2" />
            <p className="text-xs text-muted-foreground/50">Select a module to generate materials</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
