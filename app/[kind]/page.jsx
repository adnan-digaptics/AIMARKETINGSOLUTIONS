import { notFound } from 'next/navigation';
import Directory from '@/components/directory';
import { CtaBand, PageHero } from '@/components/sections';
import { kindIntro, kindRoutes, kinds, tones } from '@/lib/data';
import { readQuery } from '@/lib/query';
import { STATIC } from '@/lib/site';

const looks = { tool: ['violet', 'prism'], agent: ['cyan', 'nodes'], agency: ['orange', 'prism'], expert: ['pink', 'orbit'], automation: ['green', 'nodes'], job: ['blue', 'tiles'], course: ['amber', 'waves'] };
const kindPhotos = { tool: 'photo-1461749280684-dccba630e2f6', agent: 'photo-1647427060118-4911c9821b82', agency: 'photo-1558494949-ef010cbdcc31', expert: 'photo-1589903308904-1010c2294adc', automation: 'photo-1716191299980-a6e8827ba10b', job: 'photo-1460925895917-afdab827c52f', course: 'photo-1524995997946-a1c2e315a42f' };
const find = (slug) => kinds.find((k) => kindRoutes[k] === `/${slug}`);

export const generateStaticParams = () => kinds.map((k) => ({ kind: kindRoutes[k].slice(1) }));

export async function generateMetadata({ params }) {
  const kind = find((await params).kind);
  return kind ? { title: kindIntro[kind][0].replace(/\b\w/g, (c) => c.toUpperCase()), description: kindIntro[kind][2] } : {};
}

export default async function KindPage({ params, searchParams }) {
  const kind = find((await params).kind);
  if (!kind) notFound();
  const q = STATIC ? {} : readQuery(await searchParams);
  const [label, headline, text] = kindIntro[kind];
  return (
    <>
      <PageHero photo={kindPhotos[kind]} crumbs={[['Explore', '/explore'], [label.replace(/^./, (c) => c.toUpperCase())]]} eyebrow={label} title={headline} text={text} color={tones[looks[kind][0]]} variant={looks[kind][1]} />
      <Directory query={q} lock={{ kind }} />
      <CtaBand />
    </>
  );
}
