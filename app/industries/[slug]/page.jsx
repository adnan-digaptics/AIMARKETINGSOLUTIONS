import { notFound } from 'next/navigation';
import Directory from '@/components/directory';
import { industryLooks } from '@/components/industry-looks';
import { CtaBand, PageHero } from '@/components/sections';
import { industries } from '@/lib/data';
import { readQuery } from '@/lib/query';
import { STATIC } from '@/lib/site';

const find = (slug) => industries.find((i) => i.slug === slug);
export const generateStaticParams = () => industries.map((i) => ({ slug: i.slug }));
export async function generateMetadata({ params }) {
  const i = find((await params).slug);
  return i ? { title: `AI for ${i.name}`, description: i.description } : {};
}

export default async function Industry({ params, searchParams }) {
  const i = find((await params).slug);
  if (!i) notFound();
  const q = STATIC ? {} : readQuery(await searchParams);
  return (
    <>
      <PageHero crumbs={[['Industries', '/industries'], [i.name]]} eyebrow="Industry" title={`AI for *${i.name.split(' ').join('* *')}*`} text={i.description} color={industryLooks[i.slug][0]} variant={industryLooks[i.slug][1]} />
      <Directory query={q} lock={{ industry: i.slug }} />
      <CtaBand />
    </>
  );
}
