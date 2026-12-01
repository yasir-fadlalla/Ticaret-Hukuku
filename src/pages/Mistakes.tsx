import { useState } from 'react';
import { AlertTriangle, CheckCircle2, XCircle, Trash2, GraduationCap, Send, RotateCcw } from 'lucide-react';
import { questionById, topicById } from '../data';
import { actions, useProgress } from '../lib/store';
import { LETTERS } from '../lib/progress';
import { navigate } from '../lib/router';
import { Empty, PageHeader } from '../components/ui';
import { RichText, Tr } from '../components/RichText';

export default function Mistakes() {
  const p = useProgress();
  const [choices, setChoices] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const wrongQuestions = p.wrongIds.map((id) => questionById[id]).filter(Boolean);

  const submitRetry = () => {
    const records = wrongQuestions
      .filter((q) => choices[q.id] !== undefined)
      .map((q) => ({
        id: q.id,
        selected: choices[q.id],
        correct: choices[q.id] === q.answer,
      }));
    if (!records.length) return;
    actions.recordAnswers(records);
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<AlertTriangle className="h-6 w-6" />}
        titleAr="قائمة الأسئلة التي أخطأت فيها"
        titleTr="Hatalı Sorularım ve Tekrar Listesi"
        desc="الأسئلة التي أجبت عنها بشكل خاطئ تُحفظ هنا تلقائياً. أعد حلّها دون إظهار الإجابات؛ وعند الإجابة عنها بشكل صحيح تُزال تلقائياً من قائمة الأخطاء."
      >
        {wrongQuestions.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button onClick={() => navigate('/exam')} className="btn-accent text-xs">
              <GraduationCap className="h-4 w-4" />
              <span>محاكاة امتحان للأخطاء</span>
            </button>
            <button onClick={() => actions.clearWrong()} className="btn-ghost text-xs">
              <Trash2 className="h-4 w-4" />
              <span>مسح القائمة</span>
            </button>
          </div>
        )}
      </PageHeader>

      {wrongQuestions.length === 0 ? (
        <Empty
          icon={<CheckCircle2 className="h-12 w-12 text-emerald-500" />}
          text="لا توجد أسئلة خاطئة محفوظة حالياً! واصل الحل في بنك الأسئلة أو محاكاة الامتحان."
          action={
            <button onClick={() => navigate('/exam')} className="btn-primary">
              بدء اختبار جديد
            </button>
          }
        />
      ) : (
        <div className="space-y-4">
          {submitted && (
            <div className="card flex items-center justify-between bg-emerald-50/70 p-4 text-sm font-bold text-emerald-950">
              <span>تم فحص إجاباتك وتحديث قائمة الأخطاء تلقائياً.</span>
              <button
                onClick={() => {
                  setChoices({});
                  setSubmitted(false);
                }}
                className="btn-primary py-1.5 text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>إخفاء الإجابات مجدداً</span>
              </button>
            </div>
          )}

          {wrongQuestions.map((q, idx) => {
            const sel = choices[q.id];
            return (
              <div key={q.id} className="card p-5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-ink-500">{topicById[q.topicId]?.titleAr}</span>
                  <button onClick={() => actions.removeWrong(q.id)} className="text-ink-400 hover:text-rose-600">
                    إزالة من القائمة
                  </button>
                </div>

                <Tr className="whitespace-pre-line text-sm font-semibold leading-relaxed text-ink-900">
                  <span className="mr-1.5 font-bold text-accent-700">Soru {idx + 1}:</span>
                  {q.question}
                </Tr>

                <div dir="ltr" className="mt-3 space-y-2 font-tr text-left text-sm">
                  {q.options.map((opt, oIdx) => {
                    const chosen = sel === oIdx;
                    const isAns = q.answer === oIdx;
                    let cls = 'border-ink-200 bg-white hover:border-ink-400 text-ink-800';
                    if (!submitted && chosen) cls = 'border-ink-900 bg-ink-900 text-white';
                    else if (submitted) {
                      if (isAns) cls = 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-950';
                      else if (chosen) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setChoices((c) => ({ ...c, [q.id]: oIdx }))}
                        className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition ${cls}`}
                      >
                        <span className="font-bold">{LETTERS[oIdx]})</span>
                        <span className="flex-1">{opt}</span>
                        {submitted && isAns && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                        {submitted && chosen && !isAns && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-3 rounded-xl bg-ink-50 p-3.5 text-sm leading-relaxed text-ink-800">
                    <div dir="ltr" className="mb-1 font-tr text-xs font-bold text-emerald-700 text-left">
                      Doğru Cevap: {LETTERS[q.answer]}
                    </div>
                    <strong className="ml-1 font-tr">Açıklama:</strong>
                    <RichText text={q.explanation} />
                  </div>
                )}
              </div>
            );
          })}

          {!submitted && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                disabled={Object.keys(choices).length === 0}
                onClick={submitRetry}
                className="btn-accent px-6 py-3"
              >
                <Send className="h-4 w-4" />
                <span>فحص الإجابات الآن</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
