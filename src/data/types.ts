// ─────────────────────────────────────────────────────────────
// Ticaret Hukuku – Interactive Study Platform · Content Types
// Text markup convention (rendered by <RichText/>):
//   **Terim**  → highlighted legal term (bold + accent colour)
//   [[TTK md. 124]] → law-article badge
// ─────────────────────────────────────────────────────────────

export type FileId = 'file1' | 'file2';
export type Difficulty = 'kolay' | 'orta' | 'zor';

export interface Topic {
  id: string; // e.g. "f1-t3"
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
  /** Law articles cited in the slides for this topic, e.g. "TTK md. 124, f. 2" */
  articles?: string[];
  /** Optional external clarification NOT in the slides – shown in a separate box */
  externalNote?: string;
}

/** Stage 2 – bilingual Türkçe + العربية */
export interface BilingualItem {
  termTr: string; // Turkish legal term
  termAr: string; // Arabic equivalent
  tr: string; // Turkish sentence (faithful to the slides)
  ar: string; // Arabic meaning
  legal?: string; // Arabic: the legal intent / why it matters in exam
}

export interface BilingualSection {
  topicId: string;
  items: BilingualItem[];
}

/** Stage 3 – exam notes */
export interface NoteItem {
  tr: string; // Turkish (short)
  ar: string; // Arabic (short)
}

export interface ArticleNote {
  madde: string; // e.g. "TTK md. 124, f. 1"
  tr: string; // what it regulates (Turkish)
  ar: string; // Arabic
}

export interface TopicSummary {
  topicId: string;
  points: string[]; // "5 Dakikada Tekrar" bullet points (Arabic with Turkish terms)
}

export interface ExamNotes {
  tanimlar: NoteItem[]; // Önemli Tanımlar
  kavramlar: NoteItem[]; // Temel Kavramlar
  sartlar: NoteItem[]; // Hukuki Şartlar
  sonuclar: NoteItem[]; // Hukuki Sonuçlar
  istisnalar: NoteItem[]; // İstisnalar
  maddeler: ArticleNote[]; // Kanun Maddeleri
  karsilastirmalar: NoteItem[]; // Karşılaştırmalar
  ezber: NoteItem[]; // Ezberlenmesi Gerekenler
  summaries: TopicSummary[]; // 5 Dakikada Tekrar – per topic
}

/** Stage 4 – question bank */
export interface Question {
  id: string; // e.g. "f1-q01"
  topicId: string;
  difficulty: Difficulty;
  question: string; // Turkish
  options: [string, string, string, string, string]; // A–E, Turkish
  answer: 0 | 1 | 2 | 3 | 4; // index of correct option
  explanation: string; // Arabic
}

export interface Flashcard {
  id: string; // e.g. "f1-c01"
  topicId: string;
  termTr: string;
  defTr: string;
  ar: string;
}

export interface FileData {
  id: FileId;
  shortTitle: string;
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
  tanim: string; // Arabic (Turkish terms inline)
  sartlar: string;
  farklar: string;
  sonuclar: string;
}

export interface ComparisonTable {
  id: string;
  titleTr: string;
  titleAr: string;
  source: string; // which file(s)
  rows: ComparisonRow[];
}
