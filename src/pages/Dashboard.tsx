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
import { files, allQuestions, allTopics } from '../data';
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
  const continueLabel = p.last?.label ?? 'الملف الأول · الشرح العربي الكامل';

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink-950 via-ink-900 to-ink-800 p-6 text-white shadow-card sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-accent-300">
              <span>Eskişehir Osmangazi Üniversitesi (ESOGÜ)</span>
              <span>·</span>
              <span>منصة الدراسة التفاعلية</span>
            </div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              مادة القانون التجاري التركي — <span dir="ltr" className="font-tr text-accent-300">Ticaret Hukuku</span>
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-ink-200">
              بيئة أكاديمية متكاملة لدراسة محاضرات الشركات في القانون التركي بأربع مراحل منهجية: الشرح العربي العميق، الشرح المدمج (Türkçe + العربية)، ملاحظات الامتحان وملخص الـ 5 دقائق، وبنك الأسئلة ومحاكاة الامتحان الجامعي.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button onClick={() => navigate(continueRoute)} className="btn-accent px-5 py-2.5">
                <Play className="h-4 w-4" />
                <span>متابعة الدراسة</span>
              </button>
              <button onClick={() => navigate('/audio')} className="btn bg-white/10 text-white hover:bg-white/20">
                <Headphones className="h-4 w-4 text-accent-300" />
                <span>الشرح الصوتي ({p.listenedIds.length}/{totalTopics})</span>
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
              <div className="mt-1 text-xs text-accent-300">{files.length} ملفات دراسية كاملة</div>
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
          <div className="mt-1 text-xs text-ink-500">Slayt 10 &amp; Slayt 11</div>
        </div>

        <div className="card p-4 sm:p-5">
          <div className="flex items-center justify-between text-ink-400">
            <span className="text-xs font-semibold text-ink-500">الموضوعات المدروسة</span>
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          </div>
          <div className="mt-2 font-tr text-2xl font-bold text-ink-900">
            {studiedCount} <span className="text-sm font-normal text-ink-400">/ {totalTopics}</span>
          </div>
          <div className="mt-1 text-xs text-ink-500">موضوعاً قانونياً مفصلاً</div>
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

      {/* File Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {files.map((f, idx) => {
          const prog = fileProgress(f, p);
          const studied = topicsStudied(f, p);
          const qSolved = f.questions.filter((q) => p.answered[q.id]).length;
          return (
            <div key={f.id} className="card flex flex-col justify-between p-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="chip bg-accent-50 text-accent-800 ring-accent-200">
                      {idx === 0 ? 'الملف الأول · File 1' : 'الملف الثاني · File 2'}
                    </span>
                    <h2 className="mt-2 text-xl font-bold text-ink-900">{f.titleAr}</h2>
                    <div dir="ltr" className="font-tr text-sm font-semibold text-ink-600 text-right">
                      {f.titleTr}
                    </div>
                    <div dir="ltr" className="mt-0.5 font-tr text-xs text-ink-400 text-right">
                      {f.sourceName}
                    </div>
                  </div>
                  <ProgressRing value={prog} size={68} />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {STAGES.map((st, sIdx) => {
                    const sp = stageProgress(f, p, st.key);
                    return (
                      <button
                        key={st.key}
                        onClick={() => navigate(`/file/${f.id}/${st.key}`)}
                        className="rounded-xl border border-ink-100 bg-ink-50/60 p-3 text-right transition hover:border-accent-300 hover:bg-accent-50/40"
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-ink-800">
                          <span>
                            {sIdx + 1}. {st.ar}
                          </span>
                          <span className="font-tr text-ink-500">{pct(sp)}%</span>
                        </div>
                        <div dir="ltr" className="mt-0.5 font-tr text-[11px] text-ink-400 text-right">
                          {st.tr}
                        </div>
                        <ProgressBar value={sp} className="mt-2 h-1.5" />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-ink-100 pt-4 text-xs text-ink-500">
                <span>
                  {studied}/{f.topics.length} موضوعاً · {qSolved}/{f.questions.length} سؤالاً
                </span>
                <button onClick={() => navigate(`/file/${f.id}/arabic`)} className="btn-primary py-1.5 text-xs">
                  فتح الملف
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
            <div className="mt-0.5 text-xs text-ink-500">جداول تفصيلية للمفاهيم المتشابهة في الملفين</div>
          </div>
        </button>

        <button onClick={() => navigate('/exam')} className="card flex items-start gap-3 p-4 text-right transition hover:border-accent-300">
          <div className="rounded-xl bg-ink-800 p-2.5 text-accent-300">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="font-bold text-ink-900">محاكاة الامتحان</div>
            <div className="mt-0.5 text-xs text-ink-500">اختبار جامعي تفاعلي بنظام ESOGÜ مع التقييم</div>
          </div>
        </button>

        <button onClick={() => navigate('/flashcards')} className="card flex items-start gap-3 p-4 text-right transition hover:border-accent-300">
          <div className="rounded-xl bg-ink-800 p-2.5 text-accent-300">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <div className="font-bold text-ink-900">البطاقات التعليمية</div>
            <div className="mt-0.5 text-xs text-ink-500">60 بطاقة قابلة للقلب لحفظ المصطلحات التركية</div>
          </div>
        </button>

        <button onClick={() => navigate('/review')} className="card flex items-start gap-3 p-4 text-right transition hover:border-accent-300">
          <div className="rounded-xl bg-ink-800 p-2.5 text-accent-300">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <div className="font-bold text-ink-900">المراجعة السريعة</div>
            <div className="mt-0.5 text-xs text-ink-500">كل القوانين والأرقام والاستثناءات قبل قاعة الامتحان</div>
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
            {p.exams.slice(0, 5).map((ex) => {
              const ratio = ex.total ? ex.correct / ex.total : 0;
              return (
                <div key={ex.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="rounded-lg bg-ink-100 px-2.5 py-1 font-tr text-xs font-bold text-ink-800">
                      {ex.correct}/{ex.total} ({pct(ratio)}%)
                    </span>
                    <span className="text-ink-700">
                      {ex.files.length === 2 ? 'الملفان معاً' : ex.files[0] === 'file1' ? 'الملف الأول' : 'الملف الثاني'}
                    </span>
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
