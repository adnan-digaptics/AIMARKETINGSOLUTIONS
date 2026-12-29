'use client';
import Link from 'next/link';
import { ArrowUpRight, Bookmark, Check, GitCompareArrows } from 'lucide-react';
import { brandMarks, categoryName, kindLabels, toneOf } from '@/lib/data';
import { BASE } from '@/lib/site';
import { useCompare, useSaved } from './store';
import Art from './art';
import Photo from './photo';
import { photoFor } from '@/lib/photos';

export function Mark({ item, size = 'md' }) {
  const box = { sm: 'size-10  text-sm', md: 'size-14  text-lg', lg: 'size-20  text-2xl sm:size-24' }[size];
  const mark = item.image || brandMarks[item.name];
  const initials = item.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center font-display font-bold ${box} ${mark ? 'border border-ink/10 bg-white' : 'text-white'}`}
      style={mark ? undefined : { background: `linear-gradient(135deg, ${toneOf(item.category)}, #1a191a)` }}>
      {mark ? <img src={item.image || `${BASE}/images/brands/${mark}.png`} alt="" loading="lazy" referrerPolicy="no-referrer" className="size-[58%] object-contain" /> : initials}
    </span>
  );
}

export function SaveButton({ item, className = '' }) {
  const { items, toggle } = useSaved();
  const on = items.includes(item.slug);
  return (
    <button type="button" onClick={() => toggle(item.slug)} aria-pressed={on} aria-label={`${on ? 'Remove' : 'Save'} ${item.name}`} title={on ? 'Saved' : 'Save'}
      className={`relative z-10 grid size-11 cursor-pointer place-items-center  border border-current/15 transition-colors hover:border-current ${on ? 'bg-race text-white' : ''} ${className}`}>
      <Bookmark size={17} fill={on ? 'currentColor' : 'none'} />
    </button>
  );
}

export function CompareButton({ item, label = false, className = '' }) {
  const { items, toggle } = useCompare();
  const on = items.includes(item.slug);
  const full = !on && items.length >= 4;
  return (
    <button type="button" onClick={() => toggle(item.slug)} disabled={full} aria-pressed={on} aria-label={`${on ? 'Remove from' : 'Add to'} comparison: ${item.name}`}
      title={full ? 'You can compare up to 4' : on ? 'In comparison' : 'Compare'}
      className={`relative z-10 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2  border border-current/15 text-[13px] font-bold transition-colors hover:border-current disabled:cursor-not-allowed disabled:opacity-40 ${label ? 'px-5' : ''} ${on ? 'bg-race text-white' : ''} ${className}`}>
      {on ? <Check size={16} /> : <GitCompareArrows size={16} />}
      {label && (on ? 'In comparison' : 'Compare')}
    </button>
  );
}

const singular = (kind) => kindLabels[kind].replace(/s$/, '');
const looks = ['orbit', 'waves', 'prism', 'nodes', 'tiles'];
const lookOf = (slug) => looks[[...slug].reduce((n, c) => n + c.charCodeAt(0), 0) % looks.length];

export default function ListingCard({ item, index }) {
  return (
    <article data-cursor="View" className="group relative flex h-full flex-col bg-ink text-paper">
      <div className="relative h-52 overflow-hidden bg-paper-2">
        <Art seed={item.slug} color={toneOf(item.category)} variant={lookOf(item.slug)} dark={false} className="absolute inset-0 size-full" />
        <Photo id={item.cover || photoFor(item.slug, item.category)} width={640} className="grayscale-[70%] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" />
        <span className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
        {index && <span aria-hidden="true" className="outline-num absolute left-4 top-2 font-display text-6xl text-white/70">{String(index).padStart(2, '0')}</span>}
        <span className="absolute inset-0 grid place-items-center transition-transform duration-500 group-hover:scale-110"><Mark item={item} size="lg" /></span>
        <SaveButton item={item} className="!absolute right-3 top-3 bg-white text-ink" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-fog">{categoryName(item.category)} · {singular(item.kind)}{item.sample ? ' · Sample' : ''}</p>
        <h3 className="mt-3 text-2xl"><Link href={`/solutions/${item.slug}`} className="after:absolute after:inset-0">{item.name}</Link></h3>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-paper/70">{item.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/15 pt-4">
          <span className="text-[13px] font-bold">{item.pricing}</span>
          <span className="flex items-center gap-2">
            <CompareButton item={item} />
            <span aria-hidden="true" className="grid size-11 place-items-center bg-race transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight size={18} /></span>
          </span>
        </div>
      </div>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-race transition-transform duration-500 group-hover:scale-x-100" />
    </article>
  );
}

// Compact row for scanning long result sets.
export function ListingRow({ item, index }) {
  return (
    <article data-cursor="View" className="group relative flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-ink/15 px-2 py-5 transition-colors hover:bg-ink hover:text-paper sm:flex-nowrap sm:px-4">
      {index && <span aria-hidden="true" className="w-12 shrink-0 font-display text-xl text-race max-sm:hidden">{String(index).padStart(2, '0')}</span>}
      <Mark item={item} />
      <div className="min-w-0 flex-1">
        <h3 className="text-xl"><Link href={`/solutions/${item.slug}`} className="after:absolute after:inset-0">{item.name}</Link></h3>
        <p className="mt-1 line-clamp-1 text-sm opacity-70">{item.description}</p>
      </div>
      <span className="w-44 shrink-0 text-xs font-bold uppercase tracking-wider opacity-70 max-lg:hidden">{categoryName(item.category)}{item.sample ? ' · Sample' : ''}</span>
      <span className="w-20 shrink-0 text-[13px] font-bold max-md:hidden">{item.pricing}</span>
      <span className="ml-auto flex gap-2"><SaveButton item={item} /><CompareButton item={item} /></span>
    </article>
  );
}

export function CardGrid({ items, className = 'sm:grid-cols-2 lg:grid-cols-3' }) {
  return <div data-stagger className={`grid gap-5 ${className}`}>{items.map((i, n) => <ListingCard key={i.slug} item={i} index={n + 1} />)}</div>;
}
