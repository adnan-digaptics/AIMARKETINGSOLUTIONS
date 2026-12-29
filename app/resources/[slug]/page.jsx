import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import Art from '@/components/art';
import { CtaBand, PageHero } from '@/components/sections';
import ReadingProgress from '@/components/reading-progress';
import { articles } from '@/lib/data';

const find = (slug) => articles.find((a) => a.slug === slug);
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }) {
  const a = find((await params).slug);
  return a ? { title: a.title, description: a.sections[0][1] } : {};
}

export default async function Article({ params }) {
  const a = find((await params).slug);
  if (!a) notFound();
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <>
      <ReadingProgress />
      <PageHero crumbs={[['Resources', '/resources'], [a.category]]} eyebrow={`${a.category} · ${a.minutes} min read`} title={a.title} variant="waves" seed={a.slug} />
      <article className="mx-auto max-w-3xl px-5 py-20 sm:py-28">
        <Art seed={a.slug + 'inline'} variant="orbit" className="mb-14 aspect-[16/8] w-full " />
        {a.sections.map(([h, p], i) => (
          <section key={h} data-reveal className="mb-12">
            <span className="font-serif text-2xl italic text-race">0{i + 1}</span>
            <h2 className="h3 mt-2">{h}</h2>
            <p className="mt-4 text-lg leading-[1.85]">{p}</p>
          </section>
        ))}
        <Link href="/resources" className="btn btn-ink">All resources <ArrowRight size={16} /></Link>
      </article>
      <section className="wrap">
        <h2 className="h3 mb-6">Keep reading</h2>
        <div data-stagger className="grid gap-5 md:grid-cols-3">{more.map((x) => <Link key={x.slug} href={`/resources/${x.slug}`} className="card p-7"><p className="text-xs font-bold uppercase tracking-wider text-muted">{x.category}</p><h3 className="mt-3 text-2xl font-semibold tracking-tight">{x.title}</h3></Link>)}</div>
      </section>
      <CtaBand />
    </>
  );
}
