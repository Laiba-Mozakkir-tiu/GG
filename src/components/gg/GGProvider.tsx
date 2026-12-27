import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createDefaultState, reviveState, type GGState } from "@/lib/gg-state";

const STORAGE_KEY = "gg-grow-good-state-v1";

type GGContextValue = {
  state: GGState;
  /** True once the saved state has been read in the browser. */
  ready: boolean;
  update: (fn: (prev: GGState) => GGState) => void;
};

const GGContext = createContext<GGContextValue | null>(null);

export function GGProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GGState>(createDefaultState);
  const [ready, setReady] = useState(false);
  const lastWritten = useRef<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        lastWritten.current = raw;
        setState(reviveState(JSON.parse(raw)));
      }
    } catch {
      // Unreadable storage: keep defaults.
    }
    setReady(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      try {
        lastWritten.current = e.newValue;
        setState(reviveState(JSON.parse(e.newValue)));
      } catch {
        // Ignore a malformed write from another tab.
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const serialized = JSON.stringify(state);
    if (serialized === lastWritten.current) return;
    lastWritten.current = serialized;
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Storage full or blocked: state still works for this tab.
    }
  }, [state, ready]);

  const update = useCallback((fn: (prev: GGState) => GGState) => setState(fn), []);
  const value = useMemo(() => ({ state, ready, update }), [state, ready, update]);

  return <GGContext.Provider value={value}>{children}</GGContext.Provider>;
}

export function useGG(): GGContextValue {
  const ctx = useContext(GGContext);
  if (!ctx) throw new Error("useGG must be used inside GGProvider");
  return ctx;
}
