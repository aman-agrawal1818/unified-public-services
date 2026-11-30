export type Language = 'en' | 'hi';

export type InstitutionCategoryId =
  | 'financial'
  | 'postal'
  | 'civic'
  | 'utilities'
  | 'health'
  | 'education'
  | 'transport';

export interface ServiceDoc {
  /** Form or document name the citizen mentions */
  name: string;
  /** Keywords that trigger this document's explanation */
  keywords: string[];
  /** Ordered, step-by-step filling guidance */
  steps: string[];
  documents: string[];
  eligibility: string;
}

export interface Service {
  name: string;
  keywords: string[];
  summary: string;
  /** Optional deep guidance for the flagship services */
  doc?: ServiceDoc;
}

export interface CommonProblem {
  title: string;
  description: string;
}

export interface Institution {
  id: string;
  name: string;
  shortName: string;
  categoryId: InstitutionCategoryId;
  tagline: string;
  description: string;
  icon: string; // lucide icon name resolved in a registry
  accent: string; // tailwind text color class
  /** Institution-level trigger words (name, hindi transliteration) */
  keywords: string[];
  services: Service[];
  commonProblems: CommonProblem[];
}

export interface IntentResult {
  institutionId: string | null;
  service: Service | null;
  /** Only complaint-relevant matches set this */
  confidence: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  ts: number;
  /** Attached structured guidance for assistant replies */
  meta?: {
    institutionId?: string;
    steps?: string[];
    documents?: string[];
    eligibility?: string;
    quickReplies?: string[];
  };
}

export interface ComplaintDraft {
  id: string;
  institutionId: string | null;
  department: string;
  description: string;
  date: string;
  time: string;
  location: string;
  severity: 'low' | 'medium' | 'high';
}

export interface HistoryEntry {
  id: string;
  kind: 'help' | 'complaint';
  title: string;
  institutionId: string | null;
  institutionName: string;
  excerpt: string;
  messages?: ChatMessage[];
  complaint?: ComplaintDraft;
  ts: number;
}
