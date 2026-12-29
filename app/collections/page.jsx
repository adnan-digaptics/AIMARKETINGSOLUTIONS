import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Art from '@/components/art';
import { Mark } from '@/components/card';
import { CtaBand, PageHero } from '@/components/sections';
import { collections, tones } from '@/lib/data';
import { pick } from '@/lib/source';

export const metadata = { title: 'Curated AI stacks' };

export default async function Collections() {
  const marks = await Promise.all(collections.map((c) => pick(c.listings)));
  return (
    <>
      <PageHero crumbs={[['AI stacks']]} eyebrow="Curated combinations" title="Stacks that *click*" text="Tools, agents and services grouped around how teams actually work." variant="prism" />
      <section className="wrap section">
        <div data-stagger className="grid gap-5 md:grid-cols-2">
          {collections.map((col) => (
            <Link key={col.slug} href={`/collections/${col.slug}`} data-tilt className="card group overflow-hidden">
              <Art seed={col.slug} color={tones[col.tone]} variant="nodes" className="aspect-[2/1] w-full" />
              <div className="p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">{col.audience}</p>
                <h2 className="h3 mt-3 flex items-center justify-between gap-4">{col.title}<ArrowUpRight className="shrink-0 transition-transform group-hover:rotate-45" /></h2>
                <p className="lede mt-3">{col.summary}</p>
                <span className="mt-6 flex -space-x-2">{marks[collections.indexOf(col)].map((x) => <Mark key={x.slug} item={x} size="sm" />)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
