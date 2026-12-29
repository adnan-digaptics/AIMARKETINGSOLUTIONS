'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, X } from 'lucide-react';
import { Mark } from './card';
import { useCompare, useListings } from './store';

export default function CompareDock() {
  const { items, clear } = useCompare();
  const path = usePathname();
  const found = useListings(items.length ? `slugs=${items.join(',')}` : null).items;
  const chosen = found.filter((l) => items.includes(l.slug));
  if (!chosen.length || path.replace(/\/$/, '') === '/compare') return null;
  return (
    <div className="pop-in fixed inset-x-3 bottom-14 z-40 mx-auto flex w-fit items-center gap-3  border border-white/15 bg-ink p-2 pl-3 text-paper shadow-2xl">
      <span className="flex -space-x-2">{chosen.map((i) => <Mark key={i.slug} item={i} size="sm" />)}</span>
      <span className="text-sm font-bold max-sm:hidden">{chosen.length} of 4</span>
      <Link href="/compare" className="btn btn-race !min-h-11">Compare <ArrowRight size={15} /></Link>
      <button type="button" onClick={clear} aria-label="Clear comparison" className="grid size-11 cursor-pointer place-items-center  hover:bg-white/10"><X size={16} /></button>
    </div>
  );
}
