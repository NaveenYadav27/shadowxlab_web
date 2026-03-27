import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { modules } from '@/data/modules';

interface Props {
  moduleNumber: number;
}

function getModuleRoute(num: number) {
  return num <= 6 ? `/soc-environment/module-${num}` : `/soc-environment/module/${num}`;
}

export const ModuleNavButtons: React.FC<Props> = ({ moduleNumber }) => {
  const prevMod = moduleNumber > 1 ? modules[moduleNumber - 2] : null;
  const nextMod = moduleNumber < modules.length ? modules[moduleNumber] : null;

  return (
    <div className="flex items-center justify-between mt-8 pt-6 border-t border-border/30">
      {prevMod ? (
        <Link
          to={getModuleRoute(moduleNumber - 1)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-primary bg-secondary/20 hover:bg-primary/5 border border-border/40 hover:border-primary/20 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <div className="text-left">
            <p className="text-[10px] text-muted-foreground">Previous</p>
            <p className="font-semibold">Module {moduleNumber - 1}: {prevMod.title}</p>
          </div>
        </Link>
      ) : <div />}

      {nextMod ? (
        <Link
          to={getModuleRoute(moduleNumber + 1)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-primary bg-secondary/20 hover:bg-primary/5 border border-border/40 hover:border-primary/20 transition-colors"
        >
          <div className="text-right">
            <p className="text-[10px] text-muted-foreground">Next</p>
            <p className="font-semibold">Module {moduleNumber + 1}: {nextMod.title}</p>
          </div>
          <ArrowRight className="w-4 h-4" />
        </Link>
      ) : <div />}
    </div>
  );
};
