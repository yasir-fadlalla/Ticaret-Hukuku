import { file1Topics, file2Topics } from './topics';
import { file1Arabic } from './file1/arabic';
import { file1Bilingual } from './file1/bilingual';
import { file1Notes } from './file1/notes';
import { file1Questions } from './file1/questions';
import { file1Flashcards } from './file1/flashcards';
import { file2Arabic } from './file2/arabic';
import { file2Bilingual } from './file2/bilingual';
import { file2Notes } from './file2/notes';
import { file2Questions } from './file2/questions';
import { file2Flashcards } from './file2/flashcards';
import type { FileData, FileId, Flashcard, Question, Topic } from './types';

export const file1: FileData = {
  id: 'file1',
  shortTitle: 'Dosya 1',
  titleTr: 'Şirket Kavramı ve Unsurları · Adi Şirket',
  titleAr: 'مفهوم الشركة وأركانها · الشركة البسيطة',
  sourceName: 'Slayt 10 – Ticaret Hukuku Bilgisi (Şirket Kavramı ve Unsurları, Adi Şirket)',
  topics: file1Topics,
  arabic: file1Arabic,
  bilingual: file1Bilingual,
  notes: file1Notes,
  questions: file1Questions,
  flashcards: file1Flashcards,
};

export const file2: FileData = {
  id: 'file2',
  shortTitle: 'Dosya 2',
  titleTr: 'Ticaret Şirketleri · Genel Hükümler',
  titleAr: 'الشركات التجارية · الأحكام العامة',
  sourceName: 'Slayt 11 – Ticaret Hukuku Bilgisi (Ticaret Şirketleri Genel Hükümler)',
  topics: file2Topics,
  arabic: file2Arabic,
  bilingual: file2Bilingual,
  notes: file2Notes,
  questions: file2Questions,
  flashcards: file2Flashcards,
};

export const files: FileData[] = [file1, file2];

export const getFile = (id: string): FileData | undefined => files.find((f) => f.id === id);

export const allTopics: Topic[] = [...file1Topics, ...file2Topics];
export const topicById: Record<string, Topic> = Object.fromEntries(allTopics.map((t) => [t.id, t]));

export const allQuestions: Question[] = [...file1Questions, ...file2Questions];
export const questionById: Record<string, Question> = Object.fromEntries(allQuestions.map((q) => [q.id, q]));

export const allFlashcards: Flashcard[] = [...file1Flashcards, ...file2Flashcards];

export const fileOfTopic = (topicId: string): FileId => (topicId.startsWith('f1') ? 'file1' : 'file2');
