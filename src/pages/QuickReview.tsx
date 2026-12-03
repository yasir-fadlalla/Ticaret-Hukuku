import { useState } from 'react';
import { Zap, Search, Printer } from 'lucide-react';
import { files } from '../data';
import type { FileId } from '../data/types';
import { PageHeader } from '../components/ui';
import { RichText, Tr } from '../components/RichText';

type SectionKey = 'ezber' | 'tanimlar' | 'maddeler' | 'istisnalar' | 'summaries';

export default function QuickReview() {
  const [fileScope, setFileScope] = useState<'all' | FileId>('all');
  const [tab, setTab] = useState<SectionKey>('ezber');
  const [query, setQuery] = useState('');

  const selectedFiles = fileScope === 'all' ? files : files.filter((f) => f.id === fileScope);
  const q = query.trim().toLowerCase();

  const match = (a: string, b = '') => !q || a.toLowerCase().includes(q) || b.toLowerCase().includes(q);

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<Zap className="h-6 w-6" />}
        titleAr="المراجعة السريعة الشاملة قبل الامتحان (Slayt 10 – 18)"
        titleTr="Sınav Öncesi Hızlı Tekrar Merkezi"
        desc="جميع الأرقام والمدد والنِصَب والتعريفات والمواد القانونية والاستثناءات من جميع محاضرات المادة التسع في شاشة واحدة."
      >
        <button onClick={() => window.print()} className="btn-ghost self-start">
          <Printer className="h-4 w-4" />
          <span>طباعة / PDF</span>
        </button>
      </PageHeader>

      <div className="card space-y-4 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setFileScope('all')}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                fileScope === 'all' ? 'bg-accent-500 text-white' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'
              }`}
            >
              جميع الملفات (10–18)
            </button>
            {files.map((f) => (
              <button
                key={f.id}
                onClick={() => setFileScope(f.id)}
                className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                  fileScope === f.id ? 'bg-accent-500 text-white' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'
                }`}
              >
                {f.shortTitle}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute right-3 top-2.5 h-4 w-4 text-ink-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن رقم مادة، مدة، أو مصطلح..."
              className="w-full rounded-xl border border-ink-200 py-2 pr-9 pl-3 text-xs focus:border-accent-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-ink-100 pt-3">
          {[
            { id: 'ezber', ar: 'أرقام ونِصَب للحفظ المباشر', tr: 'Ezberlenmesi Gerekenler' },
            { id: 'tanimlar', ar: 'أهم التعريفات', tr: 'Önemli Tanımlar' },
            { id: 'istisnalar', ar: 'الاستثناءات المهمة', tr: 'İstisnalar' },
            { id: 'maddeler', ar: 'دليل المواد القانونية', tr: 'Kanun Maddeleri' },
            { id: 'summaries', ar: 'مراجعة في 5 دقائق', tr: '5 Dakikada Tekrar' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as SectionKey)}
              className={`rounded-xl px-3.5 py-2 text-right text-xs font-bold transition ${
                tab === t.id ? 'bg-ink-900 text-white' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'
              }`}
            >
              <div>{t.ar}</div>
              <div dir="ltr" className={`font-tr text-[10px] ${tab === t.id ? 'text-accent-300' : 'text-ink-400'}`}>
                {t.tr}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        {selectedFiles.map((f) => (
          <section key={f.id} className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="chip bg-ink-900 text-accent-300 ring-ink-800">{f.labelAr}</span>
              <h2 className="text-base font-bold text-ink-900">{f.titleAr}</h2>
            </div>

            {tab === 'maddeler' && (
              <div className="grid gap-3 md:grid-cols-2">
                {f.notes.maddeler
                  .filter((m) => match(`${m.madde} ${m.tr}`, m.ar))
                  .map((m, i) => (
                    <div key={i} className="card p-4">
                      <span className="article-badge text-xs">{m.madde}</span>
                      <Tr className="mt-2 text-xs font-semibold text-ink-900">{m.tr}</Tr>
                      <div className="mt-1.5 text-sm leading-relaxed text-ink-700">
                        <RichText text={m.ar} />
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {tab === 'summaries' && (
              <div className="grid gap-3 md:grid-cols-2">
                {f.topics
                  .filter((t) => {
                    const s = f.notes.summaries.find((x) => x.topicId === t.id);
                    return match(`${t.titleTr} ${t.titleAr}`, s?.points.join(' ') ?? '');
                  })
                  .map((t, idx) => {
                    const s = f.notes.summaries.find((x) => x.topicId === t.id);
                    return (
                      <div key={t.id} className="card p-4">
                        <div className="text-sm font-bold text-ink-900">
                          {idx + 1}. {t.titleAr}
                        </div>
                        <div dir="ltr" className="font-tr text-xs text-accent-700 text-right">
                          {t.titleTr}
                        </div>
                        <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-ink-700">
                          {s?.points.map((pt, i) => (
                            <li key={i} className="flex gap-2">
                              <span className="font-bold text-accent-600">•</span>
                              <span>
                                <RichText text={pt} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
              </div>
            )}

            {(tab === 'ezber' || tab === 'tanimlar' || tab === 'istisnalar') && (
              <div className="grid gap-3 md:grid-cols-2">
                {f.notes[tab]
                  .filter((it) => match(it.tr, it.ar))
                  .map((it, i) => (
                    <div key={i} className="card p-4">
                      <Tr className="text-xs font-semibold leading-relaxed text-ink-900">{it.tr}</Tr>
                      <div className="mt-2 text-sm leading-relaxed text-ink-700">
                        <RichText text={it.ar} />
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
