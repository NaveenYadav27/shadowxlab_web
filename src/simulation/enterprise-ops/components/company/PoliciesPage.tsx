import React, { useState, useMemo } from 'react';
import { policies, PolicyDocument } from '@eops/data/companyData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import {
  FileText, Shield, Lock, Building, Users, Briefcase,
  CheckCircle, Clock, AlertTriangle, Eye, ChevronRight, Search,
  BookOpen, Scale, Link2, Gavel, BarChart3, Calendar, UserCheck,
  ExternalLink, Info
} from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  security: <Shield className="w-4 h-4 text-destructive" />,
  it: <FileText className="w-4 h-4 text-info" />,
  compliance: <CheckCircle className="w-4 h-4 text-success" />,
  privacy: <Lock className="w-4 h-4 text-warning" />,
  hr: <Users className="w-4 h-4 text-primary" />,
  business: <Briefcase className="w-4 h-4 text-muted-foreground" />,
};

const statusConfig: Record<string, { label: string; variant: 'success' | 'warning' | 'info' | 'muted' }> = {
  active: { label: 'Active', variant: 'success' },
  draft: { label: 'Draft', variant: 'muted' },
  under_review: { label: 'Under Review', variant: 'warning' },
  retired: { label: 'Retired', variant: 'muted' },
};

function PolicyStats() {
  const active = policies.filter(p => p.status === 'active').length;
  const underReview = policies.filter(p => p.status === 'under_review').length;
  const avgAck = Math.round(policies.reduce((sum, p) => sum + (p.acknowledgmentRate ?? 0), 0) / policies.length);
  const totalExceptions = policies.reduce((sum, p) => sum + (p.exceptions ?? 0), 0);

  const stats = [
    { label: 'Active Policies', value: active, icon: <CheckCircle className="w-3.5 h-3.5 text-success" />, color: 'text-success' },
    { label: 'Under Review', value: underReview, icon: <Clock className="w-3.5 h-3.5 text-warning" />, color: 'text-warning' },
    { label: 'Avg Acknowledgment', value: `${avgAck}%`, icon: <UserCheck className="w-3.5 h-3.5 text-info" />, color: 'text-info' },
    { label: 'Open Exceptions', value: totalExceptions, icon: <AlertTriangle className="w-3.5 h-3.5 text-destructive" />, color: 'text-destructive' },
  ];

  return (
    <div className="grid grid-cols-4 gap-3">
      {stats.map(s => (
        <div key={s.label} className="flex items-center gap-2.5 p-3 bg-muted/30 rounded-lg border border-border/50">
          {s.icon}
          <div>
            <div className={cn("text-base font-bold leading-none", s.color)}>{s.value}</div>
            <div className="text-[10px] text-muted-foreground mt-0.5">{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function PolicyDetailPanel({ policy }: { policy: PolicyDocument }) {
  const status = statusConfig[policy.status];
  const relatedPols = policies.filter(p => policy.relatedPolicies.includes(p.id));

  return (
    <Card className="sticky top-4 border-border/60">
      <CardHeader className="py-3 pb-2">
        <div className="flex items-center gap-2 mb-1.5">
          {categoryIcons[policy.category]}
          <Badge variant={status.variant} className="text-[10px]">{status.label}</Badge>
          {policy.framework && (
            <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">{policy.framework}</Badge>
          )}
        </div>
        <CardTitle className="text-sm leading-snug">{policy.title}</CardTitle>
        <p className="text-[11px] text-muted-foreground leading-relaxed mt-1">{policy.summary}</p>
      </CardHeader>
      <CardContent className="pt-0">
        <Tabs defaultValue="clauses" className="w-full">
          <TabsList className="w-full h-8 mb-3">
            <TabsTrigger value="clauses" className="text-[11px] flex-1 h-7">Clauses</TabsTrigger>
            <TabsTrigger value="compliance" className="text-[11px] flex-1 h-7">Compliance</TabsTrigger>
            <TabsTrigger value="metadata" className="text-[11px] flex-1 h-7">Details</TabsTrigger>
          </TabsList>

          <TabsContent value="clauses" className="mt-0">
            <ScrollArea className="h-[calc(100vh-460px)]">
              <div className="space-y-2.5">
                {policy.clauses.map(clause => (
                  <div key={clause.id} className="p-3 bg-muted/20 rounded-lg border border-border/40">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <span className="text-xs font-semibold text-foreground">{clause.title}</span>
                      {clause.controlRef && (
                        <Badge variant="outline" className="text-[9px] px-1 py-0 h-4 shrink-0 font-mono">
                          {clause.controlRef}
                        </Badge>
                      )}
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">{clause.content}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="compliance" className="mt-0">
            <ScrollArea className="h-[calc(100vh-460px)]">
              <div className="space-y-4">
                {/* Compliance Mappings */}
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                    <Scale className="w-3 h-3" /> Framework Mappings
                  </h4>
                  <div className="space-y-1.5">
                    {policy.complianceMappings.map((m, i) => (
                      <div key={i} className="flex items-center gap-2 p-2 bg-muted/20 rounded border border-border/40 text-[11px]">
                        <Badge variant="outline" className="text-[9px] px-1.5 py-0 h-4 font-mono shrink-0">{m.controlId}</Badge>
                        <div className="flex-1 min-w-0">
                          <span className="font-medium">{m.framework}</span>
                          <span className="text-muted-foreground ml-1.5">— {m.controlName}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Penalties */}
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                    <Gavel className="w-3 h-3" /> Non-Compliance Penalties
                  </h4>
                  <div className="space-y-1">
                    {policy.penalties.map((p, i) => (
                      <div key={i} className="flex items-start gap-2 text-[11px] text-muted-foreground p-1.5">
                        <AlertTriangle className="w-3 h-3 text-warning shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Applicability */}
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                    <Users className="w-3 h-3" /> Applicability
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {policy.applicability.map(a => (
                      <Badge key={a} variant="secondary" className="text-[10px]">{a}</Badge>
                    ))}
                  </div>
                </div>

                {/* Related Policies */}
                {relatedPols.length > 0 && (
                  <div>
                    <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                      <Link2 className="w-3 h-3" /> Related Policies
                    </h4>
                    <div className="space-y-1">
                      {relatedPols.map(rp => (
                        <div key={rp.id} className="flex items-center gap-2 p-2 bg-muted/20 rounded text-[11px] border border-border/40">
                          {categoryIcons[rp.category]}
                          <span className="truncate">{rp.title}</span>
                          <Badge variant={statusConfig[rp.status].variant} className="text-[9px] px-1 py-0 h-4 ml-auto shrink-0">
                            {statusConfig[rp.status].label}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="metadata" className="mt-0">
            <ScrollArea className="h-[calc(100vh-460px)]">
              <div className="space-y-4">
                {/* Key Metadata */}
                <div className="space-y-2 text-[11px]">
                  {[
                    { label: 'Version', value: policy.version, icon: <Info className="w-3 h-3" /> },
                    { label: 'Last Updated', value: policy.lastUpdated, icon: <Calendar className="w-3 h-3" /> },
                    { label: 'Next Review', value: policy.nextReview, icon: <Clock className="w-3 h-3" /> },
                    { label: 'Owner', value: policy.owner, icon: <Users className="w-3 h-3" /> },
                    { label: 'Approver', value: policy.approver, icon: <UserCheck className="w-3 h-3" /> },
                    { label: 'Last Audit', value: policy.lastAuditDate || 'N/A', icon: <Scale className="w-3 h-3" /> },
                  ].map(item => (
                    <div key={item.label} className="flex items-center justify-between p-2 bg-muted/20 rounded border border-border/40">
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        {item.icon}
                        <span>{item.label}</span>
                      </div>
                      <span className="font-medium text-foreground">{item.value}</span>
                    </div>
                  ))}
                </div>

                {/* Acknowledgment Rate */}
                {policy.acknowledgmentRate !== undefined && (
                  <div>
                    <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                      <UserCheck className="w-3 h-3" /> Acknowledgment Rate
                    </h4>
                    <div className="p-3 bg-muted/20 rounded-lg border border-border/40">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] text-muted-foreground">Employee Acknowledgment</span>
                        <span className={cn(
                          "text-sm font-bold",
                          policy.acknowledgmentRate >= 95 ? "text-success" :
                          policy.acknowledgmentRate >= 85 ? "text-info" :
                          policy.acknowledgmentRate >= 70 ? "text-warning" : "text-destructive"
                        )}>{policy.acknowledgmentRate}%</span>
                      </div>
                      <Progress value={policy.acknowledgmentRate} className="h-2" />
                    </div>
                  </div>
                )}

                {/* Exceptions */}
                {policy.exceptions !== undefined && policy.exceptions > 0 && (
                  <div className="p-3 bg-warning/5 rounded-lg border border-warning/20">
                    <div className="flex items-center gap-2 text-[11px]">
                      <AlertTriangle className="w-3.5 h-3.5 text-warning" />
                      <span className="font-semibold text-foreground">{policy.exceptions} Active Exception{policy.exceptions > 1 ? 's' : ''}</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      Approved deviations with compensating controls in place. Reviewed monthly by CISO office.
                    </p>
                  </div>
                )}

                {/* Sections */}
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3 h-3" /> Document Sections
                  </h4>
                  <div className="space-y-1">
                    {policy.sections.map((section, i) => (
                      <div key={i} className="flex items-center gap-2 p-1.5 text-[11px]">
                        <span className="text-muted-foreground font-mono w-5 shrink-0">{i + 1}.</span>
                        <span className="text-foreground">{section}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full text-xs gap-2">
                  <Eye className="w-3.5 h-3.5" />
                  Acknowledge Policy
                </Button>
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

export function PoliciesPage() {
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyDocument | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => ['all', ...new Set(policies.map(p => p.category))], []);

  const filtered = useMemo(() => policies.filter(p => {
    if (filterCategory !== 'all' && p.category !== filterCategory) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.owner.toLowerCase().includes(q) ||
        (p.framework?.toLowerCase().includes(q) ?? false);
    }
    return true;
  }), [filterCategory, searchQuery]);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Organization Policies</h2>
          <p className="text-xs text-muted-foreground">{policies.length} policies · Orion Financial Services · Governed by GRC Office</p>
        </div>
        <div className="flex items-center gap-1.5">
          {categories.map(cat => (
            <Button
              key={cat}
              variant={filterCategory === cat ? 'default' : 'ghost'}
              size="sm"
              className="h-7 text-xs capitalize gap-1"
              onClick={() => setFilterCategory(cat)}
            >
              {cat !== 'all' && categoryIcons[cat]}
              {cat === 'all' ? 'All' : cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <PolicyStats />

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search policies, frameworks, owners..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm bg-muted/50 border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary/50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Policy List */}
        <div className="lg:col-span-2">
          <ScrollArea className="h-[calc(100vh-340px)]">
            <div className="space-y-1.5">
              {filtered.map(policy => {
                const status = statusConfig[policy.status];
                return (
                  <button
                    key={policy.id}
                    onClick={() => setSelectedPolicy(policy)}
                    className={cn(
                      "w-full text-left p-3 rounded-lg border transition-all hover:bg-muted/30",
                      selectedPolicy?.id === policy.id
                        ? "border-primary/40 bg-primary/5"
                        : "border-border/50"
                    )}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 shrink-0">{categoryIcons[policy.category]}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-[13px] font-medium truncate">{policy.title}</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground line-clamp-1">{policy.summary}</p>
                        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                          <Badge variant={status.variant} className="text-[9px] px-1 py-0 h-4">{status.label}</Badge>
                          <span className="text-[10px] text-muted-foreground">v{policy.version}</span>
                          {policy.framework && (
                            <Badge variant="outline" className="text-[9px] px-1 py-0 h-4">{policy.framework}</Badge>
                          )}
                          {policy.acknowledgmentRate !== undefined && (
                            <span className={cn("text-[10px] font-medium",
                              policy.acknowledgmentRate >= 95 ? "text-success" :
                              policy.acknowledgmentRate >= 85 ? "text-info" : "text-warning"
                            )}>{policy.acknowledgmentRate}% ack</span>
                          )}
                          {(policy.exceptions ?? 0) > 0 && (
                            <span className="text-[10px] text-warning font-medium">{policy.exceptions} exc</span>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-1" />
                    </div>
                  </button>
                );
              })}
              {filtered.length === 0 && (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  No policies match your search.
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Policy Detail */}
        <div className="lg:col-span-3">
          {selectedPolicy ? (
            <PolicyDetailPanel policy={selectedPolicy} />
          ) : (
            <Card className="flex items-center justify-center h-[400px] border-dashed">
              <div className="text-center text-muted-foreground">
                <FileText className="w-10 h-10 mx-auto mb-3 opacity-20" />
                <p className="text-sm font-medium">Select a policy to view details</p>
                <p className="text-xs mt-1">Browse clauses, compliance mappings, and enforcement details</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}