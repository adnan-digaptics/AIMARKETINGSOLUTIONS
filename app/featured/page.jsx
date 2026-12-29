import { CardGrid } from '@/components/card';
import { CtaBand, PageHero, SectionHead } from '@/components/sections';
import { featuredFirst, getListings } from '@/lib/source';

export const metadata = { title: 'Featured picks' };

export default async function Featured() {
  const listings = await getListings();
  return (
    <>
      <PageHero crumbs={[['Featured']]} eyebrow="Editors’ picks" title="The ones we would *try first*" text="A short, opinionated list to start from when you do not know where to start." color="#8f2a06" variant="prism" />
      <section className="wrap section"><CardGrid items={featuredFirst(listings).filter((l, i) => l.featured || i < 6).slice(0, 24)} /></section>
      <section className="wrap"><SectionHead eyebrow="Beyond software" title="Agents and *workflows*" href="/collections" cta="View AI stacks" /><CardGrid items={listings.filter((l) => l.kind === 'agent' || l.kind === 'automation').slice(0, 24)} /></section>
      <CtaBand />
    </>
  );
}
