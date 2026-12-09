"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { initial, readProgress, writeProgress, type Progress } from "@/lib/progress";

const ProgressContext = createContext({
  progress: initial,
  ready: false,
  save: (() => {}) as (update: (state: Progress) => Progress) => void,
});

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState(initial);
  const [ready, setReady] = useState(false);
  const [memoryOnly, setMemoryOnly] = useState(false);
  useEffect(() => {
    const refresh = () => void readProgress().then(setProgress).catch(() => setMemoryOnly(true)).finally(() => setReady(true));
    refresh();
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, []);
  const save = useCallback((update: (state: Progress) => Progress) => {
    void writeProgress(update).then(setProgress).catch(() => {
      setMemoryOnly(true);
      setProgress(update);
    });
  }, []);
  return <ProgressContext.Provider value={{ progress, ready, save }}>
    {memoryOnly && <p className="storage-alert" role="status">Browser storage is unavailable. Changes may be lost when you close this page.</p>}
    {children}
  </ProgressContext.Provider>;
}

export const useProgress = () => useContext(ProgressContext);
