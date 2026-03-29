import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { courses, CourseCode } from '@/data/courses';
import { modules as socModules } from '@/data/modules';
import { ccnaModules } from '@/data/ccnaModules';
import { cehModules } from '@/data/cehModules';
import { itsmModules } from '@/data/itsmModules';
import { linuxModules } from '@/data/linuxModules';
import { blockchainModules } from '@/data/blockchainModules';
import { cyberopsModules } from '@/data/cyberopsModules';
import { eopsModules } from '@/data/enterpriseOpsModules';
import { msecModules } from '@/data/msecModules';
import { vaptModules } from '@/data/vaptModules';
import { generateCourseTOCPdf } from '@/utils/generateCourseTOCPdf';
import {
  BookOpen, Download, FileText, Shield, Network, Bug, Headset,
  Terminal, Link, Crosshair, Building2, ShieldCheck, Target,
  Clock, FlaskConical, GraduationCap
} from 'lucide-react';

const courseModuleMap: Record<CourseCode, any[]> = {
  soc: socModules,
  ccna: ccnaModules,
  cissp: msecModules,
  ceh: cehModules,
  itsm: itsmModules,
  linux: linuxModules,
  blockchain: blockchainModules,
  cyberops: cyberopsModules,
  enterprise_ops: eopsModules,
};

const courseIconMap: Record<CourseCode, React.ReactNode> = {
  soc: <Shield className="w-5 h-5" />,
  ccna: <Network className="w-5 h-5" />,
  cissp: <ShieldCheck className="w-5 h-5" />,
  ceh: <Bug className="w-5 h-5" />,
  itsm: <Headset className="w-5 h-5" />,
  linux: <Terminal className="w-5 h-5" />,
  blockchain: <Link className="w-5 h-5" />,
  cyberops: <Crosshair className="w-5 h-5" />,
  enterprise_ops: <Building2 className="w-5 h-5" />,
};

const courseColorMap: Record<CourseCode, string> = {
  soc: 'border-primary/40 bg-primary/5',
  ccna: 'border-cyan-500/40 bg-cyan-500/5',
  cissp: 'border-amber-500/40 bg-amber-500/5',
  ceh: 'border-red-500/40 bg-red-500/5',
  itsm: 'border-violet-500/40 bg-violet-500/5',
  linux: 'border-emerald-500/40 bg-emerald-500/5',
  blockchain: 'border-amber-400/40 bg-amber-400/5',
  cyberops: 'border-orange-500/40 bg-orange-500/5',
  enterprise_ops: 'border-indigo-500/40 bg-indigo-500/5',
};

const courseTextColor: Record<CourseCode, string> = {
  soc: 'text-primary',
  ccna: 'text-cyan-400',
  cissp: 'text-amber-400',
  ceh: 'text-red-400',
  itsm: 'text-violet-400',
  linux: 'text-emerald-400',
  blockchain: 'text-amber-300',
  cyberops: 'text-orange-400',
  enterprise_ops: 'text-indigo-400',
};

export function CourseTOC() {
  const [downloading, setDownloading] = useState<string | null>(null);

  const activeCourses = Object.entries(courses).filter(([, c]) => c.isActive);
  const totalModules = activeCourses.reduce((s, [code]) => s + (courseModuleMap[code as CourseCode]?.length || 0), 0);
  const totalLabs = activeCourses.reduce((s, [, c]) => s + c.labCount, 0);

  const handleDownload = (courseCode?: CourseCode) => {
    const key = courseCode || 'all';
    setDownloading(key);
    setTimeout(() => {
      generateCourseTOCPdf(courseCode);
      setDownloading(null);
    }, 300);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Course Table of Contents</h2>
            <p className="text-xs text-muted-foreground">
              {activeCourses.length} Courses · {totalModules} Modules · {totalLabs} Labs
            </p>
          </div>
        </div>
        <Button
          onClick={() => handleDownload()}
          disabled={downloading === 'all'}
          className="gap-2"
          size="sm"
        >
          <Download className="w-4 h-4" />
          {downloading === 'all' ? 'Generating...' : 'Download All (PDF)'}
        </Button>
      </div>

      {/* Course Grid */}
      <ScrollArea className="h-[calc(100vh-200px)]">
        <div className="space-y-4 pr-2">
          {activeCourses.map(([code, course]) => {
            const cc = code as CourseCode;
            const mods = courseModuleMap[cc] || [];

            return (
              <Card key={code} className={`border ${courseColorMap[cc]}`}>
                <CardHeader className="py-3 px-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`${courseTextColor[cc]}`}>
                        {courseIconMap[cc]}
                      </div>
                      <div>
                        <CardTitle className="text-sm">{course.name}</CardTitle>
                        <p className="text-[10px] text-muted-foreground">{course.tagline}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                        <Badge variant="outline" className="text-[10px] h-5">
                          <GraduationCap className="w-3 h-3 mr-1" />{mods.length} modules
                        </Badge>
                        <Badge variant="outline" className="text-[10px] h-5">
                          <FlaskConical className="w-3 h-3 mr-1" />{course.labCount} labs
                        </Badge>
                        <Badge variant="outline" className="text-[10px] h-5">
                          <Clock className="w-3 h-3 mr-1" />{course.estimatedHours}h
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs gap-1"
                        onClick={() => handleDownload(cc)}
                        disabled={downloading === cc}
                      >
                        <FileText className="w-3 h-3" />
                        {downloading === cc ? '...' : 'PDF'}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="px-4 pb-3 pt-0">
                  {/* Certifications */}
                  {course.certificationAlignment.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {course.certificationAlignment.map(cert => (
                        <Badge key={cert} variant="outline" className={`text-[9px] ${courseTextColor[cc]} border-current/30`}>
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Module list */}
                  <Accordion type="single" collapsible>
                    <AccordionItem value="modules" className="border-none">
                      <AccordionTrigger className="py-1.5 text-xs hover:no-underline">
                        <span className="flex items-center gap-1.5">
                          <BookOpen className="w-3 h-3" />
                          View {mods.length} Modules
                        </span>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-1 mt-1">
                          {mods.map((mod: any, i: number) => (
                            <div
                              key={mod.id}
                              className="flex items-start gap-2.5 px-2 py-1.5 rounded hover:bg-muted/30 transition-colors"
                            >
                              <span className={`w-6 h-6 rounded flex items-center justify-center text-[9px] font-bold shrink-0 ${courseColorMap[cc]} ${courseTextColor[cc]}`}>
                                {mod.id}
                              </span>
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium">{mod.title}</p>
                                <p className="text-[10px] text-muted-foreground truncate">{mod.subtitle}</p>
                                {mod.topics && mod.topics.length > 0 && (
                                  <div className="flex flex-wrap gap-1 mt-1">
                                    {mod.topics.slice(0, 4).map((t: string) => (
                                      <span key={t} className="text-[8px] px-1.5 py-0.5 bg-muted/50 rounded text-muted-foreground">
                                        {t}
                                      </span>
                                    ))}
                                    {mod.topics.length > 4 && (
                                      <span className="text-[8px] text-muted-foreground">+{mod.topics.length - 4} more</span>
                                    )}
                                  </div>
                                )}
                              </div>
                              <div className="flex items-center gap-2 text-[10px] text-muted-foreground shrink-0">
                                <span>{mod.duration}h</span>
                                <span>{mod.labs} labs</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
