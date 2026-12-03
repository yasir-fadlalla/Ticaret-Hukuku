import {
  file1Topics,
  file2Topics,
  file3Topics,
  file4Topics,
  file5Topics,
  file6Topics,
  file7Topics,
  file8Topics,
  file9Topics,
} from './topics';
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

import { file3Arabic } from './file3/arabic';
import { file3Bilingual } from './file3/bilingual';
import { file3Notes } from './file3/notes';
import { file3Questions } from './file3/questions';
import { file3Flashcards } from './file3/flashcards';

import { file4Arabic } from './file4/arabic';
import { file4Bilingual } from './file4/bilingual';
import { file4Notes } from './file4/notes';
import { file4Questions } from './file4/questions';
import { file4Flashcards } from './file4/flashcards';

import { file5Arabic } from './file5/arabic';
import { file5Bilingual } from './file5/bilingual';
import { file5Notes } from './file5/notes';
import { file5Questions } from './file5/questions';
import { file5Flashcards } from './file5/flashcards';

import { file6Arabic } from './file6/arabic';
import { file6Bilingual } from './file6/bilingual';
import { file6Notes } from './file6/notes';
import { file6Questions } from './file6/questions';
import { file6Flashcards } from './file6/flashcards';

import { file7Arabic } from './file7/arabic';
import { file7Bilingual } from './file7/bilingual';
import { file7Notes } from './file7/notes';
import { file7Questions } from './file7/questions';
import { file7Flashcards } from './file7/flashcards';

import { file8Arabic } from './file8/arabic';
import { file8Bilingual } from './file8/bilingual';
import { file8Notes } from './file8/notes';
import { file8Questions } from './file8/questions';
import { file8Flashcards } from './file8/flashcards';

import { file9Arabic } from './file9/arabic';
import { file9Bilingual } from './file9/bilingual';
import { file9Notes } from './file9/notes';
import { file9Questions } from './file9/questions';
import { file9Flashcards } from './file9/flashcards';

import type { FileData, FileId, Flashcard, Question, Topic } from './types';

export const file1: FileData = {
  id: 'file1',
  slaytNo: 10,
  shortTitle: 'Slayt 10',
  labelAr: 'الملف 1 (سلايد 10)',
  titleTr: 'Şirket Kavramı ve Unsurları · Adi Şirket',
  titleAr: 'مفهوم الشركة وأركانها · الشركة البسيطة',
  sourceName: 'Slayt 10 – Şirket Kavramı ve Unsurları, Adi Şirket',
  topics: file1Topics,
  arabic: file1Arabic,
  bilingual: file1Bilingual,
  notes: file1Notes,
  questions: file1Questions,
  flashcards: file1Flashcards,
};

export const file2: FileData = {
  id: 'file2',
  slaytNo: 11,
  shortTitle: 'Slayt 11',
  labelAr: 'الملف 2 (سلايد 11)',
  titleTr: 'Ticaret Şirketleri · Genel Hükümler',
  titleAr: 'الشركات التجارية · الأحكام العامة والاندماج والانقسام والتحويل',
  sourceName: 'Slayt 11 – Ticaret Şirketleri Genel Hükümler',
  topics: file2Topics,
  arabic: file2Arabic,
  bilingual: file2Bilingual,
  notes: file2Notes,
  questions: file2Questions,
  flashcards: file2Flashcards,
};

export const file3: FileData = {
  id: 'file3',
  slaytNo: 12,
  shortTitle: 'Slayt 12',
  labelAr: 'الملف 3 (سلايد 12)',
  titleTr: 'Kollektif Şirket',
  titleAr: 'شركة التضامن (التأسيس، الإدارة، المسؤولية، الانقضاء)',
  sourceName: 'Slayt 12 – Kollektif Şirket',
  topics: file3Topics,
  arabic: file3Arabic,
  bilingual: file3Bilingual,
  notes: file3Notes,
  questions: file3Questions,
  flashcards: file3Flashcards,
};

export const file4: FileData = {
  id: 'file4',
  slaytNo: 13,
  shortTitle: 'Slayt 13',
  labelAr: 'الملف 4 (سلايد 13)',
  titleTr: 'Komandit Şirket',
  titleAr: 'شركة التوصية العادية (المتضامن والموصي والمسؤولية)',
  sourceName: 'Slayt 13 – Komandit Şirket',
  topics: file4Topics,
  arabic: file4Arabic,
  bilingual: file4Bilingual,
  notes: file4Notes,
  questions: file4Questions,
  flashcards: file4Flashcards,
};

export const file5: FileData = {
  id: 'file5',
  slaytNo: 14,
  shortTitle: 'Slayt 14',
  labelAr: 'الملف 5 (سلايد 14)',
  titleTr: 'Anonim Şirket · Özellikleri ve Kuruluşu',
  titleAr: 'شركة المساهمة: الخصائص وأنظمة رأس المال والتأسيس',
  sourceName: 'Slayt 14 – Anonim Şirket Kuruluş ve Özellikler',
  topics: file5Topics,
  arabic: file5Arabic,
  bilingual: file5Bilingual,
  notes: file5Notes,
  questions: file5Questions,
  flashcards: file5Flashcards,
};

export const file6: FileData = {
  id: 'file6',
  slaytNo: 15,
  shortTitle: 'Slayt 15',
  labelAr: 'الملف 6 (سلايد 15)',
  titleTr: 'Anonim Şirket · Organlar (Genel Kurul ve Yönetim Kurulu)',
  titleAr: 'شركة المساهمة: الأجهزة (الجمعية العامة ومجلس الإدارة)',
  sourceName: 'Slayt 15 – Anonim Şirket Organlar',
  topics: file6Topics,
  arabic: file6Arabic,
  bilingual: file6Bilingual,
  notes: file6Notes,
  questions: file6Questions,
  flashcards: file6Flashcards,
};

export const file7: FileData = {
  id: 'file7',
  slaytNo: 16,
  shortTitle: 'Slayt 16',
  labelAr: 'الملف 7 (سلايد 16)',
  titleTr: 'Anonim Şirket · Denetim, Sermaye Artırımı ve Pay Sahipliği',
  titleAr: 'شركة المساهمة: التدقيق، زيادة رأس المال، وحقوق المساهمين والأقلية',
  sourceName: 'Slayt 16 – Anonim Şirket Denetim, Esas Sözleşme Değişiklikleri, Pay Sahipliği',
  topics: file7Topics,
  arabic: file7Arabic,
  bilingual: file7Bilingual,
  notes: file7Notes,
  questions: file7Questions,
  flashcards: file7Flashcards,
};

export const file8: FileData = {
  id: 'file8',
  slaytNo: 17,
  shortTitle: 'Slayt 17',
  labelAr: 'الملف 8 (سلايد 17)',
  titleTr: 'Anonim Şirket · Menkul Kıymetler, Pay Devri, İbra ve Sorumluluk',
  titleAr: 'شركة المساهمة: الأوراق المالية، تداول الأسهم، الإبراء والمسؤولية',
  sourceName: 'Slayt 17 – Anonim Şirket Menkul Kıymetler, Tasfiye, Sona Erme, Sorumluluk',
  topics: file8Topics,
  arabic: file8Arabic,
  bilingual: file8Bilingual,
  notes: file8Notes,
  questions: file8Questions,
  flashcards: file8Flashcards,
};

export const file9: FileData = {
  id: 'file9',
  slaytNo: 18,
  shortTitle: 'Slayt 18',
  labelAr: 'الملف 9 (سلايد 18)',
  titleTr: 'Limited Şirket',
  titleAr: 'الشركة ذات المسؤولية المحدودة ومقارنتها بالمساهمة',
  sourceName: 'Slayt 18 – Limited Şirket',
  topics: file9Topics,
  arabic: file9Arabic,
  bilingual: file9Bilingual,
  notes: file9Notes,
  questions: file9Questions,
  flashcards: file9Flashcards,
};

export const files: FileData[] = [
  file1,
  file2,
  file3,
  file4,
  file5,
  file6,
  file7,
  file8,
  file9,
];

export const getFile = (id: string): FileData | undefined => files.find((f) => f.id === id);

export const allTopics: Topic[] = files.flatMap((f) => f.topics);
export const topicById: Record<string, Topic> = Object.fromEntries(allTopics.map((t) => [t.id, t]));

export const allQuestions: Question[] = files.flatMap((f) => f.questions);
export const questionById: Record<string, Question> = Object.fromEntries(allQuestions.map((q) => [q.id, q]));

export const allFlashcards: Flashcard[] = files.flatMap((f) => f.flashcards);

export const fileOfTopic = (topicId: string): FileId => {
  const m = topicId.match(/^f(\d+)-/);
  return (m ? `file${m[1]}` : 'file1') as FileId;
};
