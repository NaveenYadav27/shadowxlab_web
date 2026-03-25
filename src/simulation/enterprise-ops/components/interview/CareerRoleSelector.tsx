import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CAREER_INTERVIEW_ROLES, CareerInterviewRole } from '@eops/data/careerInterviewRoles';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Eye, Network, Users, AlertTriangle, Target, Bug,
  FileText, Lock, Scale, Layers, Activity,
  HardDrive, CloudCog, Fingerprint, Search, Briefcase, X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, React.ElementType> = {
  Eye, Network, Users, AlertTriangle, Target, Bug,
  FileText, Lock, Scale, Layers, Activity,
  HardDrive, CloudCog, Fingerprint,
};

interface CareerRoleSelectorProps {
  selectedRole: string | null;
  onSelectRole: (roleId: string | null) => void;
}

export function CareerRoleSelector({ selectedRole, onSelectRole }: CareerRoleSelectorProps) {
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(false);

  const filtered = CAREER_INTERVIEW_ROLES.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase()) ||
    r.desc.toLowerCase().includes(search.toLowerCase()) ||
    r.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
  );

  const selectedRoleData = CAREER_INTERVIEW_ROLES.find(r => r.id === selectedRole);

  if (!expanded && selectedRoleData) {
    const Icon = ICON_MAP[selectedRoleData.icon] || Target;
    return (
      <Card className="border-primary/30 bg-primary/5">
        <CardContent className="p-3">
          <div className="flex items-center gap-3">
            <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center bg-primary/10", selectedRoleData.color)}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">Interview for: {selectedRoleData.title}</span>
                <Badge variant="outline" className="text-[8px]">{selectedRoleData.frameworks[0]}</Badge>
              </div>
              <p className="text-[10px] text-muted-foreground">{selectedRoleData.desc}</p>
            </div>
            <div className="flex gap-1.5">
              <Button variant="outline" size="sm" onClick={() => setExpanded(true)} className="text-[10px] h-7">
                Change Role
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onSelectRole(null)} className="h-7 w-7 p-0">
                <X className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-primary/20">
      <CardContent className="pt-4 pb-3 px-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-primary" />
            <h4 className="text-sm font-semibold">Select Career Role for Interview</h4>
          </div>
          {selectedRole && (
            <Button variant="ghost" size="sm" onClick={() => setExpanded(false)} className="text-[10px] h-6">
              Collapse
            </Button>
          )}
        </div>

        <p className="text-[10px] text-muted-foreground">
          Choose your target cybersecurity career domain. Interview questions will be tailored to this role's
          skills, frameworks, and tools — with feedback mapped to specific curriculum modules.
        </p>

        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            placeholder="Search roles... (e.g., SOC, GRC, forensics)"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-8 h-8 text-xs"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 max-h-[320px] overflow-y-auto pr-1">
          {filtered.map(role => {
            const Icon = ICON_MAP[role.icon] || Target;
            const isSelected = selectedRole === role.id;

            return (
              <motion.button
                key={role.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onSelectRole(role.id);
                  setExpanded(false);
                  setSearch('');
                }}
                className={cn(
                  "text-left p-3 rounded-lg border transition-all",
                  isSelected
                    ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                    : "border-border/50 hover:border-primary/40 bg-card/50 hover:bg-card/80"
                )}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <Icon className={cn("w-3.5 h-3.5", role.color)} />
                  <span className="text-[11px] font-semibold truncate">{role.title}</span>
                </div>
                <p className="text-[9px] text-muted-foreground line-clamp-2 mb-1.5">{role.desc}</p>
                <div className="flex flex-wrap gap-1 mb-1.5">
                  {role.skills.slice(0, 3).map(s => (
                    <span key={s} className="text-[7px] px-1 py-0.5 rounded bg-muted/60 text-muted-foreground">{s}</span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1 mb-1.5">
                  {role.frameworks.slice(0, 2).map(f => (
                    <Badge key={f} variant="outline" className="text-[7px] h-3.5 px-1 border-primary/20 text-primary/70">{f}</Badge>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1">
                  {role.certifications.slice(0, 3).map(c => (
                    <Badge key={c} variant="outline" className="text-[7px] h-3.5 px-1">{c}</Badge>
                  ))}
                </div>
                <div className="mt-1.5 text-[8px] text-muted-foreground/60">
                  {role.careerLevels[0]?.title} → {role.careerLevels[role.careerLevels.length - 1]?.title}
                </div>
              </motion.button>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <p className="text-xs text-muted-foreground text-center py-4">No matching career roles found</p>
        )}
      </CardContent>
    </Card>
  );
}
