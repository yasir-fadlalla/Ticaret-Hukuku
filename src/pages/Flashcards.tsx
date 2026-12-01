import { useState } from 'react';
import { Layers, RotateCw, Check, X, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { allFlashcards, file1, file2, topicById } from '../data';
import { actions, useProgress } from '../lib/store';
import { Empty, PageHeader, ProgressBar } from '../components/ui';
import { Tr } from '../components/RichText';

export default function Flashcards() {
  const p = useProgress();
  const [fileFilter, setFileFilter] = useState<'all' | 'file1' | 'file2' | 'wrong'>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const topics =
    fileFilter === 'file1' ? file1.topics : fileFilter === 'file2' ? file2.topics : [...file1.topics, ...file2.topics];

  const deck = allFlashcards.filter((c) => {
    if (fileFilter === 'file1' && !c.id.startsWith('f1')) return false;
    if (fileFilter === 'file2' && !c.id.startsWith('f2')) return false;
    if (fileFilter === 'wrong' && !p.flashWrong.includes(c.id)) return false;
    if (topicFilter !== 'all' && c.topicId !== topicFilter) return false;
    return true;
  });

  const safeIdx = deck.length ? Math.min(idx, deck.length - 1) : 0;
  const card = deck[safeIdx];

  const mark = (known: boolean) => {
    if (!card) return;
    actions.markFlash(card.id, known);
    setFlipped(false);
    setIdx((i) => (i + 1 < deck.length ? i + 1 : 0));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<Layers className="h-6 w-6" />}
        titleAr="البطاقات التعليمية لحفظ المصطلحات"
        titleTr="Hukuki Terimler Flashcards"
        desc="اضغط على البطاقة لقلبها بين المصطلح والتعريف التركي والشرح العربي، وحدّد المصطلحات التي تحتاج منك مراجعة إضافية."
      />

      {/* Filters */}
      <div className="card flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: `كل البطاقات (${allFlashcards.length})` },
            { id: 'file1', label: `الملف الأول (${file1.flashcards.length})` },
            { id: 'file2', label: `الملف الثاني (${file2.flashcards.length})` },
            { id: 'wrong', label: `بطاقات أخطأت فيها (${p.flashWrong.length})` },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => {
                setFileFilter(f.id as typeof fileFilter);
                setTopicFilter('all');
                setIdx(0);
                setFlipped(false);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                fileFilter === f.id ? 'bg-ink-900 text-white' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'
              }`}
            >
              {f.label}
            </button>
          ))}

          <select
            value={topicFilter}
            onChange={(e) => {
              setTopicFilter(e.target.value);
              setIdx(0);
              setFlipped(false);
            }}
            className="rounded-xl border border-ink-200 bg-white px-3 py-1.5 text-xs font-semibold text-ink-800"
          >
            <option value="all">جميع الموضوعات</option>
            {topics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.titleAr}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3 text-xs text-ink-500">
          <span>
            أتقنتها: <strong className="font-tr text-emerald-700">{p.flashKnown.length}</strong> · للمراجعة:{' '}
            <strong className="font-tr text-rose-600">{p.flashWrong.length}</strong>
          </span>
          {(p.flashKnown.length > 0 || p.flashWrong.length > 0) && (
            <button onClick={() => actions.resetFlash()} className="btn-ghost py-1 text-xs">
              <RotateCcw className="h-3.5 w-3.5" />
              <span>تصفير</span>
            </button>
          )}
        </div>
      </div>

      {!card ? (
        <Empty
          icon={<Layers className="h-10 w-10" />}
          text="لا توجد بطاقات ضمن هذا التصنيف حالياً (لم تُسجّل بطاقات للمراجعة بعد)."
          action={
            <button onClick={() => setFileFilter('all')} className="btn-primary">
              عرض كل البطاقات
            </button>
          }
        />
      ) : (
        <div className="mx-auto max-w-2xl space-y-5">
          <div className="flex items-center justify-between text-xs text-ink-500">
            <span>{topicById[card.topicId]?.titleAr}</span>
            <span className="font-tr font-bold text-ink-700">
              {safeIdx + 1} / {deck.length}
            </span>
          </div>
          <ProgressBar value={(safeIdx + 1) / deck.length} />

          {/* 3D Flip Card */}
          <div
            onClick={() => setFlipped((f) => !f)}
            className={`flip-card cursor-pointer select-none ${flipped ? 'flipped' : ''}`}
          >
            <div className="flip-inner relative min-h-[300px]">
              {/* Front: Turkish Term */}
              <div className="flip-face card absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <span className="chip bg-accent-50 text-accent-800 ring-accent-200">المصطلح القانوني التركي · اضغط للقلب</span>
                <div dir="ltr" className="mt-5 font-tr text-2xl font-bold text-ink-900 sm:text-3xl">
                  {card.termTr}
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-400">
                  <RotateCw className="h-4 w-4" />
                  <span>اقلب البطاقة لعرض التعريف التركي والشرح العربي</span>
                </div>
              </div>

              {/* Back: Turkish Definition + Arabic Explanation */}
              <div className="flip-face flip-back card absolute inset-0 flex flex-col justify-between bg-ink-950 p-6 text-white sm:p-8">
                <div>
                  <div dir="ltr" className="font-tr text-sm font-bold text-accent-300 text-left">
                    {card.termTr}
                  </div>
                  <Tr className="mt-2 rounded-xl bg-white/10 p-3.5 text-sm leading-relaxed text-white">{card.defTr}</Tr>
                  <div className="mt-4 text-sm leading-relaxed text-ink-100">
                    <span className="ml-1.5 font-bold text-accent-300">الشرح العربي:</span>
                    {card.ar}
                  </div>
                </div>
                <div className="text-center text-xs text-ink-400">اضغط على البطاقة للعودة إلى الوجه الأول</div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setIdx((i) => (i > 0 ? i - 1 : deck.length - 1));
              }}
              className="btn-ghost"
            >
              <ChevronRight className="h-4 w-4" />
              <span>السابقة</span>
            </button>

            <div className="flex items-center gap-2">
              <button type="button" onClick={() => mark(false)} className="btn bg-rose-50 text-rose-700 hover:bg-rose-100">
                <X className="h-4 w-4" />
                <span>أخطأت فيها (للمراجعة)</span>
              </button>
              <button type="button" onClick={() => mark(true)} className="btn bg-emerald-600 text-white hover:bg-emerald-700">
                <Check className="h-4 w-4" />
                <span>حفظتها جيداً</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setIdx((i) => (i + 1 < deck.length ? i + 1 : 0));
              }}
              className="btn-ghost"
            >
              <span>التالية</span>
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
