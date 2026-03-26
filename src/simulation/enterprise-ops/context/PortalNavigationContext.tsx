import React, { createContext, useContext, useState, useCallback } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { Environment } from '@eops/types/enterprise';

interface PortalNavigationContextType {
  activeView: string;
  setActiveView: (view: string) => void;
  navigateTo: (view: string | { module: string; environment?: Environment }) => void;
  isGuideOpen: boolean;
  activeGuideId: string | null;
  openGuide: (guideId: string) => void;
  showGuide: (guideId: string) => void;
  closeGuide: () => void;
}

const PortalNavigationContext = createContext<PortalNavigationContextType | null>(null);

export function usePortalNavigation() {
  const ctx = useContext(PortalNavigationContext);
  if (!ctx) throw new Error('usePortalNavigation must be used within PortalNavigationProvider');
  return ctx;
}

export function PortalNavigationProvider({ children }: { children: React.ReactNode }) {
  const [activeView, setActiveView] = useState('dashboard');
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [activeGuideId, setActiveGuideId] = useState<string | null>(null);
  const { setCurrentEnvironment } = useEnterprise();

  const openGuide = useCallback((guideId: string) => {
    setActiveGuideId(guideId);
    setIsGuideOpen(true);
  }, []);

  const closeGuide = useCallback(() => {
    setIsGuideOpen(false);
    setActiveGuideId(null);
  }, []);

  const navigateTo = useCallback((view: string | { module: string; environment?: Environment }) => {
    if (typeof view === 'string') {
      setActiveView(view);
    } else {
      if (view.environment) {
        setCurrentEnvironment(view.environment);
      }
      setActiveView(view.module);
    }
  }, [setCurrentEnvironment]);

  const showGuide = useCallback((guideId: string) => {
    openGuide(guideId);
  }, [openGuide]);

  return (
    <PortalNavigationContext.Provider value={{
      activeView, setActiveView, navigateTo,
      isGuideOpen, activeGuideId,
      openGuide, showGuide, closeGuide,
    }}>
      {children}
    </PortalNavigationContext.Provider>
  );
}
