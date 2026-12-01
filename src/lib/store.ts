import { useSyncExternalStore } from 'react';
import type { FileId } from '../data/types';

export type Stage = 'arabic' | 'bilingual' | 'notes' | 'questions';

export interface AnswerRecord {
  selected: number;
  correct: boolean;
  at: number;
}

export interface ExamResult {
  id: string;
  date: number;
  files: FileId[];
  difficulty: string;
  mode: 'normal' | 'mistakes';
  total: number;
  correct: number;
  durationSec: number;
  weakTopics: string[];
}

export interface ProgressState {
  version: 1;
  /** keys: `${stage}:${topicId}` */
  completed: string[];
  answered: Record<string, AnswerRecord>;
  wrongIds: string[];
  flashWrong: string[];
  flashKnown: string[];
  listenedIds: string[];
  exams: ExamResult[];
  last?: { route: string; label: string; at: number };
}

const KEY = 'ticaret-hukuku-progress-v1';

const empty = (): ProgressState => ({
  version: 1,
  completed: [],
  answered: {},
  wrongIds: [],
  flashWrong: [],
  flashKnown: [],
  listenedIds: [],
  exams: [],
});

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return { ...empty(), ...parsed, version: 1 };
  } catch {
    return empty();
  }
}

let state: ProgressState = load();
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function update(fn: (s: ProgressState) => ProgressState) {
  state = fn(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full / disabled – keep in memory */
  }
  emit();
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) {
      state = load();
      emit();
    }
  });
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, () => state);
}

export const stageKey = (stage: Stage, topicId: string) => `${stage}:${topicId}`;

const uniq = (arr: string[]) => Array.from(new Set(arr));

export const actions = {
  setCompleted(key: string, value: boolean) {
    update((s) => ({
      ...s,
      completed: value ? uniq([...s.completed, key]) : s.completed.filter((k) => k !== key),
    }));
  },
  recordAnswers(records: { id: string; selected: number; correct: boolean }[]) {
    update((s) => {
      const answered = { ...s.answered };
      let wrong = [...s.wrongIds];
      const now = Date.now();
      for (const r of records) {
        answered[r.id] = { selected: r.selected, correct: r.correct, at: now };
        if (r.correct) wrong = wrong.filter((w) => w !== r.id);
        else wrong.push(r.id);
      }
      return { ...s, answered, wrongIds: uniq(wrong) };
    });
  },
  removeWrong(id: string) {
    update((s) => ({ ...s, wrongIds: s.wrongIds.filter((w) => w !== id) }));
  },
  clearWrong() {
    update((s) => ({ ...s, wrongIds: [] }));
  },
  markFlash(id: string, known: boolean) {
    update((s) => ({
      ...s,
      flashKnown: known ? uniq([...s.flashKnown, id]) : s.flashKnown.filter((x) => x !== id),
      flashWrong: known ? s.flashWrong.filter((x) => x !== id) : uniq([...s.flashWrong, id]),
    }));
  },
  resetFlash() {
    update((s) => ({ ...s, flashKnown: [], flashWrong: [] }));
  },
  markListened(topicId: string) {
    update((s) => ({ ...s, listenedIds: uniq([...s.listenedIds, topicId]) }));
  },
  addExam(r: ExamResult) {
    update((s) => ({ ...s, exams: [r, ...s.exams].slice(0, 50) }));
  },
  setLast(route: string, label: string) {
    if (state.last?.route === route) return;
    update((s) => ({ ...s, last: { route, label, at: Date.now() } }));
  },
  resetAll() {
    update(() => empty());
  },
};
