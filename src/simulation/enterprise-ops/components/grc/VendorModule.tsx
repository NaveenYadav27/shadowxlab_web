import React, { useState } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { vendorRisks } from '@eops/data/mockData';
import { DataTable, RecordIdCell, StateCell } from '@eops/components/enterprise/DataTable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { VendorRisk } from '@eops/types/enterprise';
import { 
  Building, 
  AlertTriangle,
  Calendar,
  Shield,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function VendorModule() {
  const { escalateItem } = useEnterprise();
  const [selectedVendor, setSelectedVendor] = useState<VendorRisk | null>(null);

  const columns = [
    { 
      key: 'vendorName', 
      header: 'Vendor', 
      render: (v: VendorRisk) => (
        <div className="flex items-center gap-2">
          <Building className="w-4 h-4" />
          <span className="font-medium">{v.vendorName}</span>
        </div>
      )
    },
    { 
      key: 'riskTier', 
      header: 'Risk Tier', 
      width: '100px',
      render: (v: VendorRisk) => (
        <Badge variant={v.riskTier === 'critical' ? 'critical' : v.riskTier === 'high' ? 'warning' : 'info'}>
          {v.riskTier}
        </Badge>
      )
    },
    { 
      key: 'status', 
      header: 'Status', 
      width: '120px',
      render: (v: VendorRisk) => {
        const variants: Record<string, 'success' | 'warning' | 'critical' | 'info'> = {
          'active': 'success', 'under_review': 'warning', 'remediation': 'critical', 'terminated': 'info',
        };
        return <StateCell state={v.status} variant={variants[v.status]} />;
      }
    },
    { 
      key: 'criticalService', 
      header: 'Critical', 
      width: '80px',
      render: (v: VendorRisk) => v.criticalService 
        ? <Shield className="w-4 h-4 text-critical" /> 
        : '—'
    },
    { 
      key: 'issues', 
      header: 'Issues', 
      width: '80px',
      render: (v: VendorRisk) => (
        <span className={cn("font-medium", v.issues > 0 && "text-warning")}>{v.issues}</span>
      )
    },
    { key: 'owner', header: 'Owner', width: '120px' },
  ];

  const getRowVariant = (v: VendorRisk): 'critical' | 'warning' | 'info' | 'default' => {
    if (v.riskTier === 'critical' || v.status === 'remediation') return 'critical';
    if (v.issues > 0 || v.riskTier === 'high') return 'warning';
    return 'default';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Building className="w-6 h-6 text-warning" />
            Third-Party Risk Management
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor and manage vendor risk posture
          </p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{vendorRisks.length}</div>
            <p className="text-sm text-muted-foreground">Total Vendors</p>
          </CardContent>
        </Card>
        <Card variant="critical">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{vendorRisks.filter(v => v.riskTier === 'critical').length}</div>
            <p className="text-sm text-muted-foreground">Critical Tier</p>
          </CardContent>
        </Card>
        <Card variant="warning">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{vendorRisks.filter(v => v.issues > 0).length}</div>
            <p className="text-sm text-muted-foreground">With Issues</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold">{vendorRisks.filter(v => v.criticalService).length}</div>
            <p className="text-sm text-muted-foreground">Critical Services</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-0">
              <DataTable
                data={vendorRisks}
                columns={columns}
                getRowId={(v) => v.id}
                getRowVariant={getRowVariant}
                onRowClick={(v) => setSelectedVendor(v)}
                selectedId={selectedVendor?.id}
              />
            </CardContent>
          </Card>
        </div>

        {/* Detail Panel */}
        <div>
          {selectedVendor ? (
            <Card variant={getRowVariant(selectedVendor)}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building className="w-5 h-5" />
                    <span className="font-semibold">{selectedVendor.vendorName}</span>
                  </div>
                  <Badge variant={selectedVendor.riskTier === 'critical' ? 'critical' : 'warning'}>
                    {selectedVendor.riskTier}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Status</span>
                    <p className="font-medium capitalize">{selectedVendor.status.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Data Classification</span>
                    <p className="font-medium capitalize">{selectedVendor.dataClassification}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Open Issues</span>
                    <p className={cn("font-medium", selectedVendor.issues > 0 && "text-warning")}>{selectedVendor.issues}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Owner</span>
                    <p className="font-medium">{selectedVendor.owner}</p>
                  </div>
                </div>

                <div className="p-3 bg-muted rounded-lg space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="w-3 h-3" /> Last Assessment
                    </span>
                    <span className="font-medium">{selectedVendor.lastAssessment}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-3 h-3" /> Next Assessment
                    </span>
                    <span className={cn("font-medium", 
                      new Date(selectedVendor.nextAssessment) < new Date() && "text-critical"
                    )}>
                      {selectedVendor.nextAssessment}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Contract Expiry</span>
                    <span className="font-medium">{selectedVendor.contractExpiry}</span>
                  </div>
                </div>

                {selectedVendor.criticalService && (
                  <div className="p-3 bg-critical/10 border border-critical/20 rounded-lg">
                    <div className="flex items-center gap-2 text-critical text-sm font-medium">
                      <Shield className="w-4 h-4" />
                      Critical Service Provider
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      This vendor provides critical services. Issues require immediate escalation.
                    </p>
                  </div>
                )}

                {selectedVendor.issues > 0 && (
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => escalateItem('risk', selectedVendor.id)}
                  >
                    <AlertTriangle className="w-4 h-4" />
                    Escalate Issues
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card variant="glass">
              <CardContent className="py-12 text-center text-muted-foreground">
                <Building className="w-10 h-10 mx-auto mb-3 opacity-50" />
                <p>Select a vendor to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
