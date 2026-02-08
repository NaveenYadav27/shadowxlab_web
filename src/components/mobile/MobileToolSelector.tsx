// Mobile Tool Selector - Bottom sheet for Tool Explorer
import React from "react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

export type SimulatorMode = 
  | 'entra-users' | 'entra-signin' | 'entra-risk'
  | 'defender-alerts' | 'defender-timeline'
  | 'sentinel-kql'
  | 'purview-labels' | 'purview-dlp' | 'purview-catalog' | 'purview-activity'
  | 'grc-certin' | 'grc-dpdp' | 'grc-risk' | 'grc-compliance' | 'grc-evidence';

export type ToolCategory = 'entra' | 'defender' | 'sentinel' | 'purview' | 'grc';

export interface SimulatorOption {
  id: SimulatorMode;
  name: string;
  description: string;
  category: ToolCategory;
  icon: React.ComponentType<{ className?: string }>;
}

interface MobileToolSelectorProps {
  options: SimulatorOption[];
  selectedId: SimulatorMode;
  onSelect: (id: SimulatorMode) => void;
  categoryColors: Record<ToolCategory, string>;
  categoryNames: Record<ToolCategory, string>;
}

export const MobileToolSelector = ({
  options,
  selectedId,
  onSelect,
  categoryColors,
  categoryNames,
}: MobileToolSelectorProps) => {
  const [open, setOpen] = React.useState(false);
  const currentOption = options.find(o => o.id === selectedId);
  const categories: ToolCategory[] = ['entra', 'defender', 'sentinel', 'purview', 'grc'];

  const handleSelect = (id: SimulatorMode) => {
    onSelect(id);
    setOpen(false);
  };

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <button className="w-full flex items-center justify-between p-4 bg-secondary/30 border border-border/50 rounded-xl touch-manipulation active:scale-[0.99]">
          <div className="flex items-center gap-3">
            {currentOption && (
              <>
                <Badge className={`${categoryColors[currentOption.category]} text-white text-xs`}>
                  {categoryNames[currentOption.category]}
                </Badge>
                <span className="font-medium">{currentOption.name}</span>
              </>
            )}
          </div>
          <ChevronUp className="w-5 h-5 text-muted-foreground" />
        </button>
      </DrawerTrigger>
      <DrawerContent className="max-h-[85vh]">
        <DrawerHeader className="pb-2">
          <DrawerTitle>Select Tool</DrawerTitle>
        </DrawerHeader>
        <ScrollArea className="flex-1 px-4 pb-8">
          {categories.map(category => {
            const categoryOptions = options.filter(o => o.category === category);
            if (categoryOptions.length === 0) return null;

            return (
              <div key={category} className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge className={`${categoryColors[category]} text-white`}>
                    {categoryNames[category]}
                  </Badge>
                </div>
                <div className="space-y-2">
                  {categoryOptions.map(option => {
                    const Icon = option.icon;
                    const isSelected = selectedId === option.id;
                    return (
                      <button
                        key={option.id}
                        onClick={() => handleSelect(option.id)}
                        className={cn(
                          "w-full flex items-start gap-3 p-4 rounded-xl border text-left transition-all touch-manipulation",
                          "active:scale-[0.98]",
                          isSelected
                            ? "border-primary bg-primary/10"
                            : "border-border/50 bg-card/50 hover:border-border"
                        )}
                      >
                        <Icon className={cn("w-5 h-5 mt-0.5 shrink-0", isSelected ? "text-primary" : "text-muted-foreground")} />
                        <div className="min-w-0">
                          <div className="font-medium">{option.name}</div>
                          <p className="text-sm text-muted-foreground line-clamp-2">{option.description}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </ScrollArea>
      </DrawerContent>
    </Drawer>
  );
};
