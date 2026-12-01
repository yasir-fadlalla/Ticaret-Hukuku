import { useState } from 'react';
import { Headphones, CheckCircle2, Play, SkipBack, SkipForward, Clock } from 'lucide-react';
import { files } from '../data';
import { lessonAudioByTopic } from '../data/audio';
import type { FileId } from '../data/types';
import { useProgress } from '../lib/store';
import { navigate } from '../lib/router';
import { PageHeader, ProgressBar } from '../components/ui';
import { formatTime, FullFileAudioBanner, LessonAudioCard } from '../components/AudioPlayer';

export default function AudioLectures() {
  const p = useProgress();
  const [selectedFile, setSelectedFile] = useState<FileId>('file1');
  const [langMode, setLangMode] = useState<'ar' | 'tr' | 'bilingual'>('ar');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [autoNext, setAutoNext] = useState(true);
  const [playSeed, setPlaySeed] = useState(0);

  const file = files.find((f) => f.id === selectedFile) ?? files[0];
  const safeIdx = Math.min(currentIdx, file.topics.length - 1);
  const activeTopic = file.topics[safeIdx];

  const totalArSec = file.topics.reduce((acc, t) => acc + (lessonAudioByTopic[t.id]?.ar.durationSec ?? 0), 0);
  const totalTrSec = file.topics.reduce((acc, t) => acc + (lessonAudioByTopic[t.id]?.tr.durationSec ?? 0), 0);
  const listenedInFile = file.topics.filter((t) => p.listenedIds.includes(t.id)).length;

  const selectLesson = (idx: number, autoStart = true) => {
    setCurrentIdx(idx);
    if (autoStart) setPlaySeed((s) => s + 1);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<Headphones className="h-6 w-6" />}
        titleAr="المكتبة الصوتية — التسجيل الكامل للملف وتسجيلات الأقسام"
        titleTr="Sesli Ders Merkezi (Tam Dosya + Bölümler · AR / TR)"
        desc="تضم تسجيلاً صوتياً شاملاً متواصلاً لكل ملف، إضافةً إلى تسجيل مستقل لكل قسم على حدة، باللغة العربية الصافية (دون قراءة المصطلحات التركية) وباللغة التركية."
      />

      {/* File + Language Switcher */}
      <div className="card flex flex-wrap items-center justify-between gap-4 p-4">
        <div className="flex flex-wrap gap-2">
          {files.map((f, idx) => {
            const active = f.id === selectedFile;
            const cnt = f.topics.filter((t) => p.listenedIds.includes(t.id)).length;
            return (
              <button
                key={f.id}
                onClick={() => {
                  setSelectedFile(f.id);
                  setCurrentIdx(0);
                }}
                className={`rounded-xl px-4 py-2 text-right text-xs font-bold transition ${
                  active ? 'bg-ink-900 text-white' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'
                }`}
              >
                <div>
                  {idx === 0 ? 'الملف الأول' : 'الملف الثاني'} ({cnt}/{f.topics.length} قسماً)
                </div>
                <div dir="ltr" className={`font-tr text-[10px] ${active ? 'text-accent-300' : 'text-ink-400'}`}>
                  {f.titleTr}
                </div>
              </button>
            );
          })}
        </div>

        {/* Language Mode Selector */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'ar', label: 'عربي فقط' },
            { id: 'tr', label: 'Türkçe فقط' },
            { id: 'bilingual', label: 'اللغتان معاً (عربي + تركي)' },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setLangMode(m.id as typeof langMode)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                langMode === m.id ? 'bg-accent-500 text-white' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1) Full-File Recording */}
      <section className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-ink-900">أولاً: الملف الصوتي الكامل لشرح الملف بأكمله</h2>
          <span className="inline-flex items-center gap-1.5 text-xs text-ink-500">
            <Clock className="h-3.5 w-3.5 text-accent-600" />
            <span>
              العربي: <strong className="font-tr">{Math.round(totalArSec / 60)}m</strong> · التركي:{' '}
              <strong className="font-tr">{Math.round(totalTrSec / 60)}m</strong>
            </span>
          </span>
        </div>
        <FullFileAudioBanner file={file} mode={langMode} />
      </section>

      {/* 2) Individual Per-Section Recordings */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-ink-900">ثانياً: الملفات الصوتية المقسّمة لكل قسم على حدة ({file.topics.length} قسماً)</h2>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-ink-800">
            <input
              type="checkbox"
              checked={autoNext}
              onChange={(e) => setAutoNext(e.target.checked)}
              className="h-4 w-4 rounded accent-accent-600"
            />
            <span>تشغيل القسم التالي تلقائياً</span>
          </label>
        </div>

        <div className="card p-5 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="chip bg-accent-50 text-accent-800 ring-accent-200">
                القسم {safeIdx + 1} من {file.topics.length}
              </span>
              <h3 className="mt-2 text-lg font-bold text-ink-900">{activeTopic.titleAr}</h3>
              <div dir="ltr" className="font-tr text-xs font-semibold text-accent-700 text-right">
                {activeTopic.titleTr}
              </div>
            </div>

            <button
              onClick={() => navigate(`/file/${file.id}/${langMode === 'bilingual' ? 'bilingual' : 'arabic'}`)}
              className="btn-ghost text-xs"
            >
              فتح القسم المكتوب
            </button>
          </div>

          <LessonAudioCard
            topicId={activeTopic.id}
            titleAr={activeTopic.titleAr}
            titleTr={activeTopic.titleTr}
            lessonNumber={safeIdx + 1}
            mode={langMode}
            autoPlayTrigger={playSeed}
            onEnded={() => {
              if (autoNext && safeIdx + 1 < file.topics.length) {
                selectLesson(safeIdx + 1, true);
              }
            }}
          />

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => selectLesson(safeIdx - 1, true)}
              className="btn-ghost text-xs"
            >
              <SkipForward className="h-4 w-4" />
              <span>القسم السابق</span>
            </button>

            <div className="w-40 sm:w-64">
              <div className="mb-1 flex justify-between text-[11px] text-ink-500">
                <span>الأقسام المستمع إليها</span>
                <span className="font-tr font-bold">
                  {listenedInFile}/{file.topics.length}
                </span>
              </div>
              <ProgressBar value={listenedInFile / file.topics.length} />
            </div>

            <button
              type="button"
              disabled={safeIdx >= file.topics.length - 1}
              onClick={() => selectLesson(safeIdx + 1, true)}
              className="btn-primary text-xs"
            >
              <span>القسم التالي</span>
              <SkipBack className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Playlist Table */}
        <div className="card divide-y divide-ink-100 overflow-hidden">
          {file.topics.map((t, i) => {
            const meta = lessonAudioByTopic[t.id];
            const isCurrent = i === safeIdx;
            const isDone = p.listenedIds.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => selectLesson(i, true)}
                className={`flex w-full items-center justify-between gap-3 px-5 py-3.5 text-right transition ${
                  isCurrent ? 'bg-accent-50/80' : 'hover:bg-ink-50/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-tr text-xs font-bold ${
                      isCurrent ? 'bg-accent-500 text-ink-950' : 'bg-ink-100 text-ink-700'
                    }`}
                  >
                    {isCurrent ? <Play className="h-3.5 w-3.5 fill-current" /> : i + 1}
                  </span>
                  <div>
                    <div className={`text-sm font-bold ${isCurrent ? 'text-accent-900' : 'text-ink-900'}`}>{t.titleAr}</div>
                    <div dir="ltr" className="font-tr text-xs text-ink-500 text-right">
                      {t.titleTr}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  {isDone && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">تم الاستماع</span>
                    </span>
                  )}
                  <span className="font-tr text-[11px] font-semibold text-ink-500 tabular-nums">
                    AR {formatTime(meta?.ar.durationSec ?? 0)} · TR {formatTime(meta?.tr.durationSec ?? 0)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
