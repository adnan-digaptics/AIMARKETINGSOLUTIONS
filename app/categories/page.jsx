import CategoryGrid from '@/components/category-grid';
import { CtaBand, PageHero } from '@/components/sections';

export const metadata = { title: 'Categories' };

export default function Categories() {
  return (
    <>
      <PageHero crumbs={[['Categories']]} eyebrow="Ten capabilities" title="Browse by *what it does*" text="Choose the job first. The right product follows." color="#ff6fae" variant="tiles" />
      <section className="wrap section"><CategoryGrid /></section>
      <CtaBand />
    </>
  );
}
