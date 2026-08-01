import { useCallback, useMemo, useState } from "react";
import { usePersistentCourseState } from "@/hooks/usePersistentCourseState";

interface ModuleWorkspaceState {
  activeTab: string;
}

const getStorageKey = (moduleId: number) => `shadowxlab:soc-module:${moduleId}:workspace`;

const readWorkspaceState = (moduleId: number, defaultTab: string): ModuleWorkspaceState => {
  if (typeof window === "undefined") {
    return { activeTab: defaultTab };
  }

  try {
    const raw = window.localStorage.getItem(getStorageKey(moduleId));
    if (!raw) return { activeTab: defaultTab };

    const parsed = JSON.parse(raw) as Partial<ModuleWorkspaceState>;
    return {
      activeTab: typeof parsed.activeTab === "string" ? parsed.activeTab : defaultTab,
    };
  } catch {
    return { activeTab: defaultTab };
  }
};

/**
 * Module workspace state.
 * NOTE: `started` is intentionally session-scoped (not persisted) so that every
 * entry into a module lands on the Overview / Objectives / Lab briefing page.
 * Only the last active tab is persisted so returning students resume the right view.
 */
export const usePersistentModuleWorkspace = (moduleId: number, defaultTab = "knowledge") => {
  const initialState = useMemo(() => readWorkspaceState(moduleId, defaultTab), [moduleId, defaultTab]);
  const [state, setState, clearState] = usePersistentCourseState<ModuleWorkspaceState>(
    `soc-module:${moduleId}:workspace`,
    initialState,
  );

  const [started, setStarted] = useState(false);

  const setActiveTab = useCallback((activeTab: string) => {
    setState((current) => ({ ...current, activeTab }));
    setStarted(true);
  }, [setState]);

  const resetWorkspace = useCallback(() => {
    clearState();
    setStarted(false);
  }, [clearState]);

  return {
    started,
    activeTab: state.activeTab,
    setStarted,
    setActiveTab,
    resetWorkspace,
  };
};
