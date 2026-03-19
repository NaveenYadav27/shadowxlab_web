import { EnterpriseProvider } from '@eops/context/EnterpriseContext';
import { PortalNavigationProvider } from '@eops/context/PortalNavigationContext';
import { EnterpriseLayout } from '@eops/components/enterprise/EnterpriseLayout';

const EnterpriseOps = () => (
  <EnterpriseProvider>
    <PortalNavigationProvider>
      <EnterpriseLayout />
    </PortalNavigationProvider>
  </EnterpriseProvider>
);

export default EnterpriseOps;
