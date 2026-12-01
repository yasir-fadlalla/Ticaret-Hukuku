import { useState } from 'react';
import { Scale, Search } from 'lucide-react';
import { comparisonTables } from '../data/comparisons';
import { PageHeader } from '../components/ui';
import { RichText } from '../components/RichText';

export default function Comparison() {
  const [selected, setSelected] = useState<string>('all');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const visible = comparisonTables.filter((t) => {
    if (selected !== 'all' && t.id !== selected) return false;
    if (!q) return true;
    return (
      t.titleTr.toLowerCase().includes(q) ||
      t.titleAr.toLowerCase().includes(q) ||
      t.rows.some(
        (r) =>
          r.termTr.toLowerCase().includes(q) ||
          r.termAr.toLowerCase().includes(q) ||
          r.tanim.toLowerCase().includes(q) ||
          r.farklar.toLowerCase().includes(q),
      )
    );
  });

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<Scale className="h-6 w-6" />}
        titleAr="المقارنات القانونية بين المفاهيم المتشابهة"
        titleTr="Hukuki Karşılaştırmalar Tablosu"
        desc="جداول مقارنة دقيقة مستخرجة حصراً من محتوى الملفين الأول والثاني لتوضيح الفروق الجوهرية التي يتركز عليها الامتحان."
      />

      {/* Filter Bar */}
      <div className="card flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setSelected('all')}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              selected === 'all' ? 'bg-ink-900 text-white' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'
            }`}
          >
            كل الجداول ({comparisonTables.length})
          </button>
          {comparisonTables.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelected(t.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                selected === t.id ? 'bg-ink-900 text-white' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'
              }`}
            >
              {t.titleAr}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute right-3 top-2.5 h-4 w-4 text-ink-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث بمصطلح تركي أو عربي..."
            className="w-full rounded-xl border border-ink-200 py-2 pr-9 pl-3 text-xs focus:border-accent-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Tables */}
      <div className="space-y-8">
        {visible.map((table) => (
          <section key={table.id} className="card overflow-hidden">
            <div className="border-b border-ink-100 bg-ink-900 px-5 py-4 text-white">
              <h2 className="text-base font-bold sm:text-lg">{table.titleAr}</h2>
              <div className="mt-0.5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-300">
                <span dir="ltr" className="font-tr font-semibold text-accent-300">
                  {table.titleTr}
                </span>
                <span>المصدر: {table.source}</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] divide-y divide-ink-100 text-right text-sm">
                <thead className="bg-ink-50 text-xs font-bold text-ink-700">
                  <tr>
                    <th className="w-44 px-4 py-3">المصطلح التركي · Terim</th>
                    <th className="px-4 py-3">التعريف · Tanım</th>
                    <th className="px-4 py-3">الشروط · Hukuki Şartlar</th>
                    <th className="px-4 py-3">الاختلافات · Farklar</th>
                    <th className="px-4 py-3">النتائج القانونية · Sonuçlar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {table.rows.map((r, idx) => (
                    <tr key={idx} className="align-top hover:bg-ink-50/40">
                      <td className="px-4 py-4">
                        <div dir="ltr" className="font-tr text-xs font-bold text-accent-800 text-right">
                          {r.termTr}
                        </div>
                        <div className="mt-1 text-xs font-semibold text-ink-600">{r.termAr}</div>
                      </td>
                      <td className="px-4 py-4 leading-relaxed text-ink-800">
                        <RichText text={r.tanim} />
                      </td>
                      <td className="px-4 py-4 leading-relaxed text-ink-800">
                        <RichText text={r.sartlar} />
                      </td>
                      <td className="px-4 py-4 leading-relaxed text-ink-800">
                        <RichText text={r.farklar} />
                      </td>
                      <td className="px-4 py-4 leading-relaxed text-ink-800">
                        <RichText text={r.sonuclar} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
