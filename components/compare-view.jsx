'use client';
import Link from 'next/link';
import { X } from 'lucide-react';
import { categoryName, industries, kindLabels } from '@/lib/data';
import ListingCard, { Mark } from './card';
import { useCompare, useListings } from './store';

export default function CompareView() {
  const { items, ready, toggle, clear } = useCompare();
  const found = useListings(items.length ? `slugs=${items.join(',')}` : null);
  const chosen = found.items.filter((l) => items.includes(l.slug));
  const suggestions = useListings(ready ? `suggest=${chosen[0]?.category || ''}&slugs=${items.join(',')}` : null).items;
  const rows = [
    ['Type', (i) => kindLabels[i.kind]], ['Category', (i) => categoryName(i.category)], ['Industry', (i) => industries.find((x) => x.slug === i.industry)?.name],
    ['Pricing', (i) => i.pricing], ['Tags', (i) => i.tags.join(' · ')], ['Overview', (i) => i.description],
    ['Website', (i) => (i.website ? <a href={i.website} target="_blank" rel="noopener noreferrer" className="link-u font-bold">Visit ↗</a> : 'Sample listing')],
  ];
  if (!ready) return <p className="wrap section" role="status">Loading your comparison…</p>;
  return (
    <section className="wrap section">
      {chosen.length > 0 && (
        <>
          <div className="mb-5 flex justify-between gap-4"><p className="text-sm font-bold">{chosen.length} of 4 selected</p><button type="button" onClick={clear} className="chip">Clear all</button></div>
          <div data-lenis-prevent-horizontal className="card overflow-x-auto">
            <table className="w-full table-fixed text-left text-sm" style={{ minWidth: 140 + chosen.length * 230 }}>
              <thead><tr><td className="w-36" />{chosen.map((i) => (
                <th key={i.slug} scope="col" className="border-l border-ink/10 p-6 align-top">
                  <div className="flex items-start justify-between"><Mark item={i} /><button type="button" onClick={() => toggle(i.slug)} aria-label={`Remove ${i.name}`} className="grid size-10 cursor-pointer place-items-center  hover:bg-ink/5"><X size={16} /></button></div>
                  <Link href={`/solutions/${i.slug}`} className="link-u mt-4 inline-block font-display text-2xl">{i.name}</Link>
                </th>))}</tr></thead>
              <tbody>{rows.map(([label, get]) => (
                <tr key={label} className="border-t border-ink/10"><th scope="row" className="p-6 align-top text-xs font-bold uppercase tracking-wider text-muted">{label}</th>{chosen.map((i) => <td key={i.slug} className="border-l border-ink/10 p-6 align-top leading-relaxed">{get(i)}</td>)}</tr>
              ))}</tbody>
            </table>
          </div>
        </>
      )}
      {chosen.length < 4 && (
        <div className="mt-12">
          <h2 className="h3">{chosen.length ? 'Add another' : 'Choose up to four to begin'}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{suggestions.map((l) => <ListingCard key={l.slug} item={l} />)}</div>
        </div>
      )}
    </section>
  );
}
