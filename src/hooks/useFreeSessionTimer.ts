import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "university_free_session";
const MAX_SECONDS = 2 * 60 * 60; // 2 hours

interface SessionData {
  startedAt: number; // epoch ms
  totalUsed: number; // seconds accumulated before current visit
}

export function useFreeSessionTimer() {
  const [elapsed, setElapsed] = useState(0);
  const [expired, setExpired] = useState(false);

  const getSession = useCallback((): SessionData => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return { startedAt: Date.now(), totalUsed: 0 };
  }, []);

  useEffect(() => {
    const session = getSession();
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    }

    const tick = () => {
      const now = Date.now();
      const currentVisitSeconds = Math.floor((now - session.startedAt) / 1000);
      const total = session.totalUsed + currentVisitSeconds;
      setElapsed(total);
      if (total >= MAX_SECONDS) setExpired(true);
    };

    tick();
    const id = setInterval(tick, 1000);

    // Save accumulated time on unmount / tab close
    const save = () => {
      const now = Date.now();
      const currentVisitSeconds = Math.floor((now - session.startedAt) / 1000);
      const updated: SessionData = {
        startedAt: Date.now(),
        totalUsed: session.totalUsed + currentVisitSeconds,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    };

    window.addEventListener("beforeunload", save);
    return () => {
      clearInterval(id);
      save();
      window.removeEventListener("beforeunload", save);
    };
  }, [getSession]);

  const remaining = Math.max(0, MAX_SECONDS - elapsed);
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const formatted = `${minutes}:${String(seconds).padStart(2, "0")}`;
  const percent = Math.min(100, (elapsed / MAX_SECONDS) * 100);

  return { elapsed, remaining, expired, formatted, percent };
}
