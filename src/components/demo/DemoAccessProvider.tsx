// ============================================================================
// DemoAccessProvider — Global time-limited demo access for public visitors
// Unauthenticated users get 10 minutes of full platform access.
// Timer persists across page navigations via localStorage.
// ============================================================================

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { useAccess } from '@/hooks/useAccess';

const DEMO_DURATION_MS = 10 * 60 * 1000; // 10 minutes
const STORAGE_KEY = 'sxl-demo-start';

interface DemoAccessContextType {
  isDemoMode: boolean;       // true = unauthenticated user browsing the platform
  demoExpired: boolean;      // true = 10 min timer ran out
  demoTimeLeft: number;      // ms remaining
  demoProgress: number;      // 0–100 percent used
  startDemo: () => void;     // explicitly start the demo timer
  resetDemo: () => void;     // clear & restart (admin/debug)
}

const DemoAccessContext = createContext<DemoAccessContextType>({
  isDemoMode: false,
  demoExpired: false,
  demoTimeLeft: DEMO_DURATION_MS,
  demoProgress: 0,
  startDemo: () => {},
  resetDemo: () => {},
});

export const useDemoAccess = () => useContext(DemoAccessContext);

export const DemoAccessProvider = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAccess();
  const [demoStart, setDemoStart] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(DEMO_DURATION_MS);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  // Load saved start time
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setDemoStart(parseInt(saved, 10));
    }
  }, []);

  // Timer tick
  useEffect(() => {
    if (user || !demoStart) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    const tick = () => {
      const elapsed = Date.now() - demoStart;
      const remaining = Math.max(0, DEMO_DURATION_MS - elapsed);
      setTimeLeft(remaining);
    };

    tick();
    intervalRef.current = setInterval(tick, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [user, demoStart]);

  const startDemo = useCallback(() => {
    if (demoStart) return; // already started
    const now = Date.now();
    localStorage.setItem(STORAGE_KEY, String(now));
    setDemoStart(now);
  }, [demoStart]);

  const resetDemo = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setDemoStart(null);
    setTimeLeft(DEMO_DURATION_MS);
  }, []);

  const isDemoMode = !loading && !user;
  const demoExpired = isDemoMode && demoStart !== null && timeLeft <= 0;
  const demoProgress = demoStart ? Math.min(100, ((DEMO_DURATION_MS - timeLeft) / DEMO_DURATION_MS) * 100) : 0;

  return (
    <DemoAccessContext.Provider value={{
      isDemoMode,
      demoExpired,
      demoTimeLeft: timeLeft,
      demoProgress,
      startDemo,
      resetDemo,
    }}>
      {children}
    </DemoAccessContext.Provider>
  );
};
