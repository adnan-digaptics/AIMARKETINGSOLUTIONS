'use client';
import { useEffect, useRef, useState, useTransition } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutGrid, List, Search, X } from 'lucide-react';
import { categories, industries, kindLabels, kinds, pricings } from '@/lib/data';

// Filters live in the address bar, so every view can be shared and bookmarked.
export default function Filters({ query, lock, kindCounts, children }) {
  const router = useRouter(), path = usePathname();
  const [pending, start] = useTransition();
  const [q, setQ] = useState(query.q || '');
  const latest = useRef(query), timer = useRef(0);
  latest.current = query;
  useEffect(() => { setQ(query.q || ''); }, [query.q]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const go = (changes) => {
    const next = { ...latest.current, page: '', ...changes };
    latest.current = next;
    const p = new URLSearchParams(Object.entries(next).filter(([k, v]) => v && !lock[k]));
    start(() => router.replace(p.size ? `${path}?${p}` : path, { scroll: false }));
  };
  const type = (value) => {
    setQ(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => go({ q: value }), 300);
  };
  const dirty = ['q', 'kind', 'category', 'industry', 'pricing'].some((k) => query[k] && !lock[k]);
  const select = (key, label, options) => !lock[key] && (
    <label>
      <span className="sr-only">{label}</span>
      <select value={query[key] || ''} onChange={(e) => go({ [key]: e.target.value })} className="field !py-3 !text-[13px] !font-bold">
        <option value="">{label}{key === 'sort' ? ': recommended' : ': all'}</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
  const view = (value, label, Icon) => (
    <button type="button" aria-label={label} aria-pressed={(query.view || '') === value} onClick={() => go({ view: value, page: latest.current.page })} className="chip !min-h-11 !px-3"><Icon size={16} /></button>
  );

  return (
    <>
      <form role="search" onSubmit={(e) => { e.preventDefault(); clearTimeout(timer.current); go({ q }); }} className="flex items-center gap-3 border-b-2 border-ink bg-white px-5 focus-within:border-race">
        <Search size={20} className="shrink-0 text-muted" />
        <input type="search" value={q} onChange={(e) => type(e.target.value)} aria-label="Search listings" placeholder="Search by name, task or tag" className="min-w-0 flex-1 bg-transparent py-5 text-base font-semibold outline-none" />
      </form>
      {!lock.kind && (
        <div role="group" aria-label="Solution type" className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {['', ...kinds].map((k) => (
            <button key={k || 'all'} type="button" aria-pressed={(query.kind || '') === k} onClick={() => go({ kind: k })} className="chip shrink-0">
              {k ? kindLabels[k] : 'Everything'}
              <span className="text-[11px] opacity-60">{k ? kindCounts[k] || 0 : Object.values(kindCounts).reduce((a, b) => a + b, 0)}</span>
            </button>
          ))}
        </div>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {select('category', 'Category', categories.map((c) => [c.slug, c.name]))}
        {select('industry', 'Industry', industries.map((c) => [c.slug, c.name]))}
        {select('pricing', 'Pricing', pricings.map((p) => [p, p]))}
        {select('sort', 'Order', [['name', 'Name A–Z'], ['newest', 'Newest']])}
        <span className="ml-auto flex gap-2">{view('', 'Grid view', LayoutGrid)}{view('list', 'List view', List)}</span>
        {dirty && <button type="button" onClick={() => { setQ(''); go({ q: '', kind: '', category: '', industry: '', pricing: '' }); }} className="chip !min-h-11"><X size={14} /> Clear filters</button>}
      </div>
      <div aria-busy={pending} className={`transition-opacity duration-300 ${pending ? 'opacity-50' : ''}`}>{children}</div>
    </>
  );
}
