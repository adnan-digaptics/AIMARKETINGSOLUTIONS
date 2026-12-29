import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { CardGrid } from '@/components/card';
import Split from '@/components/split';
import { CtaBand, PageHero, SectionHead } from '@/components/sections';
import { categoryName, useCases } from '@/lib/data';
import { pick } from '@/lib/source';

const find = (slug) => useCases.find((u) => u.slug === slug);
export const generateStaticParams = () => useCases.map((u) => ({ slug: u.slug }));
export async function generateMetadata({ params }) {
  const u = find((await params).slug);
  return u ? { title: u.title, description: u.summary } : {};
}

export default async function UseCase({ params }) {
  const u = find((await params).slug);
  if (!u) notFound();
  return (
    <>
      <PageHero crumbs={[['Use cases', '/use-cases'], [u.title]]} eyebrow={u.subtitle} title={u.title} text={u.summary} color="#2fbf87" variant="waves">
        <Link href={`/categories/${u.category}`} className="btn btn-race">Browse {categoryName(u.category)} <ArrowRight size={16} /></Link>
        <Link href={`/request?subject=${encodeURIComponent(u.title)}`} className="btn btn-line">Draft a brief</Link>
      </PageHero>
      <section className="wrap section"><p className="eyebrow text-race">The outcome to aim for</p><Split scrub text={u.outcome} className="h2 mt-8 max-w-5xl" /></section>
      <section className="wrap"><SectionHead eyebrow="Recommended" title="Where to *start*" /><CardGrid items={await pick(u.listings)} /></section>
      <CtaBand />
    </>
  );
}
