import { useState } from 'react';
import {
  BookOpen,
  Lightbulb,
  Info,
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Send,
  ChevronLeft,
  ChevronsUpDown,
  Headphones,
} from 'lucide-react';
import type { FileData } from '../data/types';
import { actions, stageKey, useProgress, type Stage } from '../lib/store';
import { DIFF_LABEL, fileProgress, LETTERS, pct, stageProgress, STAGES } from '../lib/progress';
import { navigate, scrollToId } from '../lib/router';
import { Collapsible, DoneToggle, PageHeader, ProgressBar } from '../components/ui';
import { RichText, Tr } from '../components/RichText';
import { FullFileAudioBanner, LessonAudioCard } from '../components/AudioPlayer';

const NOTE_TABS = [
  { key: 'tanimlar', tr: 'Önemli Tanımlar', ar: 'التعريفات المهمة' },
  { key: 'kavramlar', tr: 'Temel Kavramlar', ar: 'المفاهيم الأساسية' },
  { key: 'sartlar', tr: 'Hukuki Şartlar', ar: 'الشروط القانونية' },
  { key: 'sonuclar', tr: 'Hukuki Sonuçlar', ar: 'النتائج والآثار' },
  { key: 'istisnalar', tr: 'İstisnalar', ar: 'الاستثناءات' },
  { key: 'maddeler', tr: 'Kanun Maddeleri', ar: 'المواد القانونية' },
  { key: 'karsilastirmalar', tr: 'Karşılaştırmalar', ar: 'المقارنات' },
  { key: 'ezber', tr: 'Ezberlenmesi Gerekenler', ar: 'للحفظ المباشر' },
] as const;

export default function FilePage({ file, stage }: { file: FileData; stage?: string }) {
  const currentStage: Stage = STAGES.some((s) => s.key === stage) ? (stage as Stage) : 'arabic';
  const p = useProgress();
  const [expandSeed, setExpandSeed] = useState<{ open: boolean; n: number }>({ open: true, n: 0 });
  const [noteTab, setNoteTab] = useState<(typeof NOTE_TABS)[number]['key']>('tanimlar');

  // Question bank interactive test state (answers are NEVER shown before submitting)
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [diffFilter, setDiffFilter] = useState<string>('all');
  const [choices, setChoices] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const overall = fileProgress(file, p);

  const toggleTopicDone = (st: Stage, topicId: string) => {
    const k = stageKey(st, topicId);
    actions.setCompleted(k, !p.completed.includes(k));
  };

  const filteredQuestions = file.questions.filter(
    (q) => (topicFilter === 'all' || q.topicId === topicFilter) && (diffFilter === 'all' || q.difficulty === diffFilter),
  );

  const submitBank = () => {
    const answeredList = filteredQuestions
      .filter((q) => choices[q.id] !== undefined)
      .map((q) => ({
        id: q.id,
        selected: choices[q.id],
        correct: choices[q.id] === q.answer,
      }));
    if (answeredList.length === 0) return;
    actions.recordAnswers(answeredList);
    setSubmitted(true);
    window.scrollTo({ top: 260, behavior: 'smooth' });
  };

  const resetBankAttempt = () => {
    setChoices({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<BookOpen className="h-6 w-6" />}
        titleAr={`${file.id === 'file1' ? 'الملف الأول' : 'الملف الثاني'}: ${file.titleAr}`}
        titleTr={`${file.shortTitle} · ${file.titleTr}`}
        desc={file.sourceName}
      >
        <div className="w-full rounded-2xl border border-ink-100 bg-white p-3.5 sm:w-64">
          <div className="flex items-center justify-between text-xs font-semibold text-ink-700">
            <span>تقدّم دراسة الملف</span>
            <span className="font-tr font-bold text-accent-700">{pct(overall)}%</span>
          </div>
          <ProgressBar value={overall} className="mt-2" />
        </div>
      </PageHeader>

      {/* Stage Selector Tabs */}
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {STAGES.map((s, idx) => {
          const active = s.key === currentStage;
          const sp = stageProgress(file, p, s.key);
          return (
            <button
              key={s.key}
              onClick={() => navigate(`/file/${file.id}/${s.key}`)}
              className={`rounded-2xl border p-3.5 text-right transition ${
                active
                  ? 'border-ink-800 bg-ink-900 text-white shadow-card'
                  : 'border-ink-100 bg-white text-ink-800 hover:border-accent-300'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className={active ? 'text-accent-300 font-bold' : 'text-ink-400 font-semibold'}>المرحلة {idx + 1}</span>
                <span className={`font-tr font-bold ${active ? 'text-white' : 'text-ink-500'}`}>{pct(sp)}%</span>
              </div>
              <div className="mt-1 text-sm font-bold">{s.ar}</div>
              <div dir="ltr" className={`font-tr text-[11px] text-right ${active ? 'text-ink-300' : 'text-ink-400'}`}>
                {s.tr}
              </div>
              <ProgressBar value={sp} className={`mt-2 h-1.5 ${active ? 'bg-white/15' : ''}`} />
            </button>
          );
        })}
      </div>

      {/* Full-File Audio Player + Topic Quick Jump (Stages 1 & 2) */}
      {(currentStage === 'arabic' || currentStage === 'bilingual') && (
        <>
          <FullFileAudioBanner file={file} mode={currentStage === 'bilingual' ? 'bilingual' : 'ar'} />
          <div className="card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <span className="text-xs font-bold text-ink-600">فهرس موضوعات الملف ({file.topics.length} موضوعاً):</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('/audio')}
                className="btn-ghost py-1 text-xs text-accent-800 border-accent-200 bg-accent-50/70 hover:bg-accent-100"
              >
                <Headphones className="h-3.5 w-3.5" />
                <span>المشغل المتتالي لجميع الدروس</span>
              </button>
              <button
                type="button"
                onClick={() => setExpandSeed((s) => ({ open: !s.open, n: s.n + 1 }))}
                className="btn-ghost py-1 text-xs"
              >
                <ChevronsUpDown className="h-3.5 w-3.5" />
                <span>{expandSeed.open ? 'طيّ جميع الشروحات' : 'فتح جميع الشروحات'}</span>
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {file.topics.map((t, idx) => {
              const done = p.completed.includes(stageKey(currentStage, t.id));
              return (
                <button
                  key={t.id}
                  onClick={() => scrollToId(`sec-${t.id}`)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                    done ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'
                  }`}
                >
                  {idx + 1}. {t.titleAr}
                </button>
              );
            })}
          </div>
          </div>
        </>
      )}

      {/* ─────────────────── STAGE 1: ARABIC EXPLANATION ─────────────────── */}
      {currentStage === 'arabic' && (
        <div className="space-y-4">
          {file.topics.map((topic, idx) => {
            const sec = file.arabic.find((a) => a.topicId === topic.id);
            if (!sec) return null;
            const done = p.completed.includes(stageKey('arabic', topic.id));
            return (
              <Collapsible
                key={`${topic.id}-${expandSeed.n}`}
                id={`sec-${topic.id}`}
                defaultOpen={expandSeed.n === 0 ? idx < 3 : expandSeed.open}
                title={
                  <span>
                    <span className="ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink-800 font-tr text-xs font-bold text-accent-300">
                      {idx + 1}
                    </span>
                    {topic.titleAr}
                  </span>
                }
                subtitle={
                  <span dir="ltr" className="block font-tr text-xs font-semibold text-accent-700 text-right">
                    {topic.titleTr}
                  </span>
                }
                right={<DoneToggle done={done} onToggle={() => toggleTopicDone('arabic', topic.id)} />}
              >
                <LessonAudioCard
                  topicId={topic.id}
                  titleAr={topic.titleAr}
                  lessonNumber={idx + 1}
                  mode="ar"
                />
                <div className="prose-ar space-y-3.5">
                  {sec.paragraphs.map((par, i) => (
                    <p key={i}>
                      <RichText text={par} />
                    </p>
                  ))}
                </div>

                {sec.articles && sec.articles.length > 0 && (
                  <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-ink-100 pt-3">
                    <span className="text-xs font-bold text-ink-500">المواد القانونية في هذا الموضوع:</span>
                    {sec.articles.map((art) => (
                      <span key={art} className="article-badge">
                        {art}
                      </span>
                    ))}
                  </div>
                )}

                {sec.examples && sec.examples.length > 0 && (
                  <div className="mt-4 rounded-xl border border-accent-200 bg-accent-50/60 p-4">
                    <div className="mb-2 flex items-center gap-2 text-xs font-bold text-accent-800">
                      <Lightbulb className="h-4 w-4" />
                      <span>أمثلة تطبيقية للفهم العميق</span>
                    </div>
                    <ul className="space-y-2 text-sm leading-relaxed text-ink-800">
                      {sec.examples.map((ex, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="font-bold text-accent-700">•</span>
                          <span>
                            <RichText text={ex} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {sec.externalNote && (
                  <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 text-xs leading-relaxed text-sky-950">
                    <div className="mb-1 flex items-center gap-1.5 font-bold text-sky-800">
                      <Info className="h-4 w-4" />
                      <span>توضيح أكاديمي خارجي (منفصل عن نص الشرائح)</span>
                    </div>
                    <RichText text={sec.externalNote} />
                  </div>
                )}
              </Collapsible>
            );
          })}

          <div className="flex justify-end pt-2">
            <button onClick={() => navigate(`/file/${file.id}/bilingual`)} className="btn-accent">
              <span>الانتقال إلى المرحلة 2: الشرح المدمج (Türkçe + العربية)</span>
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* ─────────────────── STAGE 2: BILINGUAL EXPLANATION ─────────────────── */}
      {currentStage === 'bilingual' && (
        <div className="space-y-4">
          {file.topics.map((topic, idx) => {
            const sec = file.bilingual.find((b) => b.topicId === topic.id);
            if (!sec) return null;
            const done = p.completed.includes(stageKey('bilingual', topic.id));
            return (
              <Collapsible
                key={`${topic.id}-${expandSeed.n}`}
                id={`sec-${topic.id}`}
                defaultOpen={expandSeed.n === 0 ? idx < 3 : expandSeed.open}
                title={
                  <span>
                    <span className="ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink-800 font-tr text-xs font-bold text-accent-300">
                      {idx + 1}
                    </span>
                    {topic.titleAr}
                  </span>
                }
                subtitle={
                  <span dir="ltr" className="block font-tr text-xs font-semibold text-accent-700 text-right">
                    {topic.titleTr}
                  </span>
                }
                right={<DoneToggle done={done} onToggle={() => toggleTopicDone('bilingual', topic.id)} />}
              >
                <LessonAudioCard
                  topicId={topic.id}
                  titleAr={topic.titleAr}
                  titleTr={topic.titleTr}
                  lessonNumber={idx + 1}
                  mode="bilingual"
                />
                <div className="space-y-4">
                  {sec.items.map((it, i) => (
                    <div key={i} className="rounded-xl border border-ink-100 bg-ink-50/40 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-2.5">
                        <span dir="ltr" className="rounded-lg bg-ink-900 px-3 py-1 font-tr text-sm font-bold text-accent-300">
                          {it.termTr}
                        </span>
                        <span className="text-sm font-bold text-ink-800">{it.termAr}</span>
                      </div>

                      <Tr className="mt-3 rounded-lg bg-white p-3 text-sm font-medium leading-relaxed text-ink-900 ring-1 ring-ink-100">
                        <span className="mr-1.5 text-xs font-bold uppercase text-accent-600">Türkçe:</span>
                        {it.tr}
                      </Tr>

                      <div className="mt-2.5 text-sm leading-relaxed text-ink-800">
                        <span className="ml-1.5 font-bold text-emerald-700">العربية:</span>
                        <RichText text={it.ar} />
                      </div>

                      {it.legal && (
                        <div className="mt-2.5 rounded-lg bg-accent-50/80 px-3 py-2 text-xs leading-relaxed text-accent-900">
                          <strong className="ml-1">المقصود القانوني / للامتحان:</strong>
                          <RichText text={it.legal} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Collapsible>
            );
          })}

          <div className="flex justify-end pt-2">
            <button onClick={() => navigate(`/file/${file.id}/notes`)} className="btn-accent">
              <span>الانتقال إلى المرحلة 3: أهم النقاط (Sınav Notları)</span>
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* ─────────────────── STAGE 3: EXAM NOTES + 5 DAKİKADA TEKRAR ─────────────────── */}
      {currentStage === 'notes' && (
        <div className="space-y-8">
          <div className="card p-4 sm:p-6">
            <div className="flex flex-wrap gap-2 border-b border-ink-100 pb-4">
              {NOTE_TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setNoteTab(tab.key)}
                  className={`rounded-xl px-3 py-2 text-right text-xs font-bold transition ${
                    noteTab === tab.key ? 'bg-ink-900 text-white' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'
                  }`}
                >
                  <div>{tab.ar}</div>
                  <div dir="ltr" className={`font-tr text-[10px] ${noteTab === tab.key ? 'text-accent-300' : 'text-ink-400'}`}>
                    {tab.tr}
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-3">
              {noteTab === 'maddeler'
                ? file.notes.maddeler.map((m, idx) => (
                    <div key={idx} className="rounded-xl border border-ink-100 bg-ink-50/40 p-4">
                      <div className="mb-2">
                        <span className="article-badge text-xs">{m.madde}</span>
                      </div>
                      <Tr className="text-sm font-medium text-ink-900">{m.tr}</Tr>
                      <div className="mt-1.5 text-sm leading-relaxed text-ink-700">
                        <RichText text={m.ar} />
                      </div>
                    </div>
                  ))
                : file.notes[noteTab].map((item, idx) => (
                    <div key={idx} className="rounded-xl border border-ink-100 bg-ink-50/40 p-4">
                      <Tr className="text-sm font-semibold text-ink-900">{item.tr}</Tr>
                      <div className="mt-2 text-sm leading-relaxed text-ink-700">
                        <RichText text={item.ar} />
                      </div>
                    </div>
                  ))}
            </div>
          </div>

          {/* 5 Dakikada Tekrar per Topic */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent-600" />
              <h2 className="text-lg font-bold text-ink-900">
                <span dir="ltr" className="font-tr text-accent-700">
                  5 Dakikada Tekrar
                </span>{' '}
                – مراجعة في 5 دقائق لكل موضوع
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {file.topics.map((topic, idx) => {
                const sum = file.notes.summaries.find((s) => s.topicId === topic.id);
                const done = p.completed.includes(stageKey('notes', topic.id));
                return (
                  <div key={topic.id} className="card flex flex-col justify-between p-5">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-sm font-bold text-ink-900">
                            {idx + 1}. {topic.titleAr}
                          </div>
                          <div dir="ltr" className="font-tr text-xs text-accent-700 text-right">
                            {topic.titleTr}
                          </div>
                        </div>
                        <DoneToggle done={done} onToggle={() => toggleTopicDone('notes', topic.id)} />
                      </div>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-700">
                        {sum?.points.map((pt, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="font-bold text-accent-600">•</span>
                            <span>
                              <RichText text={pt} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end">
            <button onClick={() => navigate(`/file/${file.id}/questions`)} className="btn-accent">
              <span>الانتقال إلى المرحلة 4: بنك الأسئلة ({file.questions.length} سؤالاً)</span>
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* ─────────────────── STAGE 4: QUESTION BANK (SORU BANKASI) ─────────────────── */}
      {currentStage === 'questions' && (
        <div className="space-y-5">
          {/* Controls */}
          <div className="card flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={topicFilter}
                onChange={(e) => {
                  setTopicFilter(e.target.value);
                  setSubmitted(false);
                }}
                className="rounded-xl border border-ink-200 bg-white px-3 py-2 text-xs font-semibold text-ink-800"
              >
                <option value="all">جميع موضوعات الملف ({file.questions.length})</option>
                {file.topics.map((t, i) => (
                  <option key={t.id} value={t.id}>
                    {i + 1}. {t.titleAr}
                  </option>
                ))}
              </select>

              <select
                value={diffFilter}
                onChange={(e) => {
                  setDiffFilter(e.target.value);
                  setSubmitted(false);
                }}
                className="rounded-xl border border-ink-200 bg-white px-3 py-2 text-xs font-semibold text-ink-800"
              >
                <option value="all">كل المستويات</option>
                <option value="kolay">سهل · Kolay</option>
                <option value="orta">متوسط · Orta</option>
                <option value="zor">صعب · Zor</option>
              </select>
            </div>

            <div className="flex items-center gap-2 text-xs text-ink-500">
              <span>
                تم اختيار: <strong className="font-tr text-ink-900">{filteredQuestions.filter((q) => choices[q.id] !== undefined).length}</strong> /{' '}
                <span className="font-tr">{filteredQuestions.length}</span>
              </span>
              {submitted && (
                <button onClick={resetBankAttempt} className="btn-ghost py-1.5 text-xs">
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>إعادة المحاولة بدون إجابات</span>
                </button>
              )}
            </div>
          </div>

          {!submitted && (
            <div className="rounded-xl border border-accent-200 bg-accent-50/70 px-4 py-3 text-xs text-accent-900">
              <strong>وضع الاختبار التفاعلي:</strong> تم إخفاء الإجابات الصحيحة والشروحات أثناء الحل لمحاكاة الامتحان الحقيقي. اختر إجاباتك ثم اضغط{' '}
              <strong>«تسليم الإجابات وعرض التصحيح»</strong> في الأسفل.
            </div>
          )}

          {submitted && (
            <div className="card border-emerald-200 bg-emerald-50/60 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm font-bold text-emerald-950">
                  نتيجة هذه المحاولة:{' '}
                  <span className="font-tr">
                    {filteredQuestions.filter((q) => choices[q.id] === q.answer).length} /{' '}
                    {filteredQuestions.filter((q) => choices[q.id] !== undefined).length}
                  </span>{' '}
                  إجابة صحيحة (تم حفظ النتيجة والأخطاء تلقائياً).
                </div>
                <button onClick={resetBankAttempt} className="btn-primary py-1.5 text-xs">
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>محاولة جديدة</span>
                </button>
              </div>
            </div>
          )}

          {/* Questions List */}
          <div className="space-y-4">
            {filteredQuestions.map((q, idx) => {
              const sel = choices[q.id];
              const diff = DIFF_LABEL[q.difficulty];
              const isAnswered = sel !== undefined;
              const isRight = sel === q.answer;

              return (
                <div key={q.id} className="card p-5">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span dir="ltr" className="font-tr text-xs font-bold uppercase text-ink-500">
                      Soru {idx + 1}
                    </span>
                    <span className={`chip ${diff.cls}`}>
                      {diff.ar} · {diff.tr}
                    </span>
                  </div>

                  <Tr className="whitespace-pre-line text-[15px] font-semibold leading-relaxed text-ink-900">
                    <span className="mr-1.5 font-bold text-accent-700">Soru {idx + 1}:</span>
                    {q.question}
                  </Tr>

                  <div dir="ltr" className="mt-4 space-y-2 font-tr text-left">
                    {q.options.map((opt, oIdx) => {
                      const chosen = sel === oIdx;
                      const correctOpt = q.answer === oIdx;
                      let cls = 'border-ink-200 bg-white hover:border-ink-400 text-ink-800';
                      if (!submitted && chosen) {
                        cls = 'border-ink-900 bg-ink-900 text-white';
                      } else if (submitted) {
                        if (correctOpt) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                        else if (chosen && !correctOpt) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                        else cls = 'border-ink-100 bg-ink-50/50 text-ink-500';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={submitted}
                          onClick={() => setChoices((c) => ({ ...c, [q.id]: oIdx }))}
                          className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${cls}`}
                        >
                          <span className="font-bold">{LETTERS[oIdx]})</span>
                          <span className="flex-1">{opt}</span>
                          {submitted && correctOpt && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                          {submitted && chosen && !correctOpt && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="mt-4 rounded-xl border border-ink-100 bg-ink-50/70 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                        <span dir="ltr" className="font-tr text-emerald-700">
                          Doğru Cevap: {LETTERS[q.answer]}) {q.options[q.answer]}
                        </span>
                        <span className={isAnswered ? (isRight ? 'text-emerald-700' : 'text-rose-600') : 'text-ink-400'}>
                          {isAnswered ? (isRight ? 'إجابتك صحيحة ✓' : `إجابتك (${LETTERS[sel]}) خاطئة ✗`) : 'لم تُجب على هذا السؤال'}
                        </span>
                      </div>
                      <div className="mt-2 text-sm leading-relaxed text-ink-800">
                        <strong className="ml-1 font-tr text-ink-900">Açıklama:</strong>
                        <RichText text={q.explanation} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!submitted && (
            <div className="sticky bottom-4 z-10 flex justify-center">
              <button
                type="button"
                disabled={Object.keys(choices).length === 0}
                onClick={submitBank}
                className="btn-accent px-6 py-3 shadow-lg"
              >
                <Send className="h-4 w-4" />
                <span>
                  تسليم الإجابات وعرض التصحيح ({filteredQuestions.filter((q) => choices[q.id] !== undefined).length} سؤالاً)
                </span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
