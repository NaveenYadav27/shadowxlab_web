import { useCallback, useMemo } from "react";
import { usePersistentCourseState } from "@/hooks/usePersistentCourseState";

interface ModuleWorkspaceState {
  started: boolean;
  activeTab: string;
}

const getStorageKey = (moduleId: number) => `shadowxlab:soc-module:${moduleId}:workspace`;

const readWorkspaceState = (moduleId: number, defaultTab: string): ModuleWorkspaceState => {
  if (typeof window === "undefined") {
    return { started: false, activeTab: defaultTab };
  }

  try {
    const raw = window.localStorage.getItem(getStorageKey(moduleId));
    if (!raw) return { started: false, activeTab: defaultTab };

    const parsed = JSON.parse(raw) as Partial<ModuleWorkspaceState>;
    return {
      started: parsed.started === true,
      activeTab: typeof parsed.activeTab === "string" ? parsed.activeTab : defaultTab,
    };
  } catch {
    return { started: false, activeTab: defaultTab };
  }
};

export const usePersistentModuleWorkspace = (moduleId: number, defaultTab = "knowledge") => {
  const initialState = useMemo(() => readWorkspaceState(moduleId, defaultTab), [moduleId, defaultTab]);
  const [state, setState, clearState] = usePersistentCourseState<ModuleWorkspaceState>(
    `soc-module:${moduleId}:workspace`,
    initialState,
  );

  const setStarted = useCallback((started: boolean) => {
    setState((current) => ({ ...current, started }));
  }, []);

  const setActiveTab = useCallback((activeTab: string) => {
    setState((current) => ({ ...current, activeTab, started: true }));
  }, []);

  const resetWorkspace = useCallback(() => {
    clearState();
  }, [clearState]);

  return {
    started: state.started,
    activeTab: state.activeTab,
    setStarted,
    setActiveTab,
    resetWorkspace,
  };
};