import { EnterpriseProvider } from '@eops/context/EnterpriseContext';
import { PortalNavigationProvider } from '@eops/context/PortalNavigationContext';
import { EnterpriseLayout } from '@eops/components/enterprise/EnterpriseLayout';
import { EnterpriseAccessGate } from '@eops/components/enterprise/EnterpriseAccessGate';

const EnterpriseOps = () => (
  <EnterpriseAccessGate>
    <EnterpriseProvider>
      <PortalNavigationProvider>
        <EnterpriseLayout />
      </PortalNavigationProvider>
    </EnterpriseProvider>
  </EnterpriseAccessGate>
);

export default EnterpriseOps;
