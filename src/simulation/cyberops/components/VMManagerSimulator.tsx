import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Server, Play, Square, Camera, HardDrive, Cpu, MemoryStick } from "lucide-react";
import { virtualMachines } from "../data/cloudVmData";
import type { VirtualMachine } from "../data/cloudVmData";

const statusColor: Record<string, string> = {
  running: 'text-success', stopped: 'text-muted-foreground', suspended: 'text-warning', error: 'text-destructive',
};

export const VMManagerSimulator = () => {
  const [vms, setVms] = useState(virtualMachines);
  const [selectedVM, setSelectedVM] = useState<string | null>(null);

  const toggleVM = (id: string) => {
    setVms(prev => prev.map(vm => vm.id === id ? { ...vm, status: vm.status === 'running' ? 'stopped' : 'running' } : vm));
  };

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-4 gap-3 p-4 border-b border-border/50">
        {[
          { label: 'Total VMs', value: vms.length, color: 'text-foreground' },
          { label: 'Running', value: vms.filter(v => v.status === 'running').length, color: 'text-success' },
          { label: 'Stopped', value: vms.filter(v => v.status === 'stopped').length, color: 'text-muted-foreground' },
          { label: 'Total vCPUs', value: vms.reduce((a, v) => a + v.cpu.cores, 0), color: 'text-primary' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
            <div className={cn("text-2xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex-1 overflow-auto px-4 pb-4">
        <div className="space-y-2 mt-3">
          {vms.map(vm => (
            <div key={vm.id} className={cn("rounded-lg border p-3 cursor-pointer transition-all hover:bg-secondary/20", selectedVM === vm.id ? "border-primary bg-primary/5" : "border-border/30")} onClick={() => setSelectedVM(selectedVM === vm.id ? null : vm.id)}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Server className={cn("w-4 h-4", statusColor[vm.status])} />
                  <div>
                    <div className="font-medium text-sm font-mono">{vm.name}</div>
                    <div className="text-xs text-muted-foreground">{vm.os} • {vm.ip} • Node: {vm.node}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={cn("text-[10px]", statusColor[vm.status])}>{vm.status}</Badge>
                  {vm.snapshots > 0 && <Badge variant="outline" className="text-[10px]"><Camera className="w-3 h-3 mr-0.5" />{vm.snapshots}</Badge>}
                </div>
              </div>

              {selectedVM === vm.id && (
                <div className="mt-3 pt-3 border-t border-border/30 space-y-3">
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1"><Cpu className="w-3 h-3" />CPU ({vm.cpu.cores} cores)</div>
                      <Progress value={vm.cpu.usage} className="h-2" />
                      <span className="text-[10px] text-muted-foreground">{vm.cpu.usage}%</span>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1"><MemoryStick className="w-3 h-3" />RAM ({(vm.memory.total / 1024).toFixed(0)}GB)</div>
                      <Progress value={(vm.memory.used / vm.memory.total) * 100} className="h-2" />
                      <span className="text-[10px] text-muted-foreground">{(vm.memory.used / 1024).toFixed(1)}GB / {(vm.memory.total / 1024).toFixed(0)}GB</span>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1"><HardDrive className="w-3 h-3" />Disk ({vm.disk.total}GB)</div>
                      <Progress value={(vm.disk.used / vm.disk.total) * 100} className="h-2" />
                      <span className="text-[10px] text-muted-foreground">{vm.disk.used}GB / {vm.disk.total}GB</span>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">Uptime: {vm.uptime}</div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className={cn("text-xs h-7", vm.status === 'running' ? "border-destructive/30 text-destructive" : "border-success/30 text-success")} onClick={(e) => { e.stopPropagation(); toggleVM(vm.id); }}>
                      {vm.status === 'running' ? <><Square className="w-3 h-3 mr-1" />Stop</> : <><Play className="w-3 h-3 mr-1" />Start</>}
                    </Button>
                    <Button size="sm" variant="outline" className="text-xs h-7 border-primary/30 text-primary"><Camera className="w-3 h-3 mr-1" />Snapshot</Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
