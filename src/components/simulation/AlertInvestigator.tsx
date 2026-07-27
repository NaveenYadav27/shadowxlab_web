import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  AlertTriangle, CheckCircle2, XCircle, Clock, User, 
  Monitor, Globe, FileText, ChevronDown, ChevronUp,
  Shield, ArrowUpRight, Search, Zap
} from "lucide-react";

interface Alert {
  id: string;
  title: string;
  severity: "critical" | "high" | "medium" | "low";
  source: string;
  timestamp: string;
  sourceIp: string;
  destIp: string;
  user?: string;
  description: string;
  rawLogs: string[];
  mitreTechnique?: string;
  recommendation: string;
}

interface AlertInvestigatorProps {
  alert: Alert;
  onTriage?: (decision: "escalate" | "false_positive" | "resolved") => void;
}

export const AlertInvestigator = ({ alert, onTriage }: AlertInvestigatorProps) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [triageNotes, setTriageNotes] = useState("");
  const [selectedClassification, setSelectedClassification] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const severityColors = {
    critical: "bg-destructive text-destructive-foreground",
    high: "bg-destructive/80 text-destructive-foreground",
    medium: "bg-warning text-warning-foreground",
    low: "bg-info text-info-foreground"
  };

  const severityBorders = {
    critical: "border-destructive/50",
    high: "border-destructive/30",
    medium: "border-warning/30",
    low: "border-info/30"
  };

  return (
    <div className={cn(
      "rounded-xl border bg-card overflow-hidden",
      severityBorders[alert.severity]
    )}>
      {/* Alert Header */}
      <div className="p-4 border-b border-border/50">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className={cn(
              "p-2 rounded-lg",
              alert.severity === "critical" || alert.severity === "high" 
                ? "bg-destructive/20" 
                : alert.severity === "medium" 
                ? "bg-warning/20" 
                : "bg-info/20"
            )}>
              <AlertTriangle className={cn(
                "w-5 h-5",
                alert.severity === "critical" || alert.severity === "high" 
                  ? "text-destructive" 
                  : alert.severity === "medium" 
                  ? "text-warning" 
                  : "text-info"
              )} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={cn(
                  "px-2 py-0.5 rounded text-xs font-medium uppercase",
                  severityColors[alert.severity]
                )}>
                  {alert.severity}
                </span>
                <span className="text-xs text-muted-foreground font-mono">{alert.id}</span>
              </div>
              <h3 className="font-display font-semibold text-lg">{alert.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            {alert.timestamp}
          </div>
        </div>
      </div>

      {/* Alert Details Grid */}
      <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-4 border-b border-border/50 bg-secondary/20">
        <DetailItem icon={Globe} label="Source IP" value={alert.sourceIp} />
        <DetailItem icon={Monitor} label="Dest IP" value={alert.destIp} />
        <DetailItem icon={User} label="User" value={alert.user || "Unknown"} />
        <DetailItem icon={Shield} label="Source" value={alert.source} />
      </div>

      {/* MITRE ATT&CK */}
      {alert.mitreTechnique && (
        <div className="px-4 py-3 border-b border-border/50 flex items-center gap-3">
          <div className="px-3 py-1 rounded bg-primary/10 text-primary text-sm font-medium">
            MITRE ATT&CK
          </div>
          <span className="text-sm font-mono">{alert.mitreTechnique}</span>
          <button type="button" className="text-primary hover:text-primary/80 text-sm flex items-center gap-1">
            View in Navigator <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Expandable Sections */}
      <div className="divide-y divide-border/50">
        {/* Raw Logs */}
        <CollapsibleSection
          title="Raw Log Entries"
          icon={FileText}
          count={alert.rawLogs.length}
          expanded={expanded.logs}
          onToggle={() => toggleSection("logs")}
        >
          <div className="bg-background/50 rounded-lg p-4 font-mono text-xs space-y-2 max-h-48 overflow-y-auto">
            {alert.rawLogs.map((log, index) => (
              <div key={index} className="text-muted-foreground">
                <span className="text-primary">[{index + 1}]</span> {log}
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* Investigation Tools */}
        <CollapsibleSection
          title="Investigation Tools"
          icon={Search}
          expanded={expanded.tools}
          onToggle={() => toggleSection("tools")}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <ToolButton label="IP Lookup" icon={Globe} />
            <ToolButton label="User History" icon={User} />
            <ToolButton label="Similar Alerts" icon={AlertTriangle} />
            <ToolButton label="AI Assist" icon={Zap} />
          </div>
        </CollapsibleSection>

        {/* Recommendation */}
        <div className="p-4 bg-primary/5">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Zap className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h4 className="text-sm font-medium mb-1">AI Recommendation</h4>
              <p className="text-sm text-muted-foreground">{alert.recommendation}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Triage Section */}
      <div className="p-4 border-t border-border/50 bg-card">
        <h4 className="font-display font-semibold mb-4">Triage Decision</h4>
        
        {/* Classification Options */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <ClassificationButton
            label="True Positive"
            description="Confirmed security incident"
            selected={selectedClassification === "true_positive"}
            onClick={() => setSelectedClassification("true_positive")}
            color="destructive"
          />
          <ClassificationButton
            label="False Positive"
            description="Benign activity"
            selected={selectedClassification === "false_positive"}
            onClick={() => setSelectedClassification("false_positive")}
            color="success"
          />
          <ClassificationButton
            label="Needs Review"
            description="Escalate to L2"
            selected={selectedClassification === "needs_review"}
            onClick={() => setSelectedClassification("needs_review")}
            color="warning"
          />
        </div>

        {/* Notes */}
        <div className="mb-4">
          <label className="text-sm font-medium mb-2 block">Triage Notes</label>
          <textarea
            value={triageNotes}
            onChange={(e) => setTriageNotes(e.target.value)}
            placeholder="Document your analysis and reasoning..."
            className="w-full h-24 px-3 py-2 rounded-lg bg-background border border-border/50 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <Button variant="outline" className="border-destructive/30 text-destructive">
            <XCircle className="w-4 h-4 mr-2" />
            Close Alert
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onTriage?.("escalate")}>
              <ArrowUpRight className="w-4 h-4 mr-2" />
              Escalate
            </Button>
            <Button 
              className="bg-primary" 
              disabled={!selectedClassification}
              onClick={() => onTriage?.(selectedClassification === "false_positive" ? "false_positive" : "resolved")}
            >
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Submit Triage
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const DetailItem = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="flex items-center gap-2">
    <Icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
    <div>
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-sm font-mono">{value}</div>
    </div>
  </div>
);

const CollapsibleSection = ({ 
  title, 
  icon: Icon, 
  count, 
  expanded, 
  onToggle, 
  children 
}: { 
  title: string; 
  icon: any; 
  count?: number; 
  expanded?: boolean; 
  onToggle: () => void; 
  children: React.ReactNode;
}) => (
  <div>
    <button
      onClick={onToggle}
      className="w-full px-4 py-3 flex items-center justify-between hover:bg-secondary/30 transition-colors"
    >
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm font-medium">{title}</span>
        {count !== undefined && (
          <span className="px-2 py-0.5 rounded-full bg-secondary text-xs">{count}</span>
        )}
      </div>
      {expanded ? (
        <ChevronUp className="w-4 h-4 text-muted-foreground" />
      ) : (
        <ChevronDown className="w-4 h-4 text-muted-foreground" />
      )}
    </button>
    {expanded && (
      <div className="px-4 pb-4">
        {children}
      </div>
    )}
  </div>
);

const ToolButton = ({ label, icon: Icon }: { label: string; icon: any }) => (
  <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50 hover:bg-secondary text-sm transition-colors">
    <Icon className="w-4 h-4 text-primary" />
    {label}
  </button>
);

const ClassificationButton = ({ 
  label, 
  description, 
  selected, 
  onClick, 
  color 
}: { 
  label: string; 
  description: string; 
  selected: boolean; 
  onClick: () => void; 
  color: "destructive" | "success" | "warning";
}) => {
  const colors = {
    destructive: selected ? "border-destructive bg-destructive/10" : "border-border/50",
    success: selected ? "border-success bg-success/10" : "border-border/50",
    warning: selected ? "border-warning bg-warning/10" : "border-border/50"
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "p-3 rounded-lg border text-left transition-all",
        colors[color],
        "hover:bg-secondary/30"
      )}
    >
      <div className="text-sm font-medium">{label}</div>
      <div className="text-xs text-muted-foreground">{description}</div>
    </button>
  );
};

// Example alert for testing
export const exampleAlert: Alert = {
  id: "ALT-2024-1247",
  title: "Suspicious PowerShell Execution",
  severity: "high",
  source: "EDR-001",
  timestamp: "2024-01-15 14:32:41",
  sourceIp: "10.0.1.45",
  destIp: "203.0.113.50",
  user: "j.kumar@company.com",
  description: "PowerShell process spawned with encoded command, attempting outbound connection to unknown IP.",
  rawLogs: [
    "2024-01-15 14:32:38 | EventID 4688 | powershell.exe -enc VwByAGkAdABlAC0...",
    "2024-01-15 14:32:39 | EventID 3 | Network connection to 203.0.113.50:443",
    "2024-01-15 14:32:40 | EventID 1 | Process created: cmd.exe /c whoami",
    "2024-01-15 14:32:41 | EventID 4624 | Logon Type 10 from 192.168.1.100"
  ],
  mitreTechnique: "T1059.001 - PowerShell",
  recommendation: "This alert shows indicators consistent with initial access or execution phase. The encoded PowerShell command and outbound connection warrant immediate investigation. Recommend checking user's recent login history and endpoint for additional IOCs."
};
