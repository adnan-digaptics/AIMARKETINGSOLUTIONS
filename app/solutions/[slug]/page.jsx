import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { categories, categoryName, industries, kindLabels, kindRoutes, toneOf } from '@/lib/data';
import { getBySlug, getListings } from '@/lib/source';
import Art from '@/components/art';
import { photoFor } from '@/lib/photos';
import { CardGrid, Mark } from '@/components/card';
import { STATIC } from '@/lib/site';
import DetailActions from '@/components/detail-actions';
import { CtaBand, PageHero } from '@/components/sections';

// Prerender the featured ones; the rest are built on first visit.
// The static build has no server to do that, so it prerenders all of them.
export const generateStaticParams = async () => {
  const all = await getListings();
  return (STATIC ? all : all.filter((l) => l.featured).slice(0, 50)).map((l) => ({ slug: l.slug }));
};
export async function generateMetadata({ params }) {
  const item = await getBySlug((await params).slug);
  return item ? { title: item.name, description: item.description } : {};
}

export default async function Solution({ params }) {
  const item = await getBySlug((await params).slug);
  if (!item) notFound();
  const color = toneOf(item.category);
  const industry = industries.find((i) => i.slug === item.industry);
  const category = categories.find((c) => c.slug === item.category);
  const related = (await getListings()).filter((l) => l.slug !== item.slug && l.category === item.category).slice(0, 3);
  const questions = [
    `Does it handle our ${(item.tags[0] || 'day-to-day').toLowerCase()} work with real examples?`,
    'What data does it receive, and where is that data stored?',
    'Which of our current systems does it connect to?',
    'What will it cost at the volume we actually expect?',
  ];
  return (
    <>
      <PageHero photo={item.cover || photoFor(item.slug, item.category)} crumbs={[[kindLabels[item.kind], kindRoutes[item.kind]], [item.name]]} eyebrow={`${categoryName(item.category)}${item.sample ? ' · Sample listing' : ''}`} title={item.name} text={item.description} color={color} seed={item.slug}>
        {item.website && <a href={item.website} target="_blank" rel="noopener noreferrer" className="btn btn-race">Visit website <ExternalLink size={16} /></a>}
        <Link href={`/request?subject=${encodeURIComponent('Inquiry about ' + item.name)}`} className={`btn ${item.website ? 'btn-line' : 'btn-race'}`}>Request information <ArrowRight size={16} /></Link>
        <DetailActions item={item} />
      </PageHero>
      <div className="wrap section grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div data-reveal className="flex items-center gap-4"><Mark item={item} /><h2 className="h3">Overview</h2></div>
          <p data-reveal className="mt-6 text-xl leading-relaxed sm:text-2xl">{item.description} {category && `It sits in our ${category.name.toLowerCase()} collection: ${category.description.toLowerCase()}.`}</p>
          <div data-reveal className="mt-8 flex flex-wrap gap-2">{item.tags.map((t) => <Link key={t} href={`/explore?q=${encodeURIComponent(t)}`} className="chip">{t}</Link>)}</div>
          <Art seed={item.slug + 'wide'} color={color} variant="waves" className="mt-10 aspect-[16/7] w-full " />
          <h2 data-reveal className="h3 mt-14">Questions to ask before adopting</h2>
          <ol className="mt-6 border-t border-ink/15">{questions.map((x, i) => <li key={x} data-light className="flex items-center gap-6 border-b border-ink/15 py-6"><span className="font-display text-4xl text-race">0{i + 1}</span><span className="text-lg font-semibold">{x}</span></li>)}</ol>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <dl data-reveal className="dark-zone overflow-hidden  p-8">
            {[['Type', kindLabels[item.kind]], ['Category', categoryName(item.category)], ['Industry focus', industry?.name], ['Pricing model', item.pricing]].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 border-b border-white/10 py-4 last:border-0"><dt className="text-sm text-fog">{k}</dt><dd className="text-right text-sm font-bold">{v}</dd></div>
            ))}
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-muted">{item.sample ? 'This is a sample listing that shows how a profile will look. It is not a real business or offer.' : 'Pricing labels are indicative. Check the provider’s website for current plans.'}</p>
        </aside>
      </div>
      {related.length > 0 && <section className="wrap"><h2 data-reveal className="h2 mb-10">Related <em className="text-race">options</em></h2><CardGrid items={related} /></section>}
      <CtaBand />
    </>
  );
}
