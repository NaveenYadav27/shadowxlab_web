import { useCallback, useEffect, useMemo, useState } from "react";
import { useAccess } from "@/hooks/useAccess";

interface StoredState<T> {
  value: T;
  updatedAt: string;
}

const COURSE_STATE_PREFIX = "shadowxlab:course-state";

const readStoredState = <T,>(key: string): { found: boolean; value: T | null } => {
  if (typeof window === "undefined") return { found: false, value: null };

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return { found: false, value: null };

    const parsed = JSON.parse(raw) as Partial<StoredState<T>> | T;
    if (parsed && typeof parsed === "object" && "value" in parsed) {
      return { found: true, value: (parsed as StoredState<T>).value };
    }

    return { found: true, value: parsed as T };
  } catch {
    return { found: false, value: null };
  }
};

const writeStoredState = <T,>(key: string, value: T) => {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(key, JSON.stringify({ value, updatedAt: new Date().toISOString() }));
  } catch {
    // Keep the course experience usable if localStorage is blocked or full.
  }
};

const getStateKeys = (scopeKey: string, userId?: string | null) => {
  const legacyKey = `${COURSE_STATE_PREFIX}:${scopeKey}`;
  const scopedKey = userId ? `${COURSE_STATE_PREFIX}:${userId}:${scopeKey}` : legacyKey;
  return { scopedKey, legacyKey };
};

const readBestState = <T,>(scopeKey: string, initialValue: T, userId?: string | null): T => {
  const { scopedKey, legacyKey } = getStateKeys(scopeKey, userId);
  const scoped = readStoredState<T>(scopedKey);
  if (scoped.found) return scoped.value ?? initialValue;

  const legacy = readStoredState<T>(legacyKey);
  if (legacy.found) return legacy.value ?? initialValue;

  return initialValue;
};

export const usePersistentCourseState = <T,>(scopeKey: string, initialValue: T) => {
  const { user } = useAccess();
  const userId = user?.id ?? null;

  const storageKey = useMemo(() => getStateKeys(scopeKey, userId).scopedKey, [scopeKey, userId]);
  const [state, setState] = useState<T>(() => readBestState(scopeKey, initialValue, userId));
  const [hydratedKey, setHydratedKey] = useState(storageKey);

  useEffect(() => {
    const restored = readStoredState<T>(storageKey);
    if (restored.found) {
      setState(restored.value ?? initialValue);
      setHydratedKey(storageKey);
      return;
    }

    const legacy = readStoredState<T>(getStateKeys(scopeKey, null).legacyKey);
    if (legacy.found) {
      setState(legacy.value ?? initialValue);
      setHydratedKey(storageKey);
      return;
    }

    setState(initialValue);
    setHydratedKey(storageKey);
  }, [initialValue, scopeKey, storageKey]);

  useEffect(() => {
    if (hydratedKey !== storageKey) return;
    writeStoredState(storageKey, state);
  }, [hydratedKey, state, storageKey]);

  const clearState = useCallback(() => {
    setState(initialValue);
    if (typeof window === "undefined") return;

    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore localStorage failures.
    }
  }, [initialValue, storageKey]);

  return [state, setState, clearState] as const;
};