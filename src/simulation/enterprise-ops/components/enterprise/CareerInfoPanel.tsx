import React, { useState } from 'react';
import { CareerRole } from '@eops/data/careerData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { VendorLinkBadge, TermTooltip } from '@eops/components/enterprise/TermTooltip';
import {
  Briefcase, Sparkles, Award, Wrench, ExternalLink,
  BookOpen, ChevronDown, ChevronUp, TrendingUp, GraduationCap
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface CareerInfoPanelProps {
  role: CareerRole;
  accentColor?: 'info' | 'success' | 'critical' | 'warning';
}

export function CareerInfoPanel({ role, accentColor = 'info' }: CareerInfoPanelProps) {
  const [expanded, setExpanded] = useState(false);

  const colorMap = {
    info: { bg: 'bg-info/10', border: 'border-info/30', text: 'text-info', accent: 'bg-info/20' },
    success: { bg: 'bg-success/10', border: 'border-success/30', text: 'text-success', accent: 'bg-success/20' },
    critical: { bg: 'bg-critical/10', border: 'border-critical/30', text: 'text-critical', accent: 'bg-critical/20' },
    warning: { bg: 'bg-warning/10', border: 'border-warning/30', text: 'text-warning', accent: 'bg-warning/20' },
  };
  const colors = colorMap[accentColor];

  const levelBadgeColor = (level: string) => {
    switch (level) {
      case 'Entry': return 'bg-success/20 text-success border-success/30';
      case 'Mid': return 'bg-warning/20 text-warning border-warning/30';
      case 'Senior': return 'bg-critical/20 text-critical border-critical/30';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card className={cn('border', colors.border, colors.bg)}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={cn('p-2 rounded-lg', colors.accent)}>
              <GraduationCap className={cn('w-5 h-5', colors.text)} />
            </div>
            <div>
              <CardTitle className="text-base">{role.title}</CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline" className="text-[10px]">
                  <Badge className={cn('text-[10px] px-1 py-0 mr-1', levelBadgeColor(role.level))} variant="outline">{role.level}</Badge>
                </Badge>
              </div>
            </div>
          </div>
          <button onClick={() => setExpanded(!expanded)} className="p-1 rounded hover:bg-muted transition-colors">
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">{role.description}</p>
        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
          <span>{role.experience}</span>
          <div className="flex flex-wrap gap-1">
            {role.frameworks.map(f => (
              <Badge key={f} variant="outline" className="text-[9px] px-1 py-0 font-mono">
                <VendorLinkBadge name={f} className="text-[9px]" />
              </Badge>
            ))}
          </div>
        </div>
      </CardHeader>

      {expanded && (
        <CardContent className="pt-0 space-y-4">
          {/* Career Opportunities */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-2">
              <Briefcase className="w-3.5 h-3.5" />
              Career Opportunities
            </h4>
            <div className="space-y-1.5">
              {role.careerOpportunities.map((opp) => (
                <div key={opp.title} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span>{opp.title}</span>
                    <Badge className={cn('text-[10px] px-1.5 py-0', levelBadgeColor(opp.level))} variant="outline">
                      {opp.level}
                    </Badge>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">{opp.salaryRange}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Skills Required */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Skills Required
              </h4>
              <ul className="space-y-1">
                {role.skills.map(skill => (
                  <li key={skill} className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <TrendingUp className="w-3 h-3 shrink-0" />
                    <TermTooltip term={skill}>{skill}</TermTooltip>
                  </li>
                ))}
              </ul>
            </div>

            {/* Job Portals */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-2">
                <ExternalLink className="w-3.5 h-3.5" />
                Find Jobs
              </h4>
              <ul className="space-y-1">
                {role.jobPortals.map(portal => (
                  <li key={portal.name} className="text-xs">
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn('hover:underline flex items-center gap-1', colors.text)}
                    >
                      {portal.name}
                      <ExternalLink className="w-3 h-3 opacity-50" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Certifications - with vendor links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-2">
              <Award className="w-3.5 h-3.5" />
              Certifications
            </h4>
            <div className="flex flex-wrap gap-1">
              {role.certifications.map(cert => (
                <Badge key={cert} variant="outline" className="text-[10px]">
                  <VendorLinkBadge name={cert} className="text-[10px]" />
                </Badge>
              ))}
            </div>
          </div>

          {/* Industry Tools - with vendor links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-2">
              <Wrench className="w-3.5 h-3.5" />
              Industry Tools
            </h4>
            <div className="flex flex-wrap gap-1">
              {role.tools.map(tool => (
                <Badge key={tool} variant="secondary" className="text-[10px]">
                  <VendorLinkBadge name={tool} className="text-[10px]" />
                </Badge>
              ))}
            </div>
          </div>

          {/* Related Modules */}
          {role.relatedModules.length > 0 && (
            <div className="pt-2 border-t border-border">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                Related Modules
              </h4>
              {role.relatedModules.map(mod => (
                <p key={mod} className="text-xs text-muted-foreground">{mod}</p>
              ))}
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}
