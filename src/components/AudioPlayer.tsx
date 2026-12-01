import { useEffect, useId, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  CheckCircle2,
  FileText,
  ChevronDown,
  Disc,
  ListMusic,
} from 'lucide-react';
import {
  fullFileAudio,
  lessonAudioByTopic,
  type AudioLang,
  type AudioTrack,
} from '../data/audio';
import type { FileData } from '../data/types';
import { actions, useProgress } from '../lib/store';

const STOP_OTHERS_EVENT = 'ticaret-audio-play';

export function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const SPEEDS = [0.9, 1, 1.25, 1.5, 1.75] as const;

function SingleTrackPlayer({
  track,
  lang,
  label,
  sublabel,
  listenedKey,
  autoPlayTrigger,
  onEnded,
}: {
  track: AudioTrack;
  lang: AudioLang;
  label: string;
  sublabel?: string;
  listenedKey?: string;
  autoPlayTrigger?: number;
  onEnded?: () => void;
}) {
  const instanceId = useId();
  const p = useProgress();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(track.durationSec);
  const [speed, setSpeed] = useState<number>(1);
  const [showScript, setShowScript] = useState(false);

  const listened = listenedKey ? p.listenedIds.includes(listenedKey) : false;

  useEffect(() => {
    setPlaying(false);
    setCurrent(0);
    setDuration(track.durationSec);
  }, [track.src, track.durationSec]);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail !== instanceId && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
    };
    window.addEventListener(STOP_OTHERS_EVENT, handler);
    return () => window.removeEventListener(STOP_OTHERS_EVENT, handler);
  }, [instanceId]);

  useEffect(() => {
    if (!autoPlayTrigger || !audioRef.current) return;
    window.dispatchEvent(new CustomEvent(STOP_OTHERS_EVENT, { detail: instanceId }));
    audioRef.current.playbackRate = speed;
    audioRef.current.play().catch(() => {});
  }, [autoPlayTrigger, instanceId, speed]);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      window.dispatchEvent(new CustomEvent(STOP_OTHERS_EVENT, { detail: instanceId }));
      el.playbackRate = speed;
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const skip = (delta: number) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = Math.max(0, Math.min(el.duration || duration, el.currentTime + delta));
  };

  const cycleSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(speed as (typeof SPEEDS)[number]) + 1) % SPEEDS.length] ?? 1;
    setSpeed(next);
    if (audioRef.current) audioRef.current.playbackRate = next;
  };

  const totalDur = duration || track.durationSec || 1;
  const progressPct = Math.min(100, Math.max(0, (current / totalDur) * 100));
  const isTr = lang === 'tr';

  return (
    <div
      className={`rounded-2xl border p-4 text-white shadow-sm ${
        isTr
          ? 'border-sky-900/40 bg-gradient-to-l from-slate-900 via-ink-950 to-slate-900'
          : 'border-ink-200/80 bg-gradient-to-l from-ink-950 via-ink-900 to-ink-800'
      }`}
    >
      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onTimeUpdate={(e) => {
          const c = e.currentTarget.currentTime;
          setCurrent(c);
          if (listenedKey && !listened && totalDur > 10 && c / totalDur >= 0.85) {
            actions.markListened(listenedKey);
          }
        }}
        onEnded={() => {
          setPlaying(false);
          if (listenedKey) actions.markListened(listenedKey);
          onEnded?.();
        }}
      />

      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={togglePlay}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow transition focus:outline-none focus:ring-2 ${
              isTr
                ? 'bg-sky-400 text-ink-950 hover:bg-sky-300 focus:ring-sky-200'
                : 'bg-accent-500 text-ink-950 hover:bg-accent-400 focus:ring-accent-300'
            }`}
            aria-label={playing ? 'إيقاف مؤقت' : 'تشغيل'}
          >
            {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 translate-x-[-1px] fill-current" />}
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1 text-xs font-bold ${isTr ? 'text-sky-300' : 'text-accent-300'}`}>
                <Volume2 className="h-3.5 w-3.5 shrink-0" />
                <span>{label}</span>
              </span>
              <span className="rounded bg-white/10 px-1.5 py-0.5 font-tr text-[10px] font-bold uppercase text-ink-200">
                {isTr ? 'TR · Türkçe' : 'AR · عربي صافي'}
              </span>
              {listened && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>تم الاستماع</span>
                </span>
              )}
            </div>
            {sublabel && (
              <div
                dir={isTr ? 'ltr' : 'rtl'}
                className={`mt-0.5 truncate text-xs text-ink-200 ${isTr ? 'font-tr text-left' : ''}`}
              >
                {sublabel}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => skip(-10)}
            className="rounded-lg bg-white/10 px-2 py-1 font-tr text-[11px] font-semibold text-ink-100 hover:bg-white/20"
            title="رجوع 10 ثوانٍ"
          >
            <span className="inline-flex items-center gap-0.5">
              <RotateCcw className="h-3 w-3" />
              10s
            </span>
          </button>
          <button
            type="button"
            onClick={() => skip(10)}
            className="rounded-lg bg-white/10 px-2 py-1 font-tr text-[11px] font-semibold text-ink-100 hover:bg-white/20"
            title="تقديم 10 ثوانٍ"
          >
            <span className="inline-flex items-center gap-0.5">
              10s
              <RotateCw className="h-3 w-3" />
            </span>
          </button>
          <button
            type="button"
            onClick={cycleSpeed}
            className={`rounded-lg bg-white/10 px-2 py-1 font-tr text-[11px] font-bold hover:bg-white/20 ${
              isTr ? 'text-sky-300' : 'text-accent-300'
            }`}
          >
            {speed}x
          </button>
          <button
            type="button"
            onClick={() => setShowScript((s) => !s)}
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
              showScript ? 'bg-accent-500 text-ink-950' : 'bg-white/10 text-ink-100 hover:bg-white/20'
            }`}
          >
            <FileText className="h-3 w-3" />
            <span>{isTr ? 'Metin' : 'النص'}</span>
            <ChevronDown className={`h-3 w-3 transition-transform ${showScript ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      <div dir="ltr" className="mt-3 flex items-center gap-2.5 font-tr text-[11px] text-ink-300">
        <span className="w-10 text-left tabular-nums">{formatTime(current)}</span>
        <div className="relative flex-1">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className={`h-full rounded-full transition-all duration-150 ${isTr ? 'bg-sky-400' : 'bg-accent-400'}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={totalDur}
            step={0.5}
            value={current}
            onChange={(e) => {
              const val = Number(e.target.value);
              setCurrent(val);
              if (audioRef.current) audioRef.current.currentTime = val;
            }}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            aria-label="شريط التقدم الصوتي"
          />
        </div>
        <span className="w-10 text-right tabular-nums">{formatTime(totalDur)}</span>
      </div>

      {showScript && (
        <div
          dir={isTr ? 'ltr' : 'rtl'}
          lang={isTr ? 'tr' : 'ar'}
          className={`mt-3 max-h-56 overflow-y-auto rounded-xl bg-white/10 p-3.5 text-sm leading-[1.95] text-ink-50 whitespace-pre-line ${
            isTr ? 'font-tr text-left' : ''
          }`}
        >
          {track.transcript}
        </div>
      )}
    </div>
  );
}

export function LessonAudioCard({
  topicId,
  titleAr,
  titleTr,
  lessonNumber,
  mode = 'ar',
  autoPlayTrigger,
  onEnded,
}: {
  topicId: string;
  titleAr: string;
  titleTr?: string;
  lessonNumber?: number;
  mode?: 'ar' | 'bilingual' | 'tr';
  autoPlayTrigger?: number;
  onEnded?: () => void;
}) {
  const entry = lessonAudioByTopic[topicId];
  if (!entry) return null;

  const numText = lessonNumber ? ` ${lessonNumber}` : '';

  if (mode === 'tr') {
    return (
      <div className="mb-4">
        <SingleTrackPlayer
          track={entry.tr}
          lang="tr"
          label={`Bölüm${numText} · Türkçe Sesli Anlatım`}
          sublabel={titleTr ?? titleAr}
          listenedKey={`${topicId}:tr`}
          autoPlayTrigger={autoPlayTrigger}
          onEnded={onEnded}
        />
      </div>
    );
  }

  if (mode === 'bilingual') {
    return (
      <div className="mb-4 grid gap-3 lg:grid-cols-2">
        <SingleTrackPlayer
          track={entry.ar}
          lang="ar"
          label={`الشرح الصوتي العربي للقسم${numText}`}
          sublabel={titleAr}
          listenedKey={topicId}
          autoPlayTrigger={autoPlayTrigger}
          onEnded={onEnded}
        />
        <SingleTrackPlayer
          track={entry.tr}
          lang="tr"
          label={`Bölüm${numText} · Türkçe Sesli Anlatım`}
          sublabel={titleTr ?? titleAr}
          listenedKey={`${topicId}:tr`}
        />
      </div>
    );
  }

  return (
    <div className="mb-4">
      <SingleTrackPlayer
        track={entry.ar}
        lang="ar"
        label={`الشرح الصوتي للقسم${numText}`}
        sublabel={titleAr}
        listenedKey={topicId}
        autoPlayTrigger={autoPlayTrigger}
        onEnded={onEnded}
      />
    </div>
  );
}

function SingleFullFilePlayer({
  file,
  lang,
}: {
  file: FileData;
  lang: AudioLang;
}) {
  const instanceId = useId();
  const fullEntry = fullFileAudio[file.id]?.[lang];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(fullEntry?.durationSec ?? 0);
  const [speed, setSpeed] = useState<number>(1);
  const [showChapters, setShowChapters] = useState(false);

  const isTr = lang === 'tr';

  useEffect(() => {
    setPlaying(false);
    setCurrent(0);
    setDuration(fullEntry?.durationSec ?? 0);
  }, [fullEntry?.src, fullEntry?.durationSec]);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail !== instanceId && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
    };
    window.addEventListener(STOP_OTHERS_EVENT, handler);
    return () => window.removeEventListener(STOP_OTHERS_EVENT, handler);
  }, [instanceId]);

  if (!fullEntry) return null;

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      window.dispatchEvent(new CustomEvent(STOP_OTHERS_EVENT, { detail: instanceId }));
      el.playbackRate = speed;
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const jumpTo = (sec: number) => {
    const el = audioRef.current;
    if (!el) return;
    window.dispatchEvent(new CustomEvent(STOP_OTHERS_EVENT, { detail: instanceId }));
    el.currentTime = sec;
    el.playbackRate = speed;
    el.play().catch(() => {});
  };

  const cycleSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(speed as (typeof SPEEDS)[number]) + 1) % SPEEDS.length] ?? 1;
    setSpeed(next);
    if (audioRef.current) audioRef.current.playbackRate = next;
  };

  const totalDur = duration || fullEntry.durationSec || 1;
  const pct = Math.min(100, Math.max(0, (current / totalDur) * 100));

  const activeChapter = [...fullEntry.chapters].reverse().find((ch) => current >= ch.startSec - 0.3);
  const activeTopic = file.topics.find((t) => t.id === activeChapter?.topicId);

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 text-white shadow-card ${
        isTr
          ? 'border-sky-800/50 bg-gradient-to-br from-slate-950 via-ink-950 to-sky-950'
          : 'border-accent-500/30 bg-gradient-to-br from-ink-950 via-ink-900 to-ink-800'
      }`}
    >
      <audio
        ref={audioRef}
        src={fullEntry.src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onEnded={() => setPlaying(false)}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <button
            type="button"
            onClick={togglePlay}
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-md transition ${
              isTr ? 'bg-sky-400 text-ink-950 hover:bg-sky-300' : 'bg-accent-500 text-ink-950 hover:bg-accent-400'
            }`}
            aria-label={playing ? 'إيقاف مؤقت' : 'تشغيل الملف الكامل'}
          >
            {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 translate-x-[-1px] fill-current" />}
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${isTr ? 'text-sky-300' : 'text-accent-300'}`}>
                <Disc className={`h-4 w-4 ${playing ? 'animate-spin' : ''}`} />
                <span>
                  {isTr ? 'Dosyanın Tam Sesli Anlatımı (Türkçe)' : 'التسجيل الصوتي الكامل للملف (عربي صافي)'}
                </span>
              </span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 font-tr text-[10px] font-semibold text-ink-200">
                {Math.round(totalDur / 60)} min · {file.topics.length} {isTr ? 'Bölüm' : 'قسماً'}
              </span>
            </div>

            <div className="mt-1 truncate text-xs text-ink-200">
              {activeTopic
                ? isTr
                  ? `Şu an: ${activeTopic.titleTr}`
                  : `القسم الحالي: ${activeTopic.titleAr}`
                : isTr
                  ? file.titleTr
                  : `شرح متواصل لجميع أقسام ${file.id === 'file1' ? 'الملف الأول' : 'الملف الثاني'}`}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={cycleSpeed}
            className={`rounded-xl bg-white/10 px-2.5 py-1.5 font-tr text-xs font-bold hover:bg-white/20 ${
              isTr ? 'text-sky-300' : 'text-accent-300'
            }`}
          >
            {speed}x
          </button>
          <button
            type="button"
            onClick={() => setShowChapters((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
          >
            <ListMusic className="h-3.5 w-3.5" />
            <span>{isTr ? 'Bölümler' : 'انتقال للأقسام'}</span>
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showChapters ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      <div dir="ltr" className="mt-3.5 flex items-center gap-3 font-tr text-xs text-ink-300">
        <span className="w-11 text-left tabular-nums">{formatTime(current)}</span>
        <div className="relative flex-1">
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className={`h-full rounded-full transition-all duration-150 ${isTr ? 'bg-sky-400' : 'bg-accent-400'}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={totalDur}
            step={1}
            value={current}
            onChange={(e) => {
              const val = Number(e.target.value);
              setCurrent(val);
              if (audioRef.current) audioRef.current.currentTime = val;
            }}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            aria-label="شريط التقدم الكامل"
          />
        </div>
        <span className="w-11 text-right tabular-nums">{formatTime(totalDur)}</span>
      </div>

      {showChapters && (
        <div className="mt-3 grid max-h-56 gap-1.5 overflow-y-auto rounded-xl bg-white/10 p-2.5 sm:grid-cols-2">
          {fullEntry.chapters.map((ch, i) => {
            const tp = file.topics.find((t) => t.id === ch.topicId);
            const active = activeChapter?.topicId === ch.topicId;
            return (
              <button
                key={ch.topicId}
                type="button"
                onClick={() => jumpTo(ch.startSec)}
                className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-right text-xs transition ${
                  active ? 'bg-accent-500 font-bold text-ink-950' : 'text-ink-100 hover:bg-white/10'
                }`}
              >
                <span className="truncate">
                  {i + 1}. {isTr ? tp?.titleTr : tp?.titleAr}
                </span>
                <span className="shrink-0 font-tr text-[10px] opacity-80 tabular-nums">{formatTime(ch.startSec)}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function FullFileAudioBanner({
  file,
  mode = 'ar',
}: {
  file: FileData;
  mode?: 'ar' | 'bilingual' | 'tr';
}) {
  if (mode === 'tr') {
    return <SingleFullFilePlayer file={file} lang="tr" />;
  }
  if (mode === 'bilingual') {
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        <SingleFullFilePlayer file={file} lang="ar" />
        <SingleFullFilePlayer file={file} lang="tr" />
      </div>
    );
  }
  return <SingleFullFilePlayer file={file} lang="ar" />;
}
