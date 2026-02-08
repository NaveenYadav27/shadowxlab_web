// SHADOWXLAB - Microsoft Purview Data Compliance Simulator
// Interactive simulation for sensitivity labels, DLP, and data classification

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import {
  Shield, FileText, Tag, AlertTriangle, Search, Bell,
  Eye, Lock, Unlock, Check, X, ChevronRight, Download,
  Upload, Globe, Mail, Database, Server, User, Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SensitivityLabel {
  id: string;
  name: string;
  color: string;
  description: string;
  encryption: boolean;
  watermark: boolean;
  scope: ('files' | 'emails' | 'sites' | 'groups')[];
}

interface DLPPolicy {
  id: string;
  name: string;
  status: 'enabled' | 'test' | 'disabled';
  dataTypes: string[];
  locations: string[];
  actions: string[];
  matchCount: number;
}

interface DataAsset {
  id: string;
  name: string;
  type: 'document' | 'email' | 'database' | 'sharepoint';
  classification: string;
  sensitivityLabel?: string;
  lastModified: string;
  owner: string;
  piiDetected: boolean;
  riskLevel: 'low' | 'medium' | 'high';
}

interface PurviewSimulatorProps {
  mode: 'labels' | 'dlp-policies' | 'data-catalog' | 'activity-explorer';
  onAction?: (action: string, data: unknown) => void;
  highlightedElement?: string;
  className?: string;
}

const defaultLabels: SensitivityLabel[] = [
  { id: 'public', name: 'Public', color: '#10b981', description: 'Data approved for public use', encryption: false, watermark: false, scope: ['files', 'emails'] },
  { id: 'internal', name: 'Internal', color: '#3b82f6', description: 'Internal business data', encryption: false, watermark: true, scope: ['files', 'emails', 'sites'] },
  { id: 'confidential', name: 'Confidential', color: '#f59e0b', description: 'Business sensitive data', encryption: true, watermark: true, scope: ['files', 'emails', 'sites', 'groups'] },
  { id: 'highly-confidential', name: 'Highly Confidential', color: '#ef4444', description: 'Restricted access only', encryption: true, watermark: true, scope: ['files', 'emails'] }
];

const defaultPolicies: DLPPolicy[] = [
  { id: 'dlp-001', name: 'Credit Card Detection', status: 'enabled', dataTypes: ['Credit Card Numbers', 'CVV'], locations: ['Exchange', 'SharePoint', 'OneDrive'], actions: ['Block', 'Notify Admin', 'Encrypt'], matchCount: 47 },
  { id: 'dlp-002', name: 'Aadhaar Number Protection', status: 'enabled', dataTypes: ['Aadhaar Number', 'PAN Number'], locations: ['Exchange', 'Teams'], actions: ['Block External', 'Policy Tip'], matchCount: 23 },
  { id: 'dlp-003', name: 'Employee PII Detection', status: 'test', dataTypes: ['Phone Numbers', 'Addresses', 'DOB'], locations: ['SharePoint', 'OneDrive'], actions: ['Audit Only', 'Notify User'], matchCount: 156 },
  { id: 'dlp-004', name: 'Source Code Protection', status: 'enabled', dataTypes: ['Source Code', 'API Keys', 'Credentials'], locations: ['OneDrive', 'SharePoint', 'Teams'], actions: ['Block', 'Quarantine'], matchCount: 12 }
];

const defaultAssets: DataAsset[] = [
  { id: 'asset-001', name: 'Q4_Financial_Report.xlsx', type: 'document', classification: 'Financial', sensitivityLabel: 'Confidential', lastModified: '2 hours ago', owner: 'finance.team@contoso.com', piiDetected: false, riskLevel: 'medium' },
  { id: 'asset-002', name: 'Customer_Database_Export.csv', type: 'document', classification: 'Customer Data', sensitivityLabel: undefined, lastModified: '1 day ago', owner: 'data.ops@contoso.com', piiDetected: true, riskLevel: 'high' },
  { id: 'asset-003', name: 'Employee_Payroll_Jan2024.xlsx', type: 'document', classification: 'HR Data', sensitivityLabel: 'Highly Confidential', lastModified: '3 days ago', owner: 'hr.admin@contoso.com', piiDetected: true, riskLevel: 'high' },
  { id: 'asset-004', name: 'Marketing_Presentation.pptx', type: 'document', classification: 'Marketing', sensitivityLabel: 'Internal', lastModified: '5 hours ago', owner: 'marketing@contoso.com', piiDetected: false, riskLevel: 'low' },
  { id: 'asset-005', name: 'contract_vendor_2024@external.com', type: 'email', classification: 'Legal', sensitivityLabel: 'Confidential', lastModified: '1 hour ago', owner: 'legal@contoso.com', piiDetected: false, riskLevel: 'medium' }
];

const dlpActivities = [
  { id: 1, time: '14:32:15', user: 'alex.johnson@contoso.com', action: 'Blocked', rule: 'Credit Card Detection', file: 'payment_data.xlsx', details: 'Attempted external share blocked' },
  { id: 2, time: '14:28:41', user: 'sarah.manager@contoso.com', action: 'Policy Tip', rule: 'Aadhaar Number Protection', file: 'employee_list.docx', details: 'User notified of sensitive content' },
  { id: 3, time: '14:15:22', user: 'john.doe@contoso.com', action: 'Override', rule: 'Employee PII Detection', file: 'hr_report.pdf', details: 'User provided business justification' },
  { id: 4, time: '13:58:09', user: 'dev.team@contoso.com', action: 'Quarantined', rule: 'Source Code Protection', file: 'config.env', details: 'API keys detected, file quarantined' },
  { id: 5, time: '13:42:33', user: 'finance.user@contoso.com', action: 'Encrypted', rule: 'Credit Card Detection', file: 'transactions.csv', details: 'Auto-encrypted before external send' }
];

export const PurviewSimulator: React.FC<PurviewSimulatorProps> = ({
  mode,
  onAction,
  highlightedElement,
  className
}) => {
  const [selectedLabel, setSelectedLabel] = useState<SensitivityLabel | null>(null);
  const [selectedPolicy, setSelectedPolicy] = useState<DLPPolicy | null>(null);
  const [selectedAsset, setSelectedAsset] = useState<DataAsset | null>(null);
  const [selectedNav, setSelectedNav] = useState(mode === 'labels' ? 'labels' : mode === 'dlp-policies' ? 'dlp' : mode === 'data-catalog' ? 'catalog' : 'activity');

  const navItems = [
    { id: 'labels', label: 'Sensitivity Labels', icon: Tag },
    { id: 'dlp', label: 'DLP Policies', icon: Shield },
    { id: 'catalog', label: 'Data Catalog', icon: Database },
    { id: 'activity', label: 'Activity Explorer', icon: Eye }
  ];

  const handleLabelClick = (label: SensitivityLabel) => {
    setSelectedLabel(label);
    onAction?.('label-selected', label);
  };

  const handlePolicyClick = (policy: DLPPolicy) => {
    setSelectedPolicy(policy);
    onAction?.('policy-selected', policy);
  };

  const handleAssetClick = (asset: DataAsset) => {
    setSelectedAsset(asset);
    onAction?.('asset-selected', asset);
  };

  return (
    <div className={cn("rounded-xl border border-border/50 overflow-hidden bg-background", className)}>
      {/* Purview Header */}
      <div className="bg-[#0078d4] text-white px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            <span className="font-semibold text-sm">Microsoft Purview</span>
          </div>
        </div>
        <div className="text-xs opacity-70">
          Compliance Portal | contoso.onmicrosoft.com
        </div>
      </div>

      <div className="flex min-h-[450px]">
        {/* Sidebar */}
        <div className="w-48 border-r border-border/50 bg-secondary/20 p-2">
          <div className="text-xs text-muted-foreground uppercase tracking-wider px-3 py-2">
            Information Protection
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedNav(item.id)}
                className={cn(
                  "w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors",
                  selectedNav === item.id 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-secondary/50",
                  highlightedElement === item.id && "ring-2 ring-warning ring-offset-2 ring-offset-background animate-pulse"
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4">
          {selectedNav === 'labels' && (
            <LabelsView 
              labels={defaultLabels} 
              selectedLabel={selectedLabel}
              onSelectLabel={handleLabelClick}
            />
          )}
          {selectedNav === 'dlp' && (
            <DLPPoliciesView 
              policies={defaultPolicies}
              selectedPolicy={selectedPolicy}
              onSelectPolicy={handlePolicyClick}
            />
          )}
          {selectedNav === 'catalog' && (
            <DataCatalogView 
              assets={defaultAssets}
              selectedAsset={selectedAsset}
              onSelectAsset={handleAssetClick}
            />
          )}
          {selectedNav === 'activity' && (
            <ActivityExplorerView activities={dlpActivities} />
          )}
        </div>

        {/* Detail Panels */}
        {selectedLabel && selectedNav === 'labels' && (
          <LabelDetailPanel label={selectedLabel} onClose={() => setSelectedLabel(null)} />
        )}
        {selectedPolicy && selectedNav === 'dlp' && (
          <PolicyDetailPanel policy={selectedPolicy} onClose={() => setSelectedPolicy(null)} />
        )}
        {selectedAsset && selectedNav === 'catalog' && (
          <AssetDetailPanel asset={selectedAsset} onClose={() => setSelectedAsset(null)} onAction={onAction} />
        )}
      </div>
    </div>
  );
};

// Sensitivity Labels View
const LabelsView: React.FC<{
  labels: SensitivityLabel[];
  selectedLabel: SensitivityLabel | null;
  onSelectLabel: (label: SensitivityLabel) => void;
}> = ({ labels, selectedLabel, onSelectLabel }) => (
  <div>
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg font-semibold">Sensitivity Labels</h2>
      <Button size="sm" variant="outline" className="gap-2">
        <Tag className="w-4 h-4" />
        Create Label
      </Button>
    </div>

    <div className="grid grid-cols-2 gap-4">
      {labels.map((label) => (
        <div
          key={label.id}
          onClick={() => onSelectLabel(label)}
          className={cn(
            "p-4 rounded-lg border cursor-pointer transition-all",
            selectedLabel?.id === label.id ? "border-primary bg-primary/5" : "border-border/50 hover:border-border"
          )}
        >
          <div className="flex items-center gap-3 mb-2">
            <div 
              className="w-4 h-4 rounded-full" 
              style={{ backgroundColor: label.color }}
            />
            <span className="font-medium">{label.name}</span>
          </div>
          <p className="text-sm text-muted-foreground mb-3">{label.description}</p>
          <div className="flex items-center gap-2 text-xs">
            {label.encryption && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-success/20 text-success">
                <Lock className="w-3 h-3" />
                Encrypted
              </span>
            )}
            {label.watermark && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-primary/20 text-primary">
                <Eye className="w-3 h-3" />
                Watermark
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);

// DLP Policies View
const DLPPoliciesView: React.FC<{
  policies: DLPPolicy[];
  selectedPolicy: DLPPolicy | null;
  onSelectPolicy: (policy: DLPPolicy) => void;
}> = ({ policies, selectedPolicy, onSelectPolicy }) => (
  <div>
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg font-semibold">Data Loss Prevention Policies</h2>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-success" />
          {policies.filter(p => p.status === 'enabled').length} Enabled
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-warning" />
          {policies.filter(p => p.status === 'test').length} Testing
        </span>
      </div>
    </div>

    <div className="space-y-3">
      {policies.map((policy) => (
        <div
          key={policy.id}
          onClick={() => onSelectPolicy(policy)}
          className={cn(
            "p-4 rounded-lg border cursor-pointer transition-all",
            selectedPolicy?.id === policy.id ? "border-primary bg-primary/5" : "border-border/50 hover:border-border"
          )}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <Shield className={cn(
                "w-5 h-5",
                policy.status === 'enabled' && "text-success",
                policy.status === 'test' && "text-warning",
                policy.status === 'disabled' && "text-muted-foreground"
              )} />
              <div>
                <span className="font-medium">{policy.name}</span>
                <span className={cn(
                  "ml-2 text-xs px-2 py-0.5 rounded",
                  policy.status === 'enabled' && "bg-success/20 text-success",
                  policy.status === 'test' && "bg-warning/20 text-warning",
                  policy.status === 'disabled' && "bg-muted text-muted-foreground"
                )}>
                  {policy.status.toUpperCase()}
                </span>
              </div>
            </div>
            <div className="text-sm font-mono text-muted-foreground">
              {policy.matchCount} matches
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>Data types: {policy.dataTypes.slice(0, 2).join(', ')}</span>
            <span>Locations: {policy.locations.length}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Data Catalog View
const DataCatalogView: React.FC<{
  assets: DataAsset[];
  selectedAsset: DataAsset | null;
  onSelectAsset: (asset: DataAsset) => void;
}> = ({ assets, selectedAsset, onSelectAsset }) => (
  <div>
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg font-semibold">Data Catalog</h2>
      <div className="flex items-center gap-2 text-sm">
        <span className="px-2 py-1 rounded bg-destructive/20 text-destructive">
          {assets.filter(a => a.riskLevel === 'high').length} High Risk
        </span>
        <span className="px-2 py-1 rounded bg-warning/20 text-warning">
          {assets.filter(a => !a.sensitivityLabel).length} Unlabeled
        </span>
      </div>
    </div>

    <div className="border border-border/50 rounded-lg overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-secondary/30 border-b border-border/50">
          <tr>
            <th className="text-left px-4 py-2 font-medium">Asset</th>
            <th className="text-left px-4 py-2 font-medium">Classification</th>
            <th className="text-left px-4 py-2 font-medium">Label</th>
            <th className="text-left px-4 py-2 font-medium">Risk</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((asset) => (
            <tr
              key={asset.id}
              onClick={() => onSelectAsset(asset)}
              className={cn(
                "border-b border-border/30 cursor-pointer transition-colors",
                selectedAsset?.id === asset.id ? "bg-primary/10" : "hover:bg-secondary/30",
                asset.riskLevel === 'high' && "bg-destructive/5"
              )}
            >
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  {asset.type === 'document' && <FileText className="w-4 h-4 text-primary" />}
                  {asset.type === 'email' && <Mail className="w-4 h-4 text-info" />}
                  {asset.type === 'database' && <Database className="w-4 h-4 text-warning" />}
                  <div>
                    <div className="font-medium truncate max-w-[200px]">{asset.name}</div>
                    <div className="text-xs text-muted-foreground">{asset.lastModified}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <span className="text-muted-foreground">{asset.classification}</span>
                {asset.piiDetected && (
                  <span className="ml-2 text-xs px-1.5 py-0.5 rounded bg-warning/20 text-warning">
                    PII
                  </span>
                )}
              </td>
              <td className="px-4 py-3">
                {asset.sensitivityLabel ? (
                  <span className={cn(
                    "text-xs px-2 py-0.5 rounded",
                    asset.sensitivityLabel === 'Public' && "bg-success/20 text-success",
                    asset.sensitivityLabel === 'Internal' && "bg-primary/20 text-primary",
                    asset.sensitivityLabel === 'Confidential' && "bg-warning/20 text-warning",
                    asset.sensitivityLabel === 'Highly Confidential' && "bg-destructive/20 text-destructive"
                  )}>
                    {asset.sensitivityLabel}
                  </span>
                ) : (
                  <span className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground">
                    Unlabeled
                  </span>
                )}
              </td>
              <td className="px-4 py-3">
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded font-medium uppercase",
                  asset.riskLevel === 'high' && "bg-destructive/20 text-destructive",
                  asset.riskLevel === 'medium' && "bg-warning/20 text-warning",
                  asset.riskLevel === 'low' && "bg-success/20 text-success"
                )}>
                  {asset.riskLevel}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// Activity Explorer View
const ActivityExplorerView: React.FC<{ activities: typeof dlpActivities }> = ({ activities }) => (
  <div>
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg font-semibold">DLP Activity Explorer</h2>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Clock className="w-4 h-4" />
        Last 24 hours
      </div>
    </div>

    <div className="border border-border/50 rounded-lg overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-secondary/30 border-b border-border/50">
          <tr>
            <th className="text-left px-4 py-2 font-medium">Time</th>
            <th className="text-left px-4 py-2 font-medium">User</th>
            <th className="text-left px-4 py-2 font-medium">Action</th>
            <th className="text-left px-4 py-2 font-medium">Policy</th>
            <th className="text-left px-4 py-2 font-medium">Details</th>
          </tr>
        </thead>
        <tbody>
          {activities.map((activity) => (
            <tr key={activity.id} className="border-b border-border/30 hover:bg-secondary/30">
              <td className="px-4 py-3 font-mono text-xs">{activity.time}</td>
              <td className="px-4 py-3">{activity.user}</td>
              <td className="px-4 py-3">
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded font-medium",
                  activity.action === 'Blocked' && "bg-destructive/20 text-destructive",
                  activity.action === 'Policy Tip' && "bg-warning/20 text-warning",
                  activity.action === 'Override' && "bg-primary/20 text-primary",
                  activity.action === 'Quarantined' && "bg-orange-500/20 text-orange-500",
                  activity.action === 'Encrypted' && "bg-success/20 text-success"
                )}>
                  {activity.action}
                </span>
              </td>
              <td className="px-4 py-3 text-muted-foreground">{activity.rule}</td>
              <td className="px-4 py-3 text-xs text-muted-foreground truncate max-w-[200px]">{activity.details}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// Label Detail Panel
const LabelDetailPanel: React.FC<{
  label: SensitivityLabel;
  onClose: () => void;
}> = ({ label, onClose }) => (
  <div className="w-72 border-l border-border/50 bg-secondary/10 p-4">
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-semibold">Label Details</h3>
      <Button variant="ghost" size="sm" onClick={onClose}>×</Button>
    </div>

    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div 
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${label.color}20` }}
        >
          <Tag className="w-5 h-5" style={{ color: label.color }} />
        </div>
        <div>
          <div className="font-medium">{label.name}</div>
          <div className="text-xs text-muted-foreground">{label.description}</div>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between py-2 border-b border-border/50">
          <span className="text-muted-foreground">Encryption</span>
          {label.encryption ? (
            <span className="flex items-center gap-1 text-success"><Lock className="w-3 h-3" /> Enabled</span>
          ) : (
            <span className="flex items-center gap-1 text-muted-foreground"><Unlock className="w-3 h-3" /> Disabled</span>
          )}
        </div>
        <div className="flex items-center justify-between py-2 border-b border-border/50">
          <span className="text-muted-foreground">Watermark</span>
          {label.watermark ? (
            <span className="text-success">Enabled</span>
          ) : (
            <span className="text-muted-foreground">Disabled</span>
          )}
        </div>
      </div>

      <div>
        <div className="text-sm font-medium mb-2">Applied to:</div>
        <div className="flex flex-wrap gap-1">
          {label.scope.map((s) => (
            <span key={s} className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground capitalize">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// Policy Detail Panel
const PolicyDetailPanel: React.FC<{
  policy: DLPPolicy;
  onClose: () => void;
}> = ({ policy, onClose }) => (
  <div className="w-72 border-l border-border/50 bg-secondary/10 p-4">
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-semibold">Policy Details</h3>
      <Button variant="ghost" size="sm" onClick={onClose}>×</Button>
    </div>

    <div className="space-y-4">
      <div>
        <div className="font-medium">{policy.name}</div>
        <span className={cn(
          "text-xs px-2 py-0.5 rounded mt-1 inline-block",
          policy.status === 'enabled' && "bg-success/20 text-success",
          policy.status === 'test' && "bg-warning/20 text-warning"
        )}>
          {policy.status.toUpperCase()}
        </span>
      </div>

      <div>
        <div className="text-sm font-medium mb-2">Sensitive Data Types:</div>
        <div className="space-y-1">
          {policy.dataTypes.map((dt) => (
            <div key={dt} className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">
              {dt}
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="text-sm font-medium mb-2">Locations:</div>
        <div className="flex flex-wrap gap-1">
          {policy.locations.map((loc) => (
            <span key={loc} className="text-xs px-2 py-1 rounded bg-primary/20 text-primary">
              {loc}
            </span>
          ))}
        </div>
      </div>

      <div>
        <div className="text-sm font-medium mb-2">Actions:</div>
        <div className="space-y-1">
          {policy.actions.map((action) => (
            <div key={action} className={cn(
              "text-xs px-2 py-1 rounded",
              action === 'Block' && "bg-destructive/20 text-destructive",
              action.includes('Notify') && "bg-warning/20 text-warning",
              action === 'Encrypt' && "bg-success/20 text-success"
            )}>
              {action}
            </div>
          ))}
        </div>
      </div>

      <div className="pt-2 border-t border-border/50">
        <div className="text-sm text-muted-foreground">Total Matches</div>
        <div className="text-2xl font-bold">{policy.matchCount}</div>
      </div>
    </div>
  </div>
);

// Asset Detail Panel
const AssetDetailPanel: React.FC<{
  asset: DataAsset;
  onClose: () => void;
  onAction?: (action: string, data: unknown) => void;
}> = ({ asset, onClose, onAction }) => (
  <div className="w-72 border-l border-border/50 bg-secondary/10 p-4">
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-semibold">Asset Details</h3>
      <Button variant="ghost" size="sm" onClick={onClose}>×</Button>
    </div>

    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/20">
          <FileText className="w-6 h-6 text-primary" />
        </div>
        <div>
          <div className="font-medium text-sm truncate max-w-[180px]">{asset.name}</div>
          <div className="text-xs text-muted-foreground">{asset.classification}</div>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between py-2 border-b border-border/50">
          <span className="text-muted-foreground">Owner</span>
          <span className="text-xs font-mono truncate max-w-[120px]">{asset.owner}</span>
        </div>
        <div className="flex items-center justify-between py-2 border-b border-border/50">
          <span className="text-muted-foreground">Risk Level</span>
          <span className={cn(
            "text-xs px-2 py-0.5 rounded uppercase font-medium",
            asset.riskLevel === 'high' && "bg-destructive/20 text-destructive",
            asset.riskLevel === 'medium' && "bg-warning/20 text-warning",
            asset.riskLevel === 'low' && "bg-success/20 text-success"
          )}>
            {asset.riskLevel}
          </span>
        </div>
        <div className="flex items-center justify-between py-2 border-b border-border/50">
          <span className="text-muted-foreground">PII Detected</span>
          {asset.piiDetected ? (
            <span className="text-warning">⚠️ Yes</span>
          ) : (
            <span className="text-muted-foreground">No</span>
          )}
        </div>
      </div>

      {!asset.sensitivityLabel && asset.piiDetected && (
        <div className="p-3 rounded-lg bg-warning/10 border border-warning/30">
          <div className="flex items-center gap-2 text-warning text-sm font-medium mb-1">
            <AlertTriangle className="w-4 h-4" />
            Requires Labeling
          </div>
          <p className="text-xs text-muted-foreground">
            This asset contains PII but has no sensitivity label applied.
          </p>
        </div>
      )}

      <div className="space-y-2 pt-2 border-t border-border/50">
        <Button 
          size="sm" 
          variant="outline" 
          className="w-full gap-2"
          onClick={() => onAction?.('apply-label', asset)}
        >
          <Tag className="w-4 h-4" />
          Apply Label
        </Button>
        <Button 
          size="sm" 
          variant="outline" 
          className="w-full gap-2"
          onClick={() => onAction?.('investigate', asset)}
        >
          <Eye className="w-4 h-4" />
          View Details
        </Button>
      </div>
    </div>
  </div>
);

export default PurviewSimulator;
