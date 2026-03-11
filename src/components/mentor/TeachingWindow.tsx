import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { X, ChevronLeft, ChevronRight, BookOpen, Clock, Target, Lightbulb, Users, MessageSquare, CheckCircle, ArrowRight, GraduationCap, Presentation } from 'lucide-react';
import { teachingScripts, type TeachingScript, type TeachingSection } from '@/data/teachingScripts';
import { ccnaTeachingScripts } from '@/data/ccnaTeachingScripts';
import { msecTeachingScripts } from '@/data/msecTeachingScripts';
import { itsmTeachingScripts } from '@/data/itsmTeachingScripts';
import { linuxTeachingScripts } from '@/data/linuxTeachingScripts';
import { useAuth } from '@/hooks/useAuth';
import { isRootSuperAdmin } from '@/lib/rootAccess';

type CourseKey = 'soc' | 'ccna' | 'msec' | 'itsm' | 'linux';

const courseScriptMap: Record<CourseKey, { label: string; scripts: TeachingScript[]; color: string }> = {
  soc: { label: 'SOC Analyst (1–19)', scripts: teachingScripts, color: 'text-primary' },
  ccna: { label: 'CCNA Networking (101–115)', scripts: ccnaTeachingScripts, color: 'text-cyan-400' },
  msec: { label: 'MS Security (201–220)', scripts: msecTeachingScripts, color: 'text-amber-400' },
  itsm: { label: 'ITSM (401–410)', scripts: itsmTeachingScripts, color: 'text-violet-400' },
  linux: { label: 'Linux Security (501–510)', scripts: linuxTeachingScripts, color: 'text-emerald-400' },
};

const sectionIcons: Record<TeachingSection['type'], React.ReactNode> = {
  opener: <Presentation className="w-4 h-4 text-yellow-400" />,
  concept: <BookOpen className="w-4 h-4 text-blue-400" />,
  demo: <Target className="w-4 h-4 text-cyan-400" />,
  activity: <Users className="w-4 h-4 text-green-400" />,
  discussion: <MessageSquare className="w-4 h-4 text-purple-400" />,
  checkpoint: <CheckCircle className="w-4 h-4 text-orange-400" />,
  transition: <ArrowRight className="w-4 h-4 text-muted-foreground" />,
  closer: <GraduationCap className="w-4 h-4 text-emerald-400" />,
};

const sectionColors: Record<TeachingSection['type'], string> = {
  opener: 'border-l-yellow-400',
  concept: 'border-l-blue-400',
  demo: 'border-l-cyan-400',
  activity: 'border-l-green-400',
  discussion: 'border-l-purple-400',
  checkpoint: 'border-l-orange-400',
  transition: 'border-l-muted-foreground',
  closer: 'border-l-emerald-400',
};

const SectionCard: React.FC<{ section: TeachingSection; index: number; isActive: boolean; onClick: () => void }> = ({ section, index, isActive, onClick }) => (
  <div
    onClick={onClick}
    className={cn(
      'border-l-4 rounded-r-lg p-4 cursor-pointer transition-all',
      sectionColors[section.type],
      isActive ? 'bg-primary/10 border border-primary/30 shadow-md' : 'bg-secondary/30 hover:bg-secondary/50'
    )}
  >
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-2">
        {sectionIcons[section.type]}
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{section.type}</span>
        <span className="text-xs text-muted-foreground">#{index + 1}</span>
      </div>
      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <Clock className="w-3 h-3" />
        {section.duration}
      </div>
    </div>
    <h4 className="text-sm font-bold text-foreground mb-2">{section.title}</h4>
    
    {isActive && (
      <div className="space-y-3 mt-3 animate-in fade-in duration-200">
        <div className="bg-card/80 rounded-lg p-3 border border-border/30">
          <p className="text-xs font-semibold text-primary mb-1 uppercase tracking-wider">Speaker Notes</p>
          <p className="text-sm text-foreground/90 leading-relaxed">{section.speakerNotes}</p>
        </div>

        <div>
          <p className="text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Key Points</p>
          <ul className="space-y-1">
            {section.keyPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                <span className="text-primary mt-0.5">▸</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {section.mentorTip && (
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-2.5 flex items-start gap-2">
            <Lightbulb className="w-3.5 h-3.5 text-yellow-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-yellow-200/90">{section.mentorTip}</p>
          </div>
        )}

        {section.visualCue && (
          <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-2.5 flex items-start gap-2">
            <Target className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-cyan-200/90">{section.visualCue}</p>
          </div>
        )}
      </div>
    )}
  </div>
);

interface TeachingWindowProps {
  moduleId?: number;
}

export const TeachingWindow: React.FC<TeachingWindowProps> = ({ moduleId }) => {
  const { user, isAdmin } = useAuth();
  const isRoot = isRootSuperAdmin(user?.email);
  const canAccess = isAdmin || isRoot;

  const [isOpen, setIsOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<CourseKey>('soc');
  const [selectedModuleId, setSelectedModuleId] = useState(moduleId || 1);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);

  if (!canAccess) return null;

  const allScripts = courseScriptMap[selectedCourse].scripts;
  const script = allScripts.find(s => s.moduleId === selectedModuleId);

  const handleCourseChange = (course: CourseKey) => {
    setSelectedCourse(course);
    const scripts = courseScriptMap[course].scripts;
    if (scripts.length > 0) setSelectedModuleId(scripts[0].moduleId);
    setActiveSectionIndex(0);
  };

  const handleModuleChange = (id: number) => {
    setSelectedModuleId(id);
    setActiveSectionIndex(0);
  };

  const handlePrevSection = () => {
    if (script && activeSectionIndex > 0) setActiveSectionIndex(prev => prev - 1);
  };

  const handleNextSection = () => {
    if (script && activeSectionIndex < script.sections.length - 1) setActiveSectionIndex(prev => prev + 1);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-[9998] flex items-center gap-2 px-4 py-3 rounded-full bg-amber-600 text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
        title="Teaching Scripts (Admin)"
      >
        <GraduationCap className="w-5 h-5" />
        <span className="text-sm font-medium hidden sm:inline">Teaching Mode</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-4 z-[9998] flex flex-col rounded-xl border border-amber-500/30 bg-card shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 bg-amber-600/15 border-b border-amber-500/20">
        <div className="flex items-center gap-3">
          <GraduationCap className="w-5 h-5 text-amber-400" />
          <div>
            <p className="text-sm font-bold text-foreground">Teaching Script — Module {selectedModuleId}</p>
            <p className="text-[10px] text-muted-foreground">Admin-only • Elite Delivery Guide</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Course selector */}
          <select
            value={selectedCourse}
            onChange={e => handleCourseChange(e.target.value as CourseKey)}
            className="bg-secondary/50 border border-border/30 rounded-md px-2 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-amber-500/30"
          >
            {(Object.keys(courseScriptMap) as CourseKey[]).map(key => (
              <option key={key} value={key}>{courseScriptMap[key].label}</option>
            ))}
          </select>
          {/* Module selector */}
          <select
            value={selectedModuleId}
            onChange={e => handleModuleChange(Number(e.target.value))}
            className="bg-secondary/50 border border-border/30 rounded-md px-2 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-amber-500/30"
          >
            {allScripts.map(s => (
              <option key={s.moduleId} value={s.moduleId}>
                M{s.moduleId}: {s.moduleTitle}
              </option>
            ))}
          </select>
          <button onClick={() => setIsOpen(false)} className="p-1.5 rounded hover:bg-secondary/50 transition-colors">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {script && (
        <div className="flex-1 flex overflow-hidden">
          {/* Left: Overview */}
          <div className="w-80 border-r border-border/30 overflow-y-auto p-4 space-y-4 flex-shrink-0">
            <div className="space-y-3">
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
                <p className="text-xs font-semibold text-amber-400 mb-1 uppercase tracking-wider">Objective</p>
                <p className="text-xs text-foreground/80 leading-relaxed">{script.objective}</p>
              </div>
              <div className="bg-secondary/30 rounded-lg p-3">
                <p className="text-xs font-semibold text-foreground mb-1 uppercase tracking-wider">Audience Setup</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{script.audienceSetup}</p>
              </div>
              <div className="bg-secondary/30 rounded-lg p-3">
                <p className="text-xs font-semibold text-foreground mb-1 uppercase tracking-wider">Prerequisite Check</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{script.prerequisiteCheck}</p>
              </div>
              <div className="bg-secondary/30 rounded-lg p-3">
                <p className="text-xs font-semibold text-foreground mb-1 uppercase tracking-wider">Duration</p>
                <p className="text-xs text-muted-foreground">{script.totalDuration} • {script.sections.length} sections</p>
              </div>
            </div>

            <div className="border-t border-border/30 pt-3">
              <p className="text-xs font-semibold text-foreground mb-2 uppercase tracking-wider">Section Flow</p>
              <div className="space-y-1">
                {script.sections.map((section, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveSectionIndex(i)}
                    className={cn(
                      'w-full text-left px-2.5 py-1.5 rounded-md text-[11px] flex items-center gap-2 transition-colors',
                      i === activeSectionIndex
                        ? 'bg-primary/15 text-primary font-medium'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                    )}
                  >
                    {sectionIcons[section.type]}
                    <span className="truncate">{section.title}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-border/30 pt-3 space-y-3">
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                <p className="text-xs font-semibold text-green-400 mb-1 uppercase tracking-wider">Closing Challenge</p>
                <p className="text-xs text-foreground/80 leading-relaxed">{script.closingChallenge}</p>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                <p className="text-xs font-semibold text-blue-400 mb-1 uppercase tracking-wider">Transition</p>
                <p className="text-xs text-foreground/80 leading-relaxed">{script.transitionToNext}</p>
              </div>
            </div>
          </div>

          {/* Right: Active Section Detail */}
          <div className="flex-1 overflow-y-auto p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs text-muted-foreground">
                Section {activeSectionIndex + 1} of {script.sections.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevSection}
                  disabled={activeSectionIndex === 0}
                  className="p-1.5 rounded-md bg-secondary/50 hover:bg-secondary transition-colors disabled:opacity-30"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextSection}
                  disabled={activeSectionIndex === script.sections.length - 1}
                  className="p-1.5 rounded-md bg-secondary/50 hover:bg-secondary transition-colors disabled:opacity-30"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4 max-w-3xl">
              {script.sections.map((section, i) => (
                <SectionCard
                  key={i}
                  section={section}
                  index={i}
                  isActive={i === activeSectionIndex}
                  onClick={() => setActiveSectionIndex(i)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
