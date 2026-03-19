import React, { createContext, useContext, useState, useCallback } from 'react';

interface PortalNavigationContextType {
  activeView: string;
  setActiveView: (view: string) => void;
  navigateTo: (view: string | { module: string; environment?: string }) => void;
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

  const navigateTo = useCallback((view: string | { module: string; environment?: string }) => {
    if (typeof view === 'string') {
      setActiveView(view);
    } else {
      setActiveView(view.module);
    }
  }, []);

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
