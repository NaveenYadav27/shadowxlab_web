import React, { createContext, useContext, useState, useCallback } from 'react';

interface PortalNavigationContextType {
  activeView: string;
  setActiveView: (view: string) => void;
  navigateTo: (view: string) => void;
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

  const openGuide = useCallback((guideId: string) => {
    setActiveGuideId(guideId);
    setIsGuideOpen(true);
  }, []);

  const closeGuide = useCallback(() => {
    setIsGuideOpen(false);
    setActiveGuideId(null);
  }, []);

  return (
    <PortalNavigationContext.Provider value={{
      activeView, setActiveView,
      isGuideOpen, activeGuideId,
      openGuide, closeGuide,
    }}>
      {children}
    </PortalNavigationContext.Provider>
  );
}
