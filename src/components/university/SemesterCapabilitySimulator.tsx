import { useState, useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  SEMESTER_REGISTRY, CAPABILITY_UNITS, CYBERSECURITY_ROLES,
  SUBJECT_CAPABILITY_MATRIX, TRANSFORMATION_PATHS, LEGAL_ROLES,
  SECTOR_REGULATIONS, calculateCapabilities, calculateRoleReadiness,
} from "@/data/semesterSimulatorData";
import {
  GraduationCap, Users, Globe, ArrowRight, Scale, Briefcase,
  FileText, Shield, TrendingUp, BookOpen, AlertTriangle, ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function SemesterCapabilitySimulator() {
  const [semester, setSemester] = useState(1);
  const [rqiFactors, setRqiFactors] = useState({ learning: 1, practice: 1, understanding: 1, implementation: 1 });

  const rqiMultiplier = rqiFactors.learning * rqiFactors.practice * rqiFactors.understanding * rqiFactors.implementation;
  const capabilities = useMemo(() => calculateCapabilities(semester), [semester]);
  const semData = SEMESTER_REGISTRY[semester];

  const activeCaps = Object.entries(capabilities).filter(([, v]) => v > 0);
  const eligibleRoles = Object.values(CYBERSECURITY_ROLES).filter(r => semester >= r.minSemester);

  return (
    <section className="max-w-6xl mx-auto px-4 mt-10 mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="font-display text-xl font-bold">Semester-Driven Capability Assurance Simulator</h2>
          <p className="text-xs text-muted-foreground">Academic · Enterprise · Legal · GRC · Hiring · Audit Grade Framework</p>
        </div>
      </div>

      <Tabs defaultValue="student" className="w-full">
        <TabsList className="grid grid-cols-7 w-full text-[10px] md:text-xs h-auto">
          {[
            { v: "student", icon: GraduationCap, l: "Student" },
            { v: "faculty", icon: Users, l: "Faculty" },
            { v: "domains", icon: Globe, l: "Domains" },
            { v: "transformation", icon: ArrowRight, l: "IT→Cyber" },
            { v: "legal", icon: Scale, l: "Cyber Law" },
            { v: "hiring", icon: Briefcase, l: "Hiring" },
            { v: "disclaimers", icon: FileText, l: "Legal" },
          ].map(t => (
            <TabsTrigger key={t.v} value={t.v} className="flex items-center gap-1 py-2 px-1">
              <t.icon className="w-3 h-3 hidden md:block" />
              <span>{t.l}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {/* ═══════ STUDENT DASHBOARD ═══════ */}
        <TabsContent value="student" className="mt-4 space-y-5">
          {/* Semester Selector */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <label className="text-sm font-semibold block mb-2">Select Current Semester:</label>
              <Select value={String(semester)} onValueChange={v => setSemester(Number(v))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(SEMESTER_REGISTRY).map(([num, info]) => (
                    <SelectItem key={num} value={num}>
                      Semester {num} — {info.stage} Stage
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* RQI Panel */}
          <Card className="border-primary/30 bg-gradient-to-br from-primary/10 to-primary/5">
            <CardContent className="p-4 space-y-3">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                Readiness Qualification Index (RQI)
              </h3>
              <p className="text-[11px] text-muted-foreground">
                Earned readiness requires demonstration across all four factors. RQI = Learning × Practice × Understanding × Implementation
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {(["learning", "practice", "understanding", "implementation"] as const).map(f => (
                  <div key={f} className="space-y-1">
                    <label className="text-[10px] uppercase text-muted-foreground font-medium">{f}</label>
                    <Select value={String(rqiFactors[f])} onValueChange={v => setRqiFactors(prev => ({ ...prev, [f]: Number(v) }))}>
                      <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Not Demonstrated (0)</SelectItem>
                        <SelectItem value="0.5">Partial (0.5)</SelectItem>
                        <SelectItem value="1">Demonstrated (1)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </div>
              <div className="text-center py-2 px-4 rounded-lg bg-background/50 border border-border/30">
                <span className="text-sm font-bold">
                  Current RQI Multiplier: {rqiMultiplier.toFixed(2)}
                  {rqiMultiplier === 1 ? " (Full Readiness)" : rqiMultiplier >= 0.5 ? " (Partial)" : " (Insufficient)"}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Traceability Chain */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <h3 className="text-sm font-bold mb-3">Causal Traceability Chain</h3>
              <div className="flex flex-col md:flex-row items-stretch gap-2">
                {[
                  { label: "Semester", value: `Semester ${semester} — ${semData.stage}` },
                  { label: "Subjects", value: semData.subjects.join(", ") },
                  { label: "Capabilities", value: activeCaps.length > 0 ? activeCaps.map(([k]) => CAPABILITY_UNITS[k].name).join(", ") : "None yet" },
                  { label: "Eligible Roles", value: eligibleRoles.length > 0 ? eligibleRoles.map(r => r.name).join(", ") : "None yet" },
                ].map((step, i) => (
                  <div key={i} className="flex-1 flex items-center gap-2">
                    <div className="flex-1 p-3 rounded-lg border border-primary/20 bg-card/50">
                      <p className="text-[10px] font-bold text-primary uppercase">{step.label}</p>
                      <p className="text-[11px] text-muted-foreground mt-1 line-clamp-3">{step.value}</p>
                    </div>
                    {i < 3 && <ChevronRight className="w-4 h-4 text-primary/40 hidden md:block shrink-0" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Capability Grid */}
          <div>
            <h3 className="text-sm font-bold mb-3">Cybersecurity Capability Units</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {Object.entries(CAPABILITY_UNITS).map(([key, cap]) => {
                const level = capabilities[key] || 0;
                const pct = Math.round(level * 100);
                const contributors: string[] = [];
                for (let s = 1; s <= semester; s++) {
                  SEMESTER_REGISTRY[s].subjects.forEach(subj => {
                    if (SUBJECT_CAPABILITY_MATRIX[subj]?.[key] && !contributors.includes(subj)) {
                      contributors.push(subj);
                    }
                  });
                }
                return (
                  <Card key={key} className="border-border/40 hover:shadow-md transition-shadow">
                    <CardContent className="p-3">
                      <h4 className="text-xs font-bold text-primary mb-1">{cap.name}</h4>
                      <p className="text-[10px] text-muted-foreground mb-2">{cap.description}</p>
                      <Progress value={pct} className="h-1.5 mb-1" />
                      <p className="text-[10px] font-medium mb-2">Capability: {pct}%</p>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {cap.frameworks.map(f => (
                          <Badge key={f} variant="secondary" className="text-[8px] px-1.5 py-0">{f}</Badge>
                        ))}
                      </div>
                      {contributors.length > 0 && (
                        <p className="text-[9px] text-muted-foreground border-t border-border/20 pt-1 mt-1">
                          <span className="font-semibold">Contributing:</span> {contributors.join(", ")}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Role Readiness */}
          <div>
            <h3 className="text-sm font-bold mb-2">Role Readiness Matrix</h3>
            <div className="p-3 rounded-lg bg-accent/30 border border-accent/20 mb-3">
              <p className="text-[11px] text-muted-foreground">
                <strong>Reading the Matrix:</strong> Potential Readiness = curriculum accumulation. Actual = Potential × RQI. Roles are gated by minimum semester.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Object.values(CYBERSECURITY_ROLES).map(role => {
                const readiness = calculateRoleReadiness(role, capabilities, semester, rqiMultiplier);
                const statusColor = readiness.status === "eligible" ? "border-emerald-500/50 bg-emerald-500/5" :
                  readiness.status === "supervised" ? "border-amber-500/50 bg-amber-500/5" : "border-destructive/30 bg-destructive/5 opacity-60";
                const badgeVariant = readiness.status === "eligible" ? "default" : readiness.status === "supervised" ? "secondary" : "destructive";
                const badgeText = readiness.status === "eligible" ? "ELIGIBLE" : readiness.status === "supervised" ? "SUPERVISED" : "NOT ELIGIBLE";
                return (
                  <Card key={role.name} className={cn("border", statusColor)}>
                    <CardContent className="p-3 relative">
                      <Badge variant={badgeVariant} className="absolute top-2 right-2 text-[8px]">{badgeText}</Badge>
                      <h4 className="text-xs font-bold pr-20">{role.name}</h4>
                      <p className="text-[10px] text-muted-foreground mt-1">
                        <strong>Category:</strong> {role.category} · <strong>Min Sem:</strong> {role.minSemester}
                      </p>
                      <p className="text-[10px] text-muted-foreground">{role.description}</p>
                      <div className="flex gap-4 mt-2 py-2 px-3 rounded-md bg-background/50">
                        {[
                          { l: "Potential", v: `${readiness.potential.toFixed(0)}%` },
                          { l: "Actual (×RQI)", v: `${readiness.actual.toFixed(0)}%` },
                          { l: "RQI", v: rqiMultiplier.toFixed(2) },
                        ].map(m => (
                          <div key={m.l} className="text-center">
                            <p className="text-[8px] uppercase text-muted-foreground">{m.l}</p>
                            <p className="text-sm font-bold">{m.v}</p>
                          </div>
                        ))}
                      </div>
                      <p className="text-[9px] text-muted-foreground mt-2">
                        <strong>Frameworks:</strong> {role.frameworks.join(", ")}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </TabsContent>

        {/* ═══════ FACULTY ENABLEMENT ═══════ */}
        <TabsContent value="faculty" className="mt-4 space-y-4">
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <h3 className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mb-2">Faculty Role in Cybersecurity Education</h3>
            <ul className="text-[11px] text-muted-foreground space-y-1 list-disc list-inside">
              <li>Curriculum delivery aligned with industry frameworks (NIST, ISO, CIS)</li>
              <li>Facilitation of simulation-based, legal implementation exercises</li>
              <li>Guidance on ethical boundaries and legal compliance (IT Act 2000, DPDP Act 2023)</li>
              <li>Outcome-based learning assessment across Learning, Practice, Understanding, Implementation</li>
            </ul>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[11px] border-collapse">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="p-2 text-left font-semibold">Awareness Dimension</th>
                  <th className="p-2 text-left font-semibold">Recommended Resources</th>
                  <th className="p-2 text-left font-semibold">Impact on Student Guidance</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { dim: "Framework Familiarity (NIST CSF 2.0, ISO 27001, CIS v8)", res: "NIST Learning Portal, ISO/IEC 27001, CIS Resources", impact: "Contextualize syllabus with industry standards" },
                  { dim: "Indian Cyber Law Awareness (IT Act, DPDP Act, CERT-In)", res: "MeitY Resources, CERT-In Guidelines, Legal Materials", impact: "Guidance on legal boundaries and compliance" },
                  { dim: "Simulation Lab Confidence (Virtual labs, CTF, case studies)", res: "HackTheBox Academy, TryHackMe, MITRE ATT&CK", impact: "Facilitation of hands-on, legal implementation" },
                  { dim: "Outcome-Based Assessment (L/P/U/I dimensions)", res: "Bloom's Taxonomy, OBE Frameworks, Rubric Design", impact: "Accurate RQI factor assessment" },
                  { dim: "Industry-Academia Bridge (Threats, hiring expectations)", res: "Industry Reports, Conference Proceedings, Advisory Boards", impact: "Career counseling and realistic expectation setting" },
                ].map((r, i) => (
                  <tr key={i} className="border-b border-border/20 hover:bg-muted/30">
                    <td className="p-2 font-medium">{r.dim}</td>
                    <td className="p-2 text-muted-foreground">{r.res}</td>
                    <td className="p-2 text-muted-foreground">{r.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-sm font-bold mt-4">Subject-to-Capability Mapping</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-[11px] border-collapse">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="p-2 text-left font-semibold">Semester</th>
                  <th className="p-2 text-left font-semibold">Subject</th>
                  <th className="p-2 text-left font-semibold">Capability Contributions</th>
                  <th className="p-2 text-left font-semibold">Weights</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(SEMESTER_REGISTRY).flatMap(([sem, info]) =>
                  info.subjects.map((subj, idx) => {
                    const contributions = SUBJECT_CAPABILITY_MATRIX[subj] || {};
                    const capNames = Object.keys(contributions).map(k => CAPABILITY_UNITS[k]?.name || k);
                    const weights = Object.values(contributions).map(w => `${Math.round(w * 100)}%`);
                    return (
                      <tr key={`${sem}-${idx}`} className="border-b border-border/20 hover:bg-muted/30">
                        {idx === 0 && (
                          <td className="p-2 font-bold" rowSpan={info.subjects.length}>Sem {sem}</td>
                        )}
                        <td className="p-2">{subj}</td>
                        <td className="p-2 text-muted-foreground">{capNames.length > 0 ? capNames.join(", ") : "—"}</td>
                        <td className="p-2 text-muted-foreground">{weights.length > 0 ? weights.join(", ") : "—"}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* ═══════ CYBERSECURITY DOMAINS ═══════ */}
        <TabsContent value="domains" className="mt-4 space-y-3">
          <div className="p-3 rounded-lg bg-accent/30 border border-accent/20 mb-2">
            <p className="text-[11px] text-muted-foreground">
              <strong>Comprehensive Domain Coverage:</strong> All recognized cybersecurity domains with framework alignment, legal relevance, and semester applicability.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Object.entries(CAPABILITY_UNITS).map(([key, cap]) => (
              <Card key={key} className="border-border/40">
                <CardContent className="p-3">
                  <h4 className="text-xs font-bold text-primary">{cap.name}</h4>
                  <p className="text-[10px] text-muted-foreground mt-1">{cap.description}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {cap.frameworks.map(f => (
                      <Badge key={f} variant="secondary" className="text-[8px] px-1.5 py-0">{f}</Badge>
                    ))}
                  </div>
                  <p className="text-[9px] text-muted-foreground mt-2">
                    <strong>Legal Relevance:</strong>{" "}
                    {key.includes("Forensics") || key.includes("Privacy") || key.includes("Governance")
                      ? "High — Direct compliance & legal implications"
                      : "Moderate — Indirect compliance support"}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ═══════ IT → CYBER TRANSFORMATION ═══════ */}
        <TabsContent value="transformation" className="mt-4 space-y-3">
          <div className="p-3 rounded-lg bg-accent/30 border border-accent/20">
            <p className="text-[11px] text-muted-foreground">
              <strong>Career Evolution Model:</strong> Traditional IT roles evolving into cybersecurity specializations with corresponding skill shifts, legal responsibilities, and hiring viability.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[11px] border-collapse">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="p-2 text-left font-semibold">Source IT Role</th>
                  <th className="p-2 text-left font-semibold">Target Cyber Role</th>
                  <th className="p-2 text-left font-semibold">Critical Skill Shifts</th>
                  <th className="p-2 text-left font-semibold">New Legal Responsibilities</th>
                  <th className="p-2 text-left font-semibold">Min Sem</th>
                </tr>
              </thead>
              <tbody>
                {TRANSFORMATION_PATHS.map((p, i) => (
                  <tr key={i} className="border-b border-border/20 hover:bg-muted/30">
                    <td className="p-2 font-medium">{p.sourceRole}</td>
                    <td className="p-2 font-medium text-primary">{p.targetRole}</td>
                    <td className="p-2 text-muted-foreground">{p.skillShifts}</td>
                    <td className="p-2 text-muted-foreground">{p.legalResponsibilities}</td>
                    <td className="p-2 text-center">{p.minSemester}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* ═══════ CYBER LAW & COMPLIANCE ═══════ */}
        <TabsContent value="legal" className="mt-4 space-y-4">
          {/* Indian Cyber Law */}
          <Card className="border-destructive/30 bg-destructive/5">
            <CardContent className="p-4">
              <h3 className="text-sm font-bold text-destructive mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Critical Legal Framework — India
              </h3>
              <div className="space-y-3 text-[11px]">
                <div>
                  <p className="font-bold">Information Technology Act, 2000 (Amended 2008)</p>
                  <ul className="list-disc list-inside text-muted-foreground mt-1 space-y-0.5">
                    <li><strong>Section 43:</strong> Unauthorized access, data damage — Civil liability up to ₹5 crore</li>
                    <li><strong>Section 66:</strong> Computer-related offences — Imprisonment up to 3 years and/or fine</li>
                    <li><strong>Section 66C-F:</strong> Identity theft, cheating, privacy violation, cyber terrorism</li>
                    <li><strong>Section 70B:</strong> CERT-In powers</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold">Digital Personal Data Protection Act, 2023</p>
                  <ul className="list-disc list-inside text-muted-foreground mt-1 space-y-0.5">
                    <li>Consent-based data processing for lawful purposes</li>
                    <li>Data Principal rights: access, correction, erasure, grievance redressal</li>
                    <li>Penalties up to ₹250 crore for non-compliance</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold">CERT-In Directions 2022</p>
                  <ul className="list-disc list-inside text-muted-foreground mt-1 space-y-0.5">
                    <li>Mandatory 6-hour cybersecurity incident reporting</li>
                    <li>Log retention: 180 days for service providers</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Incident Flow */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <h3 className="text-sm font-bold mb-3">Incident → Legal → Governance Flow</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {[
                  { n: "1", t: "Threat Detection", d: "SOC monitoring, SIEM alerts" },
                  { n: "2", t: "Containment", d: "Incident response, isolation" },
                  { n: "3", t: "Evidence Preservation", d: "Chain of custody, Sec 65B" },
                  { n: "4", t: "Legal Qualification", d: "IT Act applicability, jurisdiction" },
                  { n: "5", t: "Regulator Notification", d: "CERT-In 6-hr reporting" },
                  { n: "6", t: "Recovery & Audit", d: "Business continuity, root cause" },
                ].map(s => (
                  <div key={s.n} className="p-3 rounded-lg border border-primary/20 bg-card/50">
                    <p className="text-[10px] font-bold text-primary">{s.n}. {s.t}</p>
                    <p className="text-[9px] text-muted-foreground mt-1">{s.d}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Legal Roles */}
          <div className="overflow-x-auto">
            <h3 className="text-sm font-bold mb-2">Legal & Governance Cyber Roles</h3>
            <table className="w-full text-[11px] border-collapse">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="p-2 text-left font-semibold">Role</th>
                  <th className="p-2 text-left font-semibold">Responsibilities</th>
                  <th className="p-2 text-left font-semibold">Framework</th>
                  <th className="p-2 text-left font-semibold">Min Sem</th>
                </tr>
              </thead>
              <tbody>
                {LEGAL_ROLES.map((r, i) => (
                  <tr key={i} className="border-b border-border/20 hover:bg-muted/30">
                    <td className="p-2 font-medium">{r.role}</td>
                    <td className="p-2 text-muted-foreground">{r.responsibilities}</td>
                    <td className="p-2 text-muted-foreground">{r.framework}</td>
                    <td className="p-2 text-center">{r.minSemester}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Sector Regulations */}
          <div className="overflow-x-auto">
            <h3 className="text-sm font-bold mb-2">Sector-Specific Regulatory Requirements</h3>
            <table className="w-full text-[11px] border-collapse">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="p-2 text-left font-semibold">Sector</th>
                  <th className="p-2 text-left font-semibold">Regulator</th>
                  <th className="p-2 text-left font-semibold">Key Requirements</th>
                </tr>
              </thead>
              <tbody>
                {SECTOR_REGULATIONS.map((r, i) => (
                  <tr key={i} className="border-b border-border/20 hover:bg-muted/30">
                    <td className="p-2 font-medium">{r.sector}</td>
                    <td className="p-2 text-muted-foreground">{r.regulator}</td>
                    <td className="p-2 text-muted-foreground">{r.requirements}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* ═══════ HIRING & AUDIT ═══════ */}
        <TabsContent value="hiring" className="mt-4 space-y-4">
          <div className="p-3 rounded-lg bg-accent/30 border border-accent/20">
            <p className="text-[11px] text-muted-foreground">
              <strong>For Hiring Managers & Auditors:</strong> Role readiness matrices, hiring risk indicators, and audit confidence levels based on semester progression and demonstrated capabilities.
            </p>
          </div>

          <Card className="border-amber-500/30 bg-amber-500/5">
            <CardContent className="p-4 text-[11px] space-y-2">
              <h3 className="text-sm font-bold text-amber-600 dark:text-amber-400">Hiring Assurance Framework</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li><strong>Low Risk:</strong> Semester ≥ minimum, Readiness ≥ 70%, RQI = 1.0</li>
                <li><strong>Medium Risk:</strong> Semester = minimum, Readiness 50-69%, RQI ≥ 0.5</li>
                <li><strong>High Risk:</strong> Semester &lt; minimum, Readiness &lt; 50%, RQI &lt; 0.5</li>
              </ul>
            </CardContent>
          </Card>

          <div className="overflow-x-auto">
            <table className="w-full text-[11px] border-collapse">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="p-2 text-left font-semibold">Role</th>
                  <th className="p-2 text-left font-semibold">Category</th>
                  <th className="p-2 text-left font-semibold">Min Sem</th>
                  <th className="p-2 text-left font-semibold">Key Capabilities</th>
                  <th className="p-2 text-left font-semibold">Hiring Risk</th>
                  <th className="p-2 text-left font-semibold">Audit Confidence</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(CYBERSECURITY_ROLES).map(role => {
                  const readiness = calculateRoleReadiness(role, capabilities, semester, rqiMultiplier);
                  let hiringRisk = "High", riskColor = "text-destructive";
                  if (readiness.status === "eligible" && readiness.actual >= 70) { hiringRisk = "Low"; riskColor = "text-emerald-500"; }
                  else if (readiness.status === "supervised" || readiness.actual >= 50) { hiringRisk = "Medium"; riskColor = "text-amber-500"; }
                  let auditConf = "Low";
                  if (rqiMultiplier === 1.0 && readiness.actual >= 70) auditConf = "High";
                  else if (rqiMultiplier >= 0.5 && readiness.actual >= 50) auditConf = "Medium";
                  const topCaps = Object.keys(role.requiredCapabilities)
                    .sort((a, b) => role.requiredCapabilities[b] - role.requiredCapabilities[a])
                    .slice(0, 3)
                    .map(c => CAPABILITY_UNITS[c]?.name || c);
                  return (
                    <tr key={role.name} className="border-b border-border/20 hover:bg-muted/30">
                      <td className="p-2 font-medium">{role.name}</td>
                      <td className="p-2 text-muted-foreground">{role.category}</td>
                      <td className="p-2 text-center">{role.minSemester}</td>
                      <td className="p-2 text-muted-foreground">{topCaps.join(", ")}</td>
                      <td className={cn("p-2 font-bold", riskColor)}>{hiringRisk}</td>
                      <td className="p-2">{auditConf}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* ═══════ LEGAL DISCLAIMERS ═══════ */}
        <TabsContent value="disclaimers" className="mt-4 space-y-4">
          {[
            {
              title: "Educational Use & Ethical Boundaries", color: "border-destructive/30 bg-destructive/5", titleColor: "text-destructive",
              items: [
                "All activities described MUST be conducted in authorized, simulation-based, or lab-based environments only.",
                "No real-world exploitation, unauthorized scanning, or penetration testing is required or permitted.",
                "Unauthorized cyber activities are illegal under IT Act 2000 (Sec 43, 66) and similar international laws.",
              ]
            },
            {
              title: "Bug Bounty Participation (Governed)", color: "border-primary/30 bg-primary/5", titleColor: "text-primary",
              items: [
                "Bug bounty participation is optional and contributes max 15% to readiness scores.",
                "Limited to legally authorized platforms (HackerOne, Bugcrowd, synack).",
                "Must be conducted within program scope, rules of engagement, and disclosure timelines.",
              ]
            },
            {
              title: "Intellectual Property & NDA Safety", color: "border-violet-500/30 bg-violet-500/5", titleColor: "text-violet-500",
              items: [
                "This is an independent reference architecture for educational and assurance purposes.",
                "Based exclusively on public standards (NIST, ISO, CIS, OWASP, MITRE) and public laws.",
                "Contains NO employer, client, or proprietary system data.",
              ]
            },
            {
              title: "Data Privacy & Usage", color: "border-emerald-500/30 bg-emerald-500/5", titleColor: "text-emerald-500",
              items: [
                "This simulator operates entirely client-side with no external API calls or data transmission.",
                "No personal data is collected, stored, or transmitted.",
                "Institutions implementing this model must ensure DPDP Act 2023 compliance if collecting student data.",
              ]
            },
          ].map((section, i) => (
            <Card key={i} className={cn("border", section.color)}>
              <CardContent className="p-4">
                <h3 className={cn("text-sm font-bold mb-2", section.titleColor)}>{section.title}</h3>
                <ul className="list-disc list-inside text-[11px] text-muted-foreground space-y-1">
                  {section.items.map((item, j) => <li key={j}>{item}</li>)}
                </ul>
              </CardContent>
            </Card>
          ))}

          <div className="text-center text-[10px] text-muted-foreground border-t border-border/30 pt-4 space-y-1">
            <p className="font-bold">Semester-Driven Cybersecurity Capability Assurance Simulator v1.0.1</p>
            <p>Reference Architecture | Academic · Enterprise · Legal · GRC · Hiring · Audit Grade</p>
            <p>Based on Public Standards (NIST, ISO, CIS, OWASP, MITRE) & Indian Cyber Laws</p>
            <p>Independent Educational Tool — No Proprietary Data</p>
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
