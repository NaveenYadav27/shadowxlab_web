import React from 'react';
import { CourseModuleLink } from '@eops/data/courseModuleMapping';
import { usePortalNavigation } from '@eops/context/PortalNavigationContext';
import { Badge } from '@/components/ui/badge';
import { BookOpen, ArrowRight, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CourseLinkPanelProps {
  links: CourseModuleLink[];
  title?: string;
  compact?: boolean;
}

export function CourseLinkPanel({ links, title = 'Related Course Modules', compact = false }: CourseLinkPanelProps) {
  const { navigateTo } = usePortalNavigation();

  if (!links.length) return null;

  const courseColorMap: Record<string, string> = {
    'itsm-course': 'text-violet-400 bg-violet-500/10 border-violet-500/20',
    'grc-course': 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    'vapt-course': 'text-red-400 bg-red-500/10 border-red-500/20',
    'soc-course': 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  };

  const courseBadgeColor: Record<string, 'default' | 'secondary' | 'outline'> = {
    'itsm-course': 'secondary',
    'grc-course': 'secondary',
    'vapt-course': 'secondary',
    'soc-course': 'secondary',
  };

  if (compact) {
    return (
      <div className="flex flex-wrap gap-1.5">
        {links.slice(0, 3).map((link, i) => (
          <button
            key={i}
            onClick={() => navigateTo(link.courseId)}
            className={cn(
              "inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border cursor-pointer transition-all hover:scale-105",
              courseColorMap[link.courseId] || 'text-muted-foreground bg-muted border-border'
            )}
          >
            <BookOpen className="w-2.5 h-2.5" />
            {link.courseName} M{link.moduleNumber}
          </button>
        ))}
        {links.length > 3 && (
          <span className="text-[10px] text-muted-foreground px-1">+{links.length - 3} more</span>
        )}
      </div>
    );
  }

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <div className="px-3 py-2 bg-muted/50 flex items-center gap-2">
        <GraduationCap className="w-3.5 h-3.5 text-primary" />
        <span className="text-xs font-semibold text-foreground">{title}</span>
        <Badge variant="outline" className="ml-auto text-[10px]">{links.length} modules</Badge>
      </div>
      <div className="divide-y divide-border">
        {links.map((link, i) => (
          <button
            key={i}
            onClick={() => navigateTo(link.courseId)}
            className="w-full text-left px-3 py-2.5 hover:bg-accent/50 transition-colors group cursor-pointer"
          >
            <div className="flex items-start gap-2">
              <div className={cn(
                "mt-0.5 w-5 h-5 rounded flex items-center justify-center flex-shrink-0 text-[10px] font-bold",
                courseColorMap[link.courseId] || 'bg-muted text-muted-foreground'
              )}>
                {link.moduleNumber}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors">
                    {link.moduleTitle}
                  </span>
                  <ArrowRight className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Badge
                    variant="outline"
                    className={cn("text-[9px] px-1 py-0 h-3.5", courseColorMap[link.courseId])}
                  >
                    {link.courseName}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground line-clamp-1">{link.relevance}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// Inline badge for table rows — shows a single compact course link chip
export function CourseLinkBadge({ links }: { links: CourseModuleLink[] }) {
  const { navigateTo } = usePortalNavigation();
  if (!links.length) return null;
  const top = links[0];
  
  const courseColorMap: Record<string, string> = {
    'itsm-course': 'text-violet-400 bg-violet-500/10 border-violet-500/20 hover:bg-violet-500/20',
    'grc-course': 'text-amber-400 bg-amber-500/10 border-amber-500/20 hover:bg-amber-500/20',
    'vapt-course': 'text-red-400 bg-red-500/10 border-red-500/20 hover:bg-red-500/20',
    'soc-course': 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20 hover:bg-cyan-500/20',
  };

  return (
    <button
      onClick={(e) => { e.stopPropagation(); navigateTo(top.courseId); }}
      className={cn(
        "inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded border cursor-pointer transition-all",
        courseColorMap[top.courseId] || 'text-muted-foreground bg-muted border-border hover:bg-accent'
      )}
      title={`${top.courseName}: ${top.moduleTitle} — ${top.relevance}`}
    >
      <BookOpen className="w-2.5 h-2.5" />
      {top.courseName}
    </button>
  );
}
