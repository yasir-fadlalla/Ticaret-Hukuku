// ─────────────────────────────────────────────────────────────
// Ticaret Hukuku – Interactive Study Platform · Content Types
// Covers all 9 course files (Slayt 10 through Slayt 18)
// Text markup convention (rendered by <RichText/>):
//   **Terim**        → highlighted legal term (bold + accent colour)
//   [[TTK md. 124]]  → law-article badge
// ─────────────────────────────────────────────────────────────

export type FileId =
  | 'file1'
  | 'file2'
  | 'file3'
  | 'file4'
  | 'file5'
  | 'file6'
  | 'file7'
  | 'file8'
  | 'file9';

export type Difficulty = 'kolay' | 'orta' | 'zor';

export interface Topic {
  id: string; // e.g. "f3-t1"
  titleTr: string;
  titleAr: string;
}

/** Stage 1 – full Arabic explanation, one per topic */
export interface ArabicSection {
  topicId: string;
  /** Arabic paragraphs (may contain **term** and [[article]] markup) */
  paragraphs: string[];
  /** Practical examples in Arabic (illustrative scenarios) */
  examples?: string[];
  /** Law articles cited in the slides for this topic, e.g. "TTK md. 211" */
  articles?: string[];
  /** Optional external clarification NOT in the slides – shown in a separate box */
  externalNote?: string;
}

/** Stage 2 – bilingual Türkçe + العربية */
export interface BilingualItem {
  termTr: string;
  termAr: string;
  tr: string;
  ar: string;
  legal?: string;
}

export interface BilingualSection {
  topicId: string;
  items: BilingualItem[];
}

/** Stage 3 – exam notes */
export interface NoteItem {
  tr: string;
  ar: string;
}

export interface ArticleNote {
  madde: string;
  tr: string;
  ar: string;
}

export interface TopicSummary {
  topicId: string;
  points: string[];
}

export interface ExamNotes {
  tanimlar: NoteItem[];
  kavramlar: NoteItem[];
  sartlar: NoteItem[];
  sonuclar: NoteItem[];
  istisnalar: NoteItem[];
  maddeler: ArticleNote[];
  karsilastirmalar: NoteItem[];
  ezber: NoteItem[];
  summaries: TopicSummary[];
}

/** Stage 4 – question bank */
export interface Question {
  id: string;
  topicId: string;
  difficulty: Difficulty;
  question: string;
  options: [string, string, string, string, string];
  answer: 0 | 1 | 2 | 3 | 4;
  explanation: string;
}

export interface Flashcard {
  id: string;
  topicId: string;
  termTr: string;
  defTr: string;
  ar: string;
}

export interface FileData {
  id: FileId;
  slaytNo: number; // 10 .. 18
  shortTitle: string; // e.g. "Slayt 12"
  labelAr: string; // e.g. "الملف 3 (سلايد 12)"
  titleTr: string;
  titleAr: string;
  sourceName: string;
  topics: Topic[];
  arabic: ArabicSection[];
  bilingual: BilingualSection[];
  notes: ExamNotes;
  questions: Question[];
  flashcards: Flashcard[];
}

export interface ComparisonRow {
  termTr: string;
  termAr: string;
  tanim: string;
  sartlar: string;
  farklar: string;
  sonuclar: string;
}

export interface ComparisonTable {
  id: string;
  titleTr: string;
  titleAr: string;
  source: string;
  rows: ComparisonRow[];
}
