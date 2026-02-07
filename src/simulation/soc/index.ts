// SHADOWXLAB - SOC Module Exports
// Central export point for all SOC simulator components

// Types
export * from './types';

// Context & State
export { 
  SOCEnvironmentProvider, 
  useSOCEnvironment,
  type SOCEnvironmentState,
  type SOCOffense,
  type SOCMetrics
} from './SOCEnvironment';

// UI Components
export { SOCViewPanel, SOCBadge } from './SOCViewPanel';
export { EnterpriseSOCDashboard } from './EnterpriseSOCDashboard';

// Lab Integration
export { 
  generateLabSOCIntegration, 
  generateAllLabIntegrations,
  getSOCContextForLab 
} from './labIntegration';
