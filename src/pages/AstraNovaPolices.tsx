// ============================================================================
// AstraNova Policy Documents — Interactive Simulation Page
// Users must read & acknowledge each policy (AUP, SOP, SLA, UAP)
// ============================================================================

import { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AstraNovaVisitorGate, AstraNovaAccessTimer } from "@/components/astranova/AstraNovaVisitorGate";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  allPolicies,
  type PolicyDocument,
  type SOPStep,
} from "@/data/astranovaPolicies";
import {
  FileText, Shield, Clock, Activity, CheckCircle2,
  ChevronDown, ChevronRight, AlertTriangle, Building2,
  ArrowLeft, BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const POLICY_ICONS: Record<string, React.ElementType> = {
  "aup-001": Shield,
  "sop-001": BookOpen,
  "sla-001": Clock,
  "uap-001": Activity,
};

const POLICY_COLORS: Record<string, string> = {
  "aup-001": "text-red-400",
  "sop-001": "text-cyan-400",
  "sla-001": "text-amber-400",
  "uap-001": "text-emerald-400",
};

const FIVEW1H_LABELS = [
  { key: "what", label: "WHAT", icon: "📋", color: "border-blue-500/40 bg-blue-500/5" },
  { key: "why", label: "WHY", icon: "🎯", color: "border-amber-500/40 bg-amber-500/5" },
  { key: "who", label: "WHO", icon: "👤", color: "border-emerald-500/40 bg-emerald-500/5" },
  { key: "when", label: "WHEN", icon: "⏰", color: "border-purple-500/40 bg-purple-500/5" },
  { key: "where", label: "WHERE", icon: "📍", color: "border-red-500/40 bg-red-500/5" },
  { key: "how", label: "HOW", icon: "⚙️", color: "border-cyan-500/40 bg-cyan-500/5" },
];

// ─── 5W1H Block Renderer ───
function FiveW1HBlock({ data }: { data: SOPStep["fiveW1H"] }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-3">
      {FIVEW1H_LABELS.map(({ key, label, icon, color }) => {
        const content = data[key as keyof typeof data];
        const isOpen = expanded === key;
        return (
          <button
            key={key}
            onClick={() => setExpanded(isOpen ? null : key)}
            className={cn(
              "text-left p-3 rounded-xl border transition-all",
              color,
              isOpen && "col-span-1 md:col-span-2 lg:col-span-3"
            )}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm">{icon}</span>
              <span className="text-xs font-bold tracking-wider">{label}</span>
              {isOpen ? (
                <ChevronDown className="w-3.5 h-3.5 ml-auto text-muted-foreground" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 ml-auto text-muted-foreground" />
              )}
            </div>
            <p className={cn("text-xs text-muted-foreground leading-relaxed", !isOpen && "line-clamp-2")}>
              {content}
            </p>
          </button>
        );
      })}
    </div>
  );
}

// ─── SOP Step Renderer ───
function SOPStepCard({ step }: { step: SOPStep }) {
  const [open, setOpen] = useState(false);

  return (
    <Card className="border-border/40 bg-card/60 backdrop-blur-sm">
      <CardHeader
        className="cursor-pointer py-4 px-5"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
            {step.stepNumber}
          </div>
          <div className="flex-1 min-w-0">
            <CardTitle className="text-sm font-semibold">{step.title}</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
          </div>
          {open ? (
            <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
          ) : (
            <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
          )}
        </div>
      </CardHeader>

      {open && (
        <CardContent className="pt-0 px-5 pb-5 space-y-4">
          {/* 5W1H Framework */}
          <div>
            <h4 className="text-xs font-bold text-primary tracking-wider mb-1">5W1H ANALYSIS</h4>
            <FiveW1HBlock data={step.fiveW1H} />
          </div>

          {/* Tools */}
          {step.tools && (
            <div>
              <h4 className="text-xs font-bold text-muted-foreground tracking-wider mb-2">TOOLS REQUIRED</h4>
              <div className="flex flex-wrap gap-1.5">
                {step.tools.map((tool) => (
                  <Badge key={tool} variant="outline" className="text-[10px] border-primary/30 text-primary/80">
                    {tool}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Expected Outcome */}
          <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
            <h4 className="text-xs font-bold text-emerald-400 mb-1">✓ EXPECTED OUTCOME</h4>
            <p className="text-xs text-muted-foreground">{step.expectedOutcome}</p>
          </div>

          {/* Escalation Trigger */}
          {step.escalationTrigger && (
            <div className="p-3 rounded-lg bg-red-500/5 border border-red-500/20">
              <h4 className="text-xs font-bold text-red-400 flex items-center gap-1.5 mb-1">
                <AlertTriangle className="w-3.5 h-3.5" /> ESCALATION TRIGGER
              </h4>
              <p className="text-xs text-muted-foreground">{step.escalationTrigger}</p>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}

// ─── Policy Section Renderer ───
function PolicySectionRenderer({ section }: { section: PolicyDocument["sections"][0] }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-bold mb-2">{section.title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-line">{section.content}</p>
      {section.subsections?.map((sub, i) => (
        <div key={i} className="ml-4 mt-3 pl-3 border-l-2 border-border/30">
          <h4 className="text-xs font-semibold mb-1">{sub.title}</h4>
          <p className="text-[11px] text-muted-foreground leading-relaxed whitespace-pre-line">{sub.content}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Policy Document Viewer ───
function PolicyViewer({
  policy,
  acknowledged,
  onAcknowledge,
}: {
  policy: PolicyDocument;
  acknowledged: boolean;
  onAcknowledge: () => void;
}) {
  const [hasRead, setHasRead] = useState(false);
  const Icon = POLICY_ICONS[policy.id] || FileText;
  const iconColor = POLICY_COLORS[policy.id] || "text-primary";

  return (
    <div className="space-y-6">
      {/* Document Header */}
      <div className="bg-card/60 backdrop-blur-sm border border-border/40 rounded-2xl p-5">
        <div className="flex items-start gap-3 mb-4">
          <div className={cn("p-2.5 rounded-xl bg-card border border-border/30", iconColor)}>
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h2 className="font-display text-lg font-bold">{policy.title}</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Document Code: {policy.code}</p>
          </div>
          {acknowledged && (
            <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-[10px] gap-1">
              <CheckCircle2 className="w-3 h-3" /> Acknowledged
            </Badge>
          )}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-[10px]">
          {[
            { label: "Version", value: policy.version },
            { label: "Effective", value: policy.effectiveDate },
            { label: "Next Review", value: policy.reviewDate },
            { label: "Classification", value: policy.classification },
          ].map((item) => (
            <div key={item.label} className="px-3 py-2 rounded-lg bg-secondary/20 border border-border/20">
              <span className="text-muted-foreground/60 block">{item.label}</span>
              <span className="font-semibold">{item.value}</span>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-muted-foreground mt-3">
          Approved by: <span className="font-medium text-foreground">{policy.approvedBy}</span>
          &nbsp;·&nbsp;{policy.department}
        </p>
      </div>

      {/* Policy Content */}
      <div className="bg-card/40 border border-border/30 rounded-2xl p-5">
        {policy.sections.map((section) => (
          <PolicySectionRenderer key={section.id} section={section} />
        ))}

        {/* SOP Steps (5W1H) */}
        {policy.sopSteps && (
          <div className="mt-6 space-y-3">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              Operational Procedures (5W1H Framework)
            </h3>
            {policy.sopSteps.map((step) => (
              <SOPStepCard key={step.stepNumber} step={step} />
            ))}
          </div>
        )}
      </div>

      {/* Acknowledgment */}
      {!acknowledged && (
        <div className="bg-card/60 border border-border/40 rounded-2xl p-5">
          <div className="flex items-start gap-3">
            <Checkbox
              id={`ack-${policy.id}`}
              checked={hasRead}
              onCheckedChange={(v) => setHasRead(!!v)}
            />
            <label htmlFor={`ack-${policy.id}`} className="text-xs text-muted-foreground leading-relaxed cursor-pointer">
              I, the undersigned user, confirm that I have read, understood, and agree to comply with the{" "}
              <span className="font-semibold text-foreground">{policy.title}</span> (Version {policy.version}).
              I understand that violation of this policy may result in disciplinary action including termination.
            </label>
          </div>
          <Button
            size="sm"
            className="mt-4"
            disabled={!hasRead}
            onClick={onAcknowledge}
          >
            <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
            Acknowledge Policy
          </Button>
        </div>
      )}
    </div>
  );
}

// ─── Main Page ───
export default function AstraNovaPolices() {
  const [hasAccess, setHasAccess] = useState(false);
  const handleAccessGranted = useCallback(() => setHasAccess(true), []);
  const [acknowledged, setAcknowledged] = useState<Record<string, boolean>>(() => {
    try {
      const stored = localStorage.getItem("astranova_policy_ack");
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  const handleAcknowledge = (policyId: string) => {
    const updated = { ...acknowledged, [policyId]: true };
    setAcknowledged(updated);
    localStorage.setItem("astranova_policy_ack", JSON.stringify(updated));
    toast.success("Policy acknowledged and logged.");
  };

  const totalAcked = Object.values(acknowledged).filter(Boolean).length;

  if (!hasAccess) {
    return <AstraNovaVisitorGate onAccessGranted={handleAccessGranted} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <AstraNovaAccessTimer />
      <main className="pt-20 pb-16 max-w-5xl mx-auto px-4 md:px-6">
        {/* Back + Title */}
        <div className="flex items-center gap-3 mb-6">
          <Link to="/astranova" className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" />
              <h1 className="font-display text-xl md:text-2xl font-bold">Enterprise Policy Documents</h1>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              AstraNova Industries — Governance, Security & Compliance
            </p>
          </div>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-3 mb-6 px-4 py-3 rounded-xl bg-card/50 border border-border/30">
          <FileText className="w-4 h-4 text-primary" />
          <span className="text-xs text-muted-foreground">Policy Acknowledgment:</span>
          <span className="text-xs font-bold">{totalAcked} / {allPolicies.length}</span>
          <div className="flex-1 h-1.5 bg-secondary/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${(totalAcked / allPolicies.length) * 100}%` }}
            />
          </div>
          {totalAcked === allPolicies.length && (
            <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-[10px]">
              All Policies Acknowledged ✓
            </Badge>
          )}
        </div>

        {/* Tabs */}
        <Tabs defaultValue={allPolicies[0].id} className="w-full">
          <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-card/50 p-1.5 rounded-xl border border-border/30">
            {allPolicies.map((policy) => {
              const Icon = POLICY_ICONS[policy.id] || FileText;
              const isAcked = acknowledged[policy.id];
              return (
                <TabsTrigger
                  key={policy.id}
                  value={policy.id}
                  className="flex-1 min-w-[120px] text-xs gap-1.5 py-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">
                    {policy.id === "aup-001" ? "AUP" : policy.id === "sop-001" ? "SOP" : policy.id === "sla-001" ? "SLA" : "UAP"}
                  </span>
                  <span className="sm:hidden">
                    {policy.id === "aup-001" ? "AUP" : policy.id === "sop-001" ? "SOP" : policy.id === "sla-001" ? "SLA" : "UAP"}
                  </span>
                  {isAcked && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {allPolicies.map((policy) => (
            <TabsContent key={policy.id} value={policy.id} className="mt-4">
              <PolicyViewer
                policy={policy}
                acknowledged={!!acknowledged[policy.id]}
                onAcknowledge={() => handleAcknowledge(policy.id)}
              />
            </TabsContent>
          ))}
        </Tabs>

        {/* IP Notice */}
        <div className="mt-8 text-center text-[9px] text-muted-foreground/40">
          © ShadowXLab – Proprietary SOC Training Material. Unauthorized reproduction or distribution is prohibited.
          <br />
          SHADOWXLAB® Enterprise Cybersecurity Skill Simulator Designed & Orchestrated by Naveen Kumar Yadav Loya
        </div>
      </main>
      <Footer />
    </div>
  );
}
