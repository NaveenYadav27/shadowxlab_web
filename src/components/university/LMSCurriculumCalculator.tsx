// LMS Curriculum Calculator — distributes 72 concepts across 1–8 hour sessions
// with downloadable tracker including date/time stamps starting from today

import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calculator, Download, Calendar, Clock, BookOpen, GraduationCap,
  ChevronRight, FileSpreadsheet, CheckCircle2
} from "lucide-react";
import { universityConceptContent } from "@/data/universityProgramContent";
import { cn } from "@/lib/utils";

const ALL_CONCEPTS = universityConceptContent;
const TOTAL_CONCEPTS = ALL_CONCEPTS.length; // 72

interface SessionSlot {
  sessionNumber: number;
  date: string;        // e.g. "2026-03-07"
  dateLabel: string;   // e.g. "Fri, Mar 7, 2026"
  startTime: string;   // e.g. "09:00"
  endTime: string;     // e.g. "10:00"
  concepts: typeof ALL_CONCEPTS;
  dayLabel: string;    // original day title
}

const DAY_TITLES: Record<number, string> = {
  1: "Digital & System Foundations",
  2: "System Internals & Control",
  3: "Networking & Connectivity",
  4: "Identity & Access Management",
  5: "Threat Awareness",
  6: "Security Operations",
};

function getDateLabel(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric", year: "numeric",
  });
}

function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

function addBusinessDays(start: Date, days: number): Date {
  const d = new Date(start);
  let added = 0;
  while (added < days) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) added++;
  }
  return d;
}

function distributeConceptsToSessions(
  totalHours: number,
  startDate: Date,
  startHour: number = 9,
): SessionSlot[] {
  const conceptsPerSession = Math.ceil(TOTAL_CONCEPTS / totalHours);
  const sessions: SessionSlot[] = [];

  for (let i = 0; i < totalHours; i++) {
    const startIdx = i * conceptsPerSession;
    const endIdx = Math.min(startIdx + conceptsPerSession, TOTAL_CONCEPTS);
    if (startIdx >= TOTAL_CONCEPTS) break;

    const sessionConcepts = ALL_CONCEPTS.slice(startIdx, endIdx);
    const sessionDate = i === 0 ? new Date(startDate) : addBusinessDays(startDate, i);

    const sHour = startHour + (i % 8); // wrap within a day
    const dayIndex = Math.floor(i / 8);
    const actualDate = dayIndex === 0 ? sessionDate : addBusinessDays(startDate, dayIndex);

    // Simpler: one session per hour, spread across business days
    const sessionsPerDay = Math.min(totalHours, 8);
    const dayOffset = Math.floor(i / sessionsPerDay);
    const hourOffset = i % sessionsPerDay;
    const date = dayOffset === 0 ? new Date(startDate) : addBusinessDays(startDate, dayOffset);
    const hour = startHour + hourOffset;

    // Determine primary day label
    const primaryDay = sessionConcepts[0]?.day || 1;

    sessions.push({
      sessionNumber: i + 1,
      date: formatDate(date),
      dateLabel: getDateLabel(date),
      startTime: `${String(hour).padStart(2, "0")}:00`,
      endTime: `${String(hour + 1).padStart(2, "0")}:00`,
      concepts: sessionConcepts,
      dayLabel: DAY_TITLES[primaryDay] || `Day ${primaryDay}`,
    });
  }

  return sessions;
}

function generateCSV(sessions: SessionSlot[], totalHours: number): string {
  const rows: string[] = [];
  rows.push("Session #,Date,Start Time,End Time,Domain,Concept,Definition (Brief),Status");

  sessions.forEach(s => {
    s.concepts.forEach((c, idx) => {
      const brief = c.definition.substring(0, 120).replace(/"/g, '""');
      rows.push([
        idx === 0 ? s.sessionNumber : "",
        idx === 0 ? s.dateLabel : "",
        idx === 0 ? s.startTime : "",
        idx === 0 ? s.endTime : "",
        DAY_TITLES[c.day] || `Day ${c.day}`,
        `"${c.title}"`,
        `"${brief}..."`,
        "☐ Pending",
      ].join(","));
    });
  });

  // Summary row
  rows.push("");
  rows.push(`Program Summary,${totalHours}-Hour Program,${TOTAL_CONCEPTS} Concepts,${sessions.length} Sessions`);
  rows.push(`Generated,${new Date().toLocaleString()}`);

  return rows.join("\n");
}

function downloadCSV(content: string, filename: string) {
  const blob = new Blob(["\uFEFF" + content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function LMSCurriculumCalculator() {
  const [hours, setHours] = useState("6");
  const [startHour, setStartHour] = useState("9");
  const totalHours = parseInt(hours, 10);
  const sHour = parseInt(startHour, 10);

  const sessions = useMemo(
    () => distributeConceptsToSessions(totalHours, new Date(), sHour),
    [totalHours, sHour],
  );

  const conceptsPerSession = Math.ceil(TOTAL_CONCEPTS / totalHours);
  const totalDays = new Set(sessions.map(s => s.date)).size;

  const handleDownload = () => {
    const csv = generateCSV(sessions, totalHours);
    const dateStr = formatDate(new Date());
    downloadCSV(csv, `ShadowXLab-LMS-Tracker-${totalHours}hr-${dateStr}.csv`);
  };

  return (
    <section className="max-w-5xl mx-auto px-4 mt-10">
      <Card className="border-primary/20 bg-card/80">
        <CardContent className="p-6">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Calculator className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold">LMS Curriculum Calculator</h2>
              <p className="text-xs text-muted-foreground">Auto-distribute 72 concepts across 1–8 hour sessions</p>
            </div>
          </div>

          {/* Controls */}
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Program Duration</label>
              <Select value={hours} onValueChange={setHours}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(h => (
                    <SelectItem key={h} value={String(h)}>
                      {h} Hour{h > 1 ? "s" : ""} — {Math.ceil(TOTAL_CONCEPTS / h)} concepts/session
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Daily Start Time</label>
              <Select value={startHour} onValueChange={setStartHour}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[8, 9, 10, 11, 13, 14].map(h => (
                    <SelectItem key={h} value={String(h)}>
                      {h > 12 ? `${h - 12}:00 PM` : `${h}:00 AM`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button onClick={handleDownload} className="w-full gap-2">
                <Download className="w-4 h-4" />
                Download LMS Tracker
              </Button>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { icon: Clock, label: "Sessions", value: `${sessions.length}` },
              { icon: BookOpen, label: "Concepts/Session", value: `~${conceptsPerSession}` },
              { icon: Calendar, label: "Days", value: `${totalDays}` },
              { icon: GraduationCap, label: "Total Concepts", value: `${TOTAL_CONCEPTS}` },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/20 border border-border/20">
                <s.icon className="w-4 h-4 text-primary/60" />
                <div>
                  <p className="text-[10px] text-muted-foreground">{s.label}</p>
                  <p className="text-sm font-bold">{s.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Session Breakdown */}
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {sessions.map(s => (
              <div
                key={s.sessionNumber}
                className="p-3 rounded-lg border border-border/30 bg-background/50 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px] font-mono">
                      Session {s.sessionNumber}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3 inline mr-1" />
                      {s.dateLabel}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      <Clock className="w-3 h-3 inline mr-1" />
                      {s.startTime} – {s.endTime}
                    </span>
                  </div>
                  <Badge variant="secondary" className="text-[9px]">
                    {s.concepts.length} concepts
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-1">
                  {s.concepts.map(c => (
                    <div
                      key={c.id}
                      className="flex items-center gap-1 px-2 py-0.5 rounded bg-secondary/30 border border-border/20"
                    >
                      <CheckCircle2 className="w-3 h-3 text-muted-foreground/40" />
                      <span className="text-[10px]">{c.title}</span>
                      <span className="text-[8px] text-muted-foreground/50 font-mono">D{c.day}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Download Footer */}
          <div className="mt-4 pt-4 border-t border-border/20 flex items-center justify-between">
            <p className="text-[10px] text-muted-foreground">
              <FileSpreadsheet className="w-3 h-3 inline mr-1" />
              CSV includes date, time, concepts, definitions, and status checkboxes
            </p>
            <Button variant="outline" size="sm" onClick={handleDownload} className="gap-1 text-xs">
              <Download className="w-3 h-3" />
              Export CSV
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
