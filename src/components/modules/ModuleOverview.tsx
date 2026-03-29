import React from 'react';
import { Link } from 'react-router-dom';
import { getModuleRoute } from '@/lib/moduleRoutes';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  Play, Clock, FlaskConical, Target, Wrench, ArrowRight, 
  ChevronRight, CheckCircle, BookOpen, MessageSquare, type LucideIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

export interface ModuleOverviewData {
  moduleNumber: number;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  labCount: number;
  icon: LucideIcon;
  outcomes: string[];
  tools: string[];
  labFlow: { step: string; description: string }[];
  topics: string[];
  stageName?: string;
  /** Optional next/prev module links */
  prevModule?: { number: number; title: string };
  nextModule?: { number: number; title: string };
  /** Course theming */
  courseLabel?: string;
  accentColor?: string;
  accentBg?: string;
  accentBorder?: string;
  interviewStages?: string[];
}

interface ModuleOverviewProps {
  data: ModuleOverviewData;
  onStart: () => void;
}

export const ModuleOverview: React.FC<ModuleOverviewProps> = ({ data, onStart }) => {
  const Icon = data.icon;

  const accentText = data.accentColor || 'text-primary';
  const accentBgClass = data.accentBg || 'bg-primary/10';
  const accentBorderClass = data.accentBorder || 'border-primary/20';
  const courseLabel = data.courseLabel || 'SOC L1';
  const stages = data.interviewStages || ['Panel Round', 'Team Lead', 'SOC Manager', 'CISO', 'HR Round'];

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <motion.div initial="hidden" animate="visible" variants={stagger}>
        
        {/* Breadcrumb */}
        <motion.div variants={fadeIn} className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/curriculum" className="hover:text-foreground transition-colors">Curriculum</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">Module {data.moduleNumber}</span>
        </motion.div>

        {/* Hero Card */}
        <motion.div variants={fadeIn} className="rounded-2xl border border-border/50 bg-card/50 p-8 md:p-10 mb-8">
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="flex-shrink-0">
              <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center border", accentBgClass, accentBorderClass)}>
                <Icon className={cn("w-8 h-8", accentText)} />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <span className={cn("text-[10px] font-bold tracking-widest uppercase", accentText)}>
                  {courseLabel} — Module {data.moduleNumber}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full border border-border/50 bg-secondary/30 text-muted-foreground">
                  {data.stageName || 'Visibility & Awareness'}
                </span>
              </div>
              <h1 className="font-display text-2xl md:text-3xl font-bold mb-1">{data.title}</h1>
              <p className={cn("text-sm italic mb-3", accentText, "opacity-70")}>{data.subtitle}</p>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">{data.description}</p>
              
              <div className="flex items-center gap-5 mt-5 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><Clock className={cn("w-4 h-4 opacity-60", accentText)} />{data.duration}</span>
                <span className="flex items-center gap-1.5"><FlaskConical className={cn("w-4 h-4 opacity-60", accentText)} />{data.labCount} Labs</span>
                <span className="flex items-center gap-1.5"><BookOpen className={cn("w-4 h-4 opacity-60", accentText)} />{data.topics.length} Topics</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Left: Outcomes + Topics */}
          <motion.div variants={fadeIn} className="lg:col-span-2 space-y-6">
            {/* Learning Outcomes */}
            <div className="rounded-xl border border-border/50 bg-background/50 p-6">
              <h2 className="flex items-center gap-2 text-sm font-bold mb-4">
                <Target className={cn("w-4 h-4", accentText)} /> Learning Outcomes
              </h2>
              <ul className="space-y-2.5">
                {data.outcomes.map((outcome, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle className={cn("w-4 h-4 mt-0.5 flex-shrink-0 opacity-50", accentText)} />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lab Flow */}
            <div className="rounded-xl border border-border/50 bg-background/50 p-6">
              <h2 className="flex items-center gap-2 text-sm font-bold mb-4">
                <FlaskConical className={cn("w-4 h-4", accentText)} /> Lab Flow
              </h2>
              <div className="space-y-3">
                {data.labFlow.map((lab, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={cn("flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold border", accentBgClass, accentBorderClass, accentText)}>
                      {i + 1}
                    </div>
                    <div className="min-w-0 pt-0.5">
                      <h3 className="text-sm font-semibold">{lab.step}</h3>
                      <p className="text-xs text-muted-foreground">{lab.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Sidebar */}
          <motion.div variants={fadeIn} className="space-y-6">
            {/* Tools & Simulators */}
            <div className="rounded-xl border border-border/50 bg-background/50 p-6">
              <h2 className="flex items-center gap-2 text-sm font-bold mb-4">
                <Wrench className={cn("w-4 h-4", accentText)} /> Tools & Simulators
              </h2>
              <div className="flex flex-wrap gap-2">
                {data.tools.map((tool) => (
                  <span key={tool} className="text-xs px-2.5 py-1 rounded-lg border border-border/50 bg-card/80 text-muted-foreground">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Topics Covered */}
            <div className="rounded-xl border border-border/50 bg-background/50 p-6">
              <h2 className="flex items-center gap-2 text-sm font-bold mb-4">
                <BookOpen className={cn("w-4 h-4", accentText)} /> Topics Covered
              </h2>
              <ul className="space-y-2">
                {data.topics.map((topic, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <ChevronRight className={cn("w-3 h-3 mt-0.5 flex-shrink-0 opacity-40", accentText)} />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interview Practice Preview */}
            <div className="rounded-xl border border-border/50 bg-background/50 p-6">
              <h2 className="flex items-center gap-2 text-sm font-bold mb-3">
                <MessageSquare className={cn("w-4 h-4", accentText)} /> Interview Practice
              </h2>
              <p className="text-xs text-muted-foreground mb-3">
                5-stage interview pipeline aligned to this module's content:
              </p>
              <div className="space-y-1.5 mb-3">
                {stages.map((stage, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className={cn("w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold border", accentBgClass, accentBorderClass, accentText)}>{i + 1}</div>
                    <span>{stage}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {data.topics.slice(0, 4).map((topic, i) => (
                  <span key={i} className={cn("text-[10px] px-2 py-0.5 rounded-full border", accentBorderClass, accentBgClass, accentText, "opacity-80")}>
                    {topic}
                  </span>
                ))}
                {data.topics.length > 4 && (
                  <span className="text-[10px] px-2 py-0.5 text-muted-foreground">+{data.topics.length - 4} more</span>
                )}
              </div>
            </div>

            {/* Start CTA */}
            <Button onClick={onStart} size="lg" className={cn("w-full py-6 text-base text-white", 
              data.accentColor?.includes('cyan') ? 'bg-cyan-600 hover:bg-cyan-700' : 'bg-primary text-primary-foreground'
            )}>
              <Play className="w-5 h-5 mr-2" /> Start Module {data.moduleNumber}
            </Button>

            {/* Module Navigation */}
            <div className="flex gap-2">
              {data.prevModule && (
                <Link to={getModuleRoute(data.prevModule.number)} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    ← Module {data.prevModule.number}
                  </Button>
                </Link>
              )}
              {data.nextModule && (
                <Link to={getModuleRoute(data.nextModule.number)} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    Module {data.nextModule.number} →
                  </Button>
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
