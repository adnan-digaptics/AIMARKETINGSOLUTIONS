import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CtaBand, Faq, PageHero, SectionHead } from '@/components/sections';
import { faqs } from '@/lib/data';
export const metadata = { title: 'For providers' };
export default function Providers() {
  return (
    <>
      <PageHero crumbs={[['For providers']]} eyebrow="Providers and partners" title="Be found by people *ready to choose*" text="Show up in the categories, industries and comparisons your buyers use." color="#ff6fae" variant="prism">
        <Link href="/submit" className="btn btn-race">Draft your listing <ArrowRight size={16} /></Link>
        <Link href="/pricing" className="btn btn-line">See pricing</Link>
      </PageHero>
      <section className="wrap section">
        <SectionHead eyebrow="What you get" title="A profile that *works*" />
        <div data-stagger className="grid gap-5 md:grid-cols-3">
          {[['Placement', 'Listed by capability, industry and solution type.'], ['Comparison', 'Your pricing model and focus line up fairly against peers.'], ['Context', 'Stacks and use cases show where you fit in a workflow.']].map(([t, d]) => <article key={t} data-tilt className="card p-9"><h3 className="h3">{t}</h3><p className="lede mt-4">{d}</p></article>)}
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5"><h2 data-reveal className="h2 mb-10">Provider <em className="text-race">questions</em></h2><Faq items={faqs.filter((f) => f.category === 'Providers' || f.category === 'Marketplace')} /></section>
      <CtaBand />
    </>
  );
}
