import type { FileData } from '../data/types';
import { stageKey, type ProgressState, type Stage } from './store';

export const STAGES: { key: Stage; tr: string; ar: string }[] = [
  { key: 'arabic', tr: 'Arapça Tam Anlatım', ar: 'الشرح العربي الكامل' },
  { key: 'bilingual', tr: 'Türkçe + Arapça', ar: 'الشرح المدمج' },
  { key: 'notes', tr: 'Sınav Notları', ar: 'أهم النقاط' },
  { key: 'questions', tr: 'Soru Bankası', ar: 'بنك الأسئلة' },
];

export function stageProgress(file: FileData, p: ProgressState, stage: Stage): number {
  if (stage === 'questions') {
    const total = file.questions.length;
    if (!total) return 0;
    const done = file.questions.filter((q) => p.answered[q.id]).length;
    return done / total;
  }
  const total = file.topics.length;
  const done = file.topics.filter((t) => p.completed.includes(stageKey(stage, t.id))).length;
  return total ? done / total : 0;
}

/** Overall file completion (0–1): average of the four stages */
export function fileProgress(file: FileData, p: ProgressState): number {
  const parts = STAGES.map((s) => stageProgress(file, p, s.key));
  return parts.reduce((a, b) => a + b, 0) / parts.length;
}

/** Topics that are completed in all three reading stages */
export function topicsStudied(file: FileData, p: ProgressState): number {
  return file.topics.filter((t) =>
    (['arabic', 'bilingual', 'notes'] as Stage[]).some((s) => p.completed.includes(stageKey(s, t.id))),
  ).length;
}

export const pct = (v: number) => Math.round(v * 100);

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const DIFF_LABEL: Record<string, { tr: string; ar: string; cls: string }> = {
  kolay: { tr: 'Kolay', ar: 'سهل', cls: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  orta: { tr: 'Orta', ar: 'متوسط', cls: 'bg-amber-50 text-amber-700 ring-amber-200' },
  zor: { tr: 'Zor', ar: 'صعب', cls: 'bg-rose-50 text-rose-700 ring-rose-200' },
};

export function levelOf(ratio: number): { tr: string; ar: string; cls: string; advice: string } {
  if (ratio >= 0.85)
    return { tr: 'Mükemmel', ar: 'ممتاز', cls: 'text-emerald-600', advice: 'مستواك ممتاز. راجع الأخطاء القليلة ثم انتقل إلى المراجعة السريعة قبل الامتحان.' };
  if (ratio >= 0.7)
    return { tr: 'İyi', ar: 'جيد', cls: 'text-sky-600', advice: 'مستوى جيد. ركّز على الموضوعات المذكورة أدناه وأعد حل أسئلتها.' };
  if (ratio >= 0.5)
    return { tr: 'Orta', ar: 'متوسط', cls: 'text-amber-600', advice: 'مستوى متوسط. أعد قراءة الشرح المدمج وملاحظات الامتحان للموضوعات الضعيفة.' };
  return { tr: 'Zayıf', ar: 'يحتاج إلى مراجعة', cls: 'text-rose-600', advice: 'تحتاج إلى مراجعة شاملة: ابدأ بالشرح العربي الكامل ثم البطاقات التعليمية ثم أعد الاختبار.' };
}
