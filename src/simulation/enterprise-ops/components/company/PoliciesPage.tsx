import React, { useState } from 'react';
import { policies, PolicyDocument } from '@eops/data/companyData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import {
  FileText, Shield, Lock, Building, Users, Briefcase,
  CheckCircle, Clock, AlertTriangle, Eye, ChevronRight, Search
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

export function PoliciesPage() {
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyDocument | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['all', ...new Set(policies.map(p => p.category))];
  
  const filtered = policies.filter(p => {
    if (filterCategory !== 'all' && p.category !== filterCategory) return false;
    if (searchQuery && !p.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Organization Policies</h2>
          <p className="text-xs text-muted-foreground">{policies.length} policies · Orion Financial Services</p>
        </div>
        <div className="flex items-center gap-2">
          {categories.map(cat => (
            <Button
              key={cat}
              variant={filterCategory === cat ? 'default' : 'ghost'}
              size="sm"
              className="h-7 text-xs capitalize"
              onClick={() => setFilterCategory(cat)}
            >
              {cat === 'all' ? 'All' : cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search policies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm bg-muted/50 border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary/50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Policy List */}
        <div className="lg:col-span-2">
          <ScrollArea className="h-[calc(100vh-280px)]">
            <div className="space-y-2">
              {filtered.map(policy => {
                const status = statusConfig[policy.status];
                return (
                  <button
                    key={policy.id}
                    onClick={() => setSelectedPolicy(policy)}
                    className={cn(
                      "w-full text-left p-4 rounded-lg border transition-all hover:bg-muted/30",
                      selectedPolicy?.id === policy.id
                        ? "border-primary/40 bg-primary/5"
                        : "border-border"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 shrink-0">{categoryIcons[policy.category]}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium truncate">{policy.title}</span>
                          <Badge variant={status.variant} className="text-[9px] px-1 py-0 h-4 shrink-0">
                            {status.label}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-1">{policy.summary}</p>
                        <div className="flex items-center gap-3 mt-1.5 text-[10px] text-muted-foreground">
                          <span>v{policy.version}</span>
                          <span>Updated: {policy.lastUpdated}</span>
                          <span>Owner: {policy.owner}</span>
                          {policy.framework && (
                            <Badge variant="outline" className="text-[9px] px-1 py-0 h-4">{policy.framework}</Badge>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
                    </div>
                  </button>
                );
              })}
            </div>
          </ScrollArea>
        </div>

        {/* Policy Detail */}
        <div>
          {selectedPolicy ? (
            <Card className="sticky top-4">
              <CardHeader className="py-3">
                <div className="flex items-center gap-2 mb-2">
                  {categoryIcons[selectedPolicy.category]}
                  <Badge variant={statusConfig[selectedPolicy.status].variant} className="text-[10px]">
                    {statusConfig[selectedPolicy.status].label}
                  </Badge>
                </div>
                <CardTitle className="text-sm">{selectedPolicy.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs text-muted-foreground leading-relaxed">{selectedPolicy.summary}</p>
                
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between"><span className="text-muted-foreground">Version</span><span className="font-mono">{selectedPolicy.version}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Last Updated</span><span>{selectedPolicy.lastUpdated}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Owner</span><span>{selectedPolicy.owner}</span></div>
                  {selectedPolicy.framework && (
                    <div className="flex justify-between"><span className="text-muted-foreground">Framework</span><Badge variant="outline" className="text-[10px]">{selectedPolicy.framework}</Badge></div>
                  )}
                </div>

                <div>
                  <h4 className="text-xs font-semibold mb-2 uppercase tracking-wider text-muted-foreground">Sections</h4>
                  <div className="space-y-1">
                    {selectedPolicy.sections.map((section, i) => (
                      <div key={i} className="flex items-center gap-2 p-2 bg-muted/30 rounded text-xs">
                        <span className="text-muted-foreground font-mono w-5">{i + 1}.</span>
                        <span>{section}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full text-xs gap-2">
                  <Eye className="w-3.5 h-3.5" />
                  Acknowledge Policy
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="flex items-center justify-center h-[300px]">
              <div className="text-center text-muted-foreground">
                <FileText className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p className="text-sm">Select a policy to view details</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
