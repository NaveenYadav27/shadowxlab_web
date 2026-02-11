// SHADOWXLAB - In-Simulator Support Button (Context-Aware)
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useSupportTickets } from "@/hooks/useSupportTickets";
import { useToast } from "@/hooks/use-toast";
import { Headphones, Send, Radio } from "lucide-react";

interface SimulatorSupportButtonProps {
  simulatorType: "soc" | "noc" | "enterprise" | "workday";
  incidentId?: string;
  selectedDevice?: string;
  lastCliCommand?: string;
  className?: string;
}

const SimulatorSupportButton = ({
  simulatorType,
  incidentId,
  selectedDevice,
  lastCliCommand,
  className,
}: SimulatorSupportButtonProps) => {
  const { user } = useAuth();
  const { createTicket } = useSupportTickets();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState("medium");
  const [submitting, setSubmitting] = useState(false);

  const simulatorLabels: Record<string, string> = {
    soc: "SOC Simulator",
    noc: "NOC Dashboard",
    enterprise: "Enterprise Simulation",
    workday: "Workday Simulator",
  };

  const handleSubmit = async () => {
    if (!subject.trim() || !description.trim()) {
      toast({ title: "Required", description: "Subject and description are required.", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const result = await createTicket({
      subject,
      description,
      category: "simulator",
      severity,
      simulator_type: simulatorType,
      incident_id: incidentId,
      selected_device: selectedDevice,
      last_cli_command: lastCliCommand,
    });

    if (result.error) {
      toast({ title: "Failed", description: result.error, variant: "destructive" });
    } else {
      toast({ title: "Ticket Submitted", description: "Support team has been notified." });
      setSubject(""); setDescription(""); setSeverity("medium");
      setOpen(false);
    }
    setSubmitting(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className={`gap-1.5 text-xs ${className}`}>
          <Headphones className="w-3.5 h-3.5" />
          Support
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Headphones className="w-5 h-5 text-primary" />
            Quick Support — {simulatorLabels[simulatorType]}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Auto-captured context */}
          <div className="p-3 rounded-lg border border-border/30 bg-background/50 space-y-1.5">
            <div className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
              <Radio className="w-3 h-3 text-primary" /> Auto-Captured Context
            </div>
            <div className="grid grid-cols-2 gap-1 text-xs">
              <div><span className="text-muted-foreground">Simulator:</span> <Badge variant="outline" className="text-[10px]">{simulatorLabels[simulatorType]}</Badge></div>
              {incidentId && <div><span className="text-muted-foreground">Incident:</span> <span className="font-mono">{incidentId}</span></div>}
              {selectedDevice && <div><span className="text-muted-foreground">Device:</span> <span className="font-mono">{selectedDevice}</span></div>}
              {lastCliCommand && <div><span className="text-muted-foreground">Last CMD:</span> <code className="font-mono text-primary">{lastCliCommand}</code></div>}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-xs">Severity</Label>
            <Select value={severity} onValueChange={setSeverity}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="critical">🔴 Critical</SelectItem>
                <SelectItem value="high">🟠 High</SelectItem>
                <SelectItem value="medium">🔵 Medium</SelectItem>
                <SelectItem value="low">⚪ Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-xs">Subject *</Label>
            <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="What's the issue?" />
          </div>

          <div className="space-y-2">
            <Label className="text-xs">Description *</Label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What happened? What did you expect?" rows={3} />
          </div>

          <Button onClick={handleSubmit} disabled={submitting} className="w-full glow-primary">
            {submitting ? "Submitting..." : "Submit Support Query"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SimulatorSupportButton;
