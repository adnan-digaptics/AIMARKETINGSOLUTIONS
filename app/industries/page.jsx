import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Art from '@/components/art';
import { industryLooks } from '@/components/industry-looks';
import { CtaBand, PageHero } from '@/components/sections';
import { industries } from '@/lib/data';

export const metadata = { title: 'Industries' };

export default function Industries() {
  return (
    <>
      <PageHero crumbs={[['Industries']]} eyebrow="By sector" title="AI for the way *you* work" text="Each sector has its own constraints. Start with yours." color="#27bfd6" variant="waves" />
      <section className="wrap section space-y-6">
        {industries.map((ind, i) => (
          <Link key={ind.slug} data-reveal href={`/industries/${ind.slug}`} className="card group grid overflow-hidden lg:grid-cols-2">
            <div className={`overflow-hidden ${i % 2 ? 'lg:order-2' : ''}`}><Art seed={ind.slug} color={industryLooks[ind.slug][0]} variant={industryLooks[ind.slug][1]} className="h-60 w-full transition-transform duration-700 group-hover:scale-105 lg:h-80" /></div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <span className="font-serif text-2xl italic text-race">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="h2 mt-3 !text-[clamp(2rem,3.6vw,3.2rem)]">{ind.name}</h2>
              <p className="lede mt-4">{ind.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold">View solutions <ArrowUpRight size={17} className="transition-transform group-hover:rotate-45" /></span>
            </div>
          </Link>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
