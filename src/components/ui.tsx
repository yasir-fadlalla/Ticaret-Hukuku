import { useState, type ReactNode } from 'react';
import { ChevronDown, CheckCircle2, Circle } from 'lucide-react';

export function ProgressBar({ value, className = '', color = 'bg-accent-500' }: { value: number; className?: string; color?: string }) {
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-ink-100 ${className}`}>
      <div className={`h-full rounded-full ${color} transition-all duration-500`} style={{ width: `${v * 100}%` }} />
    </div>
  );
}

export function ProgressRing({ value, size = 72, label }: { value: number; size?: number; label?: string }) {
  const r = (size - 10) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={8} className="fill-none stroke-ink-100" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={8}
          strokeLinecap="round"
          className="fill-none stroke-accent-500 transition-all duration-700"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
        />
      </svg>
      <span className="absolute font-tr text-sm font-bold text-ink-800">{label ?? `${Math.round(v * 100)}%`}</span>
    </div>
  );
}

export function Collapsible({
  title,
  subtitle,
  children,
  defaultOpen = false,
  right,
  id,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  right?: ReactNode;
  id?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section id={id} className="card scroll-mt-24 overflow-hidden">
      <div className="flex items-start gap-3 p-4 sm:p-5">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex flex-1 items-start gap-3 text-right"
          aria-expanded={open}
        >
          <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-ink-400 transition-transform ${open ? 'rotate-180' : ''}`} />
          <div className="flex-1">
            <div className="text-base font-bold text-ink-900 sm:text-lg">{title}</div>
            {subtitle && <div className="mt-0.5">{subtitle}</div>}
          </div>
        </button>
        {right}
      </div>
      {open && <div className="border-t border-ink-100 px-4 pb-5 pt-4 sm:px-6">{children}</div>}
    </section>
  );
}

export function DoneToggle({ done, onToggle }: { done: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`chip shrink-0 cursor-pointer py-1 transition ${
        done ? 'bg-emerald-50 text-emerald-700 ring-emerald-200' : 'bg-white text-ink-500 ring-ink-200 hover:bg-ink-50'
      }`}
      title={done ? 'إلغاء التحديد' : 'تحديد كمُراجَع'}
    >
      {done ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
      <span className="hidden sm:inline">{done ? 'تمت المراجعة' : 'حدّد كمُراجَع'}</span>
    </button>
  );
}

export function PageHeader({ icon, titleTr, titleAr, desc, children }: { icon: ReactNode; titleTr: string; titleAr: string; desc?: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="rounded-2xl bg-ink-800 p-3 text-accent-300">{icon}</div>
        <div>
          <h1 className="text-2xl font-bold text-ink-900">{titleAr}</h1>
          <div dir="ltr" className="font-tr text-sm font-semibold text-accent-700 text-right">
            {titleTr}
          </div>
          {desc && <p className="mt-1 max-w-2xl text-sm text-ink-500">{desc}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

export function Empty({ icon, text, action }: { icon: ReactNode; text: string; action?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center gap-3 p-10 text-center text-ink-500">
      <div className="text-ink-300">{icon}</div>
      <p>{text}</p>
      {action}
    </div>
  );
}
