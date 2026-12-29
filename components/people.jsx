import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { categoryName, toneOf } from '@/lib/data';
import Art from './art';
import Photo from './photo';
import { photoFor } from '@/lib/photos';

export function AgencyCard({ item }) {
  return (
    <article className="card relative group h-full overflow-hidden">
      <div className="relative overflow-hidden"><Art seed={item.slug} color={toneOf(item.category)} variant="prism" className="aspect-[16/9] w-full" />
        <Photo id={item.cover || photoFor(item.slug, 'consulting')} width={640} className="transition-transform duration-700 group-hover:scale-110" /></div>
      <div className="p-7">
        <p className="text-xs font-bold uppercase tracking-wider opacity-60">{categoryName(item.category)} {item.sample ? ' · Sample profile' : ''}</p>
        <h3 className="h3 mt-3"><Link href={`/solutions/${item.slug}`} className="after:absolute after:inset-0">{item.name}</Link></h3>
        <p className="mt-3 text-[15px] leading-relaxed opacity-75">{item.description}</p>
        <div className="mt-6 flex items-center justify-between">
          <span className="flex flex-wrap gap-2">{item.tags.slice(0, 2).map((t) => <span key={t} className=" border border-current/15 px-3 py-1 text-xs font-bold">{t}</span>)}</span>
          <ArrowUpRight className="shrink-0 transition-transform group-hover:rotate-45" />
        </div>
      </div>
    </article>
  );
}

// Abstract monogram portraits: sample experts, so no stock faces.
export function ExpertCard({ item }) {
  const color = toneOf(item.category);
  return (
    <article className="card relative group flex h-full flex-col p-4">
      <div className="relative grid aspect-square place-items-center overflow-hidden " style={{ background: `radial-gradient(circle at 30% 20%, ${color}, #171d36 75%)` }}>
        <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute inset-0 size-full text-white/25 transition-transform duration-700 group-hover:rotate-45">
          {[48, 68, 88].map((r, i) => <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="currentColor" strokeDasharray={i === 1 ? '3 9' : undefined} />)}
          <circle cx="188" cy="100" r="5" fill="#d63f0a" />
        </svg>
        <Photo id={item.cover || photoFor(item.slug, 'images')} width={640} className="opacity-50 mix-blend-luminosity" />
        <span className="relative font-display text-6xl text-white">{item.name.split(' ').slice(0, 2).map((w) => w[0]).join('')}</span>
      </div>
      <div className="px-2 pb-2 pt-5">
        <h3 className="text-2xl font-semibold tracking-tight"><Link href={`/solutions/${item.slug}`} className="after:absolute after:inset-0">{item.name}</Link></h3>
        <p className="mt-1 text-xs font-bold uppercase tracking-wider opacity-60">{categoryName(item.category)} {item.sample ? ' · Sample profile' : ''}</p>
        <p className="mt-3 text-sm leading-relaxed opacity-75">{item.description}</p>
      </div>
    </article>
  );
}
