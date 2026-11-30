import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { HistoryEntry, Language } from '@/data/types';
import { loadHistory, loadPrefs, saveHistory, savePrefs, type Prefs } from '@/lib/storage';

interface AppState {
  lang: Language;
  setLang: (l: Language) => void;
  autoSpeak: boolean;
  setAutoSpeak: (v: boolean) => void;
  history: HistoryEntry[];
  addEntry: (entry: HistoryEntry) => void;
  removeEntry: (id: string) => void;
  clearHistory: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(() => loadPrefs());
  const [history, setHistory] = useState<HistoryEntry[]>(() => loadHistory());

  useEffect(() => {
    savePrefs(prefs);
  }, [prefs]);

  const addEntry = useCallback((entry: HistoryEntry) => {
    setHistory((prev) => [entry, ...prev].slice(0, 60));
  }, []);

  const removeEntry = useCallback((id: string) => {
    setHistory((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const clearHistory = useCallback(() => setHistory([]), []);

  const value = useMemo<AppState>(
    () => ({
      lang: prefs.lang,
      setLang: (l) => setPrefs((p) => ({ ...p, lang: l })),
      autoSpeak: prefs.autoSpeak,
      setAutoSpeak: (v) => setPrefs((p) => ({ ...p, autoSpeak: v })),
      history,
      addEntry,
      removeEntry,
      clearHistory,
    }),
    [prefs, history, addEntry, removeEntry, clearHistory],
  );

  // Persist history on change
  useEffect(() => {
    saveHistory(history);
  }, [history]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
