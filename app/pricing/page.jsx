import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { CtaBand, Faq, PageHero } from '@/components/sections';
import { faqs } from '@/lib/data';
export const metadata = { title: 'Pricing' };
const plans = [
  ['For visitors', 'Explore', 'Free', 'Everything you need to choose.', ['Full directory and filters', 'Four-way comparison', 'Private shortlist in your browser'], '/explore', 'Start exploring', false],
  ['For providers', 'Standard listing', 'Free', 'A clear profile in the right places.', ['Category and industry placement', 'Comparison-ready details', 'Editorial review before publishing'], '/submit', 'Draft a listing', true],
  ['For partners', 'Partnership', 'Let’s talk', 'Promotion and collaboration.', ['Featured placement', 'Curated stack inclusion', 'Joint resources'], '/contact?subject=Partnership', 'Get in touch', false],
];
export default function Pricing() {
  return (
    <>
      <PageHero crumbs={[['Pricing']]} eyebrow="Simple on purpose" title="Free to *explore*" text="No paywall between you and a decision." color="#2fbf87" variant="prism" />
      <section className="wrap section">
        <div data-stagger className="grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map(([who, name, price, note, list, href, cta, hot]) => (
            <article key={name} data-tilt className={`relative flex flex-col  p-9 ${hot ? 'bg-ink text-paper lg:-my-5 lg:py-14' : 'card'}`}>
              <p className={`eyebrow ${hot ? 'text-race' : 'text-race'}`}>{who}</p>
              <h2 className="h3 mt-6">{name}</h2>
              <p className="mt-4 font-serif text-7xl italic">{price}</p>
              <p className="mt-3 opacity-70">{note}</p>
              <ul className="mt-8 flex-1 space-y-3 border-t border-current/15 pt-8 text-sm font-semibold">{list.map((l) => <li key={l} className="flex gap-3"><Check size={17} className="shrink-0" />{l}</li>)}</ul>
              <Link href={href} className={`btn mt-9 ${hot ? 'btn-race' : 'btn-ink'}`}>{cta} <ArrowRight size={16} /></Link>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5"><h2 data-reveal className="h2 mb-10">Fine <em className="text-race">print</em></h2><Faq items={faqs} /></section>
      <CtaBand />
    </>
  );
}
