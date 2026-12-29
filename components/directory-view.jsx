// The directory itself. Used by the server (directory.jsx) and by the static build.
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { searchListings } from '@/lib/search';
import ListingCard, { ListingRow } from './card';
import { AgencyCard, ExpertCard } from './people';
import Filters from './filters';

const profileCards = { agency: AgencyCard, expert: ExpertCard };

// 1 … 4 5 6 … 20
const pageList = (page, pages) => [...new Set([1, page - 1, page, page + 1, pages])].filter((n) => n >= 1 && n <= pages)
  .sort((a, b) => a - b).flatMap((n, i, all) => (i && n - all[i - 1] > 1 ? [`gap${n}`, n] : [n]));

export default function DirectoryView({ all, query = {}, lock = {} }) {
  const applied = { ...query, ...lock };
  const { items, total, pages, page, per, kindCounts } = searchListings(all, applied);
  const list = query.view === 'list';
  const Card = list ? ListingRow : profileCards[lock.kind] || ListingCard;
  const href = (n) => {
    const p = new URLSearchParams(Object.entries(query).filter(([k, v]) => v && !lock[k] && k !== 'page'));
    if (n > 1) p.set('page', n);
    return `?${p}#results`;
  };
  const step = 'grid size-11 place-items-center border border-ink/15 text-sm font-bold transition-colors hover:border-ink';

  return (
    <section id="results" className="wrap scroll-mt-24 py-12 sm:py-16">
      <Filters query={query} lock={lock} kindCounts={kindCounts}>
        <div className="mb-6 mt-8 flex flex-wrap items-end justify-between gap-3 border-b border-ink/15 pb-4">
          <p role="status" className="text-sm font-bold"><span className="mr-2 font-display text-4xl text-race">{total}</span>{total === 1 ? 'result' : 'results'}</p>
          {total > 0 && <p className="text-xs font-bold uppercase tracking-wider text-muted">Showing {(page - 1) * per + 1}–{(page - 1) * per + items.length}</p>}
        </div>
        {items.length ? (
          <div className={list ? 'border-t border-ink/15' : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'}>
            {items.map((item, i) => <div key={item.slug} className="pop-in" style={{ animationDelay: `${(i % 12) * 40}ms` }}><Card item={item} index={(page - 1) * per + i + 1} /></div>)}
          </div>
        ) : (
          <div className="border border-dashed border-ink/25 px-6 py-20 text-center">
            <h2 className="h3">Nothing matches yet</h2>
            <p className="lede mx-auto mt-3">Try a broader word or remove a filter.</p>
          </div>
        )}
      </Filters>
      {pages > 1 && (
        <nav aria-label="Pages" className="mt-12 flex flex-wrap items-center justify-center gap-2">
          {page > 1 && <Link href={href(page - 1)} aria-label="Previous page" className={step}><ChevronLeft size={17} /></Link>}
          {pageList(page, pages).map((n) => (typeof n === 'string'
            ? <span key={n} className="px-1 text-muted">…</span>
            : <Link key={n} href={href(n)} aria-current={n === page ? 'page' : undefined} className={`${step} ${n === page ? '!border-race bg-race text-white' : ''}`}>{n}</Link>))}
          {page < pages && <Link href={href(page + 1)} aria-label="Next page" className={step}><ChevronRight size={17} /></Link>}
        </nav>
      )}
    </section>
  );
}
