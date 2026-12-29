import Link from 'next/link';
import { ArrowRight, Bookmark, GitCompareArrows, PencilLine } from 'lucide-react';
import { PageHero } from './sections';

export default function Accounts({ title, crumb }) {
  return (
    <>
      <PageHero crumbs={[[crumb]]} eyebrow="Accounts" title={title} text="Accounts are not open yet. You do not need one: everything below already works in this browser." variant="orbit" />
      <section className="wrap section">
        <div data-stagger className="grid gap-5 lg:grid-cols-3">
          {[[Bookmark, 'Save a shortlist', 'Bookmark listings and return to them.', '/saved', 'Open saved'], [GitCompareArrows, 'Compare options', 'Line up to four side by side.', '/compare', 'Open compare'], [PencilLine, 'Draft a listing', 'Prepare your profile to copy or download.', '/submit', 'Start a draft']].map(([Icon, t, d, h, c]) => (
            <Link key={h} href={h} data-tilt className="card p-8"><Icon className="text-race" size={30} /><h2 className="h3 mt-10">{t}</h2><p className="lede mt-3">{d}</p><span className="mt-6 flex items-center gap-2 text-sm font-bold">{c} <ArrowRight size={15} /></span></Link>
          ))}
        </div>
      </section>
    </>
  );
}
