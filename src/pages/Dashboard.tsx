import {
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Play,
  GraduationCap,
  Layers,
  Scale,
  Zap,
  AlertTriangle,
  RotateCcw,
  Award,
  Clock,
  Headphones,
} from 'lucide-react';
import { files, allQuestions, allTopics, allFlashcards, getFile } from '../data';
import { actions, useProgress } from '../lib/store';
import { fileProgress, pct, stageProgress, STAGES, topicsStudied } from '../lib/progress';
import { navigate } from '../lib/router';
import { ProgressBar, ProgressRing } from '../components/ui';

export default function Dashboard() {
  const p = useProgress();

  const totalTopics = allTopics.length;
  const studiedCount = files.reduce((acc, f) => acc + topicsStudied(f, p), 0);
  const answeredIds = Object.keys(p.answered);
  const answeredCount = answeredIds.length;
  const correctCount = answeredIds.filter((id) => p.answered[id]?.correct).length;
  const overallProgress = files.reduce((acc, f) => acc + fileProgress(f, p), 0) / files.length;

  const continueRoute = p.last?.route ?? '/file/file1/arabic';
  const continueLabel = p.last?.label ?? 'الملف 1 (سلايد 10) · الشرح العربي الكامل';

  const describeExamFiles = (fids: string[]) => {
    if (fids.length >= files.length) return 'جميع الملفات (سلايد 10–18)';
    if (fids.length <= 2) return fids.map((id) => getFile(id)?.labelAr ?? id).join(' + ');
    return `${fids.length} ملفات مختارة`;
  };

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink-950 via-ink-900 to-ink-800 p-6 text-white shadow-card sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-accent-300">
              <span>Eskişehir Osmangazi Üniversitesi (ESOGÜ)</span>
              <span>·</span>
              <span>المنهج الكامل بعد النصفي (Slayt 10 – 18)</span>
            </div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              مادة القانون التجاري التركي — <span dir="ltr" className="font-tr text-accent-300">Ticaret Hukuku</span>
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-ink-200">
              منصة شاملة تغطي جميع محاضرات قانون الشركات التركي من السلايد 10 إلى السلايد 18 (الشركة البسيطة، الأحكام العامة والاندماج والانقسام والتحويل، شركة التضامن، شركة التوصية، شركة المساهمة بكافة أبوابها، والشركة المحدودة) بأربع مراحل دراسية وتسجيلات صوتية عربية وتركية.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button onClick={() => navigate(continueRoute)} className="btn-accent px-5 py-2.5">
                <Play className="h-4 w-4" />
                <span>متابعة الدراسة</span>
              </button>
              <button onClick={() => navigate('/audio')} className="btn bg-white/10 text-white hover:bg-white/20">
                <Headphones className="h-4 w-4 text-accent-300" />
                <span>المكتبة الصوتية ({p.listenedIds.filter((x) => !x.endsWith(':tr')).length}/{totalTopics})</span>
              </button>
              <button onClick={() => navigate('/exam')} className="btn bg-white/10 text-white hover:bg-white/20">
                <GraduationCap className="h-4 w-4 text-accent-300" />
                <span>بدء محاكاة امتحان</span>
              </button>
              <span className="text-xs text-ink-300">
                آخر نقطة توقفت عندها: <strong className="text-white">{continueLabel}</strong>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 self-start rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 lg:self-center">
            <ProgressRing value={overallProgress} size={84} label={`${pct(overallProgress)}%`} />
            <div>
              <div className="text-xs text-ink-300">نسبة الإنجاز الكلية</div>
              <div className="text-lg font-bold">{pct(overallProgress)}% مكتمل</div>
              <div className="mt-1 text-xs text-accent-300">{files.length} ملفات دراسية (Slayt 10–18)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="card p-4 sm:p-5">
          <div className="flex items-center justify-between text-ink-400">
            <span className="text-xs font-semibold text-ink-500">عدد الملفات</span>
            <BookOpen className="h-5 w-5 text-accent-600" />
          </div>
          <div className="mt-2 font-tr text-2xl font-bold text-ink-900">{files.length}</div>
          <div className="mt-1 text-xs text-ink-500">Slayt 10 → Slayt 18 بالكامل</div>
        </div>

        <div className="card p-4 sm:p-5">
          <div className="flex items-center justify-between text-ink-400">
            <span className="text-xs font-semibold text-ink-500">الموضوعات المدروسة</span>
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          </div>
          <div className="mt-2 font-tr text-2xl font-bold text-ink-900">
            {studiedCount} <span className="text-sm font-normal text-ink-400">/ {totalTopics}</span>
          </div>
          <div className="mt-1 text-xs text-ink-500">قسماً قانونياً مشروحاً</div>
        </div>

        <div className="card p-4 sm:p-5">
          <div className="flex items-center justify-between text-ink-400">
            <span className="text-xs font-semibold text-ink-500">الأسئلة المحلولة</span>
            <HelpCircle className="h-5 w-5 text-sky-600" />
          </div>
          <div className="mt-2 font-tr text-2xl font-bold text-ink-900">
            {answeredCount} <span className="text-sm font-normal text-ink-400">/ {allQuestions.length}</span>
          </div>
          <div className="mt-1 text-xs text-ink-500">
            {answeredCount > 0 ? `دقة الإجابات: ${Math.round((correctCount / answeredCount) * 100)}%` : 'لم تبدأ حل الأسئلة بعد'}
          </div>
        </div>

        <div className="card p-4 sm:p-5">
          <div className="flex items-center justify-between text-ink-400">
            <span className="text-xs font-semibold text-ink-500">أخطاء للمراجعة</span>
            <AlertTriangle className="h-5 w-5 text-rose-500" />
          </div>
          <div className="mt-2 font-tr text-2xl font-bold text-ink-900">{p.wrongIds.length}</div>
          <div className="mt-1 text-xs text-ink-500">
            {p.wrongIds.length > 0 ? (
              <button onClick={() => navigate('/mistakes')} className="font-semibold text-rose-600 underline">
                راجع أخطاءك الآن
              </button>
            ) : (
              'سجل خالٍ من الأخطاء'
            )}
          </div>
        </div>
      </div>

      {/* All 9 File Cards */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {files.map((f) => {
          const prog = fileProgress(f, p);
          const studied = topicsStudied(f, p);
          const qSolved = f.questions.filter((q) => p.answered[q.id]).length;
          return (
            <div key={f.id} className="card flex flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="chip bg-accent-50 text-accent-800 ring-accent-200">{f.labelAr}</span>
                    <h2 className="mt-2 text-base font-bold text-ink-900 leading-snug">{f.titleAr}</h2>
                    <div dir="ltr" className="mt-0.5 font-tr text-xs font-semibold text-ink-600 text-right">
                      {f.titleTr}
                    </div>
                  </div>
                  <ProgressRing value={prog} size={60} />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  {STAGES.map((st, sIdx) => {
                    const sp = stageProgress(f, p, st.key);
                    return (
                      <button
                        key={st.key}
                        onClick={() => navigate(`/file/${f.id}/${st.key}`)}
                        className="rounded-xl border border-ink-100 bg-ink-50/60 p-2.5 text-right transition hover:border-accent-300 hover:bg-accent-50/40"
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold text-ink-800">
                          <span>
                            {sIdx + 1}. {st.ar}
                          </span>
                          <span className="font-tr text-ink-500">{pct(sp)}%</span>
                        </div>
                        <ProgressBar value={sp} className="mt-1.5 h-1" />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-ink-100 pt-3.5 text-xs text-ink-500">
                <span>
                  {studied}/{f.topics.length} قسماً · {qSolved}/{f.questions.length} سؤالاً
                </span>
                <button onClick={() => navigate(`/file/${f.id}/arabic`)} className="btn-primary py-1.5 px-3 text-xs">
                  دراسة الملف
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Study Tools */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button onClick={() => navigate('/compare')} className="card flex items-start gap-3 p-4 text-right transition hover:border-accent-300">
          <div className="rounded-xl bg-ink-800 p-2.5 text-accent-300">
            <Scale className="h-5 w-5" />
          </div>
          <div>
            <div className="font-bold text-ink-900">المقارنات القانونية</div>
            <div className="mt-0.5 text-xs text-ink-500">جداول مقارنة شاملة عبر جميع أنواع الشركات</div>
          </div>
        </button>

        <button onClick={() => navigate('/exam')} className="card flex items-start gap-3 p-4 text-right transition hover:border-accent-300">
          <div className="rounded-xl bg-ink-800 p-2.5 text-accent-300">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="font-bold text-ink-900">محاكاة الامتحان</div>
            <div className="mt-0.5 text-xs text-ink-500">{allQuestions.length} سؤالاً جامعياً بنظام ESOGÜ</div>
          </div>
        </button>

        <button onClick={() => navigate('/flashcards')} className="card flex items-start gap-3 p-4 text-right transition hover:border-accent-300">
          <div className="rounded-xl bg-ink-800 p-2.5 text-accent-300">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <div className="font-bold text-ink-900">البطاقات التعليمية</div>
            <div className="mt-0.5 text-xs text-ink-500">{allFlashcards.length} بطاقة قابلة للقلب لحفظ المصطلحات</div>
          </div>
        </button>

        <button onClick={() => navigate('/review')} className="card flex items-start gap-3 p-4 text-right transition hover:border-accent-300">
          <div className="rounded-xl bg-ink-800 p-2.5 text-accent-300">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <div className="font-bold text-ink-900">المراجعة السريعة</div>
            <div className="mt-0.5 text-xs text-ink-500">كل الأرقام والمواد والاستثناءات قبل الامتحان</div>
          </div>
        </button>
      </div>

      {/* Recent Exams & Reset */}
      <div className="card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-accent-600" />
            <h3 className="font-bold text-ink-900">سجل آخر المحاكيات الامتحانية</h3>
          </div>
          <button
            onClick={() => {
              if (window.confirm('هل تريد مسح سجل التقدم والاختبارات بالكامل والبدء من الصفر؟')) {
                actions.resetAll();
              }
            }}
            className="btn-ghost py-1.5 text-xs text-ink-500"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>إعادة ضبط التقدم</span>
          </button>
        </div>

        {p.exams.length === 0 ? (
          <p className="mt-3 text-sm text-ink-500">لم تُجرِ أي اختبار محاكاة بعد. بعد إنهاء كل اختبار ستظهر نتيجتك ومدته هنا.</p>
        ) : (
          <div className="mt-4 divide-y divide-ink-100">
            {p.exams.slice(0, 6).map((ex) => {
              const ratio = ex.total ? ex.correct / ex.total : 0;
              return (
                <div key={ex.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="rounded-lg bg-ink-100 px-2.5 py-1 font-tr text-xs font-bold text-ink-800">
                      {ex.correct}/{ex.total} ({pct(ratio)}%)
                    </span>
                    <span className="text-ink-700">{describeExamFiles(ex.files)}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-ink-400">
                    <span className="inline-flex items-center gap-1 font-tr">
                      <Clock className="h-3.5 w-3.5" />
                      {Math.floor(ex.durationSec / 60)}m {ex.durationSec % 60}s
                    </span>
                    <span>{new Date(ex.date).toLocaleDateString('ar-EG')}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
