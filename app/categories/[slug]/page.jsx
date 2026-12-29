import { notFound } from 'next/navigation';
import Directory from '@/components/directory';
import { CtaBand, PageHero } from '@/components/sections';
import { categories, tones } from '@/lib/data';
import { categoryPhotos } from '@/lib/photos';
import { readQuery } from '@/lib/query';
import { STATIC } from '@/lib/site';

const find = (slug) => categories.find((c) => c.slug === slug);
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }) {
  const c = find((await params).slug);
  return c ? { title: c.name, description: c.description } : {};
}

export default async function Category({ params, searchParams }) {
  const c = find((await params).slug);
  if (!c) notFound();
  const q = STATIC ? {} : readQuery(await searchParams);
  return (
    <>
      <PageHero crumbs={[['Categories', '/categories'], [c.name]]} eyebrow="Category" photo={categoryPhotos[c.slug]?.[0]} title={c.name} text={c.description} color={tones[c.color]} variant="waves" />
      <Directory query={q} lock={{ category: c.slug }} />
      <CtaBand />
    </>
  );
}
