// ServiceNow-aligned Asset & CMDB Types
// Full lifecycle: Procurement → Receiving → Deploy → Operations → Deprecation → Disposal/Release

export type AssetLifecycleStage = 
  | 'requested'       // PR raised
  | 'approved'        // Finance/IT approved
  | 'on_order'        // PO issued to vendor
  | 'received'        // Goods received, in stock
  | 'staging'         // Being configured/imaged
  | 'deployed'        // In production use
  | 'in_maintenance'  // Under repair/upgrade
  | 'in_stock'        // Spare/available
  | 'pending_disposal'// End-of-life flagged
  | 'decommissioned'  // Powered down, data wiped
  | 'disposed'        // Physically removed/recycled
  | 'released'        // Released from company (sold/donated)
  | 'lost'            // Cannot be located
  | 'stolen';         // Reported stolen

export type AssetClass = 
  | 'server' | 'workstation' | 'laptop' | 'network_device' 
  | 'firewall' | 'load_balancer' | 'storage' | 'printer'
  | 'mobile_device' | 'virtual_machine' | 'container'
  | 'application' | 'database' | 'license' | 'saas_subscription';

export type AssetSubclass = string; // e.g., 'rack_server', 'blade_server', 'tower_server'

export type DepreciationMethod = 'straight_line' | 'declining_balance' | 'units_of_production';

export interface AssetFinancials {
  purchaseCost: number;
  currency: 'USD' | 'EUR' | 'GBP';
  poNumber: string;
  invoiceNumber?: string;
  depreciationMethod: DepreciationMethod;
  usefulLifeMonths: number;
  residualValue: number;
  currentBookValue: number;
  totalCostOfOwnership: number; // includes maintenance, licenses, etc.
  costCenter: string;
  glAccount: string;
  capitalizedDate?: string;
}

export interface AssetContract {
  contractId: string;
  contractName: string;
  vendor: string;
  type: 'warranty' | 'maintenance' | 'support' | 'lease' | 'license' | 'subscription';
  startDate: string;
  endDate: string;
  renewalDate?: string;
  autoRenew: boolean;
  annualCost: number;
  slaLevel: 'platinum' | 'gold' | 'silver' | 'bronze' | 'none';
  status: 'active' | 'expired' | 'pending_renewal' | 'cancelled';
}

export interface AssetMaintenanceRecord {
  id: string;
  type: 'preventive' | 'corrective' | 'upgrade' | 'patch' | 'inspection';
  description: string;
  performedBy: string;
  performedAt: string;
  nextScheduledAt?: string;
  cost: number;
  outcome: 'completed' | 'partial' | 'failed' | 'deferred';
  linkedChangeRequest?: string;
}

export interface AssetLifecycleEvent {
  id: string;
  stage: AssetLifecycleStage;
  timestamp: string;
  performedBy: string;
  notes: string;
  linkedDocument?: string; // PO, receipt, disposal cert, etc.
}

export interface AssetLocation {
  site: string;           // e.g., 'NYC-HQ', 'LDN-DR'
  building: string;
  floor: string;
  room: string;           // e.g., 'DC-A', 'Office-302'
  rack?: string;          // e.g., 'R12'
  rackUnit?: string;      // e.g., 'U24-U26'
  zone: 'internet_edge' | 'perimeter' | 'dmz' | 'internal' | 'cloud' | 'end_user';
}

export interface AssetCompliance {
  dataClassification: 'public' | 'internal' | 'confidential' | 'restricted';
  regulatoryScope: string[]; // ['PCI-DSS', 'SOX', 'GDPR']
  lastAuditDate?: string;
  nextAuditDate?: string;
  complianceStatus: 'compliant' | 'non_compliant' | 'pending_review' | 'exempt';
  encryptionEnabled: boolean;
  backupEnabled: boolean;
  monitoringEnabled: boolean;
  patchLevel: 'current' | 'behind_1' | 'behind_2_plus' | 'eol' | 'n_a';
}

export interface AssetOwnership {
  businessUnit: string;          // e.g., 'Treasury Operations'
  department: string;            // e.g., 'IT Infrastructure'
  assignedUser?: string;         // Individual user
  managedBy: string;             // IT team responsible
  businessOwner: string;         // BU executive
  technicalOwner: string;        // IT lead
  costCenterOwner: string;       // Finance contact
}

export interface AssetRecord {
  // Core Identity
  id: string;
  assetTag: string;              // e.g., 'OFS-SVR-00142'
  serialNumber: string;
  hostname?: string;
  displayName: string;
  
  // Classification
  class: AssetClass;
  subclass: string;
  model: string;
  manufacturer: string;
  
  // Lifecycle
  lifecycleStage: AssetLifecycleStage;
  lifecycleHistory: AssetLifecycleEvent[];
  
  // Operational
  status: 'operational' | 'non_operational' | 'maintenance' | 'retired' | 'stockroom';
  environment: 'production' | 'staging' | 'development' | 'dr' | 'lab';
  criticality: 'critical' | 'high' | 'medium' | 'low';
  businessService: string;
  
  // Location & Network
  location: AssetLocation;
  ipAddress?: string;
  macAddress?: string;
  fqdn?: string;
  vlan?: string;
  
  // Ownership
  ownership: AssetOwnership;
  
  // Financial
  financials: AssetFinancials;
  
  // Contracts
  contracts: AssetContract[];
  
  // Maintenance
  maintenanceHistory: AssetMaintenanceRecord[];
  lastMaintenanceDate?: string;
  nextMaintenanceDate?: string;
  
  // Compliance & Security
  compliance: AssetCompliance;
  
  // Relationships
  relationships: {
    dependsOn: string[];
    usedBy: string[];
    partOf: string[];        // parent CI group
    connectedTo: string[];   // network adjacency
  };
  
  // Vulnerability summary
  openVulnerabilities: number;
  criticalVulnerabilities: number;
  
  // Linked records
  linkedIncidents: string[];
  linkedChanges: string[];
  linkedProblems: string[];
  
  // Dates
  purchaseDate: string;
  receivedDate?: string;
  deployedDate?: string;
  warrantyExpiry?: string;
  endOfLife?: string;        // Vendor EOL date
  endOfSupport?: string;     // Vendor EOS date
  disposalDate?: string;
  createdAt: string;
  updatedAt: string;
  
  // Specs (optional, varies by class)
  specs?: Record<string, string>;
}

// Summary metrics for the asset dashboard
export interface AssetMetrics {
  totalAssets: number;
  activeAssets: number;
  inStock: number;
  pendingDisposal: number;
  decommissioned: number;
  totalAssetValue: number;
  expiringContracts: number;   // next 30 days
  expiringWarranties: number;  // next 30 days
  eolAssets: number;           // past EOL
  unassigned: number;
  nonCompliant: number;
  criticalUnpatched: number;
}
