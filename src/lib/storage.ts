import type { ChatMessage, ComplaintDraft, HistoryEntry, Language } from '@/data/types';

const HISTORY_KEY = 'upsp:history';
const PREFS_KEY = 'upsp:prefs';
const DRAFT_KEY = 'upsp:complaint-draft';

export interface Prefs {
  lang: Language;
  autoSpeak: boolean;
}

const DEFAULT_PREFS: Prefs = { lang: 'en', autoSpeak: true };

export function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HistoryEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistory(entries: HistoryEntry[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(entries.slice(0, 60)));
  } catch {
    /* storage full or unavailable — demo history is non-critical */
  }
}

export function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...(JSON.parse(raw) as Partial<Prefs>) };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePrefs(prefs: Prefs): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    /* non-critical */
  }
}

export function loadDraft(): ComplaintDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? (JSON.parse(raw) as ComplaintDraft) : null;
  } catch {
    return null;
  }
}

export function saveDraft(draft: ComplaintDraft | null): void {
  try {
    if (draft) localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    else localStorage.removeItem(DRAFT_KEY);
  } catch {
    /* non-critical */
  }
}

export function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export function makeMessage(role: ChatMessage['role'], text: string, meta?: ChatMessage['meta']): ChatMessage {
  return { id: uid(), role, text, ts: Date.now(), meta };
}
