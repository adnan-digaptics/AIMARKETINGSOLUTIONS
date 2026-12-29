import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { CardGrid } from '@/components/card';
import { CtaBand, PageHero, SectionHead } from '@/components/sections';
import { collections, tones } from '@/lib/data';
import { pick } from '@/lib/source';

const find = (slug) => collections.find((c) => c.slug === slug);
export const generateStaticParams = () => collections.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }) {
  const c = find((await params).slug);
  return c ? { title: c.title, description: c.summary } : {};
}

export default async function Collection({ params }) {
  const col = find((await params).slug);
  if (!col) notFound();
  return (
    <>
      <PageHero crumbs={[['AI stacks', '/collections'], [col.title]]} eyebrow={col.audience} title={col.title} text={col.summary} color={tones[col.tone]} variant="nodes">
        <Link href={`/request?subject=${encodeURIComponent(col.title + ' advice')}`} className="btn btn-race">Draft a brief <ArrowRight size={16} /></Link>
      </PageHero>
      <section className="wrap section">
        <ol data-stagger className="grid gap-5 md:grid-cols-3">
          {col.highlights.map((h, i) => <li key={h} className="card p-8"><span className="font-serif text-6xl italic text-race">{i + 1}</span><p className="h3 mt-4">{h}</p></li>)}
        </ol>
      </section>
      <section className="wrap"><SectionHead eyebrow="In this stack" title="The *line-up*" href="/collections" cta="All stacks" /><CardGrid items={await pick(col.listings)} /></section>
      <CtaBand />
    </>
  );
}
