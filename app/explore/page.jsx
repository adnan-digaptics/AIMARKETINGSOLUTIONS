import Directory from '@/components/directory';
import { CtaBand, PageHero } from '@/components/sections';
import { readQuery } from '@/lib/query';
import { STATIC } from '@/lib/site';

export const metadata = { title: 'Explore the marketplace' };

export default async function Explore({ searchParams }) {
  const q = STATIC ? {} : readQuery(await searchParams);
  return (
    <>
      <PageHero crumbs={[['Explore']]} eyebrow="The whole directory" title="Explore *everything*" text="Tools, agents, partners, workflows, roles and courses. Filter until only the relevant remain." variant="nodes" />
      <Directory query={q} />
      <CtaBand />
    </>
  );
}
