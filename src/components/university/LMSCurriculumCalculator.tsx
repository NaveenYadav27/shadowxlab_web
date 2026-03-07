// LMS Curriculum Calculator — 6-day Mon–Sat schedule, 9:30 AM–12:30 PM
// 12 concepts/day, 4 concepts per 1-hour slot, downloadable CSV tracker

import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Calculator, Download, Calendar, Clock, BookOpen, GraduationCap,
  FileSpreadsheet, CheckCircle2,
} from "lucide-react";
import { universityConceptContent } from "@/data/universityProgramContent";

const ALL_CONCEPTS = universityConceptContent;
const TOTAL_CONCEPTS = ALL_CONCEPTS.length; // 72
const CONCEPTS_PER_DAY = 12;
const CONCEPTS_PER_SLOT = 4;
const TOTAL_DAYS = Math.ceil(TOTAL_CONCEPTS / CONCEPTS_PER_DAY); // 6

const TIME_SLOTS = [
  { start: "09:30", end: "10:30", label: "9:30 AM – 10:30 AM" },
  { start: "10:30", end: "11:30", label: "10:30 AM – 11:30 AM" },
  { start: "11:30", end: "12:30", label: "11:30 AM – 12:30 PM" },
];

const DAY_TITLES: Record<number, string> = {
  1: "Digital & System Foundations",
  2: "System Internals & Control",
  3: "Networking & Connectivity",
  4: "Identity & Access Management",
  5: "Threat Awareness",
  6: "Security Operations",
};

interface ScheduleDay {
  dayNumber: number;
  date: Date;
  dateLabel: string;
  dateISO: string;
  dayTitle: string;
  slots: {
    timeSlot: typeof TIME_SLOTS[number];
    concepts: typeof ALL_CONCEPTS;
  }[];
}

function getNextMonday(from: Date): Date {
  const d = new Date(from);
  const dow = d.getDay(); // 0=Sun..6=Sat
  if (dow === 0) d.setDate(d.getDate() + 1); // Sun→Mon
  else if (dow !== 1) d.setDate(d.getDate() + (8 - dow)); // next Mon
  return d;
}

function addDaysSkipSunday(start: Date, count: number): Date {
  const d = new Date(start);
  let added = 0;
  while (added < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) added++; // skip Sunday only
  }
  return d;
}

function formatDateLabel(d: Date): string {
  return d.toLocaleDateString("en-US", {
    weekday: "long", month: "short", day: "numeric", year: "numeric",
  });
}

function formatISO(d: Date): string {
  return d.toISOString().split("T")[0];
}

function buildSchedule(startDate: Date): ScheduleDay[] {
  const days: ScheduleDay[] = [];

  for (let day = 0; day < TOTAL_DAYS; day++) {
    const date = day === 0 ? new Date(startDate) : addDaysSkipSunday(startDate, day);
    const conceptStart = day * CONCEPTS_PER_DAY;
    const dayConcepts = ALL_CONCEPTS.slice(conceptStart, conceptStart + CONCEPTS_PER_DAY);

    const slots = TIME_SLOTS.map((ts, si) => ({
      timeSlot: ts,
      concepts: dayConcepts.slice(si * CONCEPTS_PER_SLOT, (si + 1) * CONCEPTS_PER_SLOT),
    }));

    days.push({
      dayNumber: day + 1,
      date,
      dateLabel: formatDateLabel(date),
      dateISO: formatISO(date),
      dayTitle: DAY_TITLES[day + 1] || `Day ${day + 1}`,
      slots,
    });
  }

  return days;
}

function generateCSV(schedule: ScheduleDay[]): string {
  const rows: string[] = [];
  rows.push("Day,Date,Time Slot,#,Concept,Domain,Definition,Status");

  schedule.forEach(day => {
    day.slots.forEach((slot, si) => {
      slot.concepts.forEach((c, ci) => {
        const isFirst = si === 0 && ci === 0;
        const isSlotFirst = ci === 0;
        const brief = c.definition.substring(0, 140).replace(/"/g, '""');
        rows.push([
          isFirst ? `Day ${day.dayNumber}` : "",
          isFirst ? day.dateLabel : "",
          isSlotFirst ? slot.timeSlot.label : "",
          `${day.dayNumber}.${si * CONCEPTS_PER_SLOT + ci + 1}`,
          `"${c.title}"`,
          DAY_TITLES[c.day] || `Day ${c.day}`,
          `"${brief}..."`,
          "☐ Pending",
        ].join(","));
      });
    });
    rows.push(""); // blank row between days
  });

  rows.push("");
  rows.push(`ShadowXLab University Program — 6-Day LMS Schedule`);
  rows.push(`Total Concepts,${TOTAL_CONCEPTS}`);
  rows.push(`Schedule,Monday to Saturday | 9:30 AM – 12:30 PM`);
  rows.push(`Concepts per Day,${CONCEPTS_PER_DAY} (4 per hour slot)`);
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
  const startDate = useMemo(() => getNextMonday(new Date()), []);
  const schedule = useMemo(() => buildSchedule(startDate), [startDate]);

  const handleDownload = () => {
    const csv = generateCSV(schedule);
    downloadCSV(csv, `ShadowXLab-LMS-Schedule-${formatISO(new Date())}.csv`);
  };

  return (
    <section className="max-w-5xl mx-auto px-4 mt-10">
      <Card className="border-primary/20 bg-card/80">
        <CardContent className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Calculator className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold">LMS Curriculum Schedule</h2>
                <p className="text-xs text-muted-foreground">
                  Mon–Sat &middot; 9:30 AM–12:30 PM &middot; 12 concepts/day &middot; 6 days
                </p>
              </div>
            </div>
            <Button onClick={handleDownload} className="gap-2">
              <Download className="w-4 h-4" />
              Download Schedule
            </Button>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { icon: Calendar, label: "Duration", value: "6 Days" },
              { icon: Clock, label: "Daily Hours", value: "9:30–12:30" },
              { icon: BookOpen, label: "Per Day", value: "12 Concepts" },
              { icon: GraduationCap, label: "Total", value: `${TOTAL_CONCEPTS} Concepts` },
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

          {/* Schedule Table */}
          <div className="max-h-[600px] overflow-y-auto rounded-lg border border-border/30">
            {schedule.map(day => (
              <div key={day.dayNumber} className="mb-0">
                {/* Day Header */}
                <div className="sticky top-0 z-10 bg-primary/5 border-b border-primary/20 px-4 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-primary text-primary-foreground text-[10px] font-mono">
                      Day {day.dayNumber}
                    </Badge>
                    <span className="font-semibold text-sm">{day.dayTitle}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {day.dateLabel}
                    </span>
                    <Badge variant="outline" className="text-[9px]">
                      12 concepts
                    </Badge>
                  </div>
                </div>

                {/* Time Slots */}
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="w-[160px] text-[10px]">Time Slot</TableHead>
                      <TableHead className="text-[10px]">#</TableHead>
                      <TableHead className="text-[10px]">Concept</TableHead>
                      <TableHead className="text-[10px] hidden sm:table-cell">Domain</TableHead>
                      <TableHead className="w-[70px] text-[10px]">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {day.slots.map((slot, si) =>
                      slot.concepts.map((c, ci) => (
                        <TableRow
                          key={c.id}
                          className={si % 2 === 0 ? "bg-background/50" : "bg-secondary/10"}
                        >
                          {ci === 0 ? (
                            <TableCell
                              rowSpan={slot.concepts.length}
                              className="font-mono text-xs text-primary/80 border-r border-border/20 align-top pt-3"
                            >
                              <div className="flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5" />
                                {slot.timeSlot.label}
                              </div>
                            </TableCell>
                          ) : null}
                          <TableCell className="text-[10px] font-mono text-muted-foreground w-[40px]">
                            {day.dayNumber}.{si * CONCEPTS_PER_SLOT + ci + 1}
                          </TableCell>
                          <TableCell className="text-xs font-medium">
                            {c.title}
                          </TableCell>
                          <TableCell className="text-[10px] text-muted-foreground hidden sm:table-cell">
                            {DAY_TITLES[c.day] || `Day ${c.day}`}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-muted-foreground/30" />
                              <span className="text-[9px] text-muted-foreground">Pending</span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-4 pt-4 border-t border-border/20 flex items-center justify-between">
            <p className="text-[10px] text-muted-foreground">
              <FileSpreadsheet className="w-3 h-3 inline mr-1" />
              CSV includes date, time slots, concepts, definitions &amp; status checkboxes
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
