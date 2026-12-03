import { useEffect, useState } from 'react';
import {
  GraduationCap,
  Play,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  AlertTriangle,
} from 'lucide-react';
import { allQuestions, files, fileOfTopic, topicById } from '../data';
import type { FileId, Question } from '../data/types';
import { actions, useProgress } from '../lib/store';
import { DIFF_LABEL, LETTERS, levelOf, pct, shuffle } from '../lib/progress';
import { navigate } from '../lib/router';
import { PageHeader, ProgressBar, ProgressRing } from '../components/ui';
import { RichText, Tr } from '../components/RichText';

type Phase = 'setup' | 'running' | 'result';

export default function ExamSimulator() {
  const p = useProgress();
  const [phase, setPhase] = useState<Phase>('setup');
  const [scopeMode, setScopeMode] = useState<'all' | 'custom' | 'mistakes'>('all');
  const [selectedFiles, setSelectedFiles] = useState<FileId[]>(files.map((f) => f.id));
  const [diffChoice, setDiffChoice] = useState<'all' | 'kolay' | 'orta' | 'zor'>('all');
  const [countChoice, setCountChoice] = useState<number>(25);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [startedAt, setStartedAt] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, startedAt]);

  const toggleFile = (fid: FileId) => {
    setScopeMode('custom');
    setSelectedFiles((prev) => (prev.includes(fid) ? (prev.length > 1 ? prev.filter((x) => x !== fid) : prev) : [...prev, fid]));
  };

  const getPool = () => {
    let pool: Question[] =
      scopeMode === 'mistakes'
        ? allQuestions.filter((q) => p.wrongIds.includes(q.id))
        : scopeMode === 'custom'
          ? files.filter((f) => selectedFiles.includes(f.id)).flatMap((f) => f.questions)
          : allQuestions;
    if (diffChoice !== 'all') pool = pool.filter((q) => q.difficulty === diffChoice);
    return pool;
  };

  const pool = getPool();

  const startExam = (customQuestions?: Question[]) => {
    const maxLen = countChoice === 999 ? pool.length : Math.min(countChoice, pool.length);
    const list = customQuestions ?? shuffle(pool).slice(0, maxLen);
    if (list.length === 0) return;
    setQuestions(list);
    setAnswers({});
    setIndex(0);
    setStartedAt(Date.now());
    setElapsed(0);
    setPhase('running');
  };

  const finishExam = () => {
    const durationSec = Math.max(1, Math.floor((Date.now() - startedAt) / 1000));
    const records = questions.map((q) => ({
      id: q.id,
      selected: answers[q.id] ?? -1,
      correct: answers[q.id] === q.answer,
    }));
    actions.recordAnswers(records);

    const wrongTopicCounts: Record<string, number> = {};
    for (const q of questions) {
      if (answers[q.id] !== q.answer) {
        wrongTopicCounts[q.topicId] = (wrongTopicCounts[q.topicId] ?? 0) + 1;
      }
    }
    const weakTopics = Object.entries(wrongTopicCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([tid]) => tid);

    const filesUsed: FileId[] =
      scopeMode === 'all' ? files.map((f) => f.id) : scopeMode === 'custom' ? selectedFiles : Array.from(new Set(questions.map((q) => fileOfTopic(q.topicId))));

    actions.addExam({
      id: `${Date.now()}`,
      date: Date.now(),
      files: filesUsed,
      difficulty: diffChoice,
      mode: scopeMode === 'mistakes' ? 'mistakes' : 'normal',
      total: questions.length,
      correct: records.filter((r) => r.correct).length,
      durationSec,
      weakTopics,
    });
    setElapsed(durationSec);
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (phase === 'setup') {
    return (
      <div className="space-y-6">
        <PageHeader
          icon={<GraduationCap className="h-6 w-6" />}
          titleAr="محاكاة الامتحان الجامعي (Slayt 10 – 18)"
          titleTr="Ticaret Hukuku Sınav Simülatörü"
          desc="اختر امتحاناً شاملاً لجميع المحاضرات أو حدّد ملفاً واحداً أو عدة ملفات معاً، مع حجب الإجابات الصحيحة تماماً حتى إنهاء الامتحان."
        />

        <div className="card space-y-6 p-6">
          <div>
            <label className="block text-sm font-bold text-ink-900">1. اختر نطاق الامتحان:</label>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
              {[
                { id: 'all', title: 'جميع الملفات التسعة (شامل)', sub: `${allQuestions.length} سؤالاً · Slayt 10–18` },
                { id: 'custom', title: 'تحديد ملف أو عدة ملفات', sub: `${selectedFiles.length} ملفات مختارة` },
                { id: 'mistakes', title: 'أخطائي السابقة فقط', sub: `${p.wrongIds.length} سؤالاً للمراجعة` },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setScopeMode(opt.id as typeof scopeMode)}
                  className={`rounded-2xl border p-4 text-right transition ${
                    scopeMode === opt.id ? 'border-ink-900 bg-ink-900 text-white' : 'border-ink-100 bg-ink-50/50 hover:border-accent-300'
                  }`}
                >
                  <div className="text-sm font-bold">{opt.title}</div>
                  <div className={`mt-1 text-xs ${scopeMode === opt.id ? 'text-accent-300' : 'text-ink-500'}`}>{opt.sub}</div>
                </button>
              ))}
            </div>

            {scopeMode === 'custom' && (
              <div className="mt-3 rounded-2xl border border-ink-100 bg-ink-50/50 p-4">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-ink-700">حدّد الملفات التي تريد الاختبار فيها:</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedFiles(files.map((f) => f.id))}
                      className="font-semibold text-accent-700 hover:underline"
                    >
                      تحديد الكل
                    </button>
                    <span>·</span>
                    <button
                      type="button"
                      onClick={() => setSelectedFiles(['file5', 'file6', 'file7', 'file8'])}
                      className="font-semibold text-ink-600 hover:underline"
                    >
                      ملفات المساهمة فقط (14–17)
                    </button>
                  </div>
                </div>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {files.map((f) => {
                    const checked = selectedFiles.includes(f.id);
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => toggleFile(f.id)}
                        className={`flex items-center justify-between rounded-xl border px-3 py-2 text-right text-xs transition ${
                          checked ? 'border-ink-900 bg-white font-bold text-ink-900 ring-1 ring-ink-900' : 'border-ink-200 bg-white/60 text-ink-600'
                        }`}
                      >
                        <span className="truncate">
                          {f.labelAr} · {f.titleTr}
                        </span>
                        <span className="mr-2 shrink-0 font-tr text-[11px] text-accent-700">({f.questions.length})</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-bold text-ink-900">2. مستوى الصعوبة:</label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {[
                  { id: 'all', label: 'متنوع (الكل)' },
                  { id: 'kolay', label: 'سهل · Kolay' },
                  { id: 'orta', label: 'متوسط · Orta' },
                  { id: 'zor', label: 'صعب · Zor' },
                ].map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDiffChoice(d.id as typeof diffChoice)}
                    className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                      diffChoice === d.id ? 'bg-accent-500 text-white' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-ink-900">3. عدد الأسئلة:</label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {[10, 20, 25, 40, 60, 999].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setCountChoice(n)}
                    className={`rounded-xl px-3.5 py-2 font-tr text-xs font-bold transition ${
                      countChoice === n ? 'bg-accent-500 text-white' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'
                    }`}
                  >
                    {n === 999 ? `الكل (${pool.length})` : n}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink-100 pt-5">
            <div className="text-xs text-ink-500">
              عدد الأسئلة الجاهزة حسب اختيارك:{' '}
              <strong className="font-tr text-ink-900">
                {countChoice === 999 ? pool.length : Math.min(countChoice, pool.length)}
              </strong>{' '}
              سؤالاً
            </div>
            <button type="button" disabled={pool.length === 0} onClick={() => startExam()} className="btn-accent px-6 py-3">
              <Play className="h-4 w-4" />
              <span>ابدأ الامتحان الآن</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'running') {
    const q = questions[index];
    const answeredCount = Object.keys(answers).length;
    const diff = DIFF_LABEL[q.difficulty];

    return (
      <div className="space-y-5">
        <div className="card flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-ink-900 px-3 py-1.5 font-tr text-xs font-bold text-accent-300">
              Soru {index + 1} / {questions.length}
            </span>
            <span className={`chip ${diff.cls}`}>
              {diff.ar} · {diff.tr}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-ink-600">
              تمت الإجابة عن: <strong className="font-tr">{answeredCount}</strong>/{questions.length}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-ink-100 px-2.5 py-1 font-tr text-xs font-bold text-ink-800">
              <Clock className="h-3.5 w-3.5" />
              {String(Math.floor(elapsed / 60)).padStart(2, '0')}:{String(elapsed % 60).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => {
                if (answeredCount < questions.length) {
                  if (!window.confirm(`لم تُجب عن ${questions.length - answeredCount} سؤالاً بعد. هل تريد تسليم الامتحان الآن؟`)) return;
                }
                finishExam();
              }}
              className="btn-accent py-1.5 text-xs"
            >
              إنهاء وتسليم الامتحان
            </button>
          </div>
        </div>

        <ProgressBar value={(index + 1) / questions.length} />

        <div className="card p-6">
          <Tr className="whitespace-pre-line text-base font-semibold leading-relaxed text-ink-900 sm:text-lg">
            <span className="mr-2 font-bold text-accent-700">Soru {index + 1}:</span>
            {q.question}
          </Tr>

          <div dir="ltr" className="mt-6 space-y-2.5 font-tr text-left">
            {q.options.map((opt, oIdx) => {
              const selected = answers[q.id] === oIdx;
              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() => setAnswers((a) => ({ ...a, [q.id]: oIdx }))}
                  className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                    selected ? 'border-ink-900 bg-ink-900 font-semibold text-white' : 'border-ink-200 bg-white text-ink-800 hover:border-ink-400'
                  }`}
                >
                  <span className="font-bold">{LETTERS[oIdx]})</span>
                  <span className="flex-1">{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-ink-100 pt-4">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              className="btn-ghost"
            >
              <ChevronRight className="h-4 w-4" />
              <span>السؤال السابق</span>
            </button>

            {index < questions.length - 1 ? (
              <button type="button" onClick={() => setIndex((i) => i + 1)} className="btn-primary">
                <span>السؤال التالي</span>
                <ChevronLeft className="h-4 w-4" />
              </button>
            ) : (
              <button type="button" onClick={finishExam} className="btn-accent">
                <span>تسليم الاختبار وعرض النتيجة</span>
              </button>
            )}
          </div>
        </div>

        <div className="card p-4">
          <div className="mb-2.5 text-xs font-bold text-ink-600">خريطة الأسئلة (الأخضر الداكن = تمت الإجابة عنه):</div>
          <div className="flex flex-wrap gap-1.5">
            {questions.map((item, idx) => {
              const done = answers[item.id] !== undefined;
              const current = idx === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  className={`h-8 w-8 rounded-lg font-tr text-xs font-bold transition ${
                    current
                      ? 'ring-2 ring-accent-500 bg-ink-900 text-white'
                      : done
                        ? 'bg-emerald-600 text-white'
                        : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const correct = questions.filter((q) => answers[q.id] === q.answer).length;
  const ratio = questions.length ? correct / questions.length : 0;
  const lvl = levelOf(ratio);

  const weakMap: Record<string, number> = {};
  questions.forEach((q) => {
    if (answers[q.id] !== q.answer) weakMap[q.topicId] = (weakMap[q.topicId] ?? 0) + 1;
  });
  const weakTopics = Object.entries(weakMap).sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-6">
      <div className="card p-6 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-5">
            <ProgressRing value={ratio} size={96} label={`${pct(ratio)}%`} />
            <div>
              <div className="text-xs font-semibold text-ink-500">نتيجتك النهائية</div>
              <div className="text-2xl font-bold text-ink-900">
                <span className="font-tr">
                  {correct} / {questions.length}
                </span>{' '}
                إجابة صحيحة
              </div>
              <div className={`mt-1 text-sm font-bold ${lvl.cls}`}>
                تقييم المستوى: {lvl.ar} ({lvl.tr})
              </div>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-ink-600">{lvl.advice}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button onClick={() => startExam(questions)} className="btn-primary">
              <RotateCcw className="h-4 w-4" />
              <span>إعادة نفس الاختبار</span>
            </button>
            <button onClick={() => setPhase('setup')} className="btn-ghost">
              إعداد اختبار جديد
            </button>
          </div>
        </div>

        {weakTopics.length > 0 && (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-amber-900">
              <AlertTriangle className="h-4 w-4" />
              <span>الموضوعات التي تحتاج إلى مراجعة بناءً على إجاباتك:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {weakTopics.map(([tid, cnt]) => {
                const t = topicById[tid];
                if (!t) return null;
                const fid = fileOfTopic(tid);
                return (
                  <button
                    key={tid}
                    onClick={() => navigate(`/file/${fid}/arabic`)}
                    className="rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-ink-800 ring-1 ring-amber-200 hover:bg-amber-100"
                  >
                    {t.titleAr} <span className="font-tr text-rose-600">({cnt} خطأ)</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-ink-900">التصحيح التفصيلي والشرح الأكاديمي للإجابات</h2>
        {questions.map((q, idx) => {
          const sel = answers[q.id];
          const isRight = sel === q.answer;
          return (
            <div key={q.id} className="card p-5">
              <div className="mb-2 flex items-center justify-between text-xs font-bold">
                <span className="font-tr text-ink-500">Soru {idx + 1}</span>
                <span className={isRight ? 'text-emerald-700' : 'text-rose-600'}>
                  {sel === undefined ? 'لم تُجب عليه ✗' : isRight ? 'إجابة صحيحة ✓' : `إجابتك (${LETTERS[sel]}) خاطئة ✗`}
                </span>
              </div>

              <Tr className="whitespace-pre-line text-sm font-semibold leading-relaxed text-ink-900">{q.question}</Tr>

              <div dir="ltr" className="mt-3 space-y-1.5 font-tr text-left text-xs">
                {q.options.map((opt, oIdx) => {
                  const isAns = q.answer === oIdx;
                  const isChosen = sel === oIdx;
                  return (
                    <div
                      key={oIdx}
                      className={`flex items-start gap-2 rounded-lg border px-3 py-2 ${
                        isAns
                          ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-950'
                          : isChosen
                            ? 'border-rose-400 bg-rose-50 text-rose-900'
                            : 'border-ink-100 text-ink-600'
                      }`}
                    >
                      <span>{LETTERS[oIdx]})</span>
                      <span className="flex-1">{opt}</span>
                      {isAns && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                      {isChosen && !isAns && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 rounded-xl bg-ink-50 p-3.5 text-sm leading-relaxed text-ink-800">
                <div dir="ltr" className="mb-1 font-tr text-xs font-bold text-emerald-700 text-left">
                  Doğru Cevap: {LETTERS[q.answer]}
                </div>
                <strong className="ml-1 font-tr">Açıklama:</strong>
                <RichText text={q.explanation} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
