import { useState, type ReactNode } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Scale,
  GraduationCap,
  Layers,
  Zap,
  Menu,
  X,
  AlertTriangle,
  Landmark,
  Headphones,
} from 'lucide-react';
import { files } from '../data';
import { useProgress } from '../lib/store';
import { fileProgress, pct, STAGES } from '../lib/progress';
import { navigate } from '../lib/router';
import { ProgressBar } from './ui';

interface NavItem {
  path: string;
  match: string;
  icon: ReactNode;
  tr: string;
  ar: string;
}

const mainNav: NavItem[] = [
  { path: '/', match: '', icon: <LayoutDashboard className="h-5 w-5" />, tr: 'Dashboard', ar: 'لوحة التحكم' },
];

const toolsNav: NavItem[] = [
  { path: '/audio', match: 'audio', icon: <Headphones className="h-5 w-5" />, tr: 'Sesli Dersler', ar: 'الشرح الصوتي للدروس' },
  { path: '/compare', match: 'compare', icon: <Scale className="h-5 w-5" />, tr: 'Karşılaştırmalar', ar: 'المقارنات القانونية' },
  { path: '/exam', match: 'exam', icon: <GraduationCap className="h-5 w-5" />, tr: 'Sınav Simülatörü', ar: 'محاكاة الامتحان' },
  { path: '/flashcards', match: 'flashcards', icon: <Layers className="h-5 w-5" />, tr: 'Flashcards', ar: 'البطاقات التعليمية' },
  { path: '/review', match: 'review', icon: <Zap className="h-5 w-5" />, tr: 'Hızlı Tekrar', ar: 'المراجعة السريعة' },
  { path: '/mistakes', match: 'mistakes', icon: <AlertTriangle className="h-5 w-5" />, tr: 'Hatalarım', ar: 'أخطائي للمراجعة' },
];

export function Layout({ route, children }: { route: string[]; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const p = useProgress();
  const current = route[0] ?? '';

  const go = (path: string) => {
    navigate(path);
    setOpen(false);
  };

  const NavButton = ({ item }: { item: NavItem }) => {
    const active = current === item.match;
    return (
      <button
        onClick={() => go(item.path)}
        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-right transition ${
          active ? 'bg-white/10 text-white' : 'text-ink-200 hover:bg-white/5 hover:text-white'
        }`}
      >
        <span className={active ? 'text-accent-300' : 'text-ink-400'}>{item.icon}</span>
        <span className="flex-1">
          <span className="block text-sm font-semibold">{item.ar}</span>
          <span dir="ltr" className="block text-right font-tr text-[11px] text-ink-400">
            {item.tr}
          </span>
        </span>
        {item.match === 'mistakes' && p.wrongIds.length > 0 && (
          <span className="rounded-full bg-rose-500 px-2 py-0.5 font-tr text-[11px] font-bold text-white">{p.wrongIds.length}</span>
        )}
      </button>
    );
  };

  const sidebar = (
    <div className="flex h-full flex-col bg-ink-950 text-white">
      <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
        <div className="rounded-xl bg-accent-500 p-2 text-ink-950">
          <Landmark className="h-6 w-6" />
        </div>
        <div dir="ltr" className="text-left font-tr">
          <div className="text-[15px] font-bold leading-tight">Ticaret Hukuku</div>
          <div className="text-[11px] text-ink-300">Interactive Study Platform · ESOGÜ</div>
        </div>
      </div>
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        <div className="space-y-1">
          {mainNav.map((i) => (
            <NavButton key={i.path} item={i} />
          ))}
        </div>
        <div>
          <div className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-ink-400">الملفات · Dosyalar</div>
          <div className="space-y-2">
            {files.map((f) => {
              const active = current === 'file' && route[1] === f.id;
              const prog = fileProgress(f, p);
              return (
                <div key={f.id} className={`rounded-xl ${active ? 'bg-white/10' : ''}`}>
                  <button onClick={() => go(`/file/${f.id}/arabic`)} className="flex w-full items-start gap-3 px-3 py-2.5 text-right">
                    <BookOpen className={`mt-0.5 h-5 w-5 ${active ? 'text-accent-300' : 'text-ink-400'}`} />
                    <span className="flex-1">
                      <span className="block text-sm font-semibold">
                        {f.id === 'file1' ? 'الملف الأول' : 'الملف الثاني'} <span className="font-tr text-ink-400">· {f.shortTitle}</span>
                      </span>
                      <span dir="ltr" className="block text-right font-tr text-[11px] leading-snug text-ink-300">
                        {f.titleTr}
                      </span>
                      <span className="mt-2 flex items-center gap-2">
                        <ProgressBar value={prog} className="h-1.5 bg-white/10" />
                        <span className="font-tr text-[11px] text-ink-300">{pct(prog)}%</span>
                      </span>
                    </span>
                  </button>
                  {active && (
                    <div className="space-y-0.5 pb-2 pr-11 pl-3">
                      {STAGES.map((s, idx) => (
                        <button
                          key={s.key}
                          onClick={() => go(`/file/${f.id}/${s.key}`)}
                          className={`block w-full rounded-lg px-2 py-1.5 text-right text-xs ${
                            route[2] === s.key ? 'bg-accent-500/20 text-accent-200' : 'text-ink-300 hover:text-white'
                          }`}
                        >
                          {idx + 1}. {s.ar}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div>
          <div className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-ink-400">أدوات الدراسة · Araçlar</div>
          <div className="space-y-1">
            {toolsNav.map((i) => (
              <NavButton key={i.path} item={i} />
            ))}
          </div>
        </div>
      </nav>
      <div className="border-t border-white/10 px-5 py-3 text-[11px] text-ink-400">يُحفظ تقدّمك تلقائياً على هذا الجهاز.</div>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Desktop sidebar (right side in RTL) */}
      <aside className="fixed inset-y-0 right-0 z-30 hidden w-72 lg:block">{sidebar}</aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ink-950/50" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 right-0 w-72 max-w-[85%] shadow-2xl">{sidebar}</aside>
        </div>
      )}

      <div className="lg:pr-72">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-ink-100 bg-white/80 px-4 py-3 backdrop-blur lg:hidden">
          <button className="rounded-lg p-2 text-ink-700 hover:bg-ink-50" onClick={() => setOpen((o) => !o)} aria-label="القائمة">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <div dir="ltr" className="font-tr text-sm font-bold text-ink-800">
            Ticaret Hukuku
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
